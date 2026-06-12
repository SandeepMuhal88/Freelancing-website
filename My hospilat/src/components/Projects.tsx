/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROJECTS_DATA } from '../data';
import { Project } from '../types';
import { ArrowUpRight, X, MapPin, Calendar, CheckCircle } from 'lucide-react';

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = [
    'All', 
    'Elite Penthouse Suite', 
    'Panoramic Ocean Estate', 
    'Classic Garden Villa', 
    'Lagoon Sanctuary Villa', 
    'Heritage Grand Suite', 
    'Exclusive Beach Villa'
  ];

  const filteredProjects = selectedCategory === 'All'
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter(p => p.category === selectedCategory);

  return (
    <section 
      id="projects" 
      className="py-24 lg:py-32 bg-luxury-champagne text-luxury-dark px-6 lg:px-16"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-luxury-dark/10 pb-10 mb-16">
          <div className="max-w-2xl">
            <span className="font-mono text-[9px] uppercase tracking-widest text-[#c5a059] font-bold">
              L'HORIZON SUITE & VILLA RESERVES
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight mt-3 text-luxury-taupe leading-tight">
              Exquisite Sanctuaries. <br />
              <span className="italic font-light">Crafted for Peace.</span>
            </h2>
          </div>
          <p className="mt-4 md:mt-0 max-w-sm font-sans text-xs sm:text-sm text-luxury-dark/70 font-light leading-relaxed">
            Discover our meticulously designed personal reserves. Offering spacious oceanfronts, secluded forest properties, and high alpine chalets. Click to view custom amenities and guest blueprints.
          </p>
        </div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`text-[10px] md:text-xs font-sans tracking-widest uppercase py-2 px-5 rounded-full border transition-all duration-300 cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#1a1a1a] text-white border-transparent shadow'
                  : 'bg-transparent text-luxury-taupe/60 border-luxury-dark/10 hover:border-luxury-taupe/40 hover:text-luxury-taupe'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                onClick={() => setSelectedProject(project)}
                className="group cursor-pointer flex flex-col justify-between border border-luxury-dark/5 bg-luxury-sand/40 hover:bg-luxury-sand/90 rounded-2xl overflow-hidden p-4 transition-all duration-300"
              >
                {/* Visual Image container with ultra zoom */}
                <div id={`project-card-image-${project.id}`} className="relative h-64 w-full rounded-xl overflow-hidden mb-5">
                  <img
                    src={project.image}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  {/* Subtle ambient fog lighting overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute top-3 right-3 bg-luxury-dark/80 backdrop-blur-md border border-white/10 rounded-full p-2 text-luxury-gold scale-90 group-hover:scale-100 transition-all duration-300">
                    <ArrowUpRight size={16} />
                  </div>
                  
                  {/* Category Pill Tag */}
                  <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-md rounded-md px-3 py-1 font-mono text-[8px] uppercase tracking-wider text-luxury-dark font-bold">
                    {project.category}
                  </div>
                </div>

                {/* Information Block */}
                <div className="px-1 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center space-x-1.5 text-luxury-taupe/50 font-mono text-[9px] tracking-wider uppercase">
                      <MapPin size={10} className="text-luxury-gold" />
                      <span>{project.location.split(',')[1] || project.location}</span>
                    </div>

                    <h3 className="font-serif text-xl sm:text-2xl text-luxury-taupe font-medium tracking-tight mt-1 group-hover:text-luxury-gold-dark transition-colors">
                      {project.title}
                    </h3>

                    <p className="font-sans text-xs text-luxury-dark/70 font-light mt-2 line-clamp-2 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Operational Metrics summary on card */}
                  <div className="mt-5 pt-4 border-t border-luxury-dark/5 grid grid-cols-2 gap-4">
                    <div className="flex flex-col">
                      <span className="font-mono text-[8px] tracking-wider text-luxury-dark/40 uppercase font-semibold">
                        {project.metrics.firstLabel}
                      </span>
                      <span className="font-serif text-base text-luxury-taupe font-medium mt-0.5">
                        {project.metrics.firstValue}
                      </span>
                    </div>
                    <div className="flex flex-col border-l border-luxury-dark/5 pl-4">
                      <span className="font-mono text-[8px] tracking-wider text-luxury-dark/40 uppercase font-semibold">
                        {project.metrics.secondLabel}
                      </span>
                      <span className="font-mono text-xs text-luxury-gold font-bold mt-0.5">
                        {project.metrics.secondValue}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Big Detail Slide-Out overlay Drawer / Modal */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-[#12100d]/80 backdrop-blur-md flex justify-end items-stretch"
              onClick={() => setSelectedProject(null)}
            >
              {/* Drawer Container */}
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 26, stiffness: 220 }}
                className="w-full max-w-2xl bg-luxury-champagne h-full overflow-y-auto shadow-2xl p-6 md:p-10 text-luxury-dark flex flex-col justify-between"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Drawer Header */}
                <div>
                  <div className="flex items-center justify-between border-b border-luxury-dark/10 pb-6 mb-8">
                    <div className="flex items-center space-x-2">
                      <span className="p-1 rounded bg-luxury-gold/10 text-luxury-gold font-mono text-[9px] uppercase tracking-wider font-semibold">
                        {selectedProject.category}
                      </span>
                      <span className="font-mono text-[10px] text-luxury-dark/40 font-bold">
                        PRESIDENTIAL RESERVE BLUEPRINT
                      </span>
                    </div>
                    <button
                      onClick={() => setSelectedProject(null)}
                      className="p-2 rounded-full hover:bg-luxury-sand text-luxury-dark/70 hover:text-luxury-dark transition-all duration-300 cursor-pointer"
                    >
                      <X size={18} />
                    </button>
                  </div>

                  {/* Main Drawer Banner */}
                  <div className="relative h-64 md:h-80 w-full rounded-xl overflow-hidden mb-6">
                    <img
                      src={selectedProject.image}
                      alt={selectedProject.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                  </div>

                  {/* Title & Metadata */}
                  <h3 className="font-serif text-3xl md:text-4xl text-luxury-taupe font-normal leading-tight">
                    {selectedProject.title}
                  </h3>
                  
                  <div className="flex flex-wrap items-center gap-6 mt-4 pb-6 border-b border-luxury-dark/10 text-xs text-luxury-dark/60 font-light">
                    <div className="flex items-center space-x-1.5">
                      <MapPin size={13} className="text-luxury-gold" />
                      <span>{selectedProject.location}</span>
                    </div>
                    <div className="flex items-center space-x-1.5 font-mono text-[11px] font-bold text-luxury-gold">
                      <Calendar size={13} className="text-luxury-gold" />
                      <span>{selectedProject.year}</span>
                    </div>
                  </div>

                  {/* Description Case */}
                  <div className="mt-6">
                    <h4 className="font-mono text-[9px] uppercase tracking-widest text-luxury-gold font-bold mb-2">
                      THE RESERVE BRIEF
                    </h4>
                    <p className="font-sans text-sm text-luxury-dark/80 font-light leading-relaxed">
                      {selectedProject.description}
                    </p>
                  </div>

                  {/* Key achievements Checklist */}
                  <div className="mt-8">
                    <h4 className="font-mono text-[9px] uppercase tracking-widest text-luxury-gold font-bold mb-4">
                      SIGNATURE SANCTUARY SPECIFICATIONS
                    </h4>
                    <div className="space-y-3">
                      {selectedProject.details.map((detail, index) => (
                        <div key={index} className="flex items-start space-x-3 bg-luxury-sand/40 p-3 rounded-lg border border-luxury-dark/5">
                          <CheckCircle size={15} className="mt-0.5 text-luxury-gold flex-shrink-0" />
                          <p className="font-sans text-xs sm:text-sm text-luxury-dark/80 font-light leading-relaxed">
                            {detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom stats callout */}
                <div className="mt-12 pt-6 border-t border-luxury-dark/10 bg-luxury-sand rounded-xl p-5 flex items-center justify-between shadow-sm">
                  <div>
                    <h5 className="font-serif text-sm text-luxury-taupe font-semibold">
                      Ultimate Comfort Specifications
                    </h5>
                    <p className="font-sans text-[11px] text-luxury-dark/60 mt-0.5 max-w-sm leading-relaxed">
                      Each reservation includes full-time private butler services, bespoke culinary programs, and access to all sanctuary thermal wellness circuits.
                    </p>
                  </div>
                  <div className="flex space-x-6 text-right">
                    <div className="flex flex-col">
                      <span className="font-mono text-[8px] text-luxury-dark/40 uppercase font-semibold">
                        {selectedProject.metrics.firstLabel}
                      </span>
                      <span className="font-serif text-lg text-luxury-taupe font-medium">
                        {selectedProject.metrics.firstValue}
                      </span>
                    </div>
                    <div className="flex flex-col border-l border-luxury-dark/10 pl-6">
                      <span className="font-mono text-[8px] text-luxury-dark/40 uppercase font-semibold">
                        {selectedProject.metrics.secondLabel}
                      </span>
                      <span className="font-mono text-sm text-luxury-gold font-bold">
                        {selectedProject.metrics.secondValue}
                      </span>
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
