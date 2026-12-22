import { Link } from "react-router-dom";
import { FiCreditCard, FiHeart, FiPackage, FiSettings } from "react-icons/fi";

function AccountPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-7">
          <div className="rounded-[2rem] border border-pink-100 bg-white p-8 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-pink-500">My Account</p>
            <h1 className="mt-4 text-4xl font-black text-slate-900">Welcome back, Anna</h1>
            <p className="mt-4 max-w-3xl text-slate-600">
              Manage your orders, save favorites and keep your profile details up to date.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <Link to="/orders" className="rounded-[2rem] border border-pink-100 bg-white p-6 shadow-sm transition hover:shadow-md">
              <div className="flex items-center gap-4 text-pink-600">
                <FiPackage size={24} />
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.35em] text-pink-500">Orders</p>
                  <h2 className="mt-3 text-2xl font-black text-slate-900">3 Completed</h2>
                </div>
              </div>
            </Link>

            <Link to="/wishlist" className="rounded-[2rem] border border-pink-100 bg-white p-6 shadow-sm transition hover:shadow-md">
              <div className="flex items-center gap-4 text-pink-600">
                <FiHeart size={24} />
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.35em] text-pink-500">Wishlist</p>
                  <h2 className="mt-3 text-2xl font-black text-slate-900">Save favorites</h2>
                </div>
              </div>
            </Link>

            <Link to="/checkout" className="rounded-[2rem] border border-pink-100 bg-white p-6 shadow-sm transition hover:shadow-md">
              <div className="flex items-center gap-4 text-pink-600">
                <FiCreditCard size={24} />
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.35em] text-pink-500">Checkout</p>
                  <h2 className="mt-3 text-2xl font-black text-slate-900">Secure flow</h2>
                </div>
              </div>
            </Link>

            <Link to="/account" className="rounded-[2rem] border border-pink-100 bg-white p-6 shadow-sm transition hover:shadow-md">
              <div className="flex items-center gap-4 text-pink-600">
                <FiSettings size={24} />
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.35em] text-pink-500">Profile</p>
                  <h2 className="mt-3 text-2xl font-black text-slate-900">Personal info</h2>
                </div>
              </div>
            </Link>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[2rem] border border-pink-100 bg-white p-8 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-pink-500">Account details</p>
            <div className="mt-6 space-y-4 text-slate-600">
              <div>
                <p className="text-sm font-semibold text-slate-900">Name</p>
                <p>Anna Sharma</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900">Email</p>
                <p>anna.sharma@example.com</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900">Phone</p>
                <p>+91 98765 43210</p>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-pink-100 bg-white p-8 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-pink-500">Preferences</p>
            <ul className="mt-6 space-y-3 text-slate-600">
              <li className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4">
                <p className="font-semibold text-slate-900">Email updates</p>
                <p className="text-sm">Receive new arrival alerts and offers.</p>
              </li>
              <li className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4">
                <p className="font-semibold text-slate-900">Order notifications</p>
                <p className="text-sm">Track your orders in real-time.</p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AccountPage;
