import { motion } from "framer-motion";

const brands = [
  "Nike Kids",
  "Adidas",
  "Puma",
  "LEGO",
  "Chicco",
  "Pampers",
];

function FeaturedBrandsSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      <div className="text-center">
        <h2 className="text-4xl font-black text-slate-900">
          Featured Brands
        </h2>

        <p className="mt-3 text-slate-500">
          Trusted by thousands of happy parents.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-6">
        {brands.map((brand) => (
          <motion.div
            whileHover={{ scale: 1.05 }}
            key={brand}
            className="rounded-2xl border border-pink-100 bg-white p-6 text-center shadow-sm"
          >
            <h3 className="font-bold text-pink-600">
              {brand}
            </h3>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default FeaturedBrandsSection;