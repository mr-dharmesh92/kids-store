import { useParams } from "react-router-dom";
import { products } from "../data/products";

import ProductGallery from "../components/product/ProductGallery";
import ProductInfo from "../components/product/ProductInfo";
import ProductDescription from "../components/product/ProductDescription";
import ProductReviews from "../components/product/ProductReviews";
import RelatedProducts from "../components/product/RelatedProducts";

function ProductDetails() {
  const { id } = useParams();

  // URL ID ko safely compare karo
  const product = products.find(
    (item) => String(item.id) === String(id)
  );

  if (!product) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center">
        <h1 className="text-3xl font-bold text-slate-900">
          Product Not Found
        </h1>

        <p className="mt-3 text-slate-500">
          Product ID: {id}
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

      {/* Product ID verification */}
      <div className="grid gap-10 md:grid-cols-2">

        {/* Product Image */}
        <div className="min-w-0">
          <ProductGallery
            key={product.id}
            product={product}
          />
        </div>

        {/* Product Information */}
        <div className="min-w-0">
          <ProductInfo
            key={product.id}
            product={product}
          />
        </div>

      </div>

      {/* Description */}
      <ProductDescription
        key={`description-${product.id}`}
        product={product}
      />

      {/* Reviews */}
      <ProductReviews
        key={`reviews-${product.id}`}
      />

      {/* Related Products */}
      <RelatedProducts
        key={`related-${product.id}`}
        product={product}
      />

    </div>
  );
}

export default ProductDetails;