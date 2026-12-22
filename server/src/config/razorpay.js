import Razorpay from "razorpay";
import { env } from "./env.js";

export function isRazorpayConfigured() {
  const { keyId, keySecret } = env.razorpay;
  return Boolean(
    keyId &&
      keySecret &&
      !keyId.includes("replace_me") &&
      !keySecret.includes("replace_with")
  );
}

export function getRazorpayClient() {
  if (!isRazorpayConfigured()) {
    return null;
  }
  return new Razorpay({
    key_id: env.razorpay.keyId,
    key_secret: env.razorpay.keySecret,
  });
}
