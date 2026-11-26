import Admin from '../models/Admin.js';
import AdminSession from '../models/AdminSession.js';
import { hashPassword, MIN_PASSWORD_LENGTH } from '../lib/password.js';

function credentialsFromEnv() {
  const username = process.env.ADMIN_USERNAME?.trim();
  const password = process.env.ADMIN_PASSWORD;
  if (!username || !password) return null;
  if (password.length < MIN_PASSWORD_LENGTH) throw new Error(`ADMIN_PASSWORD must be at least ${MIN_PASSWORD_LENGTH} characters.`);
  return { username, password };
}

// Creates the first admin from ADMIN_USERNAME / ADMIN_PASSWORD when the database has none.
export async function ensureAdmin() {
  if (await Admin.estimatedDocumentCount()) return;
  const creds = credentialsFromEnv();
  if (!creds) {
    console.warn('No admin account yet. Set ADMIN_USERNAME and ADMIN_PASSWORD, then restart to create one.');
    return;
  }
  await Admin.create({ username: creds.username, usernameKey: creds.username, passwordHash: await hashPassword(creds.password) });
  console.log(`Created admin account "${creds.username}"`);
}

// Creates the admin or replaces its password (npm run set-admin), and logs out its existing sessions.
export async function setAdmin() {
  const creds = credentialsFromEnv();
  if (!creds) throw new Error('Set ADMIN_USERNAME and ADMIN_PASSWORD first.');
  const admin = await Admin.findOneAndUpdate(
    { usernameKey: creds.username.toLowerCase() },
    { username: creds.username, usernameKey: creds.username, passwordHash: await hashPassword(creds.password) },
    { upsert: true, returnDocument: 'after' }
  );
  await AdminSession.deleteMany({ admin: admin._id });
  return admin;
}
