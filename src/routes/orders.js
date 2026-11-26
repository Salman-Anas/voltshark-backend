import { Router } from 'express';
import Bike from '../models/Bike.js';
import Order, { ORDER_OPTIONS } from '../models/Order.js';

const MAX_ADVANCE_QTY = 20;
const router = Router();

router.post('/', async (req, res, next) => {
  try {
    const { bike: slug, option, quantity, color, name, phone, email, city, address } = req.body ?? {};
    const bike = await Bike.findOne({ slug: String(slug ?? '') });
    if (!bike) return res.status(400).json({ error: 'That model is no longer available.' });

    const open = {
      'in-stock': bike.inStock.qty > 0,
      production: bike.production.qty > 0,
      'advance-booking': bike.advanceBooking.enabled,
    };
    if (!ORDER_OPTIONS.includes(option) || !open[option]) {
      return res.status(400).json({ error: 'That option is no longer available. Refresh the page to see what is.' });
    }

    const source = { 'in-stock': bike.inStock, production: bike.production, 'advance-booking': bike.advanceBooking }[option];
    const max = option === 'advance-booking' ? MAX_ADVANCE_QTY : source.qty;
    const qty = Number(quantity);
    const unitPrice = source.price || bike.price;
    const total = unitPrice * (Number.isInteger(qty) ? qty : 0);
    const advancePercent = option === 'advance-booking' ? bike.advanceBooking.percent : 0;

    const order = new Order({
      name,
      phone: String(phone ?? '').replace(/[\s-]/g, ''),
      email,
      city,
      address,
      bike: bike._id,
      model: bike.name,
      option,
      color: bike.colors.some((c) => c.name === color) ? color : '',
      quantity: qty,
      unitPrice,
      total,
      advancePercent,
      advanceAmount: Math.round((total * advancePercent) / 100),
    });

    const fields = {};
    const invalid = order.validateSync();
    if (invalid) Object.entries(invalid.errors).forEach(([k, v]) => (fields[k] = v.message));
    if (!Number.isInteger(qty) || qty < 1) fields.quantity = 'Enter a quantity of 1 or more';
    else if (qty > max) fields.quantity = `Only ${max} available`;
    if (Object.keys(fields).length) return res.status(400).json({ error: 'Some fields need fixing.', fields });

    await order.save();
    res.status(201).json({
      ref: order._id.toString().slice(-6).toUpperCase(),
      name: order.name,
      phone: order.phone,
      email: order.email,
      model: order.model,
      option: order.option,
      quantity: order.quantity,
      total: order.total,
      advanceAmount: order.advanceAmount,
    });
  } catch (err) {
    next(err);
  }
});

export default router;
