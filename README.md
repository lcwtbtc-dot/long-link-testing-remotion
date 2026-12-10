# Long Link Testing — Remotion Motion Graphic

A procedural Remotion recreation of the editorial collage motion graphic **"长链路测试 / SWE Marathon 长链路测试"**.

## Features

- **1920×1080 · 30 fps · 8.0s (240 frames)** deterministic frame-based animation.
- **Scene 1 — Editorial Collage Intro**:
  - Staggered classical serif typography (`长` / `链路` / `测试`) with focus-pull blur reveal and optical chromatic fringing.
  - Red italic typewriter subtitle (`Long link testing`) with active caret.
  - Procedural 3D-shaded brushed-steel spur gears (`MetallicGear`) rotating smoothly above monochrome photographic-collage hands in dark suit sleeves (`CollageHand`).
- **Continuous Vertical Camera Transition**:
  - Seamless 2160px vertical world canvas bridged by a central dotted hairline connector, with cubic ease-in-out pan and transient motion blur.
- **Scene 2 — Benchmark Comparison Table**:
  - Out-of-focus peripheral gears and hands creating shallow depth-of-field framing.
  - Italic serif header (`SWE Marathon长链路测试`) over a faded hairline grid.
  - Staggered typewriter rows (`Kimi K 3` · `42.0`, `Fable 5` · `35.0`, `GPT-5.6Sol` · `39.0`) with distinct wide-black and narrow-regular typography.
  - Multiply-blended golden-yellow highlighter wipe sweeping across the top two scores.
- **Editorial Paper & Screen-Photo Overlay**:
  - Subtle diagonal micro-mesh, fine film grain, and soft radial vignette.
- **Customizable via Remotion Studio**:
  - All copy, benchmark rows, highlight color, and subtitle visibility (`showSubtitles`) are exposed via Zod props.

## Getting Started

```bash
npm install
```

### Preview in Remotion Studio

```bash
npm run dev
```

### Typecheck

```bash
npm run typecheck
```

### Render MP4

```bash
npm run render
```

The rendered video is saved to `out/long-link-testing.mp4`.
