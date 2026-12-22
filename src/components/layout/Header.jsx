import { NavLink } from "react-router-dom";
import {
  FiMenu,
  FiHeart,
  FiShoppingCart,
} from "react-icons/fi";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";

function Header({ onMenuToggle }) {
  const { totalItems } = useCart();
  const { wishlistItems } = useWishlist();

  return (
    <header className="fixed left-0 right-0 top-0 z-[9000] border-b border-slate-200 bg-white/95 backdrop-blur-xl lg:left-[340px]">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        
        {/* Menu */}
        <button
          type="button"
          onClick={onMenuToggle}
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-3xl border border-slate-200 bg-white text-[#5A322A] transition hover:bg-[#5A322A] hover:text-white"
          aria-label="Open navigation drawer"
        >
          <FiMenu size={22} />
        </button>

        {/* Logo */}
        <NavLink to="/" className="flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-3xl bg-[#5A322A] text-xl font-black text-white">
            K
          </div>

          <span className="text-xl font-black text-[#5A322A]">
            KidsNest
          </span>
        </NavLink>

        {/* Actions */}
        <div className="flex items-center gap-3">
          
          {/* Wishlist */}
          <NavLink
            to="/wishlist"
            className="relative inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-3xl border border-slate-200 bg-white text-slate-700 transition hover:border-[#5A322A] hover:bg-[#5A322A] hover:text-white"
            aria-label="Wishlist"
          >
            <FiHeart size={20} />

            {wishlistItems.length > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-[#5A322A] px-1 text-[11px] font-bold text-white">
                {wishlistItems.length}
              </span>
            )}
          </NavLink>

          {/* Cart */}
          <NavLink
            to="/cart"
            className="relative inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-3xl border border-slate-200 bg-white text-slate-700 transition hover:border-[#5A322A] hover:bg-[#5A322A] hover:text-white"
            aria-label="Cart"
          >
            <FiShoppingCart size={20} />

            {totalItems > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-[#5A322A] px-1 text-[11px] font-bold text-white">
                {totalItems}
              </span>
            )}
          </NavLink>
        </div>
      </div>
    </header>
  );
}

export default Header;