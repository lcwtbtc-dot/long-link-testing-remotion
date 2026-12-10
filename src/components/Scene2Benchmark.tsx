import React from 'react';
import { Easing, interpolate } from 'remotion';
import { MetallicGear } from './MetallicGear';
import { CollageHand } from './CollageHand';

export interface BenchmarkRow {
  model: string;
  score: string;
  highlighted?: boolean;
  narrowStyle?: boolean;
}

interface Scene2BenchmarkProps {
  frame: number;
  headingEn: string;
  headingZh: string;
  rows: BenchmarkRow[];
  highlightColor: string;
}

const ITALIC_SERIF =
  '"Times New Roman", "Songti SC", "STSong", "Noto Serif SC", Georgia, serif';

const BOLD_WIDE_SANS =
  '"Arial Black", "Helvetica Neue", "PingFang SC", Inter, sans-serif';

const NARROW_SANS =
  '"Helvetica Neue", "DIN Alternate", "PingFang SC", Arial, sans-serif';

const CHROMATIC_TEXT =
  '-1.4px 0.2px 0 rgba(210, 105, 35, 0.24), 1.4px -0.2px 0 rgba(35, 145, 225, 0.24)';

const getTypedText = (
  text: string,
  frame: number,
  startFrame: number,
  endFrame: number
): string => {
  if (frame < startFrame) return '';
  if (frame >= endFrame) return text;
  const count = Math.floor(
    interpolate(frame, [startFrame, endFrame], [0, text.length + 0.99], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );
  return text.slice(0, Math.min(text.length, count));
};

export const Scene2Benchmark: React.FC<Scene2BenchmarkProps> = ({
  frame,
  headingEn,
  headingZh,
  rows,
  highlightColor,
}) => {
  // Subtle organic drift for peripheral depth-of-field gears & hands
  const drift = Math.sin((frame - 60) * 0.035) * 10;
  const driftSlow = Math.cos((frame - 60) * 0.025) * 8;

  // Bottom-left gear & hand gently slide slightly outward as Row 3 appears
  const blShiftX = interpolate(frame, [58, 120], [28, -22], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const blShiftY = interpolate(frame, [58, 120], [-25, 26], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // Yellow highlight wipe behind rows 1 and 2 right column (frames 103 -> 120)
  const wipeProgress = interpolate(frame, [103, 120], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const highlightWidth = wipeProgress * 518;
  const leadingRadius = interpolate(wipeProgress, [0, 0.78, 1], [68, 42, 4], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Typing schedule matching the reference video frame-by-frame
  const rowTimings = [
    { modelStart: 54, modelEnd: 60, scoreStart: 64, scoreEnd: 72 },
    { modelStart: 71, modelEnd: 77, scoreStart: 79, scoreEnd: 87 },
    { modelStart: 88, modelEnd: 102, scoreStart: 101, scoreEnd: 109 },
  ];

  // Table geometry (centered inside 1920x1080)
  const tableLeft = 398;
  const dividerX = 1085;
  const tableTop = 432;
  const rowHeight = 136;

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        top: 1080,
        width: 1920,
        height: 1080,
      }}
    >
      {/* --- Peripheral Out-of-Focus Gears & Hands (Depth-of-Field Framing) --- */}

      {/* Top-Left small blurred floating gear */}
      <MetallicGear
        size={172}
        teeth={34}
        rotation={frame * 0.85}
        blur={7.5}
        idSuffix="s2-tl"
        style={{
          position: 'absolute',
          left: 96,
          top: 248 + driftSlow,
          opacity: 0.92,
        }}
      />

      {/* Mid-Right large heavily blurred gear partially off-canvas */}
      <MetallicGear
        size={370}
        teeth={40}
        rotation={-frame * 0.65}
        blur={8.5}
        idSuffix="s2-mr"
        style={{
          position: 'absolute',
          left: 1710,
          top: 375 - drift,
          opacity: 0.94,
        }}
      />

      {/* Bottom-Left medium gear + hand */}
      <div
        style={{
          position: 'absolute',
          left: -55 + blShiftX,
          top: 715 + blShiftY,
          width: 600,
          height: 360,
          zIndex: 4,
        }}
      >
        <MetallicGear
          size={246}
          teeth={36}
          rotation={frame * 0.9}
          blur={1.8}
          idSuffix="s2-bl"
          style={{
            position: 'absolute',
            left: 256,
            top: 8,
          }}
        />
        <CollageHand
          side="left"
          width={580}
          blur={3.2}
          idSuffix="s2-bl-hand"
          style={{
            position: 'absolute',
            left: 0,
            top: 192,
          }}
        />
      </div>

      {/* Bottom-Right small gear + hand + suit cuff */}
      <div
        style={{
          position: 'absolute',
          right: -40,
          top: 745 + drift * 0.45,
          width: 490,
          height: 310,
          zIndex: 4,
        }}
      >
        <MetallicGear
          size={146}
          teeth={32}
          rotation={-frame * 1.1}
          blur={4.5}
          idSuffix="s2-br"
          style={{
            position: 'absolute',
            left: 120,
            top: 18,
          }}
        />
        <CollageHand
          side="right"
          width={470}
          blur={4}
          idSuffix="s2-br-hand"
          style={{
            position: 'absolute',
            right: 0,
            top: 132,
          }}
        />
      </div>

      {/* --- Section Title: SWE Marathon长链路测试 --- */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 292,
          width: 1920,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'baseline',
          zIndex: 10,
        }}
      >
        <div
          style={{
            fontFamily: ITALIC_SERIF,
            fontStyle: 'italic',
            fontSize: 82,
            fontWeight: 500,
            color: '#171717',
            letterSpacing: '0.01em',
            textShadow: CHROMATIC_TEXT,
            display: 'flex',
            alignItems: 'baseline',
          }}
        >
          <span>{headingEn}</span>
          <span
            style={{
              display: 'inline-block',
              transform: 'skewX(-11deg)',
              marginLeft: 4,
              fontWeight: 600,
            }}
          >
            {headingZh}
          </span>
        </div>
      </div>

      {/* --- Hairline Table Dividers --- */}
      {/* Vertical center-right hairline */}
      <div
        style={{
          position: 'absolute',
          left: dividerX,
          top: tableTop + 4,
          width: 2,
          height: rowHeight * 3 + 12,
          background:
            'linear-gradient(to bottom, rgba(80,82,86,0) 0%, rgba(80,82,86,0.42) 14%, rgba(80,82,86,0.42) 84%, rgba(80,82,86,0) 100%)',
          zIndex: 8,
        }}
      />

      {/* Horizontal divider between Row 1 and Row 2 */}
      <div
        style={{
          position: 'absolute',
          left: tableLeft - 40,
          top: tableTop + rowHeight,
          width: 1220,
          height: 2,
          background:
            'linear-gradient(to right, rgba(80,82,86,0) 0%, rgba(80,82,86,0.4) 12%, rgba(80,82,86,0.4) 86%, rgba(80,82,86,0) 100%)',
          zIndex: 8,
        }}
      />

      {/* Horizontal divider between Row 2 and Row 3 */}
      <div
        style={{
          position: 'absolute',
          left: tableLeft - 40,
          top: tableTop + rowHeight * 2,
          width: 1220,
          height: 2,
          background:
            'linear-gradient(to right, rgba(80,82,86,0) 0%, rgba(80,82,86,0.4) 12%, rgba(80,82,86,0.4) 86%, rgba(80,82,86,0) 100%)',
          zIndex: 8,
        }}
      />

      {/* --- Golden-Yellow Highlighter Wipe (behind 42.0 & 35.0) --- */}
      {wipeProgress > 0.005 && (
        <div
          style={{
            position: 'absolute',
            left: dividerX + 2,
            top: tableTop + 6,
            width: highlightWidth,
            height: rowHeight * 2 - 6,
            backgroundColor: highlightColor,
            borderBottomRightRadius: leadingRadius,
            borderTopRightRadius: 2,
            mixBlendMode: 'multiply',
            zIndex: 9,
          }}
        />
      )}

      {/* --- Table Rows --- */}
      {rows.map((row, idx) => {
        const timing = rowTimings[idx] ?? {
          modelStart: 90,
          modelEnd: 102,
          scoreStart: 102,
          scoreEnd: 110,
        };
        const visibleModel = getTypedText(
          row.model,
          frame,
          timing.modelStart,
          timing.modelEnd
        );
        const visibleScore = getTypedText(
          row.score,
          frame,
          timing.scoreStart,
          timing.scoreEnd
        );

        const rowY = tableTop + idx * rowHeight;

        return (
          <React.Fragment key={row.model}>
            {/* Left Column: Model Name */}
            <div
              style={{
                position: 'absolute',
                left: tableLeft + 12,
                top: rowY,
                width: dividerX - tableLeft - 40,
                height: rowHeight,
                display: 'flex',
                alignItems: 'center',
                zIndex: 11,
              }}
            >
              <div
                style={{
                  fontFamily: row.narrowStyle ? NARROW_SANS : BOLD_WIDE_SANS,
                  fontSize: row.narrowStyle ? 86 : 74,
                  fontWeight: row.narrowStyle ? 400 : 900,
                  letterSpacing: row.narrowStyle ? '-0.02em' : '0.01em',
                  color: '#151515',
                  textShadow: CHROMATIC_TEXT,
                  transform: row.narrowStyle ? 'scaleX(0.84)' : 'scaleX(1.18)',
                  transformOrigin: 'left center',
                  whiteSpace: 'nowrap',
                }}
              >
                {visibleModel}
              </div>
            </div>

            {/* Right Column: Score */}
            <div
              style={{
                position: 'absolute',
                left: dividerX + 12,
                top: rowY,
                width: 496,
                height: rowHeight,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 11,
              }}
            >
              <div
                style={{
                  fontFamily: BOLD_WIDE_SANS,
                  fontSize: 74,
                  fontWeight: 900,
                  letterSpacing: '0.02em',
                  color: '#141414',
                  textShadow: CHROMATIC_TEXT,
                  transform: 'scaleX(1.26)',
                  transformOrigin: 'center center',
                  whiteSpace: 'nowrap',
                }}
              >
                {visibleScore}
              </div>
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );
};
