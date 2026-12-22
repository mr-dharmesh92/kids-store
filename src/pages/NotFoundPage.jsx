import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="text-center max-w-lg">
        <div className="mb-6">
          <h1 className="text-8xl font-black text-blue-600">404</h1>
        </div>

        <h2 className="text-3xl font-bold text-gray-900 mb-3">
          Page Not Found
        </h2>

        <p className="text-gray-500 mb-8">
          Sorry, the page you're looking for doesn't exist or may have been
          moved.
        </p>

        <Link
          to="/"
          className="inline-flex items-center justify-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-all duration-200"
        >
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}