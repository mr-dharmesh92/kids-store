import { Link, NavLink } from "react-router-dom";
import { FiMenu, FiHeart, FiShoppingBag, FiUser } from "react-icons/fi";
import { useCart } from "../../context/useCart";
import { useWishlist } from "../../context/useWishlist";
import { DELIVERY_SUMMARY } from "../../utils/pricing";
import SearchBar from "./SearchBar";

const desktopNavLinks = [
  { name: "Home", to: "/" },
  { name: "Shop", to: "/shop" },
  { name: "Boys", to: "/category/boys" },
  { name: "Girls", to: "/category/girls" },
  { name: "Baby", to: "/category/baby" },
  { name: "About", to: "/about" },
  { name: "Contact", to: "/contact" },
];

function Header({ onMenuToggle, onCartOpen }) {
  const { totalItems } = useCart();
  const { wishlistItems } = useWishlist();

  return (
    <header className="sticky top-0 z-[9000] w-full bg-white/95 shadow-xs backdrop-blur-md">
      {/* Announcement Bar */}
      <div className="bg-brand text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-4 px-4 py-2 text-center text-xs font-medium tracking-wide sm:text-sm">
          <span>{DELIVERY_SUMMARY}</span>
        </div>
      </div>

      {/* Main Header Row */}
      <div className="border-b border-taupe">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:gap-6 lg:px-8">
          {/* Left: Mobile Menu + Logo */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onMenuToggle}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-taupe bg-white text-brand transition hover:bg-sand lg:hidden"
              aria-label="Open navigation menu"
            >
              <FiMenu size={20} />
            </button>

            <Link to="/" className="flex shrink-0 items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand font-display text-lg font-bold text-white shadow-xs">
                K
              </span>
              <span className="font-display text-xl font-bold tracking-tight text-brand sm:text-2xl">
                KidsNest
              </span>
            </Link>
          </div>

          {/* Center: Desktop Nav */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-5 xl:gap-6 lg:flex"
          >
            {desktopNavLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  `relative whitespace-nowrap text-sm font-semibold transition ${
                    isActive
                      ? "text-brand"
                      : "text-ink/80 hover:text-brand"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.name}
                    {isActive && (
                      <span className="absolute -bottom-1.5 left-0 right-0 h-0.5 rounded-full bg-brand" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Search (Desktop) */}
          <SearchBar className="hidden w-56 lg:block xl:w-72" />

          {/* Right Actions */}
          <div className="flex shrink-0 items-center gap-2">
            <NavLink
              to="/login"
              aria-label="Account"
              className="hidden h-10 w-10 items-center justify-center rounded-full border border-taupe bg-white text-ink transition hover:border-brand hover:bg-sand hover:text-brand sm:inline-flex"
            >
              <FiUser size={18} />
            </NavLink>

            <NavLink
              to="/wishlist"
              aria-label={`Wishlist (${wishlistItems.length} items)`}
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-taupe bg-white text-ink transition hover:border-brand hover:bg-sand hover:text-brand"
            >
              <FiHeart size={18} />
              {wishlistItems.length > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-brand px-1 text-[10px] font-bold text-white">
                  {wishlistItems.length}
                </span>
              )}
            </NavLink>

            <button
              type="button"
              onClick={onCartOpen}
              aria-label={`Open cart (${totalItems} items)`}
              className="relative inline-flex h-10 items-center justify-center gap-2 rounded-full bg-brand px-3.5 text-sm font-semibold text-white transition hover:bg-brand-hover sm:px-4"
            >
              <FiShoppingBag size={17} />
              <span className="hidden sm:inline">Cart</span>
              {totalItems > 0 && (
                <span className="flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-white px-1 text-[11px] font-bold text-brand">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="border-t border-taupe/70 px-4 py-2.5 lg:hidden">
          <SearchBar />
        </div>
      </div>
    </header>
  );
}

export default Header;
