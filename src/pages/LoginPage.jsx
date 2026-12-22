import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiEye, FiEyeOff } from "react-icons/fi";
import toast from "react-hot-toast";

function LoginPage() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      toast.error("Please fill all fields");
      return;
    }

    // Backend API yaha connect hogi
    toast.success("Login Successful");

    navigate("/");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-pink-50 px-4">

      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl">

        <h1 className="mb-2 text-center text-4xl font-black">
          Welcome Back 👋
        </h1>

        <p className="mb-8 text-center text-slate-500">
          Login to your KidsNest account
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label className="mb-2 block font-semibold">
              Email
            </label>

            <input
              type="email"
              name="email"
              placeholder="Enter Email"
              value={formData.email}
              onChange={handleChange}
              className="w-full rounded-xl border p-3 outline-none focus:border-pink-500"
            />
          </div>

          <div>

            <label className="mb-2 block font-semibold">
              Password
            </label>

            <div className="relative">

              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Enter Password"
                value={formData.password}
                onChange={handleChange}
                className="w-full rounded-xl border p-3 pr-12 outline-none focus:border-pink-500"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-4"
              >
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </button>

            </div>

          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-gradient-to-r from-pink-500 to-fuchsia-500 py-3 font-bold text-white"
          >
            Login
          </button>

        </form>

        <p className="mt-6 text-center">

          Don't have an account?

          <Link
            to="/signup"
            className="ml-2 font-bold text-pink-600"
          >
            Sign Up
          </Link>

        </p>

      </div>

    </div>
  );
}

export default LoginPage;