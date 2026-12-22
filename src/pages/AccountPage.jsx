import { Link } from "react-router-dom";
import { FiHeart, FiPackage, FiShoppingBag, FiUser } from "react-icons/fi";
import EmptyState from "../components/ui/EmptyState";

function AccountPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8 rounded-[2rem] border border-taupe bg-white p-8 shadow-xs">
        <p className="text-xs font-bold uppercase tracking-[0.28em] text-brand-light">
          My Account
        </p>
        <h1 className="mt-3 text-3xl font-bold text-ink sm:text-4xl">
          Sign in to manage your account
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
          Real user accounts, saved addresses, and order history connect to the
          Express + MongoDB backend in Phase 4.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to="/login"
            className="rounded-full bg-brand px-7 py-3 text-sm font-semibold text-white transition hover:bg-brand-hover"
          >
            Log In
          </Link>
          <Link
            to="/signup"
            className="rounded-full border border-brand px-7 py-3 text-sm font-semibold text-brand transition hover:bg-sand"
          >
            Create Account
          </Link>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { to: "/orders", label: "Orders", Icon: FiPackage },
          { to: "/wishlist", label: "Wishlist", Icon: FiHeart },
          { to: "/shop", label: "Browse Shop", Icon: FiShoppingBag },
        ].map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className="flex items-center gap-3 rounded-2xl border border-taupe bg-white p-5 font-semibold text-ink transition hover:border-brand hover:bg-sand"
          >
            <item.Icon className="text-brand" size={20} aria-hidden="true" />
            {item.label}
          </Link>
        ))}
      </div>

      <div className="mt-8">
        <EmptyState
          icon={<FiUser size={26} />}
          title="Guest Session [PLACEHOLDER]"
          description="You can still browse products, save items to your wishlist, and test checkout locally before Phase 4 authentication goes live."
          actionLabel="Continue Shopping"
          actionTo="/shop"
        />
      </div>
    </div>
  );
}

export default AccountPage;
