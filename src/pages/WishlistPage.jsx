import { FiTrash2, FiShoppingCart } from "react-icons/fi";
import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";
import toast from "react-hot-toast";

function WishlistPage() {
  const { wishlistItems, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  if (wishlistItems.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16">
        <div className="rounded-3xl border border-pink-100 bg-white p-10 text-center shadow-sm">
          <h1 className="text-3xl font-bold text-slate-900">
            ❤️ Wishlist is Empty
          </h1>

          <p className="mt-4 text-slate-500">
            Save your favorite products here.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="mb-8 text-4xl font-black text-slate-900">
        My Wishlist ❤️
      </h1>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {wishlistItems.map((item) => (
          <div
            key={item.id}
            className="overflow-hidden rounded-3xl border border-pink-100 bg-white shadow-sm"
          >
            <img
              src={item.image}
              alt={item.title}
              className="h-60 w-full object-cover"
            />

            <div className="p-5">
              <h2 className="text-xl font-bold">{item.title}</h2>

              <p className="mt-2 text-slate-500">{item.category}</p>

              <p className="mt-3 text-2xl font-bold text-pink-600">
                ${item.price}
              </p>

              <div className="mt-5 flex gap-3">
                <button
                  onClick={() => {
                    addToCart(item);
                    toast.success("Added to Cart 🛒");
                  }}
                  className="flex flex-1 items-center justify-center gap-2 rounded-full bg-pink-600 py-3 font-semibold text-white"
                >
                  <FiShoppingCart />
                  Add to Cart
                </button>

                <button
                  onClick={() => removeFromWishlist(item.id)}
                  className="rounded-full bg-red-100 p-3 text-red-600"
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