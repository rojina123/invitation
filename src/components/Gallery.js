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
  // Image starts below viewport and slides up to center as its range activates
  const start = index / total;
  const end = (index + 1) / total;

  const y = useTransform(scrollYProgress, [start, end], [120, 0]);
  const opacity = useTransform(scrollYProgress, [start, end], [0, 1]);
  const scale = useTransform(scrollYProgress, [start, (start + end) / 2, end], [0.85, 1.05, 1]);
  const rotate = useTransform(scrollYProgress, [start, end], [ROTATIONS[index], 0]);

  return (
    <motion.div
      className="absolute left-1/2 -translate-x-1/2"
      style={{
        y,
        opacity,
        scale,
        rotate,
        zIndex: total - index,
        width: 'clamp(220px, 50vw, 340px)',
      }}
    >
      <div className="relative rounded-xl overflow-hidden shadow-xl border border-amber-200/40 bg-white/30 backdrop-blur-sm p-1.5">
        <div className="rounded-lg overflow-hidden bg-amber-50" style={{ maxHeight: '50vh' }}>
          <img
            src={image.src}
            alt={image.alt}
            className="w-full h-auto object-contain max-h-[50vh]"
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

function StackDot({ scrollYProgress, index, total }) {
  const dotOpacity = useTransform(scrollYProgress, [index / total, (index + 1) / total], [0.3, 1]);
  return <motion.span className="block w-1.5 h-1.5 rounded-full bg-amber-700" style={{ opacity: dotOpacity }} />;
}

export default function Gallery() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  return (
    <section ref={sectionRef} className="relative" style={{ height: `${GALLERY_IMAGES.length * 100 + 80}vh` }}>
      <div className="sticky top-0 h-screen flex flex-col items-center justify-center overflow-hidden">
        {/* Header — always visible at top */}
        <div className="mb-4 md:mb-6 text-center relative z-10 px-4">
          <p className="text-amber-700/60 text-xs md:text-sm tracking-[0.3em] uppercase mb-2 font-[var(--font-patrick)]">
            Our Journey
          </p>
          <h2 className="text-3xl md:text-5xl lg:text-6xl text-amber-900 font-[var(--font-patrick)] italic">
            Gallery
          </h2>
          <div className="mt-2 flex items-center justify-center gap-2">
            <span className="block w-6 md:w-8 h-px bg-amber-600/30" />
            <span className="block w-1 h-1 rounded-full bg-amber-600/40" />
            <span className="block w-6 md:w-8 h-px bg-amber-600/30" />
          </div>
        </div>

        {/* Image stack — each image slides up from bottom */}
        <div className="relative w-full flex items-center justify-center" style={{ height: '55vh' }}>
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
            <StackDot key={i} scrollYProgress={scrollYProgress} index={i} total={GALLERY_IMAGES.length} />
          ))}
        </div>
      </div>
    </section>
  );
}
