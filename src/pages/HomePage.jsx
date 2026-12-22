import HeroSection from "../components/sections/HeroSection";
import AgeCategorySection from "../components/sections/AgeCategorySection";
import FeaturedProductsSection from "../components/sections/FeaturedProductsSection";
import FlashSaleSection from "../components/sections/FlashSaleSection";
import FeaturedBrandsSection from "../components/sections/FeaturedBrandsSection";
import StatsSection from "../components/sections/StatsSection";
import ReviewsSection from "../components/sections/ReviewsSection";
import BlogSection from "../components/sections/BlogSection";
import WhyChooseSection from "../components/sections/WhyChooseSection";
import InstagramGallerySection from "../components/sections/InstagramGallerySection";
import AppDownloadSection from "../components/sections/AppDownloadSection";

function HomePage() {
  return (
    <div>
      <HeroSection />

      <AgeCategorySection />

      <FeaturedProductsSection />

      <FlashSaleSection />

      <FeaturedBrandsSection />

      {/* NEW */}
      <StatsSection />
      <WhyChooseSection />

      <ReviewsSection />

      <BlogSection />
      <InstagramGallerySection />
      <AppDownloadSection />
      
      {/* Newsletter */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-pink-100 bg-white p-8 shadow-sm">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-pink-500">
                Newsletter
              </p>

              <h2 className="mt-2 text-2xl font-black text-slate-900">
                Get the newest arrivals and parenting tips.
              </h2>

              <p className="mt-2 text-slate-500">
                Subscribe and get exclusive offers, discounts and parenting
                tips directly in your inbox.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                type="email"
                placeholder="Enter your email"
                className="rounded-full border border-slate-200 px-5 py-3 outline-none focus:border-pink-500"
              />

              <button className="rounded-full bg-gradient-to-r from-pink-500 to-fuchsia-500 px-6 py-3 font-semibold text-white transition hover:scale-105">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;