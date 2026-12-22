import { Link, NavLink } from "react-router-dom";
import { FiMenu, FiHeart, FiShoppingBag, FiUser } from "react-icons/fi";
import { useCart } from "../../context/useCart";
import { useWishlist } from "../../context/useWishlist";
import SearchBar from "./SearchBar";

const topNavLinks = [
  { name: "Home", to: "/" },
  { name: "Shop", to: "/shop" },
  { name: "Collections", to: "/#collections" },
  { name: "Brands", to: "/brands" },
  { name: "Guides", to: "/guides" },
  { name: "Lookbook", to: "/lookbook" },
  { name: "About Us", to: "/about" },
];

function Header({ onMenuToggle, onCartOpen }) {
  const { totalItems } = useCart();
  const { wishlistItems } = useWishlist();

  return (
    <header className="sticky top-0 z-[9000] w-full border-b border-[#E9E5EF] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-[1400px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left: Mobile Menu + Brand (hidden on desktop because Sidebar shows logo) */}
        <div className="flex items-center gap-3 lg:hidden">
          <button
            type="button"
            onClick={onMenuToggle}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E9E5EF] bg-white text-[#30205F] transition hover:bg-[#EAE4F5]"
            aria-label="Open navigation menu"
          >
            <FiMenu size={20} />
          </button>

          <Link to="/" className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#30205F] font-display text-base font-bold text-white">
              K
            </span>
            <span className="font-display text-xl font-bold text-[#30205F]">
              KidsNest
            </span>
          </Link>
        </div>

        {/* Desktop Horizontal Navbar */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-6 xl:gap-7 lg:flex"
        >
          {topNavLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                `relative whitespace-nowrap text-[14px] font-medium transition ${
                  isActive && !link.to.includes("#")
                    ? "text-[#30205F] font-semibold"
                    : "text-[#24202D]/80 hover:text-[#30205F]"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.name}
                  {isActive && !link.to.includes("#") && (
                    <span className="absolute -bottom-1.5 left-0 right-0 h-[2px] rounded-full bg-[#60458E]" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <SearchBar className="hidden w-52 md:block xl:w-64" />

          <NavLink
            to="/wishlist"
            aria-label={`Wishlist (${wishlistItems.length} items)`}
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E9E5EF] bg-white text-[#24202D] transition hover:border-[#A58BCB] hover:bg-[#EAE4F5] hover:text-[#30205F]"
          >
            <FiHeart size={18} />
            {wishlistItems.length > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-[#60458E] px-1 text-[10px] font-bold text-white">
                {wishlistItems.length}
              </span>
            )}
          </NavLink>

          <NavLink
            to="/account"
            aria-label="Account"
            className="hidden h-10 w-10 items-center justify-center rounded-full border border-[#E9E5EF] bg-white text-[#24202D] transition hover:border-[#A58BCB] hover:bg-[#EAE4F5] hover:text-[#30205F] sm:inline-flex"
          >
            <FiUser size={18} />
          </NavLink>

          <button
            type="button"
            onClick={onCartOpen}
            aria-label={`Open shopping bag (${totalItems} items)`}
            className="relative inline-flex h-10 items-center justify-center gap-2 rounded-full bg-[#30205F] px-3.5 text-sm font-semibold text-white transition hover:bg-[#60458E] sm:px-4"
          >
            <FiShoppingBag size={17} />
            <span className="hidden sm:inline">Bag</span>
            {totalItems > 0 && (
              <span className="flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-[#EAE4F5] px-1 text-[11px] font-bold text-[#30205F]">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Search */}
      <div className="border-t border-[#E9E5EF] px-4 py-2.5 md:hidden">
        <SearchBar />
      </div>
    </header>
  );
}

export default Header;
