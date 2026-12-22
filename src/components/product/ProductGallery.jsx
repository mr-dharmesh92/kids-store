import { useState } from "react";

function ProductGallery({ product }) {
  const images = Array.isArray(product.images) && product.images.length > 0
    ? product.images
    : [product.image];

  const [selectedIndex, setSelectedIndex] = useState(0);
  const selectedImage = images[selectedIndex] || product.image;

  return (
    <div className="flex flex-col-reverse gap-4 sm:flex-row">
      {images.length > 1 && (
        <div className="flex gap-3 overflow-x-auto sm:flex-col">
          {images.map((img, index) => (
            <button
              key={`${product.id}-${index}`}
              type="button"
              onClick={() => setSelectedIndex(index)}
              aria-label={`View image ${index + 1} of ${product.title}`}
              className={`shrink-0 overflow-hidden rounded-xl border-2 ${
                selectedIndex === index
                  ? "border-[#5A322A]"
                  : "border-gray-200"
              }`}
            >
              <img
                src={img}
                alt={`${product.title} thumbnail ${index + 1}`}
                className="h-20 w-20 object-cover"
              />
            </button>
          ))}
        </div>
      )}

      <div className="flex-1 overflow-hidden rounded-3xl border border-[#E8DDD2] bg-white shadow-lg">
        <img
          src={selectedImage}
          alt={product.title}
          className="h-80 w-full object-cover transition duration-300 hover:scale-105 sm:h-[500px]"
        />
      </div>
    </div>
  );
}

export default ProductGallery;
