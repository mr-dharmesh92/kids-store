import {
  FiFacebook,
  FiInstagram,
  FiYoutube,
  FiMail,
  FiPhone,
  FiMapPin,
} from "react-icons/fi";
import { Link } from "react-router-dom";
import { STORE_INFO } from "../../config/store";
import { DELIVERY_SUMMARY } from "../../utils/pricing";

function Footer() {
  return (
    <footer className="w-full shrink-0 bg-espresso text-sand">
      <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link to="/" className="font-display text-3xl font-bold text-white">
              {STORE_INFO.name}
            </Link>
            <p className="mt-4 text-sm leading-7 text-sand/80">
              Soft everyday clothing, cozy winter wear, footwear, and caps for
              newborns to 4-year-olds. {DELIVERY_SUMMARY}.
            </p>
            <div className="mt-5 flex gap-3">
              {[
                { label: "Instagram (coming soon)", Icon: FiInstagram },
                { label: "Facebook (coming soon)", Icon: FiFacebook },
                { label: "YouTube (coming soon)", Icon: FiYoutube },
              ].map((social) => (
                <a
                  key={social.label}
                  href="#footer-social"
                  onClick={(e) => e.preventDefault()}
                  aria-label={social.label}
                  title={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-sand/20 text-sand/80 transition hover:border-white hover:text-white"
                >
                  <social.Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-base font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-sand/80">
              <li>
                <Link to="/" className="transition hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/shop" className="transition hover:text-white">
                  Shop All
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="transition hover:text-white">
                  Wishlist
                </Link>
              </li>
              <li>
                <Link to="/cart" className="transition hover:text-white">
                  Cart
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Collections */}
          <div>
            <h3 className="mb-4 text-base font-bold uppercase tracking-wider text-white">
              Collections
            </h3>
            <ul className="space-y-2.5 text-sm text-sand/80">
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
                <Link to="/category/accessories" className="transition hover:text-white">
                  Accessories
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Winter+Wear" className="transition hover:text-white">
                  Winter Wear
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-base font-bold uppercase tracking-wider text-white">
              Contact
            </h3>
            <div className="space-y-3 text-sm text-sand/80">
              <p className="flex items-start gap-3">
                <FiMapPin className="mt-1 shrink-0 text-taupe-deep" />
                <span>{STORE_INFO.location}</span>
              </p>
              <p className="flex items-center gap-3">
                <FiPhone className="shrink-0 text-taupe-deep" />
                <span>{STORE_INFO.phone}</span>
              </p>
              <p className="flex items-center gap-3">
                <FiMail className="shrink-0 text-taupe-deep" />
                <a
                  href={`mailto:${STORE_INFO.email}`}
                  className="transition hover:text-white"
                >
                  {STORE_INFO.email}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-sand/15 pt-6 text-center text-xs text-sand/70">
          © {STORE_INFO.copyrightYear} {STORE_INFO.name}. Policy pages
          (Privacy, Terms, Shipping &amp; Returns) will be added in Phase 7.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
