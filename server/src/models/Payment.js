import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
  {
    order: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Order",
      required: true,
      index: true,
    },
    orderNumber: { type: String, required: true, index: true },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    provider: {
      type: String,
      enum: ["razorpay", "cod"],
      required: true,
    },
    amountPaise: { type: Number, required: true, min: 0 },
    currency: { type: String, default: "INR" },
    razorpayOrderId: { type: String, index: true, sparse: true },
    razorpayPaymentId: { type: String, index: true, sparse: true },
    razorpaySignature: { type: String, default: "" },
    status: {
      type: String,
      enum: ["created", "authorized", "captured", "failed", "refunded", "cod_pending"],
      default: "created",
      index: true,
    },
    processedWebhookEvents: { type: [String], default: [] },
    failureReason: { type: String, default: "" },
  },
  { timestamps: true }
);

export const Payment = mongoose.model("Payment", paymentSchema);
