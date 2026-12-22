import { useEffect, useState } from "react";
import { FiPackage } from "react-icons/fi";
import toast from "react-hot-toast";
import { useAuth } from "../context/useAuth";
import { api, getApiErrorMessage } from "../services/api";
import { formatINR } from "../utils/pricing";
import PageContainer from "../components/ui/PageContainer";
import PageHero from "../components/ui/PageHero";
import Button from "../components/ui/Button";
import EmptyState from "../components/ui/EmptyState";

function OrdersPage() {
  const { user, loading: authLoading } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadOrders = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/orders");
      setOrders(data.orders || []);
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!user) return;
    let active = true;
    api
      .get("/orders")
      .then(({ data }) => {
        if (active) setOrders(data.orders || []);
      })
      .catch((err) => {
        if (active) toast.error(getApiErrorMessage(err));
      });
    return () => {
      active = false;
    };
  }, [user]);

  const handleCancel = async (orderId) => {
    try {
      await api.post(`/orders/${orderId}/cancel`);
      toast.success("Order cancelled and stock restored.");
      loadOrders();
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    }
  };

  return (
    <PageContainer narrow>
      <PageHero
        eyebrow="Order History"
        title="My Orders"
        description="View placed orders, live fulfillment status, and cancel eligible orders before shipping."
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Account", to: "/account" },
          { label: "Orders" },
        ]}
      />

      {authLoading || loading ? (
        <div className="skeleton h-32 w-full rounded-2xl" />
      ) : !user ? (
        <EmptyState
          icon={<FiPackage size={26} />}
          title="Sign in to view your orders"
          description="Your order history is linked securely to your KidsNest account."
          actionLabel="Log In"
          actionTo="/login"
        />
      ) : orders.length === 0 ? (
        <EmptyState
          icon={<FiPackage size={26} />}
          title="No orders yet"
          description="Explore our curated collection and place your first order."
          actionLabel="Browse Shop"
          actionTo="/shop"
        />
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order._id}
              className="rounded-2xl border border-[#E9E5EF] bg-white p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E9E5EF] pb-4">
                <div>
                  <p className="font-mono text-sm font-bold text-[#30205F]">
                    {order.orderNumber}
                  </p>
                  <p className="text-xs text-[#85808F]">
                    {new Date(order.createdAt).toLocaleDateString("en-IN")} ·{" "}
                    {order.paymentMethod.toUpperCase()} ({order.paymentStatus})
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="rounded-full bg-[#EAE4F5] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#30205F]">
                    {order.status}
                  </span>
                  <span className="text-lg font-bold text-[#30205F]">
                    {formatINR(order.pricing?.total || 0)}
                  </span>
                </div>
              </div>

              <ul className="mt-4 space-y-2 text-sm">
                {order.items.map((item) => (
                  <li
                    key={`${order._id}-${item.sku}`}
                    className="flex justify-between text-[#24202D]"
                  >
                    <span>
                      {item.title} ({item.ageSize}, {item.color}) × {item.quantity}
                    </span>
                    <span className="font-semibold">
                      {formatINR(item.lineTotal)}
                    </span>
                  </li>
                ))}
              </ul>

              {["placed", "confirmed"].includes(order.status) && (
                <div className="mt-4 flex justify-end border-t border-[#E9E5EF] pt-4">
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => handleCancel(order._id)}
                  >
                    Cancel Order
                  </Button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </PageContainer>
  );
}

export default OrdersPage;
