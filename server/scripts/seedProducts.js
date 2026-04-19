import dotenv from "dotenv";
import mongoose from "mongoose";
import Product from "../models/Product.js";

dotenv.config();

const products = [
  {
    name: "CNC Vertical Machining Centre",
    price: 1850000,
    category: "Machinery",
    featured: true,
    stock: 6,
    image: "https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?auto=format&fit=crop&w=900&q=80",
    description:
      "High-rigidity CNC machining centre for precision milling, drilling, and production training."
  },
  {
    name: "Precision Surface Grinder",
    price: 620000,
    category: "Grinding",
    featured: true,
    stock: 12,
    image: "https://images.unsplash.com/photo-1581092919535-7146ff1a590b?auto=format&fit=crop&w=900&q=80",
    description:
      "Industrial grinder built for flatness-critical die, mould, and tool room finishing operations."
  },
  {
    name: "Digital Vernier Caliper Set",
    price: 4200,
    category: "Inspection",
    featured: true,
    stock: 80,
    image: "https://images.unsplash.com/photo-1581092334247-6a58dfd3f5d6?auto=format&fit=crop&w=900&q=80",
    description:
      "Durable stainless-steel digital caliper set for accurate inspection and workshop measurement."
  },
  {
    name: "Hydraulic Press Tool Kit",
    price: 145000,
    category: "Press Tools",
    featured: true,
    stock: 18,
    image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=900&q=80",
    description:
      "Modular press tool kit for sheet metal forming, assembly trials, and die maintenance work."
  },
  {
    name: "Mould Base Assembly",
    price: 78000,
    category: "Moulds",
    featured: false,
    stock: 20,
    image: "https://images.unsplash.com/photo-1581092795442-d153057d38ed?auto=format&fit=crop&w=900&q=80",
    description:
      "Standardized mould base with hardened plates, guide pillars, and precision alignment support."
  },
  {
    name: "Lathe Tool Holder Set",
    price: 26500,
    category: "Cutting Tools",
    featured: false,
    stock: 45,
    image: "https://images.unsplash.com/photo-1581092162384-8987c1d64718?auto=format&fit=crop&w=900&q=80",
    description:
      "Quick-change turning holder set for training centres, job shops, and small batch manufacturing."
  },
  {
    name: "Bench Drilling Machine",
    price: 52000,
    category: "Machinery",
    featured: false,
    stock: 22,
    image: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=900&q=80",
    description:
      "Compact bench drilling system suitable for workshops, prototyping labs, and technical institutes."
  },
  {
    name: "Tool Presetter Station",
    price: 310000,
    category: "Inspection",
    featured: false,
    stock: 9,
    image: "https://images.unsplash.com/photo-1581091215367-59ab6bcd7975?auto=format&fit=crop&w=900&q=80",
    description:
      "Preset and inspect cutting tools before CNC operations to reduce downtime and setup variation."
  }
];

async function seed() {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is not configured");
    }

    await mongoose.connect(process.env.MONGO_URI);
    await Product.deleteMany({});
    await Product.insertMany(products);
    console.log(`Seeded ${products.length} products`);
    await mongoose.disconnect();
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
}

seed();
