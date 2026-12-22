import { Link } from "react-router-dom";
import { FiCheckCircle } from "react-icons/fi";


function OrderSuccessPage() {
  return (
    <div className="mx-auto flex min-h-[80vh] max-w-4xl items-center justify-center px-4">
      <div className="w-full rounded-3xl border border-green-100 bg-white p-10 text-center shadow-xl">

        <FiCheckCircle
          size={90}
          className="mx-auto text-green-500"
        />

        <h1 className="mt-6 text-4xl font-black text-slate-900">
          Order Placed Successfully 🎉
        </h1>

        <p className="mt-4 text-lg text-slate-600">
          Thank you for shopping with KidsNest.
        </p>

        <p className="mt-2 text-slate-500">
          Your order has been received and will be delivered soon.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">

          <Link
            to="/shop"
            className="rounded-full bg-pink-600 px-7 py-3 font-semibold text-white"
          >
            Continue Shopping
          </Link>

          <Link
            to="/"
            className="rounded-full border border-pink-300 px-7 py-3 font-semibold text-pink-600"
          >
            Back to Home
          </Link>

        </div>

      </div>
    </div>
  );
}

export default OrderSuccessPage;