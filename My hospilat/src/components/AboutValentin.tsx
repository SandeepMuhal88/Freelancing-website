/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { Compass, Feather, Settings, Diamond } from 'lucide-react';

export default function AboutValentin() {
  const [activePrinciple, setActivePrinciple] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.2 });

  const principles = [
    {
      title: 'Architectural Ecology',
      shorthand: 'ECOLOGY',
      icon: Feather,
      description: 'Our private villas rest on subtle, light cantilevers above natural terrains, protecting old-growth pines, native coral root networks, and local wildlife migration paths with zero-impact guidelines.',
      philosophy: '"We do not conquer the natural landscape; we complete it with architectural silence."'
    },
    {
      title: 'Multisensory Harmony',
      shorthand: 'SENSORY',
      icon: Compass,
      description: 'Absolute peace is invisible. Your private reserve is programmed with gentle circadian lighting, continuous under-ocean harmonic resonances, and a signature fragrance of hand-pressed cedar and mountain mist.',
      philosophy: '"The highest form of luxury is felt before it is ever noticed by the conscious eyes."'
    },
    {
      title: 'Invisible Intelligence',
      shorthand: 'SANCTUARY',
      icon: Settings,
      description: 'Your suite senses your arrival, adjusting local temperatures, lighting gradients, and water pool thermal flows to align seamlessly with your circadian rhythm and pre-arrival preferences.',
      philosophy: '"Our digital systems work in perfect silence, behaving like an invisible, telepathic butler."'
    }
  ];

  const CurrentIcon = principles[activePrinciple].icon;

  return (
    <motion.section
      id="about"
      ref={sectionRef}
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : {}}
      transition={{ duration: 0.8 }}
      className="py-24 lg:py-32 px-6 lg:px-16 relative overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #fdf8ef 0%, #f9f2e2 60%, #f3e9d2 100%)' }}
    >
      {/* Ambient warm glows */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(184,144,42,0.08) 0%, transparent 70%)' }} />
      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(107,30,61,0.06) 0%, transparent 70%)' }} />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* Left Column: Portrait with Royal Frame */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative h-[320px] sm:h-[380px] lg:h-[480px] w-full rounded-2xl overflow-hidden shadow-[0_24px_80px_rgba(61,36,21,0.18)]">
              {/* Gold corner accents */}
              <div className="absolute top-3 left-3 w-8 h-8 z-20 pointer-events-none border-t-2 border-l-2 border-[#b8902a] rounded-tl-lg opacity-80" />
              <div className="absolute top-3 right-3 w-8 h-8 z-20 pointer-events-none border-t-2 border-r-2 border-[#b8902a] rounded-tr-lg opacity-80" />
              <div className="absolute bottom-3 left-3 w-8 h-8 z-20 pointer-events-none border-b-2 border-l-2 border-[#b8902a] rounded-bl-lg opacity-80" />
              <div className="absolute bottom-3 right-3 w-8 h-8 z-20 pointer-events-none border-b-2 border-r-2 border-[#b8902a] rounded-br-lg opacity-80" />
              {/* Gold frame border */}
              <div className="absolute inset-0 rounded-2xl z-10 pointer-events-none border border-[rgba(184,144,42,0.30)]" />

              <img
                src="https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=1200&auto=format&fit=crop"
                alt="Minimalist luxury hotel lounge at sunset"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover filter brightness-[0.88]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#3d2415]/40 via-transparent to-transparent" />

              {/* Floating info overlay */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.6 }}
                className="absolute bottom-6 left-6 right-6 royal-glass p-4 rounded-xl flex items-center space-x-3 z-20"
              >
                <div className="w-10 h-10 rounded-full border border-[rgba(184,144,42,0.40)] flex items-center justify-center bg-[rgba(184,144,42,0.12)] flex-shrink-0">
                  <Diamond size={16} className="text-[#b8902a]" />
                </div>
                <div className="border-l border-[rgba(184,144,42,0.22)] pl-3">
                  <p className="font-cinzel text-xs uppercase tracking-wider text-[#3d2415] font-semibold">L'Horizon Luxury Reserves</p>
                  <p className="font-mono text-[9px] text-[rgba(61,36,21,0.40)] tracking-wider mt-0.5">ESTABLISHED IN GENÈVE • WORLDWIDE RESERVES</p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Column: Bio & Core Principles */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="lg:col-span-7 text-left space-y-6"
          >
            <span className="royal-badge">LEGACY & HOSPITALITY VISION</span>

            <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-tight">
              <span className="text-[#3d2415] font-light">Where hospitality becomes </span>
              <br />
              <span className="shimmer-text font-bold italic">an exquisite sanctuary.</span>
            </h2>

            <div className="ornamental-line" />

            <p className="font-garamond text-lg text-[rgba(61,36,21,0.60)] font-light leading-relaxed italic">
              L'Horizon consists of an elite collection of ultra-private reserves nestled within the world's most fragile and majestic environments. We harmonize regional history with contemporary design and silent smart-suite tech to create sacred wellness circles. Our 100% direct-owner direct-booking structure ensures absolute discretion for royal families, generational leaders, and luxury purists.
            </p>

            {/* Core Principles Selector */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="border-t border-[rgba(184,144,42,0.18)] pt-8 mt-6"
            >
              <h4 className="royal-badge mb-5">THE L'HORIZON STANDARD</h4>

              <div className="flex space-x-1 border-b border-[rgba(184,144,42,0.15)] pb-0">
                {principles.map((pr, i) => (
                  <button
                    key={pr.shorthand}
                    onClick={() => setActivePrinciple(i)}
                    className={`font-cinzel text-[9px] tracking-[0.18em] uppercase pb-3 px-4 relative transition-all duration-300 cursor-pointer ${
                      activePrinciple === i
                        ? 'text-[#b8902a]'
                        : 'text-[rgba(61,36,21,0.38)] hover:text-[rgba(61,36,21,0.65)]'
                    }`}
                  >
                    {pr.shorthand}
                    {activePrinciple === i && (
                      <motion.div
                        layoutId="activePrincipleLine"
                        className="absolute bottom-0 left-0 right-0 h-[2px]"
                        style={{ background: 'linear-gradient(90deg, transparent, #b8902a, transparent)' }}
                      />
                    )}
                  </button>
                ))}
              </div>

              {/* Principle Card */}
              <motion.div
                key={activePrinciple}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="mt-5 royal-card p-5 rounded-xl min-h-[160px] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="p-2 rounded-lg border border-[rgba(184,144,42,0.22)] bg-[rgba(184,144,42,0.08)]">
                      <CurrentIcon size={16} className="text-[#b8902a]" />
                    </div>
                    <span className="font-playfair text-sm font-semibold text-[#3d2415]">
                      {principles[activePrinciple].title}
                    </span>
                  </div>
                  <p className="font-sans text-sm text-[rgba(61,36,21,0.55)] font-light leading-relaxed">
                    {principles[activePrinciple].description}
                  </p>
                </div>
                <p className="font-garamond text-base italic text-[#b8902a] mt-4 border-t border-[rgba(184,144,42,0.15)] pt-3">
                  {principles[activePrinciple].philosophy}
                </p>
              </motion.div>

            </motion.div>
          </motion.div>

        </div>
      </div>
    </motion.section>
  );
}
