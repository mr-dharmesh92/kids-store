import { getRelatedProducts } from "../../data/products";
import ProductCard from "../ui/ProductCard";

function RelatedProducts({ product }) {
  const related = getRelatedProducts(product, 4);

  if (related.length === 0) return null;

  return (
    <section className="mt-14">
      <h2 className="mb-6 text-2xl font-bold text-ink sm:text-3xl">
        Related Products
      </h2>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {related.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
    </section>
  );
}

export default RelatedProducts;
