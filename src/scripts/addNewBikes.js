// Usage: npm run add-new-bikes   (uses MONGO_URI from .env or the environment)
// Adds any model from src/seed/bikes.js that the database doesn't have yet. Existing models are not changed.
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import { addMissingBikes } from '../seed/bikes.js';

try {
  await connectDB(process.env.MONGO_URI);
  const added = await addMissingBikes();
  console.log(added.length ? `Added: ${added.join(', ')}` : 'Nothing to add: every model is already in the database.');
} catch (err) {
  console.error(err.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
