import test from "node:test";
import assert from "node:assert/strict";
import crypto from "crypto";
import {
  calculateDeliveryFee,
  calculateServerOrderTotals,
  evaluateCouponDoc,
} from "../src/utils/pricing.js";
import {
  verifyRazorpaySignature,
  verifyWebhookSignature,
} from "../src/utils/crypto.js";
import { generateOrderNumber } from "../src/utils/orderNumber.js";
import { createApp } from "../src/app.js";

test("delivery fee is ₹49 below ₹999 and free at/above ₹999", () => {
  assert.equal(calculateDeliveryFee(0), 0);
  assert.equal(calculateDeliveryFee(499), 49);
  assert.equal(calculateDeliveryFee(998), 49);
  assert.equal(calculateDeliveryFee(999), 0);
  assert.equal(calculateDeliveryFee(1500), 0);
});

test("server order totals compute coupon discount BEFORE delivery threshold", () => {
  const items = [{ unitPrice: 999, quantity: 1 }];
  const coupon = {
    code: "SAVE100",
    type: "flat",
    value: 100,
    minOrder: 999,
    maxDiscount: 100,
    active: true,
    usedCount: 0,
  };
  const totals = calculateServerOrderTotals(items, coupon);
  assert.equal(totals.subtotal, 999);
  assert.equal(totals.discount, 100);
  assert.equal(totals.deliveryFee, 49); // 899 < 999
  assert.equal(totals.total, 948);
  assert.equal(totals.totalPaise, 94800);
});

test("expired or maxed-out coupons are rejected", () => {
  const expired = evaluateCouponDoc(
    {
      code: "OLD",
      type: "flat",
      value: 50,
      minOrder: 0,
      active: true,
      expiresAt: new Date("2020-01-01"),
    },
    1000
  );
  assert.equal(expired.valid, false);

  const maxed = evaluateCouponDoc(
    {
      code: "LIM",
      type: "flat",
      value: 50,
      minOrder: 0,
      active: true,
      usageLimit: 5,
      usedCount: 5,
    },
    1000
  );
  assert.equal(maxed.valid, false);
});

test("Razorpay HMAC-SHA256 verification accepts valid signature and rejects tampered", () => {
  const secret = "test_secret_123";
  const orderId = "order_ABC123";
  const paymentId = "pay_XYZ789";
  const validSig = crypto
    .createHmac("sha256", secret)
    .update(`${orderId}|${paymentId}`)
    .digest("hex");

  assert.equal(
    verifyRazorpaySignature({ orderId, paymentId, signature: validSig, secret }),
    true
  );
  assert.equal(
    verifyRazorpaySignature({
      orderId,
      paymentId,
      signature: validSig.replace(/.$/, validSig.endsWith("a") ? "b" : "a"),
      secret,
    }),
    false
  );
  assert.equal(
    verifyRazorpaySignature({ orderId, paymentId: "pay_TAMPER", signature: validSig, secret }),
    false
  );
});

test("Webhook HMAC verification accepts matching rawBody signature", () => {
  const secret = "whsec_test";
  const rawBody = JSON.stringify({ event: "payment.captured" });
  const sig = crypto.createHmac("sha256", secret).update(rawBody).digest("hex");

  assert.equal(verifyWebhookSignature({ rawBody, signature: sig, secret }), true);
  assert.equal(
    verifyWebhookSignature({ rawBody: rawBody + " ", signature: sig, secret }),
    false
  );
});

test("generateOrderNumber produces unique KN-YYYYMMDD-XXXXXX references", () => {
  const set = new Set(Array.from({ length: 50 }, () => generateOrderNumber()));
  assert.equal(set.size, 50);
  for (const num of set) {
    assert.match(num, /^KN-\d{8}-[A-F0-9]{6}$/);
  }
});

test("both POST /api/v1/auth/login and /api/auth/login are mounted (never 404)", async () => {
  const app = createApp();
  const srv = app.listen(0);
  const { port } = srv.address();
  try {
    for (const route of ["/api/v1/auth/login", "/api/auth/login"]) {
      const res = await fetch(`http://127.0.0.1:${port}${route}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: "user@example.com", password: "secret" }),
      });
      // Without MongoDB connected, route must return 503 (DB offline), NOT 404!
      assert.notEqual(res.status, 404, `${route} returned 404!`);
      assert.equal(res.status, 503);
      const body = await res.json();
      assert.match(body.error, /Database is not connected/i);
    }

    const healthRes = await fetch(`http://127.0.0.1:${port}/api/v1/health`);
    assert.equal(healthRes.status, 200);
    const health = await healthRes.json();
    assert.equal(health.ok, true);
  } finally {
    await new Promise((resolve) => srv.close(resolve));
  }
});
