import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  products,
  categories,
  comingSoonCategories,
  genders,
  ages,
  brands,
} from "../data/products";
import { formatINR } from "../utils/pricing";
import ProductCard from "../components/ui/ProductCard";

function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCategory = searchParams.get("category") || "All";
  const selectedGender = searchParams.get("gender") || "All";
  const selectedAge = searchParams.get("age") || "All";
  const selectedBrand = searchParams.get("brand") || "All";
  const searchTerm = searchParams.get("q") || "";
  const [priceCap, setPriceCap] = useState(1500);
  const [sortBy, setSortBy] = useState("default");
  const [currentPage, setCurrentPage] = useState(1);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const PRODUCTS_PER_PAGE = 6;

  const isComingSoonCategory = comingSoonCategories.includes(selectedCategory);

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === "All") {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next, { replace: true });
    setCurrentPage(1);
  };

  const setSelectedCategory = (value) => updateParam("category", value);
  const setSelectedGender = (value) => updateParam("gender", value);
  const setSelectedAge = (value) => updateParam("age", value);
  const setSelectedBrand = (value) => updateParam("brand", value);
  const setSearchTerm = (value) => updateParam("q", value);

  const handleFilterChange = (setter) => (value) => {
    setter(value);
    setCurrentPage(1);
  };

  const resetFilters = () => {
    setSearchParams({}, { replace: true });
    setPriceCap(1500);
    setSortBy("default");
    setCurrentPage(1);
  };

  const filteredProducts = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    const filtered = products.filter((product) => {
      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;

      const matchesGender =
        selectedGender === "All" ||
        product.gender.toLowerCase() === selectedGender.toLowerCase();

      const matchesAge =
        selectedAge === "All" || product.age === selectedAge;

      const matchesBrand =
        selectedBrand === "All" || product.brand === selectedBrand;

      const matchesPrice = product.price <= priceCap;

      const matchesSearch =
        !query ||
        product.title.toLowerCase().includes(query) ||
        product.brand.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.age.toLowerCase().includes(query);

      return (
        matchesCategory &&
        matchesGender &&
        matchesAge &&
        matchesBrand &&
        matchesPrice &&
        matchesSearch
      );
    });

    switch (sortBy) {
      case "low":
        return [...filtered].sort((a, b) => a.price - b.price);
      case "high":
        return [...filtered].sort((a, b) => b.price - a.price);
      case "name":
        return [...filtered].sort((a, b) => a.title.localeCompare(b.title));
      default:
        return filtered;
    }
  }, [
    selectedCategory,
    selectedGender,
    selectedAge,
    selectedBrand,
    priceCap,
    searchTerm,
    sortBy,
  ]);

  useEffect(() => {
    document.body.style.overflow = filtersOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [filtersOpen]);

  const totalPages = Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE);
  const safePage = totalPages > 0 ? Math.min(currentPage, totalPages) : 1;

  const currentProducts = filteredProducts.slice(
    (safePage - 1) * PRODUCTS_PER_PAGE,
    safePage * PRODUCTS_PER_PAGE
  );

  const filterControls = (
    <div className="space-y-6">
      <div>
        <label htmlFor="shop-search" className="mb-2 block text-sm font-semibold text-[#3A241D]">
          Search
        </label>
        <input
          id="shop-search"
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => handleFilterChange(setSearchTerm)(e.target.value)}
          className="w-full rounded-xl border border-[#E8DDD2] px-4 py-3 outline-none focus:border-[#5A322A]"
        />
      </div>

      <div>
        <h2 className="mb-3 font-bold text-[#3A241D]">Category</h2>
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => {
            const isSoon = comingSoonCategories.includes(category);
            return (
              <button
                key={category}
                type="button"
                onClick={() => handleFilterChange(setSelectedCategory)(category)}
                className={`rounded-full px-3 py-2 text-sm transition ${
                  selectedCategory === category
                    ? "bg-[#5A322A] text-white"
                    : "bg-[#F5EEE8] text-[#3A241D] hover:bg-[#E8DDD2]"
                }`}
              >
                {category}
                {isSoon ? " (Soon)" : ""}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <h2 className="mb-3 font-bold text-[#3A241D]">For</h2>
        <div className="flex flex-wrap gap-2">
          {genders.map((gender) => (
            <button
              key={gender}
              type="button"
              onClick={() => handleFilterChange(setSelectedGender)(gender)}
              className={`rounded-full px-3 py-2 text-sm transition ${
                selectedGender === gender
                  ? "bg-[#5A322A] text-white"
                  : "bg-[#F5EEE8] text-[#3A241D] hover:bg-[#E8DDD2]"
              }`}
            >
              {gender}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h2 className="mb-3 font-bold text-[#3A241D]">Age</h2>
        <div className="flex flex-wrap gap-2">
          {ages.map((age) => (
            <button
              key={age}
              type="button"
              onClick={() => handleFilterChange(setSelectedAge)(age)}
              className={`rounded-full px-3 py-2 text-sm transition ${
                selectedAge === age
                  ? "bg-[#5A322A] text-white"
                  : "bg-[#F5EEE8] text-[#3A241D] hover:bg-[#E8DDD2]"
              }`}
            >
              {age}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h2 className="mb-3 font-bold text-[#3A241D]">Brand</h2>
        <div className="flex flex-wrap gap-2">
          {brands.map((brand) => (
            <button
              key={brand}
              type="button"
              onClick={() => handleFilterChange(setSelectedBrand)(brand)}
              className={`rounded-full px-3 py-2 text-sm transition ${
                selectedBrand === brand
                  ? "bg-[#5A322A] text-white"
                  : "bg-[#F5EEE8] text-[#3A241D] hover:bg-[#E8DDD2]"
              }`}
            >
              {brand}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label htmlFor="price-range" className="mb-3 block font-bold text-[#3A241D]">
          Maximum Price
        </label>
        <input
          id="price-range"
          type="range"
          min="200"
          max="1500"
          step="50"
          value={priceCap}
          onChange={(e) => handleFilterChange(setPriceCap)(Number(e.target.value))}
          className="w-full accent-[#5A322A]"
        />
        <p className="mt-2 font-semibold text-[#5A322A]">
          Up to {formatINR(priceCap)}
        </p>
      </div>

      <button
        type="button"
        onClick={resetFilters}
        className="w-full rounded-full border border-[#5A322A] px-4 py-2.5 text-sm font-semibold text-[#5A322A] transition hover:bg-[#F5EEE8]"
      >
        Reset Filters
      </button>
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-3xl font-black text-[#3A241D] sm:text-4xl">
            Shop Products
          </h1>
          <p className="text-[#7B6B63]">
            {isComingSoonCategory
              ? `${selectedCategory} — Coming Soon`
              : `${filteredProducts.length} Products Found`}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setFiltersOpen(true)}
            className="rounded-full border border-[#E8DDD2] bg-white px-5 py-3 text-sm font-semibold text-[#3A241D] transition hover:border-[#5A322A] lg:hidden"
          >
            Filters
          </button>

          <select
            aria-label="Sort products"
            value={sortBy}
            onChange={(e) => handleFilterChange(setSortBy)(e.target.value)}
            className="rounded-xl border border-[#E8DDD2] bg-white px-4 py-3 text-[#3A241D] outline-none focus:border-[#5A322A]"
          >
            <option value="default">Sort By</option>
            <option value="low">Price Low → High</option>
            <option value="high">Price High → Low</option>
            <option value="name">Name A → Z</option>
          </select>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
        <aside className="hidden h-fit rounded-3xl border border-[#E8DDD2] bg-white p-5 shadow-sm lg:block">
          {filterControls}
        </aside>

        <div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredProducts.length > 0 ? (
              currentProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))
            ) : (
              <div className="col-span-full rounded-3xl border border-[#E8DDD2] bg-white p-10 text-center shadow-sm">
                <h2 className="text-2xl font-bold text-[#3A241D]">
                  {isComingSoonCategory
                    ? `${selectedCategory} — Coming Soon`
                    : "No Products Found"}
                </h2>
                <p className="mt-3 text-[#7B6B63]">
                  {isComingSoonCategory
                    ? `Our ${selectedCategory} collection is being curated. Browse our clothing, winter wear, footwear, and accessories in the meantime.`
                    : "Try changing or resetting your filters."}
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-6 rounded-full bg-[#5A322A] px-6 py-3 font-semibold text-white transition hover:bg-[#4A2720]"
                >
                  View All Products
                </button>
              </div>
            )}
          </div>

          {totalPages > 1 && (
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                disabled={safePage === 1}
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                className="rounded-xl border border-[#E8DDD2] bg-white px-4 py-2 text-[#3A241D] disabled:opacity-50"
              >
                Previous
              </button>
              {[...Array(totalPages)].map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setCurrentPage(index + 1)}
                  className={`rounded-xl px-4 py-2 ${
                    safePage === index + 1
                      ? "bg-[#5A322A] text-white"
                      : "border border-[#E8DDD2] bg-white text-[#3A241D]"
                  }`}
                >
                  {index + 1}
                </button>
              ))}
              <button
                type="button"
                disabled={safePage === totalPages}
                onClick={() =>
                  setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                }
                className="rounded-xl border border-[#E8DDD2] bg-white px-4 py-2 text-[#3A241D] disabled:opacity-50"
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
              className="fixed inset-0 z-[9500] bg-black/40 lg:hidden"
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
              className="fixed left-0 top-0 z-[9600] h-full w-72 overflow-y-auto border-r border-[#E8DDD2] bg-white p-6 shadow-2xl lg:hidden"
            >
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#8B6B5A]">
                    Filters
                  </p>
                  <p className="text-sm text-[#7B6B63]">Refine your search</p>
                </div>
                <button
                  type="button"
                  onClick={() => setFiltersOpen(false)}
                  aria-label="Close filters"
                  className="rounded-2xl bg-[#F5EEE8] p-2 text-[#5A322A]"
                >
                  ✕
                </button>
              </div>

              {filterControls}

              <button
                type="button"
                onClick={() => setFiltersOpen(false)}
                className="mt-6 w-full rounded-full bg-[#5A322A] px-6 py-3 font-semibold text-white transition hover:bg-[#4A2720]"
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
