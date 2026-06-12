/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ArrowDown } from 'lucide-react';
import Dashboard from './Dashboard';

interface HeroProps {
  onExploreWorkClick: () => void;
}

export default function Hero({ onExploreWorkClick }: HeroProps) {
  const metrics = [
    { value: '6', label: 'EXCLUSIVE GLOBAL RESERVES' },
    { value: '100%', label: 'PRIVACY & DISCRETION' },
    { value: '1:1', label: 'ATTENDANT-TO-GUEST RATIO' },
    { value: '4.98/5', label: 'GUEST COMFORT RATING' },
    { value: '24/7', label: 'PERSONAL CONCIERGE ACCESS' }
  ];

  return (
    <motion.section
      id="hero"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: 'easeOut' }}
      className="relative min-h-[calc(100vh-72px)] minimalist-hero-bg w-full overflow-hidden flex flex-col justify-between pt-28 pb-8 px-6 lg:px-16"
    >
      {/* Background Cinematic Sunset Mountain & Architectural Overlays */}
      <div className="absolute inset-x-0 bottom-0 h-[300px] opacity-40 z-0" style={{ background: 'linear-gradient(to top, #c5a059 0%, transparent 100%)' }} />
      {/* Decorative Architectural Glass Walls */}
      <div className="absolute top-0 right-0 w-[400px] max-w-[45vw] h-full border-l border-black/5 backdrop-blur-sm z-0" />
      <motion.div
        className="pointer-events-none absolute -top-10 left-4 w-24 h-24 rounded-full bg-luxury-gold/20 blur-3xl"
        animate={{ y: [0, 12, 0], opacity: [0.5, 0.9, 0.5] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="pointer-events-none absolute bottom-20 right-10 w-32 h-32 rounded-full bg-[#ffffff]/10 blur-2xl"
        animate={{ x: [0, -16, 0], opacity: [0.2, 0.6, 0.2] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Hero Content Section - Two Column Grid */}
      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center my-auto">
        
        {/* Left Column: Headline and intro (7 spans) */}
        <div className="lg:col-span-7 flex flex-col items-start text-luxury-dark w-full">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center space-x-2 bg-white/40 border border-white/60 rounded-full px-3 py-1 mb-6"
          >
            <span className="font-mono text-[9px] uppercase tracking-widest text-[#c5a059] font-bold">
              PRESIDENTIAL RESERVES
            </span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif text-[42px] sm:text-5xl lg:text-[72px] leading-[1.05] font-light tracking-tight mb-6 italic text-[#2c2c2c]"
          >
            Uncompromising Luxury <br />
            <span className="text-[#c5a059] font-serif not-italic">Reserves & Sanctuaries.</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-2 font-sans text-sm sm:text-base md:text-lg text-gray-600 font-light max-w-xl leading-relaxed mb-6"
          >
            Experience an elite global collection of ultra-private villas and suites nestled in pristine corners of the earth. Tailored with natural organic grandeur, silent circadian automation, and personal butler orchestration.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-6 flex flex-wrap items-center gap-4"
          >
            <button
              onClick={onExploreWorkClick}
              className="group flex items-center space-x-4 text-xs uppercase tracking-widest font-mono text-luxury-dark hover:text-luxury-gold transition-colors duration-300"
            >
              <span className="font-bold border-b border-black/20 pb-1">EXPLORE COMFORT SUITES & VILLAS</span>
              <span className="p-2.5 rounded-full border border-black/10 group-hover:border-luxury-gold group-hover:translate-y-1 transition-all duration-300 bg-white/30">
                <ArrowDown size={14} className="text-luxury-dark group-hover:text-luxury-gold" />
              </span>
            </button>
          </motion.div>
        </div>

        {/* Right Column: Floating Telemetry Dashboard (5 spans) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="lg:col-span-5 w-full max-w-md lg:max-w-none justify-self-center lg:justify-self-end h-[420px]"
        >
          <Dashboard />
        </motion.div>
        
      </div>

      {/* Luxury Horizontal Metrics Section at very bottom */}
      <div className="relative z-10 max-w-7xl mx-auto w-full border-t border-black/10 pt-8 mt-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4 text-left">
          {metrics.map((metric, i) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
              className="flex flex-col space-y-1 border-l border-black/5 pl-4 first:border-l-0"
            >
              <span className="font-serif text-2xl lg:text-3xl text-luxury-gold font-light leading-none">
                {metric.value}
              </span>
              <span className="font-mono text-[9px] tracking-wider text-luxury-dark/50 uppercase font-light">
                {metric.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
