'use client';

import { motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { useAudio } from '@/lib/AudioContext';

export default function AudioControl() {
  const { hasStarted, isMuted, toggleMute } = useAudio();

  if (!hasStarted) return null;

  return (
    <motion.button
      onClick={toggleMute}
      className="fixed right-4 md:right-6 bottom-20 md:bottom-24 z-50 w-9 h-9 md:w-10 md:h-10 rounded-full bg-white/30 backdrop-blur-md border border-amber-200/40 shadow-lg flex items-center justify-center cursor-pointer hover:bg-white/50 transition-colors duration-200"
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      aria-label={isMuted ? 'Unmute music' : 'Mute music'}
    >
      {isMuted ? (
        <VolumeX className="w-4 h-4 md:w-4.5 md:h-4.5 text-amber-700/70" />
      ) : (
        <Volume2 className="w-4 h-4 md:w-4.5 md:h-4.5 text-amber-700/70" />
      )}
    </motion.button>
  );
}
