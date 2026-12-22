import { Order } from "../models/Order.js";
import { Payment } from "../models/Payment.js";
import { Cart } from "../models/Cart.js";
import { env } from "../config/env.js";
import { getRazorpayClient, isRazorpayConfigured } from "../config/razorpay.js";
import { sendEmail } from "../config/mailer.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import {
  verifyRazorpaySignature,
  verifyWebhookSignature,
} from "../utils/crypto.js";

export const createRazorpayOrder = asyncHandler(async (req, res) => {
  const { orderId } = req.validatedBody;
  if (!isRazorpayConfigured()) {
    return res.status(503).json({
      error:
        "Razorpay is not configured yet. Add test keys (RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET) in server/.env.",
    });
  }

  const order = await Order.findOne({ _id: orderId, user: req.user._id });
  if (!order) return res.status(404).json({ error: "Order not found." });
  if (order.paymentMethod !== "razorpay") {
    return res.status(400).json({ error: "Order is not set to Razorpay payment." });
  }
  if (order.paymentStatus === "paid") {
    return res.status(409).json({ error: "Order is already paid." });
  }

  const rzp = getRazorpayClient();
  const amountPaise = Math.round(order.pricing.total * 100);

  const rzpOrder = await rzp.orders.create({
    amount: amountPaise,
    currency: "INR",
    receipt: order.orderNumber,
    notes: {
      orderId: String(order._id),
      orderNumber: order.orderNumber,
    },
  });

  await Payment.findOneAndUpdate(
    { order: order._id },
    {
      $set: {
        provider: "razorpay",
        amountPaise,
        currency: "INR",
        razorpayOrderId: rzpOrder.id,
        status: "created",
      },
    },
    { upsert: true, new: true }
  );

  return res.json({
    razorpayOrderId: rzpOrder.id,
    amountPaise,
    currency: "INR",
    keyId: env.razorpay.keyId,
    orderNumber: order.orderNumber,
    mode: env.razorpay.keyId.startsWith("rzp_test_") ? "test" : "live",
  });
});

export const verifyRazorpayPayment = asyncHandler(async (req, res) => {
  const { orderId, razorpayOrderId, razorpayPaymentId, razorpaySignature } =
    req.validatedBody;

  if (!isRazorpayConfigured()) {
    return res.status(503).json({ error: "Razorpay is not configured." });
  }

  const order = await Order.findOne({ _id: orderId, user: req.user._id });
  if (!order) return res.status(404).json({ error: "Order not found." });

  const payment = await Payment.findOne({
    order: order._id,
    razorpayOrderId,
  });
  if (!payment) {
    return res.status(404).json({ error: "Payment record not found." });
  }

  const valid = verifyRazorpaySignature({
    orderId: razorpayOrderId,
    paymentId: razorpayPaymentId,
    signature: razorpaySignature,
    secret: env.razorpay.keySecret,
  });

  if (!valid) {
    payment.status = "failed";
    payment.failureReason = "Invalid HMAC signature";
    await payment.save();
    order.paymentStatus = "failed";
    await order.save();
    return res.status(400).json({ error: "Payment signature verification failed." });
  }

  if (payment.status !== "captured") {
    payment.razorpayPaymentId = razorpayPaymentId;
    payment.razorpaySignature = razorpaySignature;
    payment.status = "captured";
    await payment.save();

    order.paymentStatus = "paid";
    order.status = order.status === "placed" ? "confirmed" : order.status;
    order.statusHistory.push({
      status: "confirmed",
      note: "Online payment verified via Razorpay signature.",
      actorId: req.user._id,
    });
    await order.save();

    await Cart.updateOne(
      { user: req.user._id },
      { $set: { items: [], couponCode: "" } }
    );

    await sendEmail({
      to: order.shippingAddress.email,
      subject: `Payment Confirmed — ${order.orderNumber}`,
      text: `We received your payment of ₹${order.pricing.total} for KidsNest order ${order.orderNumber}.`,
    });
  }

  return res.json({ verified: true, order });
});

export const handleRazorpayWebhook = asyncHandler(async (req, res) => {
  const signature = req.get("x-razorpay-signature");
  const eventId = req.get("x-razorpay-event-id") || "";
  const rawBody = req.rawBody || JSON.stringify(req.body);

  if (!env.razorpay.webhookSecret) {
    return res.status(503).json({ error: "Webhook secret is not configured." });
  }

  const valid = verifyWebhookSignature({
    rawBody,
    signature,
    secret: env.razorpay.webhookSecret,
  });

  if (!valid) {
    return res.status(400).json({ error: "Invalid webhook signature." });
  }

  const event = req.body?.event;
  const entity = req.body?.payload?.payment?.entity;
  const rzpOrderId = entity?.order_id;
  if (!rzpOrderId) {
    return res.json({ ok: true, ignored: true });
  }

  const payment = await Payment.findOne({ razorpayOrderId: rzpOrderId });
  if (!payment) {
    return res.json({ ok: true, matched: false });
  }

  // Prevent duplicate webhook processing
  if (eventId && payment.processedWebhookEvents.includes(eventId)) {
    return res.json({ ok: true, duplicate: true });
  }

  if (eventId) payment.processedWebhookEvents.push(eventId);

  if (event === "payment.captured") {
    payment.status = "captured";
    payment.razorpayPaymentId = entity.id || payment.razorpayPaymentId;
    await Order.updateOne(
      { _id: payment.order },
      { $set: { paymentStatus: "paid" } }
    );
  } else if (event === "payment.failed") {
    payment.status = "failed";
    payment.failureReason = entity.error_description || "Payment failed";
    await Order.updateOne(
      { _id: payment.order },
      { $set: { paymentStatus: "failed" } }
    );
  }

  await payment.save();
  return res.json({ ok: true });
});
