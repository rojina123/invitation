'use client';

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { MapPin, ExternalLink, ScanLine } from 'lucide-react';
import FlowerSeparator from './FlowerSeparator';

export default function VenueSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [qrError, setQrError] = useState(false);

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: (delay = 0) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, delay, ease: 'easeOut' },
    }),
  };

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex flex-col items-center justify-center px-4 py-20"
    >
      {/* ── Section header ── */}
      <motion.div
        className="mb-8 md:mb-10 text-center"
        custom={0}
        variants={fadeUp}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
      >
        <p className="text-amber-700/50 text-xs md:text-sm tracking-[0.3em] uppercase mb-3 font-[var(--font-display)]">
          The Celebration
        </p>
        <h2 className="text-3xl md:text-5xl lg:text-6xl text-amber-900 font-[var(--font-display)] italic">
          Venue
        </h2>
        <FlowerSeparator className="mt-4" />
      </motion.div>

      {/* ── Unified venue card ── */}
      <motion.div
        className="w-full max-w-4xl mx-auto bg-white/40 backdrop-blur-sm rounded-3xl shadow-xl overflow-hidden border border-amber-200/40"
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
        transition={{ duration: 0.9, delay: 0.2, ease: 'easeOut' }}
      >
        {/* Inner decorative top border */}
        <div className="h-1.5 bg-gradient-to-r from-amber-300/30 via-amber-500/40 to-amber-300/30" />

        <div className="p-5 md:p-8 lg:p-10">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 md:gap-8">
            {/* ── Left: Venue info (3/5) ── */}
            <div className="md:col-span-3 space-y-4 md:space-y-5">
              {/* Venue image */}
              <div className="h-40 md:h-48 rounded-xl overflow-hidden bg-amber-100 shadow-inner">
                <img
                  src="/assets/venue.jpg"
                  alt="Venue"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    const parent = e.target.parentElement;
                    parent.innerHTML = `
                      <div class="flex items-center justify-center h-full text-amber-600/30 bg-amber-50">
                        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
                      </div>
                    `;
                  }}
                />
              </div>

              {/* Venue name + description */}
              <div>
                <h3 className="text-xl md:text-2xl text-amber-900 font-[var(--font-display)] mb-2">
                  The Grand Palace Hall
                </h3>
                <p className="text-amber-700/70 text-sm md:text-base leading-relaxed">
                  A majestic venue nestled in the heart of Kathmandu, combining traditional Nepali architecture with modern elegance. Surrounded by serene gardens and panoramic Himalayan views.
                </p>
              </div>

              {/* Address + Map button row */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <div className="flex items-center gap-1.5 text-amber-700/60 text-xs md:text-sm">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  <span>Kathmandu, Nepal</span>
                </div>

                <a
                  href="https://maps.google.com/?q=27.7172,85.3240"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-amber-700 hover:bg-amber-800 text-white text-xs md:text-sm rounded-full transition-colors duration-300 ml-auto"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Open in Google Maps
                </a>
              </div>
            </div>

            {/* ── Right: QR code (2/5) ── */}
            <div className="md:col-span-2 flex flex-col items-center justify-center border-t md:border-t-0 md:border-l border-amber-200/30 pt-6 md:pt-0 md:pl-6">
              {/* Scan label */}
              <div className="flex items-center gap-2 mb-3 text-amber-700/50 text-xs md:text-sm font-[var(--font-display)] tracking-wider">
                <ScanLine className="w-3.5 h-3.5" />
                <span>Scan for directions</span>
              </div>

              {/* QR code box */}
              <div className="w-36 h-36 md:w-44 md:h-44 bg-white/70 rounded-xl shadow-md flex items-center justify-center p-2 border border-amber-200/40 relative">
                {/* Corner accents */}
                <div className="absolute top-1 left-1 w-3 h-3 border-l-2 border-t-2 border-amber-600/30 rounded-tl-sm" />
                <div className="absolute top-1 right-1 w-3 h-3 border-r-2 border-t-2 border-amber-600/30 rounded-tr-sm" />
                <div className="absolute bottom-1 left-1 w-3 h-3 border-l-2 border-b-2 border-amber-600/30 rounded-bl-sm" />
                <div className="absolute bottom-1 right-1 w-3 h-3 border-r-2 border-b-2 border-amber-600/30 rounded-br-sm" />

                {!qrError ? (
                  <img
                    src="/assets/qr-code.png"
                    alt="Venue QR Code"
                    className="w-full h-full object-contain"
                    onError={() => setQrError(true)}
                  />
                ) : (
                  <div className="text-amber-700 text-center px-2">
                    <MapPin className="w-8 h-8 mx-auto mb-1 text-amber-400" />
                    <p className="text-[10px] font-[var(--font-display)]">QR Code</p>
                  </div>
                )}
              </div>

              {/* Decorative dots */}
              <div className="flex gap-1 mt-3">
                {[...Array(3)].map((_, i) => (
                  <span
                    key={i}
                    className="block w-1 h-1 rounded-full bg-amber-400/30"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Inner decorative bottom border */}
        <div className="h-1.5 bg-gradient-to-r from-amber-300/30 via-amber-500/40 to-amber-300/30" />
      </motion.div>
    </section>
  );
}
