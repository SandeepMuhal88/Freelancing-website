/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'motion/react';
import { PROJECTS_DATA } from '../data';
import { Project } from '../types';
import { ArrowUpRight, X, MapPin, Calendar, Crown, Diamond } from 'lucide-react';

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.1 });

  const categories = [
    'All', 'Elite Penthouse Suite', 'Panoramic Ocean Estate',
    'Classic Garden Villa', 'Lagoon Sanctuary Villa', 'Heritage Grand Suite', 'Exclusive Beach Villa'
  ];

  const filteredProjects = selectedCategory === 'All'
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter(p => p.category === selectedCategory);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="py-24 lg:py-32 px-6 lg:px-16 relative overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #fdf8ef 0%, #f9f2e2 60%, #f3e9d2 100%)' }}
    >
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(184,144,42,0.07) 0%, transparent 70%)' }} />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row md:items-end justify-between pb-10 mb-8"
        >
          <div className="max-w-2xl">
            <span className="royal-badge">L'HORIZON SUITE & VILLA RESERVES</span>
            <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl tracking-tight mt-4 leading-tight">
              <span className="text-[#3d2415] font-light">Exquisite Sanctuaries.</span>
              <br />
              <span className="shimmer-text font-bold italic">Crafted for Peace.</span>
            </h2>
          </div>
          <p className="mt-4 md:mt-0 max-w-sm font-garamond text-lg text-[rgba(61,36,21,0.55)] font-light leading-relaxed italic">
            Click any suite to view full blueprints, amenities, and bespoke custom features.
          </p>
        </motion.div>
        <div className="ornamental-line mb-10" />

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap gap-2 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`font-cinzel text-[9px] tracking-[0.18em] uppercase py-2 px-5 rounded-full border transition-all duration-300 cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[rgba(107,30,61,0.08)] text-[#6b1e3d] border-[rgba(107,30,61,0.35)]'
                  : 'bg-transparent text-[rgba(61,36,21,0.40)] border-[rgba(184,144,42,0.20)] hover:border-[rgba(184,144,42,0.45)] hover:text-[#3d2415]'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, delay: idx * 0.07 }}
                whileHover={{ y: -6 }}
                onClick={() => setSelectedProject(project)}
                className="group cursor-pointer flex flex-col justify-between rounded-2xl overflow-hidden royal-card border border-[rgba(184,144,42,0.15)] hover:border-[rgba(184,144,42,0.40)]"
              >
                {/* Image */}
                <div className="relative h-64 w-full overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.08] brightness-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#3d2415]/60 via-transparent to-transparent" />
                  <div className="absolute top-3 right-3 bg-[rgba(253,248,239,0.92)] backdrop-blur-sm border border-[rgba(184,144,42,0.25)] rounded-full p-2 text-[#b8902a] scale-90 group-hover:scale-100 group-hover:border-[#b8902a] transition-all duration-300">
                    <ArrowUpRight size={16} />
                  </div>
                  <div className="absolute bottom-3 left-3 bg-[rgba(253,248,239,0.90)] backdrop-blur-sm rounded-md px-3 py-1.5 font-cinzel text-[8px] tracking-[0.15em] uppercase text-[#b8902a] border border-[rgba(184,144,42,0.25)]">
                    {project.category}
                  </div>
                </div>

                {/* Info */}
                <div className="p-6 flex-1 flex flex-col justify-between bg-white/80">
                  <div>
                    <div className="flex items-center space-x-1.5 text-[rgba(61,36,21,0.35)] font-mono text-[9px] tracking-wider uppercase mb-2">
                      <MapPin size={10} className="text-[#b8902a]" />
                      <span>{project.location.split(',')[1]?.trim() || project.location}</span>
                    </div>
                    <h3 className="font-playfair text-xl sm:text-2xl text-[#3d2415] font-medium tracking-tight group-hover:text-[#b8902a] transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="font-sans text-xs text-[rgba(61,36,21,0.45)] font-light mt-2 line-clamp-2 leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[rgba(184,144,42,0.15)] grid grid-cols-2 gap-4">
                    <div className="flex flex-col">
                      <span className="font-cinzel text-[8px] tracking-[0.15em] text-[rgba(61,36,21,0.30)] uppercase">{project.metrics.firstLabel}</span>
                      <span className="font-playfair text-base text-[#3d2415] font-medium mt-0.5">{project.metrics.firstValue}</span>
                    </div>
                    <div className="flex flex-col border-l border-[rgba(184,144,42,0.15)] pl-4">
                      <span className="font-cinzel text-[8px] tracking-[0.15em] text-[rgba(61,36,21,0.30)] uppercase">{project.metrics.secondLabel}</span>
                      <span className="shimmer-text-slow font-playfair text-base font-bold mt-0.5">{project.metrics.secondValue}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Detail Drawer */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex justify-end items-stretch"
              style={{ background: 'rgba(61,36,21,0.45)', backdropFilter: 'blur(8px)' }}
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 26, stiffness: 220 }}
                className="w-full max-w-2xl h-full overflow-y-auto shadow-2xl flex flex-col"
                style={{ background: 'linear-gradient(160deg, #fdf8ef 0%, #f9f2e2 100%)', borderLeft: '1px solid rgba(184,144,42,0.25)' }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="p-6 md:p-10">
                  {/* Drawer Header */}
                  <div className="flex items-center justify-between border-b border-[rgba(184,144,42,0.18)] pb-6 mb-8">
                    <div className="flex items-center space-x-3">
                      <Crown size={16} className="text-[#b8902a]" />
                      <span className="font-cinzel text-[9px] tracking-[0.2em] text-[#b8902a] uppercase">{selectedProject.category}</span>
                    </div>
                    <button
                      onClick={() => setSelectedProject(null)}
                      className="p-2 rounded-full border border-[rgba(184,144,42,0.20)] hover:border-[#b8902a] text-[rgba(61,36,21,0.40)] hover:text-[#b8902a] transition-all duration-300 cursor-pointer"
                    >
                      <X size={18} />
                    </button>
                  </div>

                  {/* Banner */}
                  <div className="relative h-64 md:h-80 w-full rounded-xl overflow-hidden mb-6 border border-[rgba(184,144,42,0.22)]">
                    <img src={selectedProject.image} alt={selectedProject.title} referrerPolicy="no-referrer" className="w-full h-full object-cover brightness-90" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#3d2415]/50 via-transparent to-transparent" />
                    <div className="absolute top-3 left-3 w-6 h-6 border-t border-l border-[#b8902a] rounded-tl-md opacity-80" />
                    <div className="absolute top-3 right-3 w-6 h-6 border-t border-r border-[#b8902a] rounded-tr-md opacity-80" />
                    <div className="absolute bottom-3 left-3 w-6 h-6 border-b border-l border-[#b8902a] rounded-bl-md opacity-80" />
                    <div className="absolute bottom-3 right-3 w-6 h-6 border-b border-r border-[#b8902a] rounded-br-md opacity-80" />
                  </div>

                  <h3 className="font-playfair text-3xl md:text-4xl text-[#3d2415] font-semibold leading-tight">{selectedProject.title}</h3>

                  <div className="flex flex-wrap items-center gap-6 mt-4 pb-6 border-b border-[rgba(184,144,42,0.15)]">
                    <div className="flex items-center space-x-2 text-[rgba(61,36,21,0.50)] font-sans text-xs">
                      <MapPin size={13} className="text-[#b8902a]" />
                      <span>{selectedProject.location}</span>
                    </div>
                    <div className="flex items-center space-x-2 font-cinzel text-[10px] text-[#b8902a] tracking-[0.15em]">
                      <Calendar size={13} />
                      <span>{selectedProject.year}</span>
                    </div>
                  </div>

                  <div className="mt-6">
                    <h4 className="royal-badge mb-3">THE RESERVE BRIEF</h4>
                    <p className="font-garamond text-lg text-[rgba(61,36,21,0.60)] font-light leading-relaxed italic">{selectedProject.description}</p>
                  </div>

                  <div className="mt-8">
                    <h4 className="royal-badge mb-4">SIGNATURE SPECIFICATIONS</h4>
                    <div className="space-y-3">
                      {selectedProject.details.map((detail, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.08 }}
                          className="flex items-start space-x-3 royal-glass p-3 rounded-lg"
                        >
                          <Diamond size={14} className="mt-0.5 text-[#b8902a] flex-shrink-0" />
                          <p className="font-sans text-sm text-[rgba(61,36,21,0.55)] font-light leading-relaxed">{detail}</p>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mx-6 md:mx-10 mb-6 md:mb-10 mt-4 pt-6 border-t border-[rgba(184,144,42,0.15)] royal-glass rounded-xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <h5 className="font-playfair text-sm text-[#3d2415] font-semibold">Ultimate Comfort Specifications</h5>
                    <p className="font-sans text-[11px] text-[rgba(61,36,21,0.45)] mt-0.5 leading-relaxed max-w-xs">Each reservation includes full butler services and bespoke culinary programs.</p>
                  </div>
                  <div className="flex space-x-6 text-right flex-shrink-0">
                    <div className="flex flex-col">
                      <span className="font-cinzel text-[8px] text-[rgba(61,36,21,0.30)] tracking-[0.15em] uppercase">{selectedProject.metrics.firstLabel}</span>
                      <span className="font-playfair text-lg text-[#3d2415] font-medium mt-0.5">{selectedProject.metrics.firstValue}</span>
                    </div>
                    <div className="flex flex-col border-l border-[rgba(184,144,42,0.18)] pl-6">
                      <span className="font-cinzel text-[8px] text-[rgba(61,36,21,0.30)] tracking-[0.15em] uppercase">{selectedProject.metrics.secondLabel}</span>
                      <span className="shimmer-text font-playfair text-lg font-bold mt-0.5">{selectedProject.metrics.secondValue}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
