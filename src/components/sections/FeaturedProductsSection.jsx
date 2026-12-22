import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

import "swiper/css";
import "swiper/css/navigation";

import ProductCard from "../ui/ProductCard";
import { featuredProducts } from "../../data/products";
import SectionHeading from "../ui/SectionHeading";

function FeaturedProductsSection() {
  return (
    <section className="bg-cream py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Collection"
          title="Popular Everyday Picks"
          subtitle="Comfortable outfits sized for newborns through toddlers."
        />

        <div className="relative">
          <button
            type="button"
            aria-label="Previous featured products"
            className="featured-prev absolute -left-4 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-taupe bg-white text-brand shadow-md transition hover:bg-brand hover:text-white lg:flex"
          >
            <FiChevronLeft size={20} />
          </button>

          <button
            type="button"
            aria-label="Next featured products"
            className="featured-next absolute -right-4 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-taupe bg-white text-brand shadow-md transition hover:bg-brand hover:text-white lg:flex"
          >
            <FiChevronRight size={20} />
          </button>

          <Swiper
            modules={[Navigation, Autoplay]}
            loop={true}
            speed={650}
            spaceBetween={20}
            autoplay={{
              delay: 3200,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            navigation={{
              prevEl: ".featured-prev",
              nextEl: ".featured-next",
            }}
            breakpoints={{
              320: { slidesPerView: 1.15 },
              480: { slidesPerView: 1.5 },
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
              1280: { slidesPerView: 4 },
            }}
          >
            {featuredProducts.map((product) => (
              <SwiperSlide key={product.id} className="h-auto">
                <ProductCard product={product} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}

export default FeaturedProductsSection;
