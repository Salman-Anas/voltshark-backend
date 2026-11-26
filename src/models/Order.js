import mongoose from 'mongoose';

export const ORDER_OPTIONS = ['in-stock', 'production', 'advance-booking'];
export const ORDER_STATUSES = ['new', 'contacted', 'confirmed', 'cancelled'];

// A purchase request from the site. Prices are worked out on the server from the bike at the time of the request.
const orderSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Enter your full name'], trim: true, maxlength: 80 },
    phone: {
      type: String,
      required: [true, 'Enter your phone number'],
      trim: true,
      match: [/^03\d{9}$/, 'Enter an 11-digit number starting with 03'],
    },
    email: {
      type: String,
      required: [true, 'Enter your email address'],
      trim: true,
      lowercase: true,
      maxlength: 120,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Enter a valid email address'],
    },
    city: { type: String, required: [true, 'Enter your city'], trim: true, maxlength: 60 },
    address: { type: String, trim: true, maxlength: 300, default: '' },

    bike: { type: mongoose.Schema.Types.ObjectId, ref: 'Bike', required: true },
    model: { type: String, required: true },
    option: { type: String, enum: ORDER_OPTIONS, required: true },
    color: { type: String, trim: true, maxlength: 40, default: '' },
    quantity: { type: Number, required: true, min: 1 },
    unitPrice: { type: Number, min: 0, default: 0 },
    total: { type: Number, min: 0, default: 0 },
    advancePercent: { type: Number, min: 0, max: 100, default: 0 },
    advanceAmount: { type: Number, min: 0, default: 0 },

    status: { type: String, enum: ORDER_STATUSES, default: 'new' },
  },
  { timestamps: true }
);

export default mongoose.model('Order', orderSchema);
