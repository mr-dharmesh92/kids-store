import { Link } from "react-router-dom";
import PageContainer from "../components/ui/PageContainer";
import PageHero from "../components/ui/PageHero";
import Button from "../components/ui/Button";

const guides = [
  {
    eyebrow: "Newborn Stage",
    title: "Soft Essentials for 0–6 Months",
    summary:
      "Focus on gentle layers, soft caps, and cozy socks that make dressing and diaper changes effortless.",
    to: "/shop?age=0-6+months",
    image: "/images/products/baby/peach-sage-baby-bodysuit.webp",
  },
  {
    eyebrow: "Winter Layering",
    title: "Warm Hoodies & Padded Jackets",
    summary:
      "Build comfortable cool-weather outfits with breathable base layers paired with easy-on knitwear and jackets.",
    to: "/shop?category=Winter+Wear",
    image: "/images/products/winter/teal-hooded-puffer-jacket.webp",
  },
  {
    eyebrow: "Toddler Wardrobe",
    title: "Play-Ready Outfits (2–4 Years)",
    summary:
      "Everyday joggers, navy polo sets, and easy frocks designed for movement and comfort.",
    to: "/shop?age=2-4+years",
    image: "/images/products/boys/navy-polo-shorts-set.webp",
  },
  {
    eyebrow: "Party & Festive",
    title: "Pretty Frocks for Little Girls",
    summary:
      "Browse our curated frocks for birthdays, family gatherings, and seasonal celebrations.",
    to: "/category/girls/frocks",
    image: "/images/products/girls/white-satin-princess-frock.webp",
  },
  {
    eyebrow: "First Steps",
    title: "Soft-Sole Footwear & Slippers",
    summary:
      "Lightweight slippers and soft-sole sneakers sized gently for growing feet aged 0–12 months.",
    to: "/category/footwear",
    image: "/images/products/shoes/teal-floral-baby-sneakers.webp",
  },
  {
    eyebrow: "Complete Looks",
    title: "Coordinated Sets & Everyday Combos",
    summary:
      "Ready-paired top-and-bottom sets that simplify morning dressing while keeping kids comfortable.",
    to: "/category/specialty/sets",
    image: "/images/products/sets/green-romper-white-cardigan-set.webp",
  },
];

function GuidesPage() {
  return (
    <PageContainer>
      <PageHero
        eyebrow="Style & Care Guides"
        title="Helpful Picks by Stage"
        description="Practical shopping guides grounded directly in KidsNest's current catalog. Full editorial articles can be published once the CMS/admin module launches."
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "Guides" }]}
        actions={
          <Button to="/shop" variant="primary">
            Explore Catalog
          </Button>
        }
      />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {guides.map((guide) => (
          <Link
            key={guide.title}
            to={guide.to}
            className="group flex flex-col overflow-hidden rounded-2xl border border-[#E9E5EF] bg-white transition duration-300 hover:-translate-y-1 hover:border-[#A58BCB] hover:shadow-[0_14px_34px_rgba(48,32,95,0.08)]"
          >
            <div className="overflow-hidden bg-[#EAE4F5]/40">
              <img
                src={guide.image}
                alt={guide.title}
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#60458E]">
                {guide.eyebrow}
              </p>
              <h2 className="mt-2 font-display text-xl font-semibold text-[#24202D] group-hover:text-[#30205F]">
                {guide.title}
              </h2>
              <p className="mt-2.5 flex-1 text-sm leading-6 text-[#85808F]">
                {guide.summary}
              </p>
              <span className="mt-4 inline-flex text-xs font-bold uppercase tracking-[0.14em] text-[#30205F]">
                Shop this guide →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </PageContainer>
  );
}

export default GuidesPage;
