/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Globe, Crown } from 'lucide-react';

interface NavbarProps {
  onNavClick: (section: string) => void;
  activeSection: string;
}

export default function Navbar({ onNavClick, activeSection }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'ABOUT', value: 'about' },
    { label: 'BESPOKE SERVICES', value: 'expertise' },
    { label: 'SUITES & VILLAS', value: 'projects' },
    { label: 'SUITE CONFIGURATOR', value: 'simulator' },
    { label: 'JOURNAL', value: 'journal' },
    { label: 'RESERVATIONS', value: 'contact' }
  ];

  const handleItemClick = (sectionId: string) => {
    onNavClick(sectionId);
    setIsOpen(false);
  };

  return (
    <>
      <motion.nav
        id="luxury-navbar"
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 px-6 lg:px-16 py-4 ${
          scrolled
            ? 'bg-[rgba(253,248,239,0.97)] backdrop-blur-xl border-b border-[rgba(184,144,42,0.20)] shadow-[0_4px_24px_rgba(61,36,21,0.10)]'
            : 'bg-[rgba(253,248,239,0.70)] backdrop-blur-md border-b border-[rgba(184,144,42,0.10)]'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">

          {/* Logo */}
          <div
            onClick={() => handleItemClick('hero')}
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <div className="relative w-10 h-10 rounded-full border border-[rgba(184,144,42,0.45)] flex items-center justify-center bg-[rgba(184,144,42,0.08)] transition-all duration-500 group-hover:border-[#b8902a] group-hover:bg-[rgba(184,144,42,0.14)] gold-glow">
              <Crown size={18} className="text-[#b8902a] group-hover:scale-110 transition-transform duration-300" />
            </div>
            <div className="hidden sm:block">
              <p className="font-cinzel text-xs uppercase tracking-[0.22em] text-[#3d2415] font-bold leading-none">
                L'Horizon
              </p>
              <p className="font-garamond text-[10px] italic tracking-widest text-[#b8902a] leading-none mt-1">
                Royal Reserves &amp; Sanctuaries
              </p>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => {
              const isActive = activeSection === item.value;
              return (
                <button
                  key={item.value}
                  onClick={() => handleItemClick(item.value)}
                  className={`relative font-cinzel text-[10px] tracking-[0.20em] transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'text-[#b8902a]'
                      : 'text-[rgba(61,36,21,0.55)] hover:text-[#3d2415]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute -bottom-1 left-0 right-0 h-[1.5px]"
                      style={{ background: 'linear-gradient(90deg, transparent, #b8902a, transparent)' }}
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-[rgba(61,36,21,0.45)] font-mono text-[9px] tracking-wider bg-[rgba(184,144,42,0.07)] px-3 py-1.5 rounded-full border border-[rgba(184,144,42,0.18)]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#b8902a] opacity-55"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#b8902a]"></span>
              </span>
              <span>GENÈVE CENTRAL HQ — LIVE</span>
            </div>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handleItemClick('contact')}
              className="btn-royal px-6 py-2.5 rounded-full font-cinzel text-[10px] tracking-[0.2em] cursor-pointer shadow-[0_4px_16px_rgba(107,30,61,0.18)]"
            >
              BOOK A RESERVE
            </motion.button>
          </div>

          {/* Mobile Toggle */}
          <div className="flex md:hidden items-center space-x-3">
            <button
              onClick={() => handleItemClick('contact')}
              className="btn-royal px-4 py-1.5 rounded-full font-cinzel text-[9px] tracking-[0.15em] cursor-pointer"
            >
              RESERVE
            </button>
            <button onClick={() => setIsOpen(!isOpen)} className="text-[#3d2415] focus:outline-none p-1">
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-[72px] left-0 w-full bg-[rgba(253,248,239,0.98)] backdrop-blur-2xl border-b border-[rgba(184,144,42,0.18)] z-40 px-6 py-8 flex flex-col space-y-6 md:hidden shadow-[0_8px_32px_rgba(61,36,21,0.12)]"
          >
            <div className="flex flex-col space-y-1">
              {navItems.map((item, idx) => (
                <motion.button
                  key={item.value}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.06 }}
                  onClick={() => handleItemClick(item.value)}
                  className={`text-left font-cinzel text-sm tracking-[0.22em] py-3 border-b border-[rgba(184,144,42,0.12)] transition-all duration-300 ${
                    activeSection === item.value ? 'text-[#b8902a]' : 'text-[rgba(61,36,21,0.55)] hover:text-[#3d2415]'
                  }`}
                >
                  {item.label}
                </motion.button>
              ))}
            </div>
            <div className="pt-4 flex flex-col space-y-3">
              <div className="flex items-center space-x-2 text-[rgba(61,36,21,0.40)] font-mono text-[9px] tracking-widest">
                <Globe size={12} className="text-[#b8902a]" />
                <span>GENÈVE • MALDIVES • KYOTO • AMALFI</span>
              </div>
              <div className="ornamental-line" />
              <p className="text-[10px] text-[rgba(61,36,21,0.40)] leading-relaxed font-sans">
                Ultra-private reserves, custom wellness sanctuaries, and unforgettable sensory journeys.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
