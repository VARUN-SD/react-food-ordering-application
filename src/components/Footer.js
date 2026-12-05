
import { Link } from "react-router";

const Footer = () => {
  return (
    <footer className="bg-stone-900 text-white mt-12">
      <div className="max-w-7xl mx-auto px-6 py-12">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand Section */}
          <div>
            <h2 className="text-3xl font-bold text-amber-400 mb-4">
              The Local Craft Food.
            </h2>
            <p className="text-stone-400 text-sm leading-6">
              Delicious food, delivered to your doorstep.
              Your cravings, our priority!
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">
              Quick Links
            </h3>
            <ul className="space-y-3 text-stone-400 text-sm">
              <li>
                <Link to="/" className="hover:text-amber-400 transition">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-amber-400 transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-amber-400 transition">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/cart" className="hover:text-amber-400 transition">
                  Cart
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4">
              Contact Us
            </h3>
            <p className="text-stone-400 text-sm leading-6">
              Have questions or feedback?
              We'd love to hear from you.
            </p>
            <p className="text-amber-400 text-sm mt-3">
              support@foodie.com
            </p>
          </div>

          {/* Social Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4">
              Follow Us
            </h3>
            <p className="text-stone-400 text-sm mb-4">
              Stay connected with us on social media.
            </p>
            <div className="flex gap-4 text-sm">
              <a href="https://www.facebook.com/"
                target="_blank"
                rel="noreferrer"
                className="text-stone-400 hover:text-amber-400 transition">
                Facebook
              </a>
              <a href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                className="text-stone-400 hover:text-amber-400 transition">
                Instagram
              </a>
            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="border-t border-stone-700 mt-10 pt-6 text-center">
          <p className="text-stone-500 text-sm">
            © {new Date().getFullYear()} The Local Craft Food.
            All rights reserved.
          </p>
        </div>
    
      </div>
    </footer>
  );
};

export default Footer;
