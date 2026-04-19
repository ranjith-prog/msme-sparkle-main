import crypto from "crypto";
import { getRazorpayClient } from "../config/razorpay.js";
import Order from "../models/Order.js";

export async function createRazorpayOrder(req, res, next) {
  try {
    const { orderId, amount } = req.body;
    const order = await Order.findById(orderId);

    if (!order) {
      const error = new Error("Order not found");
      error.statusCode = 404;
      throw error;
    }

    if (order.paymentStatus === "paid") {
      const error = new Error("Order is already paid");
      error.statusCode = 400;
      throw error;
    }

    if (Number(amount) !== order.totalAmount) {
      const error = new Error("Payment amount does not match order total");
      error.statusCode = 400;
      throw error;
    }

    const razorpay = getRazorpayClient();
    const razorpayOrder = await razorpay.orders.create({
      amount: Math.round(order.totalAmount * 100),
      currency: "INR",
      receipt: `msme_${order._id}`,
      notes: {
        internalOrderId: order._id.toString()
      }
    });

    order.payment.razorpayOrderId = razorpayOrder.id;
    await order.save();

    res.status(201).json({ razorpayOrder });
  } catch (error) {
    next(error);
  }
}

export async function verifyPayment(req, res, next) {
  try {
    const {
      orderId,
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature
    } = req.body;

    const order = await Order.findById(orderId);
    if (!order) {
      const error = new Error("Order not found");
      error.statusCode = 404;
      throw error;
    }

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    if (expectedSignature !== razorpay_signature) {
      order.paymentStatus = "failed";
      await order.save();
      const error = new Error("Invalid payment signature");
      error.statusCode = 400;
      throw error;
    }

    order.paymentStatus = "paid";
    order.orderStatus = "processing";
    order.payment = {
      razorpayOrderId: razorpay_order_id,
      razorpayPaymentId: razorpay_payment_id,
      razorpaySignature: razorpay_signature,
      paidAt: new Date()
    };
    await order.save();

    res.json({ message: "Payment verified", order });
  } catch (error) {
    next(error);
  }
}
