import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FiHeart,
  FiMinus,
  FiPlus,
  FiShoppingCart,
  FiTruck,
  FiAlertTriangle,
} from "react-icons/fi";
import { FaRulerHorizontal } from "react-icons/fa";
import toast from "react-hot-toast";
import { useCart } from "../../context/useCart";
import { useWishlist } from "../../context/useWishlist";
import { getDefaultVariant } from "../../data/products";
import { DELIVERY_SUMMARY, formatINR } from "../../utils/pricing";
import RatingStars from "../ui/RatingStars";
import SizeChartModal from "./SizeChartModal";
import PincodeChecker from "./PincodeChecker";

function ProductInfo({ product }) {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const navigate = useNavigate();

  const defaultVariant = getDefaultVariant(product);
  const [selectedSku, setSelectedSku] = useState(defaultVariant?.sku || "");
  const [quantity, setQuantity] = useState(1);
  const [sizeChartOpen, setSizeChartOpen] = useState(false);

  const selectedVariant =
    product.variants.find((v) => v.sku === selectedSku) || defaultVariant;

  const uniqueColors = Array.from(
    new Map(product.variants.map((v) => [v.color, v.colorHex])).entries()
  );
  const uniqueSizes = Array.from(
    new Set(product.variants.map((v) => v.ageSize))
  );

  const activePrice = selectedVariant?.sellingPrice ?? product.price;
  const activeMrp = selectedVariant?.mrp ?? product.originalPrice;
  const activeStock = selectedVariant?.stock ?? 0;
  const isOutOfStock = activeStock <= 0;
  const isLowStock =
    !isOutOfStock && activeStock <= (selectedVariant?.lowStockLimit ?? 3);

  const discount =
    activeMrp > activePrice
      ? Math.round(((activeMrp - activePrice) / activeMrp) * 100)
      : 0;

  const wishlisted = isInWishlist(product.id);

  const selectColor = (color) => {
    const match =
      product.variants.find(
        (v) => v.color === color && v.ageSize === selectedVariant?.ageSize
      ) || product.variants.find((v) => v.color === color);
    if (match) {
      setSelectedSku(match.sku);
      setQuantity(1);
    }
  };

  const selectSize = (ageSize) => {
    const match =
      product.variants.find(
        (v) => v.ageSize === ageSize && v.color === selectedVariant?.color
      ) || product.variants.find((v) => v.ageSize === ageSize);
    if (match) {
      setSelectedSku(match.sku);
      setQuantity(1);
    }
  };

  const handleAddToCart = () => {
    const result = addToCart(product, selectedVariant, quantity);
    if (!result.ok) {
      toast.error(result.message);
      return;
    }
    toast.success(result.limited ? result.message : `${product.title} added to cart`);
  };

  const handleBuyNow = () => {
    const result = addToCart(product, selectedVariant, quantity);
    if (!result.ok) {
      toast.error(result.message);
      return;
    }
    navigate("/checkout");
  };

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <Link
          to={`/brand/${product.brandSlug}`}
          className="rounded-full bg-sand px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand hover:bg-taupe"
        >
          {product.brand}
        </Link>
        <span className="rounded-full border border-taupe bg-white px-3 py-1 text-xs font-semibold text-muted">
          {product.subcategory}
        </span>
        <span className="rounded-full border border-taupe bg-white px-3 py-1 text-xs font-semibold capitalize text-muted">
          {product.gender}
        </span>
      </div>

      <h1 className="mt-4 text-3xl font-bold leading-tight text-ink sm:text-4xl">
        {product.title}
      </h1>

      <div className="mt-3 flex flex-wrap items-center gap-3">
        <RatingStars rating={product.rating} reviewCount={product.reviewCount} />
        {selectedVariant && (
          <span className="text-xs text-muted">
            SKU: <code className="font-mono">{selectedVariant.sku}</code>
          </span>
        )}
      </div>

      <div className="mt-5 flex flex-wrap items-baseline gap-3">
        <span className="text-4xl font-extrabold text-brand">
          {formatINR(activePrice)}
        </span>

        {activeMrp > activePrice && (
          <>
            <span className="text-xl text-muted line-through">
              {formatINR(activeMrp)}
            </span>
            <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-bold text-green-700">
              {discount}% OFF
            </span>
          </>
        )}
      </div>

      <p className="mt-1 text-xs text-muted">
        Inclusive/exclusive GST status configurable in Admin Settings (Phase 5).
      </p>

      {/* Color Picker */}
      {uniqueColors.length > 0 && (
        <div className="mt-6">
          <p className="mb-2 text-xs font-bold uppercase tracking-wider text-ink">
            Color:{" "}
            <span className="font-semibold text-muted">
              {selectedVariant?.color}
            </span>
          </p>
          <div className="flex flex-wrap gap-2.5">
            {uniqueColors.map(([color, hex]) => {
              const active = selectedVariant?.color === color;
              return (
                <button
                  key={color}
                  type="button"
                  onClick={() => selectColor(color)}
                  aria-pressed={active}
                  className={`flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${active
                    ? "border-brand bg-sand text-brand"
                    : "border-taupe bg-white text-ink hover:border-brand-light"
                    }`}
                >
                  <span
                    className="h-3.5 w-3.5 rounded-full border border-black/15"
                    style={{ backgroundColor: hex }}
                    aria-hidden="true"
                  />
                  {color}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Size Picker */}
      {uniqueSizes.length > 0 && (
        <div className="mt-5">
          <div className="mb-2 flex items-center justify-between gap-2">
            <p className="text-xs font-bold uppercase tracking-wider text-ink">
              Size / Age:{" "}
              <span className="font-semibold text-muted">
                {selectedVariant?.ageSize}
              </span>
            </p>
            <button
              type="button"
              onClick={() => setSizeChartOpen(true)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand hover:underline"
            >
              <FaRulerHorizontal size={14} aria-hidden="true" />
              Size Chart
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {uniqueSizes.map((ageSize) => {
              const match =
                product.variants.find(
                  (v) =>
                    v.ageSize === ageSize &&
                    v.color === selectedVariant?.color
                ) || product.variants.find((v) => v.ageSize === ageSize);
              const isSelected = selectedVariant?.ageSize === ageSize;
              const oos = !match || match.stock <= 0;

              return (
                <button
                  key={ageSize}
                  type="button"
                  onClick={() => selectSize(ageSize)}
                  aria-pressed={isSelected}
                  className={`rounded-xl border px-4 py-2 text-sm font-semibold transition ${isSelected
                    ? "border-brand bg-brand text-white"
                    : oos
                      ? "border-taupe bg-cream text-muted line-through"
                      : "border-taupe bg-white text-ink hover:border-brand"
                    }`}
                >
                  {ageSize}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Stock Status */}
      <div className="mt-4">
        {isOutOfStock ? (
          <p className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-3 py-1 text-xs font-bold text-red-700">
            <FiAlertTriangle size={14} aria-hidden="true" />
            Out of stock for this variant
          </p>
        ) : isLowStock ? (
          <p className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800">
            <FiAlertTriangle size={14} aria-hidden="true" />
            Only {activeStock} left (sample stock)
          </p>
        ) : (
          <p className="text-xs font-semibold text-green-700">
            In stock — {activeStock} available (sample stock)
          </p>
        )}
      </div>

      {/* Quantity */}
      {!isOutOfStock && (
        <div className="mt-5">
          <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-muted">
            Quantity
          </span>
          <div className="inline-flex items-center gap-3 rounded-full border border-taupe bg-white p-1.5">
            <button
              type="button"
              onClick={() => quantity > 1 && setQuantity(quantity - 1)}
              aria-label="Decrease quantity"
              disabled={quantity <= 1}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-sand text-brand transition hover:bg-taupe disabled:opacity-40"
            >
              <FiMinus size={16} />
            </button>

            <span className="min-w-[2rem] text-center text-base font-bold text-ink">
              {quantity}
            </span>

            <button
              type="button"
              onClick={() =>
                quantity < activeStock && setQuantity(quantity + 1)
              }
              aria-label="Increase quantity"
              disabled={quantity >= activeStock}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-sand text-brand transition hover:bg-taupe disabled:opacity-40"
            >
              <FiPlus size={16} />
            </button>
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={handleAddToCart}
          disabled={isOutOfStock}
          className="flex min-w-[160px] flex-1 items-center justify-center gap-2 rounded-full bg-brand py-3.5 font-semibold text-white transition hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-50"
        >
          <FiShoppingCart size={18} aria-hidden="true" />
          {isOutOfStock ? "Out of Stock" : "Add to Cart"}
        </button>

        <button
          type="button"
          onClick={handleBuyNow}
          disabled={isOutOfStock}
          className="flex min-w-[140px] flex-1 items-center justify-center rounded-full border-2 border-brand py-3.5 font-semibold text-brand transition hover:bg-brand hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
        >
          Buy Now
        </button>

        <button
          type="button"
          onClick={() => {
            const added = toggleWishlist(product);
            toast.success(
              added ? "Added to Wishlist" : "Removed from Wishlist"
            );
          }}
          aria-pressed={wishlisted}
          aria-label={wishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
          className={`flex h-[54px] w-[54px] items-center justify-center rounded-full border transition ${wishlisted
            ? "border-brand bg-brand text-white"
            : "border-taupe bg-white text-brand hover:bg-sand"
            }`}
        >
          <FiHeart size={20} className={wishlisted ? "fill-current" : ""} />
        </button>
      </div>

      <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-taupe bg-sand/60 p-4 text-sm text-ink">
        <FiTruck className="mt-0.5 shrink-0 text-brand" aria-hidden="true" />
        <span>{DELIVERY_SUMMARY}</span>
      </div>

      <PincodeChecker />

      <SizeChartModal
        isOpen={sizeChartOpen}
        onClose={() => setSizeChartOpen(false)}
      />
    </div>
  );
}

export default ProductInfo;
