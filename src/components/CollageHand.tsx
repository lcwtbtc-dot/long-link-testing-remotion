import React from 'react';

interface CollageHandProps {
  side: 'left' | 'right';
  width: number;
  blur?: number;
  idSuffix: string;
  style?: React.CSSProperties;
}

/**
 * Monochrome photographic-collage style outstretched palm-up hand
 * emerging from a dark charcoal suit sleeve with a crisp white shirt cuff.
 */
export const CollageHand: React.FC<CollageHandProps> = ({
  side,
  width,
  blur = 0,
  idSuffix,
  style,
}) => {
  const height = width * 0.36;
  const isRight = side === 'right';

  const filterStr = [
    blur > 0 ? `blur(${blur}px)` : '',
    `drop-shadow(${isRight ? '-10px' : '10px'} 16px 14px rgba(18, 20, 22, 0.28))`,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      style={{
        width,
        height,
        position: 'relative',
        filter: filterStr,
        transform: isRight ? 'scaleX(-1)' : undefined,
        ...style,
      }}
    >
      <svg
        width={width}
        height={height}
        viewBox="0 0 680 245"
        style={{ display: 'block', overflow: 'visible' }}
      >
        <defs>
          {/* Skin grayscale volumetric gradient */}
          <linearGradient id={`skinGrad-${idSuffix}`} x1="0%" y1="15%" x2="100%" y2="85%">
            <stop offset="0%" stopColor="#ADAFB1" />
            <stop offset="28%" stopColor="#D4D5D6" />
            <stop offset="58%" stopColor="#C1C2C4" />
            <stop offset="84%" stopColor="#A2A4A7" />
            <stop offset="100%" stopColor="#8E9093" />
          </linearGradient>

          {/* Upper palm highlight */}
          <linearGradient id={`palmHighlight-${idSuffix}`} x1="25%" y1="0%" x2="75%" y2="100%">
            <stop offset="0%" stopColor="#E6E7E8" stopOpacity="0.9" />
            <stop offset="55%" stopColor="#C8C9CB" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#85878A" stopOpacity="0.65" />
          </linearGradient>

          {/* Dark suit sleeve fabric */}
          <linearGradient id={`suitGrad-${idSuffix}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#262422" />
            <stop offset="50%" stopColor="#141312" />
            <stop offset="100%" stopColor="#0A0A09" />
          </linearGradient>

          {/* Subtle chromatic edge for suit cuff matching lens fringing */}
          <linearGradient id={`cuffEdge-${idSuffix}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#7A5230" stopOpacity="0.55" />
            <stop offset="50%" stopColor="#E4E4E2" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#8A9BA8" stopOpacity="0.4" />
          </linearGradient>
        </defs>

        {/* Hand + Forearm silhouette (wrist on left, fingers pointing right, palm facing upward) */}
        <g>
          {/* Back fingers (ring & pinky slightly lower/darker for depth) */}
          <path
            d="M 435 162 C 482 162, 535 148, 578 128 C 594 120, 608 125, 602 137 C 596 149, 558 172, 505 186 C 468 196, 430 198, 392 192 Z"
            fill="#97999C"
          />

          {/* Main hand palm, wrist, thumb & extended index/middle fingers */}
          <path
            d="
              M 132 104
              L 232 96
              C 262 92, 286 78, 318 62
              C 350 46, 386 35, 422 33
              C 444 32, 464 38, 466 49
              C 468 59, 448 67, 424 72
              C 394 78, 376 89, 368 102
              C 402 104, 444 103, 494 94
              C 542 85, 594 68, 636 60
              C 652 57, 665 65, 660 76
              C 655 87, 616 104, 572 117
              C 604 109, 634 102, 650 102
              C 663 102, 667 112, 658 121
              C 646 133, 596 151, 542 164
              C 562 161, 580 160, 588 166
              C 596 173, 588 183, 566 191
              C 526 205, 468 214, 408 214
              C 356 214, 314 204, 274 190
              C 238 178, 198 176, 132 182
              Z
            "
            fill={`url(#skinGrad-${idSuffix})`}
          />

          {/* Soft volumetric highlight along palm ridge & thumb */}
          <path
            d="
              M 220 105
              C 272 95, 326 64, 388 46
              C 418 38, 444 40, 448 49
              C 424 58, 384 74, 355 96
              C 392 106, 456 106, 526 92
              C 574 82, 618 68, 646 66
              C 620 82, 568 102, 502 116
              C 432 130, 358 134, 286 130
              Z
            "
            fill={`url(#palmHighlight-${idSuffix})`}
          />

          {/* Subtle palm hollow shadow & finger crease lines */}
          <path
            d="M 332 138 C 388 148, 462 146, 536 126"
            fill="none"
            stroke="rgba(75,78,82,0.38)"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <path
            d="M 358 166 C 414 176, 476 172, 542 152"
            fill="none"
            stroke="rgba(70,73,77,0.34)"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M 275 182 C 325 198, 388 206, 454 202"
            fill="none"
            stroke="rgba(60,62,66,0.28)"
            strokeWidth="6"
            strokeLinecap="round"
          />

          {/* Crisp white shirt cuff peek */}
          <path
            d="M 118 89 L 146 87 L 142 192 L 112 194 Z"
            fill={`url(#cuffEdge-${idSuffix})`}
          />

          {/* Dark charcoal suit sleeve */}
          <path
            d="M -20 82 L 128 84 L 122 198 L -20 202 Z"
            fill={`url(#suitGrad-${idSuffix})`}
          />
          {/* Subtle top warm optical fringe on suit cuff */}
          <line
            x1="-20"
            y1="82"
            x2="128"
            y2="84"
            stroke="rgba(180, 115, 55, 0.35)"
            strokeWidth="3"
          />
          {/* Subtle bottom cool optical fringe on suit cuff */}
          <line
            x1="-20"
            y1="201"
            x2="122"
            y2="198"
            stroke="rgba(70, 140, 195, 0.3)"
            strokeWidth="3"
          />
        </g>
      </svg>
    </div>
  );
};
