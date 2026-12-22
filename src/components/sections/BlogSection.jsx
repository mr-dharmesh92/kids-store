import { Link } from "react-router-dom";
import SectionHeading from "../ui/SectionHeading";

const guides = [
  {
    eyebrow: "Newborn Guide",
    title: "Essentials for 0–6 Months",
    description:
      "Soft ribbed bodysuits, knit socks, and gentle caps for early months.",
    to: "/category/baby",
    image: "/images/products/baby/peach-sage-baby-bodysuit.webp",
  },
  {
    eyebrow: "Winter Layering",
    title: "Warm Hoodies & Jackets",
    description:
      "Easy-to-layer cardigans and padded jackets sized for infants and toddlers.",
    to: "/shop?category=Winter+Wear",
    image: "/images/products/winter/teal-hooded-puffer-jacket.webp",
  },
  {
    eyebrow: "Toddler Picks",
    title: "Play-Ready Sets (2–4 Years)",
    description:
      "Frocks, joggers, and navy polo sets made for active days.",
    to: "/shop?age=2-4+years",
    image: "/images/products/boys/navy-polo-shorts-set.webp",
  },
];

function BlogSection() {
  return (
    <section className="bg-cream py-16">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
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
              className="group overflow-hidden rounded-2xl border border-[#E9E5EF] bg-white shadow-[0_4px_16px_rgba(48,32,95,0.04)] transition duration-300 hover:-translate-y-1 hover:border-[#A58BCB] hover:shadow-[0_14px_34px_rgba(48,32,95,0.08)]"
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
