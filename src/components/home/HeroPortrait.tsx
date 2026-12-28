import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { OrbitalRings } from './OrbitalRings';
import { FloatingBadges } from './FloatingBadges';
import { portfolioData } from '../../data/portfolioData';
import { isTouchDevice, prefersReducedMotion } from '../../animations/animationUtils';

export const HeroPortrait: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [parallaxOffset, setParallaxOffset] = useState({ x: 0, y: 0 });
  const disableMotion = isTouchDevice() || prefersReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 100, damping: 22 });
  const springY = useSpring(y, { stiffness: 100, damping: 22 });

  const rotateX = useTransform(springY, [-0.5, 0.5], ['3deg', '-3deg']);
  const rotateY = useTransform(springX, [-0.5, 0.5], ['-3deg', '3deg']);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (disableMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;

    x.set(normX);
    y.set(normY);
    setParallaxOffset({ x: normX * 10, y: normY * 10 });
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setParallaxOffset({ x: 0, y: 0 });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex items-center justify-center select-none perspective-1200 z-[15] w-full max-w-[250px] sm:max-w-[360px] lg:max-w-[490px] mx-auto"
    >
      {/* Positioning wrapper separates centering translate from halo-pulse scale animation */}
      <div
        className="absolute pointer-events-none z-[10]"
        style={{
          top: '30%',
          left: '50%',
          transform: `translate(calc(-50% + ${parallaxOffset.x * -0.15}px), calc(-50% + ${parallaxOffset.y * -0.15}px))`,
          width: 'clamp(220px, 36vw, 480px)',
          height: 'clamp(220px, 36vw, 480px)',
        }}
        aria-hidden="true"
      >
        <div className="portrait-red-halo w-full h-full rounded-full" />
      </div>

      {/* Orbital Rings (subtle, tablet & desktop only) */}
      <div
        className="hidden sm:flex absolute pointer-events-none z-[12] items-center justify-center opacity-50"
        style={{
          top: '30%',
          left: '50%',
          transform: `translate(calc(-50% + ${parallaxOffset.x * 0.18}px), calc(-50% + ${parallaxOffset.y * 0.18}px))`,
        }}
        aria-hidden="true"
      >
        <OrbitalRings parallaxOffset={parallaxOffset} />
      </div>

      {/* Authentic Portrait with soft elliptical + bottom feather mask (zero rectangular edge) */}
      <motion.div
        style={
          disableMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
        }
        className="relative w-full flex items-center justify-center z-[15]"
      >
        <img
          src={portfolioData.personal.avatarUrl}
          alt={`Portrait of ${portfolioData.personal.name}, AI/ML and Full-Stack Engineer`}
          width={490}
          height={580}
          {...({ fetchpriority: 'high' } as React.ImgHTMLAttributes<HTMLImageElement>)}
          className="w-full h-auto object-contain object-top pointer-events-none max-h-[255px] sm:max-h-[400px] lg:max-h-[540px]"
          style={{
            WebkitMaskImage:
              'radial-gradient(ellipse 68% 72% at 50% 42%, black 58%, rgba(0, 0, 0, 0.72) 76%, transparent 98%), linear-gradient(to bottom, black 72%, rgba(0, 0, 0, 0.45) 86%, transparent 100%)',
            WebkitMaskComposite: 'source-in',
            maskImage:
              'radial-gradient(ellipse 68% 72% at 50% 42%, black 58%, rgba(0, 0, 0, 0.72) 76%, transparent 98%), linear-gradient(to bottom, black 72%, rgba(0, 0, 0, 0.45) 86%, transparent 100%)',
            maskComposite: 'intersect',
          }}
        />
      </motion.div>

      {/* Two clean floating badges (hidden on small mobile) */}
      <FloatingBadges parallaxOffset={disableMotion ? { x: 0, y: 0 } : parallaxOffset} />
    </div>
  );
};
