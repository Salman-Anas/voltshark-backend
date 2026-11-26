import mongoose from 'mongoose';

export const SESSION_HOURS = 12;

// One row per logged-in browser. Only a hash of the token is stored; MongoDB removes rows once they expire.
const sessionSchema = new mongoose.Schema({
  admin: { type: mongoose.Schema.Types.ObjectId, ref: 'Admin', required: true },
  tokenHash: { type: String, required: true, unique: true },
  expiresAt: { type: Date, required: true },
});
sessionSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export default mongoose.model('AdminSession', sessionSchema);
