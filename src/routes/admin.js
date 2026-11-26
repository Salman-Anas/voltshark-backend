import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { Router } from 'express';
import multer from 'multer';
import Bike, { EDITABLE_FIELDS } from '../models/Bike.js';
import Order, { ORDER_STATUSES } from '../models/Order.js';

export const UPLOAD_DIR = path.resolve(import.meta.dirname, '../../uploads');
fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const IMAGE_TYPES = { 'image/jpeg': '.jpg', 'image/png': '.png', 'image/webp': '.webp', 'image/avif': '.avif' };

const upload = multer({
  storage: multer.diskStorage({
    destination: UPLOAD_DIR,
    filename: (req, file, cb) => cb(null, `${Date.now()}-${crypto.randomBytes(4).toString('hex')}${IMAGE_TYPES[file.mimetype]}`),
  }),
  limits: { fileSize: 8 * 1024 * 1024, files: 1 },
  fileFilter: (req, file, cb) => {
    if (IMAGE_TYPES[file.mimetype]) cb(null, true);
    else cb(Object.assign(new Error('Upload a JPG, PNG, WebP or AVIF image.'), { status: 400 }));
  },
});

const pick = (body = {}) => Object.fromEntries(Object.entries(body).filter(([k]) => EDITABLE_FIELDS.includes(k)));

const router = Router();

router.get('/bikes', async (req, res, next) => {
  try {
    res.json(await Bike.find().sort({ order: 1, createdAt: 1 }).lean());
  } catch (err) {
    next(err);
  }
});

router.post('/bikes', async (req, res, next) => {
  try {
    const last = await Bike.findOne().sort({ order: -1 }).select('order').lean();
    res.status(201).json(await Bike.create({ ...pick(req.body), order: (last?.order ?? 0) + 1 }));
  } catch (err) {
    next(err);
  }
});

router.put('/bikes/:id', async (req, res, next) => {
  try {
    const bike = await Bike.findById(req.params.id);
    if (!bike) return res.status(404).json({ error: 'That model no longer exists.' });
    const { order, ...changes } = pick(req.body);
    bike.set(changes);
    res.json(await bike.save());
  } catch (err) {
    next(err);
  }
});

router.delete('/bikes/:id', async (req, res, next) => {
  try {
    const bike = await Bike.findByIdAndDelete(req.params.id);
    if (!bike) return res.status(404).json({ error: 'That model no longer exists.' });
    res.json({ deleted: bike._id });
  } catch (err) {
    next(err);
  }
});

router.post('/uploads', (req, res, next) => {
  upload.single('image')(req, res, (err) => {
    if (err?.code === 'LIMIT_FILE_SIZE') return res.status(400).json({ error: 'Images must be 8 MB or smaller.' });
    if (err) return next(err);
    if (!req.file) return res.status(400).json({ error: 'Choose an image to upload.' });
    res.status(201).json({ url: `/uploads/${req.file.filename}` });
  });
});

// Order forms submitted from the site, newest first.
router.get('/orders', async (req, res, next) => {
  try {
    res.json(await Order.find().sort({ createdAt: -1 }).limit(1000).lean());
  } catch (err) {
    next(err);
  }
});

router.patch('/orders/:id', async (req, res, next) => {
  try {
    const status = req.body?.status;
    if (!ORDER_STATUSES.includes(status)) return res.status(400).json({ error: 'Pick a valid status.' });
    const order = await Order.findByIdAndUpdate(req.params.id, { status }, { returnDocument: 'after' }).lean();
    if (!order) return res.status(404).json({ error: 'That form no longer exists.' });
    res.json(order);
  } catch (err) {
    next(err);
  }
});

router.delete('/orders/:id', async (req, res, next) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.id);
    if (!order) return res.status(404).json({ error: 'That form no longer exists.' });
    res.json({ deleted: order._id });
  } catch (err) {
    next(err);
  }
});

export default router;
