import { Link } from "react-router-dom";

function OrderSuccess() {
  return (
    <div className="mx-auto flex min-h-[80vh] max-w-3xl items-center justify-center px-4">

      <div className="w-full rounded-3xl border bg-white p-10 text-center shadow-lg">

        <div className="mb-6 text-7xl">
          🎉
        </div>

        <h1 className="text-4xl font-black text-green-600">
          Order Placed Successfully!
        </h1>

        <p className="mt-4 text-lg text-slate-600">
          Thank you for shopping with KidsNest.
        </p>

        <p className="mt-2 text-slate-500">
          Your order has been received and will be delivered soon.
        </p>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">

          <Link
            to="/shop"
            className="rounded-xl bg-pink-600 px-6 py-3 font-semibold text-white hover:bg-pink-700"
          >
            Continue Shopping
          </Link>

          <Link
            to="/"
            className="rounded-xl border px-6 py-3 font-semibold hover:bg-gray-100"
          >
            Back to Home
          </Link>

        </div>

      </div>

    </div>
  );
}

export default OrderSuccess;