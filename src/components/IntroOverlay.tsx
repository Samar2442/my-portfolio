import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface IntroOverlayProps {
  onComplete: () => void;
}

export const IntroOverlay: React.FC<IntroOverlayProps> = ({ onComplete }) => {
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(!reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      onComplete();
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
      onComplete();
    }, 1850);

    return () => window.clearTimeout(timer);
  }, [reducedMotion, onComplete]);

  const handleSkip = () => {
    setVisible(false);
    onComplete();
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#030407] px-6"
        >
          {/* Cobalt Blue Radial Halo */}
          <motion.div
            initial={{ scale: 0.65, opacity: 0 }}
            animate={{ scale: 1.1, opacity: 0.45 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute h-80 w-80 rounded-full bg-[#1558C9]/20 blur-[90px]"
          />

          <motion.div
            initial={{ scale: 0.55, opacity: 0 }}
            animate={{ scale: 1.15, opacity: 0.35 }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute h-64 w-64 rounded-full border border-[#1558C9]/35"
          />

          <div className="relative flex flex-col items-center text-center">
            {/* Personal Monogram */}
            <motion.div
              initial={{ scale: 0.84, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-[#0B0F18] shadow-[0_0_50px_rgba(21,88,201,0.28)]"
            >
              <span className="font-display text-2xl font-bold tracking-tight text-[#F5F7FF]">
                S<span className="text-[#D4FF24]">D</span>
              </span>
            </motion.div>

            {/* Typography Reveal */}
            <div className="overflow-hidden">
              <motion.p
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="font-mono text-xs uppercase tracking-[0.28em] text-[#9299AA]"
              >
                SAMARESH DEBNATH // 2026
              </motion.p>
            </div>

            <div className="mt-3 h-[1px] w-48 overflow-hidden bg-white/10">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 1.45, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-gradient-to-r from-[#1558C9] via-[#D4FF24] to-transparent"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={handleSkip}
            className="mt-10 rounded-full border border-white/10 bg-[#0B0F18] px-4 py-1.5 font-mono text-[11px] uppercase tracking-widest text-[#9299AA] transition hover:border-[#D4FF24]/50 hover:text-[#D4FF24]"
          >
            Skip Intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
