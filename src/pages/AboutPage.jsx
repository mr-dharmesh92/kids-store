import { Link } from "react-router-dom";
import { STORE_INFO } from "../config/store";
import { DELIVERY_SUMMARY } from "../utils/pricing";

function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-[2rem] border border-taupe bg-white p-8 shadow-xs sm:p-12">
        <p className="text-xs font-bold uppercase tracking-[0.28em] text-brand-light">
          About {STORE_INFO.name}
        </p>
        <h1 className="mt-3 text-3xl font-bold text-ink sm:text-4xl">
          Simple, comfortable clothing for growing little ones.
        </h1>
        <p className="mt-5 text-base leading-8 text-muted">
          KidsNest curates everyday clothing, warm winter wear, soft-sole
          footwear, and baby accessories for newborns through 4-year-olds. We
          focus on clear pricing, upfront delivery rules ({DELIVERY_SUMMARY}),
          and honest product details.
        </p>
        <p className="mt-4 text-sm leading-7 text-muted">
          [PLACEHOLDER] Add your real founding story, sourcing details, and
          brand mission here before launch.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            to="/shop"
            className="rounded-full bg-brand px-7 py-3 text-sm font-semibold text-white transition hover:bg-brand-hover"
          >
            Browse Shop
          </Link>
          <Link
            to="/contact"
            className="rounded-full border border-brand px-7 py-3 text-sm font-semibold text-brand transition hover:bg-sand"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}

export default AboutPage;
