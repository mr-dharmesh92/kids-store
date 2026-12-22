import { FiMinus, FiPlus, FiTrash2 } from "react-icons/fi";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

function CartPage() {
  const {
    cartItems,
    increaseQty,
    decreaseQty,
    removeFromCart,
    totalItems,
    totalPrice,
  } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16">
        <div className="rounded-3xl border border-pink-100 bg-white p-10 text-center shadow-sm">
          <h1 className="text-3xl font-bold text-slate-900">
            🛒 Your Cart is Empty
          </h1>

          <p className="mt-4 text-slate-500">
            Add some amazing products to your cart.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="mb-8 text-4xl font-black text-slate-900">
        Shopping Cart
      </h1>

      <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">

        {/* Cart Items */}

        <div className="space-y-6">

          {cartItems.map((item) => (

            <div
              key={item.id}
              className="flex items-center gap-5 rounded-3xl border border-pink-100 bg-white p-5 shadow-sm"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-28 w-28 rounded-2xl object-cover"
              />
              <p className="text-sm font-semibold text-pink-600">
                {item.brand}
              </p>
              <div className="flex-1">
                <h2 className="text-xl font-bold">{item.title}</h2>

                <p className="mt-1 text-slate-500">{item.category}</p>

                <p className="mt-3 text-2xl font-bold text-pink-600">
                  ₹{item.price.toLocaleString("en-IN")}
                </p>
              </div>

              {/* Quantity */}

              <div className="flex items-center gap-3">

                <button
                  onClick={() => decreaseQty(item.id)}
                  className="rounded-full bg-pink-100 p-2"
                >
                  <FiMinus />
                </button>

                <span className="text-lg font-bold">
                  {item.quantity}
                </span>

                <button
                  onClick={() => increaseQty(item.id)}
                  className="rounded-full bg-pink-100 p-2"
                >
                  <FiPlus />
                </button>

              </div>

              <button
                onClick={() => removeFromCart(item.id)}
                className="rounded-full bg-red-100 p-3 text-red-600">
                <FiTrash2 />
              </button>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="sticky top-24 rounded-3xl border border-pink-100 bg-white p-6 shadow-sm">

          <h2 className="mb-6 text-2xl font-bold">
            Order Summary
          </h2>

          <div className="space-y-3">

            <div className="flex justify-between">
              <span>Items</span>
              <span>{totalItems}</span>
            </div>

            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>₹{totalPrice.toLocaleString("en-IN")}</span>
            </div>

            <div className="flex justify-between text-green-600">
              <span>Discount</span>
              <span>- ₹500</span>
            </div>

            <div className="flex justify-between text-green-600">
              <span>Delivery</span>
              <span>FREE</span>
            </div>

            <hr />

            <div className="flex justify-between text-2xl font-bold">
              <span>Total</span>
              <span className="text-pink-600">
                ₹{Math.max(totalPrice - 500, 0).toLocaleString("en-IN")}
              </span>
            </div>

            <p className="text-sm text-green-600">
              🎉 You saved ₹500 on this order.
            </p>
          </div>
          <Link
            to="/checkout"
            className="mt-6 block w-full rounded-full bg-gradient-to-r from-pink-500 to-fuchsia-500 py-3 text-center font-semibold text-white"
          >
            Proceed to Checkout
          </Link>

          <Link
            to="/shop"
            className="mt-3 block w-full rounded-full border py-3 text-center font-semibold"
          >
            Continue Shopping
          </Link>

        </div>
      </div>
    </div>
  );
}

export default CartPage;