import { FiShield, FiTruck, FiHeart } from "react-icons/fi";
import PageContainer from "../components/ui/PageContainer";
import PageHero from "../components/ui/PageHero";
import Button from "../components/ui/Button";
import { STORE_INFO } from "../config/store";
import { products } from "../data/products";
import { DELIVERY_SUMMARY } from "../utils/pricing";

function AboutPage() {
  return (
    <PageContainer narrow>
      <PageHero
        eyebrow={`About ${STORE_INFO.name}`}
        title="Simple, comfortable clothing for growing little ones."
        description="KidsNest curates everyday clothing, warm winter wear, soft-sole footwear, and baby accessories for newborns through 4-year-olds."
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "About Us" }]}
        actions={
          <>
            <Button to="/shop" variant="primary">
              Browse Shop
            </Button>
            <Button to="/contact" variant="outline">
              Contact Us
            </Button>
          </>
        }
      />

      <div className="grid gap-5 md:grid-cols-3">
        {[
          {
            Icon: FiHeart,
            title: "Curated Comfort",
            text: `${products.length} real styles in our current catalog covering newborns to 4 years.`,
          },
          {
            Icon: FiTruck,
            title: "Upfront Shipping",
            text: DELIVERY_SUMMARY,
          },
          {
            Icon: FiShield,
            title: "Honest Policies",
            text: "No fabricated reviews or stats. Innerwear and swimwear follow strict product-only photography rules.",
          },
        ].map((card) => (
          <div
            key={card.title}
            className="rounded-2xl border border-[#E9E5EF] bg-white p-6"
          >
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAE4F5] text-[#30205F]">
              <card.Icon size={20} aria-hidden="true" />
            </span>
            <h2 className="mt-4 font-display text-xl font-semibold text-[#30205F]">
              {card.title}
            </h2>
            <p className="mt-2 text-sm leading-6 text-[#85808F]">{card.text}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-2xl border border-[#E9E5EF] bg-white p-6 sm:p-8">
        <h2 className="font-display text-2xl font-semibold text-[#30205F]">
          Our Story
        </h2>
        <p className="mt-3 text-sm leading-7 text-[#85808F]">
          [PLACEHOLDER] Add your verified founding story, fabric sourcing
          standards, and team introduction here before launch.
        </p>
      </div>
    </PageContainer>
  );
}

export default AboutPage;
