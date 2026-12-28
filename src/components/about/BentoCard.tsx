import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useMotionPreference } from '../../context/MotionContext';
import { isTouchDevice } from '../../animations/animationUtils';

interface BentoCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
  borderAccent?: string;
  delay?: number;
  closingCard?: boolean;
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export const BentoCard: React.FC<BentoCardProps> = ({
  children,
  className = '',
  glowColor = 'rgba(53, 230, 176, 0.14)',
  borderAccent = 'rgba(53, 230, 176, 0.38)',
  delay = 0,
  closingCard = false,
}) => {
  const cardRef = useRef<HTMLElement>(null);
  const { reducedMotion, allowMotion } = useMotionPreference();
  const touch = isTouchDevice();
  const enablePointerGlow = allowMotion && !touch;

  const [pointer, setPointer] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!enablePointerGlow || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    setPointer({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <motion.article
      ref={cardRef}
      initial={reducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.65, delay, ease: EASE_OUT }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setPointer((p) => ({ ...p, active: false }))}
      style={
        {
          '--bento-glow': glowColor,
          '--bento-border-hover': borderAccent,
        } as React.CSSProperties
      }
      className={`about-bento-card ${
        closingCard ? 'about-closing-card' : ''
      } group relative isolate overflow-hidden rounded-[24px] sm:rounded-[26px] border border-white/10 bg-[#101820] p-6 sm:p-8 transition-all duration-350 ease-out hover:-translate-y-[3px] ${className}`}
    >
      {/* Subtle card-specific ambient radial wash */}
      <div
        aria-hidden="true"
        className="about-bento-ambient pointer-events-none absolute -top-20 -right-20 w-72 h-72 rounded-full opacity-60 transition-opacity duration-500 group-hover:opacity-90"
        style={{
          background: `radial-gradient(closest-side, ${glowColor} 0%, transparent 72%)`,
        }}
      />

      {/* Desktop-only subtle pointer spotlight */}
      {enablePointerGlow && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: pointer.active ? 1 : 0,
            background: `radial-gradient(380px circle at ${pointer.x}% ${pointer.y}%, ${glowColor}, transparent 68%)`,
          }}
        />
      )}

      <div className="relative z-10 h-full">{children}</div>
    </motion.article>
  );
};
