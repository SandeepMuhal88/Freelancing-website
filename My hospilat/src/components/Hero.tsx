/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { ArrowDown, Crown, Star } from 'lucide-react';
import Dashboard from './Dashboard';

interface HeroProps {
  onExploreWorkClick: () => void;
}

export default function Hero({ onExploreWorkClick }: HeroProps) {
  const metricsRef = useRef<HTMLDivElement>(null);
  const metricsInView = useInView(metricsRef, { once: true });

  const metrics = [
    { value: '6',      label: 'EXCLUSIVE GLOBAL RESERVES' },
    { value: '100%',   label: 'PRIVACY & DISCRETION' },
    { value: '1:1',    label: 'ATTENDANT-TO-GUEST RATIO' },
    { value: '4.98/5', label: 'GUEST COMFORT RATING' },
    { value: '24/7',   label: 'PERSONAL CONCIERGE ACCESS' }
  ];

  return (
    <motion.section
      id="hero"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.0, ease: 'easeOut' }}
      className="relative min-h-[calc(100vh-72px)] w-full overflow-hidden flex flex-col justify-between pt-28 pb-8 px-6 lg:px-16"
      style={{
        background:
          'radial-gradient(ellipse 75% 65% at 70% 25%, rgba(184,144,42,0.10) 0%, transparent 65%), ' +
          'radial-gradient(ellipse 55% 70% at 15% 85%, rgba(107,30,61,0.06) 0%, transparent 55%), ' +
          'linear-gradient(155deg, #fdf8ef 0%, #f9f2e2 50%, #f3e9d2 100%)'
      }}
    >

      {/* ── Floating Particle Orbs ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="particle-1 absolute top-[8%] right-[12%] w-[420px] h-[420px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(184,144,42,0.10) 0%, transparent 70%)' }} />
        <div className="particle-2 absolute bottom-[18%] left-[4%] w-[300px] h-[300px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(107,30,61,0.07) 0%, transparent 70%)' }} />
        <div className="particle-3 absolute top-[35%] left-[38%] w-[200px] h-[200px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(184,144,42,0.07) 0%, transparent 70%)' }} />
        <div className="particle-4 absolute bottom-[8%] right-[28%] w-[140px] h-[140px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(212,170,80,0.09) 0%, transparent 70%)' }} />

        {/* Subtle texture grid */}
        <div className="absolute inset-0 opacity-[0.025] pointer-events-none"
          style={{
            backgroundImage: 'linear-gradient(rgba(61,36,21,1) 1px, transparent 1px), linear-gradient(90deg, rgba(61,36,21,1) 1px, transparent 1px)',
            backgroundSize: '80px 80px'
          }} />

        {/* Gold star dust */}
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-[2px] h-[2px] rounded-full bg-[#b8902a]"
            style={{
              top: `${12 + (i * 8) % 78}%`,
              left: `${6 + (i * 14) % 88}%`,
              opacity: 0.3 + (i % 4) * 0.1,
            }}
            animate={{ opacity: [0.2, 0.7, 0.2], scale: [1, 1.6, 1] }}
            transition={{ duration: 2.5 + (i % 3), repeat: Infinity, delay: i * 0.35 }}
          />
        ))}
      </div>

      {/* ── Architectural Vertical Line ── */}
      <div className="absolute top-0 right-[36%] w-[1px] h-full pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, transparent, rgba(184,144,42,0.15) 30%, rgba(184,144,42,0.08) 70%, transparent)' }} />

      {/* ── Hero Content ── */}
      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center my-auto">

        {/* Left Column */}
        <div className="lg:col-span-7 flex flex-col items-start w-full">

          {/* Royal Crown Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="flex items-center space-x-3 mb-7"
          >
            <div className="crown-float"><Crown size={20} className="text-[#b8902a]" /></div>
            <div className="h-[1px] w-10" style={{ background: 'linear-gradient(90deg, #b8902a, transparent)' }} />
            <span className="royal-badge">PRESIDENTIAL RESERVES</span>
            <div className="h-[1px] w-10" style={{ background: 'linear-gradient(90deg, transparent, #b8902a)' }} />
            <div className="crown-float" style={{ animationDelay: '0.5s' }}><Crown size={20} className="text-[#b8902a]" /></div>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="font-playfair text-[42px] sm:text-5xl lg:text-[72px] leading-[1.05] font-bold tracking-tight mb-4"
          >
            <span className="text-[#3d2415]">Uncompromising</span>
            <br />
            <span className="text-[#3d2415] font-light italic">Luxury </span>
            <span className="shimmer-text">Reserves</span>
            <br />
            <span className="text-[rgba(61,36,21,0.45)] font-light text-4xl sm:text-5xl lg:text-[54px]">&amp; Sanctuaries.</span>
          </motion.h1>

          {/* Gold accent line */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="w-36 h-[1.5px] mb-6 origin-left"
            style={{ background: 'linear-gradient(90deg, #b8902a, #e8c55a, transparent)' }}
          />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="font-garamond text-lg sm:text-xl text-[rgba(61,36,21,0.60)] font-light max-w-xl leading-relaxed mb-8 italic"
          >
            Experience an elite global collection of ultra-private villas and suites nestled in
            pristine corners of the earth — tailored with natural organic grandeur, silent circadian
            automation, and personal butler orchestration.
          </motion.p>

          {/* Star rating */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="flex items-center space-x-2 mb-8"
          >
            {[...Array(5)].map((_, i) => (
              <motion.div key={i} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.5 + i * 0.08 }}>
                <Star size={14} className="text-[#b8902a] fill-[#b8902a]" />
              </motion.div>
            ))}
            <span className="font-cinzel text-[9px] text-[rgba(61,36,21,0.40)] tracking-widest ml-2">
              CONDÉ NAST GOLD LIST 2024–2026
            </span>
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-wrap items-center gap-4"
          >
            <motion.button
              whileHover={{ scale: 1.03, boxShadow: '0 8px_30px rgba(107,30,61,0.28)' }}
              whileTap={{ scale: 0.97 }}
              onClick={onExploreWorkClick}
              className="btn-royal px-8 py-3.5 rounded-full font-cinzel text-[10px] tracking-[0.22em] cursor-pointer"
            >
              EXPLORE SUITES & VILLAS
            </motion.button>

            <button
              onClick={onExploreWorkClick}
              className="group flex items-center space-x-3 font-cinzel text-[10px] tracking-[0.18em] text-[rgba(61,36,21,0.45)] hover:text-[#b8902a] transition-colors duration-300 cursor-pointer"
            >
              <span className="p-2.5 rounded-full border border-[rgba(184,144,42,0.28)] group-hover:border-[#b8902a] group-hover:bg-[rgba(184,144,42,0.08)] transition-all duration-300">
                <ArrowDown size={14} className="text-[#b8902a]" />
              </span>
              <span>DISCOVER MORE</span>
            </button>
          </motion.div>
        </div>

        {/* Right Column: Dashboard */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.4 }}
          className="lg:col-span-5 w-full max-w-md lg:max-w-none justify-self-center lg:justify-self-end h-[420px]"
        >
          <Dashboard />
        </motion.div>
      </div>

      {/* ── Metrics Bar ── */}
      <div ref={metricsRef} className="relative z-10 max-w-7xl mx-auto w-full mt-12">
        <div className="ornamental-line mb-8" />
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 text-left">
          {metrics.map((metric, i) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              animate={metricsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col space-y-1 pl-4 border-l border-[rgba(184,144,42,0.20)] first:border-l-0 first:pl-0"
            >
              <span className="shimmer-text-slow font-playfair text-2xl lg:text-3xl font-bold leading-none">
                {metric.value}
              </span>
              <span className="font-cinzel text-[8px] tracking-[0.2em] text-[rgba(61,36,21,0.40)] uppercase">
                {metric.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
