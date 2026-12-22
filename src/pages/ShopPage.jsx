import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FiGrid, FiList, FiSliders, FiX } from "react-icons/fi";
import {
  products,
  allColors,
  allSizes,
  ages,
  genders,
  brands,
} from "../data/products";
import {
  categoryTree,
  PHOTO_POLICY_NOTICE,
  requiresProductOnlyPhoto,
} from "../data/categoryTree";
import { formatINR } from "../utils/pricing";
import ProductCard from "../components/ui/ProductCard";
import RecentlyViewed from "../components/product/RecentlyViewed";

const PRODUCTS_PER_PAGE = 6;

function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [view, setView] = useState("grid");

  const selectedCatSlug = searchParams.get("cat") || "";
  const selectedSubSlug = searchParams.get("sub") || "";
  const selectedLegacyCategory = searchParams.get("category") || "All";
  const selectedGender = searchParams.get("gender") || "All";
  const selectedAge = searchParams.get("age") || "All";
  const selectedBrand = searchParams.get("brand") || "All";
  const selectedColor = searchParams.get("color") || "All";
  const selectedSize = searchParams.get("size") || "All";
  const inStockOnly = searchParams.get("inStock") === "1";
  const maxPrice = Number(searchParams.get("maxPrice")) || 1500;
  const sortBy = searchParams.get("sort") || "default";
  const searchTerm = searchParams.get("q") || "";
  const urlPage = Math.max(parseInt(searchParams.get("page") || "1", 10) || 1, 1);

  const updateParams = (updates, resetPage = true) => {
    const next = new URLSearchParams(searchParams);
    for (const [key, val] of Object.entries(updates)) {
      if (
        val === "" ||
        val === null ||
        val === undefined ||
        val === "All" ||
        (key === "maxPrice" && Number(val) >= 1500) ||
        (key === "sort" && val === "default") ||
        (key === "inStock" && !val)
      ) {
        next.delete(key);
      } else {
        next.set(key, val === true ? "1" : String(val));
      }
    }
    if (resetPage) next.delete("page");
    setSearchParams(next, { replace: true });
  };

  const resetFilters = () => {
    setSearchParams({}, { replace: true });
  };

  const showPhotoRule = requiresProductOnlyPhoto(
    selectedCatSlug,
    selectedSubSlug
  );

  const filteredProducts = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();

    const matched = products.filter((product) => {
      if (selectedCatSlug && product.categorySlug !== selectedCatSlug) {
        return false;
      }
      if (selectedSubSlug && product.subcategorySlug !== selectedSubSlug) {
        return false;
      }
      if (
        selectedLegacyCategory !== "All" &&
        product.category.toLowerCase() !== selectedLegacyCategory.toLowerCase()
      ) {
        return false;
      }
      if (
        selectedGender !== "All" &&
        product.gender.toLowerCase() !== selectedGender.toLowerCase()
      ) {
        return false;
      }
      if (selectedAge !== "All" && product.age !== selectedAge) {
        return false;
      }
      if (
        selectedBrand !== "All" &&
        product.brand.toLowerCase() !== selectedBrand.toLowerCase()
      ) {
        return false;
      }
      if (
        selectedColor !== "All" &&
        !product.variants.some((v) => v.color === selectedColor)
      ) {
        return false;
      }
      if (
        selectedSize !== "All" &&
        !product.variants.some((v) => v.ageSize === selectedSize)
      ) {
        return false;
      }
      if (inStockOnly && product.totalStock <= 0) {
        return false;
      }
      if (product.price > maxPrice) {
        return false;
      }
      if (q) {
        const hay = `${product.title} ${product.brand} ${product.category} ${product.subcategory} ${product.age} ${product.gender}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    switch (sortBy) {
      case "low":
        return [...matched].sort((a, b) => a.price - b.price);
      case "high":
        return [...matched].sort((a, b) => b.price - a.price);
      case "name":
        return [...matched].sort((a, b) => a.title.localeCompare(b.title));
      case "discount":
        return [...matched].sort(
          (a, b) =>
            (b.originalPrice - b.price) / b.originalPrice -
            (a.originalPrice - a.price) / a.originalPrice
        );
      default:
        return matched;
    }
  }, [
    selectedCatSlug,
    selectedSubSlug,
    selectedLegacyCategory,
    selectedGender,
    selectedAge,
    selectedBrand,
    selectedColor,
    selectedSize,
    inStockOnly,
    maxPrice,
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
  const safePage = totalPages > 0 ? Math.min(urlPage, totalPages) : 1;
  const currentProducts = filteredProducts.slice(
    (safePage - 1) * PRODUCTS_PER_PAGE,
    safePage * PRODUCTS_PER_PAGE
  );

  const activeChips = [
    searchTerm && { label: `Search: ${searchTerm}`, clear: () => updateParams({ q: "" }) },
    selectedCatSlug && {
      label: `Category: ${categoryTree.find((c) => c.slug === selectedCatSlug)?.name || selectedCatSlug}`,
      clear: () => updateParams({ cat: "", sub: "" }),
    },
    selectedSubSlug && {
      label: `Type: ${selectedSubSlug}`,
      clear: () => updateParams({ sub: "" }),
    },
    selectedLegacyCategory !== "All" && {
      label: `Category: ${selectedLegacyCategory}`,
      clear: () => updateParams({ category: "" }),
    },
    selectedGender !== "All" && {
      label: `For: ${selectedGender}`,
      clear: () => updateParams({ gender: "" }),
    },
    selectedAge !== "All" && {
      label: `Age: ${selectedAge}`,
      clear: () => updateParams({ age: "" }),
    },
    selectedBrand !== "All" && {
      label: `Brand: ${selectedBrand}`,
      clear: () => updateParams({ brand: "" }),
    },
    selectedColor !== "All" && {
      label: `Color: ${selectedColor}`,
      clear: () => updateParams({ color: "" }),
    },
    selectedSize !== "All" && {
      label: `Size: ${selectedSize}`,
      clear: () => updateParams({ size: "" }),
    },
    inStockOnly && {
      label: "In stock only",
      clear: () => updateParams({ inStock: false }),
    },
    maxPrice < 1500 && {
      label: `Max ${formatINR(maxPrice)}`,
      clear: () => updateParams({ maxPrice: 1500 }),
    },
  ].filter(Boolean);

  const filterControls = (
    <div className="space-y-6">
      <div>
        <label htmlFor="shop-search" className="mb-2 block text-xs font-bold uppercase tracking-wider text-ink">
          Search
        </label>
        <input
          id="shop-search"
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => updateParams({ q: e.target.value })}
          className="w-full rounded-xl border border-taupe px-3.5 py-2.5 text-sm outline-none focus:border-brand"
        />
      </div>

      {/* Category Tree */}
      <div>
        <h2 className="mb-2.5 text-xs font-bold uppercase tracking-wider text-ink">
          Categories
        </h2>
        <div className="space-y-2">
          <button
            type="button"
            onClick={() => updateParams({ cat: "", sub: "", category: "" })}
            className={`w-full rounded-xl px-3 py-2 text-left text-xs font-semibold transition ${
              !selectedCatSlug && selectedLegacyCategory === "All"
                ? "bg-brand text-white"
                : "bg-sand text-ink hover:bg-taupe"
            }`}
          >
            All Categories
          </button>

          {categoryTree.map((cat) => {
            const isActiveCat = selectedCatSlug === cat.slug;
            return (
              <div key={cat.id} className="rounded-xl border border-taupe/70 bg-cream/60 p-2">
                <button
                  type="button"
                  onClick={() =>
                    updateParams({ cat: isActiveCat ? "" : cat.slug, sub: "", category: "" })
                  }
                  className={`flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-left text-xs font-bold transition ${
                    isActiveCat
                      ? "bg-brand text-white"
                      : "text-ink hover:bg-sand"
                  }`}
                >
                  <span>{cat.name}</span>
                  {cat.requiresProductOnlyPhoto && (
                    <span className="text-[10px] opacity-80">Product-only</span>
                  )}
                </button>

                {isActiveCat && (
                  <div className="mt-2 flex flex-wrap gap-1.5 px-1">
                    {cat.subcategories.map((sc) => (
                      <button
                        key={sc.slug}
                        type="button"
                        onClick={() =>
                          updateParams({
                            cat: cat.slug,
                            sub: selectedSubSlug === sc.slug ? "" : sc.slug,
                          })
                        }
                        className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition ${
                          selectedSubSlug === sc.slug
                            ? "bg-brand text-white"
                            : "bg-white text-ink hover:bg-sand"
                        }`}
                      >
                        {sc.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Gender */}
      <div>
        <h2 className="mb-2 text-xs font-bold uppercase tracking-wider text-ink">
          For
        </h2>
        <div className="flex flex-wrap gap-1.5">
          {genders.map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => updateParams({ gender: g })}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                selectedGender === g
                  ? "bg-brand text-white"
                  : "bg-sand text-ink hover:bg-taupe"
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      {/* Age */}
      <div>
        <h2 className="mb-2 text-xs font-bold uppercase tracking-wider text-ink">
          Age Group
        </h2>
        <div className="flex flex-wrap gap-1.5">
          {ages.map((a) => (
            <button
              key={a}
              type="button"
              onClick={() => updateParams({ age: a })}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                selectedAge === a
                  ? "bg-brand text-white"
                  : "bg-sand text-ink hover:bg-taupe"
              }`}
            >
              {a}
            </button>
          ))}
        </div>
      </div>

      {/* Size */}
      <div>
        <h2 className="mb-2 text-xs font-bold uppercase tracking-wider text-ink">
          Size
        </h2>
        <div className="flex flex-wrap gap-1.5">
          {["All", ...allSizes].map((size) => (
            <button
              key={size}
              type="button"
              onClick={() => updateParams({ size })}
              className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                selectedSize === size
                  ? "border-brand bg-brand text-white"
                  : "border-taupe bg-white text-ink hover:border-brand"
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Color */}
      <div>
        <label htmlFor="color-select" className="mb-2 block text-xs font-bold uppercase tracking-wider text-ink">
          Color
        </label>
        <select
          id="color-select"
          value={selectedColor}
          onChange={(e) => updateParams({ color: e.target.value })}
          className="w-full rounded-xl border border-taupe bg-white px-3 py-2.5 text-sm text-ink outline-none focus:border-brand"
        >
          <option value="All">All Colors</option>
          {allColors.map((color) => (
            <option key={color} value={color}>
              {color}
            </option>
          ))}
        </select>
      </div>

      {/* Brand */}
      <div>
        <h2 className="mb-2 text-xs font-bold uppercase tracking-wider text-ink">
          Brand
        </h2>
        <div className="flex flex-wrap gap-1.5">
          {brands.map((brand) => (
            <button
              key={brand}
              type="button"
              onClick={() => updateParams({ brand })}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                selectedBrand === brand
                  ? "bg-brand text-white"
                  : "bg-sand text-ink hover:bg-taupe"
              }`}
            >
              {brand}
            </button>
          ))}
        </div>
      </div>

      {/* Price */}
      <div>
        <label htmlFor="price-range" className="mb-2 block text-xs font-bold uppercase tracking-wider text-ink">
          Maximum Price
        </label>
        <input
          id="price-range"
          type="range"
          min="200"
          max="1500"
          step="50"
          value={maxPrice}
          onChange={(e) => updateParams({ maxPrice: Number(e.target.value) })}
          className="w-full accent-brand"
        />
        <p className="mt-1.5 text-sm font-semibold text-brand">
          Up to {formatINR(maxPrice)}
        </p>
      </div>

      {/* In Stock */}
      <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium text-ink">
        <input
          type="checkbox"
          checked={inStockOnly}
          onChange={(e) => updateParams({ inStock: e.target.checked })}
          className="h-4 w-4 accent-brand"
        />
        In stock only
      </label>

      <button
        type="button"
        onClick={resetFilters}
        className="w-full rounded-full border border-brand px-4 py-2.5 text-xs font-semibold text-brand transition hover:bg-sand"
      >
        Clear All Filters
      </button>
    </div>
  );

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-ink sm:text-4xl">
            Shop Products
          </h1>
          <p className="mt-1 text-sm text-muted">
            {filteredProducts.length} product
            {filteredProducts.length === 1 ? "" : "s"} found
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setFiltersOpen(true)}
            className="inline-flex items-center gap-2 rounded-full border border-taupe bg-white px-5 py-2.5 text-sm font-semibold text-ink transition hover:border-brand lg:hidden"
          >
            <FiSliders size={15} />
            Filters
            {activeChips.length > 0 && ` (${activeChips.length})`}
          </button>

          <select
            aria-label="Sort products"
            value={sortBy}
            onChange={(e) => updateParams({ sort: e.target.value })}
            className="rounded-full border border-taupe bg-white px-4 py-2.5 text-sm text-ink outline-none focus:border-brand"
          >
            <option value="default">Sort By</option>
            <option value="low">Price Low → High</option>
            <option value="high">Price High → Low</option>
            <option value="discount">Biggest Discount</option>
            <option value="name">Name A → Z</option>
          </select>

          <div
            role="group"
            aria-label="View layout"
            className="flex items-center rounded-full border border-taupe bg-white p-1"
          >
            <button
              type="button"
              onClick={() => setView("grid")}
              aria-label="Grid view"
              aria-pressed={view === "grid"}
              className={`flex h-8 w-8 items-center justify-center rounded-full transition ${
                view === "grid"
                  ? "bg-brand text-white"
                  : "text-muted hover:text-brand"
              }`}
            >
              <FiGrid size={15} />
            </button>
            <button
              type="button"
              onClick={() => setView("list")}
              aria-label="List view"
              aria-pressed={view === "list"}
              className={`flex h-8 w-8 items-center justify-center rounded-full transition ${
                view === "list"
                  ? "bg-brand text-white"
                  : "text-muted hover:text-brand"
              }`}
            >
              <FiList size={15} />
            </button>
          </div>
        </div>
      </div>

      {/* Active Filter Chips */}
      {activeChips.length > 0 && (
        <div className="mb-6 flex flex-wrap items-center gap-2">
          {activeChips.map((chip) => (
            <button
              key={chip.label}
              type="button"
              onClick={chip.clear}
              className="inline-flex items-center gap-1.5 rounded-full bg-sand px-3 py-1 text-xs font-semibold text-brand hover:bg-taupe"
            >
              {chip.label}
              <FiX size={13} aria-hidden="true" />
            </button>
          ))}
          <button
            type="button"
            onClick={resetFilters}
            className="text-xs font-semibold text-muted underline hover:text-brand"
          >
            Clear all
          </button>
        </div>
      )}

      {showPhotoRule && (
        <div className="mb-6 rounded-2xl border border-brand-light/40 bg-sand p-4 text-xs leading-5 text-ink">
          {PHOTO_POLICY_NOTICE}
        </div>
      )}

      <div className="grid gap-8 lg:grid-cols-[290px_1fr]">
        <aside className="hidden h-fit rounded-2xl border border-taupe bg-white p-5 shadow-xs lg:block">
          {filterControls}
        </aside>

        <div>
          <div
            className={
              view === "list"
                ? "space-y-4"
                : "grid gap-5 sm:grid-cols-2 xl:grid-cols-3"
            }
          >
            {filteredProducts.length > 0 ? (
              currentProducts.map((product) => (
                <ProductCard key={product.id} product={product} view={view} />
              ))
            ) : (
              <div className="col-span-full rounded-2xl border border-taupe bg-white p-10 text-center shadow-xs">
                <h2 className="text-2xl font-bold text-ink">
                  {selectedCatSlug === "innerwear" ||
                  selectedSubSlug === "swimwear"
                    ? "Coming Soon"
                    : "No Products Found"}
                </h2>
                <p className="mx-auto mt-3 max-w-md text-sm text-muted">
                  {selectedCatSlug === "innerwear" ||
                  selectedSubSlug === "swimwear"
                    ? "Real inventory for this collection hasn't been added yet. All photos will follow our product-only (flat-lay / mannequin) policy."
                    : "Try changing or clearing your filters to explore all available products."}
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-6 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-hover"
                >
                  View All Products
                </button>
              </div>
            )}
          </div>

          {totalPages > 1 && (
            <nav
              aria-label="Pagination"
              className="mt-10 flex flex-wrap items-center justify-center gap-2.5"
            >
              <button
                type="button"
                disabled={safePage === 1}
                onClick={() => updateParams({ page: safePage - 1 }, false)}
                className="rounded-xl border border-taupe bg-white px-4 py-2 text-sm font-medium text-ink disabled:opacity-45"
              >
                Previous
              </button>
              {[...Array(totalPages)].map((_, index) => (
                <button
                  key={index}
                  type="button"
                  aria-current={safePage === index + 1 ? "page" : undefined}
                  onClick={() => updateParams({ page: index + 1 }, false)}
                  className={`rounded-xl px-4 py-2 text-sm font-semibold ${
                    safePage === index + 1
                      ? "bg-brand text-white"
                      : "border border-taupe bg-white text-ink hover:bg-sand"
                  }`}
                >
                  {index + 1}
                </button>
              ))}
              <button
                type="button"
                disabled={safePage === totalPages}
                onClick={() => updateParams({ page: safePage + 1 }, false)}
                className="rounded-xl border border-taupe bg-white px-4 py-2 text-sm font-medium text-ink disabled:opacity-45"
              >
                Next
              </button>
            </nav>
          )}
        </div>
      </div>

      <RecentlyViewed title="Recently Viewed" />

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {filtersOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-[9500] bg-espresso/45 backdrop-blur-[2px] lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setFiltersOpen(false)}
              aria-hidden="true"
            />
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="Shop filters"
              initial={{ x: -320 }}
              animate={{ x: 0 }}
              exit={{ x: -320 }}
              transition={{ type: "spring", stiffness: 300, damping: 32 }}
              className="fixed left-0 top-0 z-[9600] h-full w-80 max-w-[88vw] overflow-y-auto border-r border-taupe bg-cream p-5 shadow-2xl lg:hidden"
            >
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand-light">
                    Filters
                  </p>
                  <p className="text-xs text-muted">
                    {filteredProducts.length} products match
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setFiltersOpen(false)}
                  aria-label="Close filters"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-sand text-brand"
                >
                  <FiX size={18} />
                </button>
              </div>

              {filterControls}

              <button
                type="button"
                onClick={() => setFiltersOpen(false)}
                className="mt-6 w-full rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-hover"
              >
                Show {filteredProducts.length} Products
              </button>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

export default ShopPage;
