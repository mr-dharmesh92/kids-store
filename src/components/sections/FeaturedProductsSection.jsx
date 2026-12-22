import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import ProductCard from "../ui/ProductCard";
import { featuredProducts } from "../../data/products";
import SectionHeading from "../ui/SectionHeading";

function FeaturedProductsSection() {
  return (
    <section className="bg-[#FCFAF8] py-24">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeading
          eyebrow="Trending Products"
          title="Best Sellers This Week"
          subtitle="Parents love these products."
        />

        <div className="relative mt-16">
          <button
            type="button"
            aria-label="Previous featured products"
            className="featured-prev absolute left-0 top-1/2 z-20 hidden h-14 w-14 -translate-x-7 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#5A322A] shadow-xl transition-all duration-300 hover:scale-110 hover:bg-[#5A322A] hover:text-white lg:flex"
          >
            ❮
          </button>

          <button
            type="button"
            aria-label="Next featured products"
            className="featured-next absolute right-0 top-1/2 z-20 hidden h-14 w-14 translate-x-7 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#5A322A] shadow-xl transition-all duration-300 hover:scale-110 hover:bg-[#5A322A] hover:text-white lg:flex"
          >
            ❯
          </button>

          <Swiper
            modules={[Navigation, Autoplay]}
            loop={true}
            speed={700}
            spaceBetween={30}
            autoplay={{
              delay: 2800,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            navigation={{
              prevEl: ".featured-prev",
              nextEl: ".featured-next",
            }}
            breakpoints={{
              320: {
                slidesPerView: 1.2,
              },
              480: {
                slidesPerView: 1.4,
              },
              640: {
                slidesPerView: 2,
              },
              768: {
                slidesPerView: 2.4,
              },
              1024: {
                slidesPerView: 3,
              },
              1280: {
                slidesPerView: 4,
              },
            }}
          >
            {featuredProducts.map((product) => (
              <SwiperSlide key={product.id}>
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
