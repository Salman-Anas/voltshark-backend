import crypto from 'node:crypto';
import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import Admin from '../models/Admin.js';
import AdminSession, { SESSION_HOURS } from '../models/AdminSession.js';
import { hashPassword, sha256, verifyPassword } from '../lib/password.js';
import { requireAdmin } from '../middleware/requireAdmin.js';

const router = Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  skipSuccessfulRequests: true,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { error: 'Too many login attempts. Try again in 15 minutes.' },
});

// Compared against when the username doesn't exist, so a wrong username takes as long as a wrong password.
const dummyHash = hashPassword(crypto.randomBytes(16).toString('hex'));

router.post('/login', loginLimiter, async (req, res, next) => {
  try {
    const username = String(req.body?.username ?? '').trim();
    const password = String(req.body?.password ?? '');
    if (!username || !password) return res.status(400).json({ error: 'Enter your username and password.' });

    const admin = await Admin.findOne({ usernameKey: username.toLowerCase() });
    const ok = await verifyPassword(password, admin ? admin.passwordHash : await dummyHash);
    if (!admin || !ok) return res.status(401).json({ error: 'Wrong username or password.' });

    const token = crypto.randomBytes(32).toString('base64url');
    const expiresAt = new Date(Date.now() + SESSION_HOURS * 60 * 60 * 1000);
    await AdminSession.create({ admin: admin._id, tokenHash: sha256(token), expiresAt });
    res.json({ token, username: admin.username, expiresAt });
  } catch (err) {
    next(err);
  }
});

router.get('/me', requireAdmin, (req, res) => {
  res.json({ username: req.admin.username, expiresAt: req.adminSession.expiresAt });
});

router.post('/logout', requireAdmin, async (req, res, next) => {
  try {
    await req.adminSession.deleteOne();
    res.json({ loggedOut: true });
  } catch (err) {
    next(err);
  }
});

export default router;
