import { Link, useParams } from "react-router-dom";
import { getProductById } from "../data/products";

import ProductGallery from "../components/product/ProductGallery";
import ProductInfo from "../components/product/ProductInfo";
import ProductDescription from "../components/product/ProductDescription";
import ProductReviews from "../components/product/ProductReviews";
import RelatedProducts from "../components/product/RelatedProducts";

function ProductDetails() {
  const { id } = useParams();
  const product = getProductById(id);

  if (!product) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center">
        <h1 className="text-3xl font-bold text-[#3A241D]">
          Product Not Found
        </h1>

        <p className="mt-3 text-[#7B6B63]">
          We couldn&apos;t find a product matching ID: {id}
        </p>

        <Link
          to="/shop"
          className="mt-6 inline-flex rounded-full bg-[#5A322A] px-8 py-3 font-semibold text-white transition hover:bg-[#4A2720]"
        >
          Back to Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        to="/shop"
        className="mb-6 inline-flex items-center text-sm font-semibold text-[#5A322A] hover:underline"
      >
        ← Back to Shop
      </Link>

      <div className="grid gap-10 md:grid-cols-2">
        <div className="min-w-0">
          <ProductGallery key={product.id} product={product} />
        </div>

        <div className="min-w-0">
          <ProductInfo key={product.id} product={product} />
        </div>
      </div>

      <ProductDescription
        key={`description-${product.id}`}
        product={product}
      />

      <ProductReviews key={`reviews-${product.id}`} />

      <RelatedProducts key={`related-${product.id}`} product={product} />
    </div>
  );
}

export default ProductDetails;
