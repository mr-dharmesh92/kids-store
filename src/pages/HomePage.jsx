import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { products } from "../data/products";
import HeroSection from "../components/sections/HeroSection";
import FilterBar from "../components/ui/FilterBar";
import ProductGrid from "../components/ui/ProductGrid";
import FeaturedBrandsSection from "../components/sections/FeaturedBrandsSection";
import StatsSection from "../components/sections/StatsSection";
import WhyChooseSection from "../components/sections/WhyChooseSection";
import ReviewsSection from "../components/sections/ReviewsSection";
import BlogSection from "../components/sections/BlogSection";
import InstagramGallerySection from "../components/sections/InstagramGallerySection";
import SectionHeading from "../components/ui/SectionHeading";

const curatedCategories = [
  {
    title: "Boys",
    subtitle: "Polo sets, jeans & joggers",
    to: "/category/boys",
    image: "/images/products/boys/navy-polo-shorts-set.webp",
  },
  {
    title: "Girls",
    subtitle: "Frocks & festive picks",
    to: "/category/girls",
    image: "/images/products/girls/white-satin-princess-frock.webp",
  },
  {
    title: "Baby (0–12M)",
    subtitle: "Bodysuits & gentle sets",
    to: "/category/baby",
    image: "/images/products/baby/peach-sage-baby-bodysuit.webp",
  },
  {
    title: "Winter Wear",
    subtitle: "Cardigans, hoodies & jackets",
    to: "/shop?category=Winter+Wear",
    image: "/images/products/winter/teal-hooded-puffer-jacket.webp",
  },
  {
    title: "Footwear",
    subtitle: "Soft-sole shoes & slippers",
    to: "/category/footwear",
    image: "/images/products/shoes/teal-floral-baby-sneakers.webp",
  },
  {
    title: "Accessories",
    subtitle: "Knit caps & baby socks",
    to: "/category/accessories",
    image: "/images/products/accessories/pink-pom-pom-knit-cap.webp",
  },
];

function HomePage() {
  const [category, setCategory] = useState("All");
  const [size, setSize] = useState("All");
  const [color, setColor] = useState("All");
  const [maxPrice, setMaxPrice] = useState(1500);
  const [sortBy, setSortBy] = useState("default");
  const [view, setView] = useState("grid");

  const visibleProducts = useMemo(() => {
    const filtered = products.filter((p) => {
      if (category !== "All" && p.category !== category) return false;
      if (size !== "All" && !p.variants.some((v) => v.ageSize === size)) {
        return false;
      }
      if (color !== "All" && !p.variants.some((v) => v.color === color)) {
        return false;
      }
      if (p.price > maxPrice) return false;
      return true;
    });

    switch (sortBy) {
      case "low":
        return [...filtered].sort((a, b) => a.price - b.price);
      case "high":
        return [...filtered].sort((a, b) => b.price - a.price);
      case "discount":
        return [...filtered].sort(
          (a, b) =>
            (b.originalPrice - b.price) / b.originalPrice -
            (a.originalPrice - a.price) / a.originalPrice
        );
      case "name":
        return [...filtered].sort((a, b) => a.title.localeCompare(b.title));
      default:
        return filtered;
    }
  }, [category, size, color, maxPrice, sortBy]);

  const resetFilters = () => {
    setCategory("All");
    setSize("All");
    setColor("All");
    setMaxPrice(1500);
    setSortBy("default");
  };

  return (
    <div className="bg-[#FAF9FC]">
      <HeroSection />

      {/* Category Cards Section */}
      <section
        id="collections"
        className="mx-auto max-w-[1400px] px-4 pt-12 sm:px-6 sm:pt-14 lg:px-8"
      >
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Curated Categories"
            title="Explore by Collection"
            subtitle="Thoughtfully organized wardrobes for every stage from newborn to 4 years."
          />
          <Link
            to="/shop"
            className="mb-6 shrink-0 text-sm font-semibold text-[#60458E] transition hover:text-[#30205F] hover:underline sm:mb-8"
          >
            Browse All Categories →
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
          {curatedCategories.map((cat) => (
            <Link
              key={cat.title}
              to={cat.to}
              className="group overflow-hidden rounded-2xl border border-[#E9E5EF] bg-white shadow-[0_4px_16px_rgba(48,32,95,0.04)] transition duration-300 hover:-translate-y-1 hover:border-[#A58BCB]/60 hover:shadow-[0_12px_28px_rgba(48,32,95,0.09)]"
            >
              <div className="overflow-hidden bg-[#EAE4F5]/40">
                <img
                  src={cat.image}
                  alt={cat.title}
                  loading="lazy"
                  decoding="async"
                  width={260}
                  height={220}
                  className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-3.5 text-center">
                <h3 className="text-sm font-bold text-[#24202D] group-hover:text-[#30205F]">
                  {cat.title}
                </h3>
                <p className="mt-0.5 text-[11px] text-[#85808F]">
                  {cat.subtitle}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products + Interactive FilterBar */}
      <section className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Featured Products"
            title="Shop KidsNest Essentials"
            subtitle="Filter by category, size, color, or price and switch between grid and list views."
          />

          <Link
            to="/shop"
            className="mb-6 shrink-0 text-sm font-semibold text-[#60458E] transition hover:text-[#30205F] hover:underline sm:mb-8"
          >
            Open Full Catalog ({products.length}) →
          </Link>
        </div>

        <div className="mb-6">
          <FilterBar
            totalCount={visibleProducts.length}
            category={category}
            onCategoryChange={setCategory}
            size={size}
            onSizeChange={setSize}
            color={color}
            onColorChange={setColor}
            maxPrice={maxPrice}
            onMaxPriceChange={setMaxPrice}
            sortBy={sortBy}
            onSortChange={setSortBy}
            view={view}
            onViewChange={setView}
          />
        </div>

        <ProductGrid
          products={visibleProducts.slice(0, 8)}
          view={view}
          onReset={resetFilters}
        />

        {visibleProducts.length > 8 && (
          <div className="mt-10 text-center">
            <Link
              to="/shop"
              className="inline-flex rounded-full border border-[#30205F] bg-white px-8 py-3 text-xs font-bold uppercase tracking-[0.16em] text-[#30205F] transition hover:bg-[#30205F] hover:text-white"
            >
              View All {visibleProducts.length} Pieces
            </Link>
          </div>
        )}
      </section>

      <FeaturedBrandsSection />
      <StatsSection />
      <div id="lookbook">
        <InstagramGallerySection />
      </div>
      <div id="guides">
        <BlogSection />
      </div>
      <WhyChooseSection />
      <ReviewsSection />
    </div>
  );
}

export default HomePage;
