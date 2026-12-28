import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { prefersReducedMotion } from '../../animations/animationUtils';

interface PreloaderProps {
  onComplete: () => void;
}

const SESSION_KEY = 'sg_intro_seen_v2';

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  useEffect(() => {
    const skip = (() => {
      try {
        return prefersReducedMotion() || sessionStorage.getItem(SESSION_KEY) === '1';
      } catch {
        return prefersReducedMotion();
      }
    })();

    if (skip) {
      onComplete();
      return;
    }

    const timer = window.setTimeout(() => {
      try {
        sessionStorage.setItem(SESSION_KEY, '1');
      } catch {
        // Ignore storage errors
      }
      onComplete();
    }, 650);

    return () => window.clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.35, ease: 'easeOut' } }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-midnight text-txt-primary select-none"
      aria-hidden="true"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col items-center gap-4"
      >
        <div className="w-20 h-20 rounded-2xl border border-cyan-400/35 bg-deepSlate flex items-center justify-center shadow-[0_0_32px_rgba(54,217,245,0.18)]">
          <span className="font-editorial font-black text-3xl tracking-tighter">
            <span className="text-cyan-400">S</span>
            <span className="text-lime-brand">G</span>
          </span>
        </div>
        <span className="font-mono text-xs tracking-[0.22em] text-txt-muted uppercase">
          Swaran Gunda
        </span>
      </motion.div>
    </motion.div>
  );
};
