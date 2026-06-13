/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowUp, Star, Globe, Shield, Crown, Diamond } from 'lucide-react';

export default function Footer() {
  const handleScrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="luxury-footer"
      className="border-t border-[rgba(184,144,42,0.20)] py-16 lg:py-24 px-6 lg:px-16 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #f3e9d2 0%, #ece0c8 100%)' }}
    >
      <div className="absolute top-0 left-1/4 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(184,144,42,0.06) 0%, transparent 70%)' }} />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Top Ornamental Divider */}
        <div className="flex items-center gap-4 mb-16">
          <div className="flex-1 h-[1px]" style={{ background: 'linear-gradient(90deg, transparent, rgba(184,144,42,0.55))' }} />
          <div className="flex items-center space-x-3">
            <Diamond size={10} className="text-[#b8902a]" />
            <Crown size={18} className="text-[#b8902a]" />
            <Diamond size={10} className="text-[#b8902a]" />
          </div>
          <div className="flex-1 h-[1px]" style={{ background: 'linear-gradient(90deg, rgba(184,144,42,0.55), transparent)' }} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16 pb-16">
          {/* Identity */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 rounded-full border border-[rgba(184,144,42,0.40)] flex items-center justify-center bg-[rgba(184,144,42,0.10)] gold-glow">
                  <Crown size={20} className="text-[#b8902a]" />
                </div>
                <div>
                  <p className="font-cinzel text-sm uppercase tracking-[0.25em] text-[#3d2415] font-bold leading-none">L'Horizon Resorts</p>
                  <p className="font-garamond text-sm italic text-[#b8902a] leading-none mt-1">Royal Reserves & Sanctuaries</p>
                </div>
              </div>
              <p className="font-garamond text-base text-[rgba(61,36,21,0.55)] font-light leading-relaxed max-w-sm italic">
                Designing ultra-private beachfronts, secluded forest properties, and high alpine retreats of absolute safety, privacy, and peace.
              </p>
            </div>
            <div className="flex items-center space-x-2 text-[rgba(61,36,21,0.35)] font-mono text-[9px] tracking-widest">
              <Star size={10} className="text-[#b8902a] fill-[#b8902a] sparkle-dot" />
              <span>CONDÉ NAST GOLD LIST — Best Secret Resorts 2024–2026</span>
            </div>
          </div>

          {/* Reserves */}
          <div className="lg:col-span-3">
            <h5 className="font-cinzel text-xs tracking-[0.25em] text-[#b8902a] uppercase mb-5 font-semibold">Global Reserves</h5>
            <ul className="space-y-3 font-garamond text-base text-[rgba(61,36,21,0.50)] font-light">
              {[
                ['I.', "L'Horizon Alpine — St. Moritz"],
                ['II.', "L'Horizon Amalfi — Positano"],
                ['III.', "L'Horizon Kyoto — Higashiyama"],
                ['IV.', "L'Horizon Overwater — Maldives"],
                ['V.', "L'Horizon Palace — Florence"]
              ].map(([num, name]) => (
                <li key={name} className="flex items-center space-x-2 hover:text-[#b8902a] transition-colors duration-300 cursor-pointer group italic">
                  <span className="font-cinzel text-[#b8902a] text-[10px] not-italic group-hover:text-[#6b1e3d] transition-colors">{num}</span>
                  <span>{name}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Inquiries */}
          <div className="lg:col-span-2">
            <h5 className="font-cinzel text-xs tracking-[0.25em] text-[#b8902a] uppercase mb-5 font-semibold">Inquiries</h5>
            <ul className="space-y-3 font-sans text-xs text-[rgba(61,36,21,0.45)] font-light">
              {['Suites Directory', 'Experiences', 'Atmosphere', 'Book a Reserve', 'Press Center'].map((item) => (
                <li key={item} className="hover:text-[#b8902a] transition-colors duration-300 cursor-pointer">
                  <a href="#contact">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Scroll to top */}
          <div className="lg:col-span-2 flex flex-col justify-end items-start md:items-end">
            <button
              onClick={handleScrollToTop}
              className="group flex flex-col items-center space-y-2 text-[rgba(61,36,21,0.30)] hover:text-[#b8902a] transition-all duration-300 focus:outline-none cursor-pointer"
            >
              <div className="p-3.5 rounded-full border border-[rgba(184,144,42,0.22)] group-hover:border-[#b8902a] group-hover:-translate-y-1 group-hover:shadow-[0_0_20px_rgba(184,144,42,0.20)] transition-all duration-300">
                <ArrowUp size={16} />
              </div>
              <span className="font-cinzel text-[8px] tracking-[0.2em] uppercase">SCROLL TO APEX</span>
            </button>
          </div>
        </div>

        <div className="ornamental-line mb-8" />

        <div className="flex flex-col md:flex-row items-center justify-between text-[rgba(61,36,21,0.28)] font-mono text-[9px] gap-4">
          <div className="flex flex-wrap items-center gap-4">
            <span className="font-cinzel text-[8px] tracking-[0.15em]">© {currentYear} L'HORIZON RESERVES S.A. ALL RIGHTS RESERVED</span>
            <span className="hidden md:inline text-[#b8902a]">◆</span>
            <span className="flex items-center space-x-1">
              <Globe size={11} className="text-[#b8902a]" />
              <span>MANAGED BY L'HORIZON CENTRAL NETWORK GENÈVE</span>
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <Shield size={11} className="text-[#b8902a]" />
            <span className="font-cinzel text-[8px] tracking-[0.15em]">SECURED GUEST PRIVILEGES</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
