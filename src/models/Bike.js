import mongoose from 'mongoose';

export const IMAGE_KINDS = ['photo', 'battery', 'motor'];

const money = { type: Number, min: [0, 'Price cannot be negative'], default: 0 };
const qty = { type: Number, min: [0, 'Quantity cannot be negative'], default: 0, validate: { validator: Number.isInteger, message: 'Use a whole number' } };

const colorSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Name the colour'], trim: true, maxlength: 40 },
    hex: { type: String, trim: true, match: [/^#[0-9a-f]{6}$/i, 'Use a hex colour like #1f9d55'], default: '#111111' },
    // Optional second colour (pinstripes, seat), shown as a split swatch.
    accent: { type: String, trim: true, match: [/^$|^#[0-9a-f]{6}$/i, 'Use a hex colour like #d4a640'], default: '' },
    // Optional photo of the bike in this colour; picking the swatch on the site shows it.
    image: { type: String, trim: true, maxlength: 300, default: '' },
  },
  { _id: false }
);

// The first image is the cover. Images with a title also appear in the walk-around.
const imageSchema = new mongoose.Schema(
  {
    url: { type: String, required: true, trim: true, maxlength: 300 },
    title: { type: String, trim: true, maxlength: 80, default: '' },
    body: { type: String, trim: true, maxlength: 400, default: '' },
    kind: { type: String, enum: IMAGE_KINDS, default: 'photo' },
  },
  { _id: false }
);

// x / y are percentages on the anatomy image.
const hotspotSchema = new mongoose.Schema(
  {
    x: { type: Number, min: 0, max: 100, required: true },
    y: { type: Number, min: 0, max: 100, required: true },
    title: { type: String, required: [true, 'Give the point a title'], trim: true, maxlength: 60 },
    body: { type: String, trim: true, maxlength: 300, default: '' },
  },
  { _id: false }
);

const bikeSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: [true, 'Enter a URL name'],
      unique: true,
      trim: true,
      lowercase: true,
      maxlength: 40,
      match: [/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Use lowercase letters, numbers and dashes'],
    },
    name: { type: String, required: [true, 'Enter the model name'], trim: true, maxlength: 40 },
    tagline: { type: String, trim: true, maxlength: 160, default: '' },
    description: { type: String, trim: true, maxlength: 2000, default: '' },
    // Display order on the site. Set automatically when a model is created.
    order: { type: Number, default: 0 },

    topSpeed: { type: Number, required: [true, 'Enter a top speed'], min: [1, 'Enter a top speed'], max: [300, 'That top speed is too high'], default: 60 },
    mileage: { type: Number, required: [true, 'Enter the range per charge'], min: [1, 'Enter the range per charge'], max: [1000, 'That range is too high'], default: 60 },
    chargeTime: { type: Number, required: [true, 'Enter a charging time'], min: [0.1, 'Enter a charging time'], max: [48, 'Charging time is too long'], default: 4 },
    battery: { type: String, trim: true, maxlength: 60, default: '' },
    motor: { type: String, trim: true, maxlength: 60, default: '' },

    price: money,
    colors: { type: [colorSchema], default: [] },

    inStock: { qty, price: money },
    production: { qty, price: money, edd: { type: Date, default: null } },
    advanceBooking: {
      enabled: { type: Boolean, default: false },
      price: money,
      // Share of the price paid up front, in percent.
      percent: { type: Number, min: [0, 'Use 0 to 100'], max: [100, 'Use 0 to 100'], default: 0 },
      condition: { type: String, trim: true, maxlength: 600, default: '' },
    },

    images: { type: [imageSchema], default: [] },
    anatomy: {
      image: { type: String, trim: true, maxlength: 300, default: '' },
      hotspots: { type: [hotspotSchema], default: [] },
    },
  },
  { timestamps: true }
);

export const EDITABLE_FIELDS = Object.keys(bikeSchema.paths)
  .map((p) => p.split('.')[0])
  .filter((p, i, all) => !['_id', '__v', 'createdAt', 'updatedAt'].includes(p) && all.indexOf(p) === i);

export default mongoose.model('Bike', bikeSchema);
