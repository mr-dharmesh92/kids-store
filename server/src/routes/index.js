import { Router } from "express";
import { getDbStatus } from "../config/db.js";
import { isCloudinaryConfigured } from "../config/cloudinary.js";
import { isRazorpayConfigured } from "../config/razorpay.js";
import { isEmailConfigured } from "../config/mailer.js";
import { requireAdmin, requireAuth } from "../middleware/auth.js";
import { authLimiter, writeLimiter } from "../middleware/rateLimit.js";
import { validateBody } from "../middleware/validate.js";
import { imageUpload } from "../middleware/upload.js";
import * as v from "../validators/schemas.js";

import * as authCtrl from "../controllers/authController.js";
import * as catalogCtrl from "../controllers/catalogController.js";
import * as cartCtrl from "../controllers/cartController.js";
import * as wishlistCtrl from "../controllers/wishlistController.js";
import * as addressCtrl from "../controllers/addressController.js";
import * as couponCtrl from "../controllers/couponController.js";
import * as orderCtrl from "../controllers/orderController.js";
import * as paymentCtrl from "../controllers/paymentController.js";
import * as reviewCtrl from "../controllers/reviewController.js";
import * as marketingCtrl from "../controllers/marketingController.js";
import * as uploadCtrl from "../controllers/uploadController.js";
import * as adminCtrl from "../controllers/adminController.js";

const router = Router();

// Health check (always available, even when DB is offline)
router.get("/health", (_req, res) => {
  const db = getDbStatus();
  res.json({
    ok: true,
    service: "kidsnest-api",
    db,
    integrations: {
      cloudinary: isCloudinaryConfigured(),
      razorpay: isRazorpayConfigured(),
      smtp: isEmailConfigured(),
    },
    timestamp: new Date().toISOString(),
  });
});

// Fail fast with 503 instead of hanging when MongoDB isn't connected
function requireDbConnected(_req, res, next) {
  if (!getDbStatus().ready) {
    return res.status(503).json({
      error:
        "Database is not connected. Set MONGODB_URI in server/.env (local) or Vercel Environment Variables (production).",
    });
  }
  return next();
}

// Logout stays available even if DB is temporarily offline (clears cookie)
router.post("/auth/logout", authCtrl.logout);

// All remaining routes require an active MongoDB connection
router.use(requireDbConnected);

// Auth
router.post("/auth/register", authLimiter, validateBody(v.registerSchema), authCtrl.register);
router.post("/auth/login", authLimiter, validateBody(v.loginSchema), authCtrl.login);
router.get("/auth/me", requireAuth, authCtrl.getMe);
router.patch("/auth/profile", requireAuth, validateBody(v.updateProfileSchema), authCtrl.updateProfile);
router.post("/auth/change-password", requireAuth, validateBody(v.changePasswordSchema), authCtrl.changePassword);
router.post("/auth/forgot-password", authLimiter, validateBody(v.forgotPasswordSchema), authCtrl.forgotPassword);
router.post("/auth/reset-password", authLimiter, validateBody(v.resetPasswordSchema), authCtrl.resetPassword);

// Public Catalog
router.get("/products", catalogCtrl.listProducts);
router.get("/products/:idOrSlug", catalogCtrl.getProductByIdOrSlug);
router.get("/products/:idOrSlug/related", catalogCtrl.getRelatedProducts);
router.get("/products/:productId/reviews", reviewCtrl.listProductReviews);
router.post(
  "/products/:productId/reviews",
  requireAuth,
  writeLimiter,
  validateBody(v.reviewCreateSchema),
  reviewCtrl.createVerifiedReview
);
router.get("/categories", catalogCtrl.listCategories);
router.get("/brands", catalogCtrl.listBrands);

// Coupons
router.post("/coupons/validate", writeLimiter, validateBody(v.couponValidateSchema), couponCtrl.validateCoupon);

// Cart (Authenticated persistent cart)
router.get("/cart", requireAuth, cartCtrl.getCart);
router.post("/cart/items", requireAuth, validateBody(v.cartAddSchema), cartCtrl.addCartItem);
router.patch("/cart/items/:sku", requireAuth, validateBody(v.cartQtySchema), cartCtrl.updateCartItemQty);
router.delete("/cart/items/:sku", requireAuth, cartCtrl.removeCartItem);
router.delete("/cart", requireAuth, cartCtrl.clearCart);

// Wishlist
router.get("/wishlist", requireAuth, wishlistCtrl.getWishlist);
router.post("/wishlist", requireAuth, validateBody(v.wishlistAddSchema), wishlistCtrl.addWishlistItem);
router.delete("/wishlist/:productId", requireAuth, wishlistCtrl.removeWishlistItem);

// Addresses
router.get("/addresses", requireAuth, addressCtrl.listAddresses);
router.post("/addresses", requireAuth, validateBody(v.addressSchema), addressCtrl.createAddress);
router.patch("/addresses/:id", requireAuth, validateBody(v.addressSchema), addressCtrl.updateAddress);
router.delete("/addresses/:id", requireAuth, addressCtrl.deleteAddress);

// Orders
router.post("/orders", requireAuth, writeLimiter, validateBody(v.orderCreateSchema), orderCtrl.createOrder);
router.get("/orders", requireAuth, orderCtrl.listMyOrders);
router.get("/orders/:id", requireAuth, orderCtrl.getMyOrder);
router.post("/orders/:id/cancel", requireAuth, orderCtrl.cancelMyOrder);

// Razorpay Payments
router.post("/payments/razorpay/create-order", requireAuth, writeLimiter, validateBody(v.razorpayCreateSchema), paymentCtrl.createRazorpayOrder);
router.post("/payments/razorpay/verify", requireAuth, writeLimiter, validateBody(v.razorpayVerifySchema), paymentCtrl.verifyRazorpayPayment);
router.post("/payments/razorpay/webhook", paymentCtrl.handleRazorpayWebhook);

// Newsletter & Contact
router.post("/newsletter/subscribe", writeLimiter, validateBody(v.newsletterSchema), marketingCtrl.subscribeNewsletter);
router.post("/newsletter/unsubscribe", writeLimiter, validateBody(v.newsletterSchema), marketingCtrl.unsubscribeNewsletter);
router.post("/contact", writeLimiter, validateBody(v.contactSchema), marketingCtrl.submitContactInquiry);

// Cloudinary Uploads (Admin only)
router.post("/uploads/image", requireAuth, requireAdmin, imageUpload.single("image"), uploadCtrl.uploadImage);
router.delete("/uploads/image", requireAuth, requireAdmin, validateBody(v.deleteImageSchema), uploadCtrl.deleteImage);

// Admin API (Protected with requireAuth + requireAdmin)
router.get("/admin/dashboard", requireAuth, requireAdmin, adminCtrl.getDashboardStats);
router.get("/admin/products", requireAuth, requireAdmin, adminCtrl.adminListProducts);
router.post("/admin/products", requireAuth, requireAdmin, adminCtrl.adminCreateProduct);
router.patch("/admin/products/:id", requireAuth, requireAdmin, adminCtrl.adminUpdateProduct);
router.delete("/admin/products/:id", requireAuth, requireAdmin, adminCtrl.adminDeleteProduct);
router.post("/admin/stock/adjust", requireAuth, requireAdmin, validateBody(v.stockAdjustSchema), adminCtrl.adminAdjustStock);
router.get("/admin/stock/history", requireAuth, requireAdmin, adminCtrl.adminListStockHistory);

router.put("/admin/brands", requireAuth, requireAdmin, adminCtrl.adminUpsertBrand);
router.patch("/admin/brands/:slug/toggle", requireAuth, requireAdmin, adminCtrl.adminToggleBrand);
router.put("/admin/categories", requireAuth, requireAdmin, adminCtrl.adminUpsertCategory);

router.get("/admin/orders", requireAuth, requireAdmin, adminCtrl.adminListOrders);
router.patch("/admin/orders/:id/status", requireAuth, requireAdmin, validateBody(v.orderStatusSchema), adminCtrl.adminUpdateOrderStatus);
router.get("/admin/customers", requireAuth, requireAdmin, adminCtrl.adminListCustomers);

router.get("/admin/coupons", requireAuth, requireAdmin, adminCtrl.adminListCoupons);
router.put("/admin/coupons", requireAuth, requireAdmin, adminCtrl.adminUpsertCoupon);
router.delete("/admin/coupons/:code", requireAuth, requireAdmin, adminCtrl.adminDeleteCoupon);

router.get("/admin/reviews", requireAuth, requireAdmin, adminCtrl.adminListReviews);
router.patch("/admin/reviews/:id/moderate", requireAuth, requireAdmin, validateBody(v.reviewModerateSchema), adminCtrl.adminModerateReview);

export default router;
