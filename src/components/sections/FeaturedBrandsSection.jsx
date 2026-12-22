import { Link } from "react-router-dom";
import { activeBrands } from "../../data/brands";
import { products } from "../../data/products";
import SectionHeading from "../ui/SectionHeading";

function FeaturedBrandsSection() {
  return (
    <section className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Brand Directory"
        title="Featured Brand"
        subtitle="Only active brands with stocked inventory are listed."
        align="center"
      />

      <div className="mx-auto flex max-w-2xl flex-wrap justify-center gap-4">
        {activeBrands.map((brand) => {
          const count = products.filter((p) => p.brandSlug === brand.slug).length;
          return (
            <Link
              key={brand.id}
              to={`/brand/${brand.slug}`}
              className="flex w-full items-center gap-4 rounded-2xl border border-[#E9E5EF] bg-white p-5 shadow-[0_4px_16px_rgba(48,32,95,0.04)] transition hover:border-[#A58BCB] hover:shadow-[0_12px_28px_rgba(48,32,95,0.08)] sm:w-auto sm:min-w-[320px]"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#30205F] font-display text-xl font-bold text-white">
                {brand.name[0]}
              </span>
              <div className="min-w-0 flex-1 text-left">
                <h3 className="text-lg font-bold text-[#24202D]">
                  {brand.name}
                </h3>
                <p className="text-xs text-[#85808F]">
                  House Brand · {count} stocked products
                </p>
              </div>
              <span className="text-xs font-semibold text-[#60458E]">
                Explore →
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export default FeaturedBrandsSection;
