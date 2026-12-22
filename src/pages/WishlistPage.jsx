import { Link } from "react-router-dom";
import { FiTrash2, FiShoppingBag, FiHeart } from "react-icons/fi";
import toast from "react-hot-toast";
import { useWishlist } from "../context/useWishlist";
import { useCart } from "../context/useCart";
import { formatINR } from "../utils/pricing";
import PageContainer from "../components/ui/PageContainer";
import PageHero from "../components/ui/PageHero";
import EmptyState from "../components/ui/EmptyState";

function WishlistPage() {
  const { wishlistItems, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  return (
    <PageContainer>
      <PageHero
        eyebrow="Saved Items"
        title="My Wishlist"
        description={
          wishlistItems.length > 0
            ? `${wishlistItems.length} saved piece${wishlistItems.length === 1 ? "" : "s"} ready to move to your bag.`
            : "Save your favorite KidsNest styles here while you browse."
        }
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "Wishlist" }]}
      />

      {wishlistItems.length === 0 ? (
        <EmptyState
          icon={<FiHeart size={24} />}
          title="Your wishlist is empty"
          description="Tap the heart icon on any product to keep track of outfits you love."
          actionLabel="Explore Products"
          actionTo="/shop"
        />
      ) : (
        <div className="grid grid-cols-1 gap-5 min-[420px]:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
          {wishlistItems.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#E9E5EF] bg-white transition hover:-translate-y-1 hover:border-[#A58BCB]/60 hover:shadow-[0_14px_34px_rgba(48,32,95,0.08)]"
            >
              <Link
                to={`/product/${item.id}`}
                className="overflow-hidden bg-[#EAE4F5]/35"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  className="aspect-square w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </Link>

              <div className="flex flex-1 flex-col p-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#60458E]">
                  {item.category} · {item.age}
                </p>
                <Link
                  to={`/product/${item.id}`}
                  className="mt-1.5 line-clamp-1 text-[15px] font-bold text-[#24202D] hover:text-[#30205F]"
                >
                  {item.title}
                </Link>

                <p className="mt-2 text-lg font-bold text-[#30205F]">
                  {formatINR(item.price)}
                </p>

                <div className="mt-auto flex gap-2 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      const res = addToCart(item);
                      if (!res?.ok) {
                        toast.error(res?.message || "Out of stock");
                        return;
                      }
                      toast.success("Added to bag");
                    }}
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#30205F] py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#60458E]"
                  >
                    <FiShoppingBag size={14} />
                    Move to Bag
                  </button>

                  <button
                    type="button"
                    onClick={() => removeFromWishlist(item.id)}
                    aria-label={`Remove ${item.title} from wishlist`}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-red-200 bg-red-50 text-red-600 transition hover:bg-red-100"
                  >
                    <FiTrash2 size={15} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </PageContainer>
  );
}

export default WishlistPage;
