import React from 'react';

interface TelemedResearchVisualProps {
  animate: boolean;
  isHovered: boolean;
}

/**
 * Dedicated conceptual scientific SVG visualization of the TeleMed-M3 dynamic
 * imputation-free multimodal routing architecture (3 modalities -> 7-pathway router
 * -> 15 expert classifiers -> stacking + TreeSHAP). Free of invented scores/charts.
 */
export const TelemedResearchVisual: React.FC<TelemedResearchVisualProps> = ({
  animate,
  isHovered,
}) => {
  const glowOpacity = isHovered ? 0.95 : 0.72;

  return (
    <div className="relative w-full h-full flex items-center justify-center p-2 sm:p-4 select-none">
      <svg
        viewBox="0 0 680 390"
        className="w-full h-full max-h-[340px]"
        role="img"
        aria-label="Conceptual multimodal routing diagram connecting Clinical, Wearable/CGM, and Gut Microbiome streams through a dynamic subset router into specialized ensemble experts and TreeSHAP explainability"
      >
        <defs>
          <radialGradient id="tm-hub-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#21E6D2" stopOpacity="0.42" />
            <stop offset="60%" stopColor="#10B981" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#0B1016" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="tm-stream-c" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#21E6D2" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="tm-stream-w" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#34D399" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="tm-stream-m" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#10B981" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#34D399" stopOpacity="0.9" />
          </linearGradient>

          <filter id="tm-node-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <pattern id="tm-sci-grid" width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M 28 0 L 0 0 0 28" fill="none" stroke="rgba(33,230,210,0.055)" strokeWidth="0.7" />
          </pattern>
        </defs>

        {/* Subtle scientific grid backdrop */}
        <rect x="0" y="0" width="680" height="390" fill="url(#tm-sci-grid)" opacity="0.85" />

        {/* Central hub halo */}
        <circle
          cx="296"
          cy="195"
          r="116"
          fill="url(#tm-hub-glow)"
          style={{ opacity: glowOpacity, transition: 'opacity 400ms ease' }}
        />

        {/* LEFT -> ROUTER: 3 distinct multimodal routing paths */}
        <path
          id="tm-r-clin"
          d="M 150 86 C 202 86, 208 168, 258 178"
          fill="none"
          stroke="url(#tm-stream-c)"
          strokeWidth="2"
          opacity={isHovered ? 0.95 : 0.72}
        />
        <path
          id="tm-r-wear"
          d="M 150 195 C 200 195, 214 195, 256 195"
          fill="none"
          stroke="url(#tm-stream-w)"
          strokeWidth="2.2"
          opacity={isHovered ? 1 : 0.78}
        />
        <path
          id="tm-r-micro"
          d="M 150 304 C 202 304, 208 222, 258 212"
          fill="none"
          stroke="url(#tm-stream-m)"
          strokeWidth="2"
          opacity={isHovered ? 0.95 : 0.72}
        />

        {/* ROUTER -> 5 EXPERT ENSEMBLE NODES (conceptual 3x5=15 layout) */}
        {[82, 138, 195, 252, 308].map((ny, i) => (
          <path
            key={`out-${i}`}
            id={`tm-exp-${i}`}
            d={`M 334 195 C 378 195, 384 ${ny}, 434 ${ny}`}
            fill="none"
            stroke={i % 2 === 0 ? 'rgba(33,230,210,0.52)' : 'rgba(52,211,153,0.48)'}
            strokeWidth="1.5"
          />
        ))}

        {/* EXPERTS -> STACKING & TREESHAP */}
        {[82, 138, 195, 252, 308].map((ny, i) => (
          <path
            key={`stk-${i}`}
            d={`M 484 ${ny} C 520 ${ny}, 526 195, 558 195`}
            fill="none"
            stroke="rgba(34,211,238,0.42)"
            strokeWidth="1.35"
          />
        ))}

        {/* Subtle explainability feedback arcs */}
        <path
          d="M 594 166 C 584 44, 342 34, 296 146"
          fill="none"
          stroke="rgba(33,230,210,0.22)"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <path
          d="M 594 224 C 584 346, 342 356, 296 244"
          fill="none"
          stroke="rgba(52,211,153,0.20)"
          strokeWidth="1"
          strokeDasharray="4 6"
        />

        {/* Animated optical signal pulses (paused when off-screen/paused/reduced-motion) */}
        {animate && (
          <g filter="url(#tm-node-glow)">
            <circle r="3.6" fill="#5FFFF0">
              <animateMotion dur="3.4s" repeatCount="indefinite">
                <mpath href="#tm-r-clin" />
              </animateMotion>
            </circle>
            <circle r="3.8" fill="#6EE7B7">
              <animateMotion dur="2.9s" begin="0.7s" repeatCount="indefinite">
                <mpath href="#tm-r-wear" />
              </animateMotion>
            </circle>
            <circle r="3.5" fill="#21E6D2">
              <animateMotion dur="3.8s" begin="1.3s" repeatCount="indefinite">
                <mpath href="#tm-r-micro" />
              </animateMotion>
            </circle>
            <circle r="2.7" fill="#99FFF5">
              <animateMotion dur="2.6s" begin="0.4s" repeatCount="indefinite">
                <mpath href="#tm-exp-1" />
              </animateMotion>
            </circle>
            <circle r="2.8" fill="#6EE7B7">
              <animateMotion dur="2.9s" begin="1.1s" repeatCount="indefinite">
                <mpath href="#tm-exp-2" />
              </animateMotion>
            </circle>
            <circle r="2.6" fill="#5FFFF0">
              <animateMotion dur="2.7s" begin="1.8s" repeatCount="indefinite">
                <mpath href="#tm-exp-3" />
              </animateMotion>
            </circle>
          </g>
        )}

        {/* MODALITY 1: CLINICAL MATRIX */}
        <g transform="translate(14, 54)">
          <rect width="136" height="64" rx="14" fill="#0F1A22" stroke="rgba(34,211,238,0.45)" strokeWidth="1.2" />
          <g transform="translate(14, 15)" fill="rgba(34,211,238,0.75)">
            <rect x="0" y="0" width="7" height="7" rx="1.5" />
            <rect x="10" y="0" width="7" height="7" rx="1.5" opacity="0.55" />
            <rect x="0" y="10" width="7" height="7" rx="1.5" opacity="0.55" />
            <rect x="10" y="10" width="7" height="7" rx="1.5" />
            <rect x="0" y="20" width="7" height="7" rx="1.5" opacity="0.8" />
            <rect x="10" y="20" width="7" height="7" rx="1.5" opacity="0.35" />
          </g>
          <text x="41" y="29" fill="#E2F8F7" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            Clinical
          </text>
          <text x="41" y="45" fill="#7DD3FC" fontSize="8.3" fontFamily="JetBrains Mono, monospace" opacity="0.85">
            Tabular Block
          </text>
        </g>

        {/* MODALITY 2: WEARABLE / CGM WAVEFORM */}
        <g transform="translate(14, 163)">
          <rect width="136" height="64" rx="14" fill="#0F1A22" stroke="rgba(33,230,210,0.5)" strokeWidth="1.2" />
          <path
            d="M 12 34 L 19 34 L 23 22 L 28 42 L 33 27 L 37 34 L 42 34"
            fill="none"
            stroke="#5FFFF0"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text x="48" y="29" fill="#E2F8F7" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            Wearable
          </text>
          <text x="48" y="45" fill="#5FFFF0" fontSize="8.3" fontFamily="JetBrains Mono, monospace" opacity="0.85">
            Signal &amp; CGM
          </text>
        </g>

        {/* MODALITY 3: MICROBIOME CLUSTER */}
        <g transform="translate(14, 272)">
          <rect width="136" height="64" rx="14" fill="#0F1A22" stroke="rgba(52,211,153,0.45)" strokeWidth="1.2" />
          <g transform="translate(13, 18)">
            <circle cx="8" cy="14" r="5" fill="#34D399" opacity="0.82" />
            <circle cx="19" cy="6" r="3.6" fill="#21E6D2" opacity="0.7" />
            <circle cx="19" cy="21" r="4" fill="#10B981" opacity="0.65" />
            <line x1="8" y1="14" x2="19" y2="6" stroke="#6EE7B7" strokeWidth="1" opacity="0.55" />
            <line x1="8" y1="14" x2="19" y2="21" stroke="#6EE7B7" strokeWidth="1" opacity="0.55" />
          </g>
          <text x="42" y="29" fill="#E2F8F7" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            Microbiome
          </text>
          <text x="42" y="45" fill="#6EE7B7" fontSize="8.2" fontFamily="JetBrains Mono, monospace" opacity="0.85">
            Feature Cluster
          </text>
        </g>

        {/* CENTRAL CRYSTALLINE DYNAMIC ROUTER */}
        <g transform="translate(296, 195)">
          <polygon
            points="0,-46 42,-16 32,38 -32,38 -42,-16"
            fill="#0D1F24"
            stroke="#21E6D2"
            strokeWidth="1.6"
            filter="url(#tm-node-glow)"
          />
          <polygon
            points="0,-32 28,-10 21,26 -21,26 -28,-10"
            fill="rgba(33,230,210,0.08)"
            stroke="rgba(95,255,240,0.35)"
            strokeWidth="1"
          />
          <text y="-3" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">
            DYNAMIC
          </text>
          <text y="10" textAnchor="middle" fill="#5FFFF0" fontSize="9" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            ROUTER
          </text>
        </g>

        {/* 5 SPECIALIZED EXPERT GROUPS (visual nodes only) */}
        {[82, 138, 195, 252, 308].map((ny, i) => (
          <g key={`node-${i}`} transform={`translate(434, ${ny - 18})`}>
            <rect
              width="50"
              height="36"
              rx="10"
              fill="#0E1C22"
              stroke={i % 2 === 0 ? 'rgba(33,230,210,0.5)' : 'rgba(52,211,153,0.48)'}
              strokeWidth="1.15"
            />
            <circle cx="14" cy="18" r="3.4" fill="#21E6D2" opacity="0.88" />
            <circle cx="25" cy="18" r="3.4" fill="#34D399" opacity="0.82" />
            <circle cx="36" cy="18" r="3.4" fill="#22D3EE" opacity="0.78" />
          </g>
        ))}

        {/* RIGHT: META-STACK & TREESHAP */}
        <g transform="translate(558, 150)">
          <rect
            width="98"
            height="90"
            rx="16"
            fill="#0D1D22"
            stroke="#34D399"
            strokeWidth="1.5"
            filter="url(#tm-node-glow)"
          />
          <text x="49" y="34" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">
            ENSEMBLE
          </text>
          <text x="49" y="48" textAnchor="middle" fill="#6EE7B7" fontSize="9" fontFamily="JetBrains Mono, monospace">
            STACKING
          </text>
          <line x1="18" y1="58" x2="80" y2="58" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
          <text x="49" y="74" textAnchor="middle" fill="#5FFFF0" fontSize="8.8" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            + TreeSHAP
          </text>
        </g>

        {/* Bottom quiet labels */}
        <text x="84" y="366" textAnchor="middle" fill="rgba(203,213,225,0.55)" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
          MODALITIES
        </text>
        <text x="296" y="366" textAnchor="middle" fill="rgba(203,213,225,0.55)" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
          IMPUTATION-FREE
        </text>
        <text x="459" y="366" textAnchor="middle" fill="rgba(203,213,225,0.55)" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
          EXPERT NODES
        </text>
        <text x="607" y="366" textAnchor="middle" fill="rgba(203,213,225,0.55)" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
          EXPLAINABILITY
        </text>
      </svg>
    </div>
  );
};
