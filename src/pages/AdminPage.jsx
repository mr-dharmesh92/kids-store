import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import {
  FiAlertTriangle,
  FiBox,
  FiDollarSign,
  FiShoppingBag,
  FiUsers,
  FiRefreshCw,
} from "react-icons/fi";
import { useAuth } from "../context/useAuth";
import { api, getApiErrorMessage } from "../services/api";
import { formatINR } from "../utils/pricing";
import PageContainer from "../components/ui/PageContainer";
import PageHero from "../components/ui/PageHero";
import Button from "../components/ui/Button";
import EmptyState from "../components/ui/EmptyState";

const ORDER_STATUSES = [
  "placed",
  "confirmed",
  "shipped",
  "out_for_delivery",
  "delivered",
  "cancelled",
  "returned",
];

function AdminPage() {
  const { user, loading: authLoading, isAdmin } = useAuth();
  const [stats, setStats] = useState(null);
  const [orders, setOrders] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("overview");

  const fetchAdminData = async () => {
    setLoading(true);
    setError("");
    try {
      const [dashRes, ordersRes, reviewsRes] = await Promise.all([
        api.get("/admin/dashboard"),
        api.get("/admin/orders"),
        api.get("/admin/reviews"),
      ]);
      setStats(dashRes.data);
      setOrders(ordersRes.data.orders || []);
      setReviews(reviewsRes.data.reviews || []);
    } catch (err) {
      setError(getApiErrorMessage(err, "Unable to load admin dashboard."));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!isAdmin) return;
    let active = true;
    Promise.all([
      api.get("/admin/dashboard"),
      api.get("/admin/orders"),
      api.get("/admin/reviews"),
    ])
      .then(([dashRes, ordersRes, reviewsRes]) => {
        if (!active) return;
        setStats(dashRes.data);
        setOrders(ordersRes.data.orders || []);
        setReviews(reviewsRes.data.reviews || []);
        setError("");
      })
      .catch((err) => {
        if (!active) return;
        setError(getApiErrorMessage(err, "Unable to load admin dashboard."));
      });
    return () => {
      active = false;
    };
  }, [isAdmin]);

  const handleOrderStatus = async (orderId, status) => {
    try {
      await api.patch(`/admin/orders/${orderId}/status`, { status });
      toast.success(`Order updated to ${status}`);
      fetchAdminData();
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    }
  };

  const handleModerateReview = async (reviewId, status) => {
    try {
      await api.patch(`/admin/reviews/${reviewId}/moderate`, { status });
      toast.success(`Review marked ${status}`);
      fetchAdminData();
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    }
  };

  if (authLoading) {
    return (
      <PageContainer narrow>
        <div className="skeleton h-40 w-full rounded-2xl" />
      </PageContainer>
    );
  }

  if (!user || !isAdmin) {
    return (
      <PageContainer narrow>
        <EmptyState
          icon={<FiAlertTriangle size={26} />}
          title="Admin Access Required"
          description={
            user
              ? "Your current account does not have administrator privileges."
              : "Please sign in with an admin account to access the KidsNest Admin Dashboard. Configure SEED_ADMIN_EMAIL / SEED_ADMIN_PASSWORD in server/.env and run the seed script."
          }
          actionLabel="Go to Login"
          actionTo="/login"
        />
      </PageContainer>
    );
  }

  const kpis = stats?.kpis || {
    totalRevenue: 0,
    totalOrders: 0,
    pendingOrders: 0,
    totalCustomers: 0,
    totalProducts: 0,
  };

  return (
    <PageContainer>
      <PageHero
        eyebrow="Administration"
        title="KidsNest Admin Dashboard"
        description="Manage orders, low-stock alerts, and verified-buyer review moderation. Innerwear & swimwear photos must remain product-only."
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "Admin" }]}
        actions={
          <Button variant="outline" onClick={fetchAdminData} loading={loading}>
            <FiRefreshCw size={14} />
            Refresh
          </Button>
        }
      >
        <div className="flex flex-wrap gap-2">
          {[
            { id: "overview", label: "Overview" },
            { id: "orders", label: `Orders (${orders.length})` },
            { id: "reviews", label: `Reviews (${reviews.length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition ${
                activeTab === tab.id
                  ? "bg-[#30205F] text-white"
                  : "border border-[#E9E5EF] bg-white text-[#24202D] hover:border-[#A58BCB]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </PageHero>

      {error && (
        <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* KPIs */}
      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Total Revenue", value: formatINR(kpis.totalRevenue), Icon: FiDollarSign },
          { label: "Total Orders", value: `${kpis.totalOrders} (${kpis.pendingOrders} pending)`, Icon: FiShoppingBag },
          { label: "Customers", value: kpis.totalCustomers, Icon: FiUsers },
          { label: "Active Products", value: kpis.totalProducts, Icon: FiBox },
        ].map((card) => (
          <div
            key={card.label}
            className="rounded-2xl border border-[#E9E5EF] bg-white p-5"
          >
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAE4F5] text-[#30205F]">
              <card.Icon size={18} />
            </span>
            <p className="mt-3 text-xs font-bold uppercase tracking-wider text-[#85808F]">
              {card.label}
            </p>
            <p className="mt-1 font-display text-2xl font-semibold text-[#30205F]">
              {card.value}
            </p>
          </div>
        ))}
      </div>

      {activeTab === "overview" && (
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-[#E9E5EF] bg-white p-6">
            <h2 className="font-display text-xl font-semibold text-[#30205F]">
              Low-Stock Alerts
            </h2>
            {stats?.lowStockProducts?.length ? (
              <ul className="mt-4 divide-y divide-[#E9E5EF] text-sm">
                {stats.lowStockProducts.map((p) => (
                  <li key={p.id} className="py-3">
                    <Link
                      to={`/product/${p.id}`}
                      className="font-bold text-[#24202D] hover:text-[#30205F]"
                    >
                      {p.title}
                    </Link>
                    <p className="mt-1 text-xs text-[#85808F]">
                      {p.variants
                        .filter((v) => v.stock <= (v.lowStockLimit ?? 3))
                        .map((v) => `${v.sku}: ${v.stock} left`)
                        .join(" · ")}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 text-sm text-[#85808F]">No low-stock variants.</p>
            )}
          </div>

          <div className="rounded-2xl border border-[#E9E5EF] bg-white p-6">
            <h2 className="font-display text-xl font-semibold text-[#30205F]">
              Recent Orders
            </h2>
            {stats?.recentOrders?.length ? (
              <ul className="mt-4 divide-y divide-[#E9E5EF] text-sm">
                {stats.recentOrders.map((o) => (
                  <li
                    key={o._id}
                    className="flex items-center justify-between gap-3 py-3"
                  >
                    <div>
                      <p className="font-bold text-[#24202D]">
                        {o.orderNumber}
                      </p>
                      <p className="text-xs text-[#85808F]">
                        {o.shippingAddress?.fullName} · {o.status}
                      </p>
                    </div>
                    <span className="font-bold text-[#30205F]">
                      {formatINR(o.pricing?.total || 0)}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 text-sm text-[#85808F]">No orders yet.</p>
            )}
          </div>
        </div>
      )}

      {activeTab === "orders" && (
        <div className="overflow-x-auto rounded-2xl border border-[#E9E5EF] bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#EAE4F5]/65 text-xs uppercase tracking-wider text-[#30205F]">
              <tr>
                <th className="px-4 py-3 font-bold">Order #</th>
                <th className="px-4 py-3 font-bold">Customer</th>
                <th className="px-4 py-3 font-bold">Total</th>
                <th className="px-4 py-3 font-bold">Payment</th>
                <th className="px-4 py-3 font-bold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E9E5EF]">
              {orders.map((o) => (
                <tr key={o._id}>
                  <td className="px-4 py-3 font-mono text-xs font-bold">
                    {o.orderNumber}
                  </td>
                  <td className="px-4 py-3">
                    {o.shippingAddress?.fullName || o.user?.name}
                  </td>
                  <td className="px-4 py-3 font-bold text-[#30205F]">
                    {formatINR(o.pricing?.total || 0)}
                  </td>
                  <td className="px-4 py-3 text-xs uppercase text-[#85808F]">
                    {o.paymentMethod} · {o.paymentStatus}
                  </td>
                  <td className="px-4 py-3">
                    <select
                      aria-label={`Update status for ${o.orderNumber}`}
                      value={o.status}
                      onChange={(e) => handleOrderStatus(o._id, e.target.value)}
                      className="rounded-xl border border-[#E9E5EF] bg-white px-2.5 py-1.5 text-xs font-semibold outline-none focus:border-[#60458E]"
                    >
                      {ORDER_STATUSES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === "reviews" && (
        <div className="space-y-4">
          <p className="rounded-xl border border-[#E9E5EF] bg-[#EAE4F5]/65 p-3 text-xs text-[#30205F]">
            Moderation rule: Reject any review photo showing a child&apos;s face
            before approving.
          </p>
          {reviews.length === 0 ? (
            <EmptyState
              title="No reviews to moderate"
              description="Customer reviews from verified delivered orders will appear here."
            />
          ) : (
            reviews.map((r) => (
              <div
                key={r._id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E9E5EF] bg-white p-5 sm:flex-row sm:items-center"
              >
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#60458E]">
                    {r.productId} · {r.rating}/5 · {r.status}
                  </p>
                  <p className="mt-1 font-semibold text-[#24202D]">
                    {r.title || "Customer Review"}
                  </p>
                  <p className="mt-1 text-sm text-[#85808F]">{r.comment}</p>
                </div>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="primary"
                    onClick={() => handleModerateReview(r._id, "approved")}
                  >
                    Approve
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => handleModerateReview(r._id, "rejected")}
                  >
                    Reject
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </PageContainer>
  );
}

export default AdminPage;
