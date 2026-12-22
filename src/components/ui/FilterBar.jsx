import { FiGrid, FiList, FiSliders } from "react-icons/fi";
import { allColors, allSizes } from "../../data/products";

function FilterBar({
  totalCount,
  category,
  onCategoryChange,
  size,
  onSizeChange,
  color,
  onColorChange,
  maxPrice,
  onMaxPriceChange,
  sortBy,
  onSortChange,
  view,
  onViewChange,
  onOpenDrawer,
  categories = ["All", "Clothing", "Winter Wear", "Footwear", "Accessories"],
}) {
  return (
    <div className="rounded-2xl border border-[#E9E5EF] bg-white p-3.5 shadow-[0_4px_20px_rgba(48,32,95,0.04)] sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Left filter controls */}
        <div className="flex flex-wrap items-center gap-2.5">
          {onOpenDrawer && (
            <button
              type="button"
              onClick={onOpenDrawer}
              className="inline-flex items-center gap-2 rounded-full border border-[#E9E5EF] bg-[#FAF9FC] px-4 py-2 text-xs font-semibold text-[#24202D] transition hover:border-[#60458E] hover:text-[#30205F]"
            >
              <FiSliders size={14} aria-hidden="true" />
              Filters
            </button>
          )}

          <select
            aria-label="Filter by category"
            value={category}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="rounded-full border border-[#E9E5EF] bg-white px-3.5 py-2 text-xs font-medium text-[#24202D] outline-none transition focus:border-[#60458E]"
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c === "All" ? "All Categories" : c}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by size"
            value={size}
            onChange={(e) => onSizeChange(e.target.value)}
            className="rounded-full border border-[#E9E5EF] bg-white px-3.5 py-2 text-xs font-medium text-[#24202D] outline-none transition focus:border-[#60458E]"
          >
            <option value="All">All Sizes</option>
            {allSizes.map((s) => (
              <option key={s} value={s}>
                Size: {s}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by color"
            value={color}
            onChange={(e) => onColorChange(e.target.value)}
            className="hidden rounded-full border border-[#E9E5EF] bg-white px-3.5 py-2 text-xs font-medium text-[#24202D] outline-none transition focus:border-[#60458E] sm:block"
          >
            <option value="All">All Colors</option>
            {allColors.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by max price"
            value={maxPrice}
            onChange={(e) => onMaxPriceChange(Number(e.target.value))}
            className="hidden rounded-full border border-[#E9E5EF] bg-white px-3.5 py-2 text-xs font-medium text-[#24202D] outline-none transition focus:border-[#60458E] md:block"
          >
            <option value={1500}>Any Price</option>
            <option value={500}>Under ₹500</option>
            <option value={750}>Under ₹750</option>
            <option value={1000}>Under ₹1,000</option>
          </select>
        </div>

        {/* Right: count, sort, grid/list toggle */}
        <div className="flex items-center gap-2.5">
          {typeof totalCount === "number" && (
            <span className="hidden text-xs font-medium text-[#85808F] xl:inline">
              {totalCount} items
            </span>
          )}

          <select
            aria-label="Sort products"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className="rounded-full border border-[#E9E5EF] bg-white px-3.5 py-2 text-xs font-medium text-[#24202D] outline-none transition focus:border-[#60458E]"
          >
            <option value="default">Featured</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
            <option value="discount">Biggest Savings</option>
            <option value="name">Name: A to Z</option>
          </select>

          <div
            role="group"
            aria-label="View layout"
            className="flex items-center rounded-full border border-[#E9E5EF] bg-[#FAF9FC] p-0.5"
          >
            <button
              type="button"
              onClick={() => onViewChange("grid")}
              aria-label="Grid view"
              aria-pressed={view === "grid"}
              className={`flex h-7 w-7 items-center justify-center rounded-full transition ${
                view === "grid"
                  ? "bg-[#30205F] text-white"
                  : "text-[#85808F] hover:text-[#30205F]"
              }`}
            >
              <FiGrid size={14} />
            </button>
            <button
              type="button"
              onClick={() => onViewChange("list")}
              aria-label="List view"
              aria-pressed={view === "list"}
              className={`flex h-7 w-7 items-center justify-center rounded-full transition ${
                view === "list"
                  ? "bg-[#30205F] text-white"
                  : "text-[#85808F] hover:text-[#30205F]"
              }`}
            >
              <FiList size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FilterBar;
