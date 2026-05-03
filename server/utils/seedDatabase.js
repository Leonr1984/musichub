const mongoose = require("mongoose");
const Product = require("../models/Product");
const mockProducts = require("./seedProducts");
require("dotenv").config();

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB Connected");

    await Product.deleteMany({});
    console.log("Existing products cleared");

    const products = await Product.insertMany(mockProducts);
    console.log(`${products.length} products added successfully`);

    process.exit(0);
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
};

seedDatabase();
