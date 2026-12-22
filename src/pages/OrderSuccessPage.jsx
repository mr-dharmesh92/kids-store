import { Link, useLocation } from "react-router-dom";
import { FiCheckCircle } from "react-icons/fi";
import { formatINR } from "../utils/pricing";

function OrderSuccessPage() {
  const { state } = useLocation();
  const order = state?.order;

  return (
    <div className="mx-auto flex min-h-[75vh] max-w-4xl items-center justify-center px-4 py-12">
      <div className="w-full rounded-3xl border border-[#E8DDD2] bg-white p-8 text-center shadow-xl sm:p-10">
        <FiCheckCircle size={84} className="mx-auto text-green-600" />

        <h1 className="mt-6 text-3xl font-black text-[#3A241D] sm:text-4xl">
          Order Placed Successfully
        </h1>

        <p className="mt-4 text-lg text-[#7B6B63]">
          Thank you{order?.customerName ? `, ${order.customerName}` : ""}, for
          shopping with KidsNest.
        </p>

        {order ? (
          <div className="mx-auto mt-6 max-w-md rounded-2xl border border-[#E8DDD2] bg-[#FCFAF8] p-5 text-left text-sm text-[#3A241D]">
            <div className="flex justify-between py-1">
              <span className="text-[#7B6B63]">Order Reference</span>
              <span className="font-bold">{order.orderRef}</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-[#7B6B63]">Items</span>
              <span className="font-semibold">{order.itemsCount}</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-[#7B6B63]">Subtotal</span>
              <span className="font-semibold">{formatINR(order.subtotal)}</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-[#7B6B63]">Delivery</span>
              <span className="font-semibold">
                {order.deliveryFee === 0 ? "FREE" : formatINR(order.deliveryFee)}
              </span>
            </div>
            <hr className="my-2 border-[#E8DDD2]" />
            <div className="flex justify-between py-1 text-base font-bold">
              <span>Total</span>
              <span className="text-[#5A322A]">{formatINR(order.total)}</span>
            </div>
            <p className="mt-3 text-xs text-[#7B6B63]">
              Demo confirmation: orders will be saved to the database once the
              backend is connected in Phase 4.
            </p>
          </div>
        ) : (
          <p className="mt-2 text-[#7B6B63]">
            Your order has been received.
          </p>
        )}

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            to="/shop"
            className="rounded-full bg-[#5A322A] px-7 py-3 font-semibold text-white transition hover:bg-[#4A2720]"
          >
            Continue Shopping
          </Link>

          <Link
            to="/"
            className="rounded-full border border-[#5A322A] px-7 py-3 font-semibold text-[#5A322A] transition hover:bg-[#F5EEE8]"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default OrderSuccessPage;
