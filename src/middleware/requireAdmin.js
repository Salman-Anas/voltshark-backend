import AdminSession from '../models/AdminSession.js';
import { sha256 } from '../lib/password.js';

// Expects "Authorization: Bearer <token>" from a login. Sets req.admin and req.adminSession.
export async function requireAdmin(req, res, next) {
  try {
    const token = /^Bearer\s+(\S+)$/i.exec(req.get('authorization') ?? '')?.[1];
    if (!token) return res.status(401).json({ error: 'Please log in.' });
    const session = await AdminSession.findOne({ tokenHash: sha256(token), expiresAt: { $gt: new Date() } }).populate('admin', 'username');
    if (!session?.admin) return res.status(401).json({ error: 'Your session has ended. Please log in again.' });
    req.admin = session.admin;
    req.adminSession = session;
    next();
  } catch (err) {
    next(err);
  }
}
