import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiEye, FiEyeOff } from "react-icons/fi";
import toast from "react-hot-toast";

function LoginPage() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.email.trim() || !formData.password) {
      toast.error("Please fill all fields.");
      return;
    }
    toast.success("Demo preview: real authentication connects in Phase 4.");
    navigate("/");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-cream px-4 py-12">
      <div className="w-full max-w-md rounded-3xl border border-taupe bg-white p-8 shadow-sm">
        <Link to="/" className="mb-6 flex items-center justify-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand font-display text-lg font-bold text-white">
            K
          </span>
          <span className="font-display text-2xl font-bold text-brand">
            KidsNest
          </span>
        </Link>

        <h1 className="text-center text-3xl font-bold text-ink">
          Welcome Back
        </h1>
        <p className="mb-7 mt-2 text-center text-sm text-muted">
          Sign in to your KidsNest account
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="login-email" className="mb-1.5 block text-sm font-semibold text-ink">
              Email
            </label>
            <input
              id="login-email"
              type="email"
              name="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              className="w-full rounded-xl border border-taupe px-4 py-3 text-sm outline-none focus:border-brand"
            />
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label htmlFor="login-password" className="text-sm font-semibold text-ink">
                Password
              </label>
              <Link
                to="/forgot-password"
                className="text-xs font-semibold text-brand hover:underline"
              >
                Forgot password?
              </Link>
            </div>

            <div className="relative">
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Enter password"
                value={formData.password}
                onChange={handleChange}
                className="w-full rounded-xl border border-taupe px-4 py-3 pr-12 text-sm outline-none focus:border-brand"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-muted hover:text-brand"
              >
                {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-full bg-brand py-3 text-sm font-semibold text-white transition hover:bg-brand-hover"
          >
            Log In
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-muted">
          Don&apos;t have an account?{" "}
          <Link to="/signup" className="font-semibold text-brand hover:underline">
            Sign Up
          </Link>
        </p>

        <p className="mt-3 text-center">
          <Link to="/" className="text-xs text-muted hover:text-brand">
            ← Back to Store
          </Link>
        </p>
      </div>
    </div>
  );
}

export default LoginPage;
