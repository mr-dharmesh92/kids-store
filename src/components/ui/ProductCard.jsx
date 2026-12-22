import { useState } from "react";
import { Link } from "react-router-dom";
import { FiShoppingBag, FiHeart } from "react-icons/fi";
import toast from "react-hot-toast";

import { useCart } from "../../context/useCart";
import { useWishlist } from "../../context/useWishlist";
import { getDefaultVariant } from "../../data/products";
import { formatINR } from "../../utils/pricing";
import RatingStars from "./RatingStars";

function ProductCard({ product, view = "grid" }) {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const defaultVariant = getDefaultVariant(product);
  const uniqueColors = Array.from(
    new Map(
      (product.variants || []).map((v) => [v.color, { hex: v.colorHex, variant: v }])
    ).entries()
  );

  const [activeColor, setActiveColor] = useState(
    defaultVariant?.color || uniqueColors[0]?.[0] || ""
  );

  const selectedVariant =
    product.variants?.find((v) => v.color === activeColor && v.stock > 0) ||
    product.variants?.find((v) => v.color === activeColor) ||
    defaultVariant;

  const displayPrice = selectedVariant?.sellingPrice ?? product.price;
  const displayMrp = selectedVariant?.mrp ?? product.originalPrice;
  const outOfStock = !selectedVariant || selectedVariant.stock <= 0;

  const discount =
    displayMrp > displayPrice
      ? Math.round(((displayMrp - displayPrice) / displayMrp) * 100)
      : 0;

  const wishlisted = isInWishlist(product.id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const res = addToCart(product, selectedVariant, 1);
    if (!res?.ok) {
      toast.error(res?.message || "Out of stock");
      return;
    }
    toast.success(
      res.limited ? res.message : `${product.title} added to bag`
    );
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

  if (view === "list") {
    return (
      <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#E9E5EF] bg-white transition duration-300 hover:border-[#A58BCB]/60 hover:shadow-[0_12px_32px_rgba(48,32,95,0.08)] sm:flex-row">
        <div className="relative shrink-0 overflow-hidden bg-[#EAE4F5]/40 sm:w-52">
          <Link to={`/product/${product.id}`} className="block h-full">
            <img
              src={product.image}
              alt={product.title}
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] h-full w-full object-cover transition duration-500 group-hover:scale-105 sm:aspect-square"
            />
          </Link>
          {discount > 0 && (
            <span className="absolute left-3 top-3 rounded-full bg-[#30205F] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
              {discount}% off
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col justify-between p-5">
          <div>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#60458E]">
                  {product.category} · {product.age}
                </p>
                <h3 className="mt-1 text-lg font-bold text-[#24202D]">
                  <Link
                    to={`/product/${product.id}`}
                    className="transition hover:text-[#30205F]"
                  >
                    {product.title}
                  </Link>
                </h3>
              </div>

              <button
                type="button"
                onClick={handleWishlist}
                aria-pressed={wishlisted}
                aria-label={
                  wishlisted
                    ? `Remove ${product.title} from wishlist`
                    : `Add ${product.title} to wishlist`
                }
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition ${
                  wishlisted
                    ? "border-[#30205F] bg-[#30205F] text-white"
                    : "border-[#E9E5EF] text-[#24202D] hover:border-[#A58BCB] hover:bg-[#EAE4F5] hover:text-[#30205F]"
                }`}
              >
                <FiHeart size={16} className={wishlisted ? "fill-current" : ""} />
              </button>
            </div>

            <p className="mt-2 line-clamp-2 text-sm text-[#85808F]">
              {product.subcategory} crafted for everyday comfort ·{" "}
              {product.gender} collection.
            </p>

            <div className="mt-3 flex flex-wrap items-center gap-4">
              <RatingStars
                rating={product.rating}
                reviewCount={product.reviewCount}
              />

              {uniqueColors.length > 0 && (
                <div className="flex items-center gap-1.5">
                  {uniqueColors.map(([color, { hex }]) => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setActiveColor(color)}
                      aria-label={`Select color ${color}`}
                      aria-pressed={activeColor === color}
                      title={color}
                      className={`h-4 w-4 rounded-full border transition ${
                        activeColor === color
                          ? "ring-2 ring-[#60458E] ring-offset-2 border-white"
                          : "border-[#E9E5EF]"
                      }`}
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#E9E5EF] pt-4">
            <div className="flex items-baseline gap-2.5">
              <span className="text-xl font-bold text-[#30205F]">
                {formatINR(displayPrice)}
              </span>
              {displayMrp > displayPrice && (
                <span className="text-sm text-[#85808F] line-through">
                  {formatINR(displayMrp)}
                </span>
              )}
            </div>

            <div className="flex gap-2.5">
              <Link
                to={`/product/${product.id}`}
                className="rounded-full border border-[#E9E5EF] px-4 py-2 text-xs font-semibold text-[#24202D] transition hover:border-[#30205F] hover:text-[#30205F]"
              >
                View Details
              </Link>
              <button
                type="button"
                onClick={handleAddToCart}
                disabled={outOfStock}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#30205F] px-5 py-2 text-xs font-semibold text-white transition hover:bg-[#60458E] disabled:opacity-50"
              >
                <FiShoppingBag size={14} aria-hidden="true" />
                {outOfStock ? "Out of Stock" : "Add to Cart"}
              </button>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E9E5EF] bg-white transition duration-300 hover:-translate-y-1 hover:border-[#A58BCB]/60 hover:shadow-[0_14px_34px_rgba(48,32,95,0.09)]">
      {/* Image */}
      <div className="relative overflow-hidden bg-[#EAE4F5]/35">
        <Link to={`/product/${product.id}`} className="block">
          <img
            src={product.image}
            alt={product.title}
            loading="lazy"
            decoding="async"
            width={400}
            height={440}
            className="aspect-[4/4] w-full object-cover transition duration-500 group-hover:scale-105"
          />
        </Link>

        {discount > 0 && (
          <span className="absolute left-3 top-3 rounded-full bg-[#30205F] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
            {discount}% off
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
          className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full shadow-xs transition hover:scale-105 ${
            wishlisted
              ? "bg-[#30205F] text-white"
              : "bg-white/95 text-[#24202D] hover:bg-[#EAE4F5] hover:text-[#30205F]"
          }`}
        >
          <FiHeart size={16} className={wishlisted ? "fill-current" : ""} />
        </button>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#60458E]">
            {product.category}
          </span>
          <span className="text-[11px] text-[#85808F]">{product.age}</span>
        </div>

        <h3 className="mt-1.5 line-clamp-1 text-[15px] font-bold text-[#24202D]">
          <Link
            to={`/product/${product.id}`}
            className="transition hover:text-[#30205F]"
          >
            {product.title}
          </Link>
        </h3>

        <p className="mt-1 line-clamp-1 text-xs text-[#85808F]">
          {product.subcategory} · Soft everyday comfort
        </p>

        <div className="mt-2">
          <RatingStars
            rating={product.rating}
            reviewCount={product.reviewCount}
          />
        </div>

        {/* Color Swatches */}
        {uniqueColors.length > 0 && (
          <div className="mt-3 flex items-center gap-1.5">
            {uniqueColors.map(([color, { hex }]) => (
              <button
                key={color}
                type="button"
                onClick={() => setActiveColor(color)}
                aria-label={`Select color ${color}`}
                aria-pressed={activeColor === color}
                title={color}
                className={`h-4 w-4 rounded-full border transition ${
                  activeColor === color
                    ? "border-white ring-2 ring-[#60458E] ring-offset-1"
                    : "border-[#E9E5EF] hover:border-[#A58BCB]"
                }`}
                style={{ backgroundColor: hex }}
              />
            ))}
          </div>
        )}

        {/* Price + Action */}
        <div className="mt-auto pt-4">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-[#30205F]">
              {formatINR(displayPrice)}
            </span>
            {displayMrp > displayPrice && (
              <span className="text-xs text-[#85808F] line-through">
                {formatINR(displayMrp)}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleAddToCart}
            disabled={outOfStock}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border border-[#30205F] bg-[#30205F] py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition hover:border-[#60458E] hover:bg-[#60458E] disabled:opacity-50"
          >
            <FiShoppingBag size={14} aria-hidden="true" />
            {outOfStock ? "Out of Stock" : "Add to Cart"}
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
