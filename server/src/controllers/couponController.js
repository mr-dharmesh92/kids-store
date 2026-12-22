import { Coupon } from "../models/Coupon.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { evaluateCouponDoc } from "../utils/pricing.js";

export const validateCoupon = asyncHandler(async (req, res) => {
  const { code, subtotal } = req.validatedBody;
  const coupon = await Coupon.findOne({
    code: code.toUpperCase().trim(),
    active: true,
  }).lean();

  const result = evaluateCouponDoc(coupon, subtotal);
  if (!result.valid) {
    return res.status(400).json({ valid: false, error: result.error, discount: 0 });
  }

  return res.json({
    valid: true,
    coupon: {
      code: coupon.code,
      type: coupon.type,
      value: coupon.value,
      minOrder: coupon.minOrder,
      maxDiscount: coupon.maxDiscount,
      description: coupon.description,
    },
    discount: result.discount,
  });
});
