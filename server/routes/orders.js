import { Router } from 'express';
import Order from '../models/Order.js';
import Product from '../models/Product.js';
import { wrap, fail, auth, admin } from '../utils.js';

const router = Router();
router.use(auth);

const restock = (items) => Promise.all(
  items.map((i) => Product.updateOne({ _id: i.product }, { $inc: { stock: i.qty } })));

// Prices hamesha database se li jati hain, browser par bharosa nahi
router.post('/', wrap(async (req, res) => {
  const { items, shipping = {} } = req.body;
  if (!Array.isArray(items) || !items.length) throw fail(400, 'Cart khali hai');
  const ship = {};
  for (const f of ['name', 'phone', 'address', 'city']) {
    ship[f] = String(shipping[f] || '').trim();
    if (!ship[f]) throw fail(400, 'Delivery ki poori maloomat likhein');
  }
  if (!/^[0-9+\- ]{10,15}$/.test(ship.phone)) throw fail(400, 'Sahi phone number likhein');

  const done = [];
  try {
    for (const item of items) {
      const qty = Number(item?.qty);
      const size = String(item?.size);
      if (!Number.isInteger(qty) || qty < 1 || qty > 20) throw fail(400, 'Quantity ghalat hai');
      const p = await Product.findOneAndUpdate(
        { _id: String(item.product), sizes: size, stock: { $gte: qty } },
        { $inc: { stock: -qty } });
      if (!p) throw fail(400, 'Koi item stock mein nahi ya size ghalat hai');
      done.push({ product: p._id, name: p.name, size, qty, price: p.price });
    }
    const subtotal = done.reduce((s, i) => s + i.price * i.qty, 0);
    const delivery = subtotal >= 3000 ? 0 : 200;
    const order = await Order.create({
      user: req.user._id, items: done, shipping: ship, delivery, total: subtotal + delivery,
    });
    res.status(201).json(order);
  } catch (e) {
    await restock(done);
    throw e;
  }
}));

router.get('/mine', wrap(async (req, res) => {
  res.json(await Order.find({ user: req.user._id }).sort({ createdAt: -1 }));
}));

router.get('/', admin, wrap(async (req, res) => {
  res.json(await Order.find().populate('user', 'name email').sort({ createdAt: -1 }));
}));

router.put('/:id/status', admin, wrap(async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) throw fail(404, 'Order nahi mila');
  if (order.status === 'Cancelled') throw fail(400, 'Cancelled order change nahi ho sakta');
  order.status = String(req.body.status);
  await order.save();
  if (order.status === 'Cancelled') await restock(order.items);
  res.json(order);
}));

export default router;
