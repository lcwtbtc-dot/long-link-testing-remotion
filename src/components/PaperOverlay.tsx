import React from 'react';
import { AbsoluteFill } from 'remotion';

/**
 * Editorial screen-photo / paper grain & lens vignette overlay.
 * Recreates the fine diagonal mesh texture and soft corner vignetting
 * characteristic of the reference motion piece.
 */
export const PaperOverlay: React.FC = () => {
  return (
    <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 50 }}>
      {/* Subtle diagonal woven / screen-photo micro-mesh */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.24,
          backgroundImage: `
            repeating-linear-gradient(
              -38deg,
              rgba(0, 0, 0, 0.045) 0px,
              rgba(0, 0, 0, 0.045) 1px,
              transparent 1px,
              transparent 4.5px
            ),
            repeating-linear-gradient(
              52deg,
              rgba(255, 255, 255, 0.05) 0px,
              rgba(255, 255, 255, 0.05) 1px,
              transparent 1px,
              transparent 4.5px
            )
          `,
          mixBlendMode: 'multiply',
        }}
      />

      {/* Fine film grain via inline SVG turbulence */}
      <svg
        width="100%"
        height="100%"
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.08,
          mixBlendMode: 'overlay',
        }}
      >
        <filter id="editorialPaperGrain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.78"
            numOctaves="2"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#editorialPaperGrain)" />
      </svg>

      {/* Soft optical radial vignette */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse 76% 74% at 50% 48%, rgba(255,255,255,0) 42%, rgba(92,94,96,0.22) 82%, rgba(52,54,56,0.42) 100%)',
        }}
      />
    </AbsoluteFill>
  );
};
