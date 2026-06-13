/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'motion/react';
import { Star, ArrowLeft, ArrowRight, Crown, Diamond } from 'lucide-react';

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
  const testimonialsRef = useRef<HTMLElement>(null);
  const inView = useInView(testimonialsRef, { once: true, amount: 0.3 });

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS_DATA.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handleScrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const targetElement = document.getElementById(sectionId);
    if (targetElement) {
      const navbarHeight = 72;
      const offsetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const sections = ['hero', 'about', 'expertise', 'projects', 'simulator', 'journal', 'contact'];
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop - 72;
          if (scrollPosition >= top && scrollPosition < top + el.offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const nextTestimonial = () => setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS_DATA.length);
  const prevTestimonial = () => setActiveTestimonial((prev) => (prev - 1 + TESTIMONIALS_DATA.length) % TESTIMONIALS_DATA.length);

  return (
    <div
      id="full-portfolio"
      className="relative min-h-screen font-sans antialiased overflow-x-hidden"
      style={{ background: '#fdf8ef', color: '#3d2415' }}
    >

      <Navbar onNavClick={handleScrollToSection} activeSection={activeSection} />
      <Hero onExploreWorkClick={() => handleScrollToSection('projects')} />
      <AboutValentin />
      <Expertise />
      <Projects />
      <ResortSimulator />

      {/* ══ Royal Testimonials ══ */}
      <motion.section
        id="journal"
        ref={testimonialsRef}
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8 }}
        className="py-24 relative overflow-hidden px-6 lg:px-16"
        style={{ background: 'linear-gradient(160deg, #f3e9d2 0%, #fdf8ef 60%, #f9f2e2 100%)' }}
      >
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 60% 70% at 50% 50%, rgba(184,144,42,0.06) 0%, transparent 70%)' }} />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center justify-center space-x-4 mb-5">
              <div className="h-[1px] w-16" style={{ background: 'linear-gradient(90deg, transparent, rgba(184,144,42,0.65))' }} />
              <Crown size={22} className="text-[#b8902a]" />
              <div className="h-[1px] w-16" style={{ background: 'linear-gradient(90deg, rgba(184,144,42,0.65), transparent)' }} />
            </div>
            <span className="royal-badge block mb-3">JOURNAL OF THE WORLDWIDE ELITE</span>
            <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-tight">
              <span className="text-[rgba(61,36,21,0.65)] font-light">Words from Our </span>
              <span className="shimmer-text font-bold italic">Esteemed Guests.</span>
            </h2>
          </motion.div>

          <div className="ornamental-line my-8" />

          {/* Testimonial Card */}
          <div className="mt-8 relative">
            <motion.div
              animate={{ opacity: [0.04, 0.10, 0.04] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-8 left-4 font-playfair text-[140px] leading-none text-[#b8902a] pointer-events-none select-none italic"
            >
              "
            </motion.div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="relative rounded-2xl p-8 md:p-12"
                style={{ background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(16px)', border: '1px solid rgba(184,144,42,0.22)', boxShadow: '0 8px 48px rgba(61,36,21,0.09), inset 0 1px 0 rgba(255,255,255,0.95)' }}
              >
                {/* Corner ornaments */}
                <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-[rgba(184,144,42,0.40)] rounded-tl-md pointer-events-none" />
                <div className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-[rgba(184,144,42,0.40)] rounded-tr-md pointer-events-none" />
                <div className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-[rgba(184,144,42,0.40)] rounded-bl-md pointer-events-none" />
                <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-[rgba(184,144,42,0.40)] rounded-br-md pointer-events-none" />

                {/* Stars */}
                <div className="flex justify-center space-x-1.5 mb-6">
                  {[...Array(TESTIMONIALS_DATA[activeTestimonial].rating)].map((_, i) => (
                    <motion.div key={i} initial={{ scale: 0, rotate: -20 }} animate={{ scale: 1, rotate: 0 }} transition={{ delay: i * 0.06 }}>
                      <Star size={14} className="text-[#b8902a] fill-[#b8902a]" />
                    </motion.div>
                  ))}
                </div>

                <p className="font-garamond text-xl sm:text-2xl md:text-3xl font-light text-[rgba(61,36,21,0.70)] leading-relaxed italic max-w-2xl mx-auto">
                  "{TESTIMONIALS_DATA[activeTestimonial].quote}"
                </p>

                <div className="pt-6 mt-6 border-t border-[rgba(184,144,42,0.18)]">
                  <div className="flex items-center justify-center space-x-3">
                    <Diamond size={10} className="text-[#b8902a]" />
                    <p className="font-playfair text-base text-[#b8902a] font-semibold">
                      {TESTIMONIALS_DATA[activeTestimonial].author}
                    </p>
                    <Diamond size={10} className="text-[#b8902a]" />
                  </div>
                  <p className="font-cinzel text-[9px] tracking-[0.2em] text-[rgba(61,36,21,0.30)] uppercase mt-1">
                    {TESTIMONIALS_DATA[activeTestimonial].role} • {TESTIMONIALS_DATA[activeTestimonial].property}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex items-center justify-center space-x-6 mt-8">
              <motion.button
                whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}
                onClick={prevTestimonial}
                className="p-3 rounded-full border border-[rgba(184,144,42,0.25)] hover:border-[#b8902a] text-[rgba(61,36,21,0.40)] hover:text-[#b8902a] transition-all duration-300 cursor-pointer"
              >
                <ArrowLeft size={14} />
              </motion.button>
              <div className="flex space-x-2">
                {TESTIMONIALS_DATA.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveTestimonial(idx)}
                    className={`rounded-full transition-all duration-300 cursor-pointer ${
                      activeTestimonial === idx
                        ? 'w-6 h-1.5 bg-[#b8902a]'
                        : 'w-1.5 h-1.5 bg-[rgba(184,144,42,0.30)] hover:bg-[rgba(184,144,42,0.60)]'
                    }`}
                  />
                ))}
              </div>
              <motion.button
                whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}
                onClick={nextTestimonial}
                className="p-3 rounded-full border border-[rgba(184,144,42,0.25)] hover:border-[#b8902a] text-[rgba(61,36,21,0.40)] hover:text-[#b8902a] transition-all duration-300 cursor-pointer"
              >
                <ArrowRight size={14} />
              </motion.button>
            </div>
          </div>
        </div>
      </motion.section>

      <ContactSection />
      <Footer />

    </div>
  );
}
