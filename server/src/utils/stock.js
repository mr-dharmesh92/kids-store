import mongoose from "mongoose";
import { Product } from "../models/Product.js";
import { StockMovement } from "../models/StockMovement.js";

/**
 * Atomically decrements a variant's stock ONLY if stock >= qty.
 * Prevents overselling and negative inventory even under concurrent requests.
 */
export async function decrementVariantStock({
  productId,
  sku,
  quantity,
  reason = "sale",
  orderId = null,
  actorId = null,
  note = "",
  session = null,
}) {
  const updated = await Product.findOneAndUpdate(
    {
      id: productId,
      isActive: true,
      variants: {
        $elemMatch: { sku, stock: { $gte: quantity }, isActive: { $ne: false } },
      },
    },
    {
      $inc: { "variants.$.stock": -quantity, totalStock: -quantity },
    },
    { new: true, session }
  );

  if (!updated) {
    return null;
  }

  const variant = updated.variants.find((v) => v.sku === sku);
  await StockMovement.create(
    [
      {
        productId,
        sku,
        delta: -quantity,
        balanceAfter: Math.max(variant?.stock ?? 0, 0),
        reason,
        orderId,
        actorId,
        note,
      },
    ],
    { session }
  );

  return variant;
}

/**
 * Atomically restores/adds stock and appends an immutable StockMovement record.
 */
export async function incrementVariantStock({
  productId,
  sku,
  quantity,
  reason = "restock",
  orderId = null,
  actorId = null,
  note = "",
  session = null,
}) {
  const updated = await Product.findOneAndUpdate(
    { id: productId, "variants.sku": sku },
    { $inc: { "variants.$.stock": quantity, totalStock: quantity } },
    { new: true, session }
  );

  if (!updated) return null;

  const variant = updated.variants.find((v) => v.sku === sku);
  await StockMovement.create(
    [
      {
        productId,
        sku,
        delta: quantity,
        balanceAfter: Math.max(variant?.stock ?? 0, 0),
        reason,
        orderId,
        actorId,
        note,
      },
    ],
    { session }
  );

  return variant;
}

/**
 * Attempts a MongoDB transaction (works on Atlas / replica sets).
 * Gracefully falls back to non-transaction atomic conditional updates on standalone local mongod.
 */
export async function runWithOptionalTransaction(workFn) {
  const session = await mongoose.startSession();
  try {
    let result;
    try {
      await session.withTransaction(async () => {
        result = await workFn(session);
      });
      return result;
    } catch (err) {
      const msg = String(err?.message || "");
      if (
        msg.includes("Transaction numbers are only allowed on a replica set") ||
        msg.includes("replica set member or mongos")
      ) {
        return await workFn(null);
      }
      throw err;
    }
  } finally {
    await session.endSession();
  }
}
