import { Link } from "react-router-dom";
import SectionHeading from "../ui/SectionHeading";

const guides = [
  {
    eyebrow: "Newborn Guide",
    title: "Essentials for 0–6 Months",
    description:
      "Soft clothing sets, cozy booties, and gentle cotton caps for early months.",
    to: "/category/baby",
    image: "/category-images/1 month baby clothing.webp",
  },
  {
    eyebrow: "Winter Layering",
    title: "Warm Sweaters & Jackets",
    description:
      "Easy-to-layer knits and padded jackets sized for infants and toddlers.",
    to: "/shop?category=Winter+Wear",
    image: "/nextimages/jacket 3 years baby.webp",
  },
  {
    eyebrow: "Toddler Picks",
    title: "Play-Ready Sets (2–4 Years)",
    description:
      "Frocks, trousers, and shirt-and-pant outfits made for active days.",
    to: "/shop?age=2-4+years",
    image: "/nextimages/shirt and pant 2 years boy.webp",
  },
];

function BlogSection() {
  return (
    <section className="bg-cream py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Shopping Guides"
          title="Helpful Picks by Stage"
          subtitle="Explore our catalog grouped by season and age."
          align="center"
        />

        <div className="grid gap-6 md:grid-cols-3">
          {guides.map((guide) => (
            <Link
              key={guide.title}
              to={guide.to}
              className="group overflow-hidden rounded-3xl border border-taupe bg-white shadow-xs transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="overflow-hidden bg-sand">
                <img
                  src={guide.image}
                  alt={guide.title}
                  loading="lazy"
                  decoding="async"
                  width={400}
                  height={260}
                  className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <p className="text-xs font-bold uppercase tracking-widest text-brand-light">
                  {guide.eyebrow}
                </p>
                <h3 className="mt-2 text-xl font-bold text-ink group-hover:text-brand">
                  {guide.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted">
                  {guide.description}
                </p>
                <span className="mt-4 inline-flex text-sm font-semibold text-brand">
                  Explore collection →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default BlogSection;
