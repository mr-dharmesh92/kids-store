import { FiHeart, FiLogOut, FiPackage, FiSettings, FiShoppingBag, FiUser } from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../context/useAuth";
import PageContainer from "../components/ui/PageContainer";
import PageHero from "../components/ui/PageHero";
import Button from "../components/ui/Button";
import EmptyState from "../components/ui/EmptyState";

function AccountPage() {
  const { user, isAdmin, logout, backendAvailable } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      toast.success("Signed out.");
      navigate("/");
    } catch {
      toast.error("Unable to sign out.");
    }
  };

  return (
    <PageContainer narrow>
      <PageHero
        eyebrow="My Account"
        title={user ? `Welcome, ${user.name}` : "Sign in to manage your account"}
        description={
          user
            ? `${user.email} · Role: ${user.role}`
            : backendAvailable
              ? "Sign in or create an account to sync your cart, wishlist, addresses, and orders."
              : "Backend API is currently offline — start server/ with MongoDB configured to use real accounts."
        }
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "Account" }]}
        actions={
          user ? (
            <>
              {isAdmin && (
                <Button to="/admin" variant="secondary">
                  <FiSettings size={14} />
                  Admin Dashboard
                </Button>
              )}
              <Button variant="outline" onClick={handleLogout}>
                <FiLogOut size={14} />
                Log Out
              </Button>
            </>
          ) : (
            <>
              <Button to="/login" variant="primary">
                Log In
              </Button>
              <Button to="/signup" variant="outline">
                Create Account
              </Button>
            </>
          )
        }
      />

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { to: "/orders", label: "Orders", note: "History & tracking", Icon: FiPackage },
          { to: "/wishlist", label: "Wishlist", note: "Saved favorites", Icon: FiHeart },
          { to: "/shop", label: "Catalog", note: "Browse all styles", Icon: FiShoppingBag },
        ].map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className="flex items-center gap-4 rounded-2xl border border-[#E9E5EF] bg-white p-5 transition hover:border-[#A58BCB] hover:shadow-[0_10px_26px_rgba(48,32,95,0.07)]"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAE4F5] text-[#30205F]">
              <item.Icon size={20} aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-bold text-[#24202D]">{item.label}</p>
              <p className="text-xs text-[#85808F]">{item.note}</p>
            </div>
          </Link>
        ))}
      </div>

      {!user && (
        <div className="mt-8">
          <EmptyState
            icon={<FiUser size={24} />}
            title="Guest Session"
            description="You can browse products, filter by size and color, manage your local wishlist, and test checkout before signing in."
            actionLabel="Continue Shopping"
            actionTo="/shop"
          />
        </div>
      )}
    </PageContainer>
  );
}

export default AccountPage;
