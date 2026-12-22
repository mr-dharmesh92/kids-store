import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  products,
  categories,
  ages,
  brands,
} from "../data/products";
import ProductCard from "../components/ui/ProductCard";

function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedAge, setSelectedAge] = useState("All");
  const [selectedBrand, setSelectedBrand] = useState("All");
  const [priceCap, setPriceCap] = useState(3000);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("default");
  const [currentPage, setCurrentPage] = useState(1);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const PRODUCTS_PER_PAGE = 6;

  const filteredProducts = useMemo(() => {
    let filtered = products.filter((product) => {
      const matchesCategory =
        selectedCategory === "All" ||
        product.category === selectedCategory;

      const matchesAge =
        selectedAge === "All" ||
        product.age === selectedAge;

      const matchesBrand =
        selectedBrand === "All" ||
        product.brand === selectedBrand;

      const matchesPrice = product.price <= priceCap;

      const matchesSearch =
        product.title
          .toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        product.brand
          .toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        product.category
          .toLowerCase()
          .includes(searchTerm.toLowerCase());

      return (
        matchesCategory &&
        matchesAge &&
        matchesBrand &&
        matchesPrice &&
        matchesSearch
      );
    });

    switch (sortBy) {
      case "low":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "high":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      default:
        break;
    }

    return filtered;
  }, [
    selectedCategory,
    selectedAge,
    selectedBrand,
    priceCap,
    searchTerm,
    sortBy,
  ]);

  useEffect(() => {
    if (filtersOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [filtersOpen]);

  const totalPages = Math.ceil(
    filteredProducts.length / PRODUCTS_PER_PAGE
  );

  const currentProducts = filteredProducts.slice(
    (currentPage - 1) * PRODUCTS_PER_PAGE,
    currentPage * PRODUCTS_PER_PAGE
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-4xl font-black text-slate-900">
            Shop Products
          </h1>
          <p className="text-slate-500">
            {filteredProducts.length} Products Found
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setFiltersOpen(true)}
            className="rounded-full border border-pink-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-pink-300 lg:hidden"
          >
            Filters
          </button>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="rounded-xl border border-pink-200 bg-white px-4 py-3"
          >
            <option value="default">Sort By</option>
            <option value="low">Price Low → High</option>
            <option value="high">Price High → Low</option>
            <option value="rating">Highest Rated</option>
          </select>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
        <aside className="hidden rounded-3xl border border-pink-100 bg-white p-5 shadow-sm lg:block">
          <input
            type="text"
            placeholder="🔍 Search Products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="mb-6 w-full rounded-xl border border-pink-200 px-4 py-3 outline-none"
          />

          <h2 className="mb-3 font-bold">Category</h2>
          <div className="mb-6 flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-3 py-2 text-sm transition ${
                  selectedCategory === category
                    ? "bg-pink-600 text-white"
                    : "bg-slate-100 hover:bg-pink-100"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <h2 className="mb-3 font-bold">Age</h2>
          <div className="mb-6 flex flex-wrap gap-2">
            {ages.map((age) => (
              <button
                key={age}
                onClick={() => setSelectedAge(age)}
                className={`rounded-full px-3 py-2 text-sm transition ${
                  selectedAge === age
                    ? "bg-fuchsia-600 text-white"
                    : "bg-slate-100 hover:bg-fuchsia-100"
                }`}
              >
                {age}
              </button>
            ))}
          </div>

          <h2 className="mb-3 font-bold">Brand</h2>
          <div className="mb-6 flex flex-wrap gap-2">
            {brands.map((brand) => (
              <button
                key={brand}
                onClick={() => setSelectedBrand(brand)}
                className={`rounded-full px-3 py-2 text-sm transition ${
                  selectedBrand === brand
                    ? "bg-blue-600 text-white"
                    : "bg-slate-100 hover:bg-blue-100"
                }`}
              >
                {brand}
              </button>
            ))}
          </div>

          <h2 className="mb-3 font-bold">Maximum Price</h2>
          <input
            type="range"
            min="100"
            max="3000"
            step="100"
            value={priceCap}
            onChange={(e) => setPriceCap(Number(e.target.value))}
            className="w-full accent-pink-600"
          />
          <p className="mt-2 font-semibold">
            Up to ₹{priceCap.toLocaleString("en-IN")}
          </p>
        </aside>

        <div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredProducts.length > 0 ? (
              currentProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))
            ) : (
              <div className="col-span-full rounded-3xl border border-pink-100 bg-white p-10 text-center shadow-sm">
                <h2 className="text-2xl font-bold">😔 No Products Found</h2>
                <p className="mt-3 text-slate-500">Try changing your filters.</p>
              </div>
            )}
          </div>

          {totalPages > 1 && (
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((prev) => prev - 1)}
                className="rounded-xl border border-pink-200 px-4 py-2 disabled:opacity-50"
              >
                Previous
              </button>
              {[...Array(totalPages)].map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentPage(index + 1)}
                  className={`rounded-xl px-4 py-2 ${
                    currentPage === index + 1
                      ? "bg-pink-600 text-white"
                      : "border border-pink-200"
                  }`}
                >
                  {index + 1}
                </button>
              ))}
              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((prev) => prev + 1)}
                className="rounded-xl border border-pink-200 px-4 py-2 disabled:opacity-50"
              >
                Next
              </button>
            </div>
          )}
        </div>
      </div>

      <AnimatePresence>
        {filtersOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-black/40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setFiltersOpen(false)}
            />
            <motion.aside
              initial={{ x: -320 }}
              animate={{ x: 0 }}
              exit={{ x: -320 }}
              transition={{ type: "spring", stiffness: 260, damping: 28 }}
              className="fixed left-0 top-0 z-50 h-full w-72 overflow-y-auto border-r border-slate-200 bg-white p-6 shadow-2xl"
            >
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.35em] text-pink-500">Filters</p>
                  <p className="text-sm text-slate-500">Refine your search</p>
                </div>
                <button
                  type="button"
                  onClick={() => setFiltersOpen(false)}
                  className="rounded-2xl bg-slate-100 p-2"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="mb-3 block text-sm font-semibold">Search</label>
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full rounded-xl border border-pink-200 px-4 py-3 outline-none"
                  />
                </div>

                <div>
                  <h2 className="mb-3 font-bold">Category</h2>
                  <div className="flex flex-wrap gap-2">
                    {categories.map((category) => (
                      <button
                        key={category}
                        onClick={() => setSelectedCategory(category)}
                        className={`rounded-full px-3 py-2 text-sm transition ${
                          selectedCategory === category
                            ? "bg-pink-600 text-white"
                            : "bg-slate-100 hover:bg-pink-100"
                        }`}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h2 className="mb-3 font-bold">Age</h2>
                  <div className="flex flex-wrap gap-2">
                    {ages.map((age) => (
                      <button
                        key={age}
                        onClick={() => setSelectedAge(age)}
                        className={`rounded-full px-3 py-2 text-sm transition ${
                          selectedAge === age
                            ? "bg-fuchsia-600 text-white"
                            : "bg-slate-100 hover:bg-fuchsia-100"
                        }`}
                      >
                        {age}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h2 className="mb-3 font-bold">Brand</h2>
                  <div className="flex flex-wrap gap-2">
                    {brands.map((brand) => (
                      <button
                        key={brand}
                        onClick={() => setSelectedBrand(brand)}
                        className={`rounded-full px-3 py-2 text-sm transition ${
                          selectedBrand === brand
                            ? "bg-blue-600 text-white"
                            : "bg-slate-100 hover:bg-blue-100"
                        }`}
                      >
                        {brand}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h2 className="mb-3 font-bold">Maximum Price</h2>
                  <input
                    type="range"
                    min="100"
                    max="3000"
                    step="100"
                    value={priceCap}
                    onChange={(e) => setPriceCap(Number(e.target.value))}
                    className="w-full accent-pink-600"
                  />
                  <p className="mt-2 font-semibold">
                    Up to ₹{priceCap.toLocaleString("en-IN")}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setFiltersOpen(false)}
                className="mt-6 w-full rounded-full bg-[#5A322A] px-6 py-3 text-white transition hover:bg-[#6B3E33]"
              >
                Apply Filters
              </button>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

export default ShopPage;
