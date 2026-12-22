export const FREE_SHIPPING_THRESHOLD = 999;
export const STANDARD_SHIPPING_FEE = 49;

export const DELIVERY_LABEL = `Free delivery on orders above ₹${FREE_SHIPPING_THRESHOLD.toLocaleString("en-IN")}`;
export const DELIVERY_SUMMARY = `Free delivery above ₹${FREE_SHIPPING_THRESHOLD.toLocaleString("en-IN")} (₹${STANDARD_SHIPPING_FEE} below ₹${FREE_SHIPPING_THRESHOLD.toLocaleString("en-IN")})`;

export function formatINR(amount) {
  const numeric = Number(amount) || 0;
  return `₹${numeric.toLocaleString("en-IN")}`;
}

export function calculateDeliveryFee(subtotal) {
  if (!subtotal || subtotal <= 0) return 0;
  return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
}

export function amountForFreeDelivery(subtotal) {
  if (subtotal >= FREE_SHIPPING_THRESHOLD) return 0;
  return FREE_SHIPPING_THRESHOLD - subtotal;
}

export function calculateOrderTotals(subtotal) {
  const safeSubtotal = Math.max(Number(subtotal) || 0, 0);
  const deliveryFee = calculateDeliveryFee(safeSubtotal);
  const total = safeSubtotal + deliveryFee;

  return {
    subtotal: safeSubtotal,
    deliveryFee,
    total,
    isFreeDelivery: safeSubtotal > 0 && deliveryFee === 0,
    remainingForFreeDelivery: amountForFreeDelivery(safeSubtotal),
  };
}
