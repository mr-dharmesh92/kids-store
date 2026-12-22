import { NavLink } from "react-router-dom";
import {
  FiHeart,
  FiSearch,
  FiMenu,
  FiX,
  FiUser,
  FiChevronDown,
  FiShoppingBag,
} from "react-icons/fi";
import { useState } from "react";
import { useCart } from "../../context/CartContext";

const navLinks = [
  { name: "Home", to: "/" },
  { name: "Shop", to: "/shop" },
  { name: "About", to: "/about" },
  { name: "Contact", to: "/contact" },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { totalItems } = useCart();

  return (
    <header className="sticky top-0 z-[100] w-full">
      {/* =========================
          ANNOUNCEMENT BAR
      ========================= */}
      <div className="bg-[#5A322A] text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-8 px-4 py-2 text-xs font-semibold tracking-wide sm:text-sm">
          <span>🚚 FREE SHIPPING ABOVE ₹999</span>

          <span className="hidden md:block">|</span>

          <span className="hidden sm:block">🎉 FLAT 40% OFF</span>

          <span className="hidden md:block">|</span>

          <span className="hidden md:block">
            💖 SAFE & PREMIUM KIDS PRODUCTS
          </span>
        </div>
      </div>

      {/* =========================
          MAIN NAVBAR
      ========================= */}
      <div className="border-b border-[#E7DDD3] bg-white/95 shadow-[0_8px_30px_rgba(0,0,0,0.05)] backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          
          {/* =========================
              LOGO
          ========================= */}
          <NavLink
            to="/"
            className="group flex items-center gap-3"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#5A322A] text-xl font-bold text-white shadow-lg transition duration-300 group-hover:rotate-6">
              K
            </div>

            <div>
              <h1 className="text-2xl font-black tracking-wide text-[#5A322A]">
                KidsNest
              </h1>

              <p className="-mt-1 text-xs font-medium uppercase tracking-[3px] text-[#9A7565]">
                Premium Store
              </p>
            </div>
          </NavLink>

          {/* =========================
              DESKTOP MENU
          ========================= */}
          <nav className="hidden items-center gap-9 lg:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.to}
                className={({ isActive }) =>
                  `relative text-[15px] font-semibold transition duration-300 ${
                    isActive
                      ? "text-[#5A322A]"
                      : "text-slate-700 hover:text-[#5A322A]"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.name}

                    <span
                      className={`absolute -bottom-2 left-0 h-[2px] rounded-full bg-[#5A322A] transition-all duration-300 ${
                        isActive ? "w-full" : "w-0"
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* =========================
              SEARCH
          ========================= */}
          <div className="hidden items-center rounded-full border border-[#E7DDD3] bg-[#F8F5F2] px-5 py-3 shadow-sm lg:flex">
            <FiSearch className="text-[#5A322A]" />

            <input
              type="text"
              placeholder="Search products..."
              className="ml-3 w-60 bg-transparent text-sm outline-none placeholder:text-slate-400"
            />
          </div>

          {/* =========================
              RIGHT ICONS
          ========================= */}
          <div className="hidden items-center gap-5 lg:flex">
            <NavLink
              to="/login"
              className="flex items-center gap-1 rounded-full border border-[#E7DDD3] px-4 py-2 text-slate-700 transition-all duration-300 hover:border-[#5A322A] hover:bg-[#5A322A] hover:text-white"
            >
              <FiUser size={20} />
              <FiChevronDown size={15} />
            </NavLink>

            <NavLink
              to="/wishlist"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E7DDD3] text-slate-700 transition-all duration-300 hover:border-[#5A322A] hover:bg-[#5A322A] hover:text-white"
            >
              <FiHeart size={20} />
            </NavLink>

            <NavLink
              to="/cart"
              className="relative flex h-11 w-11 items-center justify-center rounded-full border border-[#E7DDD3] text-slate-700 transition-all duration-300 hover:border-[#5A322A] hover:bg-[#5A322A] hover:text-white"
            >
              <FiShoppingBag size={20} />

              {totalItems > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#5A322A] text-[11px] font-bold text-white">
                  {totalItems}
                </span>
              )}
            </NavLink>
          </div>

          {/* =========================
              MOBILE BUTTON
          ========================= */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-xl border border-[#E7DDD3] p-2 text-[#5A322A] transition hover:bg-[#5A322A] hover:text-white lg:hidden"
            aria-label="Toggle menu"
          >
            {isOpen ? <FiX size={26} /> : <FiMenu size={26} />}
          </button>
        </div>

        {/* =========================
            MOBILE MENU
        ========================= */}
        <div
          className={`overflow-hidden transition-all duration-500 lg:hidden ${
            isOpen ? "max-h-[600px]" : "max-h-0"
          }`}
        >
          <div className="border-t border-[#E7DDD3] bg-white">
            <div className="p-5">

              {/* Mobile Search */}
              <div className="mb-5 flex items-center rounded-2xl border border-[#E7DDD3] bg-[#F8F5F2] px-4 py-3">
                <FiSearch className="text-[#5A322A]" />

                <input
                  type="text"
                  placeholder="Search products..."
                  className="ml-3 flex-1 bg-transparent outline-none placeholder:text-slate-400"
                />
              </div>

              {/* Mobile Links */}
              <nav className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.name}
                    to={link.to}
                    onClick={() => setIsOpen(false)}
                    className={({ isActive }) =>
                      `rounded-xl px-4 py-3 text-base font-semibold transition-all duration-300 ${
                        isActive
                          ? "bg-[#5A322A] text-white"
                          : "text-slate-700 hover:bg-[#F5EEE8] hover:text-[#5A322A]"
                      }`
                    }
                  >
                    {link.name}
                  </NavLink>
                ))}
              </nav>

              {/* Mobile Actions */}
              <div className="mt-6 flex gap-3">
                <NavLink
                  to="/wishlist"
                  onClick={() => setIsOpen(false)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#E7DDD3] py-3 font-semibold text-[#5A322A]"
                >
                  <FiHeart />
                  Wishlist
                </NavLink>

                <NavLink
                  to="/cart"
                  onClick={() => setIsOpen(false)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#5A322A] py-3 font-semibold text-white"
                >
                  <FiShoppingBag />
                  Cart ({totalItems})
                </NavLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;