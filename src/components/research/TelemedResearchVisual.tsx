import React from 'react';

interface TelemedResearchVisualProps {
  animate: boolean;
  isHovered: boolean;
}

/**
 * Conceptual scientific SVG visualization matching the documented !healthprism /
 * TeleMed-M3 multimodal workflow:
 * Clinical (CatBoost), Wearable & CGM (XGBoost), Gut Microbiome (CatBoost)
 * -> Multimodal Assessment (7 pathways, 5 targets) -> SHAP / TreeSHAP & FAISS RAG.
 * Free of unverified numerical scores or invented charts.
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
        aria-label="Conceptual multimodal workflow diagram showing Clinical (CatBoost), Wearable and CGM (XGBoost), and Gut Microbiome (CatBoost) converging into Multimodal Assessment, SHAP explanations, and FAISS retrieval-augmented reporting"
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

        <rect x="0" y="0" width="680" height="390" fill="url(#tm-sci-grid)" opacity="0.85" />

        <circle
          cx="306"
          cy="195"
          r="116"
          fill="url(#tm-hub-glow)"
          style={{ opacity: glowOpacity, transition: 'opacity 400ms ease' }}
        />

        {/* LEFT -> ASSESSMENT: 3 modality model streams */}
        <path
          id="tm-r-clin"
          d="M 158 86 C 210 86, 214 166, 256 176"
          fill="none"
          stroke="url(#tm-stream-c)"
          strokeWidth="2"
          opacity={isHovered ? 0.95 : 0.72}
        />
        <path
          id="tm-r-wear"
          d="M 158 195 C 204 195, 222 195, 256 195"
          fill="none"
          stroke="url(#tm-stream-w)"
          strokeWidth="2.2"
          opacity={isHovered ? 1 : 0.78}
        />
        <path
          id="tm-r-micro"
          d="M 158 304 C 210 304, 214 224, 256 214"
          fill="none"
          stroke="url(#tm-stream-m)"
          strokeWidth="2"
          opacity={isHovered ? 0.95 : 0.72}
        />

        {/* ASSESSMENT -> EXPLAINABILITY & RETRIEVAL */}
        <path
          id="tm-out-shap"
          d="M 358 182 C 396 182, 404 134, 434 134"
          fill="none"
          stroke="rgba(33,230,210,0.62)"
          strokeWidth="1.8"
        />
        <path
          id="tm-out-faiss"
          d="M 358 208 C 396 208, 404 256, 434 256"
          fill="none"
          stroke="rgba(52,211,153,0.62)"
          strokeWidth="1.8"
        />

        {/* EXPLAINABILITY + RETRIEVAL -> LLM REPORT */}
        <path
          d="M 538 134 C 556 134, 558 182, 572 182"
          fill="none"
          stroke="rgba(34,211,238,0.52)"
          strokeWidth="1.5"
        />
        <path
          d="M 538 256 C 556 256, 558 208, 572 208"
          fill="none"
          stroke="rgba(52,211,153,0.52)"
          strokeWidth="1.5"
        />

        {/* Subtle interpretability feedback arcs */}
        <path
          d="M 618 156 C 600 42, 344 36, 306 140"
          fill="none"
          stroke="rgba(33,230,210,0.20)"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <path
          d="M 618 234 C 600 348, 344 354, 306 250"
          fill="none"
          stroke="rgba(52,211,153,0.18)"
          strokeWidth="1"
          strokeDasharray="4 6"
        />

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
            <circle r="3.0" fill="#99FFF5">
              <animateMotion dur="2.6s" begin="0.4s" repeatCount="indefinite">
                <mpath href="#tm-out-shap" />
              </animateMotion>
            </circle>
            <circle r="3.0" fill="#6EE7B7">
              <animateMotion dur="2.9s" begin="1.0s" repeatCount="indefinite">
                <mpath href="#tm-out-faiss" />
              </animateMotion>
            </circle>
          </g>
        )}

        {/* MODALITY 1: CLINICAL (CatBoost) */}
        <g transform="translate(14, 54)">
          <rect width="144" height="64" rx="14" fill="#0F1A22" stroke="rgba(34,211,238,0.45)" strokeWidth="1.2" />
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
          <text x="41" y="45" fill="#7DD3FC" fontSize="8.5" fontFamily="JetBrains Mono, monospace" opacity="0.9">
            CatBoost · 18
          </text>
        </g>

        {/* MODALITY 2: WEARABLE / CGM (XGBoost) */}
        <g transform="translate(14, 163)">
          <rect width="144" height="64" rx="14" fill="#0F1A22" stroke="rgba(33,230,210,0.5)" strokeWidth="1.2" />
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
          <text x="48" y="45" fill="#5FFFF0" fontSize="8.5" fontFamily="JetBrains Mono, monospace" opacity="0.9">
            XGBoost · 15
          </text>
        </g>

        {/* MODALITY 3: MICROBIOME (CatBoost) */}
        <g transform="translate(14, 272)">
          <rect width="144" height="64" rx="14" fill="#0F1A22" stroke="rgba(52,211,153,0.45)" strokeWidth="1.2" />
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
          <text x="42" y="45" fill="#6EE7B7" fontSize="8.5" fontFamily="JetBrains Mono, monospace" opacity="0.9">
            CatBoost · 49
          </text>
        </g>

        {/* CENTRAL: MULTIMODAL ASSESSMENT */}
        <g transform="translate(256, 145)">
          <rect
            width="102"
            height="100"
            rx="18"
            fill="#0D1F24"
            stroke="#21E6D2"
            strokeWidth="1.6"
            filter="url(#tm-node-glow)"
          />
          <text x="51" y="34" textAnchor="middle" fill="#FFFFFF" fontSize="9.2" fontFamily="JetBrains Mono, monospace" fontWeight="700">
            MULTIMODAL
          </text>
          <text x="51" y="48" textAnchor="middle" fill="#5FFFF0" fontSize="8.8" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            ASSESSMENT
          </text>
          <line x1="16" y1="58" x2="86" y2="58" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
          <text x="51" y="73" textAnchor="middle" fill="#CBD5E1" fontSize="8" fontFamily="JetBrains Mono, monospace">
            7 Pathways
          </text>
          <text x="51" y="86" textAnchor="middle" fill="#6EE7B7" fontSize="8" fontFamily="JetBrains Mono, monospace">
            5 Risk Targets
          </text>
        </g>

        {/* SHAP / TreeSHAP */}
        <g transform="translate(434, 102)">
          <rect
            width="104"
            height="64"
            rx="14"
            fill="#0E1C22"
            stroke="rgba(33,230,210,0.55)"
            strokeWidth="1.3"
          />
          <text x="52" y="28" textAnchor="middle" fill="#FFFFFF" fontSize="9.8" fontFamily="JetBrains Mono, monospace" fontWeight="700">
            SHAP / TreeSHAP
          </text>
          <text x="52" y="45" textAnchor="middle" fill="#5FFFF0" fontSize="8.2" fontFamily="JetBrains Mono, monospace">
            Feature Attribution
          </text>
        </g>

        {/* FAISS Medical Retrieval */}
        <g transform="translate(434, 224)">
          <rect
            width="104"
            height="64"
            rx="14"
            fill="#0E1C22"
            stroke="rgba(52,211,153,0.55)"
            strokeWidth="1.3"
          />
          <text x="52" y="28" textAnchor="middle" fill="#FFFFFF" fontSize="9.8" fontFamily="JetBrains Mono, monospace" fontWeight="700">
            FAISS + RAG
          </text>
          <text x="52" y="45" textAnchor="middle" fill="#6EE7B7" fontSize="8.2" fontFamily="JetBrains Mono, monospace">
            Knowledge Retrieval
          </text>
        </g>

        {/* LLM Structured Report */}
        <g transform="translate(572, 155)">
          <rect
            width="94"
            height="80"
            rx="16"
            fill="#0D1D22"
            stroke="#34D399"
            strokeWidth="1.5"
            filter="url(#tm-node-glow)"
          />
          <text x="47" y="34" textAnchor="middle" fill="#FFFFFF" fontSize="9.2" fontFamily="JetBrains Mono, monospace" fontWeight="700">
            LLM
          </text>
          <text x="47" y="48" textAnchor="middle" fill="#6EE7B7" fontSize="8.6" fontFamily="JetBrains Mono, monospace">
            REPORT
          </text>
          <text x="47" y="63" textAnchor="middle" fill="#CBD5E1" fontSize="7.4" fontFamily="JetBrains Mono, monospace">
            Human Review
          </text>
        </g>

        <text x="86" y="366" textAnchor="middle" fill="rgba(203,213,225,0.55)" fontSize="8.2" fontFamily="JetBrains Mono, monospace">
          MODALITIES (82)
        </text>
        <text x="307" y="366" textAnchor="middle" fill="rgba(203,213,225,0.55)" fontSize="8.2" fontFamily="JetBrains Mono, monospace">
          SYNTHETIC COHORT
        </text>
        <text x="486" y="366" textAnchor="middle" fill="rgba(203,213,225,0.55)" fontSize="8.2" fontFamily="JetBrains Mono, monospace">
          XAI &amp; RETRIEVAL
        </text>
        <text x="619" y="366" textAnchor="middle" fill="rgba(203,213,225,0.55)" fontSize="8.2" fontFamily="JetBrains Mono, monospace">
          DECISION SUPPORT
        </text>
      </svg>
    </div>
  );
};
