import { Link } from "react-router-dom";
import { FiShoppingCart, FiHeart, FiTruck } from "react-icons/fi";
import toast from "react-hot-toast";

import { useCart } from "../../context/useCart";
import { useWishlist } from "../../context/useWishlist";
import { DELIVERY_LABEL, formatINR } from "../../utils/pricing";
import RatingStars from "./RatingStars";

function CategoryCard({ product }) {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const discount =
    product.originalPrice > product.price
      ? Math.round(
          ((product.originalPrice - product.price) / product.originalPrice) *
            100
        )
      : 0;

  const saveAmount = Math.max(product.originalPrice - product.price, 0);
  const wishlisted = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart(product);
    toast.success(`${product.title} added to cart`);
  };

  const handleWishlist = () => {
    const added = toggleWishlist(product);
    toast.success(
      added
        ? `${product.title} added to wishlist`
        : `${product.title} removed from wishlist`
    );
  };

  return (
    <article className="group overflow-hidden rounded-[30px] border border-[#E7DDD3] bg-white shadow-md transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_25px_60px_rgba(0,0,0,0.18)]">
      <div className="relative overflow-hidden">
        <img
          src={product.image}
          alt={product.title}
          className="h-72 w-full object-cover transition-all duration-700 group-hover:scale-110"
        />

        {discount > 0 && (
          <span className="absolute left-4 top-4 rounded-full bg-[#5A322A] px-4 py-2 text-xs font-bold tracking-wide text-white shadow-lg">
            {discount}% OFF
          </span>
        )}

        <button
          type="button"
          onClick={handleWishlist}
          aria-label={
            wishlisted
              ? `Remove ${product.title} from wishlist`
              : `Add ${product.title} to wishlist`
          }
          className={`absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full shadow-xl transition hover:bg-[#5A322A] hover:text-white ${
            wishlisted ? "bg-[#5A322A] text-white" : "bg-white text-[#5A322A]"
          }`}
        >
          <FiHeart className={wishlisted ? "fill-current" : ""} />
        </button>
      </div>

      <div className="p-5">
        <p className="text-sm font-semibold uppercase tracking-wider text-[#8B5E4A]">
          {product.brand}
        </p>

        <h3 className="mt-2 line-clamp-2 text-xl font-bold text-[#3A241D]">
          {product.title}
        </h3>

        <div className="mt-2">
          <RatingStars rating={product.rating} reviewCount={product.reviewCount} />
        </div>

        <div className="mt-4 flex items-end gap-3">
          <span className="text-3xl font-black text-[#5A322A]">
            {formatINR(product.price)}
          </span>

          {product.originalPrice > product.price && (
            <span className="text-slate-400 line-through">
              {formatINR(product.originalPrice)}
            </span>
          )}
        </div>

        {saveAmount > 0 && (
          <p className="mt-1 text-sm font-medium text-green-600">
            You Save {formatINR(saveAmount)}
          </p>
        )}

        <div className="mt-3 flex items-center gap-2 text-sm text-slate-500">
          <FiTruck />
          {DELIVERY_LABEL}
        </div>

        <div className="mt-5 flex gap-3">
          <Link
            to={`/product/${product.id}`}
            className="flex-1 rounded-2xl border border-[#5A322A] py-3 text-center font-semibold text-[#5A322A] transition hover:bg-[#5A322A] hover:text-white"
          >
            View
          </Link>

          <button
            type="button"
            onClick={handleAddToCart}
            className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-[#5A322A] py-3 font-semibold text-white transition hover:bg-[#6B3E33]"
          >
            <FiShoppingCart />
            Add
          </button>
        </div>
      </div>
    </article>
  );
}

export default CategoryCard;
