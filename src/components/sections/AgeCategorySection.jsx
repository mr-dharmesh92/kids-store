import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import { categoryHighlights } from "../../data/products";
import CategoryCard from "../ui/CategoryCard";
import SectionHeading from "../ui/SectionHeading";

function AgeCategorySection() {
  return (
    <section className="bg-sand py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Curated Picks"
            title="Shop by Category"
            subtitle="Everyday clothing, soft-sole footwear, cozy knits, and baby caps."
          />

          <Link
            to="/shop"
            className="hidden shrink-0 rounded-full border border-brand px-6 py-2.5 text-sm font-semibold text-brand transition hover:bg-brand hover:text-white md:inline-flex"
          >
            View All →
          </Link>
        </div>

        <Swiper
          modules={[Autoplay, Navigation]}
          navigation
          autoplay={{
            delay: 3500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          speed={650}
          spaceBetween={20}
          breakpoints={{
            320: { slidesPerView: 1.15 },
            480: { slidesPerView: 1.5 },
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
            1280: { slidesPerView: 4 },
          }}
        >
          {categoryHighlights.map((product) => (
            <SwiperSlide key={product.id} className="h-auto">
              <CategoryCard product={product} />
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="mt-6 text-center md:hidden">
          <Link
            to="/shop"
            className="inline-flex rounded-full border border-brand px-6 py-2.5 text-sm font-semibold text-brand transition hover:bg-brand hover:text-white"
          >
            View All →
          </Link>
        </div>
      </div>
    </section>
  );
}

export default AgeCategorySection;
