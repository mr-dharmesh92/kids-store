import { Link } from "react-router-dom";
import { FiRefreshCw, FiShield, FiTruck } from "react-icons/fi";
import { FREE_SHIPPING_THRESHOLD } from "../../utils/pricing";

function AuthLayout({ title, subtitle, demoNotice, children, footer }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#FAF9FC] px-4 py-10 sm:px-6">
      <div className="grid w-full max-w-4xl overflow-hidden rounded-2xl border border-[#E9E5EF] bg-white shadow-[0_24px_60px_rgba(48,32,95,0.08)] lg:grid-cols-[0.95fr_1.05fr]">
        {/* Left Brand Panel (Desktop) */}
        <div className="hidden flex-col justify-between bg-[#30205F] p-10 text-white lg:flex">
          <div>
            <Link to="/" className="inline-flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAE4F5] font-display text-xl font-bold text-[#30205F]">
                K
              </span>
              <div>
                <span className="block font-display text-2xl font-bold text-white">
                  KidsNest
                </span>
                <span className="block text-[10px] font-medium uppercase tracking-[0.22em] text-[#EAE4F5]/75">
                  Luxury Kids
                </span>
              </div>
            </Link>

            <h2 className="mt-10 font-display text-3xl font-semibold leading-snug text-white">
              Little Styles, Big Smiles
            </h2>
            <p className="mt-3 text-sm leading-6 text-[#EAE4F5]/80">
              Soft everyday clothing, warm winter knits, soft-sole footwear, and
              accessories curated for newborns through 4-year-olds.
            </p>
          </div>

          <ul className="space-y-3 border-t border-[#A58BCB]/25 pt-6 text-xs text-[#EAE4F5]/85">
            <li className="flex items-center gap-2.5">
              <FiTruck className="shrink-0 text-[#A58BCB]" size={15} />
              Free shipping above ₹{FREE_SHIPPING_THRESHOLD}
            </li>
            <li className="flex items-center gap-2.5">
              <FiRefreshCw className="shrink-0 text-[#A58BCB]" size={15} />
              Easy returns &amp; size exchanges
            </li>
            <li className="flex items-center gap-2.5">
              <FiShield className="shrink-0 text-[#A58BCB]" size={15} />
              Secure checkout (Razorpay connects in Phase 4)
            </li>
          </ul>
        </div>

        {/* Right Form Panel */}
        <div className="p-6 sm:p-10">
          <Link
            to="/"
            className="mb-6 flex items-center justify-center gap-2.5 lg:hidden"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#30205F] font-display text-lg font-bold text-white">
              K
            </span>
            <span className="font-display text-2xl font-bold text-[#30205F]">
              KidsNest
            </span>
          </Link>

          <div className="text-center lg:text-left">
            <h1 className="font-display text-3xl font-semibold text-[#30205F]">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-2 text-sm text-[#85808F]">{subtitle}</p>
            )}
          </div>

          {demoNotice && (
            <p className="mt-5 rounded-xl border border-[#E9E5EF] bg-[#EAE4F5]/65 px-3.5 py-2.5 text-xs font-medium text-[#30205F]">
              {demoNotice}
            </p>
          )}

          <div className="mt-6">{children}</div>

          {footer && (
            <div className="mt-6 border-t border-[#E9E5EF] pt-5 text-center text-sm text-[#85808F]">
              {footer}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AuthLayout;
