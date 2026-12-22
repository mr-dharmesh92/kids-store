import { useMemo } from "react";
import { getProductById } from "../../data/products";
import { getRecentlyViewedIds } from "../../utils/recentlyViewed";
import ProductCard from "../ui/ProductCard";

function RecentlyViewed({ excludeId = null, title = "Recently Viewed" }) {
  const recentProducts = useMemo(() => {
    return getRecentlyViewedIds()
      .filter((id) => id !== excludeId)
      .map((id) => getProductById(id))
      .filter(Boolean)
      .slice(0, 4);
  }, [excludeId]);

  if (recentProducts.length === 0) return null;

  return (
    <section className="mt-14">
      <h2 className="mb-6 text-2xl font-bold text-ink sm:text-3xl">
        {title}
      </h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {recentProducts.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
    </section>
  );
}

export default RecentlyViewed;
