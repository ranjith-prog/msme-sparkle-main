import Product from "../models/Product.js";

export async function getProducts(req, res, next) {
  try {
    const { featured, limit } = req.query;
    const filter = {};

    if (featured === "true") {
      filter.featured = true;
    }

    const query = Product.find(filter).sort({ createdAt: -1 });
    if (limit) {
      query.limit(Math.min(Number(limit) || 12, 50));
    }

    const products = await query;
    res.json({ products });
  } catch (error) {
    next(error);
  }
}

export async function getProductById(req, res, next) {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      const error = new Error("Product not found");
      error.statusCode = 404;
      throw error;
    }

    res.json({ product });
  } catch (error) {
    next(error);
  }
}

export async function createProduct(req, res, next) {
  try {
    const product = await Product.create(req.body);
    res.status(201).json({ product });
  } catch (error) {
    next(error);
  }
}
