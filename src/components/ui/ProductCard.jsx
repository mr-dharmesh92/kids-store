import { Link } from "react-router-dom";
import {
  FiShoppingCart,
  FiHeart,
  FiTruck,
  FiEye,
} from "react-icons/fi";
import { FaStar } from "react-icons/fa";
import toast from "react-hot-toast";

import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import RatingStars from "./RatingStars";

function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { addToWishlist } = useWishlist();

  const discount = Math.round(
    ((product.originalPrice - product.price) /
      product.originalPrice) *
      100
  );

  const saveAmount = product.originalPrice - product.price;

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();

    console.log("Product Add Clicked:", product);

    addToCart(product);

    toast.success(`${product.title} added to cart`);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();

    addToWishlist(product);

    toast.success(`${product.title} added to wishlist`);
  };

  return (
    <article
      className="
        group
        relative
        overflow-hidden
        rounded-[30px]
        border
        border-[#E8DDD2]
        bg-white
        shadow-md
        transition-all
        duration-500
        hover:-translate-y-3
        hover:shadow-[0_25px_70px_rgba(90,50,42,0.20)]
      "
    >
      {/* Decorative Hover Overlay
          IMPORTANT: pointer-events-none prevents this
          invisible layer from blocking buttons/links.
      */}
      <div
        className="
          pointer-events-none
          absolute
          inset-0
          z-0
          bg-gradient-to-br
          from-[#5A322A]/5
          to-transparent
          opacity-0
          transition-opacity
          duration-500
          group-hover:opacity-100
        "
      />

      {/* Product Image */}
      <div className="relative z-10 overflow-hidden">
        <img
          src={product.image}
          alt={product.title}
          className="
            h-64
            w-full
            object-cover
            transition-all
            duration-700
            group-hover:scale-110
          "
        />

        {/* Discount */}
        <span
          className="
            absolute
            left-4
            top-4
            z-20
            rounded-full
            bg-[#5A322A]
            px-4
            py-2
            text-xs
            font-bold
            tracking-wider
            text-white
            shadow-xl
          "
        >
          {discount}% OFF
        </span>

        {/* Wishlist */}
        <button
          type="button"
          onClick={handleWishlist}
          className="
            absolute
            right-4
            top-4
            z-20
            flex
            h-12
            w-12
            items-center
            justify-center
            rounded-full
            bg-white/95
            text-[#5A322A]
            shadow-xl
            backdrop-blur
            transition-all
            duration-300
            hover:scale-110
            hover:bg-[#5A322A]
            hover:text-white
          "
          aria-label={`Add ${product.title} to wishlist`}
        >
          <FiHeart size={20} />
        </button>
      </div>

      {/* Product Content */}
      <div className="relative z-10 p-6">
        {/* Brand + Rating */}
        <div className="mb-2 flex items-center justify-between gap-3">
          <span
            className="
              rounded-full
              bg-[#F5EEE8]
              px-3
              py-1
              text-xs
              font-bold
              uppercase
              tracking-widest
              text-[#8B5E4A]
            "
          >
            {product.brand}
          </span>

          <div
            className="
              flex
              items-center
              gap-1
              rounded-full
              bg-yellow-100
              px-2
              py-1
              text-xs
              font-semibold
              text-yellow-700
            "
          >
            <FaStar />
            {product.rating}
          </div>
        </div>

        {/* Product Title */}
        <h3
          className="
            mt-3
            line-clamp-2
            text-[19px]
            font-bold
            leading-7
            text-[#3A241D]
          "
        >
          {product.title}
        </h3>

        {/* Rating */}
        <div className="mt-3">
          <RatingStars rating={product.rating} />
        </div>

        {/* Price */}
        <div className="mt-5 flex items-end gap-3">
          <span className="text-3xl font-black text-[#5A322A]">
            ₹{product.price.toLocaleString("en-IN")}
          </span>

          <span className="pb-1 text-base text-slate-400 line-through">
            ₹{product.originalPrice.toLocaleString("en-IN")}
          </span>
        </div>

        {/* Saving */}
        <p
          className="
            mt-2
            inline-flex
            rounded-full
            bg-green-50
            px-3
            py-1
            text-sm
            font-semibold
            text-green-700
          "
        >
          You Save ₹{saveAmount.toLocaleString("en-IN")}
        </p>

        {/* Delivery */}
        <div
          className="
            mt-4
            flex
            items-center
            gap-2
            rounded-xl
            bg-[#F8F5F2]
            px-3
            py-2
            text-sm
            text-slate-600
          "
        >
          <FiTruck className="text-[#5A322A]" />
          Free Delivery Available
        </div>

        {/* Actions */}
        <div className="relative z-20 mt-6 flex gap-3">
          {/* View Product */}
          <Link
            to={`/product/${product.id}`}
            className="
              relative
              z-20
              flex
              flex-1
              items-center
              justify-center
              gap-2
              rounded-2xl
              border-2
              border-[#5A322A]
              py-3.5
              text-base
              font-bold
              text-[#5A322A]
              transition-all
              duration-300
              hover:bg-[#5A322A]
              hover:text-white
            "
          >
            <FiEye size={18} />
            View
          </Link>

          {/* Add To Cart */}
          <button
            type="button"
            onClick={handleAddToCart}
            className="
              relative
              z-20
              flex
              flex-1
              items-center
              justify-center
              gap-2
              rounded-2xl
              bg-[#5A322A]
              py-3.5
              text-base
              font-bold
              text-white
              shadow-lg
              transition-all
              duration-300
              hover:scale-[1.03]
              hover:bg-[#6B3E33]
              active:scale-95
            "
          >
            <FiShoppingCart size={18} />
            Add
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;