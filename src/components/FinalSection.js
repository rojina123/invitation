'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { User, Sparkles } from 'lucide-react';
import FallingPetals from './FallingPetals';

function GlowRing({ index }) {
  return (
    <motion.div
      className="absolute inset-0"
      style={{ background: 'radial-gradient(circle, rgba(244,114,182,0.2) 0%, transparent 70%)' }}
      animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.7, 0.3] }}
      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: index * 0.3 }}
    />
  );
}

export default function FinalSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      ref={ref}
      className="relative h-screen flex flex-col items-center justify-center px-4 overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #fdf2f8 0%, #fce7f3 30%, #f5e6c8 70%, #fef3c7 100%)' }}
    >
      {/* Gradient ring */}
      <motion.div
        className="absolute w-[90%] h-[85%] md:w-[85%] md:h-[80%] rounded-[3rem]"
        style={{
          background: 'linear-gradient(135deg, rgba(244,114,182,0.06), rgba(168,85,247,0.03), rgba(244,114,182,0.06))',
          border: '1px solid rgba(244,114,182,0.12)',
        }}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 1.5, delay: 0.2 }}
      />

      {/* Shimmer */}
      <motion.div
        className="absolute w-[90%] h-[85%] md:w-[85%] md:h-[80%] rounded-[3rem] pointer-events-none"
        style={{
          background: 'linear-gradient(135deg, transparent 35%, rgba(244,114,182,0.05) 50%, transparent 65%)',
          backgroundSize: '200% 200%',
        }}
        animate={{ backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
      />

      {/* Corner sparkles */}
      {isInView && (
        <>
          {[['top-8 left-8 md:top-12 md:left-12'],
            ['top-8 right-8 md:top-12 md:right-12'],
            ['bottom-8 left-8 md:bottom-12 md:left-12'],
            ['bottom-8 right-8 md:bottom-12 md:right-12'],
          ].map((pos, i) => (
            <motion.div
              key={i}
              className={`absolute ${pos}`}
              initial={{ opacity: 0, scale: 0 }}
              animate={isInView ? { opacity: 1, scale: 1, rotate: 360 } : {}}
              transition={{ duration: 0.8, delay: 0.5 + i * 0.15, type: 'spring' }}
            >
              <Sparkles className="w-3.5 h-3.5 md:w-5 md:h-5 text-pink-400/40" />
            </motion.div>
          ))}
        </>
      )}

      {/* Main content */}
      <div className="text-center max-w-lg mx-auto relative z-10">
        <motion.div
          className="mb-3"
          initial={{ opacity: 0, rotate: -30, scale: 0 }}
          animate={isInView ? { opacity: 1, rotate: 0, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.3, type: 'spring' }}
        >
          <Sparkles className="w-4 h-4 md:w-5 md:h-5 text-pink-400/60 mx-auto" />
        </motion.div>

        {/* Invitation */}
        <motion.div
          className="mb-6 md:mb-8"
          initial={{ opacity: 0, y: 25 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <p className="text-lg md:text-xl lg:text-2xl text-rose-900 font-[var(--font-display)] italic leading-relaxed">
            Your presence will make our celebration
            <br />
            truly magical, so we earnestly invite you.
          </p>
        </motion.div>

        {/* Sparkle separator */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.7 }}
        >
          <div className="flex items-center justify-center gap-2 mb-6 md:mb-8">
            <span className="block h-px w-8 md:w-12 bg-gradient-to-l from-pink-600/20 to-transparent rounded-full" />
            <Sparkles className="w-3 h-3 text-pink-400/40" />
            <span className="block h-px w-8 md:w-12 bg-gradient-to-r from-pink-600/20 to-transparent rounded-full" />
          </div>
        </motion.div>

        {/* Bride + Groom — large, no heart */}
        <motion.div
          className="flex items-center justify-center gap-6 md:gap-10 mb-5 md:mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.9 }}
        >
          {/* Bride */}
          <motion.div
            className="flex flex-col items-center gap-2"
            animate={isInView ? { y: [0, -5, 0] } : {}}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
          >
            <div className="relative w-32 h-32 md:w-40 md:h-40 bg-gradient-to-br from-pink-100 via-rose-100 to-pink-50 border-4 border-pink-300/60 shadow-xl flex items-center justify-center overflow-hidden">
              <GlowRing index={0} />
              <img
                src="/assets/bride.jpg"
                alt="Ishwara"
                className="w-full h-full object-cover relative z-10"
                onError={(e) => { e.target.style.display = 'none'; e.target.parentElement.innerHTML += '<svg class=\"w-12 h-12 md:w-14 md:h-14 text-pink-600/60\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2\"/><circle cx=\"12\" cy=\"7\" r=\"4\"/></svg>'; }}
              />
            </div>
            <span className="text-rose-800 text-base md:text-lg font-[var(--font-great-vibes)] tracking-wide">
              Ishwara
            </span>
          </motion.div>

          {/* Decorative sparkle */}
          <motion.div
            animate={isInView ? { scale: [1, 1.3, 1], opacity: [0.3, 0.7, 0.3], rotate: [0, 180, 360] } : {}}
            transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
          >
            <Sparkles className="w-5 h-5 md:w-6 md:h-6 text-pink-400/30" />
          </motion.div>

          {/* Groom */}
          <motion.div
            className="flex flex-col items-center gap-2"
            animate={isInView ? { y: [0, -5, 0] } : {}}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
          >
            <div className="relative w-32 h-32 md:w-40 md:h-40 bg-gradient-to-br from-pink-100 via-rose-100 to-pink-50 border-2 border-pink-300/50 shadow-xl flex items-center justify-center overflow-hidden">
              <GlowRing index={1} />
              <img
                src="/assets/groom.jpg"
                alt="Ganesh Prasadh"
                className="w-full h-full object-cover relative z-10"
                onError={(e) => { e.target.style.display = 'none'; e.target.parentElement.innerHTML += '<svg class=\"w-12 h-12 md:w-14 md:h-14 text-pink-600/60\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2\"/><circle cx=\"12\" cy=\"7\" r=\"4\"/></svg>'; }}
              />
            </div>
            <span className="text-rose-800 text-base md:text-lg font-[var(--font-great-vibes)] tracking-wide">
              Ganesh Prasadh
            </span>
          </motion.div>
        </motion.div>

        {/* Ganesh */}
        <motion.div
          className="relative inline-block mb-3"
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.3 }}
        >
          <motion.div
            className="absolute inset-0 bg-pink-400/15 blur-xl rounded-full"
            animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          />
          <img
            src="/assets/ganesh.png"
            alt="Ganesh"
            className="w-16 h-16 md:w-20 md:h-20 object-contain mx-auto relative z-10"
            onError={(e) => { e.target.style.display = 'none'; }}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 1.6 }}
        >
          <p className="text-pink-500/40 text-xs md:text-sm font-[var(--font-display)] italic tracking-wider">
            — With love and blessings —
          </p>
        </motion.div>
      </div>
    </section>
  );
}
