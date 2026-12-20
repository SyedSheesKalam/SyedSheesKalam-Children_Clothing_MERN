import jwt from 'jsonwebtoken';
import User from './models/User.js';

export const wrap = (fn) => (req, res, next) => fn(req, res, next).catch(next);
export const fail = (status, message) => Object.assign(new Error(message), { status });

export const auth = wrap(async (req, res, next) => {
  const token = req.headers.authorization?.replace('Bearer ', '');
  let id;
  try { id = jwt.verify(token, process.env.JWT_SECRET).id; }
  catch { throw fail(401, 'Pehle login karein'); }
  req.user = await User.findById(id).select('-password');
  if (!req.user) throw fail(401, 'Pehle login karein');
  next();
});

export const admin = (req, res, next) =>
  req.user.isAdmin ? next() : next(fail(403, 'Sirf admin ke liye'));
