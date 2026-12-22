import { useState } from "react";
import { Link } from "react-router-dom";
import { FiCheck } from "react-icons/fi";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-cream px-4 py-12">
      <div className="w-full max-w-md rounded-3xl border border-taupe bg-white p-8 shadow-sm">
        <div className="mb-7 text-center">
          <h1 className="text-3xl font-bold text-ink">Forgot Password?</h1>
          <p className="mt-2 text-sm text-muted">
            Enter your email to receive password reset instructions.
          </p>
        </div>

        {submitted ? (
          <div className="text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-green-50 text-green-700">
              <FiCheck size={28} />
            </div>
            <h2 className="text-xl font-bold text-ink">Check your email</h2>
            <p className="mb-6 mt-2 text-sm text-muted">
              Demo notice: reset emails will be sent once the backend connects
              in Phase 4.
            </p>
            <Link
              to="/login"
              className="inline-block w-full rounded-full bg-brand py-3 text-sm font-semibold text-white transition hover:bg-brand-hover"
            >
              Back to Login
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="reset-email"
                className="mb-1.5 block text-sm font-semibold text-ink"
              >
                Email Address
              </label>
              <input
                id="reset-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                className="w-full rounded-xl border border-taupe px-4 py-3 text-sm outline-none focus:border-brand"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-full bg-brand py-3 text-sm font-semibold text-white transition hover:bg-brand-hover"
            >
              Send Reset Link
            </button>

            <div className="text-center">
              <Link
                to="/login"
                className="text-sm font-semibold text-brand hover:underline"
              >
                ← Back to Login
              </Link>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
