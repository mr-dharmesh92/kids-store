import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiRefreshCw, FiShield, FiTruck } from "react-icons/fi";
import { FREE_SHIPPING_THRESHOLD } from "../../utils/pricing";

function BotanicalDecor({ className = "" }) {
  return (
    <svg
      viewBox="0 0 180 260"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M90 250C92 185 88 125 60 30"
        stroke="#A58BCB"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M78 190C50 176 32 155 24 134C48 136 68 152 80 176"
        stroke="#A58BCB"
        strokeWidth="1.3"
        fill="#A58BCB"
        fillOpacity="0.14"
      />
      <path
        d="M84 150C114 136 136 116 146 92C120 96 98 112 84 138"
        stroke="#A58BCB"
        strokeWidth="1.3"
        fill="#A58BCB"
        fillOpacity="0.14"
      />
      <path
        d="M74 114C48 100 32 82 26 62C48 66 66 80 76 102"
        stroke="#60458E"
        strokeOpacity="0.45"
        strokeWidth="1.3"
        fill="#60458E"
        fillOpacity="0.08"
      />
      <path
        d="M72 78C96 64 112 46 120 26C98 30 82 44 72 68"
        stroke="#60458E"
        strokeOpacity="0.45"
        strokeWidth="1.3"
        fill="#60458E"
        fillOpacity="0.08"
      />
    </svg>
  );
}

function HeroSection() {
  return (
    <section
      aria-label="Little Styles, Big Smiles"
      className="relative overflow-hidden border-b border-[#E9E5EF] bg-[#EAE4F5]"
    >
      {/* Subtle botanical accents */}
      <BotanicalDecor className="pointer-events-none absolute -left-8 bottom-0 h-56 w-40 opacity-45 sm:h-72 sm:w-52" />
      <BotanicalDecor className="pointer-events-none absolute -right-10 -top-6 h-56 w-40 rotate-180 opacity-35 sm:h-72 sm:w-52" />

      <div className="relative mx-auto max-w-[1400px] px-4 py-10 sm:px-6 sm:py-14 lg:px-10 lg:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
          {/* Left Copy */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <span className="inline-flex items-center rounded-full border border-[#A58BCB]/45 bg-white/85 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#60458E]">
              Seasonal Collection
            </span>

            <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-[#30205F] sm:text-5xl xl:text-[62px]">
              Little Styles, Big Smiles
            </h1>

            <p className="mt-5 max-w-lg text-base leading-7 text-[#24202D]/80 sm:text-lg">
              Discover thoughtfully curated clothing and everyday essentials for
              your little ones.
            </p>

            {/* Buttons */}
            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link
                to="/shop"
                className="rounded-full bg-[#30205F] px-7 py-3 text-xs font-bold uppercase tracking-[0.16em] text-white shadow-sm transition hover:bg-[#60458E]"
              >
                Shop Now
              </Link>

              <a
                href="#collections"
                className="rounded-full border border-[#30205F] bg-white/80 px-7 py-3 text-xs font-bold uppercase tracking-[0.16em] text-[#30205F] transition hover:bg-[#30205F] hover:text-white"
              >
                Explore Collection
              </a>
            </div>

            {/* 3 Shopping Benefits */}
            <div className="mt-10 grid max-w-xl grid-cols-1 gap-4 border-t border-[#A58BCB]/30 pt-6 sm:grid-cols-3">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#60458E] shadow-xs">
                  <FiTruck size={16} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-bold text-[#24202D]">
                    Free Shipping
                  </p>
                  <p className="text-[11px] text-[#85808F]">
                    Above ₹{FREE_SHIPPING_THRESHOLD}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#60458E] shadow-xs">
                  <FiRefreshCw size={16} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-bold text-[#24202D]">
                    Easy Returns
                  </p>
                  <p className="text-[11px] text-[#85808F]">
                    Simple exchanges
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#60458E] shadow-xs">
                  <FiShield size={16} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-bold text-[#24202D]">
                    Secure Shopping
                  </p>
                  <p className="text-[11px] text-[#85808F]">
                    COD &amp; online
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Editorial Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: "easeOut", delay: 0.05 }}
            className="mx-auto w-full max-w-[460px] lg:ml-auto lg:max-w-none"
          >
            <div className="overflow-hidden rounded-2xl border border-white/80 bg-white/65 p-2.5 shadow-[0_22px_54px_rgba(48,32,95,0.13)]">
              <img
                src="/images/hero-lavender.webp"
                alt="Child wearing soft lavender-cream knit sweater, cream linen trousers, and minimal sneakers"
                fetchPriority="high"
                decoding="async"
                width={640}
                height={760}
                className="aspect-[4/5] max-h-[500px] w-full rounded-[1.5rem] object-cover object-top"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
