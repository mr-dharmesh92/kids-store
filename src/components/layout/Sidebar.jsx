import { useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  FiHome,
  FiShoppingBag,
  FiUser,
  FiPackage,
  FiChevronRight,
  FiPhone,
  FiInfo,
  FiLogIn,
  FiX,
} from "react-icons/fi";
import { useCart } from "../../context/useCart";
import { useWishlist } from "../../context/useWishlist";

const navLinks = [
  { name: "Home", to: "/", icon: FiHome },
  { name: "Shop", to: "/shop", icon: FiShoppingBag },
  { name: "About", to: "/about", icon: FiInfo },
  { name: "Contact", to: "/contact", icon: FiPhone },
  { name: "Account", to: "/account", icon: FiUser },
  { name: "Orders", to: "/orders", icon: FiPackage },
  { name: "Login", to: "/login", icon: FiLogIn },
];

const categoryLinks = [
  { name: "Boys", to: "/category/boys" },
  { name: "Girls", to: "/category/girls" },
  { name: "Baby (0–12M)", to: "/category/baby" },
  { name: "Footwear", to: "/category/footwear" },
  { name: "Accessories", to: "/category/accessories" },
  { name: "Toys (Soon)", to: "/category/toys" },
  { name: "Baby Care (Soon)", to: "/category/baby-care" },
  { name: "Feeding (Soon)", to: "/category/feeding" },
];

function Sidebar({ isOpen, onClose }) {
  const { totalItems } = useCart();
  const { wishlistItems } = useWishlist();

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[9400] bg-espresso/45 backdrop-blur-[2px] lg:hidden"
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
            initial={{ x: -320 }}
            animate={{ x: 0 }}
            exit={{ x: -320 }}
            transition={{ type: "spring", stiffness: 300, damping: 32 }}
            className="fixed left-0 top-0 z-[9500] flex h-screen w-72 max-w-[85vw] flex-col overflow-y-auto border-r border-taupe bg-cream px-5 py-6 shadow-2xl lg:hidden"
          >
            <div className="flex items-center justify-between">
              <Link
                to="/"
                onClick={onClose}
                className="flex items-center gap-2.5"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand font-display text-lg font-bold text-white">
                  K
                </span>
                <span className="font-display text-xl font-bold text-brand">
                  KidsNest
                </span>
              </Link>

              <button
                type="button"
                onClick={onClose}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-sand text-brand hover:bg-taupe"
                aria-label="Close navigation menu"
              >
                <FiX size={18} />
              </button>
            </div>

            <nav aria-label="Mobile menu links" className="mt-6 space-y-1">
              {navLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.to === "/"}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `flex items-center gap-3 rounded-2xl px-4 py-2.5 text-sm font-semibold transition ${
                        isActive
                          ? "bg-brand text-white"
                          : "text-ink hover:bg-sand"
                      }`
                    }
                  >
                    <Icon size={17} aria-hidden="true" />
                    {link.name}
                  </NavLink>
                );
              })}
            </nav>

            <div className="mt-6 grid grid-cols-2 gap-2.5">
              <Link
                to="/cart"
                onClick={onClose}
                className="rounded-2xl border border-taupe bg-white px-3 py-3 text-center"
              >
                <p className="text-xs text-muted">Cart</p>
                <p className="mt-0.5 text-base font-bold text-brand">
                  {totalItems}
                </p>
              </Link>
              <Link
                to="/wishlist"
                onClick={onClose}
                className="rounded-2xl border border-taupe bg-white px-3 py-3 text-center"
              >
                <p className="text-xs text-muted">Wishlist</p>
                <p className="mt-0.5 text-base font-bold text-brand">
                  {wishlistItems.length}
                </p>
              </Link>
            </div>

            <div className="mt-6 border-t border-taupe pt-5">
              <p className="mb-3 text-xs font-bold uppercase tracking-widest text-muted">
                Collections
              </p>
              <div className="space-y-1.5">
                {categoryLinks.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={onClose}
                    className="flex items-center justify-between rounded-xl border border-taupe bg-white px-3.5 py-2.5 text-sm font-medium text-ink transition hover:border-brand hover:bg-sand"
                  >
                    <span>{item.name}</span>
                    <FiChevronRight size={15} className="text-muted" />
                  </Link>
                ))}
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

export default Sidebar;
