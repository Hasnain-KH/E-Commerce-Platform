const path = require('path');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Product = require('../models/Product');
const products = require('../data/products');

dotenv.config({ path: path.join(__dirname, '..', '..', '..', '.env') });

const seedProducts = async () => {
  try {
    await connectDB();

    await Product.deleteMany();
    const createdProducts = await Product.insertMany(products);

    console.log(`Seed complete. Inserted ${createdProducts.length} products.`);
    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error(`Seeding failed: ${error.message}`);
    process.exit(1);
  }
};

seedProducts();
