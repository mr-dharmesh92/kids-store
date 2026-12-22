import { Link } from "react-router-dom";
import { FiShoppingCart, FiHeart, FiTruck, FiEye } from "react-icons/fi";
import { FaStar } from "react-icons/fa";
import toast from "react-hot-toast";

import { useCart } from "../../context/useCart";
import { useWishlist } from "../../context/useWishlist";
import { DELIVERY_LABEL, formatINR } from "../../utils/pricing";
import RatingStars from "./RatingStars";

function ProductCard({ product }) {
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

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    toast.success(`${product.title} added to cart`);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const added = toggleWishlist(product);
    toast.success(
      added
        ? `${product.title} added to wishlist`
        : `${product.title} removed from wishlist`
    );
  };

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-taupe bg-white shadow-xs transition duration-300 hover:-translate-y-1.5 hover:shadow-lg">
      <div className="relative overflow-hidden bg-sand/40">
        <Link to={`/product/${product.id}`} className="block">
          <img
            src={product.image}
            alt={product.title}
            loading="lazy"
            decoding="async"
            width={400}
            height={320}
            className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"
          />
        </Link>

        {discount > 0 && (
          <span className="absolute left-3 top-3 rounded-full bg-brand px-3 py-1 text-[11px] font-bold tracking-wide text-white shadow-xs">
            {discount}% OFF
          </span>
        )}

        <button
          type="button"
          onClick={handleWishlist}
          aria-pressed={wishlisted}
          aria-label={
            wishlisted
              ? `Remove ${product.title} from wishlist`
              : `Add ${product.title} to wishlist`
          }
          className={`absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full shadow-sm transition hover:scale-105 hover:bg-brand hover:text-white ${
            wishlisted
              ? "bg-brand text-white"
              : "bg-white/95 text-brand"
          }`}
        >
          <FiHeart size={18} className={wishlisted ? "fill-current" : ""} />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-full bg-sand px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-brand-light">
            {product.category}
          </span>

          {product.rating != null && product.reviewCount > 0 ? (
            <div className="flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-xs font-semibold text-amber-800">
              <FaStar size={11} aria-hidden="true" />
              {product.rating}
            </div>
          ) : (
            <span className="text-xs font-medium text-muted">
              {product.age}
            </span>
          )}
        </div>

        <h3 className="mt-3 line-clamp-2 text-base font-bold leading-snug text-ink sm:text-lg">
          <Link to={`/product/${product.id}`} className="hover:text-brand">
            {product.title}
          </Link>
        </h3>

        <div className="mt-1.5">
          <RatingStars rating={product.rating} reviewCount={product.reviewCount} />
        </div>

        <div className="mt-4 flex items-baseline gap-2.5">
          <span className="text-2xl font-extrabold text-brand">
            {formatINR(product.price)}
          </span>
          {product.originalPrice > product.price && (
            <span className="text-sm text-muted line-through">
              {formatINR(product.originalPrice)}
            </span>
          )}
        </div>

        {saveAmount > 0 && (
          <p className="mt-1 text-xs font-semibold text-green-700">
            Save {formatINR(saveAmount)}
          </p>
        )}

        <div className="mt-3 flex items-center gap-1.5 text-xs text-muted">
          <FiTruck className="shrink-0 text-brand-light" aria-hidden="true" />
          <span className="truncate">{DELIVERY_LABEL}</span>
        </div>

        <div className="mt-auto flex gap-2.5 pt-5">
          <Link
            to={`/product/${product.id}`}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-full border border-brand py-2.5 text-sm font-semibold text-brand transition hover:bg-sand"
          >
            <FiEye size={16} aria-hidden="true" />
            View
          </Link>

          <button
            type="button"
            onClick={handleAddToCart}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-brand py-2.5 text-sm font-semibold text-white transition hover:bg-brand-hover active:scale-[0.98]"
          >
            <FiShoppingCart size={16} aria-hidden="true" />
            Add
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
