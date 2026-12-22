import { FiMessageSquare } from "react-icons/fi";
import SectionHeading from "../ui/SectionHeading";

function ReviewsSection() {
  return (
    <section className="bg-sand py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Customer Feedback"
          title="Verified Buyer Reviews"
          subtitle="We only display genuine reviews from parents who have received an order."
          align="center"
        />

        <div className="mx-auto max-w-2xl rounded-3xl border border-dashed border-brand-light/50 bg-white p-10 text-center shadow-xs">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-sand text-brand">
            <FiMessageSquare size={24} aria-hidden="true" />
          </div>
          <h3 className="text-xl font-bold text-ink">
            Reviews Coming Soon [PLACEHOLDER]
          </h3>
          <p className="mt-2 text-sm leading-6 text-muted">
            Once orders and accounts launch (Phases 4–6), verified buyers will
            be able to rate products and share real feedback here.
          </p>
        </div>
      </div>
    </section>
  );
}

export default ReviewsSection;
