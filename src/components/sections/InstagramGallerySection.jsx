import { Link } from "react-router-dom";
import { products } from "../../data/products";
import SectionHeading from "../ui/SectionHeading";

const lookbookIds = [
  "kn-005",
  "kn-019",
  "kn-011",
  "kn-020",
  "kn-012",
  "kn-008",
];

function InstagramGallerySection() {
  const items = lookbookIds
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean);

  return (
    <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Lookbook"
        title="Closer Look at KidsNest"
        subtitle="Tap any style to view details and add it to your cart."
        align="center"
      />

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {items.map((item) => (
          <Link
            key={item.id}
            to={`/product/${item.id}`}
            className="group relative overflow-hidden rounded-2xl border border-[#E9E5EF] bg-[#EAE4F5]/40"
          >
            <img
              src={item.image}
              alt={item.title}
              loading="lazy"
              decoding="async"
              width={400}
              height={320}
              className="aspect-square w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-espresso/80 via-espresso/30 to-transparent p-4 text-white opacity-100 transition sm:opacity-0 sm:group-hover:opacity-100">
              <p className="truncate text-sm font-semibold">{item.title}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default InstagramGallerySection;
