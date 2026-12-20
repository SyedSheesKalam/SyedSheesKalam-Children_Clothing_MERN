import mongoose from 'mongoose';

export default mongoose.model('Product', new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String, default: '' },
  category: { type: String, required: true, enum: ['Boys', 'Girls', 'Baby'] },
  type: { type: String, enum: ['shirt', 'frock', 'romper', 'hoodie', 'pants'], default: 'shirt' },
  color: { type: String, default: '#ff6b9d' },
  image: { type: String, default: '' },
  price: { type: Number, required: true, min: 1 },
  sizes: { type: [String], default: ['2-3Y', '4-5Y', '6-7Y'] },
  stock: { type: Number, default: 10, min: 0 },
}, { timestamps: true }));
