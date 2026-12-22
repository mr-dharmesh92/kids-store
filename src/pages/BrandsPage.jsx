import { Link } from "react-router-dom";
import { activeBrands } from "../data/brands";
import { products } from "../data/products";
import PageContainer from "../components/ui/PageContainer";
import PageHero from "../components/ui/PageHero";

function BrandsPage() {
  return (
    <PageContainer>
      <PageHero
        eyebrow="Brand Directory"
        title="Shop by Brand"
        description="Only active brands with real inventory are shown here. Additional partner brands can be added and managed in the Admin Panel (Phase 5)."
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "Brands" }]}
      />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {activeBrands.map((brand) => {
          const count = products.filter((p) => p.brandSlug === brand.slug).length;
          return (
            <Link
              key={brand.id}
              to={`/brand/${brand.slug}`}
              className="group rounded-2xl border border-[#E9E5EF] bg-white p-7 transition hover:-translate-y-1 hover:border-[#A58BCB] hover:shadow-[0_14px_34px_rgba(48,32,95,0.08)]"
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#30205F] font-display text-xl font-bold text-white">
                {brand.name[0]}
              </span>
              <h2 className="mt-4 font-display text-2xl font-semibold text-[#30205F]">
                {brand.name}
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#85808F]">
                {brand.description}
              </p>
              <p className="mt-4 text-xs font-bold uppercase tracking-[0.14em] text-[#60458E]">
                {count} products →
              </p>
            </Link>
          );
        })}
      </div>
    </PageContainer>
  );
}

export default BrandsPage;
