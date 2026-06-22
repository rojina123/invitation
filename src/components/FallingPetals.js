'use client';

import { useMemo, useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const PETAL_COLORS = [
  'rgba(249, 168, 212, 0.6)',
  'rgba(244, 114, 182, 0.5)',
  'rgba(236, 72, 153, 0.4)',
  'rgba(251, 207, 232, 0.6)',
  'rgba(245, 158, 184, 0.5)',
];

export default function FallingPetals({ count = 50, speed = 1.5 }) {
  const [viewportH, setViewportH] = useState(800);

  useEffect(() => {
    setViewportH(window.innerHeight + 60);
  }, []);

  const petals = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        size: 6 + Math.random() * 14,
        duration: (6 + Math.random() * 10) / speed,
        delay: Math.random() * 15,
        rotate: Math.random() * 360,
        drift: -40 + Math.random() * 80,
        color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
        opacity: 0.2 + Math.random() * 0.5,
      })),
    [count, speed]
  );

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-50">
      {petals.map((petal) => (
        <motion.div
          key={petal.id}
          className="absolute rounded-full"
          style={{
            width: petal.size,
            height: petal.size * 1.6,
            left: `${petal.x}%`,
            background: petal.color,
            borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%',
            filter: 'blur(0.5px)',
          }}
          initial={{ y: -40, rotate: petal.rotate, opacity: 0 }}
          animate={{
            y: viewportH,
            x: [0, petal.drift * 0.5, petal.drift, petal.drift * 0.7],
            rotate: [petal.rotate, petal.rotate + 120, petal.rotate + 240, petal.rotate + 360],
            opacity: [0, petal.opacity, petal.opacity * 0.8, 0],
          }}
          transition={{
            duration: petal.duration,
            repeat: Infinity,
            delay: petal.delay,
            ease: 'linear',
          }}
        />
      ))}
    </div>
  );
}
