/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { SERVICES_DATA } from '../data';
import { Compass, Sparkles, CalendarRange, MessageSquare, BarChart, Award, Crown, ShieldCheck, Zap, Diamond } from 'lucide-react';

export default function Expertise() {
  const [hoveredIndex, setHoveredIndex] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.1 });

  const resolveIcon = (name: string) => {
    switch (name) {
      case 'Compass':    return <Compass className="w-5 h-5 text-[#b8902a]" />;
      case 'Sparkles':   return <Sparkles className="w-5 h-5 text-[#b8902a]" />;
      case 'CalendarRange': return <CalendarRange className="w-5 h-5 text-[#b8902a]" />;
      case 'MessageSquare': return <MessageSquare className="w-5 h-5 text-[#b8902a]" />;
      case 'BarChart':   return <BarChart className="w-5 h-5 text-[#b8902a]" />;
      case 'Award':      return <Award className="w-5 h-5 text-[#b8902a]" />;
      default:           return <Crown className="w-5 h-5 text-[#b8902a]" />;
    }
  };

  return (
    <motion.section
      id="expertise"
      ref={sectionRef}
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : {}}
      transition={{ duration: 0.8 }}
      className="py-24 lg:py-32 relative overflow-hidden px-6 lg:px-16"
      style={{ background: 'linear-gradient(180deg, #f3e9d2 0%, #f9f2e2 100%)' }}
    >
      <div className="absolute top-1/3 left-0 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(184,144,42,0.06) 0%, transparent 70%)' }} />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="max-w-3xl mb-20"
        >
          <span className="royal-badge">EXPERIENCES & AMENITIES</span>
          <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl tracking-tight mt-4 leading-tight">
            <span className="text-[#3d2415] font-light">Curating Your Sacred </span>
            <br />
            <span className="shimmer-text font-bold italic">Rituals & Pleasures.</span>
          </h2>
          <div className="ornamental-line my-5 max-w-xs" />
          <p className="mt-2 max-w-xl font-garamond text-lg text-[rgba(61,36,21,0.55)] font-light leading-relaxed italic">
            Every stay at L'Horizon is tailored to the deepest human preferences, integrating custom
            organic culinary experiences, premium wellness therapies, and silent predictive environments.
          </p>
        </motion.div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {SERVICES_DATA.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + idx * 0.12 }}
              whileHover={{ y: -8 }}
              className={`p-8 rounded-2xl border transition-all duration-400 relative flex flex-col justify-between cursor-pointer royal-card ${
                hoveredIndex === service.id
                  ? 'border-[rgba(184,144,42,0.45)] shadow-[0_20px_60px_rgba(61,36,21,0.14),0_0_24px_rgba(184,144,42,0.10)]'
                  : ''
              }`}
              onMouseEnter={() => setHoveredIndex(service.id)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Corner ornaments */}
              {hoveredIndex === service.id && (
                <>
                  <div className="absolute top-3 right-3 w-6 h-6 border-t border-r border-[#b8902a] rounded-tr-lg opacity-70 pointer-events-none" />
                  <div className="absolute bottom-3 left-3 w-6 h-6 border-b border-l border-[#b8902a] rounded-bl-lg opacity-70 pointer-events-none" />
                </>
              )}

              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className={`p-3 rounded-xl border transition-all duration-300 ${
                    hoveredIndex === service.id
                      ? 'bg-[rgba(184,144,42,0.12)] border-[rgba(184,144,42,0.35)]'
                      : 'bg-[rgba(184,144,42,0.07)] border-[rgba(184,144,42,0.18)]'
                  }`}>
                    {resolveIcon(service.iconName)}
                  </div>
                  <span className="font-cinzel text-[8px] text-[rgba(61,36,21,0.25)] tracking-[0.2em] uppercase">
                    L'Horizon Standard
                  </span>
                </div>

                <h3 className={`font-playfair text-xl font-semibold tracking-wide transition-colors duration-300 ${
                  hoveredIndex === service.id ? 'text-[#b8902a]' : 'text-[#3d2415]'
                }`}>
                  {service.title}
                </h3>

                <p className="font-sans text-sm text-[rgba(61,36,21,0.50)] font-light mt-3 leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-[rgba(184,144,42,0.15)]">
                <p className="royal-badge mb-3">SPECIFICATIONS</p>
                <div className="space-y-2">
                  {service.features.map((feature, i) => (
                    <div key={i} className="flex items-start space-x-2">
                      <Diamond size={9} className="text-[#b8902a] mt-0.5 flex-shrink-0" />
                      <span className="font-sans text-[11px] text-[rgba(61,36,21,0.45)] font-light">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {hoveredIndex === service.id && (
                <motion.div
                  className="absolute bottom-0 left-8 right-8 h-[1.5px]"
                  style={{ background: 'linear-gradient(90deg, transparent, #b8902a, transparent)' }}
                  initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.3 }}
                />
              )}
            </motion.div>
          ))}
        </div>

        {/* Trust footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-20 pt-8"
        >
          <div className="ornamental-line mb-6" />
          <div className="flex flex-wrap items-center justify-between gap-6 text-[rgba(61,36,21,0.35)]">
            <div className="flex items-center space-x-2">
              <ShieldCheck size={14} className="text-[#b8902a]" />
              <span className="font-cinzel text-[9px] tracking-[0.2em] uppercase">
                100% Discreet & Protected Escapes
              </span>
            </div>
            <div className="flex items-center space-x-6 font-cinzel text-[9px] tracking-[0.15em]">
              <span>TAILORED FOR LEGACY PATRONS</span>
              <span className="text-[#b8902a]">◆</span>
              <span>ABSOLUTE CONFIDENTIALITY ASSURED</span>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
