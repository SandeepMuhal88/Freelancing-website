/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Globe, Shield } from 'lucide-react';

interface NavbarProps {
  onNavClick: (section: string) => void;
  activeSection: string;
}

export default function Navbar({ onNavClick, activeSection }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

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
      <nav 
        id="luxury-navbar"
        className="fixed top-0 left-0 w-full z-50 transition-all duration-300 bg-luxury-sand/40 backdrop-blur-md border-b border-black/5 px-6 lg:px-16 py-4"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo / Resort Identity */}
          <div 
            onClick={() => handleItemClick('hero')} 
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-full border border-black flex items-center justify-center bg-white/30 transition-all duration-500 group-hover:border-luxury-gold animate-pulse">
              <span className="font-serif text-xl text-luxury-dark tracking-widest font-light group-hover:scale-105 transition-transform duration-300">
                L'
              </span>
            </div>
            <div className="hidden sm:block">
              <p className="font-serif text-xs uppercase tracking-widest text-[#2c2c2c] font-bold leading-none">
                L'Horizon
              </p>
              <p className="font-mono text-[9px] uppercase tracking-widest text-luxury-gold leading-none mt-1 font-bold">
                Luxury Resorts & Reserves
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => {
              const isActive = activeSection === item.value;
              return (
                <button
                  key={item.value}
                  onClick={() => handleItemClick(item.value)}
                  className={`relative font-sans text-[11px] tracking-widest transition-colors duration-300 cursor-pointer ${
                    isActive ? 'text-luxury-gold font-bold' : 'text-luxury-dark/75 hover:text-luxury-dark'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute -bottom-1 left-0 right-0 h-[1.5px] bg-luxury-gold"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Connect CTA Button & Status Indicator */}
          <div className="hidden lg:flex items-center space-x-6">
            <div className="flex items-center space-x-2 text-luxury-dark/60 font-mono text-[10px] tracking-wider bg-[#f5f2ed] px-3 py-1.5 rounded-full border border-black/5 shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>L'HORIZON CENTRAL HQ - GENÈVE</span>
            </div>

            <button
              onClick={() => handleItemClick('contact')}
              className="px-6 py-2 border border-black bg-[#1a1a1a] text-white hover:bg-[#c5a059] hover:border-[#c5a059] hover:text-white font-sans text-xs uppercase tracking-widest rounded-full transition-all duration-300 shadow cursor-pointer font-bold"
            >
              Book a Reserve
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden items-center space-x-4">
            <button
              onClick={() => handleItemClick('contact')}
              className="px-4 py-1.5 border border-black bg-[#1a1a1a] text-white hover:bg-[#c5a059] hover:border-[#c5a059] hover:text-white font-sans text-[10px] uppercase tracking-widest rounded-full cursor-pointer font-bold"
            >
              Reserve
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-luxury-dark focus:outline-none p-1"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-[72px] left-0 w-full bg-luxury-sand/95 backdrop-blur-xl border-b border-black/10 z-40 px-6 py-8 flex flex-col space-y-6 md:hidden shadow-lg"
          >
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <button
                   key={item.value}
                   onClick={() => handleItemClick(item.value)}
                   className={`text-left font-serif text-lg tracking-widest py-2 transition-colors ${
                     activeSection === item.value ? 'text-luxury-gold font-semibold' : 'text-luxury-dark/70'
                   }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="border-t border-black/10 pt-6 flex flex-col space-y-4">
              <div className="flex items-center space-x-2 text-luxury-dark/50 font-mono text-[9px] tracking-widest">
                <Globe size={12} className="text-luxury-gold" />
                <span>GENÈVE • MALDIVES • KYOTO • AMALFI</span>
              </div>
              <p className="text-[10px] text-luxury-dark/40 leading-relaxed font-sans max-w-xs">
                Ultra-private reserves, custom wellness sanctuaries, and unforgettable sensory journeys across global summits and coastlines.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
