export const FREE_SHIPPING_THRESHOLD = 999;
export const STANDARD_SHIPPING_FEE = 49;

export function calculateDeliveryFee(discountedSubtotal) {
  if (!discountedSubtotal || discountedSubtotal <= 0) return 0;
  return discountedSubtotal >= FREE_SHIPPING_THRESHOLD
    ? 0
    : STANDARD_SHIPPING_FEE;
}

export function evaluateCouponDoc(coupon, subtotal, now = new Date()) {
  if (!coupon || !coupon.active) {
    return { valid: false, discount: 0, error: "Coupon is invalid or inactive." };
  }
  if (coupon.expiresAt && new Date(coupon.expiresAt) < now) {
    return { valid: false, discount: 0, error: "Coupon has expired." };
  }
  if (coupon.usageLimit != null && coupon.usedCount >= coupon.usageLimit) {
    return { valid: false, discount: 0, error: "Coupon usage limit reached." };
  }
  if (subtotal < (coupon.minOrder || 0)) {
    return {
      valid: false,
      discount: 0,
      error: `Minimum order of ₹${coupon.minOrder} required for ${coupon.code}.`,
    };
  }

  let discount =
    coupon.type === "percent"
      ? Math.round((subtotal * coupon.value) / 100)
      : coupon.value;

  if (coupon.maxDiscount != null) {
    discount = Math.min(discount, coupon.maxDiscount);
  }
  discount = Math.min(Math.max(discount, 0), subtotal);

  return { valid: true, discount, coupon };
}

/**
 * Computes authoritative order totals purely from server DB item prices.
 */
export function calculateServerOrderTotals(items, coupon = null, now = new Date()) {
  const subtotal = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );

  let discount = 0;
  let couponCode = "";

  if (coupon) {
    const evalResult = evaluateCouponDoc(coupon, subtotal, now);
    if (evalResult.valid) {
      discount = evalResult.discount;
      couponCode = coupon.code;
    }
  }

  const discountedSubtotal = Math.max(subtotal - discount, 0);
  const deliveryFee = calculateDeliveryFee(discountedSubtotal);
  const total = discountedSubtotal + deliveryFee;

  return {
    subtotal,
    discount,
    couponCode,
    deliveryFee,
    total,
    totalPaise: Math.round(total * 100),
  };
}
