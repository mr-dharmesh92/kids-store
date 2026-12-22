import { Review } from "../models/Review.js";
import { Order } from "../models/Order.js";
import { Product } from "../models/Product.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export async function recomputeProductRating(productId) {
  const stats = await Review.aggregate([
    { $match: { productId, status: "approved" } },
    {
      $group: {
        _id: "$productId",
        avgRating: { $avg: "$rating" },
        count: { $sum: 1 },
      },
    },
  ]);

  if (stats.length === 0) {
    await Product.updateOne(
      { id: productId },
      { $set: { rating: null, reviewCount: 0 } }
    );
  } else {
    await Product.updateOne(
      { id: productId },
      {
        $set: {
          rating: Math.round(stats[0].avgRating * 10) / 10,
          reviewCount: stats[0].count,
        },
      }
    );
  }
}

export const listProductReviews = asyncHandler(async (req, res) => {
  const { productId } = req.params;
  const reviews = await Review.find({ productId, status: "approved" })
    .populate("user", "name")
    .sort({ createdAt: -1 })
    .lean();

  return res.json({
    reviews: reviews.map((r) => ({
      id: String(r._id),
      productId: r.productId,
      author: r.user?.name || "Verified Buyer",
      rating: r.rating,
      title: r.title,
      comment: r.comment,
      photos: r.photos,
      verifiedBuyer: r.verifiedBuyer,
      createdAt: r.createdAt,
    })),
  });
});

export const createVerifiedReview = asyncHandler(async (req, res) => {
  const { productId } = req.params;
  const { rating, title = "", comment, photos = [] } = req.validatedBody;

  // Enforce verified-buyer rule: must have a DELIVERED order containing this product
  const deliveredOrder = await Order.findOne({
    user: req.user._id,
    status: "delivered",
    "items.productId": productId,
  }).lean();

  if (!deliveredOrder) {
    return res.status(403).json({
      error: "Only customers with a delivered order for this product can submit a review.",
    });
  }

  const review = await Review.create({
    productId,
    user: req.user._id,
    order: deliveredOrder._id,
    rating,
    title,
    comment,
    photos,
    verifiedBuyer: true,
    status: "pending", // Admin approves before publishing (no children's faces policy)
  });

  return res.status(201).json({
    review,
    message:
      "Thank you! Your review has been submitted for admin approval (photos must not show children's faces).",
  });
});
