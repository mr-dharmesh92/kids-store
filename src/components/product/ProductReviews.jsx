import { FiMessageSquare } from "react-icons/fi";

function ProductReviews() {
  return (
    <section className="mt-12 rounded-3xl border border-taupe bg-white p-6 shadow-xs sm:p-8">
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-ink">Customer Reviews</h2>
          <p className="mt-1 text-sm text-muted">
            Verified-buyer reviews will be enabled once accounts and orders go
            live (Phase 6).
          </p>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-dashed border-taupe bg-cream p-8 text-center">
        <FiMessageSquare className="mx-auto text-brand-light" size={28} aria-hidden="true" />
        <p className="mt-3 text-base font-semibold text-ink">
          No customer reviews yet
        </p>
        <p className="mx-auto mt-1 max-w-md text-sm text-muted">
          To keep reviews authentic, only customers with a delivered order will
          be able to submit ratings and feedback.
        </p>
      </div>
    </section>
  );
}

export default ProductReviews;
