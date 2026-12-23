import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import authRoutes from './routes/auth.js';
import productRoutes from './routes/products.js';
import orderRoutes from './routes/orders.js';

const { PORT = 5000, MONGO_URI, JWT_SECRET } = process.env;

const app = express();
app.use(cors());
app.use(express.json({ limit: '100kb' }));
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api', (req, res) => res.status(404).json({ message: 'Route nahi mila' }));

// Production: React build ko isi server se serve karein
const dist = path.join(path.dirname(fileURLToPath(import.meta.url)), '../client/dist');
if (fs.existsSync(dist)) {
  app.use(express.static(dist));
  app.get('*', (req, res) => res.sendFile(path.join(dist, 'index.html')));
}

app.use((err, req, res, next) => {
  const bad = ['ValidationError', 'CastError'].includes(err.name) || err.type === 'entity.parse.failed';
  const status = err.status || (bad ? 400 : 500);
  if (status === 500) console.error(err);
  res.status(status).json({ message: status === 500 ? 'Server error' : err.message });
});

export async function connectDB() {
  if (!MONGO_URI || !JWT_SECRET) {
    throw new Error('MONGO_URI aur JWT_SECRET environment variables set karein');
  }
  if (mongoose.connection.readyState === 1) return;
  await mongoose.connect(MONGO_URI);
}

const isMainModule = process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isMainModule) {
  connectDB()
    .then(() => app.listen(PORT, () => console.log(`Pochuk API: http://localhost:${PORT}`)))
    .catch((e) => { console.error('MongoDB connect nahi hua:', e.message); process.exit(1); });
}

export default app;
