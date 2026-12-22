// [DEMO] Client-side coupon preview rules for Phase 3 UI testing.
// All coupon validation and discount calculations move server-side in Phase 4.

export const demoCoupons = [
  {
    code: "WELCOME10",
    type: "percent",
    value: 10,
    minOrder: 499,
    maxDiscount: 200,
    description: "10% off orders above ₹499 (max ₹200 off) — Demo code",
    active: true,
  },
  {
    code: "SAVE100",
    type: "flat",
    value: 100,
    minOrder: 999,
    maxDiscount: 100,
    description: "₹100 off orders above ₹999 — Demo code",
    active: true,
  },
];

export function evaluateCoupon(rawCode, subtotal) {
  const code = String(rawCode || "").trim().toUpperCase();
  if (!code) {
    return { valid: false, error: "Please enter a coupon code.", discount: 0 };
  }

  const coupon = demoCoupons.find((c) => c.active && c.code === code);
  if (!coupon) {
    return { valid: false, error: `Coupon "${code}" is not valid.`, discount: 0 };
  }

  if (subtotal < coupon.minOrder) {
    return {
      valid: false,
      error: `Minimum order of ₹${coupon.minOrder.toLocaleString("en-IN")} required for ${coupon.code}.`,
      discount: 0,
    };
  }

  let discount =
    coupon.type === "percent"
      ? Math.round((subtotal * coupon.value) / 100)
      : coupon.value;

  if (coupon.maxDiscount != null) {
    discount = Math.min(discount, coupon.maxDiscount);
  }

  discount = Math.min(discount, subtotal);

  return {
    valid: true,
    coupon,
    discount,
    error: "",
  };
}
