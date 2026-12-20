import { Router } from 'express';
import Product from '../models/Product.js';
import { wrap, fail, auth, admin } from '../utils.js';

const router = Router();
const FIELDS = ['name', 'description', 'category', 'type', 'color', 'image', 'price', 'sizes', 'stock'];
const pick = (body) => Object.fromEntries(FIELDS.filter((f) => body[f] !== undefined).map((f) => [f, body[f]]));

router.get('/', wrap(async (req, res) => {
  const { category, search, sort } = req.query;
  const q = {};
  if (category) q.category = String(category);
  if (search) q.name = { $regex: String(search).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' };
  const order = sort === 'low' ? { price: 1 } : sort === 'high' ? { price: -1 } : { createdAt: -1 };
  res.json(await Product.find(q).sort(order));
}));

router.get('/:id', wrap(async (req, res) => {
  const p = await Product.findById(req.params.id);
  if (!p) throw fail(404, 'Product nahi mila');
  res.json(p);
}));

router.post('/', auth, admin, wrap(async (req, res) => {
  res.status(201).json(await Product.create(pick(req.body)));
}));

router.put('/:id', auth, admin, wrap(async (req, res) => {
  const p = await Product.findByIdAndUpdate(req.params.id, pick(req.body), { new: true, runValidators: true });
  if (!p) throw fail(404, 'Product nahi mila');
  res.json(p);
}));

router.delete('/:id', auth, admin, wrap(async (req, res) => {
  if (!(await Product.findByIdAndDelete(req.params.id))) throw fail(404, 'Product nahi mila');
  res.json({ message: 'Delete ho gaya' });
}));

export default router;
