import { useState } from "react";
import { Link } from "react-router-dom";
import { FiCheck } from "react-icons/fi";
import AuthLayout from "../components/layout/AuthLayout";
import { FormInput } from "../components/ui/FormInput";
import Button from "../components/ui/Button";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  return (
    <AuthLayout
      title="Forgot Password?"
      subtitle="Enter your email to request password reset instructions."
      demoNotice="Demo mode — reset emails are sent once the backend connects in Phase 4."
      footer={
        <Link
          to="/login"
          className="font-semibold text-[#30205F] hover:underline"
        >
          ← Back to Login
        </Link>
      }
    >
      {submitted ? (
        <div className="rounded-2xl border border-[#E9E5EF] bg-[#FAF9FC] p-6 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#EAE4F5] text-[#30205F]">
            <FiCheck size={24} />
          </div>
          <h2 className="font-display text-xl font-semibold text-[#30205F]">
            Request Previewed
          </h2>
          <p className="mt-2 text-sm text-[#85808F]">
            No email was sent because the backend mail service is not connected
            yet.
          </p>
          <Button to="/login" fullWidth className="mt-5">
            Return to Login
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <FormInput
            id="reset-email"
            label="Email Address"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (error) setError("");
            }}
            placeholder="you@example.com"
            error={error}
          />
          <Button type="submit" fullWidth size="lg">
            Send Reset Link
          </Button>
        </form>
      )}
    </AuthLayout>
  );
}
