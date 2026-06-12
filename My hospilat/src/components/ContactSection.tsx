/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Send, CheckCircle2, Clock } from 'lucide-react';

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email) return;

    setIsSubmitting(true);
    // Simulate SMTP validation and secure concierge queue logging
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1200);
  };

  const handleReset = () => {
    setFormState({
      name: '',
      email: '',
      reserve: 'St. Moritz Reserve',
      suiteClass: 'Elite Penthouse Suite',
      message: ''
    });
    setIsSubmitted(false);
  };

  return (
    <motion.section 
      id="contact" 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.85, ease: 'easeOut' }}
      className="py-24 lg:py-32 bg-luxury-sand text-luxury-dark relative overflow-hidden px-6 lg:px-16 border-t border-b border-black/5"
    >
      <div className="absolute top-0 right-0 w-80 h-80 bg-luxury-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Narrative & Address Info (5 columns) */}
          <div className="lg:col-span-5 text-left flex flex-col justify-between h-full lg:sticky lg:top-32">
            <div>
              <span className="font-mono text-[9px] uppercase tracking-widest text-[#c5a059] font-bold">
                SECURE RESERVATION CONSOLE
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight mt-3 text-luxury-taupe leading-tight">
                Begin Your Next <span className="italic font-light">Sublime Journey.</span>
              </h2>
              <p className="mt-4 font-sans text-xs sm:text-sm text-luxury-dark/70 font-light leading-relaxed">
                Connect directly with our Genève dispatch team to schedule helicopter transport pick-up, secure private yacht moorings, or lock in exclusive seasonal rates across all worldwide L'Horizon properties.
              </p>

              {/* Informational specs card */}
              <div className="mt-10 space-y-6 pt-10 border-t border-luxury-dark/10">
                <div className="flex items-start space-x-4">
                  <div className="p-2 rounded-lg bg-luxury-gold/10 text-luxury-gold flex-shrink-0">
                    <MapPin size={16} />
                  </div>
                  <div>
                    <p className="font-serif text-sm font-medium text-luxury-taupe">Central HQ & Concierge Desk</p>
                    <p className="font-sans text-xs text-luxury-dark/60 font-light mt-0.5">Rue de l'Hôtel-de-Ville 24, 1204 Genève, Switzerland</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-2 rounded-lg bg-luxury-gold/10 text-luxury-gold flex-shrink-0">
                    <Phone size={16} />
                  </div>
                  <div>
                    <p className="font-serif text-sm font-medium text-luxury-taupe">Direct Booking Dispatch</p>
                    <p className="font-sans text-xs text-luxury-dark/60 font-light mt-0.5">+41 22 849 50 00 (Private Guest Line)</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-2 rounded-lg bg-luxury-gold/10 text-luxury-gold flex-shrink-0">
                    <Clock size={16} />
                  </div>
                  <div>
                    <p className="font-serif text-sm font-medium text-luxury-taupe">Response Standards</p>
                    <p className="font-sans text-xs text-luxury-dark/60 font-light mt-0.5">Private dispatch answers within 2 hours globally</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 hidden lg:block font-mono text-[8.5px] text-luxury-dark/30 tracking-widest uppercase font-bold">
              GENÈVE DISPATCHED • CHALETS, RESIDENCES & PALACES Worldwide
            </div>
          </div>

          {/* Right Column: Contact Board Form (7 columns) */}
          <div className="lg:col-span-7 bg-white p-6 md:p-10 rounded-2xl border border-black/5 shadow-2xl relative min-h-[460px] flex flex-col justify-center">
            
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form
                  key="booking-form"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  onSubmit={handleSubmit}
                  className="space-y-6 text-left"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Name */}
                    <div>
                      <label className="block font-mono text-[9px] uppercase tracking-widest text-[#c5a059] font-bold mb-2">
                        Full Name / Principal Guest
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Baroness von Wertheim"
                        value={formState.name}
                        onChange={(e) => setFormState(prev => ({ ...prev, name: e.target.value }))}
                        className="w-full bg-[#fbfbf9] p-3 rounded-lg border border-black/10 font-serif text-sm text-luxury-dark focus:outline-none focus:border-luxury-gold"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block font-mono text-[9px] uppercase tracking-widest text-[#c5a059] font-bold mb-2">
                        Secure Contact Email
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="e.g. helena@wertheim-reserves.com"
                        value={formState.email}
                        onChange={(e) => setFormState(prev => ({ ...prev, email: e.target.value }))}
                        className="w-full bg-[#fbfbf9] p-3 rounded-lg border border-black/10 font-sans text-sm text-luxury-dark focus:outline-none focus:border-luxury-gold"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Reserve selector */}
                    <div>
                      <label className="block font-mono text-[9px] uppercase tracking-widest text-[#c5a059] font-bold mb-2">
                        Selected Destination Reserve
                      </label>
                      <select
                        value={formState.reserve}
                        onChange={(e) => setFormState(prev => ({ ...prev, reserve: e.target.value }))}
                        className="w-full bg-[#fbfbf9] p-3 rounded-lg border border-black/10 font-mono text-xs text-luxury-dark focus:outline-none focus:border-luxury-gold cursor-pointer"
                      >
                        <option value="St. Moritz Reserve">St. Moritz Reserve (Switzerland)</option>
                        <option value="Mediterranean Reserve">Mediterranean Reserve (Amalfi)</option>
                        <option value="Kyoto Sanctuary">Kyoto Sanctuary Ryokan (Japan)</option>
                        <option value="Maldives Sanctuary">Maldives Overwater Sanctuary</option>
                        <option value="Florence Suite">Florence Palace Historic Suite</option>
                        <option value="St. Barth Estate">St. Barths Ocean Edge Estate</option>
                      </select>
                    </div>

                    {/* Suite Category */}
                    <div>
                      <label className="block font-mono text-[9px] uppercase tracking-widest text-[#c5a059] font-bold mb-2">
                        Preferred Room Class
                      </label>
                      <select
                        value={formState.suiteClass}
                        onChange={(e) => setFormState(prev => ({ ...prev, suiteClass: e.target.value }))}
                        className="w-full bg-[#fbfbf9] p-3 rounded-lg border border-black/10 font-mono text-xs text-luxury-dark focus:outline-none focus:border-luxury-gold cursor-pointer"
                      >
                        <option value="Elite Penthouse Suite">Elite Penthouse Suite</option>
                        <option value="Panoramic Ocean Estate">Panoramic Ocean Estate</option>
                        <option value="Classic Garden Villa">Classic Garden Villa</option>
                        <option value="Lagoon Sanctuary Villa">Lagoon Sanctuary Villa</option>
                        <option value="Heritage Grand Suite">Heritage Grand Suite</option>
                        <option value="Exclusive Beach Villa">Exclusive Beach Villa</option>
                      </select>
                    </div>
                  </div>

                  {/* Message brief */}
                  <div>
                    <label className="block font-mono text-[9px] uppercase tracking-widest text-[#c5a059] font-bold mb-2">
                      Bespoke Requests (Dietary, Helicopters, Aromatherapy, Custom Ambience)
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Indicate your custom setup, airport helicopter shuttle targets, specific organic scent preferences, spa packages desired..."
                      value={formState.message}
                      onChange={(e) => setFormState(prev => ({ ...prev, message: e.target.value }))}
                      className="w-full bg-[#fbfbf9] p-3 rounded-lg border border-black/10 font-sans text-sm text-luxury-dark focus:outline-none focus:border-luxury-gold leading-relaxed"
                    />
                  </div>

                  {/* Submit CTA */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-[#1a1a1a] hover:bg-[#c5a059] text-white flex items-center justify-center space-x-3 py-4 rounded-lg border border-transparent transition-all duration-300 font-sans text-[11px] uppercase tracking-[0.18em] font-bold cursor-pointer shadow-md"
                    >
                      <span>{isSubmitting ? 'SECURELY DISPATCHING INQUIRY...' : 'REQUEST SECURE RESERVATION'}</span>
                      <Send size={13} className="text-white" />
                    </button>
                  </div>
                </motion.form>
              ) : (
                <motion.div
                  key="success-box"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center py-10 px-4 space-y-6 flex flex-col items-center"
                >
                  <div className="w-16 h-16 bg-luxury-gold/15 rounded-full flex items-center justify-center text-luxury-gold border border-luxury-gold/30 animate-pulse">
                    <CheckCircle2 size={32} />
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl text-luxury-taupe font-medium">Reservation Request Enroute</h3>
                    <p className="font-sans text-xs sm:text-sm text-luxury-dark/60 font-light mt-1.5 max-w-sm mx-auto leading-relaxed">
                      Thank you, <span className="font-bold">{formState.name}</span>. Your reservation itinerary and bespoke requirements have been logged inside our private secure database. Our Genève concierge desk will reach out in exactly 2-3 hours to complete your travel program.
                    </p>
                  </div>

                  <div className="bg-luxury-sand/50 p-4 rounded-xl border border-black/5 w-full max-w-md text-left space-y-2 shadow-sm">
                    <div className="flex justify-between text-[11px] font-mono text-luxury-dark/40">
                      <span>RESERVATION ID:</span>
                      <span className="font-bold text-luxury-dark">LH_RESERVE_{Math.floor(Math.random()*90000 + 10000)}</span>
                    </div>
                    <div className="flex justify-between text-[11px] font-mono text-luxury-dark/40">
                      <span>TARGET SUITE:</span>
                      <span className="font-bold text-luxury-dark">{formState.suiteClass}</span>
                    </div>
                    <div className="flex justify-between text-[11px] font-mono text-luxury-dark/40">
                      <span>DESTINATION:</span>
                      <span className="font-bold text-luxury-dark">{formState.reserve}</span>
                    </div>
                    <div className="flex justify-between text-[11px] font-mono text-luxury-dark/40">
                      <span>STATUS:</span>
                      <span className="font-bold text-emerald-600">QUEUEING SECURE DISPATCH</span>
                    </div>
                  </div>

                  <button
                    onClick={handleReset}
                    className="text-[10px] font-mono uppercase tracking-widest text-[#c5a059] hover:text-[#b18d45] underline font-bold cursor-pointer"
                  >
                    File Another Reservation Request
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </motion.section>
  );
}
