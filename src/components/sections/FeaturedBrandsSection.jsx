import { Link } from "react-router-dom";
import SectionHeading from "../ui/SectionHeading";

const collections = [
  { name: "Everyday Clothing", to: "/shop?category=Clothing" },
  { name: "Winter Knits & Jackets", to: "/shop?category=Winter+Wear" },
  { name: "Soft-Sole Footwear", to: "/category/footwear" },
  { name: "Baby Caps & Add-ons", to: "/category/accessories" },
  { name: "Boys Collection", to: "/category/boys" },
  { name: "Girls Collection", to: "/category/girls" },
];

function FeaturedBrandsSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Browse Faster"
        title="Shop by Collection"
        subtitle="Jump straight into the styles you need for your child."
        align="center"
      />

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        {collections.map((item) => (
          <Link
            key={item.name}
            to={item.to}
            className="flex min-h-[84px] items-center justify-center rounded-2xl border border-taupe bg-white p-4 text-center text-sm font-bold text-ink shadow-xs transition hover:-translate-y-0.5 hover:border-brand hover:bg-sand hover:text-brand"
          >
            {item.name}
          </Link>
        ))}
      </div>
    </section>
  );
}

export default FeaturedBrandsSection;
