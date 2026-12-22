import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-[65vh] items-center justify-center px-4 py-16">
      <div className="max-w-lg text-center">
        <p className="font-display text-8xl font-bold text-brand">404</p>
        <h1 className="mt-2 text-3xl font-bold text-ink">Page Not Found</h1>
        <p className="mt-3 text-muted">
          Sorry, the page you&apos;re looking for doesn&apos;t exist or may have
          been moved.
        </p>
        <Link
          to="/"
          className="mt-7 inline-flex items-center justify-center rounded-full bg-brand px-7 py-3 text-sm font-semibold text-white transition hover:bg-brand-hover"
        >
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}
