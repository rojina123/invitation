'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, ChevronDown, Sparkles } from 'lucide-react';
import { useAudio } from '@/lib/AudioContext';
import FlowerSeparator from './FlowerSeparator';

function FloatingOrb({ index }) {
  const seed = {
    x: 10 + Math.random() * 80,
    y: 10 + Math.random() * 80,
    size: 2 + Math.random() * 8,
    duration: 4 + Math.random() * 8,
    delay: Math.random() * 6,
  };
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{
        width: seed.size,
        height: seed.size,
        left: `${seed.x}%`,
        top: `${seed.y}%`,
        background: 'radial-gradient(circle, rgba(255,230,180,0.4), transparent)',
      }}
      animate={{ y: [0, -30 - Math.random() * 30, 0], opacity: [0, 0.5, 0], scale: [0, 1.2, 0] }}
      transition={{ duration: seed.duration, repeat: Infinity, delay: seed.delay, ease: 'easeInOut' }}
    />
  );
}

function DrawingSparkle({ delay = 0 }) {
  return (
    <motion.div
      className="absolute -top-2 -right-2 pointer-events-none"
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: [0, 1, 0], scale: [0, 1.2, 0], x: [0, 15, 30], y: [0, -10, -20] }}
      transition={{ duration: 1.5, delay, repeat: Infinity, repeatDelay: 3 }}
    >
      <Sparkles className="w-3 h-3 md:w-4 md:h-4 text-yellow-300/60" />
    </motion.div>
  );
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function HeroSection() {
  const [state, setState] = useState('idle');
  const videoRef = useRef(null);
  const { play: startAudio } = useAudio();

  useEffect(() => {
    window.scrollTo(0, 0);
    if (state !== 'ended') {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [state]);

  const handlePlay = () => {
    setState('playing');
    videoRef.current?.play();
    setTimeout(() => startAudio(), 100);
  };

  const handleEnded = () => setState('ended');

  return (
    <section className="relative h-screen w-full overflow-hidden bg-[#f5e6c8]">
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover"
        src="/assets/envelop.mp4"
        playsInline
        preload="auto"
        onEnded={handleEnded}
      />

      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(135deg, transparent 30%, rgba(255,230,180,0.08) 50%, transparent 70%)',
          backgroundSize: '200% 200%',
        }}
        animate={{ backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
      />

      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-black/30 pointer-events-none" />

      {/* Ambient glow */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(255,215,150,0.06) 0%, transparent 70%)' }}
        animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Floating orbs when ended */}
      {state === 'ended' && [...Array(12)].map((_, i) => <FloatingOrb key={i} index={i} />)}

      {/* ── Idle ── */}
      <AnimatePresence>
        {state === 'idle' && (
          <motion.div
            key="idle"
            className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 px-4 z-10"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.p
              className="text-white/70 text-xs md:text-sm mb-4 md:mb-6 font-[var(--font-display)] tracking-[0.3em] uppercase"
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 2.5, repeat: Infinity }}
            >
              Touch to open
            </motion.p>
            <motion.button
              onClick={handlePlay}
              className="relative w-16 h-16 md:w-24 md:h-24 rounded-full bg-white/10 backdrop-blur-md border-2 border-white/40 flex items-center justify-center cursor-pointer"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              animate={{ boxShadow: ['0 0 0 0 rgba(255,255,255,0.15)', '0 0 0 25px rgba(255,255,255,0)'] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Play className="w-6 h-6 md:w-10 md:h-10 text-white ml-1" />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Ended overlay ── */}
      <AnimatePresence>
        {state === 'ended' && (
          <motion.div
            key="ended"
            className="absolute inset-0 flex flex-col items-center justify-center px-5 md:px-8 py-8 z-10"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            {/* Decorative border lines */}
            <motion.div className="absolute top-4 left-8 right-8 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" variants={staggerItem} />
            <motion.div className="absolute bottom-4 left-8 right-8 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" variants={staggerItem} />
            <motion.div className="absolute top-6 left-6 w-3 h-3 border border-white/15 rotate-45" variants={staggerItem} />
            <motion.div className="absolute top-6 right-6 w-3 h-3 border border-white/15 rotate-45" variants={staggerItem} />
            <motion.div className="absolute bottom-6 left-6 w-3 h-3 border border-white/15 rotate-45" variants={staggerItem} />
            <motion.div className="absolute bottom-6 right-6 w-3 h-3 border border-white/15 rotate-45" variants={staggerItem} />

            {/* Rotating mandala behind Ganesh */}
            <motion.div
              className="absolute top-[12%] w-32 h-32 md:w-40 md:h-40 rounded-full pointer-events-none"
              style={{ background: 'radial-gradient(circle, rgba(255,215,150,0.08) 0%, transparent 70%)' }}
              animate={{ scale: [1, 1.2, 1], rotate: [0, 360], opacity: [0.2, 0.4, 0.2] }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            />

            <motion.div variants={staggerItem}>
              <motion.img
                src="/assets/ganesh.png"
                alt="Ganesh"
                className="w-24 h-24 md:w-32 md:h-32 object-contain mb-3 drop-shadow-lg"
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                onError={(e) => { e.target.style.display = 'none'; }}
              />
            </motion.div>

            {/* Sanskrit */}
            <motion.p className="text-sm md:text-lg text-white/90 font-[var(--font-amita)] text-center leading-relaxed mb-1 px-2 drop-shadow-sm" variants={staggerItem}>
              ॐ वैवाहिकी क्रियेयं शुभा भवतु
            </motion.p>
            <motion.p className="text-xs md:text-base text-white/80 font-[var(--font-amita)] text-center leading-relaxed mb-3 px-2 drop-shadow-sm" variants={staggerItem}>
              मङ्गलं भगवान् विष्णुः मङ्गलं गरुडध्वजः
            </motion.p>

            {/* Bride & Groom photo */}
            <motion.div variants={staggerItem} className="mb-3">
              <div className="relative inline-block">
                <motion.div
                  className="absolute inset-0 rounded-full"
                  style={{ background: 'radial-gradient(circle, rgba(255,215,150,0.2) 0%, transparent 70%)' }}
                  animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                />
                <img
                  src="/assets/bride-groom.jpg"
                  alt="Bride & Groom"
                  className="w-32 h-32 md:w-40 md:h-40 object-cover border-4 border-white/40 shadow-lg relative z-10"
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
              </div>
            </motion.div>

            <motion.div variants={staggerItem}>
              <FlowerSeparator className="mb-3 md:mb-4 light" />
            </motion.div>

            {/* Invitation text */}
            <motion.div className="text-center max-w-xl mx-auto mb-2 md:mb-3" variants={staggerItem}>
              <p className="text-base md:text-xl lg:text-2xl text-white/90 font-[var(--font-great-vibes)] leading-[1.5] drop-shadow-md">
                With blessings of Shri Ganesh and our beloved families, we joyfully invite you to celebrate the union of
              </p>
            </motion.div>

            {/* ── Drawing animation for couple names ── */}
            <motion.div className="relative text-center mb-2" variants={staggerItem}>
              {/* Gold underline that draws from left to right */}
              <motion.div
                className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 h-0.5 bg-gradient-to-r from-transparent via-yellow-300/60 to-transparent rounded-full"
                initial={{ width: '0%' }}
                animate={{ width: '80%' }}
                transition={{ duration: 1.8, delay: 1.4, ease: 'easeInOut' }}
              />

              {/* Handwriting-style character-by-character reveal */}
              <div className="relative inline-block px-1">
                <p className="text-2xl md:text-4xl lg:text-5xl text-white font-[var(--font-great-vibes)] drop-shadow-lg leading-[1.3]">
                  {Array.from("Ganesh").map((char, i) => (
                    <motion.span
                      key={i}
                      className="inline-block"
                      initial={{ opacity: 0, x: -10, rotate: -5 }}
                      animate={{ opacity: 1, x: 0, rotate: 0 }}
                      transition={{ duration: 0.35, delay: 1.2 + i * 0.12, ease: 'easeOut' }}
                    >
                      {char}
                    </motion.span>
                  ))}
                  <motion.span
                    className="text-white/50 text-xl md:text-3xl lg:text-4xl mx-1"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: 1.2 + 6 * 0.12 + 0.1, ease: 'easeOut' }}
                  >
                    &amp;
                  </motion.span>
                  {Array.from("Ishwara").map((char, i) => (
                    <motion.span
                      key={i}
                      className="inline-block"
                      initial={{ opacity: 0, x: -10, rotate: -5 }}
                      animate={{ opacity: 1, x: 0, rotate: 0 }}
                      transition={{ duration: 0.35, delay: 1.2 + (6 + 1 + i) * 0.12, ease: 'easeOut' }}
                    >
                      {char}
                    </motion.span>
                  ))}
                </p>

                {/* Golden glow that follows the text reveal */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-300/15 to-transparent pointer-events-none"
                  initial={{ x: '-100%' }}
                  animate={{ x: '200%' }}
                  transition={{ duration: 2.5, delay: 1.2, ease: 'easeInOut' }}
                />
              </div>

              {/* Sparkles that pop along the drawing path */}
              <DrawingSparkle delay={1.8} />
              <DrawingSparkle delay={2.2} />
            </motion.div>

            {/* Family info */}
            <motion.p className="text-xs md:text-sm text-white/70 font-[var(--font-display)] italic drop-shadow-sm mt-1" variants={staggerItem}>
              Daughter of Bholanath Adhikari & Chet Kumari Adhikari <span className="text-white/40 mx-2">&amp;</span> Son of Kesav Prasad Koirala & Bidhya Bhattrai(Koirala)
            </motion.p>

            {/* Scroll hint */}
            <motion.div
              className="absolute bottom-4 md:bottom-8 flex flex-col items-center gap-1"
              variants={staggerItem}
            >
              <motion.p
                className="text-white/40 text-[10px] md:text-xs font-[var(--font-display)] tracking-[0.2em]"
                animate={{ y: [0, 4, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                Scroll
              </motion.p>
              <ChevronDown className="w-3 h-3 md:w-4 md:h-4 text-white/30" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
