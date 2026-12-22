import { useState } from "react";
import toast from "react-hot-toast";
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
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      toast.error("Please enter a valid email address.");
      return;
    }
    toast.success("Thanks! Newsletter signup will connect to the backend in Phase 4.");
    setEmail("");
  };

  return (
    <div>
      <HeroSection />
      <AgeCategorySection />
      <FeaturedProductsSection />
      <FlashSaleSection />
      <FeaturedBrandsSection />
      <StatsSection />
      <WhyChooseSection />
      <ReviewsSection />
      <BlogSection />
      <InstagramGallerySection />
      <AppDownloadSection />

      {/* Newsletter */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-taupe bg-white p-8 shadow-xs sm:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-brand-light">
                Newsletter
              </p>
              <h2 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">
                Hear about new KidsNest arrivals.
              </h2>
              <p className="mt-2 text-sm leading-6 text-muted">
                Occasional updates when new seasonal outfits launch. Easy
                opt-out anytime (backend email storage connects in Phase 4).
              </p>
            </div>

            <form
              onSubmit={handleSubscribe}
              noValidate
              className="flex flex-col gap-3 sm:flex-row"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full rounded-full border border-taupe bg-cream px-5 py-3 text-sm text-ink outline-none focus:border-brand sm:w-72"
              />
              <button
                type="submit"
                className="rounded-full bg-brand px-7 py-3 text-sm font-semibold text-white transition hover:bg-brand-hover"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
