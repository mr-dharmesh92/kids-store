import { Link } from "react-router-dom";
function CheckoutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="mb-8 text-4xl font-black text-slate-900">
        Checkout
      </h1>

      <div className="grid gap-8 lg:grid-cols-2">

        {/* Billing Details */}
        <div className="rounded-3xl border border-pink-100 bg-white p-6 shadow-sm">

          <h2 className="mb-6 text-2xl font-bold">
            Billing Details
          </h2>

          <div className="space-y-4">

            <input
              type="text"
              placeholder="Full Name"
              className="w-full rounded-xl border p-3 outline-none"
            />

            <input
              type="email"
              placeholder="Email"
              className="w-full rounded-xl border p-3 outline-none"
            />

            <input
              type="text"
              placeholder="Phone Number"
              className="w-full rounded-xl border p-3 outline-none"
            />

            <textarea
              rows="4"
              placeholder="Delivery Address"
              className="w-full rounded-xl border p-3 outline-none"
            />

          </div>

        </div>

        {/* Order Summary */}
        <div className="rounded-3xl border border-pink-100 bg-white p-6 shadow-sm">

          <h2 className="mb-6 text-2xl font-bold">
            Order Summary
          </h2>

          <div className="space-y-3">

            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>$120</span>
            </div>

            <div className="flex justify-between">
              <span>Shipping</span>
              <span>Free</span>
            </div>

            <div className="flex justify-between">
              <span>GST</span>
              <span>$10</span>
            </div>

            <hr />

            <div className="flex justify-between text-xl font-bold">
              <span>Total</span>
              <span className="text-pink-600">$130</span>
            </div>

          </div>

          <Link
  to="/order-success"
  className="mt-8 block w-full rounded-full bg-gradient-to-r from-pink-500 to-fuchsia-500 py-3 text-center font-semibold text-white"
>
  Place Order
</Link>

        </div>

      </div>
    </div>
  );
}

export default CheckoutPage;