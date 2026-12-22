import { useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { products } from "../data/products";
import ProductCard from "../components/ui/ProductCard";

const categoryConfig = {
  boys: {
    title: "Boys Collection",
    description: "Smart, sporty and comfortable styles for active boys.",
    filter: (product) => product.category === "Clothing",
  },
  girls: {
    title: "Girls Collection",
    description: "Pretty, playful designs made for little girls.",
    filter: (product) => product.category === "Clothing",
  },
  baby: {
    title: "Baby Essentials",
    description: "Soft, safe and soothing picks for newborns and infants.",
    filter: (product) =>
      product.age.includes("months") ||
      product.category === "Baby Care" ||
      product.category === "Feeding",
  },
  toys: {
    title: "Toys & Play",
    description: "Fun and learning toys for playful afternoons.",
    filter: (product) => product.category === "Toys",
  },
  "baby-care": {
    title: "Baby Care",
    description: "Everyday care essentials for healthy little ones.",
    filter: (product) => product.category === "Baby Care",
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
        <div className="rounded-[2rem] border border-pink-100 bg-white p-10 text-center shadow-sm">
          <h1 className="text-3xl font-black text-slate-900">Category not found</h1>
          <p className="mt-4 text-slate-500">Try a different collection or browse our shop.</p>
          <Link
            to="/shop"
            className="mt-6 inline-flex rounded-full bg-[#5A322A] px-8 py-3 text-white transition hover:bg-[#6B3E33]"
          >
            Visit Shop
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-10 rounded-[2rem] border border-pink-100 bg-white p-8 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-pink-500">Category</p>
        <h1 className="mt-4 text-4xl font-black text-slate-900">{category.title}</h1>
        <p className="mt-4 max-w-3xl text-slate-600">{category.description}</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="mt-10 rounded-3xl border border-pink-100 bg-white p-10 text-center shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900">No products found yet</h2>
          <p className="mt-3 text-slate-500">Check back soon for new arrivals.</p>
        </div>
      )}
    </div>
  );
}

export default CategoryPage;
