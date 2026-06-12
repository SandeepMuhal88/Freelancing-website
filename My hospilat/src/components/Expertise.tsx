/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { SERVICES_DATA } from '../data';
import { 
  Compass, 
  Sparkles, 
  CalendarRange, 
  MessageSquare, 
  BarChart, 
  Award,
  Crown,
  ShieldCheck,
  Zap
} from 'lucide-react';

export default function Expertise() {
  const [hoveredIndex, setHoveredIndex] = useState<string | null>(null);

  // Dynamic Lucide icon resolution mapping
  const resolveIcon = (name: string) => {
    switch (name) {
      case 'Compass':
        return <Compass className="w-5 h-5 text-luxury-gold" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5 text-luxury-gold" />;
      case 'CalendarRange':
        return <CalendarRange className="w-5 h-5 text-luxury-gold" />;
      case 'MessageSquare':
        return <MessageSquare className="w-5 h-5 text-luxury-gold" />;
      case 'BarChart':
        return <BarChart className="w-5 h-5 text-luxury-gold" />;
      case 'Award':
        return <Award className="w-5 h-5 text-luxury-gold" />;
      default:
        return <Crown className="w-5 h-5 text-luxury-gold" />;
    }
  };

  return (
    <motion.section 
      id="expertise" 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="py-24 lg:py-32 bg-luxury-sand text-luxury-dark relative overflow-hidden px-6 lg:px-16 border-t border-b border-black/5"
    >
      {/* Decorative background visual ambient glows */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-luxury-gold/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-80 h-80 bg-luxury-gold/5 rounded-full blur-3xl pointer-events-none animate-pulse" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Subtle Category Title and Header block */}
        <div className="max-w-3xl mb-20">
          <span className="font-mono text-[9px] uppercase tracking-widest text-[#c5a059] font-bold">
            EXPERIENCES & AMENITIES
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight mt-3 text-luxury-taupe leading-tight">
            Curating Your Sacred <br />
            <span className="italic font-light text-luxury-gold">Rituals & Pleasures.</span>
          </h2>
          <p className="mt-4 max-w-xl font-sans text-xs sm:text-sm text-luxury-dark/60 font-light leading-relaxed">
            Every stay at L'Horizon is tailored to the deepest human preferences, integrating custom organic culinary experiences, premium wellness therapies, and silent predictive environments.
          </p>
        </div>

        {/* Dynamic Service Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {SERVICES_DATA.map((service) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 * service.id.length }}
              whileHover={{ y: -6 }}
              className={`p-8 rounded-2xl border transition-all duration-500 relative flex flex-col justify-between cursor-pointer ${
                hoveredIndex === service.id
                  ? 'bg-white/90 border-luxury-gold/30 shadow-2xl scale-[1.01]'
                  : 'bg-white/40 border-black/5 shadow-sm'
              }`}
              onMouseEnter={() => setHoveredIndex(service.id)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Card top row */}
              <div>
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-xl bg-white border border-black/5 flex items-center justify-center shadow-sm">
                    {resolveIcon(service.iconName)}
                  </div>
                  <span className="font-mono text-[9px] text-luxury-dark/40 tracking-widest uppercase font-bold">
                    L'Horizon Standard
                  </span>
                </div>

                <h3 className="font-serif text-xl text-luxury-taupe font-medium tracking-wide mt-6">
                  {service.title}
                </h3>

                <p className="font-sans text-xs text-luxury-dark/70 font-light mt-3 leading-relaxed">
                  {service.description}
                </p>
              </div>

              {/* Specifications Sublist */}
              <div className="mt-8 pt-6 border-t border-black/5">
                <p className="font-mono text-[8px] uppercase tracking-widest text-luxury-gold font-bold mb-3">
                  SANCTUARY SPECIFICATIONS
                </p>
                <div className="space-y-2">
                  {service.features.map((feature, i) => (
                    <div key={i} className="flex items-center space-x-2">
                      <Zap size={10} className="text-luxury-gold/70" />
                      <span className="font-sans text-[11px] text-luxury-dark/75 font-light">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Dynamic hover bottom accent reflection line */}
              {hoveredIndex === service.id && (
                <motion.div 
                  layoutId="accentBorderLine"
                  className="absolute bottom-0 left-8 right-8 h-[2px] bg-luxury-gold" 
                  transition={{ duration: 0.3 }}
                />
              )}
            </motion.div>
          ))}
        </div>

        {/* Quality trust footer row */}
        <div className="mt-20 pt-8 border-t border-black/5 flex flex-wrap items-center justify-between gap-6 text-luxury-dark/50">
          <div className="flex items-center space-x-2">
            <ShieldCheck size={14} className="text-luxury-gold" />
            <span className="font-mono text-[9px] tracking-widest uppercase font-bold">
              100% DISCREET & PROTECTED ESCAPES
            </span>
          </div>
          <div className="flex items-center space-x-6 text-[10px] tracking-wider font-mono">
            <span>EXPERIENCE TAILORED FOR LEGACY PATRONS</span>
            <span>•</span>
            <span>ABSOLUTE CONFIDENTIALITY ASSURED</span>
          </div>
        </div>

      </div>
    </motion.section>
  );
}
