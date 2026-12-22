import { Link, NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  FiHome,
  FiShoppingBag,
  FiUser,
  FiPackage,
  FiChevronRight,
  FiPhone,
  FiX,
} from "react-icons/fi";
import { useCart } from "../../context/useCart";
import { useWishlist } from "../../context/useWishlist";

const navLinks = [
  { name: "Home", to: "/", icon: FiHome },
  { name: "Shop", to: "/shop", icon: FiShoppingBag },
  { name: "About", to: "/about", icon: FiPackage },
  { name: "Contact", to: "/contact", icon: FiPhone },
  { name: "Account", to: "/account", icon: FiUser },
  { name: "Orders", to: "/orders", icon: FiChevronRight },
];

const categoryLinks = [
  { name: "Boys", to: "/category/boys" },
  { name: "Girls", to: "/category/girls" },
  { name: "Baby", to: "/category/baby" },
  { name: "Footwear", to: "/category/footwear" },
  { name: "Accessories", to: "/category/accessories" },
  { name: "Toys (Coming Soon)", to: "/category/toys" },
  { name: "Baby Care (Coming Soon)", to: "/category/baby-care" },
  { name: "Feeding (Coming Soon)", to: "/category/feeding" },
];

function Sidebar({ isOpen, onClose }) {
  const { totalItems } = useCart();
  const { wishlistItems } = useWishlist();

  return (
    <>
      <aside className="hidden lg:flex lg:fixed lg:left-0 lg:top-0 lg:bottom-0 lg:z-[9999] lg:h-screen lg:w-[340px] lg:flex-col lg:overflow-y-auto lg:overflow-x-hidden lg:border-r lg:border-slate-200 lg:bg-white/95 lg:px-6 lg:py-8 lg:shadow-[0_25px_80px_rgba(0,0,0,0.08)] lg:backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-[#5A322A] text-xl font-black text-white shadow-lg">
            K
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-pink-500">
              KidsNest
            </p>
            <h2 className="text-xl font-black text-[#36261D]">
              Premium Store
            </h2>
          </div>
        </div>

        <div className="mt-10 space-y-2">
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.name}
                to={link.to}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-3xl px-4 py-3 text-sm font-semibold transition ${
                    isActive
                      ? "bg-[#5A322A] text-white"
                      : "text-slate-700 hover:bg-slate-100"
                  }`
                }
              >
                <Icon className="text-lg" />
                {link.name}
              </NavLink>
            );
          })}
        </div>

        <div className="mt-10 rounded-[2rem] border border-pink-100 bg-[#FFF7F4] p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.4em] text-pink-500">
            Quick stats
          </p>
          <div className="mt-5 space-y-4 text-sm text-slate-600">
            <div className="flex items-center justify-between rounded-3xl bg-white px-4 py-4 shadow-sm">
              <p>Cart items</p>
              <span className="font-bold text-[#5A322A]">{totalItems}</span>
            </div>
            <div className="flex items-center justify-between rounded-3xl bg-white px-4 py-4 shadow-sm">
              <p>Wishlist</p>
              <span className="font-bold text-[#5A322A]">{wishlistItems.length}</span>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-200 pt-8">
          <p className="mb-4 text-sm font-semibold text-slate-500">
            Explore by category
          </p>
          <div className="space-y-2">
            {categoryLinks.map((item) => (
              <Link
                key={item.name}
                to={item.to}
                className="flex items-center justify-between rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-pink-300 hover:bg-pink-50"
              >
                <span>{item.name}</span>
                <FiChevronRight />
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-auto rounded-[2rem] border border-pink-100 bg-white p-5 shadow-sm">
          <p className="text-sm font-semibold text-slate-600">
            Need help finding a gift?
          </p>
          <p className="mt-3 text-sm text-slate-500">
            Chat with our support team for quick recommendations.
          </p>
          <Link
            to="/contact"
            className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-[#5A322A] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#6B3E33]"
          >
            Contact Support
          </Link>
        </div>
      </aside>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-[9100] bg-black/40 lg:hidden"
              onClick={onClose}
            />

            <motion.aside
              initial={{ x: -320 }}
              animate={{ x: 0 }}
              exit={{ x: -320 }}
              transition={{ type: "spring", stiffness: 260, damping: 28 }}
              className="fixed left-0 top-0 z-[9200] flex h-screen w-72 flex-col overflow-y-auto border-r border-slate-200 bg-white px-6 py-8 shadow-2xl lg:hidden"
            >
              <div className="flex items-center justify-between">
                <Link
                  to="/"
                  onClick={onClose}
                  className="flex items-center gap-3"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-[#5A322A] text-xl font-black text-white">
                    K
                  </div>
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.3em] text-pink-500">
                      KidsNest
                    </p>
                    <h2 className="text-lg font-black text-[#36261D]">
                      Premium Store
                    </h2>
                  </div>
                </Link>

                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-2xl bg-slate-100 p-2 text-slate-800"
                  aria-label="Close menu"
                >
                  <FiX size={20} />
                </button>
              </div>

              <div className="mt-8 space-y-2">
                {navLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <NavLink
                      key={link.name}
                      to={link.to}
                      onClick={onClose}
                      className={({ isActive }) =>
                        `flex items-center gap-3 rounded-3xl px-4 py-3 text-sm font-semibold transition ${
                          isActive
                            ? "bg-[#5A322A] text-white"
                            : "text-slate-700 hover:bg-slate-100"
                        }`
                      }
                    >
                      <Icon className="text-lg" />
                      {link.name}
                    </NavLink>
                  );
                })}
              </div>

              <div className="mt-8 rounded-[2rem] border border-pink-100 bg-[#FFF7F4] p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.4em] text-pink-500">
                  Quick stats
                </p>
                <div className="mt-5 space-y-3 text-sm text-slate-600">
                  <div className="flex items-center justify-between rounded-3xl bg-white px-4 py-3 shadow-sm">
                    <p>Cart</p>
                    <span className="font-bold text-[#5A322A]">{totalItems}</span>
                  </div>
                  <div className="flex items-center justify-between rounded-3xl bg-white px-4 py-3 shadow-sm">
                    <p>Wishlist</p>
                    <span className="font-bold text-[#5A322A]">{wishlistItems.length}</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t border-slate-200 pt-6">
                <p className="mb-4 text-sm font-semibold text-slate-500">
                  Explore by category
                </p>
                <div className="space-y-2">
                  {categoryLinks.map((item) => (
                    <Link
                      key={item.name}
                      to={item.to}
                      onClick={onClose}
                      className="flex items-center justify-between rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-pink-300 hover:bg-pink-50"
                    >
                      <span>{item.name}</span>
                      <FiChevronRight />
                    </Link>
                  ))}
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export default Sidebar;
