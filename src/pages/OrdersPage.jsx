import { Link } from "react-router-dom";

const orders = [
  {
    id: "KD-10234",
    date: "June 12, 2026",
    total: 2899,
    status: "Delivered",
    items: 3,
  },
  {
    id: "KD-10187",
    date: "May 21, 2026",
    total: 1799,
    status: "Shipped",
    items: 2,
  },
  {
    id: "KD-10055",
    date: "April 04, 2026",
    total: 1450,
    status: "Completed",
    items: 1,
  },
];

function OrdersPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-pink-500">Order history</p>
          <h1 className="mt-4 text-4xl font-black text-slate-900">My Orders</h1>
        </div>
        <Link
          to="/shop"
          className="inline-flex rounded-full bg-[#5A322A] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#6B3E33]"
        >
          Continue Shopping
        </Link>
      </div>

      <div className="space-y-5">
        {orders.map((order) => (
          <div
            key={order.id}
            className="rounded-[2rem] border border-pink-100 bg-white p-6 shadow-sm sm:p-8"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm text-slate-500">Order ID</p>
                <p className="text-xl font-bold text-slate-900">{order.id}</p>
              </div>
              <div>
                <p className="text-sm text-slate-500">Items</p>
                <p className="text-lg font-semibold text-[#5A322A]">{order.items} items</p>
              </div>
              <div>
                <p className="text-sm text-slate-500">Date</p>
                <p className="text-lg font-semibold text-slate-900">{order.date}</p>
              </div>
              <div>
                <p className="text-sm text-slate-500">Total</p>
                <p className="text-lg font-bold text-pink-600">₹{order.total.toLocaleString("en-IN")}</p>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3 text-sm">
              <span className="rounded-full bg-slate-100 px-4 py-2 text-slate-700">{order.status}</span>
              <span className="text-slate-500">Delivered to your address</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default OrdersPage;
