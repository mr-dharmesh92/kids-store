import { Link } from "react-router-dom";
import { FiSun, FiCloudSnow } from "react-icons/fi";
import { DELIVERY_SUMMARY } from "../../utils/pricing";

function FlashSaleSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="overflow-hidden rounded-[2rem] bg-brand p-8 text-white shadow-lg sm:p-12">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <span className="inline-flex rounded-full bg-white/15 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-sand">
              Seasonal Spotlight
            </span>

            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Dress Them Cozy All Year Round
            </h2>

            <p className="mt-3 text-base leading-7 text-sand/90">
              Browse warm winter jackets and knit sweaters alongside breathable
              everyday outfits. {DELIVERY_SUMMARY}.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              to="/shop?category=Winter+Wear"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand transition hover:bg-sand"
            >
              <FiCloudSnow size={16} aria-hidden="true" />
              Winter Wear
            </Link>
            <Link
              to="/shop?category=Clothing"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              <FiSun size={16} aria-hidden="true" />
              Everyday Wear
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FlashSaleSection;
