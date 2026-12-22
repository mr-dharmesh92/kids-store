import { useState } from "react";
import { FiMinus, FiPlus, FiTag, FiTrash2, FiTruck, FiX } from "react-icons/fi";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { useCart } from "../context/useCart";
import { demoCoupons } from "../data/coupons";
import {
  calculateOrderTotals,
  DELIVERY_SUMMARY,
  formatINR,
} from "../utils/pricing";

function CartPage() {
  const {
    cartItems,
    increaseQty,
    decreaseQty,
    removeFromCart,
    totalItems,
    totalPrice,
    appliedCoupon,
    couponDiscount,
    applyCoupon,
    removeCoupon,
  } = useCart();

  const [couponInput, setCouponInput] = useState("");
  const [couponError, setCouponError] = useState("");

  const {
    subtotal,
    discount,
    deliveryFee,
    total,
    isFreeDelivery,
    remainingForFreeDelivery,
  } = calculateOrderTotals(totalPrice, couponDiscount);

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    const res = applyCoupon(couponInput);
    if (!res.valid) {
      setCouponError(res.error);
      return;
    }
    setCouponError("");
    setCouponInput("");
    toast(`Demo coupon ${res.coupon.code} applied (server validates in Phase 4).`);
  };

  if (cartItems.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16">
        <div className="rounded-2xl border border-taupe bg-white p-10 text-center shadow-xs">
          <h1 className="text-3xl font-bold text-ink">Your Cart is Empty</h1>
          <p className="mt-4 text-muted">
            Add some cozy outfits and essentials to your cart.
          </p>
          <Link
            to="/shop"
            className="mt-6 inline-flex rounded-full bg-brand px-8 py-3 font-semibold text-white transition hover:bg-brand-hover"
          >
            Browse Shop
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-3xl font-bold text-ink sm:text-4xl">
        Shopping Cart
      </h1>

      <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-4">
          {cartItems.map((item) => {
            const key = item.cartKey || item.id;
            const atMax = item.quantity >= item.maxStock;
            return (
              <div
                key={key}
                className="flex flex-col gap-4 rounded-2xl border border-taupe bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:gap-5 sm:p-5"
              >
                <div className="flex items-center gap-4 sm:flex-1">
                  <Link to={`/product/${item.id}`} className="shrink-0">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                      className="h-24 w-24 rounded-2xl object-cover sm:h-28 sm:w-28"
                    />
                  </Link>

                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold uppercase tracking-wider text-brand-light">
                      {item.brand}
                    </p>
                    <Link
                      to={`/product/${item.id}`}
                      className="mt-1 block line-clamp-2 text-lg font-bold text-ink hover:text-brand sm:text-xl"
                    >
                      {item.title}
                    </Link>
                    <p className="mt-1 text-xs text-muted">
                      Size: <strong className="text-ink">{item.ageSize}</strong>{" "}
                      · Color: <strong className="text-ink">{item.color}</strong>
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] text-muted">
                      SKU: {item.sku}
                    </p>
                    <p className="mt-2 text-xl font-bold text-brand">
                      {formatINR(item.price)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 border-t border-sand pt-3 sm:justify-end sm:border-t-0 sm:pt-0">
                  <div className="flex flex-col items-center gap-1">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => decreaseQty(key)}
                        aria-label={`Decrease quantity of ${item.title}`}
                        className="rounded-full bg-sand p-2 text-brand transition hover:bg-brand hover:text-white"
                      >
                        <FiMinus />
                      </button>

                      <span className="min-w-[1.5rem] text-center text-lg font-bold text-ink">
                        {item.quantity}
                      </span>

                      <button
                        type="button"
                        onClick={() => increaseQty(key)}
                        disabled={atMax}
                        aria-label={`Increase quantity of ${item.title}`}
                        className="rounded-full bg-sand p-2 text-brand transition hover:bg-brand hover:text-white disabled:opacity-40"
                      >
                        <FiPlus />
                      </button>
                    </div>
                    {atMax && (
                      <span className="text-[11px] font-medium text-amber-800">
                        Max stock: {item.maxStock}
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => removeFromCart(key)}
                    aria-label={`Remove ${item.title} from cart`}
                    className="rounded-full bg-red-50 p-3 text-red-600 transition hover:bg-red-100"
                  >
                    <FiTrash2 />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="sticky top-28 h-fit space-y-5">
          {/* Coupon Box */}
          <div className="rounded-2xl border border-taupe bg-white p-5 shadow-xs">
            <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-ink">
              <FiTag className="text-brand" aria-hidden="true" />
              Apply Coupon (Demo)
            </h2>

            {appliedCoupon ? (
              <div className="mt-3 flex items-center justify-between rounded-xl border border-green-200 bg-green-50 px-3.5 py-2.5 text-sm">
                <div>
                  <p className="font-bold text-green-800">
                    {appliedCoupon.code} applied
                  </p>
                  <p className="text-xs text-green-700">
                    You save {formatINR(discount)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    removeCoupon();
                    toast.success("Coupon removed");
                  }}
                  aria-label="Remove coupon"
                  className="rounded-full p-1 text-green-800 hover:bg-green-100"
                >
                  <FiX size={16} />
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyCoupon} className="mt-3">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => {
                      setCouponInput(e.target.value.toUpperCase());
                      if (couponError) setCouponError("");
                    }}
                    placeholder="WELCOME10 / SAVE100"
                    aria-label="Coupon code"
                    className="flex-1 rounded-xl border border-taupe px-3 py-2 text-sm uppercase outline-none focus:border-brand"
                  />
                  <button
                    type="submit"
                    className="rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-hover"
                  >
                    Apply
                  </button>
                </div>
                {couponError && (
                  <p className="mt-1.5 text-xs text-red-600">{couponError}</p>
                )}
                <p className="mt-2.5 text-[11px] leading-4 text-muted">
                  Demo codes:{" "}
                  {demoCoupons.map((c) => c.code).join(", ")}. Server validates
                  all coupons in Phase 4.
                </p>
              </form>
            )}
          </div>

          {/* Summary */}
          <div className="rounded-2xl border border-taupe bg-white p-6 shadow-xs">
            <h2 className="mb-5 text-2xl font-bold text-ink">Order Summary</h2>

            <div className="space-y-3 text-sm text-ink">
              <div className="flex justify-between">
                <span className="text-muted">Items</span>
                <span className="font-semibold">{totalItems}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-muted">Subtotal</span>
                <span className="font-semibold">{formatINR(subtotal)}</span>
              </div>

              {discount > 0 && appliedCoupon && (
                <div className="flex justify-between text-green-700">
                  <span>Coupon ({appliedCoupon.code})</span>
                  <span className="font-semibold">− {formatINR(discount)}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span className="text-muted">Delivery</span>
                <span
                  className={
                    isFreeDelivery
                      ? "font-semibold text-green-700"
                      : "font-semibold"
                  }
                >
                  {isFreeDelivery ? "FREE" : formatINR(deliveryFee)}
                </span>
              </div>

              <div className="flex items-start gap-2 rounded-2xl bg-sand p-3 text-xs text-brand">
                <FiTruck className="mt-0.5 shrink-0" aria-hidden="true" />
                <span>
                  {isFreeDelivery
                    ? `You unlocked free delivery! (${DELIVERY_SUMMARY})`
                    : `Add ${formatINR(remainingForFreeDelivery)} more for free delivery.`}
                </span>
              </div>

              <hr className="border-taupe" />

              <div className="flex justify-between text-xl font-bold">
                <span>Total</span>
                <span className="text-brand">{formatINR(total)}</span>
              </div>
            </div>

            <Link
              to="/checkout"
              className="mt-6 block w-full rounded-full bg-brand py-3.5 text-center text-sm font-semibold text-white transition hover:bg-brand-hover"
            >
              Proceed to Checkout
            </Link>

            <Link
              to="/shop"
              className="mt-3 block w-full rounded-full border border-brand py-3 text-center text-sm font-semibold text-brand transition hover:bg-sand"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CartPage;
