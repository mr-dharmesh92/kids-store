import { Link } from "react-router-dom";
import { FiSmartphone } from "react-icons/fi";

function AppDownloadSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="overflow-hidden rounded-[2rem] border border-taupe bg-sand p-8 sm:p-10">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          <div className="max-w-xl text-center md:text-left">
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-brand-light">
              Mobile Experience
            </p>
            <h2 className="mt-3 text-3xl font-bold text-ink">
              Shop Smoothly on Any Screen
            </h2>
            <p className="mt-3 text-base leading-7 text-muted">
              KidsNest is built for mobile and desktop browsers. An installable
              Progressive Web App (PWA) is planned in Phase 6.
            </p>
            <Link
              to="/shop"
              className="mt-6 inline-flex rounded-full bg-brand px-7 py-3 text-sm font-semibold text-white transition hover:bg-brand-hover"
            >
              Start Shopping
            </Link>
          </div>

          <div className="flex h-36 w-36 shrink-0 items-center justify-center rounded-3xl border border-taupe bg-white text-brand shadow-xs">
            <FiSmartphone size={64} aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default AppDownloadSection;
