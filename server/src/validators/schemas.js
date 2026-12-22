import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters.").max(100),
  email: z.string().trim().email("Enter a valid email address."),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters.")
    .max(128),
  phone: z.string().trim().max(20).optional().default(""),
});

export const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email address."),
  password: z.string().min(1, "Password is required."),
});

export const updateProfileSchema = z.object({
  name: z.string().trim().min(2).max(100).optional(),
  phone: z.string().trim().max(20).optional(),
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1),
  newPassword: z.string().min(8).max(128),
});

export const forgotPasswordSchema = z.object({
  email: z.string().trim().email("Enter a valid email address."),
});

export const resetPasswordSchema = z.object({
  token: z.string().min(16),
  newPassword: z.string().min(8).max(128),
});

export const cartAddSchema = z.object({
  productId: z.string().trim().min(1),
  sku: z.string().trim().min(1),
  quantity: z.number().int().min(1).max(20).optional().default(1),
});

export const cartQtySchema = z.object({
  quantity: z.number().int().min(0).max(20),
});

export const wishlistAddSchema = z.object({
  productId: z.string().trim().min(1),
});

export const addressSchema = z.object({
  fullName: z.string().trim().min(2).max(100),
  phone: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number."),
  addressLine: z.string().trim().min(10).max(400),
  city: z.string().trim().min(2).max(80),
  state: z.string().trim().min(2).max(80),
  pincode: z.string().trim().regex(/^\d{6}$/, "Enter a valid 6-digit pincode."),
  label: z.enum(["Home", "Work", "Other"]).optional().default("Home"),
  isDefault: z.boolean().optional().default(false),
});

export const couponValidateSchema = z.object({
  code: z.string().trim().min(2).max(40),
  subtotal: z.number().min(0),
});

export const orderCreateSchema = z.object({
  shippingAddress: z.object({
    fullName: z.string().trim().min(2).max(100),
    email: z.string().trim().email(),
    phone: z
      .string()
      .trim()
      .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number."),
    address: z.string().trim().min(10).max(500),
    city: z.string().trim().min(2).max(80),
    state: z.string().trim().min(2).max(80),
    pincode: z.string().trim().regex(/^\d{6}$/, "Enter a valid 6-digit pincode."),
  }),
  paymentMethod: z.enum(["cod", "razorpay"]),
  couponCode: z.string().trim().max(40).optional().default(""),
  idempotencyKey: z.string().trim().max(120).optional(),
});

export const razorpayCreateSchema = z.object({
  orderId: z.string().trim().min(1),
});

export const razorpayVerifySchema = z.object({
  orderId: z.string().trim().min(1),
  razorpayOrderId: z.string().trim().min(1),
  razorpayPaymentId: z.string().trim().min(1),
  razorpaySignature: z.string().trim().min(1),
});

export const reviewCreateSchema = z.object({
  rating: z.number().int().min(1).max(5),
  title: z.string().trim().max(120).optional().default(""),
  comment: z.string().trim().min(5).max(1200),
  photos: z
    .array(
      z.object({
        url: z.string().url(),
        publicId: z.string().optional().default(""),
      })
    )
    .max(4)
    .optional()
    .default([]),
});

export const newsletterSchema = z.object({
  email: z.string().trim().email("Enter a valid email address."),
  consent: z.boolean().optional().default(true),
});

export const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email("Enter a valid email address."),
  message: z.string().trim().min(10).max(2000),
});

export const deleteImageSchema = z.object({
  publicId: z.string().trim().min(1),
});

export const stockAdjustSchema = z.object({
  productId: z.string().trim().min(1),
  sku: z.string().trim().min(1),
  delta: z.number().int().refine((n) => n !== 0, "Delta cannot be zero."),
  reason: z
    .enum(["restock", "adjustment", "return", "cancel", "exchange"])
    .optional()
    .default("adjustment"),
  note: z.string().trim().max(300).optional().default(""),
});

export const orderStatusSchema = z.object({
  status: z.enum([
    "placed",
    "confirmed",
    "shipped",
    "out_for_delivery",
    "delivered",
    "cancelled",
    "returned",
  ]),
  note: z.string().trim().max(300).optional().default(""),
  trackingNumber: z.string().trim().max(100).optional(),
});

export const reviewModerateSchema = z.object({
  status: z.enum(["pending", "approved", "rejected"]),
  adminNote: z.string().trim().max(300).optional().default(""),
});
