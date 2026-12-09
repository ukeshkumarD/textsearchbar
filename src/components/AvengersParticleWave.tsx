import React, {useEffect, useRef} from 'react';
import {AudioBands} from '../hooks/useVoiceRecognition';
import {AvengersEffect, RGB, VariationPalette} from '../data/variations';

export interface HoverState {
  /** Normalized horizontal coordinate [0..1] within the card */
  x: number;
  /** Hover presence [0..1] */
  active: number;
}

interface AvengersParticleWaveProps {
  variant: 'top-card' | 'listening-bar';
  avengersEffect: AvengersEffect;
  audioBandsRef: React.MutableRefObject<AudioBands>;
  hoverRef?: React.MutableRefObject<HoverState>;
  palette: VariationPalette;
  isLightSurface?: boolean;
  isVoiceActive?: boolean;
  boosted?: boolean;
  className?: string;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function clamp(v: number, min: number, max: number): number {
  return v < min ? min : v > max ? max : v;
}

function hash1D(n: number): number {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

interface ParticleSeed {
  u: number;
  v: number;
  speed: number;
  swayFreq: number;
  swayAmp: number;
  phase: number;
  size: number;
  kind: number;
  layer: number;
}

const PARTICLES: ParticleSeed[] = Array.from({length: 110}, (_, i) => {
  const r1 = hash1D(i * 1.13 + 1);
  const r2 = hash1D(i * 2.37 + 7);
  const r3 = hash1D(i * 3.71 + 19);
  const r4 = hash1D(i * 5.19 + 31);
  const r5 = hash1D(i * 7.43 + 47);
  const r6 = hash1D(i * 11.17 + 61);
  const r7 = hash1D(i * 13.07 + 79);

  return {
    u: clamp(0.08 + r1 * 0.84, 0.06, 0.94),
    v: r2,
    speed: 0.5 + r3 * 0.75,
    swayFreq: 0.4 + r4 * 0.75,
    swayAmp: 3 + r5 * 8,
    phase: r6 * Math.PI * 2,
    size: 0.95 + Math.pow(r7, 1.5) * 1.9,
    kind: r5,
    layer: 0.45 + r3 * 0.55,
  };
});

function drawEllipticalGlow(
  ctx: CanvasRenderingContext2D,
  cx: number,
  height: number,
  radiusX: number,
  scaleY: number,
  rgb: RGB,
  alpha0: number,
  alphaMid: number,
) {
  ctx.save();
  ctx.translate(cx, height);
  ctx.scale(1, scaleY);
  const grad = ctx.createRadialGradient(0, 0, 4, 0, 0, radiusX);
  grad.addColorStop(0, `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alpha0.toFixed(3)})`);
  grad.addColorStop(0.5, `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alphaMid.toFixed(3)})`);
  grad.addColorStop(1, `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, 0)`);
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(0, 0, radiusX, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawFivePointStar(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  outerR: number,
  innerR: number,
  rotation: number,
  fillStr: string,
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rotation);
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
    else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  ctx.closePath();
  ctx.fillStyle = fillStr;
  ctx.fill();
  ctx.restore();
}

export const AvengersParticleWave: React.FC<AvengersParticleWaveProps> = ({
  variant,
  avengersEffect,
  audioBandsRef,
  hoverRef,
  palette,
  isLightSurface = false,
  isVoiceActive = false,
  boosted = false,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const boostedRef = useRef(boosted);
  const voiceActiveRef = useRef(isVoiceActive);
  boostedRef.current = boosted;
  voiceActiveRef.current = isVoiceActive;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const smooth = {
      depth: 0.26,
      low: 0.2,
      mid: 0.24,
      high: 0.16,
      hoverX: 0.5,
      hoverActive: 0,
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    let rafId = 0;
    const startTime = performance.now();
    let lastNow = startTime;
    let flowPhase = 0;

    // 1. IRON MAN — Mark Arc Reactor with segmented coils, Stark HUD telemetry & fusion core
    const drawArcReactor = (t: number, phase: number, isTop: boolean) => {
      const depth = smooth.depth;
      const cx = width * lerp(0.5, smooth.hoverX, smooth.hoverActive * 0.12);
      const radius = isTop ? 58 : 48;
      const cy = height - (isTop ? 26 : 16);

      drawEllipticalGlow(
        ctx,
        cx,
        height,
        width * (0.38 + depth * 0.1),
        0.4,
        palette.baseGlowRgb,
        0.24 + depth * 0.22,
        0.09 + smooth.mid * 0.08,
      );

      ctx.save();
      ctx.translate(cx, cy);

      // Outer Stark gold-cyan HUD calibration arc
      const hudR = radius * (1.28 + depth * 0.08);
      const hudRot = prefersReducedMotion ? 0 : phase * 0.16;
      ctx.save();
      ctx.rotate(hudRot);
      ctx.strokeStyle = `rgba(245, 178, 62, ${(0.24 + depth * 0.22).toFixed(3)})`;
      ctx.lineWidth = 1.0;
      for (let seg = 0; seg < 6; seg++) {
        const a0 = (seg / 6) * Math.PI * 2;
        ctx.beginPath();
        ctx.arc(0, 0, hudR, a0 + 0.12, a0 + 0.72);
        ctx.stroke();
      }
      ctx.restore();

      // Main glowing palladium-cyan reactor outer housing ring
      ctx.strokeStyle = `rgba(125, 211, 252, ${(0.45 + depth * 0.36).toFixed(3)})`;
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, Math.PI * 2);
      ctx.stroke();

      // 10 rotating electromagnetic copper-cyan reactor coils
      const coilCount = 10;
      const coilRot = prefersReducedMotion ? 0.2 : -phase * 0.22;
      ctx.save();
      ctx.rotate(coilRot);
      for (let i = 0; i < coilCount; i++) {
        const a = (i / coilCount) * Math.PI * 2;
        const innerR = radius * 0.56;
        const outerR = radius * 0.94;
        ctx.save();
        ctx.rotate(a);
        ctx.fillStyle = `rgba(245, 178, 62, ${(0.22 + depth * 0.24).toFixed(3)})`;
        ctx.strokeStyle = `rgba(186, 230, 253, ${(0.45 + depth * 0.32).toFixed(3)})`;
        ctx.lineWidth = 1.0;
        ctx.beginPath();
        ctx.rect(-3.2, -outerR, 6.4, outerR - innerR);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
      ctx.restore();

      // Inner fusion ring & bright white-cyan core pulsing serenely with voice depth
      const coreR = radius * (0.36 + depth * 0.1);
      const coreGrad = ctx.createRadialGradient(0, 0, 2, 0, 0, coreR * 1.9);
      coreGrad.addColorStop(0, `rgba(255, 255, 255, ${(0.78 + depth * 0.2).toFixed(3)})`);
      coreGrad.addColorStop(0.4, `rgba(125, 211, 252, ${(0.46 + depth * 0.3).toFixed(3)})`);
      coreGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(0, 0, coreR * 1.9, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = `rgba(240, 249, 255, ${(0.65 + depth * 0.3).toFixed(3)})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(0, 0, radius * 0.44, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Flanking horizontal Stark telemetry wave lines
      for (let line = 0; line < 2; line++) {
        ctx.beginPath();
        for (let px = width * 0.08; px <= width * 0.92; px += 8) {
          const u = px / width;
          const arch = Math.exp(-Math.pow((u - 0.5) / 0.34, 2));
          const py =
            height -
            (14 + line * 9) -
            arch * (10 + depth * 22) +
            Math.sin(u * 10 - phase * 0.5 + line * 1.6) * (2.5 + depth * 3.5);
          if (px === width * 0.08) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.strokeStyle =
          line === 0
            ? `rgba(125, 211, 252, ${(0.18 + depth * 0.22).toFixed(3)})`
            : `rgba(245, 178, 62, ${(0.14 + depth * 0.16).toFixed(3)})`;
        ctx.lineWidth = 1.1;
        ctx.stroke();
      }
    };

    // 2. CAPTAIN AMERICA — Vibranium Shield concentric rings, star & kinetic shockwave ripples
    const drawShield = (t: number, phase: number, isTop: boolean) => {
      const depth = smooth.depth;
      const cx = width * lerp(0.5, smooth.hoverX, smooth.hoverActive * 0.12);
      const outerR = isTop ? 64 : 52;
      const cy = height - (isTop ? 14 : 6);

      drawEllipticalGlow(
        ctx,
        cx,
        height,
        width * (0.38 + depth * 0.09),
        0.38,
        palette.baseGlowRgb,
        0.2 + depth * 0.18,
        0.08 + smooth.low * 0.07,
      );

      // Expanding kinetic Vibranium shockwave arcs radiating calmly on voice depth
      for (let w = 0; w < 3; w++) {
        const cycle = (w / 3 + (prefersReducedMotion ? 0.2 : phase * 0.12)) % 1;
        const rWave = outerR + cycle * (32 + depth * 42);
        const alpha = Math.sin(cycle * Math.PI) * (0.2 + depth * 0.24);
        ctx.strokeStyle = `rgba(191, 219, 254, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1.3 - cycle * 0.5;
        ctx.beginPath();
        ctx.arc(cx, cy, rWave, Math.PI * 1.02, Math.PI * 1.98);
        ctx.stroke();
      }

      // Concentric Vibranium Shield rings (Crimson -> Silver -> Crimson -> Cobalt Hub)
      const ringAlpha = 0.42 + depth * 0.34;
      const rings: Array<{r: number; w: number; color: string}> = [
        {r: outerR, w: 6.5, color: `rgba(220, 38, 38, ${ringAlpha.toFixed(3)})`},
        {r: outerR - 8, w: 5.5, color: `rgba(226, 232, 240, ${(ringAlpha * 0.92).toFixed(3)})`},
        {r: outerR - 15.5, w: 5.5, color: `rgba(185, 28, 28, ${ringAlpha.toFixed(3)})`},
      ];

      for (const ring of rings) {
        ctx.strokeStyle = ring.color;
        ctx.lineWidth = ring.w;
        ctx.beginPath();
        ctx.arc(cx, cy, ring.r, Math.PI, Math.PI * 2);
        ctx.stroke();
      }

      // Cobalt center medallion
      const hubR = outerR - 20;
      ctx.fillStyle = `rgba(30, 64, 175, ${(0.5 + depth * 0.32).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(cx, cy, hubR, Math.PI, Math.PI * 2);
      ctx.fill();

      // Central silver 5-point Captain America star rotating imperceptibly gently
      const starRot = prefersReducedMotion ? 0 : Math.sin(t * 0.45) * 0.08;
      drawFivePointStar(
        ctx,
        cx,
        cy - hubR * 0.36,
        hubR * 0.44,
        hubR * 0.19,
        starRot,
        `rgba(241, 245, 249, ${(0.72 + depth * 0.25).toFixed(3)})`,
      );

      // Slow metallic shimmer sweep gliding smoothly across the shield surface
      const sheenAngle = Math.PI + ((prefersReducedMotion ? 0.5 : phase * 0.18) % 1) * Math.PI;
      const sx = cx + Math.cos(sheenAngle) * (outerR * 0.72);
      const sy = cy + Math.sin(sheenAngle) * (outerR * 0.72);
      const sheen = ctx.createRadialGradient(sx, sy, 2, sx, sy, 28);
      sheen.addColorStop(0, `rgba(255, 255, 255, ${(0.28 + depth * 0.22).toFixed(3)})`);
      sheen.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = sheen;
      ctx.beginPath();
      ctx.arc(sx, sy, 28, 0, Math.PI * 2);
      ctx.fill();
    };

    // 3. THOR — Forged 3D-beveled Uru Mjolnir hammer, glowing Norse rune & multi-pass branched lightning
    const drawMjolnir = (t: number, phase: number, isTop: boolean) => {
      const depth = smooth.depth;
      const high = smooth.high;
      const cx = width * lerp(0.5, smooth.hoverX, smooth.hoverActive * 0.14);

      // Deep storm-cloud electric base glow (no horizontal crop — fades to 0 well inside card)
      drawEllipticalGlow(
        ctx,
        cx,
        height,
        width * (0.44 + depth * 0.1),
        0.4,
        [37, 99, 235],
        0.24 + depth * 0.22,
        0.1 + smooth.low * 0.08,
      );
      drawEllipticalGlow(
        ctx,
        cx,
        height,
        width * (0.28 + depth * 0.08),
        0.34,
        [56, 189, 248],
        0.22 + depth * 0.26,
        0.09 + high * 0.1,
      );

      // Helper to render a jagged yet smoothly morphing multi-pass lightning bolt
      const drawLightningBolt = (
        x0: number,
        y0: number,
        x1: number,
        y1: number,
        segments: number,
        jaggedAmp: number,
        seed: number,
        intensity: number,
        withBranch: boolean,
      ) => {
        const pts: Array<{x: number; y: number}> = [{x: x0, y: y0}];
        const dx = x1 - x0;
        const dy = y1 - y0;
        const len = Math.hypot(dx, dy) || 1;
        const nx = -dy / len;
        const ny = dx / len;

        for (let i = 1; i < segments; i++) {
          const f = i / segments;
          const env = Math.sin(f * Math.PI);
          // Smoothly flowing jagged displacement (cinema slow-motion lightning, no harsh flicker)
          const zigzag = (i % 2 === 0 ? 1 : -1) * (0.55 + 0.45 * hash1D(seed * 13.7 + i * 3.1));
          const drift = prefersReducedMotion
            ? 0.4
            : Math.sin(phase * 1.15 + seed * 2.3 + i * 1.65) * 0.65 +
              Math.cos(phase * 0.72 + i * 2.7 + seed) * 0.35;
          const offset = (zigzag * 0.65 + drift * 0.55) * jaggedAmp * env;
          pts.push({
            x: x0 + dx * f + nx * offset,
            y: y0 + dy * f + ny * offset,
          });
        }
        pts.push({x: x1, y: y1});

        const strokePath = (pathPts: Array<{x: number; y: number}>) => {
          ctx.beginPath();
          for (let i = 0; i < pathPts.length; i++) {
            if (i === 0) ctx.moveTo(pathPts[i].x, pathPts[i].y);
            else ctx.lineTo(pathPts[i].x, pathPts[i].y);
          }
          ctx.stroke();
        };

        ctx.save();
        ctx.lineCap = 'round';
        ctx.lineJoin = 'miter';

        // Pass 1: Wide electric storm plasma aura
        ctx.strokeStyle = `rgba(56, 189, 248, ${(0.18 * intensity).toFixed(3)})`;
        ctx.lineWidth = 6.2;
        strokePath(pts);

        // Pass 2: Mid vivid sky-blue arc
        ctx.strokeStyle = `rgba(125, 211, 252, ${(0.56 * intensity).toFixed(3)})`;
        ctx.lineWidth = 2.1;
        strokePath(pts);

        // Pass 3: Razor-sharp incandescent white-cyan lightning core
        ctx.strokeStyle = `rgba(240, 249, 255, ${(0.92 * intensity).toFixed(3)})`;
        ctx.lineWidth = 0.95;
        strokePath(pts);

        // Secondary forked branch splitting off mid-bolt
        if (withBranch && pts.length > 4) {
          const branchIdx = Math.floor(pts.length * 0.45);
          const origin = pts[branchIdx];
          const branchDir = seed % 2 === 0 ? -1 : 1;
          const bx1 = origin.x + dx * 0.28;
          const by1 = origin.y + dy * 0.16 + branchDir * (12 + depth * 12);
          const bPts: Array<{x: number; y: number}> = [origin];
          for (let j = 1; j <= 3; j++) {
            const bf = j / 4;
            const bZig = (j % 2 === 0 ? 1 : -1) * (4 + depth * 4);
            const bDrift = prefersReducedMotion ? 0 : Math.sin(phase * 1.3 + seed + j * 2.1) * 3;
            bPts.push({
              x: lerp(origin.x, bx1, bf) + bDrift,
              y: lerp(origin.y, by1, bf) + bZig * Math.sin(bf * Math.PI),
            });
          }
          bPts.push({x: bx1, y: by1});

          ctx.strokeStyle = `rgba(56, 189, 248, ${(0.15 * intensity).toFixed(3)})`;
          ctx.lineWidth = 3.8;
          strokePath(bPts);

          ctx.strokeStyle = `rgba(186, 230, 253, ${(0.62 * intensity).toFixed(3)})`;
          ctx.lineWidth = 1.05;
          strokePath(bPts);
        }

        ctx.restore();
      };

      // Hammer position & gentle levitation hover
      const scale = isTop ? 1.06 : 0.88;
      const hammerY =
        height -
        (isTop ? 44 : 33) -
        depth * 6 +
        (prefersReducedMotion ? 0 : Math.sin(t * 0.85) * 2.4);
      const hammerTilt = prefersReducedMotion ? -0.18 : -0.18 + Math.sin(t * 0.55) * 0.045;

      // Subtle expanding electric shockwave ring beneath Mjolnir
      for (let r = 0; r < 2; r++) {
        const cycle = (r * 0.5 + (prefersReducedMotion ? 0.25 : phase * 0.14)) % 1;
        const rx = (34 + cycle * (width * 0.34)) * (0.9 + depth * 0.18);
        const ry = (10 + cycle * (isTop ? 30 : 22)) * (0.9 + depth * 0.18);
        const rAlpha = Math.sin(cycle * Math.PI) * (0.22 + depth * 0.26);
        ctx.strokeStyle = `rgba(125, 211, 252, ${rAlpha.toFixed(3)})`;
        ctx.lineWidth = 1.15;
        ctx.beginPath();
        ctx.ellipse(cx, height - 2, rx, ry, 0, Math.PI, Math.PI * 2);
        ctx.stroke();
      }

      // 4 Primary + Secondary Branched Lightning Bolts surging from Mjolnir's Uru head
      const boltReach = width * (0.34 + depth * 0.1);
      const boltIntensity = 0.52 + depth * 0.48;
      const headLeftX = cx - 22 * scale;
      const headRightX = cx + 22 * scale;
      const headCenterY = hammerY - 6 * scale;

      // Left upper & lower thunderbolts
      drawLightningBolt(
        headLeftX,
        headCenterY - 2,
        Math.max(18, cx - boltReach),
        height - (isTop ? 26 : 18) - depth * 12,
        8,
        10 + depth * 9,
        1,
        boltIntensity,
        true,
      );
      drawLightningBolt(
        headLeftX + 4,
        headCenterY + 5,
        Math.max(28, cx - boltReach * 0.78),
        height - 7,
        7,
        7 + depth * 7,
        2,
        boltIntensity * 0.78,
        false,
      );

      // Right upper & lower thunderbolts
      drawLightningBolt(
        headRightX,
        headCenterY - 3,
        Math.min(width - 18, cx + boltReach),
        height - (isTop ? 28 : 20) - depth * 12,
        8,
        10 + depth * 9,
        3,
        boltIntensity,
        true,
      );
      drawLightningBolt(
        headRightX - 4,
        headCenterY + 5,
        Math.min(width - 28, cx + boltReach * 0.78),
        height - 7,
        7,
        7 + depth * 7,
        4,
        boltIntensity * 0.78,
        false,
      );

      // Detailed Sculpted Forged Uru Mjolnir Hammer
      ctx.save();
      ctx.translate(cx, hammerY);
      ctx.rotate(hammerTilt);
      ctx.scale(scale, scale);

      // Charged electric halo immediately surrounding Mjolnir
      const auraR = 40 + depth * 14;
      const hGlow = ctx.createRadialGradient(0, -6, 3, 0, -6, auraR);
      hGlow.addColorStop(0, `rgba(224, 242, 254, ${(0.52 + depth * 0.34).toFixed(3)})`);
      hGlow.addColorStop(0.42, `rgba(56, 189, 248, ${(0.28 + depth * 0.24).toFixed(3)})`);
      hGlow.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = hGlow;
      ctx.beginPath();
      ctx.arc(0, -6, auraR, 0, Math.PI * 2);
      ctx.fill();

      // Leather wrist strap loop at pommel base
      ctx.strokeStyle = 'rgba(180, 128, 76, 0.85)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(0, 31.5, 4.2, 5.2, 0.15, 0, Math.PI * 2);
      ctx.stroke();

      // Leather-wrapped handle shaft
      const handleGrad = ctx.createLinearGradient(-3.2, 0, 3.2, 0);
      handleGrad.addColorStop(0, '#5c3b21');
      handleGrad.addColorStop(0.45, '#a87143');
      handleGrad.addColorStop(1, '#472c17');
      ctx.fillStyle = handleGrad;
      ctx.beginPath();
      ctx.roundRect(-2.9, 6, 5.8, 20, 1.4);
      ctx.fill();

      // Diagonal leather grip bindings
      ctx.strokeStyle = 'rgba(42, 24, 12, 0.72)';
      ctx.lineWidth = 1.05;
      for (let g = 9; g <= 23; g += 3.5) {
        ctx.beginPath();
        ctx.moveTo(-2.8, g);
        ctx.lineTo(2.8, g + 1.8);
        ctx.stroke();
      }

      // Forged Uru collar ring (top of handle) & pommel cap (bottom of handle)
      const metalCollar = ctx.createLinearGradient(-4.5, 0, 4.5, 0);
      metalCollar.addColorStop(0, '#64748b');
      metalCollar.addColorStop(0.5, '#e2e8f0');
      metalCollar.addColorStop(1, '#475569');
      ctx.fillStyle = metalCollar;
      ctx.fillRect(-4.2, 4.8, 8.4, 2.8);
      ctx.beginPath();
      ctx.roundRect(-4.2, 24.8, 8.4, 3.4, 1.2);
      ctx.fill();

      // Upper Uru top nub above hammer head
      ctx.fillStyle = metalCollar;
      ctx.beginPath();
      ctx.roundRect(-3.6, -21.5, 7.2, 3.2, 1.1);
      ctx.fill();

      // Main 3D Chamfered Uru Hammer Head
      const headGrad = ctx.createLinearGradient(0, -19, 0, 5.5);
      headGrad.addColorStop(0, '#cbd5e1');
      headGrad.addColorStop(0.28, '#94a3b8');
      headGrad.addColorStop(0.68, '#475569');
      headGrad.addColorStop(1, '#1e293b');

      ctx.fillStyle = headGrad;
      ctx.beginPath();
      ctx.moveTo(-18.5, -18.5);
      ctx.lineTo(18.5, -18.5);
      ctx.lineTo(23, -14);
      ctx.lineTo(23, 0.5);
      ctx.lineTo(18.5, 5);
      ctx.lineTo(-18.5, 5);
      ctx.lineTo(-23, 0.5);
      ctx.lineTo(-23, -14);
      ctx.closePath();
      ctx.fill();

      // Top bright metallic bevel facet
      ctx.fillStyle = 'rgba(241, 245, 249, 0.42)';
      ctx.beginPath();
      ctx.moveTo(-18.5, -18.5);
      ctx.lineTo(18.5, -18.5);
      ctx.lineTo(15.5, -14.2);
      ctx.lineTo(-15.5, -14.2);
      ctx.closePath();
      ctx.fill();

      // Left & right side chamfer facets for crisp 3D hammered steel depth
      ctx.fillStyle = 'rgba(15, 23, 42, 0.34)';
      ctx.beginPath();
      ctx.moveTo(18.5, -18.5);
      ctx.lineTo(23, -14);
      ctx.lineTo(23, 0.5);
      ctx.lineTo(18.5, 5);
      ctx.lineTo(15.5, 1.2);
      ctx.lineTo(15.5, -14.2);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = 'rgba(226, 232, 240, 0.16)';
      ctx.beginPath();
      ctx.moveTo(-18.5, -18.5);
      ctx.lineTo(-15.5, -14.2);
      ctx.lineTo(-15.5, 1.2);
      ctx.lineTo(-18.5, 5);
      ctx.lineTo(-23, 0.5);
      ctx.lineTo(-23, -14);
      ctx.closePath();
      ctx.fill();

      // Inner recessed front metallic panel frame
      ctx.strokeStyle = `rgba(186, 230, 253, ${(0.34 + depth * 0.36).toFixed(3)})`;
      ctx.lineWidth = 0.9;
      ctx.strokeRect(-15.5, -14.2, 31, 15.4);

      // Glowing Norse lightning rune / triquetra crest etched on Mjolnir's center face
      const runeAlpha = 0.62 + depth * 0.36;
      ctx.strokeStyle = `rgba(186, 230, 253, ${runeAlpha.toFixed(3)})`;
      ctx.shadowColor = 'rgba(56, 189, 248, 0.9)';
      ctx.shadowBlur = 7 + depth * 6;
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      // Stylized Norse Sowilo/Thurisaz storm rune bolt
      ctx.moveTo(2.4, -12.2);
      ctx.lineTo(-3.2, -6.8);
      ctx.lineTo(1.8, -6.8);
      ctx.lineTo(-2.4, -1.2);
      ctx.stroke();

      // Flanking Asgardian decorative corner filigree lines on the steel face
      ctx.shadowBlur = 0;
      ctx.strokeStyle = `rgba(125, 211, 252, ${(0.3 + depth * 0.3).toFixed(3)})`;
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      ctx.moveTo(-12.5, -11.5);
      ctx.lineTo(-8.5, -6.5);
      ctx.lineTo(-12.5, -1.5);
      ctx.moveTo(12.5, -11.5);
      ctx.lineTo(8.5, -6.5);
      ctx.lineTo(12.5, -1.5);
      ctx.stroke();

      // Electric rim highlight hugging Mjolnir's outer Uru bevel
      ctx.strokeStyle = `rgba(224, 242, 254, ${(0.65 + depth * 0.32).toFixed(3)})`;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-18.5, -18.5);
      ctx.lineTo(18.5, -18.5);
      ctx.lineTo(23, -14);
      ctx.lineTo(23, 0.5);
      ctx.lineTo(18.5, 5);
      ctx.lineTo(-18.5, 5);
      ctx.lineTo(-23, 0.5);
      ctx.lineTo(-23, -14);
      ctx.closePath();
      ctx.stroke();

      ctx.restore();

      // Floating electric sparks rising gently around the storm field
      const sparkCount = 34;
      for (let i = 0; i < sparkCount; i++) {
        const p = PARTICLES[i];
        const cycle = (p.v + (prefersReducedMotion ? 0 : phase * 0.065 * p.speed)) % 1;
        const sx = p.u * width + Math.sin(t * p.swayFreq + p.phase) * 7;
        const sy = height - (6 + cycle * (isTop ? 92 : 70));
        const sAlpha = Math.sin(cycle * Math.PI) * (0.34 + depth * 0.46) * p.layer;
        ctx.fillStyle =
          i % 3 === 0
            ? `rgba(240, 249, 255, ${sAlpha.toFixed(3)})`
            : `rgba(56, 189, 248, ${sAlpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, p.size * 0.72, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    // 4. DOCTOR STRANGE — Counter-rotating golden Eldritch Mandala shield & sling-ring sparks
    const drawEldritch = (t: number, phase: number, isTop: boolean) => {
      const depth = smooth.depth;
      const cx = width * lerp(0.5, smooth.hoverX, smooth.hoverActive * 0.14);
      const cy = height - (isTop ? 40 : 32);
      const baseR = (isTop ? 44 : 36) * (0.94 + depth * 0.15);

      drawEllipticalGlow(
        ctx,
        cx,
        height,
        width * (0.38 + depth * 0.1),
        0.38,
        palette.baseGlowRgb,
        0.24 + depth * 0.22,
        0.09 + smooth.mid * 0.08,
      );

      ctx.save();
      ctx.translate(cx, cy);

      const alpha = 0.44 + depth * 0.38;
      const rotCW = prefersReducedMotion ? 0.2 : phase * 0.2;
      const rotCCW = prefersReducedMotion ? -0.2 : -phase * 0.26;

      // Outer Eldritch portal ring + runic tick segments
      ctx.save();
      ctx.rotate(rotCW);
      ctx.strokeStyle = `rgba(251, 146, 60, ${alpha.toFixed(3)})`;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(0, 0, baseR, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = `rgba(253, 224, 71, ${(alpha * 0.85).toFixed(3)})`;
      ctx.lineWidth = 1.0;
      ctx.beginPath();
      ctx.arc(0, 0, baseR * 0.84, 0, Math.PI * 2);
      ctx.stroke();

      // Runic divider notches between outer circles
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * baseR * 0.84, Math.sin(a) * baseR * 0.84);
        ctx.lineTo(Math.cos(a) * baseR, Math.sin(a) * baseR);
        ctx.stroke();
      }
      ctx.restore();

      // Two overlapping counter-rotating sacred squares (8-point Eldritch star)
      for (let sq = 0; sq < 2; sq++) {
        ctx.save();
        ctx.rotate((sq === 0 ? rotCW : rotCCW) + (sq * Math.PI) / 4);
        const side = baseR * 0.84 * Math.SQRT2 * 0.5;
        ctx.strokeStyle = `rgba(253, 224, 71, ${(alpha * 0.78).toFixed(3)})`;
        ctx.lineWidth = 1.1;
        ctx.strokeRect(-side, -side, side * 2, side * 2);
        ctx.restore();
      }

      // Inner sanctum sigil ring & glowing amber core
      ctx.strokeStyle = `rgba(255, 247, 214, ${(alpha * 0.9).toFixed(3)})`;
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.arc(0, 0, baseR * 0.42, 0, Math.PI * 2);
      ctx.stroke();

      const coreGlow = ctx.createRadialGradient(0, 0, 1, 0, 0, baseR * 0.58);
      coreGlow.addColorStop(0, `rgba(255, 251, 235, ${(0.55 + depth * 0.35).toFixed(3)})`);
      coreGlow.addColorStop(0.55, `rgba(249, 115, 22, ${(0.22 + depth * 0.2).toFixed(3)})`);
      coreGlow.addColorStop(1, 'rgba(249, 115, 22, 0)');
      ctx.fillStyle = coreGlow;
      ctx.beginPath();
      ctx.arc(0, 0, baseR * 0.58, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Slow golden sling-ring sparks orbiting lazily
      const count = 42;
      for (let i = 0; i < count; i++) {
        const p = PARTICLES[i];
        const angle = p.phase + (prefersReducedMotion ? 0 : phase * 0.28 * p.speed);
        const rOrb = baseR * (0.9 + p.v * 0.48);
        const sx = cx + Math.cos(angle) * rOrb * 1.45;
        const sy = cy + Math.sin(angle) * rOrb * 0.65;
        if (sy > height - 2 || sy < 14) continue;
        const twinkle = 0.45 + 0.55 * Math.sin(t * 1.4 + p.phase);
        const sAlpha = twinkle * (0.35 + depth * 0.45) * p.layer;
        ctx.fillStyle = `rgba(253, 224, 71, ${sAlpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, p.size * 0.72, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    // 5. BLACK PANTHER WAKANDA LAB — Kimoyo bead arc & violet Vibranium kinetic pulse waves
    const drawWakanda = (t: number, phase: number, isTop: boolean) => {
      const depth = smooth.depth;
      const cx = width * lerp(0.5, smooth.hoverX, smooth.hoverActive * 0.14);

      drawEllipticalGlow(
        ctx,
        cx,
        height,
        width * (0.38 + depth * 0.08),
        0.35,
        palette.baseGlowRgb,
        0.13 + depth * 0.12,
        0.05 + smooth.low * 0.05,
      );

      // Smoothly expanding geometric Vibranium kinetic ripples on daylight alabaster
      for (let r = 0; r < 3; r++) {
        const cycle = (r / 3 + (prefersReducedMotion ? 0.2 : phase * 0.13)) % 1;
        const rx = width * (0.14 + cycle * (0.32 + depth * 0.09));
        const ry = (14 + cycle * (isTop ? 62 : 48)) * (0.9 + depth * 0.2);
        const alpha = Math.sin(cycle * Math.PI) * (0.24 + depth * 0.26);
        ctx.strokeStyle = `rgba(124, 58, 237, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1.4 - cycle * 0.5;
        ctx.beginPath();
        ctx.ellipse(cx, height - 2, rx, ry, 0, Math.PI, Math.PI * 2);
        ctx.stroke();
      }

      // Wakandan triangular geometric chevron wave line sculpted by voice depth
      const steps = 18;
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const u = lerp(0.12, 0.88, i / steps);
        const arch = Math.exp(-Math.pow((u - 0.5) / 0.3, 2));
        const zig = i % 2 === 0 ? -4 - depth * 6 : 4 + depth * 4;
        const py = height - (18 + arch * (16 + depth * 22)) + zig * arch;
        if (i === 0) ctx.moveTo(u * width, py);
        else ctx.lineTo(u * width, py);
      }
      ctx.strokeStyle = `rgba(109, 40, 217, ${(0.28 + depth * 0.28).toFixed(3)})`;
      ctx.lineWidth = 1.25;
      ctx.stroke();

      // Kimoyo Bead glowing necklace arc with 9 floating silver-violet beads
      const beadCount = 9;
      for (let i = 0; i < beadCount; i++) {
        const frac = i / (beadCount - 1);
        const u = lerp(0.22, 0.78, frac);
        const arch = Math.sin(frac * Math.PI);
        const bx = u * width;
        const by =
          height -
          (14 + arch * (isTop ? 36 : 28) + depth * arch * 12) +
          (prefersReducedMotion ? 0 : Math.sin(t * 0.9 + i * 0.65) * 2.5);
        const isCenter = i === 4;
        const br = isCenter ? 5.2 + depth * 1.4 : 3.4 + depth * 0.9;

        // Kinetic violet halo around each Kimoyo bead
        const bGlow = ctx.createRadialGradient(bx, by, 1, bx, by, br * 2.8);
        bGlow.addColorStop(0, `rgba(124, 58, 237, ${(0.38 + depth * 0.32).toFixed(3)})`);
        bGlow.addColorStop(1, 'rgba(124, 58, 237, 0)');
        ctx.fillStyle = bGlow;
        ctx.beginPath();
        ctx.arc(bx, by, br * 2.8, 0, Math.PI * 2);
        ctx.fill();

        // Metallic silver bead core with violet rune line
        ctx.fillStyle = isCenter ? '#6d28d9' : '#312e81';
        ctx.beginPath();
        ctx.arc(bx, by, br, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = 'rgba(221, 214, 254, 0.85)';
        ctx.lineWidth = 0.9;
        ctx.stroke();
      }
    };

    // 6. INFINITY STONES — Six cosmic stones orbiting gracefully along a golden filament arc
    const drawInfinity = (t: number, phase: number, isTop: boolean) => {
      const depth = smooth.depth;
      const cx = width * lerp(0.5, smooth.hoverX, smooth.hoverActive * 0.14);

      drawEllipticalGlow(
        ctx,
        cx,
        height,
        width * (0.4 + depth * 0.1),
        0.38,
        palette.baseGlowRgb,
        0.2 + depth * 0.2,
        0.08 + smooth.mid * 0.08,
      );

      // Six authentic Infinity Stones: Power, Space, Reality, Soul, Time, Mind
      const stones: Array<{rgb: RGB; band: number}> = [
        {rgb: [168, 85, 247], band: smooth.low},   // Power (Purple)
        {rgb: [59, 130, 246], band: smooth.low},   // Space (Blue)
        {rgb: [239, 68, 68], band: smooth.mid},    // Reality (Red)
        {rgb: [249, 115, 22], band: smooth.mid},   // Soul (Orange)
        {rgb: [34, 197, 94], band: smooth.high},   // Time (Green)
        {rgb: [250, 204, 21], band: smooth.depth}, // Mind (Yellow)
      ];

      const rx = Math.min(width * 0.36, 152);
      const ry = (isTop ? 58 : 46) + depth * 12;
      const arcCy = height + 4;

      // Golden cosmic orbital arc linking all six stones
      ctx.strokeStyle = `rgba(234, 179, 8, ${(0.22 + depth * 0.24).toFixed(3)})`;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(cx, arcCy, rx, ry, 0, Math.PI * 1.06, Math.PI * 1.94);
      ctx.stroke();

      ctx.strokeStyle = `rgba(253, 224, 71, ${(0.12 + depth * 0.14).toFixed(3)})`;
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      ctx.ellipse(cx, arcCy, rx * 0.78, ry * 0.76, 0, Math.PI * 1.08, Math.PI * 1.92);
      ctx.stroke();

      // Render each Infinity Stone gliding serenely along the arc & lifting with its vocal band
      for (let i = 0; i < stones.length; i++) {
        const s = stones[i];
        const baseFrac = (i + 0.5) / stones.length;
        const drift = prefersReducedMotion ? 0 : Math.sin(phase * 0.24 + i * 0.85) * 0.032;
        const angle = lerp(Math.PI * 1.12, Math.PI * 1.88, clamp(baseFrac + drift, 0.06, 0.94));
        const sx = cx + Math.cos(angle) * rx;
        const sy =
          arcCy +
          Math.sin(angle) * ry -
          s.band * 10 +
          (prefersReducedMotion ? 0 : Math.sin(t * 0.9 + i * 1.1) * 2.5);

        const stoneR = (i === 5 ? 5.6 : 4.6) + s.band * 1.6;

        // Luminous cosmic aura around each stone
        const glow = ctx.createRadialGradient(sx, sy, 1, sx, sy, stoneR * 4.2);
        glow.addColorStop(0, `rgba(255, 255, 255, ${(0.65 + s.band * 0.3).toFixed(3)})`);
        glow.addColorStop(0.32, `rgba(${s.rgb[0]}, ${s.rgb[1]}, ${s.rgb[2]}, ${(0.42 + s.band * 0.34).toFixed(3)})`);
        glow.addColorStop(1, `rgba(${s.rgb[0]}, ${s.rgb[1]}, ${s.rgb[2]}, 0)`);
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(sx, sy, stoneR * 4.2, 0, Math.PI * 2);
        ctx.fill();

        // Faceted gem silhouette
        ctx.fillStyle = `rgba(${s.rgb[0]}, ${s.rgb[1]}, ${s.rgb[2]}, 0.92)`;
        ctx.beginPath();
        ctx.moveTo(sx, sy - stoneR * 1.2);
        ctx.lineTo(sx + stoneR * 0.95, sy);
        ctx.lineTo(sx, sy + stoneR * 1.2);
        ctx.lineTo(sx - stoneR * 0.95, sy);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
        ctx.beginPath();
        ctx.arc(sx - stoneR * 0.18, sy - stoneR * 0.25, stoneR * 0.32, 0, Math.PI * 2);
        ctx.fill();
      }

      // Sparse golden cosmic motes
      const count = 36;
      for (let i = 0; i < count; i++) {
        const p = PARTICLES[i];
        const cycle = (p.v + (prefersReducedMotion ? 0 : phase * 0.04 * p.speed)) % 1;
        const x = p.u * width + Math.sin(t * p.swayFreq + p.phase) * 7;
        const y = height - (8 + cycle * (isTop ? 88 : 74));
        const alpha = Math.sin(cycle * Math.PI) * (0.28 + depth * 0.36) * p.layer;
        ctx.fillStyle = `rgba(253, 230, 138, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(x, y, p.size * 0.72, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const renderFrame = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) * 0.001));
      lastNow = now;
      const t = prefersReducedMotion ? 1.2 : (now - startTime) * 0.001;
      const bands = audioBandsRef.current;

      const hasExternalAudio = bands.level > 0.025;
      let effLevel = bands.level;
      let effLow = bands.low;
      let effMid = bands.mid;
      let effHigh = bands.high;

      // Calm, meditative breathing cadence when live microphone isn't active
      if (!hasExternalAudio && voiceActiveRef.current) {
        const swell = 0.5 + 0.5 * Math.sin(t * 0.62 + Math.sin(t * 0.26) * 0.75);
        const breath = 0.26 + 0.44 * Math.pow(swell, 1.35);
        effLow = breath * (0.78 + 0.22 * Math.sin(t * 0.85 + 0.4));
        effMid = breath * (0.82 + 0.18 * Math.sin(t * 1.1 + 1.2));
        effHigh = breath * (0.72 + 0.28 * Math.sin(t * 1.4 + 2.0));
        effLevel = clamp(breath * (boostedRef.current ? 1.18 : 1), 0.18, 0.84);
      }

      const rawDepth = clamp(effLevel * 0.65 + effLow * 0.2 + effMid * 0.2, 0, 1.0);
      const breathFloor = voiceActiveRef.current ? 0.18 : 0.12;
      const targetDepth = Math.max(breathFloor, rawDepth);

      const hoverTarget = hoverRef?.current;

      if (prefersReducedMotion) {
        smooth.depth = 0.52;
        smooth.low = 0.44;
        smooth.mid = 0.48;
        smooth.high = 0.38;
        smooth.hoverX = hoverTarget ? hoverTarget.x : 0.5;
        smooth.hoverActive = hoverTarget ? hoverTarget.active : 0;
      } else {
        const depthEase = targetDepth > smooth.depth ? 0.048 : 0.026;
        smooth.depth += (targetDepth - smooth.depth) * depthEase;
        smooth.low += (Math.max(0.08, effLow) - smooth.low) * 0.042;
        smooth.mid += (Math.max(0.1, effMid) - smooth.mid) * 0.042;
        smooth.high += (Math.max(0.06, effHigh) - smooth.high) * 0.042;

        if (hoverTarget) {
          smooth.hoverX += (hoverTarget.x - smooth.hoverX) * 0.04;
          const hoverEase = hoverTarget.active > smooth.hoverActive ? 0.045 : 0.03;
          smooth.hoverActive += (hoverTarget.active - smooth.hoverActive) * hoverEase;
        }

        flowPhase += dt * (0.82 + smooth.depth * 0.7);
      }

      const isTop = variant === 'top-card';

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      switch (avengersEffect) {
        case 'arcreactor':
          drawArcReactor(t, flowPhase, isTop);
          break;
        case 'shield':
          drawShield(t, flowPhase, isTop);
          break;
        case 'mjolnir':
          drawMjolnir(t, flowPhase, isTop);
          break;
        case 'eldritch':
          drawEldritch(t, flowPhase, isTop);
          break;
        case 'wakanda':
          drawWakanda(t, flowPhase, isTop);
          break;
        case 'infinity':
          drawInfinity(t, flowPhase, isTop);
          break;
      }

      ctx.restore();

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [variant, avengersEffect, audioBandsRef, hoverRef, palette, isLightSurface]);

  return (
    <canvas
      ref={canvasRef}
      className={`block w-full h-full pointer-events-none select-none ${className}`}
      aria-hidden="true"
    />
  );
};
