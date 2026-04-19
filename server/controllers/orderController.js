import mongoose from "mongoose";
import Order from "../models/Order.js";
import Product from "../models/Product.js";

function validateUser(user) {
  if (!user?.name || !user?.email || !user?.phone || !user?.address) {
    const error = new Error("Name, email, phone, and address are required");
    error.statusCode = 400;
    throw error;
  }
}

export async function createOrder(req, res, next) {
  try {
    const { user, products } = req.body;
    validateUser(user);

    if (!Array.isArray(products) || products.length === 0) {
      const error = new Error("Order must include at least one product");
      error.statusCode = 400;
      throw error;
    }

    const productIds = products.map((item) => item.product);
    const hasInvalidProductId = productIds.some((productId) => !mongoose.Types.ObjectId.isValid(productId));
    if (hasInvalidProductId) {
      const error = new Error("One or more products are invalid");
      error.statusCode = 400;
      throw error;
    }

    const dbProducts = await Product.find({ _id: { $in: productIds } });
    const productMap = new Map(dbProducts.map((product) => [product._id.toString(), product]));

    const orderItems = products.map((item) => {
      if (!productMap.has(item.product)) {
        const error = new Error("One or more products are invalid");
        error.statusCode = 400;
        throw error;
      }

      const dbProduct = productMap.get(item.product);
      const quantity = Math.max(1, Number(item.quantity) || 1);
      return {
        product: dbProduct._id,
        quantity,
        price: dbProduct.price
      };
    });

    const totalAmount = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const order = await Order.create({
      user,
      products: orderItems,
      totalAmount
    });

    res.status(201).json({ order });
  } catch (error) {
    next(error);
  }
}

export async function getOrderById(req, res, next) {
  try {
    const order = await Order.findById(req.params.id).populate("products.product");
    if (!order) {
      const error = new Error("Order not found");
      error.statusCode = 404;
      throw error;
    }

    res.json({ order });
  } catch (error) {
    next(error);
  }
}
