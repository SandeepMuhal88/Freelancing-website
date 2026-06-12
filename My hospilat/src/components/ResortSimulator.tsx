/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sliders, Sun, Eye, Compass, Star, Settings } from 'lucide-react';

interface SimulatorState {
  terrain: 'alpine' | 'coastal' | 'forest';
  element: 'stone' | 'wood' | 'plaster';
  lighting: 'sunrise' | 'noon' | 'sunset' | 'lunar';
  fragrance: 'cedarwood' | 'rosemary' | 'hinoki';
  automation: 'none' | 'moderate' | 'ai';
}

export default function ResortSimulator() {
  const [config, setConfig] = useState<SimulatorState>({
    terrain: 'alpine',
    element: 'stone',
    lighting: 'sunset',
    fragrance: 'cedarwood',
    automation: 'ai',
  });

  const [metrics, setMetrics] = useState({
    occupancy: 92.4,
    satisfaction: 4.96,
    revpar: 2450,
    sustainability: 95
  });

  const [isSimulating, setIsSimulating] = useState(false);

  // Recalculate metrics on setting changes to simulate genuine luxury guest metrics
  useEffect(() => {
    setIsSimulating(true);
    const timer = setTimeout(() => {
      let baseSoundproofing = 85;
      let baseWellness = 4.70;
      let baseRate = 1200;
      let baseGreen = 80;

      // Adjust based on selection interactions
      if (config.terrain === 'alpine') {
        baseRate += 800;
        baseSoundproofing += 4;
      } else if (config.terrain === 'coastal') {
        baseRate += 1100;
        baseSoundproofing += 6;
      } else {
        baseRate += 600;
        baseSoundproofing += 8;
        baseGreen += 15;
      }

      if (config.element === 'stone') {
        baseSoundproofing += 2;
        baseWellness += 0.12;
      } else if (config.element === 'wood') {
        baseGreen += 10;
        baseWellness += 0.15;
      } else {
        baseRate += 150;
        baseWellness += 0.08;
      }

      if (config.lighting === 'sunset') {
        baseWellness += 0.10;
        baseSoundproofing += 3;
      } else if (config.lighting === 'lunar') {
        baseWellness += 0.14;
        baseRate += 250;
      } else if (config.lighting === 'sunrise') {
        baseSoundproofing += 2;
      }

      if (config.automation === 'ai') {
        baseSoundproofing += 4.5;
        baseWellness += 0.11;
        baseRate += 350;
        baseGreen += 5;
      } else if (config.automation === 'moderate') {
        baseSoundproofing += 2.5;
        baseWellness += 0.05;
        baseRate += 150;
      }

      // Safeguard limits
      baseSoundproofing = Math.min(99.4, Math.max(70, baseSoundproofing));
      baseWellness = Math.min(5.00, Math.max(4.00, parseFloat(baseWellness.toFixed(2))));
      baseGreen = Math.min(100, Math.max(65, baseGreen));

      setMetrics({
        occupancy: parseFloat(baseSoundproofing.toFixed(1)),
        satisfaction: baseWellness,
        revpar: baseRate,
        sustainability: baseGreen
      });
      setIsSimulating(false);
    }, 400);

    return () => clearTimeout(timer);
  }, [config]);

  // Visual cues mapping
  const getLightingGradient = () => {
    switch (config.lighting) {
      case 'sunrise':
        return 'from-amber-200 via-rose-300 to-[#12100d]';
      case 'noon':
        return 'from-sky-100 via-amber-50 to-[#12100d]';
      case 'sunset':
        return 'from-[#dfc19c] via-[#a88a62] to-[#12100d]';
      case 'lunar':
        return 'from-indigo-950 via-[#3d352b] to-[#12100d]';
      default:
        return 'from-luxury-gold to-[#12100d]';
    }
  };

  const getElementTexture = () => {
    switch (config.element) {
      case 'stone':
        return 'pattern-stone bg-neutral-900 border-neutral-700/50';
      case 'wood':
        return 'pattern-wood bg-amber-950/60 border-amber-900/40';
      case 'plaster':
        return 'pattern-plaster bg-stone-100 border-stone-200 text-neutral-900';
    }
  };

  return (
    <motion.section 
      id="simulator" 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: 'easeOut' }}
      className="py-24 lg:py-32 bg-luxury-sand/35 text-luxury-dark text-left px-6 lg:px-16"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Module Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-luxury-dark/10 pb-10 mb-16">
          <div className="max-w-2xl">
            <span className="font-mono text-[9px] uppercase tracking-widest text-[#c5a059] font-bold">
              BESPOKE AMBIENCE CONFIGURATOR
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight mt-3 text-luxury-taupe leading-tight">
              Design Your Perfect <br />
              <span className="italic font-light">Sanctuary Atmosphere</span>
            </h2>
          </div>
          <p className="mt-4 md:mt-0 max-w-sm font-sans text-xs sm:text-sm text-luxury-dark/70 font-light leading-relaxed">
            Personalize your upcoming stay. Toggle physical materials, diurnal celestial light, organic fragrances, and concierge intelligence to observe your customized suite specifications.
          </p>
        </div>

        {/* Main interactive split columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          
          {/* Controls Column (7 columns) */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-8 bg-white p-6 md:p-10 rounded-2xl border border-luxury-dark/5 shadow-md">
            <div>
              <div className="flex items-center space-x-2.5 border-b border-luxury-dark/5 pb-4 mb-6">
                <Sliders size={18} className="text-luxury-gold" />
                <h3 className="font-serif text-lg tracking-wide text-luxury-taupe font-medium">
                  Studio Atmosphere Parameters
                </h3>
              </div>

              {/* Terrain Selection */}
              <div className="mb-6">
                <p className="font-mono text-[9px] uppercase tracking-widest text-luxury-gold font-bold mb-3">
                  01. CHOOSE RESERVE LOCATION & TOPOGRAPHY
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                  {[
                    { id: 'alpine', label: 'Alpine Peaks', desc: 'St. Moritz Peaks' },
                    { id: 'coastal', label: 'Amalfi Coastal', desc: 'Cliff-edge Ocean' },
                    { id: 'forest', label: 'Kyoto Bamboo', desc: 'Bespoke Zen Forest' }
                  ].map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setConfig(prev => ({ ...prev, terrain: t.id as any }))}
                      className={`p-3 rounded-xl text-left border transition-all duration-300 cursor-pointer ${
                        config.terrain === t.id
                          ? 'border-luxury-gold bg-[#fbfbf9] text-luxury-gold-dark shadow-sm'
                          : 'border-luxury-dark/5 bg-transparent text-luxury-dark/60 hover:border-luxury-gold/30'
                      }`}
                    >
                      <p className="font-serif text-xs font-semibold">{t.label}</p>
                      <p className="font-sans text-[9px] uppercase mt-1 opacity-65">{t.desc}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Element Finishes */}
              <div className="mb-6">
                <p className="font-mono text-[9px] uppercase tracking-widest text-luxury-gold font-bold mb-3">
                  02. CHOOSE MATERIAL WALL CLADDING
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                  {[
                    { id: 'stone', label: 'Travertine Marble', desc: 'Classic limestone' },
                    { id: 'wood', label: 'Hinoki Cedar wood', desc: 'Scented warmth' },
                    { id: 'plaster', label: 'Volcanic Ash', desc: 'Ancient clay texture' }
                  ].map((e) => (
                    <button
                      key={e.id}
                      onClick={() => setConfig(prev => ({ ...prev, element: e.id as any }))}
                      className={`p-3 rounded-xl text-left border transition-all duration-300 cursor-pointer ${
                        config.element === e.id
                          ? 'border-luxury-gold bg-[#fbfbf9] text-luxury-gold-dark shadow-sm'
                          : 'border-luxury-dark/5 bg-transparent text-luxury-dark/60 hover:border-luxury-gold/30'
                      }`}
                    >
                      <p className="font-serif text-xs font-semibold">{e.label}</p>
                      <p className="font-sans text-[9px] uppercase mt-1 opacity-65">{e.desc}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Lighting State */}
              <div className="mb-6">
                <p className="font-mono text-[9px] uppercase tracking-widest text-luxury-gold font-bold mb-3">
                  03. RESERVE CHRONO LIGHT CYCLE
                </p>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {[
                    { id: 'sunrise', label: 'Golden Sunrise' },
                    { id: 'noon', label: 'Pristine Noon' },
                    { id: 'sunset', label: 'Sunset Glow' },
                    { id: 'lunar', label: 'Lunar Radiance' }
                  ].map((l) => (
                    <button
                      key={l.id}
                      onClick={() => setConfig(prev => ({ ...prev, lighting: l.id as any }))}
                      className={`p-2.5 rounded-xl text-center border transition-all duration-300 cursor-pointer ${
                        config.lighting === l.id
                          ? 'border-luxury-gold bg-[#fbfbf9] text-luxury-gold-dark shadow-sm'
                          : 'border-luxury-dark/5 bg-transparent text-luxury-dark/60 hover:border-luxury-gold/30'
                      }`}
                    >
                      <p className="font-serif text-[11px] font-semibold">{l.label}</p>
                    </button>
                   ))}
                </div>
              </div>

              {/* Fragrance State */}
              <div className="mb-6">
                <p className="font-mono text-[9px] uppercase tracking-widest text-luxury-gold font-bold mb-3">
                  04. SENSORY FRAGRANCE ENHANCEMENT
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                  {[
                    { id: 'cedarwood', label: 'Wild Vetiver Scent' },
                    { id: 'rosemary', label: 'Amalfi Rosemary' },
                    { id: 'hinoki', label: 'Primal Japanese Hinoki' }
                  ].map((f) => (
                    <button
                      key={f.id}
                      onClick={() => setConfig(prev => ({ ...prev, fragrance: f.id as any }))}
                      className={`p-2.5 rounded-xl text-center border transition-all duration-300 cursor-pointer ${
                        config.fragrance === f.id
                          ? 'border-luxury-gold bg-[#fbfbf9] text-luxury-gold-dark shadow-sm'
                          : 'border-luxury-dark/5 bg-transparent text-luxury-dark/60 hover:border-luxury-gold/30'
                      }`}
                    >
                      <p className="font-sans text-[10px] tracking-wider uppercase">{f.label}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Butler Level */}
              <div>
                <p className="font-mono text-[9px] uppercase tracking-widest text-luxury-gold font-bold mb-3">
                  05. PERSONAL CONCIERGE LEVEL
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'none', label: 'Pure Offline Retreat', desc: 'Absolute privacy' },
                    { id: 'moderate', label: 'Classic Digital', desc: 'Bespoke smart tablet' },
                    { id: 'ai', label: 'Elite Dedicated Butler', desc: '24/7 telepathic service' }
                  ].map((a) => (
                    <button
                      key={a.id}
                      onClick={() => setConfig(prev => ({ ...prev, automation: a.id as any }))}
                      className={`p-3 rounded-xl text-left border transition-all duration-300 cursor-pointer ${
                        config.automation === a.id
                          ? 'border-luxury-gold bg-[#fbfbf9] text-luxury-gold-dark shadow-sm'
                          : 'border-luxury-dark/5 bg-transparent text-luxury-dark/60 hover:border-luxury-gold/30'
                      }`}
                    >
                      <p className="font-serif text-xs font-semibold">{a.label}</p>
                      <p className="font-sans text-[9px] uppercase mt-1 opacity-65">{a.desc}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <p className="font-mono text-[8px] text-luxury-dark/30 tracking-widest leading-relaxed pt-4 border-t border-luxury-dark/5">
              NOTICE: SELECTIONS INTERCONNECT TO GENERATE YOUR REAL-TIME BESPOKE AMBIENCE PROFILE READY FOR BOOKING.
            </p>
          </div>

          {/* Interactive Rendering and Performance Output (5 columns) */}
          <div className="lg:col-span-5 xl:col-span-5 flex flex-col justify-between bg-luxury-dark text-white rounded-2xl p-6 md:p-8 relative overflow-hidden border border-white/5 shadow-xl">
            {/* Visual simulation feedback block */}
            <motion.div className="relative h-48 rounded-xl overflow-hidden mb-6 flex flex-col justify-between p-4 border border-white/10 shadow-inner"
              animate={{ scale: [1, 1.01, 1], rotate: [0, 0.2, 0] }}
              transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
            >
              
              {/* Dynamic luxury lighting viewport gradient element based on config */}
              <div className={`absolute inset-0 bg-gradient-to-tr ${getLightingGradient()} animate-fade-in duration-500 z-0`} />
              
              {/* Overlay grid lines to make it look like a vector mockup */}
              <div className="absolute inset-0 opacity-15 pointer-events-none z-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:14px_14px]" />

              <div className="relative z-10 flex items-center justify-between">
                <span className="font-mono text-[8.5px] uppercase tracking-widest text-[#fbfbf9]/60 bg-white/10 px-2 py-0.5 rounded border border-white/5">
                  VISUAL SUITE VIEWPORT
                </span>
                <span className="font-mono text-[8.5px] text-[#fbfbf9]/40">
                  REF: {config.terrain.toUpperCase()}_STAGE
                </span>
              </div>

              {/* Simulated resort structural overlay based on selected materials */}
              <div className="relative z-10 flex flex-col items-center justify-center my-auto">
                <div className={`px-5 py-3.5 rounded-lg border flex items-center space-x-3 transition-all duration-300 ${getElementTexture()}`}>
                  <Compass className="w-5 h-5 text-luxury-gold animate-spin" style={{ animationDuration: '6s' }} />
                  <div>
                    <p className="font-serif text-sm tracking-wide text-white uppercase leading-none font-bold">
                      {config.element === 'stone' ? 'Volcanic limestone walls' : config.element === 'wood' ? 'Hinoki cedar wood beams' : 'Crushed Earth Plaster'}
                    </p>
                    <p className="font-sans text-[8px] text-white/80 tracking-wider uppercase mt-1 leading-none font-bold">
                      {config.fragrance === 'cedarwood' ? 'Vetiver Aura Circulating' : config.fragrance === 'rosemary' ? 'Brine Rosemary Diffusing' : 'Hinoki Woods Purifying'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="relative z-10 flex items-center justify-between font-mono text-[8px] text-white/50">
                <div className="flex items-center space-x-1">
                  <div className={`w-1.5 h-1.5 rounded-full ${isSimulating ? 'bg-amber-400' : 'bg-emerald-400 animate-pulse'}`} />
                  <span>{isSimulating ? 'RECALCULATING PROFILE...' : 'SUITE AMBIENCE READY'}</span>
                </div>
                <span>SCALE: 1:1 REALTIME</span>
              </div>
            </motion.div>

            {/* Performance Indicators block */}
            <div className="flex-1 flex flex-col justify-between">
              <div>
                <h4 className="font-serif text-base tracking-wide text-white border-b border-white/5 pb-3 mb-4">
                  Calculated Suite Specifications
                </h4>

                {/* Grid stats values */}
                <div className="space-y-4">
                  
                  {/* Acoustics soundproofing */}
                  <div className="bg-white/2 border border-white/5 p-3 rounded-xl flex items-center justify-between">
                    <div>
                      <p className="font-sans text-[9px] uppercase tracking-widest text-white/50">
                        SUITED SPECTRUM ACOUSTICS (SOUNDPROOFING)
                      </p>
                      <h5 className="font-serif text-xl tracking-tight text-white mt-0.5">
                        {isSimulating ? '...' : `${metrics.occupancy}% Isolated`}
                      </h5>
                    </div>
                    <div className="w-16 bg-white/10 h-1.5 rounded-full overflow-hidden">
                      <div 
                        className="bg-luxury-gold h-full rounded-full transition-all duration-500"
                        style={{ width: `${isSimulating ? 20 : metrics.occupancy}%` }}
                      />
                    </div>
                  </div>

                  {/* Personalized bio-resonance */}
                  <div className="bg-white/2 border border-white/5 p-3 rounded-xl flex items-center justify-between">
                    <div>
                      <p className="font-sans text-[9px] uppercase tracking-widest text-white/50">
                        BIO-RESONANCE & COMFORT INDEX
                      </p>
                      <h5 className="font-serif text-xl tracking-tight text-luxury-gold mt-0.5 flex items-center font-bold">
                        {isSimulating ? '...' : `${metrics.satisfaction}`}
                        <Star size={14} className="text-luxury-gold fill-luxury-gold ml-1.5" />
                      </h5>
                    </div>
                    <span className="font-mono text-[9px] text-[#fbfbf9]/40 uppercase font-bold">
                      PERFECT REST
                    </span>
                  </div>

                  {/* Price */}
                  <div className="bg-white/2 border border-white/5 p-3 rounded-xl flex items-center justify-between">
                    <div>
                      <p className="font-sans text-[9px] uppercase tracking-widest text-white/50">
                        ESTIMATED DAILY SUITE PACKAGE RATE
                      </p>
                      <h5 className="font-serif text-xl tracking-tight text-white mt-0.5 font-bold text-luxury-gold">
                        {isSimulating ? '...' : `$${metrics.revpar}`}
                      </h5>
                    </div>
                    <span className="font-mono text-[9px] text-[#fbfbf9]/40 uppercase font-bold">
                      ALL-INCLUSIVE SECLUSION
                    </span>
                  </div>

                  {/* Ecological footprint */}
                  <div className="bg-white/2 border border-white/5 p-3 rounded-xl flex items-center justify-between">
                    <div>
                      <p className="font-sans text-[9px] uppercase tracking-widest text-white/50">
                        ECOLOGIC SUITE CLEAN ENERGY
                      </p>
                      <h5 className="font-serif text-xl tracking-tight text-white mt-0.5">
                        {isSimulating ? '...' : `${metrics.sustainability}% Solar`}
                      </h5>
                    </div>
                    <div className="w-16 bg-white/10 h-1.5 rounded-full overflow-hidden">
                      <div 
                        className="bg-emerald-500 h-full rounded-full transition-all duration-500"
                        style={{ width: `${isSimulating ? 20 : metrics.sustainability}%` }}
                      />
                    </div>
                  </div>

                </div>
              </div>

              <div className="mt-8 border-t border-white/5 pt-4 flex items-center justify-between text-[#fbfbf9]/40 font-mono text-[9px]">
                <span>L'HORIZON UNIQUE RESERVATION KEY</span>
                <span className="text-luxury-gold font-bold">SECURED SESSION</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </motion.section>
  );
}
