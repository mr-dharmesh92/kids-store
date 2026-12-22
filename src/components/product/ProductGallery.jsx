import { useEffect, useState } from "react";

function ProductGallery({ product }) {
  const [selectedImage, setSelectedImage] = useState(product.image);

  useEffect(() => {
    setSelectedImage(product.image);
  }, [product.id, product.image]);

  // Filhaal same image ko 4 baar dikha rahe hain.
  // Baad mein actual product images add kar sakte hain.
  const images = [
    product.image,
    product.image,
    product.image,
    product.image,
  ];

  return (
    <div className="flex gap-4">

      {/* Thumbnails */}
      <div className="flex flex-col gap-3">
        {images.map((img, index) => (
          <button
            key={`${product.id}-${index}`}
            type="button"
            onClick={() => setSelectedImage(img)}
            className={`overflow-hidden rounded-xl border-2 ${
              selectedImage === img
                ? "border-pink-600"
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

      {/* Main Image */}
      <div className="flex-1 overflow-hidden rounded-3xl border bg-white shadow-lg">
        <img
          src={selectedImage}
          alt={product.title}
          className="h-[500px] w-full object-cover transition duration-300 hover:scale-110"
        />
      </div>

    </div>
  );
}

export default ProductGallery;