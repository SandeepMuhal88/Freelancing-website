/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowUp, Star, Globe, Shield } from 'lucide-react';

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer 
      id="luxury-footer"
      className="bg-luxury-dark text-white border-t border-white/5 py-16 lg:py-24 px-6 lg:px-16 text-left"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16 pb-16 border-b border-white/5">
          
          {/* Column 1: Identity and Pitch (5 columns) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 rounded-full border border-luxury-gold/50 flex items-center justify-center bg-white/5">
                  <span className="font-serif text-lg text-luxury-gold tracking-widest font-light">L'</span>
                </div>
                <div>
                  <p className="font-serif text-xs uppercase tracking-widest text-[#fbfbf9]/90 font-bold leading-none">
                    L'Horizon Resorts
                  </p>
                  <p className="font-mono text-[8px] uppercase tracking-widest text-luxury-gold/70 leading-none mt-1 font-bold">
                    Luxury Resorts & Reserves
                  </p>
                </div>
              </div>
              <p className="font-sans text-xs sm:text-sm text-[#fbfbf9]/50 font-light leading-relaxed max-w-sm mt-6">
                Designing ultra-private beachfronts, secluded forest properties, and high alpine retreats of absolute safety, privacy, and peace. Trusted by legacy patrons and high society worldwide.
              </p>
            </div>

            <div className="flex items-center space-x-2 text-[#fbfbf9]/35 font-mono text-[9px] tracking-widest">
              <Star size={10} className="text-luxury-gold animate-pulse fill-luxury-gold" />
              <span>CONDÉ NAST GOLD LIST Voted Best Secret Resorts 2024-2026</span>
            </div>
          </div>

          {/* Column 2: Reserves Directories (3 columns) */}
          <div className="lg:col-span-3">
            <h5 className="font-serif text-sm tracking-widest text-white uppercase mb-4 font-semibold">
              Global Reserves
            </h5>
            <ul className="space-y-3 font-sans text-xs text-[#fbfbf9]/60 font-light">
              <li className="hover:text-luxury-gold transition-colors duration-300">
                <span className="font-serif text-luxury-gold">I. </span>L'Horizon Alpine — St. Moritz
              </li>
              <li className="hover:text-luxury-gold transition-colors duration-300">
                <span className="font-serif text-luxury-gold">II. </span>L'Horizon Amalfi — Positano
              </li>
              <li className="hover:text-luxury-gold transition-colors duration-300">
                <span className="font-serif text-luxury-gold">III. </span>L'Horizon Kyoto — Higashiyama
              </li>
              <li className="hover:text-luxury-gold transition-colors duration-300">
                <span className="font-serif text-luxury-gold">IV. </span>L'Horizon Overwater — Maldives
              </li>
              <li className="hover:text-luxury-gold transition-colors duration-300">
                <span className="font-serif text-luxury-gold">V. </span>L'Horizon Palace — Florence
              </li>
            </ul>
          </div>

          {/* Column 3: Custom Links (2 columns) */}
          <div className="lg:col-span-2">
            <h5 className="font-serif text-sm tracking-widest text-white uppercase mb-4 font-semibold">
              Inquiries
            </h5>
            <ul className="space-y-3 font-sans text-xs text-[#fbfbf9]/60 font-light">
              <li className="hover:text-luxury-gold transition-colors"><a href="#projects">Suites Directory</a></li>
              <li className="hover:text-luxury-gold transition-colors"><a href="#expertise">Experiences</a></li>
              <li className="hover:text-luxury-gold transition-colors"><a href="#simulator">Atmosphere</a></li>
              <li className="hover:text-luxury-gold transition-colors"><a href="#contact">Book a Reserve</a></li>
              <li className="hover:text-luxury-gold transition-colors"><a href="#contact">Press Center</a></li>
            </ul>
          </div>

          {/* Column 4: Back to top Trigger (2 columns) */}
          <div className="lg:col-span-2 flex flex-col justify-end items-start md:items-end">
            <button
              onClick={handleScrollToTop}
              className="group flex flex-col items-center space-y-2 text-[#fbfbf9]/40 hover:text-luxury-gold transition-all duration-300 focus:outline-none"
            >
              <div className="p-3.5 rounded-full border border-white/10 group-hover:border-luxury-gold group-hover:-translate-y-1 transition-all duration-300 cursor-pointer">
                <ArrowUp size={16} />
              </div>
              <span className="font-mono text-[9px] tracking-widest uppercase">
                SCROLL TO APEX
              </span>
            </button>
          </div>

        </div>

        {/* Lower footer row */}
        <div className="mt-12 flex flex-col md:flex-row items-center justify-between text-[#fbfbf9]/40 font-mono text-[9px] gap-4">
          <div className="flex flex-wrap items-center gap-6">
            <span>© {currentYear || '2026'} L'HORIZON RESERVES S.A. ALL RIGHTS RESERVED</span>
            <span className="hidden md:inline">•</span>
            <span className="flex items-center space-x-1">
              <Globe size={11} className="text-luxury-gold" />
              <span>MANAGED BY L'HORIZON CENTRAL NETWORK GENÈVE</span>
            </span>
          </div>

          <div className="flex items-center space-x-4">
            <span className="flex items-center space-x-1">
              <Shield size={11} className="text-luxury-gold" />
              <span>SECURED GUEST COMMISSION PRIVILEGES</span>
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
