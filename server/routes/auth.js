import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { wrap, fail, auth } from '../utils.js';

const router = Router();
const session = (u) => ({
  token: jwt.sign({ id: u._id }, process.env.JWT_SECRET, { expiresIn: '7d' }),
  user: { name: u.name, email: u.email, isAdmin: u.isAdmin },
});

router.post('/register', wrap(async (req, res) => {
  const name = String(req.body.name || '').trim();
  const email = String(req.body.email || '').trim().toLowerCase();
  const password = String(req.body.password || '');
  if (!name || !/^\S+@\S+\.\S+$/.test(email)) throw fail(400, 'Naam aur sahi email likhein');
  if (password.length < 6) throw fail(400, 'Password kam az kam 6 characters ka ho');
  if (await User.exists({ email })) throw fail(400, 'Yeh email pehle se registered hai');
  const user = await User.create({ name, email, password: await bcrypt.hash(password, 10) });
  res.status(201).json(session(user));
}));

router.post('/login', wrap(async (req, res) => {
  const user = await User.findOne({ email: String(req.body.email || '').trim().toLowerCase() });
  if (!user || !(await bcrypt.compare(String(req.body.password || ''), user.password)))
    throw fail(401, 'Email ya password ghalat hai');
  res.json(session(user));
}));

router.get('/me', auth, (req, res) => res.json(req.user));
export default router;
