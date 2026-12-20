import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import Product from '../models/Product.js';
import User from '../models/User.js';

const baby = ['0-3M', '3-6M', '6-12M'];
const categoryImages = {
  Boys: [
    'https://plus.unsplash.com/premium_photo-1691367782367-2bd37f646abc?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1529776292731-c2246c65df5a?auto=format&fit=crop&w=900&q=85',
    'https://plus.unsplash.com/premium_photo-1693242804074-20a78966f4e6?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1596392927852-2a18c336fb78?auto=format&fit=crop&w=900&q=85',
    'https://plus.unsplash.com/premium_photo-1706151505903-cbc06977f01d?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1529756148791-fbca69bfe693?auto=format&fit=crop&w=900&q=85',
    'https://plus.unsplash.com/premium_photo-1769983345939-c180c438842d?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1790434959022-4a8d79f704ab?auto=format&fit=crop&w=900&q=85',
  ],
  Girls: [
    'https://plus.unsplash.com/premium_photo-1664373233029-7238db68d0a2?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1578897367107-2828e351c8a8?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1566454544259-f4b94c3d758c?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1491013516836-7db643ee125a?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1519457431-44ccd64a579b?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1513791149369-f88da26c8e93?w=900',
    '/products/pretty-purple-pants.jpe',
    'https://images.unsplash.com/photo-1596870230751-ebdfce98ec42?auto=format&fit=crop&w=900&q=85',
  ],
  Baby: [
    'https://plus.unsplash.com/premium_photo-1675183689638-a68fe7048da9?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1617331140180-e8262094733a?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1622290319146-7b63df48a635?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1544126592-807ade215a0b?auto=format&fit=crop&w=900&q=85',
    '/products/bear-warm-hoodie.jpe',
    'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1522771930-78848d9293e8?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1694605735367-3e093cbce851?w=900',
  ],
};
const imageIndexes = { Boys: 0, Girls: 0, Baby: 0 };
const p = (name, category, type, color, price, extra = {}) => ({
  name, category, type, color, price, stock: 15,
  description: `${name}: naram, aaram-deh kapra jo bachon ki nazuk skin ke liye behtareen hai.`,
  image: categoryImages[category][imageIndexes[category]++ % categoryImages[category].length],
  ...extra,
});

const products = [
  p('Dino Fun T-Shirt', 'Boys', 'shirt', '#2ec4b6', 950),
  p('Rocket Hoodie', 'Boys', 'hoodie', '#4361ee', 2200),
  p('Explorer Pants', 'Boys', 'pants', '#c08552', 1450),
  p('Sunshine Tee', 'Boys', 'shirt', '#ffb703', 850),
  p('Sports Polo Shirt', 'Boys', 'shirt', '#00a8cc', 1150),
  p('Blue Denim Pants', 'Boys', 'pants', '#3a86ff', 1750),
  p('Tiger Winter Hoodie', 'Boys', 'hoodie', '#ff8500', 2450),
  p('Casual Green Shirt', 'Boys', 'shirt', '#43aa8b', 1050),
  p('School Check Pants', 'Boys', 'pants', '#6d597a', 1550),
  p('Princess Frock', 'Girls', 'frock', '#ff5d8f', 2500),
  p('Lavender Party Frock', 'Girls', 'frock', '#9d4edd', 2800),
  p('Strawberry Top', 'Girls', 'shirt', '#ef476f', 900),
  p('Cozy Pink Hoodie', 'Girls', 'hoodie', '#ff8fab', 2100),
  p('Rainbow Summer Dress', 'Girls', 'frock', '#ff006e', 2350),
  p('Unicorn Tee', 'Girls', 'shirt', '#8338ec', 980),
  p('Peach Floral Frock', 'Girls', 'frock', '#ffafcc', 2700),
  p('Pretty Purple Pants', 'Girls', 'pants', '#b5179e', 1650, { image: null }),
  p('Rose Cozy Hoodie', 'Girls', 'hoodie', '#c9184a', 2250),
  p('Cloud Soft Romper', 'Baby', 'romper', '#4cc9f0', 1200, { sizes: baby }),
  p('Bunny Romper', 'Baby', 'romper', '#f78c6b', 1300, { sizes: baby }),
  p('Mint Baby Frock', 'Baby', 'frock', '#52b788', 1600, { sizes: baby }),
  p('Tiny Star Pants', 'Baby', 'pants', '#7b2cbf', 750, { sizes: baby }),
  p('Cotton Baby T-Shirt', 'Baby', 'shirt', '#ffd166', 650, { sizes: baby }),
  p('Bear Warm Hoodie', 'Baby', 'hoodie', '#bc6c25', 1450, { sizes: baby, image: null }),
  p('Little Duck Romper', 'Baby', 'romper', '#fca311', 1250, { sizes: baby }),
  p('Sweet Dream Baby Frock', 'Baby', 'frock', '#ffcad4', 1700, { sizes: baby }),
  p('Soft Cloud Pants', 'Baby', 'pants', '#90dbf4', 850, { sizes: baby }),
];

const { MONGO_URI, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
if (!MONGO_URI || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
  console.error('.env mein MONGO_URI, ADMIN_EMAIL aur ADMIN_PASSWORD set karein');
  process.exit(1);
}
await mongoose.connect(MONGO_URI);
let added = 0;
for (const product of products) {
  const result = await Product.updateOne({ name: product.name }, { $set: product }, { upsert: true });
  if (result.upsertedCount) added++;
}
console.log(`${products.length} catalog products ready hain (${added} naye add hue)`);
await User.updateOne(
  { email: ADMIN_EMAIL.toLowerCase() },
  { name: 'Pochuk Admin', password: await bcrypt.hash(ADMIN_PASSWORD, 10), isAdmin: true },
  { upsert: true });
console.log('Admin tayyar:', ADMIN_EMAIL);
await mongoose.disconnect();
