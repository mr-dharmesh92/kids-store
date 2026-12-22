import { Order } from "../models/Order.js";
import { Product } from "../models/Product.js";
import { User } from "../models/User.js";
import { Brand } from "../models/Brand.js";
import { Category } from "../models/Category.js";
import { Coupon } from "../models/Coupon.js";
import { Review } from "../models/Review.js";
import { StockMovement } from "../models/StockMovement.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { incrementVariantStock, decrementVariantStock } from "../utils/stock.js";
import { recomputeProductRating } from "./reviewController.js";

export const getDashboardStats = asyncHandler(async (_req, res) => {
  const [
    totalOrders,
    pendingOrders,
    totalCustomers,
    totalProducts,
    revenueAgg,
    recentOrders,
    lowStockProducts,
  ] = await Promise.all([
    Order.countDocuments(),
    Order.countDocuments({ status: { $in: ["placed", "confirmed"] } }),
    User.countDocuments({ role: "customer" }),
    Product.countDocuments({ isActive: true }),
    Order.aggregate([
      { $match: { status: { $nin: ["cancelled", "returned"] } } },
      { $group: { _id: null, revenue: { $sum: "$pricing.total" } } },
    ]),
    Order.find().sort({ createdAt: -1 }).limit(8).lean(),
    Product.find({
      isActive: true,
      variants: { $elemMatch: { stock: { $lte: 3 } } },
    })
      .select("id title variants.sku variants.ageSize variants.color variants.stock variants.lowStockLimit")
      .limit(15)
      .lean(),
  ]);

  return res.json({
    kpis: {
      totalRevenue: revenueAgg[0]?.revenue || 0,
      totalOrders,
      pendingOrders,
      totalCustomers,
      totalProducts,
    },
    recentOrders,
    lowStockProducts,
  });
});

// ---- Products ----
export const adminListProducts = asyncHandler(async (_req, res) => {
  // Admin CAN see costPrice explicitly
  const products = await Product.find()
    .select("+variants.costPrice")
    .sort({ createdAt: -1 })
    .lean();
  return res.json({ products });
});

export const adminCreateProduct = asyncHandler(async (req, res) => {
  const product = await Product.create(req.body);
  return res.status(201).json({ product });
});

export const adminUpdateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findOneAndUpdate(
    { id: req.params.id },
    { $set: req.body },
    { new: true, runValidators: true }
  ).select("+variants.costPrice");
  if (!product) return res.status(404).json({ error: "Product not found." });
  return res.json({ product });
});

export const adminDeleteProduct = asyncHandler(async (req, res) => {
  const deleted = await Product.findOneAndDelete({ id: req.params.id });
  if (!deleted) return res.status(404).json({ error: "Product not found." });
  return res.json({ message: "Product deleted." });
});

export const adminAdjustStock = asyncHandler(async (req, res) => {
  const { productId, sku, delta, reason = "adjustment", note = "" } = req.validatedBody;
  if (delta === 0) return res.status(400).json({ error: "Delta must be non-zero." });

  const variant =
    delta > 0
      ? await incrementVariantStock({
          productId,
          sku,
          quantity: delta,
          reason,
          actorId: req.user._id,
          note,
        })
      : await decrementVariantStock({
          productId,
          sku,
          quantity: Math.abs(delta),
          reason,
          actorId: req.user._id,
          note,
        });

  if (!variant) {
    return res.status(409).json({
      error: "Unable to adjust stock (check SKU exists and stock won't go negative).",
    });
  }
  return res.json({ variant });
});

export const adminListStockHistory = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.sku) filter.sku = String(req.query.sku).toUpperCase();
  if (req.query.productId) filter.productId = String(req.query.productId);
  const history = await StockMovement.find(filter)
    .sort({ createdAt: -1 })
    .limit(100)
    .lean();
  return res.json({ history });
});

// ---- Brands ----
export const adminUpsertBrand = asyncHandler(async (req, res) => {
  const brand = await Brand.findOneAndUpdate(
    { slug: req.body.slug.toLowerCase() },
    { $set: req.body },
    { upsert: true, new: true, runValidators: true }
  );
  return res.json({ brand });
});

export const adminToggleBrand = asyncHandler(async (req, res) => {
  const brand = await Brand.findOneAndUpdate(
    { slug: req.params.slug.toLowerCase() },
    { $set: { active: Boolean(req.body.active) } },
    { new: true }
  );
  if (!brand) return res.status(404).json({ error: "Brand not found." });
  return res.json({ brand });
});

// ---- Categories ----
export const adminUpsertCategory = asyncHandler(async (req, res) => {
  const category = await Category.findOneAndUpdate(
    { slug: req.body.slug.toLowerCase() },
    { $set: req.body },
    { upsert: true, new: true, runValidators: true }
  );
  return res.json({ category });
});

// ---- Orders ----
export const adminListOrders = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.status) filter.status = String(req.query.status);
  const orders = await Order.find(filter)
    .populate("user", "name email")
    .sort({ createdAt: -1 })
    .limit(100)
    .lean();
  return res.json({ orders });
});

export const adminUpdateOrderStatus = asyncHandler(async (req, res) => {
  const { status, note = "", trackingNumber } = req.validatedBody;
  const order = await Order.findById(req.params.id);
  if (!order) return res.status(404).json({ error: "Order not found." });

  order.status = status;
  if (trackingNumber !== undefined) order.trackingNumber = trackingNumber;
  order.statusHistory.push({ status, note, actorId: req.user._id });

  if ((status === "cancelled" || status === "returned") && !order.stockRestored) {
    for (const item of order.items) {
      await incrementVariantStock({
        productId: item.productId,
        sku: item.sku,
        quantity: item.quantity,
        reason: status === "cancelled" ? "cancel" : "return",
        orderId: order._id,
        actorId: req.user._id,
        note: `Admin set status to ${status}`,
      });
    }
    order.stockRestored = true;
  }

  await order.save();
  return res.json({ order });
});

// ---- Customers ----
export const adminListCustomers = asyncHandler(async (_req, res) => {
  const customers = await User.find({ role: "customer" })
    .sort({ createdAt: -1 })
    .lean();
  return res.json({ customers });
});

// ---- Coupons ----
export const adminListCoupons = asyncHandler(async (_req, res) => {
  const coupons = await Coupon.find().sort({ createdAt: -1 }).lean();
  return res.json({ coupons });
});

export const adminUpsertCoupon = asyncHandler(async (req, res) => {
  const code = req.body.code.toUpperCase().trim();
  const coupon = await Coupon.findOneAndUpdate(
    { code },
    { $set: { ...req.body, code } },
    { upsert: true, new: true, runValidators: true }
  );
  return res.json({ coupon });
});

export const adminDeleteCoupon = asyncHandler(async (req, res) => {
  const deleted = await Coupon.findOneAndDelete({
    code: req.params.code.toUpperCase(),
  });
  if (!deleted) return res.status(404).json({ error: "Coupon not found." });
  return res.json({ message: "Coupon deleted." });
});

// ---- Reviews moderation ----
export const adminListReviews = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.status) filter.status = String(req.query.status);
  const reviews = await Review.find(filter)
    .populate("user", "name email")
    .sort({ createdAt: -1 })
    .lean();
  return res.json({ reviews });
});

export const adminModerateReview = asyncHandler(async (req, res) => {
  const { status, adminNote = "" } = req.validatedBody;
  const review = await Review.findByIdAndUpdate(
    req.params.id,
    { $set: { status, adminNote } },
    { new: true }
  );
  if (!review) return res.status(404).json({ error: "Review not found." });
  await recomputeProductRating(review.productId);
  return res.json({ review });
});
