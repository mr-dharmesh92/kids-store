import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { getProductById } from "../data/products";
import { trackRecentlyViewed } from "../utils/recentlyViewed";

import ProductGallery from "../components/product/ProductGallery";
import ProductInfo from "../components/product/ProductInfo";
import ProductDescription from "../components/product/ProductDescription";
import ProductReviews from "../components/product/ProductReviews";
import RelatedProducts from "../components/product/RelatedProducts";
import RecentlyViewed from "../components/product/RecentlyViewed";

function ProductDetails() {
  const { id } = useParams();
  const product = getProductById(id);

  useEffect(() => {
    if (product?.id) {
      trackRecentlyViewed(product.id);
    }
  }, [product?.id]);

  if (!product) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center">
        <h1 className="text-3xl font-bold text-ink">Product Not Found</h1>
        <p className="mt-3 text-muted">
          We couldn&apos;t find a product matching ID: {id}
        </p>
        <Link
          to="/shop"
          className="mt-6 inline-flex rounded-full bg-brand px-8 py-3 font-semibold text-white transition hover:bg-brand-hover"
        >
          Back to Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-[1400px] px-4 py-10 sm:px-6 lg:px-8">
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-muted sm:text-sm">
        <Link to="/" className="hover:text-brand">
          Home
        </Link>
        <span>/</span>
        <Link to="/shop" className="hover:text-brand">
          Shop
        </Link>
        <span>/</span>
        <Link
          to={`/category/${product.categorySlug}`}
          className="hover:text-brand"
        >
          {product.category}
        </Link>
        <span>/</span>
        <span className="font-semibold text-ink">{product.title}</span>
      </nav>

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

      <RecentlyViewed key={`recent-${product.id}`} excludeId={product.id} />
    </div>
  );
}

export default ProductDetails;
