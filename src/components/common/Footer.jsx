import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Compass, Bookmark, Globe } from 'lucide-react';

export function Footer() {
  const [country, setCountry] = useState('United States (USD $)');

  const handleCountryChange = (e) => {
    setCountry(e.target.value);
  };

  return (
    <footer className="bg-white dark:bg-stone-900 border-t border-stone-150 dark:border-stone-850 pt-16 pb-8 font-sans transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top 4-Column Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          
          {/* Column 1: Logo & Brand details */}
          <div className="col-span-2 md:col-span-1 space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <img src="/shopease-logo.png" alt="ShopEase Logo" className="w-6 h-6 object-contain" />
              <span className="font-serif italic font-bold text-lg tracking-widest text-stone-950 dark:text-stone-50">
                MAISON
              </span>
            </Link>
            <p className="text-xs leading-relaxed text-stone-500 dark:text-stone-400 max-w-[200px]">
              Elevated, editorial retail brand representing the art of dressing well. Curated minimalist design for modern life.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-4 text-stone-450 dark:text-stone-500">
              <a href="#" className="hover:text-amber-500 transition-colors" aria-label="Maison on Instagram">
                <svg className="w-4.5 h-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              <a href="#" className="hover:text-amber-500 transition-colors" aria-label="Maison on Twitter">
                <svg className="w-4.5 h-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
                  <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
                </svg>
              </a>
              <a href="#" className="hover:text-amber-500 transition-colors" aria-label="Maison on Pinterest">
                <Bookmark className="w-4.5 h-4.5" />
              </a>
              <a href="#" className="hover:text-amber-500 transition-colors" aria-label="Maison on TikTok">
                <Compass className="w-4.5 h-4.5" />
              </a>
            </div>
          </div>

          {/* Column 2: Shop links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-stone-950 dark:text-stone-100 uppercase tracking-widest">
              Shop
            </h4>
            <ul className="space-y-2 text-xs font-semibold text-stone-550 dark:text-stone-400">
              <li>
                <Link to="/products" className="hover:text-amber-500 transition-colors">All Products</Link>
              </li>
              <li>
                <Link to="/products?tags=new" className="hover:text-amber-500 transition-colors">New Arrivals</Link>
              </li>
              <li>
                <Link to="/products?tags=sale" className="hover:text-amber-500 transition-colors">Sale</Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-amber-500 transition-colors">Brands</Link>
              </li>
              <li>
                <a href="#" className="hover:text-amber-500 transition-colors">Gift Cards</a>
              </li>
            </ul>
          </div>

          {/* Column 3: Help links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-stone-950 dark:text-stone-100 uppercase tracking-widest">
              Help
            </h4>
            <ul className="space-y-2 text-xs font-semibold text-stone-550 dark:text-stone-400">
              <li>
                <a href="#" className="hover:text-amber-500 transition-colors">FAQ</a>
              </li>
              <li>
                <a href="#" className="hover:text-amber-500 transition-colors">Shipping</a>
              </li>
              <li>
                <a href="#" className="hover:text-amber-500 transition-colors">Returns & Exchanges</a>
              </li>
              <li>
                <a href="#" className="hover:text-amber-500 transition-colors">Size Guide</a>
              </li>
              <li>
                <a href="#" className="hover:text-amber-500 transition-colors">Contact Us</a>
              </li>
            </ul>
          </div>

          {/* Column 4: Company links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-stone-950 dark:text-stone-100 uppercase tracking-widest">
              Company
            </h4>
            <ul className="space-y-2 text-xs font-semibold text-stone-550 dark:text-stone-400">
              <li>
                <a href="#" className="hover:text-amber-500 transition-colors">About Us</a>
              </li>
              <li>
                <a href="#" className="hover:text-amber-500 transition-colors">Sustainability</a>
              </li>
              <li>
                <a href="#" className="hover:text-amber-500 transition-colors">Careers</a>
              </li>
              <li>
                <a href="#" className="hover:text-amber-500 transition-colors">Press</a>
              </li>
              <li>
                <a href="#" className="hover:text-amber-500 transition-colors">Affiliates</a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom divider */}
        <div className="border-t border-stone-150 dark:border-stone-850 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Legal / Copyright */}
          <div className="flex flex-col md:flex-row items-center gap-4 text-[11px] font-semibold text-stone-500 dark:text-stone-400">
            <span>© 2026 Maison Store. All rights reserved.</span>
            <div className="flex gap-3">
              <a href="#" className="hover:text-amber-500 transition-colors">Privacy Policy</a>
              <span>•</span>
              <a href="#" className="hover:text-amber-500 transition-colors">Terms of Use</a>
              <span>•</span>
              <a href="#" className="hover:text-amber-500 transition-colors">Cookie Settings</a>
            </div>
          </div>

          {/* Country Selector Dropdown */}
          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4 text-stone-400" />
            <select
              value={country}
              onChange={handleCountryChange}
              className="bg-transparent text-xs font-semibold text-stone-600 dark:text-stone-300 focus:outline-none cursor-pointer hover:text-amber-500 transition-colors border border-stone-200 dark:border-stone-800 rounded px-2.5 py-1 bg-stone-50 dark:bg-stone-900"
            >
              <option value="United States (USD $)">United States (USD $)</option>
              <option value="United Kingdom (GBP £)">United Kingdom (GBP £)</option>
              <option value="Canada (CAD $)">Canada (CAD $)</option>
              <option value="France (EUR €)">France (EUR €)</option>
              <option value="Japan (JPY ¥)">Japan (JPY ¥)</option>
            </select>
          </div>

        </div>

      </div>
    </footer>
  );
}
