import { Router } from 'express';
import Bike from '../models/Bike.js';

const router = Router();

router.get('/', async (req, res, next) => {
  try {
    res.json(await Bike.find().sort({ order: 1, createdAt: 1 }).lean());
  } catch (err) {
    next(err);
  }
});

router.get('/:slug', async (req, res, next) => {
  try {
    const bike = await Bike.findOne({ slug: req.params.slug }).lean();
    if (!bike) return res.status(404).json({ error: 'No model with that name.' });
    res.json(bike);
  } catch (err) {
    next(err);
  }
});

export default router;
