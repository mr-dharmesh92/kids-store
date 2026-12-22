import { useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  FiUser,
  FiHeart,
  FiShoppingBag,
  FiTag,
  FiLayers,
  FiCloudSnow,
  FiShield,
  FiCompass,
  FiStar,
  FiSun,
  FiAward,
  FiX,
  FiSmile,
} from "react-icons/fi";

const sidebarLinks = [
  { name: "New Arrivals", to: "/shop", icon: FiStar },
  { name: "Boys", to: "/category/boys", icon: FiUser },
  { name: "Girls", to: "/category/girls", icon: FiHeart },
  { name: "Baby (0–12M)", to: "/category/baby", icon: FiSmile },
  { name: "Frocks & Dresses", to: "/category/girls/frocks", icon: FiSun },
  { name: "Shirts & Tops", to: "/category/boys/shirts", icon: FiLayers },
  { name: "Bottoms", to: "/category/boys/trousers", icon: FiShoppingBag },
  { name: "Winter Wear", to: "/shop?category=Winter+Wear", icon: FiCloudSnow },
  { name: "Innerwear", to: "/category/innerwear", icon: FiShield },
  { name: "Sets", to: "/category/specialty/sets", icon: FiTag },
  { name: "Accessories", to: "/category/footwear-accessories/accessories", icon: FiAward },
  { name: "Shoes", to: "/category/footwear-accessories/shoes", icon: FiCompass },
  { name: "Brands", to: "/brands", icon: FiAward },
  { name: "Lookbook", to: "/lookbook", icon: FiHeart },
];

// Fallback safe icon if FiSparkles is unavailable in this react-icons version
function SidebarContent({ onNavigate, showClose = false, onClose }) {
  const location = useLocation();

  const isLinkActive = (item) => {
    if (item.isHash) return location.hash === "#lookbook";
    if (item.to.includes("?")) {
      return `${location.pathname}${location.search}` === item.to;
    }
    if (item.to === "/shop") {
      return location.pathname === "/shop" && !location.search;
    }
    return location.pathname === item.to;
  };

  return (
    <div className="flex h-full flex-col bg-[#30205F] px-4 py-6 text-white">
      {/* Brand Logo */}
      <div className="mb-7 flex items-center justify-between px-2">
        <Link to="/" onClick={onNavigate} className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAE4F5] font-display text-xl font-bold text-[#30205F] shadow-sm">
            K
          </span>
          <div>
            <span className="block font-display text-xl font-bold leading-tight tracking-wide text-white">
              KidsNest
            </span>
            <span className="block text-[10px] font-medium uppercase tracking-[0.22em] text-[#EAE4F5]/75">
              Luxury Kids
            </span>
          </div>
        </Link>

        {showClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
          >
            <FiX size={18} />
          </button>
        )}
      </div>

      {/* Navigation Links */}
      <nav aria-label="Collection categories" className="flex-1 space-y-1 overflow-y-auto pr-1">
        {sidebarLinks.map((item) => {
          const Icon = item.icon;
          const active = isLinkActive(item);
          return (
            <NavLink
              key={item.name}
              to={item.to}
              onClick={onNavigate}
              className={`group flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-[13.5px] font-medium transition-all duration-200 ${
                active
                  ? "bg-[#60458E] text-white shadow-sm ring-1 ring-[#A58BCB]/40"
                  : "text-white/80 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon
                size={16}
                aria-hidden="true"
                className={
                  active
                    ? "shrink-0 text-[#EAE4F5]"
                    : "shrink-0 text-[#A58BCB] transition group-hover:text-white"
                }
              />
              <span className="truncate">{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Bottom Promotional Card */}
      <div className="mt-6 rounded-2xl border border-[#A58BCB]/30 bg-gradient-to-br from-[#60458E]/70 to-[#30205F] p-4">
        <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#EAE4F5]">
          Seasonal Edit
        </p>
        <p className="mt-1.5 font-display text-lg font-semibold leading-snug text-white">
          Free Delivery Above ₹999
        </p>
        <p className="mt-1 text-xs leading-relaxed text-[#EAE4F5]/80">
          ₹49 flat shipping on smaller orders. Soft everyday essentials crafted
          for comfort.
        </p>
        <Link
          to="/shop"
          onClick={onNavigate}
          className="mt-3.5 block w-full rounded-full bg-[#EAE4F5] py-2 text-center text-xs font-bold uppercase tracking-wider text-[#30205F] transition hover:bg-white"
        >
          Shop Collection
        </Link>
      </div>
    </div>
  );
}

function Sidebar({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  return (
    <>
      {/* Desktop Fixed Vertical Dark-Purple Sidebar */}
      <aside className="hidden lg:fixed lg:bottom-0 lg:left-0 lg:top-0 lg:z-[9200] lg:block lg:w-[252px] lg:border-r lg:border-[#30205F]">
        <SidebarContent />
      </aside>

      {/* Mobile / Tablet Collapsible Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-[9400] bg-[#30205F]/50 backdrop-blur-[2px] lg:hidden"
              onClick={onClose}
              aria-hidden="true"
            />

            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation menu"
              initial={{ x: -290 }}
              animate={{ x: 0 }}
              exit={{ x: -290 }}
              transition={{ type: "spring", stiffness: 300, damping: 32 }}
              className="fixed bottom-0 left-0 top-0 z-[9500] w-[272px] max-w-[85vw] shadow-2xl lg:hidden"
            >
              <SidebarContent showClose onClose={onClose} onNavigate={onClose} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export default Sidebar;
