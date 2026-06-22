'use client';

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Send, CheckCircle, AlertCircle } from 'lucide-react';

const FORMSPREE_URL = 'https://formspree.io/f/your-formspree-id-here';

export default function SuggestionForm() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [formData, setFormData] = useState({ name: '', suggestion: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');

    try {
      const res = await fetch(FORMSPREE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus('success');
        setFormData({ name: '', suggestion: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex flex-col items-center justify-center px-4 py-20"
    >
      {/* Section header */}
      <motion.div
        className="mb-8 md:mb-10 text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        <p className="text-amber-700/60 text-sm md:text-base tracking-[0.3em] uppercase mb-3 font-[var(--font-patrick)]">
          We&apos;d love to hear
        </p>
        <h2 className="text-3xl md:text-5xl lg:text-6xl text-amber-900 font-[var(--font-patrick)] italic">
          Marriage Suggestions
        </h2>
        <div className="mt-3 flex items-center justify-center gap-3">
          <span className="block w-8 md:w-12 h-px bg-amber-600/30" />
          <span className="block w-1.5 h-1.5 rounded-full bg-amber-600/40" />
          <span className="block w-8 md:w-12 h-px bg-amber-600/30" />
        </div>
      </motion.div>

      <motion.div
        className="w-full max-w-lg mx-auto"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        {status === 'success' ? (
          <motion.div
            className="bg-white/50 backdrop-blur-sm rounded-2xl p-8 md:p-10 text-center border border-amber-200/40 shadow-lg"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <CheckCircle className="w-12 h-12 text-green-600 mx-auto mb-4" />
            <p className="text-xl text-amber-900 font-[var(--font-patrick)] mb-2">
              Thank you!
            </p>
            <p className="text-amber-700/70 text-sm">
              Your suggestion has been sent to the couple.
            </p>
          </motion.div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="bg-white/50 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-amber-200/40 shadow-lg"
          >
            {/* Name */}
            <div className="mb-5">
              <label className="block text-amber-800 text-sm mb-1.5 font-[var(--font-patrick)]">
                Your Name
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, name: e.target.value }))
                }
                placeholder="e.g. Ram"
                className="w-full px-4 py-2.5 bg-white/70 border border-amber-200/60 rounded-lg text-amber-900 placeholder-amber-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400 transition-all duration-200"
              />
            </div>

            {/* Suggestion */}
            <div className="mb-6">
              <label className="block text-amber-800 text-sm mb-1.5 font-[var(--font-patrick)]">
                Your Suggestion
              </label>
              <textarea
                required
                rows={4}
                value={formData.suggestion}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    suggestion: e.target.value,
                  }))
                }
                placeholder="Share your wishes or suggestions for the couple..."
                className="w-full px-4 py-2.5 bg-white/70 border border-amber-200/60 rounded-lg text-amber-900 placeholder-amber-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400 transition-all duration-200 resize-none"
              />
            </div>

            {/* Error message */}
            {status === 'error' && (
              <motion.div
                className="flex items-center gap-2 mb-4 text-red-600 text-sm"
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>Something went wrong. Please try again.</span>
              </motion.div>
            )}

            {/* Submit button */}
            <motion.button
              type="submit"
              disabled={status === 'submitting'}
              className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-amber-700 hover:bg-amber-800 disabled:bg-amber-400 text-white rounded-full text-sm transition-colors duration-300 cursor-pointer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {status === 'submitting' ? (
                <span className="flex items-center gap-2">
                  <motion.span
                    className="block w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                  />
                  Sending...
                </span>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  Send Suggestion
                </>
              )}
            </motion.button>
          </form>
        )}
      </motion.div>

      {/* Decorative bottom border */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-24 h-px bg-gradient-to-r from-transparent via-amber-600/40 to-transparent" />
    </section>
  );
}
