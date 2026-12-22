import mongoose from "mongoose";

const stockMovementSchema = new mongoose.Schema(
  {
    productId: { type: String, required: true, index: true },
    sku: { type: String, required: true, index: true },
    delta: { type: Number, required: true },
    balanceAfter: { type: Number, required: true, min: 0 },
    reason: {
      type: String,
      enum: ["sale", "cancel", "return", "exchange", "restock", "adjustment", "seed"],
      required: true,
    },
    orderId: { type: mongoose.Schema.Types.ObjectId, ref: "Order", default: null },
    actorId: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
    note: { type: String, default: "", maxlength: 300 },
  },
  { timestamps: true }
);

export const StockMovement = mongoose.model("StockMovement", stockMovementSchema);
