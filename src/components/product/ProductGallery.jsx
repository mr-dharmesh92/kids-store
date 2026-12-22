import { useState } from "react";

function ProductGallery({ product }) {
  const images =
    Array.isArray(product.images) && product.images.length > 0
      ? product.images
      : [product.image];

  const [selectedIndex, setSelectedIndex] = useState(0);
  const selectedImage = images[selectedIndex] || product.image;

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
                src={img}
                alt={`${product.title} thumbnail ${index + 1}`}
                loading="lazy"
                decoding="async"
                className="h-20 w-20 object-cover"
              />
            </button>
          ))}
        </div>
      )}

      <div className="flex-1 overflow-hidden rounded-3xl border border-taupe bg-white shadow-sm">
        <img
          src={selectedImage}
          alt={product.title}
          decoding="async"
          className="aspect-square w-full object-cover transition duration-500 hover:scale-105 sm:max-h-[520px]"
        />
      </div>
    </div>
  );
}

export default ProductGallery;
