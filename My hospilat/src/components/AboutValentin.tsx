/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { Compass, Star, Eye, Layers, Feather, Settings } from 'lucide-react';

export default function AboutValentin() {
  const [activePrinciple, setActivePrinciple] = useState(0);

  const principles = [
    {
      title: 'Architectural Ecology',
      shorthand: 'ECOLOGY',
      icon: Feather,
      description: 'Our private villas rest on subtle, light cantilevers above natural terrains, protecting old-growth pines, native coral root networks, and local wildlife migration paths with zero-impact guidelines.',
      philosophy: '“We do not conquer the natural landscape; we complete it with architectural silence.”'
    },
    {
      title: 'Multisensory Harmony',
      shorthand: 'SENSORY',
      icon: Compass,
      description: 'Absolute peace is invisible. Your private reserve is programmed with gentle circadian lighting, continuous under-ocean harmonic resonances, and a signature fragrance of hand-pressed cedar and mountain mist.',
      philosophy: '“The highest form of luxury is felt before it is ever noticed by the conscious eyes.”'
    },
    {
      title: 'Invisible Intelligence',
      shorthand: 'SANCTUARY',
      icon: Settings,
      description: 'Your suite senses your arrival, adjusting local temperatures, lighting gradients, and water pool thermal flows to align seamlessly with your circadian rhythm and pre-arrival preferences.',
      philosophy: '“Our digital systems work in perfect silence, behaving like an invisible, telepathic butler.”'
    }
  ];

  const CurrentIcon = principles[activePrinciple].icon;

  return (
    <motion.section
      id="about"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="py-24 lg:py-32 bg-luxury-champagne text-luxury-dark px-6 lg:px-16 border-t border-luxury-dark/5"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Portrait & Visual Showcase (5 columns) */}
          <div className="lg:col-span-5 relative">
            <div className="relative h-[320px] sm:h-[380px] lg:h-[480px] w-full rounded-2xl overflow-hidden shadow-xl border border-luxury-dark/5">
              <img
                src="https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=1200&auto=format&fit=crop"
                alt="Minimalist luxury hotel lounge at sunset"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover filter brightness-[0.95]"
              />
              {/* Dark subtle gold ambient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-dark/30 to-transparent" />
              
              {/* Floating Monogram Overlay */}
              <div className="absolute bottom-6 left-6 right-6 glass-panel p-4 rounded-xl flex items-center space-x-3 text-luxury-dark">
                <span className="font-serif text-2xl font-light text-luxury-gold">H.</span>
                <div className="border-l border-luxury-dark/15 pl-3">
                  <p className="font-serif text-xs uppercase tracking-wider font-semibold">L'Horizon Luxury Reserves</p>
                  <p className="font-mono text-[9px] text-luxury-dark/60 tracking-wider">ESTABLISHED IN GENÈVE • WORLDWIDE RESERVES</p>
                </div>
              </div>
            </div>

            {/* Accent gold circle backdrop decoration */}
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-luxury-gold/5 rounded-full blur-2xl pointer-events-none" />
          </div>

          {/* Right Column: Bio & Core Principles (7 columns) */}
          <div className="lg:col-span-7 text-left space-y-6">
            <span className="font-mono text-[9px] uppercase tracking-widest text-luxury-gold font-bold">
              LEGACY & HOSPITALITY VISION
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight text-luxury-taupe leading-tight">
              Where hospitality becomes <br />
              <span className="italic font-light">an exquisite sanctuary.</span>
            </h2>
            <p className="font-sans text-xs sm:text-sm text-luxury-dark/70 font-light leading-relaxed">
              L'Horizon consists of an elite collection of ultra-private reserves nestled within the world's most fragile and majestic environments. We harmonize regional history with contemporary design and silent smart-suite tech to create sacred wellness circles. Our 100% direct-owner direct-booking structure ensures absolute discretion for royal families, generational leaders, and luxury purists.
            </p>

            {/* Core Principles Selector Dashboard */}
<motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="border-t border-luxury-dark/15 pt-8 mt-6"
              >
              <h4 className="font-mono text-[9px] uppercase tracking-widest text-luxury-gold font-bold mb-4">
                THE L'HORIZON STANDARD
              </h4>
              
              <div className="flex space-x-2 border-b border-luxury-dark/10 pb-2">
                {principles.map((pr, i) => (
                  <button
                     key={pr.shorthand}
                     onClick={() => setActivePrinciple(i)}
                     className={`font-mono text-[10px] tracking-widest uppercase pb-3 px-3 relative transition-all duration-300 ${
                       activePrinciple === i ? 'text-luxury-gold font-bold' : 'text-luxury-dark/45 hover:text-luxury-dark'
                     }`}
                  >
                    {pr.shorthand}
                    {activePrinciple === i && (
                      <motion.div
                        layoutId="activePrincipleLine"
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-luxury-gold"
                      />
                    )}
                  </button>
                ))}
              </div>

              {/* Principle Detailed Card */}
              <div className="mt-6 bg-[#fbfbf9] p-5 rounded-xl border border-luxury-dark/5 min-h-[160px] flex flex-col justify-between shadow-sm">
                <div>
                  <div className="flex items-center space-x-2.5 text-luxury-gold mb-2.5">
                    <CurrentIcon size={16} />
                    <span className="font-serif text-sm font-semibold text-luxury-taupe">
                      {principles[activePrinciple].title}
                    </span>
                  </div>
                  <p className="font-sans text-xs text-luxury-dark/75 font-light leading-relaxed">
                    {principles[activePrinciple].description}
                  </p>
                </div>
                <p className="font-serif text-xs italic text-luxury-gold mt-4 border-t border-luxury-dark/5 pt-3">
                  {principles[activePrinciple].philosophy}
                </p>
              </div>

            </motion.div>
          </div>

        </div>
      </div>
    </motion.section>
  );
}
