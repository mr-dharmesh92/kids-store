import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiEye, FiEyeOff } from "react-icons/fi";
import toast from "react-hot-toast";
import { useAuth } from "../context/useAuth";
import { getApiErrorMessage } from "../services/api";
import AuthLayout from "../components/layout/AuthLayout";
import { FormInput } from "../components/ui/FormInput";
import Button from "../components/ui/Button";

function LoginPage() {
  const navigate = useNavigate();
  const { login, backendAvailable, dbReady } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [apiError, setApiError] = useState("");
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
    if (apiError) setApiError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError("");
    const nextErrors = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (!formData.password) {
      nextErrors.password = "Password is required.";
    }
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    try {
      const data = await login(formData);
      toast.success(`Welcome back, ${data.user.name}!`);
      navigate(data.user.role === "admin" ? "/admin" : "/account");
    } catch (err) {
      const message = getApiErrorMessage(err, "Login failed.");
      setApiError(message);
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  const statusNotice = !backendAvailable
    ? import.meta.env.DEV
      ? "Backend API is not running on http://localhost:5000. Start it with `npm run server:dev`."
      : "Backend API is currently unreachable. Please check your deployment configuration."
    : !dbReady
      ? import.meta.env.DEV
        ? "Backend API is running, but MongoDB is not connected. Set MONGODB_URI in server/.env and start MongoDB."
        : "Backend API is running, but the database is temporarily unavailable."
      : undefined;

  return (
    <AuthLayout
      title="Welcome Back"
      subtitle="Sign in to access your KidsNest account."
      demoNotice={statusNotice}
      footer={
        <div className="space-y-2">
          <p>
            Don&apos;t have an account?{" "}
            <Link to="/signup" className="font-semibold text-[#30205F] hover:underline">
              Create Account
            </Link>
          </p>
          <p>
            <Link to="/" className="text-xs text-[#85808F] hover:text-[#30205F]">
              ← Back to Store
            </Link>
          </p>
        </div>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {apiError && (
          <div
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
          >
            {apiError}
          </div>
        )}
        <FormInput
          id="login-email"
          label="Email Address"
          type="email"
          name="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={formData.email}
          onChange={handleChange}
          error={errors.email}
        />

        <div>
          <FormInput
            id="login-password"
            label="Password"
            type={showPassword ? "text" : "password"}
            name="password"
            autoComplete="current-password"
            placeholder="Enter password"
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
          <div className="mt-2 text-right">
            <Link
              to="/forgot-password"
              className="text-xs font-semibold text-[#60458E] hover:text-[#30205F] hover:underline"
            >
              Forgot password?
            </Link>
          </div>
        </div>

        <Button type="submit" fullWidth size="lg" loading={submitting} className="mt-2">
          Log In
        </Button>
      </form>
    </AuthLayout>
  );
}

export default LoginPage;
