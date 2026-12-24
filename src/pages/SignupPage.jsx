import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiEye, FiEyeOff } from "react-icons/fi";
import toast from "react-hot-toast";
import { useAuth } from "../context/useAuth";
import { getApiErrorMessage } from "../services/api";
import AuthLayout from "../components/layout/AuthLayout";
import { FormInput } from "../components/ui/FormInput";
import Button from "../components/ui/Button";

function SignupPage() {
  const navigate = useNavigate();
  const { register, backendAvailable, dbReady } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (formData.name.trim().length < 2) {
      nextErrors.name = "Please enter your full name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (formData.password.length < 8) {
      nextErrors.password = "Password must be at least 8 characters.";
    }
    if (formData.password !== formData.confirmPassword) {
      nextErrors.confirmPassword = "Passwords do not match.";
    }
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    try {
      await register({
        name: formData.name.trim(),
        email: formData.email.trim(),
        password: formData.password,
      });
      toast.success("Account created successfully!");
      navigate("/account");
    } catch (err) {
      toast.error(getApiErrorMessage(err, "Registration failed."));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      title="Create Account"
      subtitle="Join KidsNest to save favorites and track future orders."
      demoNotice={
        !backendAvailable
          ? import.meta.env.DEV
            ? "Backend API is not running on http://localhost:5000. Start it with `npm run server:dev`."
            : "Backend API is currently unreachable. Please check your deployment configuration."
          : !dbReady
            ? import.meta.env.DEV
              ? "Backend API is running, but MongoDB is not connected. Set MONGODB_URI in server/.env and start MongoDB."
              : "Backend API is running, but the database is temporarily unavailable."
            : undefined
      }
      footer={
        <p>
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-[#30205F] hover:underline">
            Log In
          </Link>
        </p>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <FormInput
          id="signup-name"
          label="Full Name"
          type="text"
          name="name"
          autoComplete="name"
          placeholder="Your full name"
          value={formData.name}
          onChange={handleChange}
          error={errors.name}
        />

        <FormInput
          id="signup-email"
          label="Email Address"
          type="email"
          name="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={formData.email}
          onChange={handleChange}
          error={errors.email}
        />

        <FormInput
          id="signup-password"
          label="Password"
          type={showPassword ? "text" : "password"}
          name="password"
          autoComplete="new-password"
          placeholder="At least 8 characters"
          value={formData.password}
          onChange={handleChange}
          error={errors.password}
          rightElement={
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="p-1 text-[#85808F] transition hover:text-[#30205F]"
            >
              {showPassword ? <FiEyeOff size={17} /> : <FiEye size={17} />}
            </button>
          }
        />

        <FormInput
          id="signup-confirm"
          label="Confirm Password"
          type={showPassword ? "text" : "password"}
          name="confirmPassword"
          autoComplete="new-password"
          placeholder="Re-enter password"
          value={formData.confirmPassword}
          onChange={handleChange}
          error={errors.confirmPassword}
        />

        <Button type="submit" fullWidth size="lg" loading={submitting} className="mt-2">
          Create Account
        </Button>
      </form>
    </AuthLayout>
  );
}

export default SignupPage;
