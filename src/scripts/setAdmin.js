// Usage: npm run set-admin   (reads ADMIN_USERNAME, ADMIN_PASSWORD and MONGO_URI from .env or the environment)
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import { setAdmin } from '../seed/admin.js';

try {
  await connectDB(process.env.MONGO_URI);
  const admin = await setAdmin();
  console.log(`Saved admin "${admin.username}". Any existing logins for it were ended.`);
} catch (err) {
  console.error(err.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
