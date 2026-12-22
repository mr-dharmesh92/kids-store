import { Cart } from "../models/Cart.js";
import { Coupon } from "../models/Coupon.js";
import { Order } from "../models/Order.js";
import { Payment } from "../models/Payment.js";
import { Product } from "../models/Product.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { generateOrderNumber } from "../utils/orderNumber.js";
import { calculateServerOrderTotals } from "../utils/pricing.js";
import {
  decrementVariantStock,
  incrementVariantStock,
  runWithOptionalTransaction,
} from "../utils/stock.js";
import { sendEmail } from "../config/mailer.js";

export const createOrder = asyncHandler(async (req, res) => {
  const { shippingAddress, paymentMethod, couponCode, idempotencyKey } =
    req.validatedBody;

  if (idempotencyKey) {
    const existing = await Order.findOne({
      idempotencyKey,
      user: req.user._id,
    }).lean();
    if (existing) {
      return res.status(200).json({ order: existing, duplicate: true });
    }
  }

  const cart = await Cart.findOne({ user: req.user._id });
  if (!cart || cart.items.length === 0) {
    return res.status(400).json({ error: "Your cart is empty." });
  }

  const created = await runWithOptionalTransaction(async (session) => {
    const orderItems = [];
    const decremented = [];

    try {
      for (const entry of cart.items) {
        const product = await Product.findOne({
          id: entry.productId,
          isActive: true,
        })
          .session(session)
          .lean();

        if (!product) {
          throw Object.assign(
            new Error(`Product ${entry.productId} is no longer available.`),
            { status: 400 }
          );
        }

        const variant = product.variants.find(
          (v) => v.sku === entry.sku && v.isActive !== false
        );
        if (!variant) {
          throw Object.assign(
            new Error(`Variant ${entry.sku} is no longer available.`),
            { status: 400 }
          );
        }

        // Atomic conditional stock decrement (prevents overselling & negative stock)
        const updatedVariant = await decrementVariantStock({
          productId: product.id,
          sku: variant.sku,
          quantity: entry.quantity,
          reason: "sale",
          actorId: req.user._id,
          note: "Customer order placed",
          session,
        });

        if (!updatedVariant) {
          throw Object.assign(
            new Error(`Insufficient stock for ${product.title} (${variant.ageSize}, ${variant.color}).`),
            { status: 409 }
          );
        }

        decremented.push({
          productId: product.id,
          sku: variant.sku,
          quantity: entry.quantity,
        });

        orderItems.push({
          productId: product.id,
          title: product.title,
          image: product.image,
          sku: variant.sku,
          ageSize: variant.ageSize,
          color: variant.color,
          unitPrice: variant.sellingPrice, // Authoritative server DB price
          mrp: variant.mrp,
          quantity: entry.quantity,
          lineTotal: variant.sellingPrice * entry.quantity,
          gstRate: product.gstRate,
          hsnCode: product.hsnCode || "",
        });
      }

      const codeToUse = (couponCode || cart.couponCode || "").toUpperCase().trim();
      const coupon = codeToUse
        ? await Coupon.findOne({ code: codeToUse, active: true }).session(session)
        : null;

      const pricing = calculateServerOrderTotals(orderItems, coupon);

      if (pricing.couponCode && coupon) {
        await Coupon.updateOne(
          { _id: coupon._id },
          { $inc: { usedCount: 1 } },
          { session }
        );
      }

      const orderNumber = generateOrderNumber();
      const [order] = await Order.create(
        [
          {
            orderNumber,
            user: req.user._id,
            items: orderItems,
            shippingAddress,
            pricing: {
              subtotal: pricing.subtotal,
              discount: pricing.discount,
              couponCode: pricing.couponCode,
              deliveryFee: pricing.deliveryFee,
              total: pricing.total,
            },
            paymentMethod,
            paymentStatus: paymentMethod === "cod" ? "cod_pending" : "pending",
            status: "placed",
            idempotencyKey: idempotencyKey || undefined,
            statusHistory: [
              {
                status: "placed",
                note:
                  paymentMethod === "cod"
                    ? "Order placed with Cash on Delivery."
                    : "Order placed; awaiting online payment confirmation.",
                actorId: req.user._id,
              },
            ],
          },
        ],
        { session }
      );

      await Payment.create(
        [
          {
            order: order._id,
            orderNumber: order.orderNumber,
            user: req.user._id,
            provider: paymentMethod,
            amountPaise: pricing.totalPaise,
            currency: "INR",
            status: paymentMethod === "cod" ? "cod_pending" : "created",
          },
        ],
        { session }
      );

      if (paymentMethod === "cod") {
        cart.items = [];
        cart.couponCode = "";
        await cart.save({ session });
      }

      return order;
    } catch (err) {
      // Compensating rollback when standalone MongoDB runs without replica-set transactions
      if (!session && decremented.length > 0) {
        for (const item of decremented) {
          await incrementVariantStock({
            productId: item.productId,
            sku: item.sku,
            quantity: item.quantity,
            reason: "cancel",
            actorId: req.user._id,
            note: "Rollback after failed order creation",
          });
        }
      }
      throw err;
    }
  });

  if (paymentMethod === "cod") {
    await sendEmail({
      to: shippingAddress.email,
      subject: `KidsNest Order Confirmed — ${created.orderNumber}`,
      text: `Thank you for ordering from KidsNest! Order ${created.orderNumber}, Total ₹${created.pricing.total} (Cash on Delivery).`,
    });
  }

  return res.status(201).json({ order: created });
});

export const listMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id })
    .sort({ createdAt: -1 })
    .lean();
  return res.json({ orders });
});

export const getMyOrder = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const order = await Order.findOne({
    user: req.user._id,
    $or: [{ orderNumber: id }, ...(id.match(/^[0-9a-fA-F]{24}$/) ? [{ _id: id }] : [])],
  }).lean();

  if (!order) {
    return res.status(404).json({ error: "Order not found." });
  }

  return res.json({ order });
});

export const cancelMyOrder = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const order = await Order.findOne({
    user: req.user._id,
    $or: [{ orderNumber: id }, ...(id.match(/^[0-9a-fA-F]{24}$/) ? [{ _id: id }] : [])],
  });

  if (!order) {
    return res.status(404).json({ error: "Order not found." });
  }

  if (!["placed", "confirmed"].includes(order.status)) {
    return res.status(400).json({
      error: "Orders can only be cancelled before shipping.",
    });
  }

  order.status = "cancelled";
  order.statusHistory.push({
    status: "cancelled",
    note: "Cancelled by customer.",
    actorId: req.user._id,
  });

  if (!order.stockRestored) {
    for (const item of order.items) {
      await incrementVariantStock({
        productId: item.productId,
        sku: item.sku,
        quantity: item.quantity,
        reason: "cancel",
        orderId: order._id,
        actorId: req.user._id,
        note: `Order ${order.orderNumber} cancelled by customer`,
      });
    }
    order.stockRestored = true;
  }

  await order.save();
  return res.json({ order });
});
