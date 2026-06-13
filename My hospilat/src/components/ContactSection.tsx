/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'motion/react';
import { Mail, Phone, MapPin, Send, CheckCircle2, Clock, Crown, Diamond } from 'lucide-react';

export default function ContactSection() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    reserve: 'St. Moritz Reserve',
    suiteClass: 'Elite Penthouse Suite',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.1 });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email) return;
    setIsSubmitting(true);
    setTimeout(() => { setIsSubmitting(false); setIsSubmitted(true); }, 1200);
  };

  const handleReset = () => {
    setFormState({ name: '', email: '', reserve: 'St. Moritz Reserve', suiteClass: 'Elite Penthouse Suite', message: '' });
    setIsSubmitted(false);
  };

  const infoItems = [
    { icon: MapPin, label: 'Central HQ & Concierge Desk', value: "Rue de l'Hôtel-de-Ville 24, 1204 Genève, Switzerland" },
    { icon: Phone, label: 'Direct Booking Dispatch', value: '+41 22 849 50 00 (Private Guest Line)' },
    { icon: Clock, label: 'Response Standards', value: 'Private dispatch answers within 2 hours globally' }
  ];

  return (
    <motion.section
      id="contact"
      ref={sectionRef}
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : {}}
      transition={{ duration: 0.8 }}
      className="py-24 lg:py-32 relative overflow-hidden px-6 lg:px-16"
      style={{ background: 'linear-gradient(160deg, #f9f2e2 0%, #fdf8ef 60%, #f3e9d2 100%)' }}
    >
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(184,144,42,0.07) 0%, transparent 70%)' }} />
      <div className="absolute bottom-0 left-0 w-[350px] h-[350px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(107,30,61,0.05) 0%, transparent 70%)' }} />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="lg:col-span-5 text-left flex flex-col lg:sticky lg:top-32"
          >
            <span className="royal-badge">SECURE RESERVATION CONSOLE</span>
            <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl tracking-tight mt-4 leading-tight">
              <span className="text-[#3d2415] font-light">Begin Your Next </span>
              <br />
              <span className="shimmer-text font-bold italic">Sublime Journey.</span>
            </h2>
            <div className="ornamental-line my-6 max-w-xs" />
            <p className="font-garamond text-lg text-[rgba(61,36,21,0.55)] font-light leading-relaxed italic">
              Connect with our Genève dispatch team to schedule helicopter transport, secure private yacht moorings, or lock in exclusive seasonal rates.
            </p>

            <div className="mt-10 space-y-5 pt-8 border-t border-[rgba(184,144,42,0.18)]">
              {infoItems.map(({ icon: Icon, label, value }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="flex items-start space-x-4"
                >
                  <div className="p-2.5 rounded-lg bg-[rgba(184,144,42,0.10)] border border-[rgba(184,144,42,0.22)] text-[#b8902a] flex-shrink-0">
                    <Icon size={16} />
                  </div>
                  <div>
                    <p className="font-playfair text-sm font-medium text-[#3d2415]">{label}</p>
                    <p className="font-sans text-xs text-[rgba(61,36,21,0.45)] font-light mt-0.5">{value}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-7 relative min-h-[460px] flex flex-col justify-center"
            style={{ background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(16px)', border: '1px solid rgba(184,144,42,0.22)', borderRadius: '1rem', boxShadow: '0 8px 48px rgba(61,36,21,0.10), inset 0 1px 0 rgba(255,255,255,0.95)', padding: '2.5rem' }}
          >
            {/* Corner ornaments */}
            <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-[rgba(184,144,42,0.40)] rounded-tl-lg pointer-events-none" />
            <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-[rgba(184,144,42,0.40)] rounded-tr-lg pointer-events-none" />
            <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-[rgba(184,144,42,0.40)] rounded-bl-lg pointer-events-none" />
            <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-[rgba(184,144,42,0.40)] rounded-br-lg pointer-events-none" />

            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form
                  key="booking-form"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  onSubmit={handleSubmit}
                  className="space-y-5 text-left"
                >
                  <div className="flex items-center space-x-2 mb-6">
                    <Crown size={16} className="text-[#b8902a]" />
                    <span className="royal-badge">RESERVATION REQUEST FORM</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block royal-badge mb-2">Full Name / Principal Guest</label>
                      <input
                        type="text" required placeholder="e.g. Baroness von Wertheim"
                        value={formState.name}
                        onChange={(e) => setFormState(prev => ({ ...prev, name: e.target.value }))}
                        className="royal-input w-full p-3 rounded-lg font-sans text-sm"
                      />
                    </div>
                    <div>
                      <label className="block royal-badge mb-2">Secure Contact Email</label>
                      <input
                        type="email" required placeholder="e.g. helena@estate.com"
                        value={formState.email}
                        onChange={(e) => setFormState(prev => ({ ...prev, email: e.target.value }))}
                        className="royal-input w-full p-3 rounded-lg font-sans text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block royal-badge mb-2">Selected Destination Reserve</label>
                      <select value={formState.reserve} onChange={(e) => setFormState(prev => ({ ...prev, reserve: e.target.value }))} className="royal-input w-full p-3 rounded-lg font-cinzel text-[10px] tracking-[0.12em] cursor-pointer">
                        <option>St. Moritz Reserve (Switzerland)</option>
                        <option>Mediterranean Reserve (Amalfi)</option>
                        <option>Kyoto Sanctuary Ryokan (Japan)</option>
                        <option>Maldives Overwater Sanctuary</option>
                        <option>Florence Palace Historic Suite</option>
                        <option>St. Barths Ocean Edge Estate</option>
                      </select>
                    </div>
                    <div>
                      <label className="block royal-badge mb-2">Preferred Room Class</label>
                      <select value={formState.suiteClass} onChange={(e) => setFormState(prev => ({ ...prev, suiteClass: e.target.value }))} className="royal-input w-full p-3 rounded-lg font-cinzel text-[10px] tracking-[0.12em] cursor-pointer">
                        <option>Elite Penthouse Suite</option>
                        <option>Panoramic Ocean Estate</option>
                        <option>Classic Garden Villa</option>
                        <option>Lagoon Sanctuary Villa</option>
                        <option>Heritage Grand Suite</option>
                        <option>Exclusive Beach Villa</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block royal-badge mb-2">Bespoke Requests</label>
                    <textarea
                      rows={4} placeholder="Dietary requirements, helicopter transfers, spa packages, fragrance preferences..."
                      value={formState.message}
                      onChange={(e) => setFormState(prev => ({ ...prev, message: e.target.value }))}
                      className="royal-input w-full p-3 rounded-lg font-sans text-sm leading-relaxed resize-none"
                    />
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                    type="submit" disabled={isSubmitting}
                    className="btn-royal w-full flex items-center justify-center space-x-3 py-4 rounded-xl font-cinzel text-[10px] tracking-[0.2em] cursor-pointer shadow-[0_8px_24px_rgba(107,30,61,0.18)] disabled:opacity-60"
                  >
                    <span>{isSubmitting ? 'DISPATCHING INQUIRY...' : 'REQUEST SECURE RESERVATION'}</span>
                    <Send size={13} />
                  </motion.button>
                </motion.form>
              ) : (
                <motion.div
                  key="success-box"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center py-10 px-4 space-y-6 flex flex-col items-center"
                >
                  <div className="w-16 h-16 bg-[rgba(184,144,42,0.12)] rounded-full flex items-center justify-center text-[#b8902a] border border-[rgba(184,144,42,0.35)] gold-glow">
                    <CheckCircle2 size={32} />
                  </div>
                  <div>
                    <h3 className="font-playfair text-2xl text-[#3d2415] font-semibold">Reservation Request Received</h3>
                    <p className="font-sans text-sm text-[rgba(61,36,21,0.50)] font-light mt-2 max-w-sm mx-auto leading-relaxed">
                      Thank you, <span className="font-bold text-[#b8902a]">{formState.name}</span>. Our Genève concierge will contact you within 2–3 hours.
                    </p>
                  </div>
                  <div className="royal-glass p-4 rounded-xl w-full max-w-md text-left space-y-2">
                    {[
                      ['RESERVATION ID:', `LH_${Math.floor(Math.random() * 90000 + 10000)}`],
                      ['SUITE CLASS:', formState.suiteClass],
                      ['DESTINATION:', formState.reserve],
                      ['STATUS:', 'QUEUED FOR DISPATCH']
                    ].map(([k, v]) => (
                      <div key={k} className="flex justify-between font-mono text-[10px]">
                        <span className="text-[rgba(61,36,21,0.35)]">{k}</span>
                        <span className={`font-bold ${k === 'STATUS:' ? 'text-[#5c8a4a]' : 'text-[#b8902a]'}`}>{v}</span>
                      </div>
                    ))}
                  </div>
                  <button onClick={handleReset} className="font-cinzel text-[9px] tracking-[0.2em] uppercase text-[#b8902a] hover:text-[#6b1e3d] underline cursor-pointer transition-colors">
                    File Another Request
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

        </div>
      </div>
    </motion.section>
  );
}
