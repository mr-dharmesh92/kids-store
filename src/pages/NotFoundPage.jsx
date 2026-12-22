import PageContainer from "../components/ui/PageContainer";
import Button from "../components/ui/Button";

export default function NotFoundPage() {
  return (
    <PageContainer narrow className="flex min-h-[65vh] items-center justify-center">
      <div className="max-w-lg rounded-2xl border border-[#E9E5EF] bg-white p-10 text-center shadow-[0_12px_36px_rgba(48,32,95,0.06)]">
        <span className="inline-flex rounded-full bg-[#EAE4F5] px-4 py-1 text-xs font-bold uppercase tracking-[0.22em] text-[#60458E]">
          Error 404
        </span>
        <h1 className="mt-4 font-display text-6xl font-bold text-[#30205F]">
          Page Not Found
        </h1>
        <p className="mt-3 text-sm leading-6 text-[#85808F]">
          The page you&apos;re looking for doesn&apos;t exist or may have been
          moved.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Button to="/" variant="primary">
            Back to Home
          </Button>
          <Button to="/shop" variant="outline">
            Browse Shop
          </Button>
        </div>
      </div>
    </PageContainer>
  );
}
