/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, MessageSquare, ArrowLeft, ArrowRight, Quote } from 'lucide-react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutValentin from './components/AboutValentin';
import Projects from './components/Projects';
import Expertise from './components/Expertise';
import ResortSimulator from './components/ResortSimulator';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

import { TESTIMONIALS_DATA } from './data';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // Smooth scroll click handler
  const handleScrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    
    const targetElement = document.getElementById(sectionId);
    if (targetElement) {
      const navbarHeight = 72; // height of glass navbar
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navbarHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // Set up intersection observer to dynamically track active navigation highlights on scroll
  useEffect(() => {
    const sections = ['hero', 'about', 'expertise', 'projects', 'simulator', 'contact'];
    
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200; // Offset line to trigger navigation a bit early
      
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop - 72;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS_DATA.length);
  };

  const prevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + TESTIMONIALS_DATA.length) % TESTIMONIALS_DATA.length);
  };

  return (
    <div id="full-portfolio" className="relative bg-luxury-sand min-h-screen text-luxury-dark font-sans antialiased overflow-x-hidden selection:bg-luxury-gold selection:text-luxury-dark">
      
      {/* Editorial Luxury Header Navigation */}
      <Navbar onNavClick={handleScrollToSection} activeSection={activeSection} />

      {/* Cinematic Resort Hero Landing Stage */}
      <Hero onExploreWorkClick={() => handleScrollToSection('projects')} />

      {/* About Section: Biography and Pillars */}
      <AboutValentin />

      {/* Services, Skills, and Architectures Overview */}
      <Expertise />

      {/* Selected Case Studies and Project Showcase Grid */}
      <Projects />

      {/* Interactive Resort Experience Simulator and Telemetry Lab */}
      <ResortSimulator />

      {/* Core Editorial Reviews & Testimonials Section */}
      <section 
        id="journal" 
        className="py-24 bg-luxury-champagne text-luxury-dark overflow-hidden relative border-t border-b border-luxury-dark/5 px-6 lg:px-16"
      >
        {/* Ambient atmospheric lighting */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-luxury-gold/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <span className="font-mono text-[9px] uppercase tracking-widest text-[#c5a059] font-bold">
            JOURNAL OF THE WORLDWIDE ELITE
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight mt-3 text-luxury-taupe leading-tight">
            Journals of Our <span className="italic font-light text-[#c5a059]">Esteemed Guests.</span>
          </h2>

          <div className="mt-16 relative">
            <Quote className="absolute -top-10 left-12 w-24 h-24 text-luxury-dark/5 pointer-events-none stroke-[0.5]" />
            
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="space-y-6"
              >
                <div className="flex justify-center space-x-1">
                  {[...Array(TESTIMONIALS_DATA[activeTestimonial].rating)].map((_, i) => (
                    <Star key={i} size={14} className="text-luxury-gold fill-luxury-gold" />
                  ))}
                </div>

                <p className="font-serif text-lg sm:text-xl md:text-2xl font-light text-luxury-taupe leading-relaxed italic max-w-2xl mx-auto">
                  "{TESTIMONIALS_DATA[activeTestimonial].quote}"
                </p>

                <div className="pt-6 border-t border-luxury-dark/5 inline-block">
                  <p className="font-serif text-base text-luxury-gold font-medium">
                    {TESTIMONIALS_DATA[activeTestimonial].author}
                  </p>
                  <p className="font-mono text-[9px] tracking-wider text-luxury-dark/50 uppercase mt-1">
                    {TESTIMONIALS_DATA[activeTestimonial].role} • {TESTIMONIALS_DATA[activeTestimonial].property}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Slider triggers */}
            <div className="flex items-center justify-center space-x-8 mt-12">
              <button
                onClick={prevTestimonial}
                className="p-3.5 rounded-full border border-luxury-dark/10 hover:border-luxury-gold text-luxury-dark/50 hover:text-luxury-gold transition-all duration-300 shadow cursor-pointer"
              >
                <ArrowLeft size={14} />
              </button>
              
              <div className="flex space-x-2">
                {TESTIMONIALS_DATA.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveTestimonial(idx)}
                    className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                      activeTestimonial === idx ? 'bg-luxury-gold w-4' : 'bg-luxury-dark/20'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={nextTestimonial}
                className="p-3.5 rounded-full border border-luxury-dark/10 hover:border-luxury-gold text-luxury-dark/50 hover:text-luxury-gold transition-all duration-300 shadow cursor-pointer"
              >
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Consultation Inquiry Form Section */}
      <ContactSection />

      {/* Premium Baselines Footer */}
      <Footer />

    </div>
  );
}
