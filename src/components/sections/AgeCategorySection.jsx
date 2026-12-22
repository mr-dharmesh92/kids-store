import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import { categoryHighlights } from "../../data/products";
import CategoryCard from "../ui/CategoryCard";

function AgeCategorySection() {
  return (
    <section className="bg-[#CCBEB1] py-16">
      <div className="mx-auto max-w-7xl px-4">

        {/* Heading */}
        <div className="mb-10 flex items-center justify-between">

          <div>
            <h2 className="text-4xl font-bold text-[#2E1B16]">
              Shop by Category
            </h2>

            <p className="mt-2 text-gray-600">
              Discover everything your little one needs.
            </p>
          </div>

          <Link
            to="/shop"
            className="hidden rounded-full border border-[#5A322A] px-6 py-3 font-semibold text-[#5A322A] transition hover:bg-[#5A322A] hover:text-white md:block"
          >
            View All →
          </Link>

        </div>

        {/* Slider */}

        <Swiper
          modules={[Autoplay, Navigation]}
          navigation
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          speed={700}
          spaceBetween={30}
          breakpoints={{
            320: {
              slidesPerView: 1.2,
            },
            640: {
              slidesPerView: 2,
            },
            768: {
              slidesPerView: 2,
            },
            1024: {
              slidesPerView: 3,
            },
            1280: {
              slidesPerView: 4,
            },
          }}
        >
          {categoryHighlights.map((product) => (
            <SwiperSlide key={product.id}>
              <CategoryCard product={product} />
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="mt-10 text-center md:hidden">

          <Link
            to="/shop"
            className="inline-block rounded-full border border-[#5A322A] px-6 py-3 font-semibold text-[#5A322A] transition hover:bg-[#5A322A] hover:text-white"
          >
            View All →
          </Link>

        </div>

      </div>
    </section>
  );
}

export default AgeCategorySection;