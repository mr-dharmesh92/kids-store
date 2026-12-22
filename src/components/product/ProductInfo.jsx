import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiHeart, FiShoppingCart, FiTruck } from "react-icons/fi";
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

    toast.success("Added to Cart");
  };

  return (
    <div>
      <p className="text-lg font-semibold text-[#8B6B5A]">
        {product.brand}
      </p>

      <h1 className="mt-2 text-3xl font-bold text-[#3A241D] sm:text-4xl">
        {product.title}
      </h1>

      <div className="mt-4">
        <RatingStars rating={product.rating} reviewCount={product.reviewCount} />
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <span className="text-4xl font-black text-[#5A322A]">
          {formatINR(product.price)}
        </span>

        {product.originalPrice > product.price && (
          <>
            <span className="text-xl text-gray-400 line-through">
              {formatINR(product.originalPrice)}
            </span>

            <span className="rounded-full bg-green-100 px-3 py-1 font-semibold text-green-700">
              {discount}% OFF
            </span>
          </>
        )}
      </div>

      <p className="mt-5 flex items-center gap-2 text-green-700">
        <FiTruck className="shrink-0" />
        <span>{DELIVERY_SUMMARY}</span>
      </p>

      <div className="mt-8 flex items-center gap-4">
        <button
          type="button"
          onClick={() => quantity > 1 && setQuantity(quantity - 1)}
          aria-label="Decrease quantity"
          className="rounded-lg border border-[#E8DDD2] px-4 py-2 font-bold"
        >
          -
        </button>

        <span className="text-xl font-bold">{quantity}</span>

        <button
          type="button"
          onClick={() => setQuantity(quantity + 1)}
          aria-label="Increase quantity"
          className="rounded-lg border border-[#E8DDD2] px-4 py-2 font-bold"
        >
          +
        </button>
      </div>

      <div className="mt-8 flex flex-wrap gap-3 sm:flex-nowrap sm:gap-4">
        <button
          type="button"
          onClick={handleAddToCart}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#5A322A] py-4 font-bold text-white transition hover:bg-[#4A2720]"
        >
          <FiShoppingCart />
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
          className="flex flex-1 items-center justify-center rounded-xl border-2 border-[#5A322A] py-4 font-bold text-[#5A322A] transition hover:bg-[#5A322A] hover:text-white"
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
          aria-label={wishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
          className={`rounded-xl border px-5 py-4 transition ${
            wishlisted
              ? "border-[#5A322A] bg-[#5A322A] text-white"
              : "border-[#E8DDD2] text-[#5A322A] hover:bg-[#F5EEE8]"
          }`}
        >
          <FiHeart size={22} className={wishlisted ? "fill-current" : ""} />
        </button>
      </div>
    </div>
  );
}

export default ProductInfo;
