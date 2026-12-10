import React, { useMemo } from 'react';

interface MetallicGearProps {
  size: number;
  teeth?: number;
  rotation?: number;
  blur?: number;
  idSuffix: string;
  style?: React.CSSProperties;
}

/**
 * High-detail procedural 3D-shaded metallic spur gear rendered in SVG.
 * Uses involute-inspired trapezoidal teeth, multi-stop brushed steel gradients,
 * recessed web ring, chamfered inner collar, and realistic directional drop shadow.
 */
export const MetallicGear: React.FC<MetallicGearProps> = ({
  size,
  teeth = 38,
  rotation = 0,
  blur = 0,
  idSuffix,
  style,
}) => {
  const gearPath = useMemo(() => {
    const cx = 100;
    const cy = 100;
    const outerR = 96;
    const rootR = 84.5;
    const step = (Math.PI * 2) / teeth;

    const points: string[] = [];
    for (let i = 0; i < teeth; i++) {
      const a0 = i * step;
      const a1 = a0 + step * 0.16;
      const a2 = a0 + step * 0.32;
      const a3 = a0 + step * 0.54;
      const a4 = a0 + step * 0.70;

      const p0x = cx + rootR * Math.cos(a0);
      const p0y = cy + rootR * Math.sin(a0);
      const p1x = cx + rootR * Math.cos(a1);
      const p1y = cy + rootR * Math.sin(a1);
      const p2x = cx + outerR * Math.cos(a2);
      const p2y = cy + outerR * Math.sin(a2);
      const p3x = cx + outerR * Math.cos(a3);
      const p3y = cy + outerR * Math.sin(a3);
      const p4x = cx + rootR * Math.cos(a4);
      const p4y = cy + rootR * Math.sin(a4);

      if (i === 0) {
        points.push(`M ${p0x.toFixed(2)} ${p0y.toFixed(2)}`);
      } else {
        points.push(`L ${p0x.toFixed(2)} ${p0y.toFixed(2)}`);
      }
      points.push(
        `L ${p1x.toFixed(2)} ${p1y.toFixed(2)}`,
        `L ${p2x.toFixed(2)} ${p2y.toFixed(2)}`,
        `L ${p3x.toFixed(2)} ${p3y.toFixed(2)}`,
        `L ${p4x.toFixed(2)} ${p4y.toFixed(2)}`
      );
    }
    points.push('Z');
    return points.join(' ');
  }, [teeth]);

  const filterStr = [
    blur > 0 ? `blur(${blur}px)` : '',
    `drop-shadow(${(-size * 0.045).toFixed(1)}px ${(size * 0.06).toFixed(1)}px ${(size * 0.05).toFixed(1)}px rgba(20, 22, 26, 0.34))`,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      style={{
        width: size,
        height: size,
        position: 'relative',
        filter: filterStr,
        ...style,
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 200 200"
        style={{
          overflow: 'visible',
          display: 'block',
        }}
      >
        <defs>
          {/* Outer gear teeth brushed steel lighting */}
          <linearGradient id={`toothGrad-${idSuffix}`} x1="15%" y1="10%" x2="85%" y2="90%">
            <stop offset="0%" stopColor="#ECEEEF" />
            <stop offset="28%" stopColor="#B8BCBF" />
            <stop offset="55%" stopColor="#858A8E" />
            <stop offset="78%" stopColor="#C8CCCF" />
            <stop offset="100%" stopColor="#63686C" />
          </linearGradient>

          {/* Rim bevel gradient */}
          <linearGradient id={`rimGrad-${idSuffix}`} x1="20%" y1="15%" x2="80%" y2="85%">
            <stop offset="0%" stopColor="#F5F6F7" />
            <stop offset="35%" stopColor="#C4C7CA" />
            <stop offset="68%" stopColor="#7C8085" />
            <stop offset="100%" stopColor="#ADB1B5" />
          </linearGradient>

          {/* Recessed face metallic radial sheen */}
          <radialGradient id={`recessGrad-${idSuffix}`} cx="38%" cy="35%" r="68%">
            <stop offset="0%" stopColor="#DFDFE1" />
            <stop offset="45%" stopColor="#B5B8BC" />
            <stop offset="76%" stopColor="#8E9297" />
            <stop offset="93%" stopColor="#6C7075" />
            <stop offset="100%" stopColor="#4F5358" />
          </radialGradient>

          {/* Raised inner collar */}
          <linearGradient id={`hubGrad-${idSuffix}`} x1="15%" y1="15%" x2="85%" y2="85%">
            <stop offset="0%" stopColor="#F2F3F4" />
            <stop offset="35%" stopColor="#B4B8BC" />
            <stop offset="70%" stopColor="#6D7176" />
            <stop offset="100%" stopColor="#C5C8CB" />
          </linearGradient>

          {/* Inner bore shadow */}
          <linearGradient id={`boreGrad-${idSuffix}`} x1="20%" y1="15%" x2="80%" y2="85%">
            <stop offset="0%" stopColor="#4A4D52" />
            <stop offset="48%" stopColor="#8E9296" />
            <stop offset="100%" stopColor="#D6D8DA" />
          </linearGradient>

          {/* Cutout mask for the hollow center bore */}
          <mask id={`boreMask-${idSuffix}`}>
            <rect x="0" y="0" width="200" height="200" fill="white" />
            <circle cx="100" cy="100" r="24" fill="black" />
          </mask>
        </defs>

        {/* Rotating gear teeth & body */}
        <g mask={`url(#boreMask-${idSuffix})`}>
          {/* Slight 3D thickness extrusion behind teeth */}
          <g transform={`translate(-3.5, 4.5) rotate(${rotation} 100 100)`}>
            <path d={gearPath} fill="#565A5F" opacity={0.72} />
          </g>

          {/* Main toothed outer body */}
          <g transform={`rotate(${rotation} 100 100)`}>
            <path
              d={gearPath}
              fill={`url(#toothGrad-${idSuffix})`}
              stroke="#6A6E73"
              strokeWidth="0.9"
            />
            {/* Subtle radial brushed lines on face that spin with gear */}
            {Array.from({ length: 12 }).map((_, idx) => {
              const angle = idx * 30;
              return (
                <line
                  key={idx}
                  x1="100"
                  y1="26"
                  x2="100"
                  y2="174"
                  stroke={idx % 2 === 0 ? 'rgba(255,255,255,0.16)' : 'rgba(40,44,48,0.12)'}
                  strokeWidth="3.5"
                  transform={`rotate(${angle} 100 100)`}
                />
              );
            })}
          </g>

          {/* Stationary lighting rings (light source stays top-left as gear rotates) */}
          <circle
            cx="100"
            cy="100"
            r="81"
            fill={`url(#rimGrad-${idSuffix})`}
            stroke="rgba(255,255,255,0.55)"
            strokeWidth="1.2"
          />

          {/* Recessed machined cavity */}
          <circle
            cx="100"
            cy="100"
            r="69"
            fill={`url(#recessGrad-${idSuffix})`}
            stroke="#595D62"
            strokeWidth="2.4"
          />

          {/* Machined concentric lathe grooves */}
          <circle
            cx="100"
            cy="100"
            r="62"
            fill="none"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="1"
          />
          <circle
            cx="100"
            cy="100"
            r="53"
            fill="none"
            stroke="rgba(50,54,58,0.18)"
            strokeWidth="1"
          />
          <circle
            cx="100"
            cy="100"
            r="44"
            fill="none"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="1"
          />

          {/* Raised inner hub collar */}
          <circle
            cx="100"
            cy="100"
            r="37"
            fill={`url(#hubGrad-${idSuffix})`}
            stroke="rgba(60,64,68,0.45)"
            strokeWidth="2"
          />
          <circle
            cx="100"
            cy="100"
            r="34"
            fill="none"
            stroke="rgba(255,255,255,0.55)"
            strokeWidth="1.4"
          />

          {/* Inner bore bevel rim */}
          <circle
            cx="100"
            cy="100"
            r="27.5"
            fill={`url(#boreGrad-${idSuffix})`}
            stroke="#46494E"
            strokeWidth="1.2"
          />
        </g>

        {/* Subtle inner bore shadow ring on the hollow edge */}
        <circle
          cx="100"
          cy="100"
          r="24.5"
          fill="none"
          stroke="rgba(35,38,42,0.55)"
          strokeWidth="1.8"
        />
      </svg>
    </div>
  );
};
