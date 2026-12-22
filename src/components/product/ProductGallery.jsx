import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiChevronLeft, FiChevronRight, FiMaximize2, FiX } from "react-icons/fi";

function normalizeImages(product) {
  if (Array.isArray(product.images) && product.images.length > 0) {
    return product.images.map((item, idx) =>
      typeof item === "string"
        ? { url: item, alt: `${product.title} view ${idx + 1}` }
        : { url: item.url, alt: item.alt || `${product.title} view ${idx + 1}` }
    );
  }
  return [{ url: product.image, alt: product.title }];
}

function ProductGallery({ product }) {
  const images = normalizeImages(product);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });
  const [isZooming, setIsZooming] = useState(false);

  const selected = images[selectedIndex] || images[0];

  useEffect(() => {
    if (!lightboxOpen) return;
    const handleKey = (e) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowRight" && images.length > 1) {
        setSelectedIndex((prev) => (prev + 1) % images.length);
      }
      if (e.key === "ArrowLeft" && images.length > 1) {
        setSelectedIndex((prev) => (prev - 1 + images.length) % images.length);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightboxOpen, images.length]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin({ x, y });
  };

  return (
    <div className="flex flex-col-reverse gap-4 sm:flex-row">
      {images.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-1 sm:flex-col sm:pb-0">
          {images.map((img, index) => (
            <button
              key={`${product.id}-${index}`}
              type="button"
              onClick={() => setSelectedIndex(index)}
              aria-label={`View image ${index + 1} of ${product.title}`}
              aria-pressed={selectedIndex === index}
              className={`shrink-0 overflow-hidden rounded-2xl border-2 transition ${
                selectedIndex === index
                  ? "border-brand"
                  : "border-taupe hover:border-brand-light"
              }`}
            >
              <img
                src={img.url}
                alt={img.alt}
                loading="lazy"
                decoding="async"
                className="h-20 w-20 object-cover"
              />
            </button>
          ))}
        </div>
      )}

      <div
        className="group relative flex-1 cursor-zoom-in overflow-hidden rounded-2xl border border-taupe bg-white shadow-sm"
        onMouseEnter={() => setIsZooming(true)}
        onMouseLeave={() => setIsZooming(false)}
        onMouseMove={handleMouseMove}
        onClick={() => setLightboxOpen(true)}
      >
        <img
          src={selected.url}
          alt={selected.alt}
          decoding="async"
          style={{
            transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
            transform: isZooming ? "scale(1.85)" : "scale(1)",
          }}
          className="aspect-square w-full object-cover transition-transform duration-200 ease-out sm:max-h-[520px]"
        />

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setLightboxOpen(true);
          }}
          aria-label="Open full-screen image zoom"
          className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-brand shadow-md transition hover:bg-brand hover:text-white"
        >
          <FiMaximize2 size={17} />
        </button>

        {product.requiresProductOnlyPhoto && (
          <span className="absolute left-3 top-3 rounded-full bg-espresso/85 px-3 py-1 text-[11px] font-semibold text-white">
            Product-only image
          </span>
        )}
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${product.title} image preview`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[9800] flex items-center justify-center bg-espresso/90 p-4 backdrop-blur-xs"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close image zoom"
              className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
            >
              <FiX size={22} />
            </button>

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedIndex(
                      (prev) => (prev - 1 + images.length) % images.length
                    );
                  }}
                  aria-label="Previous image"
                  className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
                >
                  <FiChevronLeft size={22} />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedIndex((prev) => (prev + 1) % images.length);
                  }}
                  aria-label="Next image"
                  className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
                >
                  <FiChevronRight size={22} />
                </button>
              </>
            )}

            <img
              src={selected.url}
              alt={selected.alt}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] max-w-full rounded-2xl object-contain shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default ProductGallery;
