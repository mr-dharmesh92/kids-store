import { useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { products } from "../data/products";
import ProductCard from "../components/ui/ProductCard";

const categoryConfig = {
  boys: {
    title: "Boys Collection",
    description: "Smart, sporty, and comfortable styles designed for boys.",
    filter: (product) => product.gender === "boys",
  },
  girls: {
    title: "Girls Collection",
    description: "Playful frocks, cozy jackets, and pretty picks for girls.",
    filter: (product) => product.gender === "girls",
  },
  baby: {
    title: "Baby Essentials (0–12 Months)",
    description: "Soft, gentle outfits, shoes, and caps for newborns and infants.",
    filter: (product) =>
      product.age === "0-6 months" || product.age === "6-12 months",
  },
  footwear: {
    title: "Footwear",
    description: "Soft-sole shoes and cozy booties for little feet.",
    filter: (product) => product.category === "Footwear",
  },
  accessories: {
    title: "Accessories",
    description: "Everyday caps and cozy add-ons to complete every outfit.",
    filter: (product) => product.category === "Accessories",
  },
  toys: {
    title: "Toys & Play",
    description: "Fun and learning toys — coming soon to KidsNest.",
    comingSoon: true,
    filter: (product) => product.category === "Toys",
  },
  "baby-care": {
    title: "Baby Care",
    description: "Everyday care essentials — coming soon to KidsNest.",
    comingSoon: true,
    filter: (product) => product.category === "Baby Care",
  },
  feeding: {
    title: "Feeding Essentials",
    description: "Safe feeding gear — coming soon to KidsNest.",
    comingSoon: true,
    filter: (product) => product.category === "Feeding",
  },
};

function CategoryPage() {
  const { slug } = useParams();
  const category = categoryConfig[slug];

  const filteredProducts = useMemo(() => {
    if (!category) return [];
    return products.filter(category.filter);
  }, [category]);

  if (!category) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-[#E8DDD2] bg-white p-10 text-center shadow-sm">
          <h1 className="text-3xl font-black text-[#3A241D]">
            Category not found
          </h1>
          <p className="mt-4 text-[#7B6B63]">
            Try a different collection or browse our shop.
          </p>
          <Link
            to="/shop"
            className="mt-6 inline-flex rounded-full bg-[#5A322A] px-8 py-3 font-semibold text-white transition hover:bg-[#4A2720]"
          >
            Visit Shop
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-10 rounded-[2rem] border border-[#E8DDD2] bg-white p-8 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#8B6B5A]">
          {category.comingSoon ? "Coming Soon" : "Category"}
        </p>
        <h1 className="mt-3 text-3xl font-black text-[#3A241D] sm:text-4xl">
          {category.title}
        </h1>
        <p className="mt-3 max-w-3xl text-[#7B6B63]">{category.description}</p>
      </div>

      {filteredProducts.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-[#E8DDD2] bg-white p-10 text-center shadow-sm">
          <h2 className="text-2xl font-bold text-[#3A241D]">
            {category.comingSoon ? "Launching Soon" : "No products found yet"}
          </h2>
          <p className="mt-3 text-[#7B6B63]">
            {category.comingSoon
              ? "We are curating safe, high-quality picks for this collection. Explore our available outfits in the meantime."
              : "Check back soon for new arrivals."}
          </p>
          <Link
            to="/shop"
            className="mt-6 inline-flex rounded-full bg-[#5A322A] px-8 py-3 font-semibold text-white transition hover:bg-[#4A2720]"
          >
            Browse Available Products
          </Link>
        </div>
      )}
    </div>
  );
}

export default CategoryPage;
