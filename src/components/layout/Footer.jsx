import {
  FiFacebook,
  FiInstagram,
  FiTwitter,
  FiYoutube,
  FiMail,
  FiPhone,
  FiMapPin,
} from "react-icons/fi";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="w-full shrink-0 bg-slate-900 text-white">
      <div className="mx-auto w-full max-w-7xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">

          {/* Logo / About */}
          <div>
            <h2 className="text-3xl font-black text-pink-400">
              KidsNest
            </h2>

            <p className="mt-4 leading-7 text-slate-300">
              Premium online marketplace for babies and kids from newborn
              to 10 years. Safe, stylish and affordable products.
            </p>

            {/* Social Icons */}
            <div className="mt-6 flex gap-4 text-2xl">
              <FiFacebook
                className="cursor-pointer transition hover:text-pink-400"
              />

              <FiInstagram
                className="cursor-pointer transition hover:text-pink-400"
              />

              <FiTwitter
                className="cursor-pointer transition hover:text-pink-400"
              />

              <FiYoutube
                className="cursor-pointer transition hover:text-pink-400"
              />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 text-xl font-bold">
              Quick Links
            </h3>

            <ul className="space-y-3 text-slate-300">
              <li>
                <Link
                  to="/"
                  className="transition hover:text-pink-400"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/shop"
                  className="transition hover:text-pink-400"
                >
                  Shop
                </Link>
              </li>

              <li>
                <Link
                  to="/wishlist"
                  className="transition hover:text-pink-400"
                >
                  Wishlist
                </Link>
              </li>

              <li>
                <Link
                  to="/cart"
                  className="transition hover:text-pink-400"
                >
                  Cart
                </Link>
              </li>

              <li>
                <Link
                  to="/contact"
                  className="transition hover:text-pink-400"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="mb-5 text-xl font-bold">
              Categories
            </h3>

            <ul className="space-y-3 text-slate-300">
              <li>Baby Clothing</li>
              <li>Toys</li>
              <li>School Essentials</li>
              <li>Footwear</li>
              <li>Baby Care</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-5 text-xl font-bold">
              Contact
            </h3>

            <div className="space-y-4 text-slate-300">

              <p className="flex items-center gap-3">
                <FiMapPin />
                <span>Bathinda, Punjab</span>
              </p>

              <p className="flex items-center gap-3">
                <FiPhone />
                <span>+91 9263****15</span>
              </p>

              <p className="flex items-center gap-3">
                <FiMail />
                <span>support@kidsnest.com</span>
              </p>

            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-10 border-t border-slate-700 pt-6 text-center text-slate-400">
          © 2026 KidsNest. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;