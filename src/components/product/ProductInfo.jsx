import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiHeart, FiShoppingCart, FiTruck } from "react-icons/fi";
import toast from "react-hot-toast";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import RatingStars from "../ui/RatingStars";


function ProductInfo({ product }) {
  const { addToCart } = useCart();
  const { addToWishlist } = useWishlist();
  const navigate = useNavigate();

  const [quantity, setQuantity] = useState(1);

  const discount = Math.round(
    ((product.originalPrice - product.price) /
      product.originalPrice) *
      100
  );

  const handleAddToCart = () => {
    addToCart({
      ...product,
      quantity,
    });

    toast.success("Added to Cart");
  };

  return (
    <div>

      <p className="text-lg font-semibold text-pink-600">
        {product.brand}
      </p>

      <h1 className="mt-2 text-4xl font-bold">
        {product.title}
      </h1>

      <div className="mt-4">
        <RatingStars rating={product.rating} />
      </div>

      <div className="mt-6 flex items-center gap-4">

        <span className="text-4xl font-black text-pink-600">
          ₹{product.price}
        </span>

        <span className="text-xl text-gray-400 line-through">
          ₹{product.originalPrice}
        </span>

        <span className="rounded-full bg-green-100 px-3 py-1 font-semibold text-green-700">
          {discount}% OFF
        </span>

      </div>

      <p className="mt-5 flex items-center gap-2 text-green-600">
        <FiTruck />
        Free Delivery in 2–4 Days
      </p>

      <div className="mt-8 flex items-center gap-4">

        <button
          onClick={() =>
            quantity > 1 &&
            setQuantity(quantity - 1)
          }
          className="rounded-lg border px-4 py-2"
        >
          -
        </button>

        <span className="text-xl font-bold">
          {quantity}
        </span>

        <button
          onClick={() =>
            setQuantity(quantity + 1)
          }
          className="rounded-lg border px-4 py-2"
        >
          +
        </button>

      </div>

      <div className="mt-8 flex gap-4">

  <button
    onClick={handleAddToCart}
    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#5A322A] py-4 font-bold text-white"
  >
    <FiShoppingCart />
    Add to Cart
  </button>

  <button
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
    onClick={() => {
      addToWishlist(product);
      toast.success("Added to Wishlist");
    }}
    className="rounded-xl border px-5"
  >
    <FiHeart size={22} />
  </button>

</div>

    </div>
  );
}

export default ProductInfo;