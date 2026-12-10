import React from 'react';
import { Easing, interpolate } from 'remotion';
import { MetallicGear } from './MetallicGear';
import { CollageHand } from './CollageHand';

interface Scene1IntroProps {
  frame: number;
  titleLeft: string;
  titleMid: string;
  titleRight: string;
  subtitleEn: string;
}

const SERIF_FONT =
  '"Songti SC", "STSong", "Noto Serif SC", "Source Han Serif SC", "SimSun", Georgia, serif';

const CHROMATIC_SHADOW =
  '-2.2px 0.4px 0 rgba(215, 110, 35, 0.28), 2.2px -0.4px 0 rgba(35, 145, 225, 0.28)';

export const Scene1Intro: React.FC<Scene1IntroProps> = ({
  frame,
  titleLeft,
  titleMid,
  titleRight,
  subtitleEn,
}) => {
  // Initial focus pull (frames 0 -> 16)
  const focusProgress = interpolate(frame, [0, 16], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const titleBlur = interpolate(focusProgress, [0, 1], [11, 0]);
  const titleSpread = interpolate(focusProgress, [0, 1], [1.14, 1]);
  const titleLift = interpolate(frame, [16, 48], [0, -108], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.quad),
  });

  // Red italic English typewriter (frames 0 -> 20)
  const typedCount = Math.min(
    subtitleEn.length,
    Math.max(1, Math.floor(interpolate(frame, [0, 19], [1, subtitleEn.length + 0.5], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })))
  );
  const visibleSubtitle = subtitleEn.slice(0, typedCount);
  const showCaret = frame >= 3 && frame <= 19;

  const redAngle = interpolate(frame, [0, 24, 46], [4.2, 2.8, -0.4], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  // Hands & gears rise gracefully from bottom into center-frame
  const leftHandLift = interpolate(frame, [0, 20, 48], [160, 0, -145], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const rightHandLift = interpolate(frame, [0, 20, 48], [220, 0, -185], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  const leftGearRotation = frame * 1.15;
  const rightGearRotation = -frame * 0.95;

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        width: 1920,
        height: 1080,
      }}
    >
      {/* Main Staggered Chinese Serif Title: 长 链路 测试 */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 235 + titleLift,
          width: 1920,
          height: 420,
          filter: titleBlur > 0.1 ? `blur(${titleBlur.toFixed(2)}px)` : undefined,
          transform: `scaleX(${titleSpread})`,
          transformOrigin: '50% 50%',
        }}
      >
        {/* 长 */}
        <div
          style={{
            position: 'absolute',
            left: 380,
            top: -26,
            fontFamily: SERIF_FONT,
            fontSize: 315,
            fontWeight: 700,
            lineHeight: 1,
            color: '#181818',
            textShadow: CHROMATIC_SHADOW,
            transform: 'scaleY(1.16) scaleX(0.92)',
            transformOrigin: 'left top',
          }}
        >
          {titleLeft}
        </div>

        {/* 链路 */}
        <div
          style={{
            position: 'absolute',
            left: 658,
            top: 122,
            fontFamily: SERIF_FONT,
            fontSize: 232,
            fontWeight: 700,
            lineHeight: 1,
            letterSpacing: '0.02em',
            color: '#181818',
            textShadow: CHROMATIC_SHADOW,
            transform: 'scaleY(1.06)',
            transformOrigin: 'left top',
          }}
        >
          {titleMid}
        </div>

        {/* 测试 */}
        <div
          style={{
            position: 'absolute',
            left: 1182,
            top: 86,
            fontFamily: SERIF_FONT,
            fontSize: 162,
            fontWeight: 700,
            lineHeight: 1,
            letterSpacing: '0.03em',
            color: '#181818',
            textShadow: CHROMATIC_SHADOW,
            transform: 'scaleY(1.05)',
            transformOrigin: 'left top',
          }}
        >
          {titleRight}
        </div>

        {/* Red Italic English Typewriter: Long link testing */}
        <div
          style={{
            position: 'absolute',
            left: 304,
            top: 288,
            fontFamily: '"Helvetica Neue", "Inter", Arial, sans-serif',
            fontStyle: 'italic',
            fontWeight: 500,
            fontSize: 82,
            letterSpacing: '-0.015em',
            color: '#C61C22',
            whiteSpace: 'nowrap',
            transform: `rotate(${redAngle}deg)`,
            transformOrigin: 'left center',
            textShadow: '0 1px 2px rgba(140, 10, 15, 0.16)',
          }}
        >
          {visibleSubtitle}
          {showCaret && (
            <span
              style={{
                display: 'inline-block',
                width: 4,
                height: 74,
                backgroundColor: '#C61C22',
                marginLeft: 4,
                verticalAlign: 'middle',
                transform: 'translateY(-4px)',
              }}
            />
          )}
        </div>
      </div>

      {/* Left Gear + Outstretched Suit Hand */}
      <div
        style={{
          position: 'absolute',
          left: -18,
          top: 640 + leftHandLift,
          width: 680,
          height: 420,
        }}
      >
        <MetallicGear
          size={236}
          teeth={36}
          rotation={leftGearRotation}
          idSuffix="s1-left"
          style={{
            position: 'absolute',
            left: 332,
            top: -12,
          }}
        />
        <CollageHand
          side="left"
          width={640}
          blur={1.2}
          idSuffix="s1-left-hand"
          style={{
            position: 'absolute',
            left: 0,
            top: 175,
          }}
        />
      </div>

      {/* Right Larger Gear + Outstretched Suit Hand */}
      <div
        style={{
          position: 'absolute',
          right: -24,
          top: 535 + rightHandLift,
          width: 890,
          height: 500,
        }}
      >
        <MetallicGear
          size={316}
          teeth={40}
          rotation={rightGearRotation}
          idSuffix="s1-right"
          style={{
            position: 'absolute',
            left: 118,
            top: -20,
          }}
        />
        <CollageHand
          side="right"
          width={830}
          blur={1.1}
          idSuffix="s1-right-hand"
          style={{
            position: 'absolute',
            right: 0,
            top: 235,
          }}
        />
      </div>
    </div>
  );
};
