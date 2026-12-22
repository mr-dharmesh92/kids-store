import { Wishlist } from "../models/Wishlist.js";
import { Product } from "../models/Product.js";
import { asyncHandler } from "../utils/asyncHandler.js";

async function getHydratedWishlist(userId) {
  let wl = await Wishlist.findOne({ user: userId });
  if (!wl) wl = await Wishlist.create({ user: userId, productIds: [] });

  const products = await Product.find({
    id: { $in: wl.productIds },
    isActive: true,
  })
    .select("-variants.costPrice")
    .lean();

  return { items: products };
}

export const getWishlist = asyncHandler(async (req, res) => {
  return res.json(await getHydratedWishlist(req.user._id));
});

export const addWishlistItem = asyncHandler(async (req, res) => {
  const { productId } = req.validatedBody;
  const exists = await Product.exists({ id: productId, isActive: true });
  if (!exists) {
    return res.status(404).json({ error: "Product not found." });
  }

  await Wishlist.updateOne(
    { user: req.user._id },
    { $addToSet: { productIds: productId } },
    { upsert: true }
  );

  return res.json(await getHydratedWishlist(req.user._id));
});

export const removeWishlistItem = asyncHandler(async (req, res) => {
  const { productId } = req.params;
  await Wishlist.updateOne(
    { user: req.user._id },
    { $pull: { productIds: productId } }
  );
  return res.json(await getHydratedWishlist(req.user._id));
});
