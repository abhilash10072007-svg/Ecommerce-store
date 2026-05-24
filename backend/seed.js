const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config();

const products = [
  {
    name: "iPhone 15 Pro",
    description: "Latest Apple smartphone with A17 Pro chip, titanium design, 48MP camera",
    price: 999,
    stock: 50,
    category: "Electronics",
    imageUrl: "https://images.unsplash.com/photo-1696446701796-612f10ff7c4c?w=200",
  },
  {
    name: "MacBook Pro M3",
    description: "Apple MacBook Pro with M3 chip, 16GB RAM, 512GB SSD, 14-inch display",
    price: 1499,
    stock: 30,
    category: "Electronics",
    imageUrl: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=200",
  },
  {
    name: "Nike Air Max",
    description: "Comfortable running shoes with air cushion technology, breathable mesh",
    price: 120,
    stock: 100,
    category: "Footwear",
    imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200",
  },
  {
    name: "Sony WH-1000XM5",
    description: "Wireless noise-cancelling headphones with 30-hour battery life",
    price: 299,
    stock: 75,
    category: "Electronics",
    imageUrl: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=200",
  },
  {
    name: "Premium Coffee Mug",
    description: "Ceramic coffee mug, 350ml capacity, dishwasher and microwave safe",
    price: 15,
    stock: 200,
    category: "Home",
    imageUrl: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=200",
  },
  {
    name: "Smart Watch",
    description: "Fitness tracker with heart rate monitor, GPS, 7-day battery life",
    price: 249,
    stock: 45,
    category: "Electronics",
    imageUrl: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=200",
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect('mongodb://localhost:27017/ecommerce');
    await Product.deleteMany();
    await Product.insertMany(products);
    console.log('✅ Database seeded successfully!');
    process.exit();
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
