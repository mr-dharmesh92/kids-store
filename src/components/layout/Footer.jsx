import { useState } from "react";
import { FiMail, FiPhone, FiMapPin, FiSend } from "react-icons/fi";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { api, getApiErrorMessage } from "../../services/api";
import { STORE_INFO } from "../../config/store";
import { DELIVERY_SUMMARY } from "../../utils/pricing";

function Footer() {
  const [email, setEmail] = useState("");
  const [notice, setNotice] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      toast.error("Please enter a valid email address.");
      return;
    }
    setSubmitting(true);
    try {
      await api.post("/newsletter/subscribe", {
        email: email.trim(),
        consent: true,
      });
      setNotice("Subscribed to KidsNest updates.");
      toast.success("Subscribed!");
      setEmail("");
    } catch (err) {
      const msg = getApiErrorMessage(
        err,
        "Backend offline — email was not saved."
      );
      setNotice(msg);
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer className="w-full shrink-0 border-t border-[#E9E5EF] bg-[#30205F] text-[#EAE4F5]">
      <div className="mx-auto w-full max-w-[1400px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAE4F5] font-display text-lg font-bold text-[#30205F]">
                K
              </span>
              <span className="font-display text-2xl font-bold text-white">
                {STORE_INFO.name}
              </span>
            </Link>
            <p className="mt-4 text-sm leading-7 text-[#EAE4F5]/80">
              Thoughtfully curated clothing and everyday essentials for ages
              0–4 years. {DELIVERY_SUMMARY}.
            </p>
            <p className="mt-4 rounded-xl border border-[#A58BCB]/25 bg-white/5 px-3 py-2 text-xs text-[#EAE4F5]/75">
              Social links (Instagram &amp; Google Business Profile) will be
              added once configured by the store owner.
            </p>
          </div>

          {/* Shopping Categories */}
          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-white">
              Shopping Categories
            </h3>
            <ul className="space-y-2.5 text-sm text-[#EAE4F5]/80">
              <li>
                <Link to="/shop" className="transition hover:text-white">
                  All Products
                </Link>
              </li>
              <li>
                <Link to="/category/boys" className="transition hover:text-white">
                  Boys Collection
                </Link>
              </li>
              <li>
                <Link to="/category/girls" className="transition hover:text-white">
                  Girls Collection
                </Link>
              </li>
              <li>
                <Link to="/category/baby" className="transition hover:text-white">
                  Baby (0–12 Months)
                </Link>
              </li>
              <li>
                <Link to="/category/footwear" className="transition hover:text-white">
                  Footwear
                </Link>
              </li>
              <li>
                <Link to="/category/innerwear" className="transition hover:text-white">
                  Innerwear (Coming Soon)
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Support & Contact */}
          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-white">
              Customer Support
            </h3>
            <ul className="space-y-2.5 text-sm text-[#EAE4F5]/80">
              <li>
                <Link to="/about" className="transition hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition hover:text-white">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/brands" className="transition hover:text-white">
                  Brands
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="transition hover:text-white">
                  Wishlist
                </Link>
              </li>
              <li>
                <Link to="/cart" className="transition hover:text-white">
                  Shopping Bag
                </Link>
              </li>
            </ul>
            <div className="mt-5 space-y-2 text-xs text-[#EAE4F5]/80">
              <p className="flex items-center gap-2">
                <FiMapPin size={13} className="shrink-0 text-[#A58BCB]" aria-hidden="true" />
                <span>{STORE_INFO.location}</span>
              </p>
              <p className="flex items-center gap-2">
                <FiPhone size={13} className="shrink-0 text-[#A58BCB]" aria-hidden="true" />
                <span>{STORE_INFO.phone}</span>
              </p>
              <p className="flex items-center gap-2">
                <FiMail size={13} className="shrink-0 text-[#A58BCB]" aria-hidden="true" />
                <a href={`mailto:${STORE_INFO.email}`} className="hover:text-white">
                  {STORE_INFO.email}
                </a>
              </p>
            </div>
          </div>

          {/* Newsletter (clearly labeled demo) */}
          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-white">
              Newsletter <span className="text-[#A58BCB]">(Demo)</span>
            </h3>
            <p className="text-sm leading-6 text-[#EAE4F5]/80">
              Preview our newsletter form. Emails are not stored or sent until
              the backend mailing service is connected.
            </p>
            <form onSubmit={handleSubscribe} noValidate className="mt-4">
              <label htmlFor="footer-newsletter" className="sr-only">
                Email address
              </label>
              <div className="flex overflow-hidden rounded-full border border-[#A58BCB]/40 bg-white/10 p-1 focus-within:border-[#EAE4F5]">
                <input
                  id="footer-newsletter"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (notice) setNotice("");
                  }}
                  placeholder="Enter your email"
                  className="min-w-0 flex-1 bg-transparent px-3.5 py-2 text-sm text-white outline-none placeholder:text-[#EAE4F5]/60"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  aria-label="Subscribe to newsletter"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EAE4F5] text-[#30205F] transition hover:bg-white disabled:opacity-50"
                >
                  <FiSend size={15} />
                </button>
              </div>
              {notice && (
                <p role="status" className="mt-2 text-xs text-[#EAE4F5]/90">
                  {notice}
                </p>
              )}
            </form>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[#A58BCB]/25 pt-6 text-xs text-[#EAE4F5]/75 sm:flex-row">
          <p>
            © {STORE_INFO.copyrightYear} {STORE_INFO.name}. All rights reserved.
          </p>
          <p>Policy pages (Privacy, Terms, Shipping, Returns) coming in Phase 7.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
