import React from 'react';
import { motion, MotionValue } from 'framer-motion';
import { ProjectImageVisualConfig } from '../../data/projectVisuals';

interface ProjectAmbientGlowProps {
  config: ProjectImageVisualConfig;
  glowX: MotionValue<number>;
  glowY: MotionValue<number>;
  spotlightBackground: MotionValue<string>;
  motionEnabled: boolean;
  isHovered: boolean;
}

/**
 * Pure CSS transform/opacity ambient glow layers behind the project image.
 * Keeps text area readable while providing per-project color atmosphere.
 */
export const ProjectAmbientGlow: React.FC<ProjectAmbientGlowProps> = ({
  config,
  glowX,
  glowY,
  spotlightBackground,
  motionEnabled,
  isHovered,
}) => {
  return (
    <>
      {/* Subtle dark diagonal card surface base */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[20px] sm:rounded-[26px]"
        style={{
          background:
            'linear-gradient(128deg, rgba(16,24,32,0.88) 0%, rgba(11,16,22,0.97) 52%, rgba(8,12,18,1) 100%)',
        }}
      />

      {/* Primary project-specific radial glow positioned behind the right visual */}
      <motion.div
        aria-hidden="true"
        style={motionEnabled ? { x: glowX, y: glowY } : undefined}
        className="pointer-events-none absolute inset-0 rounded-[20px] sm:rounded-[26px] transition-opacity duration-500"
      >
        <div
          className="absolute -right-[8%] -top-[18%] w-[78%] h-[136%] rounded-full transition-opacity duration-500"
          style={{
            background: `radial-gradient(closest-side, ${config.glowColor} 0%, ${config.secondaryGlow} 44%, transparent 74%)`,
            opacity: isHovered ? 1 : 0.78,
          }}
        />
        {config.ledCoreGlow && (
          <div
            className="absolute right-[10%] top-[24%] w-[44%] h-[42%] rounded-full transition-opacity duration-500"
            style={{
              background:
                'radial-gradient(closest-side, rgba(239,68,68,0.28) 0%, rgba(249,115,22,0.12) 52%, transparent 78%)',
              opacity: isHovered ? 1 : 0.55,
            }}
          />
        )}
      </motion.div>

      {/* Localized soft pointer-following spotlight (desktop pointer devices only) */}
      {motionEnabled && (
        <motion.div
          aria-hidden="true"
          style={{ background: spotlightBackground }}
          className={`pointer-events-none absolute inset-0 rounded-[20px] sm:rounded-[26px] transition-opacity duration-300 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </>
  );
};
