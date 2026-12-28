import React from 'react';
import { motion, MotionValue } from 'framer-motion';
import { ProjectImageVisualConfig } from '../../data/projectVisuals';

interface ProjectImageShowcaseProps {
  config: ProjectImageVisualConfig;
  x: MotionValue<number>;
  y: MotionValue<number>;
  rotateX: MotionValue<number>;
  rotateY: MotionValue<number>;
  allowParallax: boolean;
  allowIdleFloat: boolean;
  allowSweep: boolean;
  reducedMotion: boolean;
  skipReveal?: boolean;
  isVisible: boolean;
  isHovered: boolean;
  sweepKey: number;
  onOpenPreview: (triggerEl: HTMLElement) => void;
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/**
 * Nested wrapper architecture guaranteeing zero transform conflicts:
 * RevealWrapper -> ParallaxWrapper -> FloatWrapper -> HoverScaleWrapper -> <picture>
 */
export const ProjectImageShowcase: React.FC<ProjectImageShowcaseProps> = ({
  config,
  x,
  y,
  rotateX,
  rotateY,
  allowParallax,
  allowIdleFloat,
  allowSweep,
  reducedMotion,
  skipReveal = false,
  isVisible,
  isHovered,
  sweepKey,
  onOpenPreview,
}) => {
  const floatActive = allowIdleFloat && isVisible;
  const activeScale = isHovered ? config.hoverScale : config.imageScale;

  return (
    <div className="relative w-full h-full flex items-center justify-center perspective-1200">
      {/* Clickable visual hit area for full-screen preview (keyboard accessible) */}
      <button
        type="button"
        onClick={(e) => onOpenPreview(e.currentTarget)}
        aria-label={`Open full-screen preview for ${config.alt}`}
        className="relative w-full h-full flex items-center justify-center cursor-zoom-in focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-cyan-400 rounded-2xl bg-transparent border-0 p-0"
      >
        {/* LAYER 1: RevealWrapper — scroll entrance alongside text */}
        <motion.div
          initial={reducedMotion || skipReveal ? false : { opacity: 0, x: 28, scale: 0.96 }}
          animate={reducedMotion || skipReveal ? { opacity: 1, x: 0, scale: 1 } : undefined}
          whileInView={reducedMotion || skipReveal ? undefined : { opacity: 1, x: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.72, ease: EASE_OUT }}
          className="relative w-full h-full flex items-center justify-center"
        >
          {/* LAYER 2: ParallaxWrapper — localized pointer tracking only */}
          <motion.div
            style={
              allowParallax
                ? {
                    x,
                    y,
                    rotateX,
                    rotateY,
                    transformStyle: 'preserve-3d',
                  }
                : undefined
            }
            className="relative w-full h-full flex items-center justify-center"
          >
            {/* LAYER 3: FloatWrapper — subtle idle breathing vertical motion */}
            <div
              className={`relative w-full h-full flex items-center justify-center ${
                allowIdleFloat ? 'project-float-anim' : ''
              }`}
              style={
                allowIdleFloat
                  ? ({
                      '--float-dist': `${config.floatDistance}px`,
                      '--float-dur': `${config.floatDuration}s`,
                      animationPlayState: floatActive ? 'running' : 'paused',
                    } as React.CSSProperties)
                  : undefined
              }
            >
              {/* LAYER 4: HoverScaleWrapper — smooth zoom + subtle lift */}
              <div
                className="relative w-full h-full flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  transform: `scale(${activeScale}) translateY(${isHovered && !reducedMotion ? -2 : 0}px)`,
                }}
              >
                {/* Responsive alpha-preserving <picture> */}
                <picture
                  className={`relative w-full h-full flex items-center justify-center ${
                    config.maskClass || ''
                  }`}
                >
                  <source
                    type="image/webp"
                    srcSet={config.webpSrcSet}
                    sizes={config.sizes}
                  />
                  <img
                    src={config.image}
                    alt={config.alt}
                    width={config.width}
                    height={config.height}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className={`w-full h-full select-none ${
                      config.transparent
                        ? 'object-contain px-2 py-2 sm:px-3 sm:py-3 lg:px-2 lg:py-2'
                        : 'object-contain sm:object-cover'
                    }`}
                    style={{
                      objectPosition: config.objectPosition,
                      filter: config.transparent ? config.dropShadow : undefined,
                    }}
                  />
                </picture>

                {/* DECORATIVE STREAM PULSE OVERLAY — TeleMed-M3 only */}
                {config.streamOverlay && allowIdleFloat && isVisible && (
                  <svg
                    viewBox="0 0 1000 562"
                    preserveAspectRatio="xMidYMid meet"
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 w-full h-full transition-opacity duration-500 ${
                      isHovered ? 'opacity-90' : 'opacity-45'
                    }`}
                  >
                    <defs>
                      <filter id="telemed-pulse-glow" x="-50%" y="-50%" width="200%" height="200%">
                        <feGaussianBlur stdDeviation="2.5" result="blur" />
                        <feMerge>
                          <feMergeNode in="blur" />
                          <feMergeNode in="SourceGraphic" />
                        </feMerge>
                      </filter>
                    </defs>
                    {/* Three delicate paths aligned with the 3 left-incoming streams */}
                    <path
                      id="tm-s1"
                      d="M 48 118 C 122 126, 178 168, 266 154"
                      fill="none"
                      stroke="rgba(95,255,240,0.22)"
                      strokeWidth="1.2"
                    />
                    <path
                      id="tm-s2"
                      d="M 38 228 C 110 218, 162 246, 224 236"
                      fill="none"
                      stroke="rgba(95,255,240,0.24)"
                      strokeWidth="1.2"
                    />
                    <path
                      id="tm-s3"
                      d="M 52 308 C 124 316, 170 296, 228 286"
                      fill="none"
                      stroke="rgba(95,255,240,0.2)"
                      strokeWidth="1.2"
                    />
                    <circle r="3.4" fill="#99FFF5" filter="url(#telemed-pulse-glow)">
                      <animateMotion dur="3.6s" repeatCount="indefinite">
                        <mpath href="#tm-s1" />
                      </animateMotion>
                    </circle>
                    <circle r="3.6" fill="#5FFFF0" filter="url(#telemed-pulse-glow)">
                      <animateMotion dur="3.1s" begin="0.8s" repeatCount="indefinite">
                        <mpath href="#tm-s2" />
                      </animateMotion>
                    </circle>
                    <circle r="3.2" fill="#99FFF5" filter="url(#telemed-pulse-glow)">
                      <animateMotion dur="3.9s" begin="1.4s" repeatCount="indefinite">
                        <mpath href="#tm-s3" />
                      </animateMotion>
                    </circle>
                  </svg>
                )}

                {/* SINGLE-PASS LIGHTING SWEEP / SCAN OVERLAY (fires once per pointer entry) */}
                {allowSweep && sweepKey > 0 && config.sweepType !== 'none' && (
                  <div
                    key={sweepKey}
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 overflow-hidden rounded-2xl ${
                      config.sweepType === 'scan'
                        ? 'project-scan-sweep'
                        : config.sweepType === 'metallic'
                        ? 'project-metallic-sweep'
                        : 'project-glass-sweep'
                    }`}
                  />
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </button>
    </div>
  );
};
