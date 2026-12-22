export const FREE_SHIPPING_THRESHOLD = 999;
export const STANDARD_SHIPPING_FEE = 49;

export const DELIVERY_LABEL = `Free delivery on orders above ₹${FREE_SHIPPING_THRESHOLD.toLocaleString("en-IN")}`;
export const DELIVERY_SUMMARY = `Free delivery above ₹${FREE_SHIPPING_THRESHOLD.toLocaleString("en-IN")} (₹${STANDARD_SHIPPING_FEE} below ₹${FREE_SHIPPING_THRESHOLD.toLocaleString("en-IN")})`;

export function formatINR(amount) {
  const numeric = Number(amount) || 0;
  return `₹${numeric.toLocaleString("en-IN")}`;
}

export function calculateDeliveryFee(amount) {
  if (!amount || amount <= 0) return 0;
  return amount >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
}

export function amountForFreeDelivery(amount) {
  if (amount >= FREE_SHIPPING_THRESHOLD) return 0;
  return FREE_SHIPPING_THRESHOLD - amount;
}

export function calculateOrderTotals(subtotal, discountAmount = 0) {
  const safeSubtotal = Math.max(Number(subtotal) || 0, 0);
  const safeDiscount = Math.min(Math.max(Number(discountAmount) || 0, 0), safeSubtotal);
  const discountedSubtotal = safeSubtotal - safeDiscount;
  const deliveryFee = calculateDeliveryFee(discountedSubtotal);
  const total = discountedSubtotal + deliveryFee;

  return {
    subtotal: safeSubtotal,
    discount: safeDiscount,
    discountedSubtotal,
    deliveryFee,
    total,
    isFreeDelivery: discountedSubtotal > 0 && deliveryFee === 0,
    remainingForFreeDelivery: amountForFreeDelivery(discountedSubtotal),
  };
}
