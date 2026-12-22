import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { heroSlides } from "../../data/heroSlides";
import { DELIVERY_LABEL } from "../../utils/pricing";

function HeroSection() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) =>
        prev === heroSlides.length - 1 ? 0 : prev + 1
      );
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrent((prev) =>
      prev === heroSlides.length - 1 ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    setCurrent((prev) =>
      prev === 0 ? heroSlides.length - 1 : prev - 1
    );
  };

  return (
    
  <section className="group relative overflow-hidden bg-gradient-to-br from-[#CCBEB1] via-[#D8CDC3] to-[#F5F0EB]">

    <div className="hero-glow"></div>

    <div className="mx-auto max-w-7xl px-6 py-20 lg:py-28">

        <AnimatePresence mode="wait">
          <motion.div
            key={heroSlides[current].id}
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -80 }}
            transition={{ duration: 0.5 }}
            className="grid items-center gap-10 lg:grid-cols-2"
          >
            <div>
              <span className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#5A322A] shadow-md">
                🎉 New Collection
              </span>
              <div className="mt-5 flex flex-wrap gap-3">
                <span className="rounded-full bg-[#5A322A] px-5 py-2 text-sm font-semibold text-white">
                  Flat 40% OFF
                </span>

                <span className="rounded-full border border-[#5A322A] bg-white px-5 py-2 text-sm font-semibold text-[#5A322A]">
                  Limited Time Offer
                </span>
              </div>

              <h1 className="mt-6 text-5xl font-black leading-[1.1] tracking-tight text-[#4B2C24] lg:text-7xl">
                {heroSlides[current].title}
              </h1>

              <p className="mt-6 max-w-lg text-lg leading-8 text-[#6B4A42]">
                {heroSlides[current].subtitle}
              </p>
              <div className="mt-8 flex flex-wrap gap-4">

                <Link
                  to="/shop"
                  className="rounded-full bg-[#5A322A] px-8 py-4 font-semibold text-white shadow-xl transition hover:bg-[#6B3E33]"
                >
                  {heroSlides[current].button}
                </Link>

                <Link
                  to="/about"
                  className="rounded-full border-2 border-[#5A322A] px-8 py-4 font-semibold text-[#5A322A] transition hover:bg-[#5A322A] hover:text-white"
                >
                  Learn More
                </Link>

              </div>
            </div>

            <div className="relative">
              <div className="overflow-hidden rounded-[32px] bg-white p-4 shadow-[0_35px_80px_rgba(90,50,42,0.22)]">
                <img
                  src={heroSlides[current].image}
                  alt={heroSlides[current].title}
                  className="h-[650px] w-full object-cover transition-all duration-700 group-hover:scale-110"
                />
              </div>

              <div className="absolute left-6 top-6 rounded-full bg-white px-5 py-3 text-sm font-bold text-[#5A322A] shadow-xl">
                🚚 {DELIVERY_LABEL}
              </div>
              <div className="absolute -left-5 bottom-20 rounded-3xl bg-white px-5 py-5 shadow-2xl">
                <p className="text-3xl font-black text-[#5A322A]">
                  40%
                </p>

                <p className="text-sm text-gray-500">
                  Discount
                </p>
              </div>
              <div className="absolute bottom-6 right-6 rounded-3xl bg-white/95 px-6 py-5 shadow-2xl backdrop-blur-lg">

  <p className="text-lg text-yellow-500">
    ⭐⭐⭐⭐⭐
  </p>

  <h3 className="mt-1 text-2xl font-bold text-[#5A322A]">
    10K+
  </h3>

  <p className="text-sm text-gray-500">
    Happy Parents
  </p>

</div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Buttons */}

        <button
          onClick={prevSlide}
          className="absolute left-6 top-1/2 z-20 hidden h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#5A322A] shadow-xl transition-all duration-300 hover:scale-110 hover:bg-[#5A322A] hover:text-white lg:flex"
        >
          ◀
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-6 top-1/2 z-20 hidden h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#5A322A] shadow-xl transition-all duration-300 hover:scale-110 hover:bg-[#5A322A] hover:text-white lg:flex"
        >
          ▶
        </button>

        {/* Dots */}

        <div className="mt-8 flex justify-center gap-3">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`transition-all duration-300 ${current === index
                  ? "h-3 w-8 rounded-full bg-[#5A322A]"
                  : "h-3 w-3 rounded-full bg-white"
                }`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

export default HeroSection;