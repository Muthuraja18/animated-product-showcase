import { ArrowRight, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-950 border-t border-white/5 text-gray-400 py-16 px-6 md:px-12 relative z-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand Column */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-orange-400 to-pink-500 flex items-center justify-center">
              <svg
                className="w-5 h-5 text-white"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
              </svg>
            </div>
            <span className="text-lg font-bold text-white tracking-tight">
              Nano Banana
            </span>
          </div>
          <p className="text-sm text-gray-500 leading-relaxed max-w-xs mt-2">
            Pioneering the future of freshness with HPP-treated, organic cold-pressed juices designed to energize.
          </p>
          <span className="text-xs text-gray-600 mt-4">
            © {new Date().getFullYear()} Nano Banana. All rights reserved.
          </span>
        </div>

        {/* Shop Links */}
        <div>
          <h4 className="text-white font-semibold text-sm tracking-wider uppercase mb-6">Shop Flavors</h4>
          <ul className="flex flex-col gap-3 text-sm">
            <li>
              <a href="#mango" className="hover:text-white transition-colors">Cream Mango</a>
            </li>
            <li>
              <a href="#chocolate" className="hover:text-white transition-colors">Dutch Chocolate</a>
            </li>
            <li>
              <a href="#pomegranate" className="hover:text-white transition-colors">Ruby Pomegranate</a>
            </li>
            <li>
              <span className="text-gray-600 cursor-not-allowed">Variety Pack (Soon)</span>
            </li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h4 className="text-white font-semibold text-sm tracking-wider uppercase mb-6">Support & Info</h4>
          <ul className="flex flex-col gap-3 text-sm">
            <li>
              <a href="#details" className="hover:text-white transition-colors">Our Process</a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">FAQs</a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </li>
          </ul>
        </div>

        {/* Newsletter Signup */}
        <div>
          <h4 className="text-white font-semibold text-sm tracking-wider uppercase mb-6">Stay Fresh</h4>
          <p className="text-sm text-gray-500 mb-4 leading-relaxed">
            Subscribe to receive flavor launches, exclusive discounts, and health tips.
          </p>
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full bg-white/5 border border-white/10 rounded-lg py-2 pl-10 pr-4 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-orange-500/50 transition-colors"
              />
            </div>
            <button
              type="button"
              className="bg-white/10 hover:bg-orange-500 hover:text-white text-white p-2.5 rounded-lg border border-white/10 hover:border-orange-500 transition-all duration-300 group cursor-pointer"
            >
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
