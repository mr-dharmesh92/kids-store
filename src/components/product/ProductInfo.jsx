import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiHeart, FiMinus, FiPlus, FiShoppingCart, FiTruck } from "react-icons/fi";
import toast from "react-hot-toast";
import { useCart } from "../../context/useCart";
import { useWishlist } from "../../context/useWishlist";
import { DELIVERY_SUMMARY, formatINR } from "../../utils/pricing";
import RatingStars from "../ui/RatingStars";

function ProductInfo({ product }) {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const navigate = useNavigate();

  const [quantity, setQuantity] = useState(1);

  const discount =
    product.originalPrice > product.price
      ? Math.round(
          ((product.originalPrice - product.price) / product.originalPrice) *
            100
        )
      : 0;

  const wishlisted = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart({
      ...product,
      quantity,
    });
    toast.success(`${product.title} added to cart`);
  };

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-sand px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-light">
          {product.brand}
        </span>
        <span className="rounded-full border border-taupe bg-white px-3 py-1 text-xs font-semibold text-muted">
          {product.age}
        </span>
        <span className="rounded-full border border-taupe bg-white px-3 py-1 text-xs font-semibold capitalize text-muted">
          {product.gender}
        </span>
      </div>

      <h1 className="mt-4 text-3xl font-bold leading-tight text-ink sm:text-4xl">
        {product.title}
      </h1>

      <div className="mt-3">
        <RatingStars rating={product.rating} reviewCount={product.reviewCount} />
      </div>

      <div className="mt-6 flex flex-wrap items-baseline gap-3">
        <span className="text-4xl font-extrabold text-brand">
          {formatINR(product.price)}
        </span>

        {product.originalPrice > product.price && (
          <>
            <span className="text-xl text-muted line-through">
              {formatINR(product.originalPrice)}
            </span>
            <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-bold text-green-700">
              {discount}% OFF
            </span>
          </>
        )}
      </div>

      <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-taupe bg-sand/60 p-4 text-sm text-ink">
        <FiTruck className="mt-0.5 shrink-0 text-brand" aria-hidden="true" />
        <span>{DELIVERY_SUMMARY}</span>
      </div>

      <div className="mt-7">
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
            onClick={() => setQuantity(quantity + 1)}
            aria-label="Increase quantity"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-sand text-brand transition hover:bg-taupe"
          >
            <FiPlus size={16} />
          </button>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={handleAddToCart}
          className="flex min-w-[160px] flex-1 items-center justify-center gap-2 rounded-full bg-brand py-3.5 font-semibold text-white transition hover:bg-brand-hover"
        >
          <FiShoppingCart size={18} aria-hidden="true" />
          Add to Cart
        </button>

        <button
          type="button"
          onClick={() => {
            addToCart({
              ...product,
              quantity,
            });
            navigate("/checkout");
          }}
          className="flex min-w-[140px] flex-1 items-center justify-center rounded-full border-2 border-brand py-3.5 font-semibold text-brand transition hover:bg-brand hover:text-white"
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
          className={`flex h-[54px] w-[54px] items-center justify-center rounded-full border transition ${
            wishlisted
              ? "border-brand bg-brand text-white"
              : "border-taupe bg-white text-brand hover:bg-sand"
          }`}
        >
          <FiHeart size={20} className={wishlisted ? "fill-current" : ""} />
        </button>
      </div>
    </div>
  );
}

export default ProductInfo;
