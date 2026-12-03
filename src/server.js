import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import mongoose from 'mongoose';
import { connectDB } from './config/db.js';
import orderRoutes from './routes/orders.js';
import bikeRoutes from './routes/bikes.js';
import adminRoutes, { UPLOAD_DIR } from './routes/admin.js';
import authRoutes from './routes/auth.js';
import { requireAdmin } from './middleware/requireAdmin.js';
import { seedBikes } from './seed/bikes.js';
import { ensureAdmin } from './seed/admin.js';
import { errorHandler, notFound } from './middleware/errorHandler.js';

// Render (and most hosts) give the port in PORT.
const PORT = process.env.PORT || process.env.API_PORT || 5000;
const isProd = process.env.NODE_ENV === 'production';
const MONGO_URI = process.env.MONGO_URI || (isProd ? '' : 'mongodb://127.0.0.1:27017/voltshark');

// Fail fast with a readable reason instead of a vague database timeout.
if (!MONGO_URI) {
  console.error('MONGO_URI is not set. Add your MongoDB Atlas connection string as a secret/environment variable and redeploy.');
  process.exit(1);
}
// Sites allowed to call the API, comma-separated. A trailing slash is ignored, and `*` matches one part of a
// host name, e.g. https://myapp-*-myteam.vercel.app for every Vercel preview link.
const origins = (process.env.CLIENT_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map((o) => o.trim().replace(/\/+$/, ''))
  .filter(Boolean);
const originRules = origins.map((o) =>
  o.includes('*') ? new RegExp(`^${o.split('*').map((part) => part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('[a-z0-9-]+')}$`, 'i') : o
);
const isAllowedOrigin = (origin) => originRules.some((rule) => (typeof rule === 'string' ? rule === origin : rule.test(origin)));

const app = express();
// Behind Render's proxy: lets the rate limiter see each visitor's real IP.
app.set('trust proxy', 1);

// The site is on a different domain (Vercel), so uploaded images must be loadable cross-origin.
app.use(helmet({ contentSecurityPolicy: isProd ? undefined : false, crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(cors({ origin: (origin, done) => done(null, !origin || isAllowedOrigin(origin)) }));
app.use('/api/admin', express.json({ limit: '300kb' }));
app.use(express.json({ limit: '20kb' }));
app.use(morgan(isProd ? 'combined' : 'dev'));

const writeLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { error: 'Too many requests from this device. Try again in 15 minutes.' },
});

// API data changes from the admin panel, so browsers must always ask for a fresh copy.
app.use('/api', (req, res, next) => {
  res.set('Cache-Control', 'no-store');
  next();
});

app.get('/api/health', (req, res) => {
  res.json({ ok: true, db: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected' });
});
app.use('/api/orders', (req, res, next) => (req.method === 'POST' ? writeLimiter(req, res, next) : next()), orderRoutes);
app.use('/api/bikes', bikeRoutes);
// Login, logout and "who am I" are open; every other admin route needs a valid login token.
app.use('/api/admin', authRoutes);
app.use('/api/admin', requireAdmin, adminRoutes);
app.use('/api', notFound);
app.use('/uploads', express.static(UPLOAD_DIR, { maxAge: '30d', fallthrough: false }));

// When the built React app sits next to the API (single-server hosting), serve it too.
// On Render the client lives on Vercel instead, so this is skipped.
const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../client/dist');
if (isProd && fs.existsSync(path.join(dist, 'index.html'))) {
  app.use(express.static(dist, { maxAge: '7d', index: false }));
  app.get(/^(?!\/api).*/, (req, res) => res.sendFile(path.join(dist, 'index.html')));
}

app.use(errorHandler);

connectDB(MONGO_URI)
  .then(seedBikes)
  .then(ensureAdmin)
  // 0.0.0.0 so the host's proxy (Fly, Render) can reach the app.
  .then(() =>
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`Voltshark API listening on port ${PORT}`);
      console.log(`Accepting requests from: ${origins.join(', ')}`);
    })
  )
  .catch((err) => {
    console.error('Startup failed:', err.message);
    if (/querySrv|ENOTFOUND|Server selection timed out|ECONNREFUSED|IP.*whitelist/i.test(err.message)) {
      console.error('Could not reach MongoDB. Check MONGO_URI, and that Atlas > Network Access allows 0.0.0.0/0 (cloud hosts change IPs).');
    } else if (/auth|bad auth|Authentication failed/i.test(err.message)) {
      console.error('MongoDB rejected the username or password in MONGO_URI. Special characters in the password must be URL-encoded.');
    }
    process.exit(1);
  });
