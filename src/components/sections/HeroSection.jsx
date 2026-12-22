import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { FiChevronLeft, FiChevronRight, FiTruck } from "react-icons/fi";
import { heroSlides } from "../../data/heroSlides";
import { DELIVERY_LABEL } from "../../utils/pricing";

function HeroSection() {
  const [current, setCurrent] = useState(0);
  const slide = heroSlides[current];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev === heroSlides.length - 1 ? 0 : prev + 1));
    }, 5500);
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrent((prev) => (prev === heroSlides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? heroSlides.length - 1 : prev - 1));
  };

  return (
    <section
      aria-label="Featured collections"
      className="relative overflow-hidden bg-gradient-to-br from-taupe-deep/75 via-sand to-cream"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12"
          >
            <div className="order-2 lg:order-1">
              <span className="inline-flex rounded-full border border-taupe bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-brand shadow-xs">
                {slide.eyebrow}
              </span>

              <h1 className="mt-5 text-4xl font-bold leading-[1.1] tracking-tight text-ink sm:text-5xl lg:text-6xl">
                {slide.title}
              </h1>

              <p className="mt-5 max-w-lg text-base leading-7 text-muted sm:text-lg">
                {slide.subtitle}
              </p>

              <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-xs font-semibold text-brand sm:text-sm">
                <FiTruck aria-hidden="true" />
                {DELIVERY_LABEL}
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to={slide.to}
                  className="rounded-full bg-brand px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-hover sm:text-base"
                >
                  {slide.button}
                </Link>

                <Link
                  to="/about"
                  className="rounded-full border border-brand bg-white/80 px-7 py-3.5 text-sm font-semibold text-brand transition hover:bg-brand hover:text-white sm:text-base"
                >
                  Our Story
                </Link>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <div className="overflow-hidden rounded-[2rem] border border-taupe bg-white p-2.5 shadow-lg sm:p-3">
                <img
                  src={slide.image}
                  alt={slide.title}
                  loading={current === 0 ? "eager" : "lazy"}
                  fetchPriority={current === 0 ? "high" : "auto"}
                  decoding="async"
                  width={720}
                  height={560}
                  className="aspect-[4/3] w-full rounded-[1.5rem] object-cover sm:aspect-[5/4] lg:max-h-[500px]"
                />
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Controls */}
        <div className="mt-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2" role="tablist" aria-label="Slide controls">
            {heroSlides.map((item, index) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={current === index}
                aria-label={`Go to slide ${index + 1}: ${item.title}`}
                onClick={() => setCurrent(index)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  current === index ? "w-8 bg-brand" : "w-2.5 bg-brand/30 hover:bg-brand/60"
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous slide"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-taupe bg-white text-brand shadow-xs transition hover:bg-brand hover:text-white"
            >
              <FiChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next slide"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-taupe bg-white text-brand shadow-xs transition hover:bg-brand hover:text-white"
            >
              <FiChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
