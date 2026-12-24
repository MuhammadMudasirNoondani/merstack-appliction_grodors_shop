import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Product from '../models/product.model.js';

dotenv.config();

const products = [
  { name: 'Fresh Mixed Vegetables 500g', category: 'Vegetables', price: 320, offerPrice: 275, image: ['1749178557738veg.png'], description: ['Fresh seasonal vegetables', 'Washed and ready to cook', 'Packed for freshness'] },
  { name: 'Farm Fresh Vegetables 1kg', category: 'Vegetables', price: 450, offerPrice: 399, image: ['1749178617827veg.png'], description: ['Quality seasonal produce', 'Ideal for everyday meals', 'Freshly packed'] },
  { name: 'Organic Vegetable Pack', category: 'Vegetables', price: 520, offerPrice: 475, image: ['1749178832436veg.png'], description: ['A selection of fresh vegetables', 'Great for salads and cooking', 'Carefully packed'] },
  { name: 'Fresh Vegetable Basket', category: 'Vegetables', price: 650, offerPrice: 599, image: ['1749178973412veg.png'], description: ['Daily-use vegetable selection', 'Fresh and flavourful', 'Great value family pack'] },
  { name: 'Grocery Essentials Pack', category: 'Grains', price: 890, offerPrice: 799, image: ['1749541542033download (8).jpg'], description: ['Everyday pantry essential', 'Quality selected product', 'Suitable for family use'] },
  { name: 'Daily Kitchen Product', category: 'Dairy', price: 420, offerPrice: 375, image: ['1749541579900download (11).jpg'], description: ['Quality grocery item', 'Useful for daily meals', 'Packed with care'] },
  { name: 'Fresh Food Selection', category: 'Fruits', price: 560, offerPrice: 499, image: ['1749541613813download (7).jpg'], description: ['Selected fresh food item', 'Great for everyday use', 'Quality checked'] },
  { name: 'Family Grocery Value Pack', category: 'Snacks', price: 700, offerPrice: 649, image: ['1749541644900download (10).jpg'], description: ['Value pack for your home', 'Convenient pantry choice', 'Packed for freshness'] },
];

if (!process.env.MONGO_URI) {
  console.error('MONGO_URI is missing. Add it to backend/.env before seeding.');
  process.exit(1);
}

try {
  await mongoose.connect(process.env.MONGO_URI);
  const operations = products.map((product) => ({
    updateOne: {
      filter: { name: product.name },
      update: { $set: { ...product, inStock: true } },
      upsert: true,
    },
  }));
  const result = await Product.bulkWrite(operations);
  console.log(`Seed complete. Inserted: ${result.upsertedCount}; updated: ${result.modifiedCount}.`);
  console.log(`Total seeded product records: ${products.length}`);
} catch (error) {
  console.error('Product seeding failed:', error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
