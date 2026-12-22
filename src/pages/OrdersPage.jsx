import { FiPackage } from "react-icons/fi";
import EmptyState from "../components/ui/EmptyState";

function OrdersPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="text-xs font-bold uppercase tracking-[0.28em] text-brand-light">
          Order History
        </p>
        <h1 className="mt-2 text-3xl font-bold text-ink sm:text-4xl">
          My Orders
        </h1>
      </div>

      <EmptyState
        icon={<FiPackage size={28} />}
        title="No orders yet"
        description="Real order history, tracking, and invoices will appear here once accounts and the backend API are connected (Phases 4–6)."
        actionLabel="Browse Shop"
        actionTo="/shop"
      />
    </div>
  );
}

export default OrdersPage;
