import { Cart } from "../models/Cart.js";
import { Product } from "../models/Product.js";
import { Coupon } from "../models/Coupon.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { calculateServerOrderTotals } from "../utils/pricing.js";

async function buildHydratedCartResponse(cartDoc) {
  const items = [];
  let dirty = false;

  for (const entry of cartDoc.items) {
    const product = await Product.findOne({ id: entry.productId, isActive: true })
      .select("-variants.costPrice")
      .lean();
    if (!product) {
      dirty = true;
      continue;
    }
    const variant = product.variants.find(
      (v) => v.sku === entry.sku && v.isActive !== false
    );
    if (!variant || variant.stock <= 0) {
      dirty = true;
      continue;
    }

    const quantity = Math.min(entry.quantity, variant.stock);
    if (quantity !== entry.quantity) {
      entry.quantity = quantity;
      dirty = true;
    }

    items.push({
      cartKey: `${product.id}::${variant.sku}`,
      id: product.id,
      slug: product.slug,
      title: product.title,
      brand: product.brand,
      category: product.category,
      age: product.age,
      image: product.image,
      sku: variant.sku,
      ageSize: variant.ageSize,
      color: variant.color,
      colorHex: variant.colorHex,
      price: variant.sellingPrice, // Server DB price ONLY
      unitPrice: variant.sellingPrice,
      originalPrice: variant.mrp,
      maxStock: variant.stock,
      quantity,
    });
  }

  if (dirty) {
    cartDoc.items = items.map((i) => ({
      productId: i.id,
      sku: i.sku,
      quantity: i.quantity,
    }));
    await cartDoc.save();
  }

  const coupon = cartDoc.couponCode
    ? await Coupon.findOne({ code: cartDoc.couponCode, active: true }).lean()
    : null;

  const totals = calculateServerOrderTotals(items, coupon);

  return {
    items,
    couponCode: totals.couponCode || null,
    totals,
  };
}

async function getOrCreateCart(userId) {
  let cart = await Cart.findOne({ user: userId });
  if (!cart) {
    cart = await Cart.create({ user: userId, items: [] });
  }
  return cart;
}

export const getCart = asyncHandler(async (req, res) => {
  const cart = await getOrCreateCart(req.user._id);
  return res.json(await buildHydratedCartResponse(cart));
});

export const addCartItem = asyncHandler(async (req, res) => {
  const { productId, sku, quantity = 1 } = req.validatedBody;
  const product = await Product.findOne({ id: productId, isActive: true }).lean();
  if (!product) {
    return res.status(404).json({ error: "Product not found." });
  }

  const variant = product.variants.find(
    (v) => v.sku === sku && v.isActive !== false
  );
  if (!variant || variant.stock <= 0) {
    return res.status(400).json({ error: "Selected variant is out of stock." });
  }

  const cart = await getOrCreateCart(req.user._id);
  const existing = cart.items.find(
    (i) => i.productId === productId && i.sku === sku
  );

  if (existing) {
    existing.quantity = Math.min(existing.quantity + quantity, variant.stock, 20);
  } else {
    cart.items.push({
      productId,
      sku,
      quantity: Math.min(quantity, variant.stock, 20),
    });
  }

  await cart.save();
  return res.status(200).json(await buildHydratedCartResponse(cart));
});

export const updateCartItemQty = asyncHandler(async (req, res) => {
  const { sku } = req.params;
  const { quantity } = req.validatedBody;
  const cart = await getOrCreateCart(req.user._id);

  const idx = cart.items.findIndex((i) => i.sku === sku);
  if (idx === -1) {
    return res.status(404).json({ error: "Cart item not found." });
  }

  if (quantity <= 0) {
    cart.items.splice(idx, 1);
  } else {
    const product = await Product.findOne({
      id: cart.items[idx].productId,
      isActive: true,
    }).lean();
    const variant = product?.variants.find((v) => v.sku === sku);
    if (!variant || variant.stock <= 0) {
      cart.items.splice(idx, 1);
    } else {
      cart.items[idx].quantity = Math.min(quantity, variant.stock, 20);
    }
  }

  await cart.save();
  return res.json(await buildHydratedCartResponse(cart));
});

export const removeCartItem = asyncHandler(async (req, res) => {
  const { sku } = req.params;
  const cart = await getOrCreateCart(req.user._id);
  cart.items = cart.items.filter((i) => i.sku !== sku);
  await cart.save();
  return res.json(await buildHydratedCartResponse(cart));
});

export const clearCart = asyncHandler(async (req, res) => {
  const cart = await getOrCreateCart(req.user._id);
  cart.items = [];
  cart.couponCode = "";
  await cart.save();
  return res.json(await buildHydratedCartResponse(cart));
});
