'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const GALLERY_IMAGES = [
  { id: 1, src: '/assets/gallery-1.jpg', alt: 'Gallery photo 1' },
  { id: 2, src: '/assets/gallery-2.jpg', alt: 'Gallery photo 2' },
  { id: 3, src: '/assets/gallery-3.jpg', alt: 'Gallery photo 3' },
  { id: 4, src: '/assets/gallery-4.jpg', alt: 'Gallery photo 4' },
];

const ROTATIONS = [-3, 2, -2, 1];

function SlideUpImage({ image, index, total, scrollYProgress }) {
  // Overlapping scroll ranges so each image appears sooner
  const rangeStart = index * 0.18;
  const rangeEnd = 0.2 + index * 0.22;

  const y = useTransform(scrollYProgress, [rangeStart, rangeEnd], [120, 0]);
  const opacity = useTransform(scrollYProgress, [rangeStart, rangeEnd], [0, 1]);
  const scale = useTransform(scrollYProgress, [rangeStart, (rangeStart + rangeEnd) / 2, rangeEnd], [0.85, 1.05, 1]);
  const rotate = useTransform(scrollYProgress, [rangeStart, rangeEnd], [ROTATIONS[index], 0]);

  return (
    <motion.div
      className="absolute left-1/2 -translate-x-1/2"
      style={{
        y,
        opacity,
        scale,
        rotate,
        zIndex: index + 1,
        width: 'clamp(320px, 60vw, 500px)',
      }}
    >
      <div className="relative rounded-xl overflow-hidden shadow-xl border border-amber-200/40 bg-white/30 backdrop-blur-sm p-2">
        <div className="rounded-lg overflow-hidden bg-amber-50">
          <img
            src={image.src}
            alt={image.alt}
            className="w-full h-auto object-contain"
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.parentElement.innerHTML = `
                <div class="flex items-center justify-center h-48 text-amber-600/30 bg-amber-50">
                  <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
                </div>
              `;
            }}
          />
        </div>
      </div>
    </motion.div>
  );
}

function StackDot({ scrollYProgress, index }) {
  const dotStart = index * 0.18;
  const dotEnd = 0.2 + index * 0.22;
  const dotOpacity = useTransform(scrollYProgress, [dotStart, dotEnd], [0.3, 1]);
  return <motion.span className="block w-1.5 h-1.5 rounded-full bg-amber-700" style={{ opacity: dotOpacity }} />;
}

export default function Gallery() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  return (
    <section ref={sectionRef} className="relative" style={{ height: `${GALLERY_IMAGES.length * 160 + 160}vh` }}>
      <div className="sticky top-0 h-screen flex flex-col items-center justify-center overflow-hidden">
        {/* Header — always visible at top */}
        <div className="mb-4 md:mb-6 text-center relative z-10 px-4">
          <p className="text-amber-700/60 text-xs md:text-sm tracking-[0.3em] uppercase mb-2 font-[var(--font-display)]">
            Our Journey
          </p>
          <h2 className="text-3xl md:text-5xl lg:text-6xl text-amber-900 font-[var(--font-display)] italic">
            Gallery
          </h2>
          <div className="mt-2 flex items-center justify-center gap-2">
            <span className="block w-6 md:w-8 h-px bg-amber-600/30" />
            <span className="block w-1 h-1 rounded-full bg-amber-600/40" />
            <span className="block w-6 md:w-8 h-px bg-amber-600/30" />
          </div>
        </div>

        {/* Image stack — each image slides up from bottom */}
        <div className="relative w-full flex items-center justify-center" style={{ height: '65vh' }}>
          {GALLERY_IMAGES.map((image, index) => (
            <SlideUpImage
              key={image.id}
              image={image}
              index={index}
              total={GALLERY_IMAGES.length}
              scrollYProgress={scrollYProgress}
            />
          ))}
        </div>

        {/* Dots */}
        <div className="absolute bottom-6 md:bottom-10 flex gap-2">
          {GALLERY_IMAGES.map((_, i) => (
            <StackDot key={i} scrollYProgress={scrollYProgress} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
