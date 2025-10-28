import { Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About Section */}
          <div>
            <h3 className="text-xl font-bold text-white mb-4">VIP Environmental Research</h3>
            <p className="text-stone-400 text-sm mb-4">
              Advancing environmental science through innovative AI and machine learning research
              at Georgia Institute of Technology.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <Link
                to="/"
                className="block text-stone-400 hover:text-emerald-400 transition-colors text-sm"
              >
                Home
              </Link>
              <Link
                to="/about"
                className="block text-stone-400 hover:text-emerald-400 transition-colors text-sm"
              >
                About
              </Link>
              <Link
                to="/team"
                className="block text-stone-400 hover:text-emerald-400 transition-colors text-sm"
              >
                Team
              </Link>
              <Link
                to="/publications"
                className="block text-stone-400 hover:text-emerald-400 transition-colors text-sm"
              >
                Publications
              </Link>
              <Link
                to="/contact"
                className="block text-stone-400 hover:text-emerald-400 transition-colors text-sm"
              >
                Contact
              </Link>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Contact</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-2 text-sm">
                <MapPin className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                <span className="text-stone-400">
                  Klaus Advanced Computing Building<br />
                  Georgia Institute of Technology<br />
                  Atlanta, GA 30332
                </span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Mail className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <a
                  href="mailto:vip-team@gatech.edu"
                  className="text-stone-400 hover:text-emerald-400 transition-colors"
                >
                  vip-team@gatech.edu
                </a>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Phone className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <a
                  href="tel:+14043851234"
                  className="text-stone-400 hover:text-emerald-400 transition-colors"
                >
                  (404) 385-1234
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-stone-800 pt-8">
          <p className="text-center text-stone-500 text-sm">
            &copy; {new Date().getFullYear()} VIP Environmental Research Team, Georgia Institute of Technology. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
