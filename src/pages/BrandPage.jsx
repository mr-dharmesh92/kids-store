import { useParams } from "react-router-dom";
import { getBrandBySlug } from "../data/brands";
import { products } from "../data/products";
import PageContainer from "../components/ui/PageContainer";
import PageHero from "../components/ui/PageHero";
import ProductGrid from "../components/ui/ProductGrid";
import EmptyState from "../components/ui/EmptyState";

function BrandPage() {
  const { slug } = useParams();
  const brand = getBrandBySlug(slug);

  if (!brand) {
    return (
      <PageContainer narrow>
        <EmptyState
          title="Brand not found"
          description="This brand may be disabled or does not exist."
          actionLabel="View All Brands"
          actionTo="/brands"
        />
      </PageContainer>
    );
  }

  const brandProducts = products.filter((p) => p.brandSlug === brand.slug);

  return (
    <PageContainer>
      <PageHero
        eyebrow="Brand Store"
        title={brand.name}
        description={`${brand.description} (${brandProducts.length} stocked products)`}
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Brands", to: "/brands" },
          { label: brand.name },
        ]}
      />

      <ProductGrid products={brandProducts} view="grid" />
    </PageContainer>
  );
}

export default BrandPage;
