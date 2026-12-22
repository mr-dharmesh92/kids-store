import { Link } from "react-router-dom";
import { FiTrash2, FiShoppingCart } from "react-icons/fi";
import toast from "react-hot-toast";
import { useWishlist } from "../context/useWishlist";
import { useCart } from "../context/useCart";
import { formatINR } from "../utils/pricing";

function WishlistPage() {
  const { wishlistItems, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  if (wishlistItems.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16">
        <div className="rounded-3xl border border-[#E8DDD2] bg-white p-10 text-center shadow-sm">
          <h1 className="text-3xl font-bold text-[#3A241D]">
            Wishlist is Empty
          </h1>

          <p className="mt-4 text-[#7B6B63]">
            Save your favorite products here.
          </p>

          <Link
            to="/shop"
            className="mt-6 inline-flex rounded-full bg-[#5A322A] px-8 py-3 font-semibold text-white transition hover:bg-[#4A2720]"
          >
            Explore Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="mb-8 text-3xl font-black text-[#3A241D] sm:text-4xl">
        My Wishlist
      </h1>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {wishlistItems.map((item) => (
          <div
            key={item.id}
            className="overflow-hidden rounded-3xl border border-[#E8DDD2] bg-white shadow-sm"
          >
            <Link to={`/product/${item.id}`}>
              <img
                src={item.image}
                alt={item.title}
                className="h-60 w-full object-cover"
              />
            </Link>

            <div className="p-5">
              <Link
                to={`/product/${item.id}`}
                className="block text-xl font-bold text-[#3A241D] hover:text-[#5A322A]"
              >
                {item.title}
              </Link>

              <p className="mt-2 text-[#7B6B63]">
                {item.category} · {item.age}
              </p>

              <p className="mt-3 text-2xl font-bold text-[#5A322A]">
                {formatINR(item.price)}
              </p>

              <div className="mt-5 flex gap-3">
                <button
                  type="button"
                  onClick={() => {
                    addToCart(item);
                    toast.success("Added to Cart");
                  }}
                  className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#5A322A] py-3 font-semibold text-white transition hover:bg-[#4A2720]"
                >
                  <FiShoppingCart />
                  Add to Cart
                </button>

                <button
                  type="button"
                  onClick={() => removeFromWishlist(item.id)}
                  aria-label={`Remove ${item.title} from wishlist`}
                  className="rounded-full bg-red-50 p-3 text-red-600 transition hover:bg-red-100"
                >
                  <FiTrash2 />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default WishlistPage;
