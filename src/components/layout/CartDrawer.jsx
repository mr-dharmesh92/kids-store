import { useEffect } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  FiMinus,
  FiPlus,
  FiShoppingBag,
  FiTrash2,
  FiTruck,
  FiX,
} from "react-icons/fi";
import { useCart } from "../../context/useCart";
import {
  calculateOrderTotals,
  formatINR,
  FREE_SHIPPING_THRESHOLD,
} from "../../utils/pricing";

function CartDrawer({ isOpen, onClose }) {
  const {
    cartItems,
    increaseQty,
    decreaseQty,
    removeFromCart,
    totalItems,
    totalPrice,
    appliedCoupon,
    couponDiscount,
  } = useCart();

  const {
    subtotal,
    discount,
    discountedSubtotal,
    deliveryFee,
    total,
    isFreeDelivery,
    remainingForFreeDelivery,
  } = calculateOrderTotals(totalPrice, couponDiscount);

  const freeProgress = Math.min(
    Math.round((discountedSubtotal / FREE_SHIPPING_THRESHOLD) * 100),
    100
  );

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[9400] bg-espresso/45 backdrop-blur-[2px]"
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Shopping cart"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="fixed bottom-0 right-0 top-0 z-[9500] flex w-full max-w-md flex-col bg-cream shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-taupe bg-white px-5 py-4">
              <div className="flex items-center gap-2.5">
                <FiShoppingBag className="text-brand" size={20} />
                <h2 className="text-lg font-bold text-ink">
                  Your Cart ({totalItems})
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close cart drawer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-sand text-brand transition hover:bg-taupe"
              >
                <FiX size={20} />
              </button>
            </div>

            {cartItems.length > 0 && (
              <div className="border-b border-taupe bg-sand/70 px-5 py-3">
                <div className="flex items-center gap-2 text-xs font-medium text-ink">
                  <FiTruck className="shrink-0 text-brand" />
                  <span>
                    {isFreeDelivery
                      ? "You unlocked FREE delivery on this order!"
                      : `Add ${formatINR(remainingForFreeDelivery)} more for FREE delivery.`}
                  </span>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-taupe">
                  <div
                    className="h-full rounded-full bg-brand transition-all duration-300"
                    style={{ width: `${freeProgress}%` }}
                  />
                </div>
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-5 py-4">
              {cartItems.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-sand text-brand">
                    <FiShoppingBag size={28} />
                  </div>
                  <p className="text-lg font-bold text-ink">
                    Your cart is empty
                  </p>
                  <p className="mt-2 text-sm text-muted">
                    Explore soft everyday styles for little ones.
                  </p>
                  <Link
                    to="/shop"
                    onClick={onClose}
                    className="mt-6 rounded-full bg-brand px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-hover"
                  >
                    Start Shopping
                  </Link>
                </div>
              ) : (
                <ul className="space-y-3">
                  {cartItems.map((item) => {
                    const key = item.cartKey || item.id;
                    const atMax = item.quantity >= item.maxStock;
                    return (
                      <li
                        key={key}
                        className="flex gap-3 rounded-2xl border border-taupe bg-white p-3"
                      >
                        <Link
                          to={`/product/${item.id}`}
                          onClick={onClose}
                          className="shrink-0"
                        >
                          <img
                            src={item.image}
                            alt={item.title}
                            loading="lazy"
                            decoding="async"
                            className="h-20 w-20 rounded-xl object-cover"
                          />
                        </Link>

                        <div className="flex min-w-0 flex-1 flex-col justify-between">
                          <div>
                            <Link
                              to={`/product/${item.id}`}
                              onClick={onClose}
                              className="line-clamp-2 text-sm font-bold text-ink hover:text-brand"
                            >
                              {item.title}
                            </Link>
                            <p className="mt-0.5 text-xs text-muted">
                              {item.ageSize} · {item.color}
                            </p>
                          </div>

                          <div className="mt-2 flex items-center justify-between gap-2">
                            <span className="text-sm font-bold text-brand">
                              {formatINR(item.price * item.quantity)}
                            </span>

                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => decreaseQty(key)}
                                aria-label={`Decrease quantity of ${item.title}`}
                                className="flex h-7 w-7 items-center justify-center rounded-full bg-sand text-brand hover:bg-taupe"
                              >
                                <FiMinus size={13} />
                              </button>
                              <span className="min-w-[1.25rem] text-center text-xs font-bold">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => increaseQty(key)}
                                disabled={atMax}
                                aria-label={`Increase quantity of ${item.title}`}
                                className="flex h-7 w-7 items-center justify-center rounded-full bg-sand text-brand hover:bg-taupe disabled:opacity-40"
                              >
                                <FiPlus size={13} />
                              </button>
                              <button
                                type="button"
                                onClick={() => removeFromCart(key)}
                                aria-label={`Remove ${item.title}`}
                                className="ml-1 flex h-7 w-7 items-center justify-center rounded-full text-red-600 hover:bg-red-50"
                              >
                                <FiTrash2 size={14} />
                              </button>
                            </div>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {cartItems.length > 0 && (
              <div className="border-t border-taupe bg-white px-5 py-4">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-muted">
                    <span>Subtotal</span>
                    <span className="font-medium text-ink">
                      {formatINR(subtotal)}
                    </span>
                  </div>
                  {discount > 0 && appliedCoupon && (
                    <div className="flex justify-between text-green-700">
                      <span>Coupon ({appliedCoupon.code})</span>
                      <span className="font-semibold">
                        − {formatINR(discount)}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between text-muted">
                    <span>Delivery</span>
                    <span
                      className={
                        isFreeDelivery
                          ? "font-semibold text-green-700"
                          : "font-medium text-ink"
                      }
                    >
                      {isFreeDelivery ? "FREE" : formatINR(deliveryFee)}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-taupe pt-2 text-base font-bold text-ink">
                    <span>Total</span>
                    <span className="text-brand">{formatINR(total)}</span>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  <Link
                    to="/cart"
                    onClick={onClose}
                    className="rounded-full border border-brand py-2.5 text-center text-sm font-semibold text-brand transition hover:bg-sand"
                  >
                    View Cart
                  </Link>
                  <Link
                    to="/checkout"
                    onClick={onClose}
                    className="rounded-full bg-brand py-2.5 text-center text-sm font-semibold text-white transition hover:bg-brand-hover"
                  >
                    Checkout
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

export default CartDrawer;
