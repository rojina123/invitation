'use client';

import { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import FlowerSeparator from './FlowerSeparator';

const WEDDING_DATE = new Date('2026-11-15T00:00:00+0545');

function calcTimeLeft() {
  const diff = WEDDING_DATE.getTime() - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function AnimatedNumber({ value, label }) {
  return (
    <div className="flex flex-col items-center">
      <div className="relative w-16 h-16 md:w-20 md:h-20 bg-white/50 backdrop-blur-sm rounded-xl border border-amber-200/40 shadow-md flex items-center justify-center overflow-hidden">
        <motion.span
          className="text-2xl md:text-3xl text-amber-900 font-[var(--font-cinzel)] tabular-nums"
          key={value}
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -30, opacity: 0 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
        >
          {String(value).padStart(2, '0')}
        </motion.span>
      </div>
      <span className="text-[10px] md:text-xs text-amber-700/50 mt-1.5 uppercase tracking-[0.15em] font-[var(--font-patrick)]">
        {label}
      </span>
    </div>
  );
}

export default function DateSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-120px' });
  const [timeLeft, setTimeLeft] = useState(calcTimeLeft());

  useEffect(() => {
    if (!isInView) return;
    const timer = setInterval(() => setTimeLeft(calcTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, [isInView]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 },
    },
  };

  const childVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
  };

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex flex-col items-center justify-center px-4 py-20"
    >
      {/* Ornate frame */}
      <motion.div
        className="absolute inset-6 md:inset-12 lg:inset-16 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 1.2, delay: 0.3 }}
      >
        <div className="absolute top-0 left-0 w-6 md:w-10 h-6 md:h-10 border-l-2 border-t-2 border-amber-600/20 rounded-tl-lg" />
        <div className="absolute top-0 right-0 w-6 md:w-10 h-6 md:h-10 border-r-2 border-t-2 border-amber-600/20 rounded-tr-lg" />
        <div className="absolute bottom-0 left-0 w-6 md:w-10 h-6 md:h-10 border-l-2 border-b-2 border-amber-600/20 rounded-bl-lg" />
        <div className="absolute bottom-0 right-0 w-6 md:w-10 h-6 md:h-10 border-r-2 border-b-2 border-amber-600/20 rounded-br-lg" />
      </motion.div>

      <motion.div
        className="text-center max-w-2xl mx-auto w-full"
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
      >
        {/* Pre-header */}
        <motion.p className="text-amber-700/50 text-xs md:text-sm tracking-[0.3em] uppercase mb-4 font-[var(--font-patrick)]" variants={childVariants}>
          Counting down to
        </motion.p>

        <motion.div variants={childVariants}>
          <FlowerSeparator className="mb-6 md:mb-8" />
        </motion.div>

        {/* "The Date" heading */}
        <motion.h2 className="text-4xl md:text-6xl lg:text-7xl text-amber-900 font-[var(--font-patrick)] italic mb-3" variants={childVariants}>
          The Date
        </motion.h2>

        <motion.div variants={childVariants}>
          <FlowerSeparator className="mb-6 md:mb-8" />
        </motion.div>

        {/* ── Date text in calligraphy card ── */}
        <motion.div className="relative inline-block mb-8" variants={childVariants}>
          <div className="relative px-6 md:px-10 py-4 md:py-6 bg-white/40 backdrop-blur-sm rounded-2xl border border-amber-200/40 shadow-lg">
            <div className="absolute top-2 left-2 w-3 h-3 border-l border-t border-amber-600/20 rounded-tl-sm" />
            <div className="absolute top-2 right-2 w-3 h-3 border-r border-t border-amber-600/20 rounded-tr-sm" />
            <div className="absolute bottom-2 left-2 w-3 h-3 border-l border-b border-amber-600/20 rounded-bl-sm" />
            <div className="absolute bottom-2 right-2 w-3 h-3 border-r border-b border-amber-600/20 rounded-br-sm" />

            <div className="relative overflow-hidden">
              <motion.p
                className="text-xl md:text-3xl lg:text-4xl text-amber-900 font-[var(--font-great-vibes)] text-center leading-relaxed"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 1.2, delay: 1.0, ease: 'easeOut' }}
              >
                Saturday, 15th of Kartik, 2083
              </motion.p>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-amber-300/20 to-transparent"
                initial={{ x: '-100%' }}
                animate={isInView ? { x: '200%' } : {}}
                transition={{ duration: 2.5, delay: 1.0, ease: 'easeInOut' }}
              />
            </div>
          </div>
        </motion.div>

        {/* ── Countdown timer ── */}
        <motion.div
          className="flex items-center justify-center gap-3 md:gap-5 mb-6"
          variants={childVariants}
        >
          <AnimatedNumber value={timeLeft.days} label="Days" />
          <span className="text-2xl md:text-3xl text-amber-600/30 font-[var(--font-patrick)] mt-[-1.5rem]">:</span>
          <AnimatedNumber value={timeLeft.hours} label="Hours" />
          <span className="text-2xl md:text-3xl text-amber-600/30 font-[var(--font-patrick)] mt-[-1.5rem]">:</span>
          <AnimatedNumber value={timeLeft.minutes} label="Minutes" />
          <span className="text-2xl md:text-3xl text-amber-600/30 font-[var(--font-patrick)] mt-[-1.5rem]">:</span>
          <AnimatedNumber value={timeLeft.seconds} label="Seconds" />
        </motion.div>

        {/* Progress bar */}
        <motion.div
          className="w-full max-w-xs mx-auto mb-6"
          variants={childVariants}
        >
          <div className="h-1 bg-amber-200/40 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-amber-400/50 to-amber-600/50 rounded-full"
              initial={{ width: '0%' }}
              animate={isInView ? { width: '100%' } : {}}
              transition={{ duration: 3, delay: 1.5, ease: 'easeInOut' }}
            />
          </div>
        </motion.div>

        <motion.div variants={childVariants}>
          <FlowerSeparator className="mb-4" />
        </motion.div>

        <motion.p className="text-amber-700/50 text-xs md:text-sm font-[var(--font-patrick)] italic" variants={childVariants}>
          Mark your calendars
        </motion.p>

        {/* Animated dots */}
        <motion.div className="flex justify-center gap-1.5 mt-4" variants={childVariants}>
          {[...Array(3)].map((_, i) => (
            <motion.span
              key={i}
              className="block w-1.5 h-1.5 rounded-full bg-amber-600/30"
              animate={isInView ? { opacity: [0.3, 0.8, 0.3] } : {}}
              transition={{ duration: 1.5, delay: 2.5 + i * 0.3, repeat: Infinity }}
            />
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
