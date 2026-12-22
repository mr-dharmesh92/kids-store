import { FiMinus, FiPlus, FiTrash2, FiTruck } from "react-icons/fi";
import { Link } from "react-router-dom";
import { useCart } from "../context/useCart";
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
  } = useCart();

  const { subtotal, deliveryFee, total, isFreeDelivery, remainingForFreeDelivery } =
    calculateOrderTotals(totalPrice);

  if (cartItems.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16">
        <div className="rounded-3xl border border-[#E8DDD2] bg-white p-10 text-center shadow-sm">
          <h1 className="text-3xl font-bold text-[#3A241D]">
            Your Cart is Empty
          </h1>

          <p className="mt-4 text-[#7B6B63]">
            Add some cozy outfits and essentials to your cart.
          </p>

          <Link
            to="/shop"
            className="mt-6 inline-flex rounded-full bg-[#5A322A] px-8 py-3 font-semibold text-white transition hover:bg-[#4A2720]"
          >
            Browse Shop
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="mb-8 text-3xl font-black text-[#3A241D] sm:text-4xl">
        Shopping Cart
      </h1>

      <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-4 sm:space-y-6">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex flex-col gap-4 rounded-3xl border border-[#E8DDD2] bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:gap-5 sm:p-5"
            >
              <div className="flex items-center gap-4 sm:flex-1">
                <Link to={`/product/${item.id}`} className="shrink-0">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-24 w-24 rounded-2xl object-cover sm:h-28 sm:w-28"
                  />
                </Link>

                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#8B6B5A]">
                    {item.brand}
                  </p>
                  <Link
                    to={`/product/${item.id}`}
                    className="mt-1 block line-clamp-2 text-lg font-bold text-[#3A241D] hover:text-[#5A322A] sm:text-xl"
                  >
                    {item.title}
                  </Link>
                  <p className="mt-1 text-sm text-[#7B6B63]">
                    {item.category} · {item.age}
                  </p>
                  <p className="mt-2 text-xl font-bold text-[#5A322A] sm:text-2xl">
                    {formatINR(item.price)}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 border-t border-[#F5EEE8] pt-3 sm:justify-end sm:border-t-0 sm:pt-0">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => decreaseQty(item.id)}
                    aria-label={`Decrease quantity of ${item.title}`}
                    className="rounded-full bg-[#F5EEE8] p-2 text-[#5A322A] transition hover:bg-[#5A322A] hover:text-white"
                  >
                    <FiMinus />
                  </button>

                  <span className="min-w-[1.5rem] text-center text-lg font-bold text-[#3A241D]">
                    {item.quantity}
                  </span>

                  <button
                    type="button"
                    onClick={() => increaseQty(item.id)}
                    aria-label={`Increase quantity of ${item.title}`}
                    className="rounded-full bg-[#F5EEE8] p-2 text-[#5A322A] transition hover:bg-[#5A322A] hover:text-white"
                  >
                    <FiPlus />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => removeFromCart(item.id)}
                  aria-label={`Remove ${item.title} from cart`}
                  className="rounded-full bg-red-50 p-3 text-red-600 transition hover:bg-red-100"
                >
                  <FiTrash2 />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="sticky top-24 h-fit rounded-3xl border border-[#E8DDD2] bg-white p-6 shadow-sm">
          <h2 className="mb-6 text-2xl font-bold text-[#3A241D]">
            Order Summary
          </h2>

          <div className="space-y-3 text-[#3A241D]">
            <div className="flex justify-between">
              <span className="text-[#7B6B63]">Items</span>
              <span className="font-semibold">{totalItems}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-[#7B6B63]">Subtotal</span>
              <span className="font-semibold">{formatINR(subtotal)}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-[#7B6B63]">Delivery</span>
              <span className={isFreeDelivery ? "font-semibold text-green-700" : "font-semibold"}>
                {isFreeDelivery ? "FREE" : formatINR(deliveryFee)}
              </span>
            </div>

            <div className="flex items-start gap-2 rounded-2xl bg-[#F5EEE8] p-3 text-xs text-[#5A322A]">
              <FiTruck className="mt-0.5 shrink-0" />
              <span>
                {isFreeDelivery
                  ? `You unlocked free delivery! (${DELIVERY_SUMMARY})`
                  : `Add ${formatINR(remainingForFreeDelivery)} more for free delivery.`}
              </span>
            </div>

            <hr className="border-[#E8DDD2]" />

            <div className="flex justify-between text-2xl font-bold">
              <span>Total</span>
              <span className="text-[#5A322A]">{formatINR(total)}</span>
            </div>
          </div>

          <Link
            to="/checkout"
            className="mt-6 block w-full rounded-full bg-[#5A322A] py-3.5 text-center font-semibold text-white transition hover:bg-[#4A2720]"
          >
            Proceed to Checkout
          </Link>

          <Link
            to="/shop"
            className="mt-3 block w-full rounded-full border border-[#5A322A] py-3 text-center font-semibold text-[#5A322A] transition hover:bg-[#F5EEE8]"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}

export default CartPage;
