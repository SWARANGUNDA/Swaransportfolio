import React, { RefObject, useCallback } from 'react';
import { useMotionValue, useSpring, useTransform } from 'framer-motion';

interface ProjectParallaxOptions {
  strength: number;
  disabled: boolean;
}

const SPRING_CONFIG = {
  stiffness: 100,
  damping: 22,
  mass: 0.6,
};

/**
 * Localized pointer-tracking parallax hook driven exclusively by Framer Motion
 * motion values (zero React state updates per pointer move).
 */
export const useProjectParallax = (
  cardRef: RefObject<HTMLElement | null>,
  { strength, disabled }: ProjectParallaxOptions
) => {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(50);

  const springX = useSpring(rawX, SPRING_CONFIG);
  const springY = useSpring(rawY, SPRING_CONFIG);
  const smoothSpotX = useSpring(spotX, { stiffness: 120, damping: 24 });
  const smoothSpotY = useSpring(spotY, { stiffness: 120, damping: 24 });

  // Maximum image movement: ±10px X, ±7px Y, ±3° rotateX, ±4° rotateY scaled by project strength
  const x = useTransform(springX, [-0.5, 0.5], [-10 * strength, 10 * strength]);
  const y = useTransform(springY, [-0.5, 0.5], [-7 * strength, 7 * strength]);
  const rotateX = useTransform(springY, [-0.5, 0.5], [3 * strength, -3 * strength]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-4 * strength, 4 * strength]);

  // Subtle ambient glow translation following pointer gently
  const glowX = useTransform(springX, [-0.5, 0.5], [-18 * strength, 18 * strength]);
  const glowY = useTransform(springY, [-0.5, 0.5], [-14 * strength, 14 * strength]);

  // Spotlight radial gradient string computed outside React render loop
  const spotlightBackground = useTransform(
    [smoothSpotX, smoothSpotY],
    ([lx, ly]) =>
      `radial-gradient(420px circle at ${lx}% ${ly}%, var(--project-spotlight), transparent 65%)`
  );

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      if (disabled || !cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = (e.clientX - rect.left) / rect.width;
      const ny = (e.clientY - rect.top) / rect.height;
      rawX.set(nx - 0.5);
      rawY.set(ny - 0.5);
      spotX.set(nx * 100);
      spotY.set(ny * 100);
    },
    [disabled, cardRef, rawX, rawY, spotX, spotY]
  );

  const handleMouseLeave = useCallback(() => {
    rawX.set(0);
    rawY.set(0);
    spotX.set(68);
    spotY.set(50);
  }, [rawX, rawY, spotX, spotY]);

  return {
    x,
    y,
    rotateX,
    rotateY,
    glowX,
    glowY,
    spotlightBackground,
    handleMouseMove,
    handleMouseLeave,
  };
};
