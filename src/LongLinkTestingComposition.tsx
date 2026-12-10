import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';
import { z } from 'zod';
import { Scene1Intro } from './components/Scene1Intro';
import { Scene2Benchmark } from './components/Scene2Benchmark';
import { PaperOverlay } from './components/PaperOverlay';

export const longLinkTestingSchema = z.object({
  titleLeft: z.string(),
  titleMid: z.string(),
  titleRight: z.string(),
  subtitleEn: z.string(),
  headingEn: z.string(),
  headingZh: z.string(),
  highlightColor: z.string(),
  showSubtitles: z.boolean(),
  rows: z.array(
    z.object({
      model: z.string(),
      score: z.string(),
      highlighted: z.boolean().optional(),
      narrowStyle: z.boolean().optional(),
    })
  ),
});

export type LongLinkTestingProps = z.infer<typeof longLinkTestingSchema>;

export const DEFAULT_PROPS: LongLinkTestingProps = {
  titleLeft: '长',
  titleMid: '链路',
  titleRight: '测试',
  subtitleEn: 'Long link testing',
  headingEn: 'SWE Marathon',
  headingZh: '长链路测试',
  highlightColor: '#E5AE0A',
  showSubtitles: true,
  rows: [
    { model: 'Kimi K 3', score: '42.0', highlighted: true, narrowStyle: false },
    { model: 'Fable 5', score: '35.0', highlighted: true, narrowStyle: false },
    { model: 'GPT-5.6Sol', score: '39.0', highlighted: false, narrowStyle: true },
  ],
};

interface SubtitleCue {
  start: number;
  end: number;
  text: string;
}

const SUBTITLE_CUES: SubtitleCue[] = [
  { start: 0, end: 50, text: '在这项长链路的测试里边' },
  { start: 51, end: 82, text: 'K3拿了42分' },
  { start: 83, end: 158, text: '比Fable 5的35分高出了7分' },
  { start: 159, end: 178, text: '也就是说' },
  { start: 179, end: 240, text: 'K3赢的不只是页面做的好不好看' },
];

export const LongLinkTestingComposition: React.FC<LongLinkTestingProps> = ({
  titleLeft,
  titleMid,
  titleRight,
  subtitleEn,
  headingEn,
  headingZh,
  highlightColor,
  showSubtitles,
  rows,
}) => {
  const frame = useCurrentFrame();

  // --- Camera Motion ---
  // 1. Opening zoom-out settle (f0 -> f18)
  const introScale = interpolate(frame, [0, 18], [1.24, 1.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const introRotate = interpolate(frame, [0, 18], [2.2, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const introOffsetY = interpolate(frame, [0, 18], [-65, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // 2. Vertical continuous world pan from Scene 1 (y=0) to Scene 2 (y=-1080)
  const panProgress = interpolate(frame, [47, 62], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const worldY = -1080 * panProgress;

  // 3. Subtle slow breathing push-in on Scene 2 (f62 -> f240)
  const scene2Scale = interpolate(frame, [62, 240], [1.0, 1.042], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.quad),
  });

  // 4. Slight dynamic dip during the vertical pan
  const panScaleDip =
    frame >= 47 && frame <= 62
      ? -0.025 * Math.sin(panProgress * Math.PI)
      : 0;

  const panBlur =
    frame >= 48 && frame <= 61
      ? Math.sin(panProgress * Math.PI) * 2.2
      : 0;

  const totalScale = (frame < 18 ? introScale : scene2Scale) + panScaleDip;
  const subtleSwayX = frame >= 62 ? Math.sin((frame - 62) * 0.022) * 4 : 0;

  // Vertical dotted connector line top follows Scene 1 title slightly
  const dotLineTop = interpolate(frame, [16, 48], [662, 520], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.quad),
  });

  const activeSubtitle = SUBTITLE_CUES.find(
    (cue) => frame >= cue.start && frame <= cue.end
  );

  return (
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(circle at 50% 48%, #E4E4E2 0%, #D7D7D4 58%, #C1C1BE 100%)',
        overflow: 'hidden',
      }}
    >
      {/* Camera Rig wrapping continuous 1920x2160 vertical world */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: 1920,
          height: 2160,
          transformOrigin: '960px 540px',
          transform: `translate3d(${subtleSwayX.toFixed(2)}px, ${(worldY + introOffsetY).toFixed(2)}px, 0) scale(${totalScale.toFixed(4)}) rotate(${introRotate.toFixed(3)}deg)`,
          filter: panBlur > 0.05 ? `blur(${panBlur.toFixed(2)}px)` : undefined,
        }}
      >
        {/* Continuous vertical dotted connector line bridging Scene 1 -> Scene 2 */}
        <div
          style={{
            position: 'absolute',
            left: 938,
            top: dotLineTop,
            width: 4,
            height: 1372 - dotLineTop,
            backgroundImage:
              'radial-gradient(circle, rgba(48, 50, 54, 0.72) 1.7px, transparent 1.9px)',
            backgroundSize: '4px 10px',
            backgroundRepeat: 'repeat-y',
            maskImage:
              'linear-gradient(to bottom, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.65) 45%, rgba(0,0,0,0.95) 100%)',
            WebkitMaskImage:
              'linear-gradient(to bottom, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.65) 45%, rgba(0,0,0,0.95) 100%)',
            zIndex: 2,
          }}
        />

        {/* Scene 1: Intro Collage (y = 0 .. 1080) */}
        <Scene1Intro
          frame={frame}
          titleLeft={titleLeft}
          titleMid={titleMid}
          titleRight={titleRight}
          subtitleEn={subtitleEn}
        />

        {/* Scene 2: SWE Marathon Benchmark Table (y = 1080 .. 2160) */}
        <Scene2Benchmark
          frame={frame}
          headingEn={headingEn}
          headingZh={headingZh}
          rows={rows}
          highlightColor={highlightColor}
        />
      </div>

      {/* Screen-photo / Paper grain & Vignette Overlay */}
      <PaperOverlay />

      {/* Optional Bottom Subtitles matching the reference clip */}
      {showSubtitles && activeSubtitle && (
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 58,
            display: 'flex',
            justifyContent: 'center',
            zIndex: 60,
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              fontFamily:
                '"PingFang SC", "Hiragino Sans GB", "Noto Sans SC", "Microsoft YaHei", sans-serif',
              fontSize: 44,
              fontWeight: 300,
              letterSpacing: '0.03em',
              color: '#FFFFFF',
              textShadow:
                '0 1px 3px rgba(0, 0, 0, 0.78), 0 0 8px rgba(0, 0, 0, 0.45)',
              WebkitTextStroke: '0.6px rgba(0, 0, 0, 0.32)',
            }}
          >
            {activeSubtitle.text}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
