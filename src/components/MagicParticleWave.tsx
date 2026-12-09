import React, {useEffect, useRef} from 'react';
import {AudioBands} from '../hooks/useVoiceRecognition';
import {ColorStop, MagicEffect, RGB, VariationPalette} from '../data/variations';

export interface HoverState {
  /** Normalized horizontal coordinate [0..1] within the card */
  x: number;
  /** Hover presence [0..1] */
  active: number;
}

interface MagicParticleWaveProps {
  variant: 'top-card' | 'listening-bar';
  magicEffect: MagicEffect;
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

function sampleStops(stops: ColorStop[], u: number): RGB {
  const x = clamp(u, 0, 1);
  for (let i = 0; i < stops.length - 1; i++) {
    const a = stops[i];
    const b = stops[i + 1];
    if (x >= a.t && x <= b.t) {
      const local = (x - a.t) / Math.max(0.0001, b.t - a.t);
      return [
        lerp(a.rgb[0], b.rgb[0], local),
        lerp(a.rgb[1], b.rgb[1], local),
        lerp(a.rgb[2], b.rgb[2], local),
      ];
    }
  }
  return stops[stops.length - 1].rgb;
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

const PARTICLES: ParticleSeed[] = Array.from({length: 120}, (_, i) => {
  const r1 = hash1D(i * 1.13 + 1);
  const r2 = hash1D(i * 2.37 + 7);
  const r3 = hash1D(i * 3.71 + 19);
  const r4 = hash1D(i * 5.19 + 31);
  const r5 = hash1D(i * 7.43 + 47);
  const r6 = hash1D(i * 11.17 + 61);
  const r7 = hash1D(i * 13.07 + 79);

  const spreadU = 0.08 + r1 * 0.84;
  return {
    u: clamp(spreadU, 0.06, 0.94),
    v: r2,
    speed: 0.55 + r3 * 0.75,
    swayFreq: 0.45 + r4 * 0.8,
    swayAmp: 3 + r5 * 8,
    phase: r6 * Math.PI * 2,
    size: 0.95 + Math.pow(r7, 1.5) * 2.0,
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

function drawFourPointStar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  colorStr: string,
) {
  ctx.fillStyle = colorStr;
  ctx.beginPath();
  ctx.moveTo(x, y - r * 1.65);
  ctx.quadraticCurveTo(x, y, x + r * 1.65, y);
  ctx.quadraticCurveTo(x, y, x, y + r * 1.65);
  ctx.quadraticCurveTo(x, y, x - r * 1.65, y);
  ctx.quadraticCurveTo(x, y, x, y - r * 1.65);
  ctx.closePath();
  ctx.fill();
}

function drawGear(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  teeth: number,
  angle: number,
  strokeColor: string,
  fillColor: string,
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle);

  const outerR = radius + 3.4;
  const innerR = radius - 1.5;
  ctx.beginPath();
  for (let i = 0; i < teeth; i++) {
    const a0 = (i / teeth) * Math.PI * 2;
    const a1 = ((i + 0.25) / teeth) * Math.PI * 2;
    const a2 = ((i + 0.52) / teeth) * Math.PI * 2;
    const a3 = ((i + 0.77) / teeth) * Math.PI * 2;
    if (i === 0) ctx.moveTo(Math.cos(a0) * innerR, Math.sin(a0) * innerR);
    else ctx.lineTo(Math.cos(a0) * innerR, Math.sin(a0) * innerR);
    ctx.lineTo(Math.cos(a1) * outerR, Math.sin(a1) * outerR);
    ctx.lineTo(Math.cos(a2) * outerR, Math.sin(a2) * outerR);
    ctx.lineTo(Math.cos(a3) * innerR, Math.sin(a3) * innerR);
  }
  ctx.closePath();
  ctx.fillStyle = fillColor;
  ctx.fill();
  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = 1.1;
  ctx.stroke();

  // Inner spoked rim
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.68, 0, Math.PI * 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.22, 0, Math.PI * 2);
  ctx.stroke();

  for (let s = 0; s < 4; s++) {
    const sa = (s * Math.PI) / 2;
    ctx.beginPath();
    ctx.moveTo(Math.cos(sa) * radius * 0.22, Math.sin(sa) * radius * 0.22);
    ctx.lineTo(Math.cos(sa) * radius * 0.68, Math.sin(sa) * radius * 0.68);
    ctx.stroke();
  }

  ctx.restore();
}

function drawFootprint(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  angle: number,
  scale: number,
  colorStr: string,
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.fillStyle = colorStr;
  ctx.beginPath();
  ctx.ellipse(2.2 * scale, 0, 2.4 * scale, 1.3 * scale, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(-2.0 * scale, 0, 1.5 * scale, 1.0 * scale, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export const MagicParticleWave: React.FC<MagicParticleWaveProps> = ({
  variant,
  magicEffect,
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
    // Smooth integrated phase so gentle speed modulation from voice never jumps or stutters
    let flowPhase = 0;

    // 1. HOGWARTS CLOCK TOWER — Interlocking brass gears, Roman dial arc & swinging pendulum
    const drawClockTower = (t: number, phase: number, isTop: boolean) => {
      const depth = smooth.depth;
      const cx = width * lerp(0.5, smooth.hoverX, smooth.hoverActive * 0.12);
      const dialRadius = isTop ? Math.min(width * 0.34, 126) : Math.min(width * 0.25, 118);
      const dialCy = height + dialRadius * 0.36;

      drawEllipticalGlow(
        ctx,
        cx,
        height,
        width * (0.38 + depth * 0.08),
        0.38,
        palette.baseGlowRgb,
        0.22 + depth * 0.16,
        0.08 + smooth.low * 0.06,
      );

      // Flanking interlocking Hogwarts clockwork gears rotating silkily
      const gearAngle = prefersReducedMotion ? 0.3 : phase * 0.28;
      const leftGearX = cx - dialRadius * 0.88;
      const rightGearX = cx + dialRadius * 0.88;
      const gearY = height - (isTop ? 20 : 14);
      const gearAlpha = 0.26 + depth * 0.24;

      drawGear(
        ctx,
        leftGearX,
        gearY,
        24,
        12,
        gearAngle,
        `rgba(235, 188, 96, ${gearAlpha.toFixed(3)})`,
        `rgba(168, 114, 42, ${(gearAlpha * 0.22).toFixed(3)})`,
      );
      drawGear(
        ctx,
        rightGearX,
        gearY + 4,
        19,
        10,
        -gearAngle * 1.2 + 0.3,
        `rgba(242, 202, 118, ${gearAlpha.toFixed(3)})`,
        `rgba(168, 114, 42, ${(gearAlpha * 0.2).toFixed(3)})`,
      );

      // Outer & inner Hogwarts Clock Tower brass dial rings
      const rimAlpha = 0.32 + depth * 0.28;
      ctx.save();
      ctx.strokeStyle = `rgba(236, 190, 98, ${rimAlpha.toFixed(3)})`;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(cx, dialCy, dialRadius, Math.PI * 1.05, Math.PI * 1.95);
      ctx.stroke();

      ctx.strokeStyle = `rgba(236, 190, 98, ${(rimAlpha * 0.55).toFixed(3)})`;
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.arc(cx, dialCy, dialRadius - 14, Math.PI * 1.06, Math.PI * 1.94);
      ctx.stroke();

      // Radial gothic mullions & Roman numerals along the clock arc
      const numerals = ['IX', 'X', 'XI', 'XII', 'I', 'II', 'III'];
      ctx.font = '500 9.5px "Cinzel", Georgia, serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      for (let i = 0; i < numerals.length; i++) {
        const angle = -Math.PI * 0.82 + (i / (numerals.length - 1)) * (Math.PI * 0.64);
        const tickInner = dialRadius - 14;
        const tickOuter = dialRadius;

        ctx.strokeStyle = `rgba(242, 202, 120, ${(rimAlpha * 0.72).toFixed(3)})`;
        ctx.lineWidth = i === 3 ? 1.5 : 0.95;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(angle) * tickInner, dialCy + Math.sin(angle) * tickInner);
        ctx.lineTo(cx + Math.cos(angle) * tickOuter, dialCy + Math.sin(angle) * tickOuter);
        ctx.stroke();

        const tx = cx + Math.cos(angle) * (dialRadius - 25);
        const ty = dialCy + Math.sin(angle) * (dialRadius - 25);
        if (ty < height - 6) {
          ctx.fillStyle = `rgba(249, 224, 162, ${(0.38 + depth * 0.34).toFixed(3)})`;
          ctx.fillText(numerals[i], tx, ty);
        }
      }

      // Slowly sweeping ornate clock hands rising from the dial hub
      const minuteAngle = -Math.PI * 0.5 + (prefersReducedMotion ? 0.35 : Math.sin(phase * 0.22) * 0.58);
      const hourAngle = -Math.PI * 0.5 + (prefersReducedMotion ? -0.45 : Math.cos(phase * 0.14) * 0.42);

      const drawHand = (ang: number, len: number, w: number, alpha: number) => {
        ctx.strokeStyle = `rgba(252, 226, 152, ${alpha.toFixed(3)})`;
        ctx.lineWidth = w;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx, dialCy);
        ctx.lineTo(cx + Math.cos(ang) * len, dialCy + Math.sin(ang) * len);
        ctx.stroke();
      };
      drawHand(hourAngle, dialRadius * 0.78, 2.0, 0.5 + depth * 0.32);
      drawHand(minuteAngle, dialRadius * 0.94, 1.25, 0.62 + depth * 0.32);

      // Voice-reactive swinging giant brass pendulum suspended smoothly across the lower chamber
      const pivotY = height - (isTop ? 92 : 84);
      const swingMax = 0.24 + depth * 0.26 + smooth.hoverActive * 0.06;
      const swingAngle = prefersReducedMotion ? 0.18 : Math.sin(t * 0.88) * swingMax;
      const rodLen = isTop ? 74 : 68;
      const bobX = cx + Math.sin(swingAngle) * rodLen;
      const bobY = pivotY + Math.cos(swingAngle) * rodLen;

      // Delicate swing arc trail
      ctx.strokeStyle = `rgba(245, 198, 102, ${(0.14 + depth * 0.16).toFixed(3)})`;
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.arc(cx, pivotY, rodLen, Math.PI * 0.5 - swingMax, Math.PI * 0.5 + swingMax);
      ctx.stroke();

      // Pendulum rod
      ctx.strokeStyle = `rgba(246, 208, 124, ${(0.45 + depth * 0.36).toFixed(3)})`;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(cx, pivotY);
      ctx.lineTo(bobX, bobY);
      ctx.stroke();

      // Glowing circular brass pendulum bob
      const bobR = 6.5 + depth * 2.4;
      const bobGlow = ctx.createRadialGradient(bobX, bobY, 1, bobX, bobY, bobR * 3.1);
      bobGlow.addColorStop(0, `rgba(255, 240, 192, ${(0.55 + depth * 0.35).toFixed(3)})`);
      bobGlow.addColorStop(0.45, `rgba(232, 174, 72, ${(0.24 + depth * 0.22).toFixed(3)})`);
      bobGlow.addColorStop(1, 'rgba(232, 174, 72, 0)');
      ctx.fillStyle = bobGlow;
      ctx.beginPath();
      ctx.arc(bobX, bobY, bobR * 3.1, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = `rgba(252, 224, 148, ${(0.82 + depth * 0.18).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(bobX, bobY, bobR * 0.72, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 248, 224, 0.85)';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();

      // Slow, serene candlelight dust motes floating lazily upward
      const count = 42;
      for (let i = 0; i < count; i++) {
        const p = PARTICLES[i];
        const cycle = (p.v + (prefersReducedMotion ? 0 : phase * 0.042 * p.speed)) % 1;
        const x = p.u * width + Math.sin(t * p.swayFreq + p.phase) * p.swayAmp;
        const y = height - (8 + cycle * (isTop ? 92 : 82));
        const alpha = Math.sin(cycle * Math.PI) * (0.28 + depth * 0.35) * p.layer;
        ctx.fillStyle = `rgba(252, 224, 152, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(x, y, p.size * 0.75, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    // 2. GOLDEN SNITCH — Sculpted levitating Snitch with voice-fluttering filigree wings & gold ribbon
    const drawSnitch = (t: number, phase: number, isTop: boolean) => {
      const depth = smooth.depth;
      const baseCx = width * lerp(0.5, smooth.hoverX, smooth.hoverActive * 0.22);
      const flightX =
        baseCx + (prefersReducedMotion ? 0 : Math.sin(t * 0.52) * Math.min(width * 0.16, 62));
      const baseY = height - (isTop ? 46 : 36);
      const flightY =
        baseY -
        depth * (isTop ? 26 : 18) +
        (prefersReducedMotion ? 0 : Math.sin(t * 1.04) * 6.5);

      drawEllipticalGlow(
        ctx,
        flightX,
        height,
        width * (0.36 + depth * 0.09),
        0.36,
        palette.baseGlowRgb,
        0.2 + depth * 0.18,
        0.07 + smooth.mid * 0.06,
      );

      // Silky golden flight ribbons trailing smoothly across the pitch
      for (let r = 0; r < 2; r++) {
        ctx.beginPath();
        for (let px = width * 0.08; px <= width * 0.92; px += 8) {
          const u = px / width;
          const prox = Math.exp(-Math.pow((px - flightX) / (width * 0.28), 2));
          const py =
            height -
            (18 + r * 9) -
            prox * (16 + depth * 22) +
            Math.sin(u * 8 - phase * 0.55 + r * 1.8) * (4 + depth * 4);
          if (px === width * 0.08) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        const rgb = r === 0 ? palette.spireGlowRgb : palette.listeningStops[0].rgb;
        ctx.strokeStyle = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${(0.18 + depth * 0.22 - r * 0.05).toFixed(3)})`;
        ctx.lineWidth = r === 0 ? 1.3 : 1.0;
        ctx.stroke();
      }

      // Draw Golden Snitch with smooth, graceful wing flutter driven by voice depth
      ctx.save();
      ctx.translate(flightX, flightY);

      const flapSpeed = 2.4 + depth * 3.0;
      const wingFlap = prefersReducedMotion ? 0.2 : Math.sin(t * flapSpeed) * (0.28 + depth * 0.34);
      const wingSpan = 34 + depth * 12;

      const drawWing = (side: -1 | 1) => {
        ctx.save();
        ctx.scale(side, 1);
        ctx.rotate(-0.22 + wingFlap);

        // Translucent pearlescent wing membrane
        const wGrad = ctx.createLinearGradient(4, 0, wingSpan, -14);
        wGrad.addColorStop(0, `rgba(255, 250, 224, ${(0.55 + depth * 0.25).toFixed(3)})`);
        wGrad.addColorStop(0.55, `rgba(234, 212, 152, ${(0.3 + depth * 0.2).toFixed(3)})`);
        wGrad.addColorStop(1, 'rgba(226, 232, 240, 0.08)');

        ctx.fillStyle = wGrad;
        ctx.strokeStyle = `rgba(255, 248, 220, ${(0.52 + depth * 0.3).toFixed(3)})`;
        ctx.lineWidth = 1.05;

        ctx.beginPath();
        ctx.moveTo(6, -1);
        ctx.bezierCurveTo(wingSpan * 0.42, -16, wingSpan * 0.85, -14, wingSpan, -5);
        ctx.bezierCurveTo(wingSpan * 0.78, 2, wingSpan * 0.45, 5, 6, 2.5);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Delicate filigree feather ribs
        ctx.strokeStyle = `rgba(255, 250, 230, ${(0.35 + depth * 0.24).toFixed(3)})`;
        ctx.lineWidth = 0.75;
        for (let f = 1; f <= 3; f++) {
          const frac = f / 4;
          ctx.beginPath();
          ctx.moveTo(7, 0);
          ctx.quadraticCurveTo(wingSpan * frac * 0.6, -7 * frac, wingSpan * (0.45 + frac * 0.48), -3 + f * 1.4);
          ctx.stroke();
        }
        ctx.restore();
      };

      drawWing(-1);
      drawWing(1);

      // Snitch golden radiance halo
      const haloR = 19 + depth * 10;
      const halo = ctx.createRadialGradient(0, 0, 2, 0, 0, haloR);
      halo.addColorStop(0, `rgba(254, 243, 199, ${(0.6 + depth * 0.3).toFixed(3)})`);
      halo.addColorStop(0.5, `rgba(234, 179, 8, ${(0.24 + depth * 0.2).toFixed(3)})`);
      halo.addColorStop(1, 'rgba(234, 179, 8, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(0, 0, haloR, 0, Math.PI * 2);
      ctx.fill();

      // Golden Snitch body orb
      const orbR = 7.4 + depth * 1.2;
      const orbGrad = ctx.createRadialGradient(-2.2, -2.4, 1, 0, 0, orbR);
      orbGrad.addColorStop(0, '#fffbeb');
      orbGrad.addColorStop(0.42, '#facc15');
      orbGrad.addColorStop(0.85, '#b45309');
      orbGrad.addColorStop(1, '#78350f');
      ctx.fillStyle = orbGrad;
      ctx.beginPath();
      ctx.arc(0, 0, orbR, 0, Math.PI * 2);
      ctx.fill();

      // Etched Quidditch seam grooves on orb
      ctx.strokeStyle = 'rgba(120, 53, 15, 0.48)';
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.arc(0, 0, orbR * 0.72, -0.7, 0.7);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, orbR * 0.72, Math.PI - 0.7, Math.PI + 0.7);
      ctx.stroke();
      ctx.restore();

      // Gentle golden stardust trailing slowly
      const count = 40;
      for (let i = 0; i < count; i++) {
        const p = PARTICLES[i];
        const cycle = (p.v + (prefersReducedMotion ? 0 : phase * 0.05 * p.speed)) % 1;
        const x = p.u * width + Math.sin(t * p.swayFreq + p.phase) * 7;
        const y = height - (6 + cycle * (isTop ? 78 : 66));
        const alpha = Math.sin(cycle * Math.PI) * (0.28 + depth * 0.36) * p.layer;
        ctx.fillStyle = `rgba(254, 240, 138, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(x, y, p.size * 0.72, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    // 3. ASTRONOMY TOWER ORRERY — Brass celestial orbital rings, gliding moon & star nodes
    const drawOrrery = (t: number, phase: number, isTop: boolean) => {
      const depth = smooth.depth;
      const cx = width * lerp(0.5, smooth.hoverX, smooth.hoverActive * 0.14);
      const cy = height + (isTop ? 16 : 22);

      drawEllipticalGlow(
        ctx,
        cx,
        height,
        width * (0.38 + depth * 0.09),
        0.38,
        palette.baseGlowRgb,
        0.2 + depth * 0.18,
        0.08 + smooth.high * 0.07,
      );

      // Three slowly revolving planetary orbital ellipses
      const orbits = [
        {rx: Math.min(width * 0.4, 168), ry: isTop ? 82 : 66, speed: 0.22, planetR: 3.4, bronze: true},
        {rx: Math.min(width * 0.31, 132), ry: isTop ? 62 : 50, speed: -0.3, planetR: 4.2, bronze: false},
        {rx: Math.min(width * 0.21, 90), ry: isTop ? 42 : 34, speed: 0.38, planetR: 2.8, bronze: true},
      ];

      for (let i = 0; i < orbits.length; i++) {
        const o = orbits[i];
        const liftRy = o.ry * (1 + depth * 0.14);
        const tilt = Math.sin(phase * 0.12 + i * 1.4) * 0.06;

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(tilt);

        const ringRgb = o.bronze ? palette.spireGlowRgb : palette.baseGlowRgb;
        ctx.strokeStyle = `rgba(${ringRgb[0]}, ${ringRgb[1]}, ${ringRgb[2]}, ${(0.24 + depth * 0.24).toFixed(3)})`;
        ctx.lineWidth = i === 1 ? 1.2 : 0.9;
        ctx.beginPath();
        ctx.ellipse(0, 0, o.rx, liftRy, 0, Math.PI, Math.PI * 2);
        ctx.stroke();

        // Orbiting celestial sphere gliding smoothly along the visible arc
        const rawAngle = (phase * Math.abs(o.speed) + i * 1.9) % Math.PI;
        const orbAngle = Math.PI + rawAngle;
        const px = Math.cos(orbAngle) * o.rx;
        const py = Math.sin(orbAngle) * liftRy;

        if (py < -4) {
          const glow = ctx.createRadialGradient(px, py, 0.5, px, py, o.planetR * 3.6);
          glow.addColorStop(0, `rgba(240, 248, 255, ${(0.65 + depth * 0.3).toFixed(3)})`);
          glow.addColorStop(0.5, `rgba(${ringRgb[0]}, ${ringRgb[1]}, ${ringRgb[2]}, 0.25)`);
          glow.addColorStop(1, 'rgba(59, 130, 246, 0)');
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(px, py, o.planetR * 3.6, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = o.bronze ? '#f6d496' : '#dbeafe';
          ctx.beginPath();
          ctx.arc(px, py, o.planetR, 0, Math.PI * 2);
          ctx.fill();

          // Tiny tilted Saturn ring on the middle planet
          if (i === 1) {
            ctx.strokeStyle = 'rgba(244, 198, 128, 0.72)';
            ctx.lineWidth = 0.85;
            ctx.beginPath();
            ctx.ellipse(px, py, o.planetR * 2.1, o.planetR * 0.65, -0.32, 0, Math.PI * 2);
            ctx.stroke();
          }
        }
        ctx.restore();
      }

      // Gently twinkling astronomical stars
      const starCount = 26;
      for (let i = 0; i < starCount; i++) {
        const p = PARTICLES[i * 3];
        const x = p.u * width + Math.sin(t * 0.35 + p.phase) * 4;
        const y = height - (10 + p.v * (isTop ? 92 : 76));
        const twinkle = 0.45 + 0.55 * Math.sin(t * (1.1 + p.speed * 0.5) + p.phase);
        const rgb = p.kind > 0.65 ? palette.accentRgb : palette.voiceGlowRgb;
        drawFourPointStar(
          ctx,
          x,
          y,
          1.1 + p.size * 0.55,
          `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${(twinkle * (0.45 + depth * 0.4)).toFixed(3)})`,
        );
      }
    };

    // 4. TIME-TURNER — Concentric spinning golden gimbal rings & glowing hourglass
    const drawTimeTurner = (t: number, phase: number, isTop: boolean) => {
      const depth = smooth.depth;
      const cx = width * lerp(0.5, smooth.hoverX, smooth.hoverActive * 0.14);
      const cy = height - (isTop ? 44 : 36);
      const baseR = isTop ? 36 : 30;

      drawEllipticalGlow(
        ctx,
        cx,
        height,
        width * (0.36 + depth * 0.09),
        0.38,
        palette.baseGlowRgb,
        0.22 + depth * 0.18,
        0.08 + smooth.mid * 0.07,
      );

      ctx.save();
      ctx.translate(cx, cy);

      // 3 nested golden gimbal rings turning silkily in 3D projection
      const rings = [
        {r: baseR * (1.12 + depth * 0.12), spinX: phase * 0.35, tilt: 0.18, alpha: 0.52},
        {r: baseR * (0.86 + depth * 0.09), spinX: -phase * 0.48 + 0.8, tilt: -0.25, alpha: 0.62},
        {r: baseR * (0.62 + depth * 0.06), spinX: phase * 0.62 + 1.5, tilt: 0.12, alpha: 0.72},
      ];

      for (const ring of rings) {
        ctx.save();
        ctx.rotate(ring.tilt);
        const scaleX = Math.max(0.22, Math.abs(Math.cos(prefersReducedMotion ? 0.5 : ring.spinX)));
        ctx.strokeStyle = `rgba(250, 212, 114, ${(ring.alpha * (0.65 + depth * 0.35)).toFixed(3)})`;
        ctx.lineWidth = 1.35;
        ctx.beginPath();
        ctx.ellipse(0, 0, ring.r * scaleX, ring.r, 0, 0, Math.PI * 2);
        ctx.stroke();

        // Delicate engraved gimbal pivot pins
        ctx.fillStyle = 'rgba(254, 243, 199, 0.82)';
        ctx.beginPath();
        ctx.arc(0, -ring.r, 1.7, 0, Math.PI * 2);
        ctx.arc(0, ring.r, 1.7, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Central miniature glowing hourglass inside the Time-Turner
      const hgH = baseR * 0.44;
      const hgW = baseR * 0.28;
      ctx.strokeStyle = `rgba(254, 240, 178, ${(0.72 + depth * 0.25).toFixed(3)})`;
      ctx.lineWidth = 1.15;
      ctx.beginPath();
      ctx.moveTo(-hgW, -hgH);
      ctx.lineTo(hgW, -hgH);
      ctx.lineTo(1.2, 0);
      ctx.lineTo(hgW, hgH);
      ctx.lineTo(-hgW, hgH);
      ctx.lineTo(-1.2, 0);
      ctx.closePath();
      ctx.stroke();

      // Luminous golden sand core pulsing gently with voice depth
      const sandGlow = ctx.createRadialGradient(0, 0, 1, 0, 0, hgH * 1.45);
      sandGlow.addColorStop(0, `rgba(255, 250, 220, ${(0.68 + depth * 0.3).toFixed(3)})`);
      sandGlow.addColorStop(0.55, `rgba(234, 179, 8, ${(0.25 + depth * 0.2).toFixed(3)})`);
      sandGlow.addColorStop(1, 'rgba(234, 179, 8, 0)');
      ctx.fillStyle = sandGlow;
      ctx.beginPath();
      ctx.arc(0, 0, hgH * 1.45, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Flanking horizontal time-ripple waves
      for (let w = 0; w < 2; w++) {
        ctx.beginPath();
        for (let px = width * 0.1; px <= width * 0.9; px += 8) {
          const u = px / width;
          const fade = Math.sin(((u - 0.1) / 0.8) * Math.PI);
          const py =
            cy +
            (w === 0 ? 4 : -4) +
            Math.sin(u * 10 - phase * 0.45 + w * 2.1) * (3.5 + depth * 7) * fade;
          if (px === width * 0.1) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.strokeStyle = `rgba(250, 204, 21, ${(0.16 + depth * 0.18 - w * 0.04).toFixed(3)})`;
        ctx.lineWidth = 1.0;
        ctx.stroke();
      }

      // Lazy floating time-sand motes
      const count = 42;
      for (let i = 0; i < count; i++) {
        const p = PARTICLES[i];
        const cycle = (p.v + (prefersReducedMotion ? 0 : phase * 0.045 * p.speed)) % 1;
        const x = p.u * width + Math.sin(t * p.swayFreq + p.phase) * 7;
        const y = height - (6 + cycle * (isTop ? 88 : 74));
        const alpha = Math.sin(cycle * Math.PI) * (0.28 + depth * 0.38) * p.layer;
        ctx.fillStyle = `rgba(253, 230, 138, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(x, y, p.size * 0.72, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    // 5. MARAUDER'S MAP — Parchment compass rose & slow deliberate sepia ink footsteps
    const drawInk = (t: number, phase: number, isTop: boolean) => {
      const depth = smooth.depth;
      const cx = width * 0.5;

      drawEllipticalGlow(
        ctx,
        cx,
        height,
        width * (0.36 + depth * 0.07),
        0.34,
        palette.baseGlowRgb,
        0.09 + depth * 0.08,
        0.04 + smooth.low * 0.03,
      );

      // Subtle hand-inked compass rose rotating lazily at the bottom center
      const compassY = height - (isTop ? 36 : 30);
      const compassR = isTop ? 24 : 20;
      const needleAngle =
        (prefersReducedMotion ? 0.4 : Math.sin(phase * 0.32) * 0.65) +
        smooth.hoverActive * (smooth.hoverX - 0.5) * 0.9;

      ctx.save();
      ctx.translate(cx, compassY);
      ctx.strokeStyle = `rgba(92, 58, 33, ${(0.24 + depth * 0.22).toFixed(3)})`;
      ctx.lineWidth = 0.95;
      ctx.beginPath();
      ctx.arc(0, 0, compassR, 0, Math.PI * 2);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(0, 0, compassR * 0.74, 0, Math.PI * 2);
      ctx.stroke();

      // Compass cardinal ticks
      for (let c = 0; c < 8; c++) {
        const a = (c * Math.PI) / 4;
        const len = c % 2 === 0 ? compassR * 1.15 : compassR * 0.82;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * (compassR * 0.45), Math.sin(a) * (compassR * 0.45));
        ctx.lineTo(Math.cos(a) * len, Math.sin(a) * len);
        ctx.stroke();
      }

      // Crimson-tipped compass needle responding smoothly to voice depth
      ctx.rotate(needleAngle);
      ctx.fillStyle = `rgba(153, 27, 27, ${(0.55 + depth * 0.35).toFixed(3)})`;
      ctx.beginPath();
      ctx.moveTo(0, -compassR * 0.82);
      ctx.lineTo(3, 0);
      ctx.lineTo(-3, 0);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = `rgba(68, 43, 26, ${(0.45 + depth * 0.3).toFixed(3)})`;
      ctx.beginPath();
      ctx.moveTo(0, compassR * 0.82);
      ctx.lineTo(3, 0);
      ctx.lineTo(-3, 0);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Unhurried dotted parchment path + walking sepia footsteps
      const pathY = (u: number) =>
        height -
        (isTop ? 36 : 30) -
        Math.exp(-Math.pow((u - 0.5) / 0.32, 2)) * (6 + depth * 12) +
        Math.sin(u * 7.5 - phase * 0.35) * (4 + depth * 4);

      ctx.save();
      ctx.setLineDash([2.5, 5]);
      ctx.beginPath();
      for (let i = 0; i <= 32; i++) {
        const u = lerp(0.1, 0.9, i / 32);
        const py = pathY(u);
        if (i === 0) ctx.moveTo(u * width, py);
        else ctx.lineTo(u * width, py);
      }
      ctx.strokeStyle = `rgba(92, 58, 33, ${(0.22 + depth * 0.2).toFixed(3)})`;
      ctx.lineWidth = 1.0;
      ctx.stroke();
      ctx.restore();

      const stepCount = width < 420 ? 9 : 13;
      const walkProgress = prefersReducedMotion ? 0 : phase * 0.055;

      for (let i = 0; i < stepCount; i++) {
        const rawU = (i / stepCount + walkProgress) % 1;
        const u = lerp(0.12, 0.88, rawU);
        const cyPath = pathY(u);
        const nextU = clamp(u + 0.02, 0.12, 0.9);
        const angle = Math.atan2(pathY(nextU) - cyPath, (nextU - u) * width);

        const lateral = i % 2 === 0 ? -3.4 : 3.4;
        const fx = u * width - Math.sin(angle) * lateral;
        const fy = cyPath + Math.cos(angle) * lateral;
        const fade = Math.sin(rawU * Math.PI);
        const alpha = clamp(fade * (0.42 + depth * 0.42), 0.05, 0.82);

        drawFootprint(
          ctx,
          fx,
          fy,
          angle,
          0.92 + depth * 0.18,
          `rgba(62, 38, 22, ${alpha.toFixed(3)})`,
        );
      }
    };

    // 6. EXPECTO PATRONUM — Luminous Silver Stag Antlers & serene breathing Patronus halos
    const drawPatronus = (t: number, phase: number, isTop: boolean) => {
      const depth = smooth.depth;
      const cx = width * lerp(0.5, smooth.hoverX, smooth.hoverActive * 0.15);

      drawEllipticalGlow(
        ctx,
        cx,
        height,
        width * (0.4 + depth * 0.1),
        0.4,
        palette.baseGlowRgb,
        0.22 + depth * 0.22,
        0.09 + smooth.mid * 0.08,
      );

      // Slow, regal expanding silver Patronus shield arcs
      for (let ring = 0; ring < 3; ring++) {
        const pCycle = (ring / 3 + (prefersReducedMotion ? 0.15 : phase * 0.11)) % 1;
        const rx = width * (0.14 + pCycle * (0.34 + depth * 0.1));
        const ry = (16 + pCycle * (isTop ? 74 : 58)) * (0.88 + depth * 0.2);
        const alpha = Math.sin(pCycle * Math.PI) * (0.2 + depth * 0.22);

        ctx.strokeStyle = `rgba(224, 242, 254, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1.45 - pCycle * 0.6;
        ctx.beginPath();
        ctx.ellipse(cx, height - 2, rx, ry, 0, Math.PI, Math.PI * 2);
        ctx.stroke();
      }

      // Luminous Silver Stag Patronus Antlers rising gracefully with voice depth
      const stagBaseY = height - (isTop ? 16 : 12);
      const stagScale = (isTop ? 1.0 : 0.84) * (0.94 + depth * 0.14);
      const breatheY = prefersReducedMotion ? 0 : Math.sin(t * 0.9) * 2.5;

      ctx.save();
      ctx.translate(cx, stagBaseY + breatheY);
      ctx.scale(stagScale, stagScale);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      const drawAntlerSide = (dir: -1 | 1, lineW: number, strokeStr: string) => {
        ctx.strokeStyle = strokeStr;
        ctx.lineWidth = lineW;
        ctx.beginPath();
        // Main sweeping beam from crown
        ctx.moveTo(dir * 5, -18);
        ctx.bezierCurveTo(dir * 16, -26, dir * 32, -38, dir * 40, -56);
        // Brow tine
        ctx.moveTo(dir * 14, -25);
        ctx.quadraticCurveTo(dir * 16, -37, dir * 11, -44);
        // Bez tine
        ctx.moveTo(dir * 25, -34);
        ctx.quadraticCurveTo(dir * 27, -46, dir * 23, -55);
        // Crown fork
        ctx.moveTo(dir * 34, -46);
        ctx.quadraticCurveTo(dir * 45, -49, dir * 50, -42);
        // Regal stag neck/brow contour
        ctx.moveTo(0, -4);
        ctx.quadraticCurveTo(dir * 9, -12, dir * 6, -20);
        ctx.stroke();
      };

      const glowAlpha = 0.24 + depth * 0.28;
      const coreAlpha = 0.56 + depth * 0.36;

      // Soft silver aura pass
      drawAntlerSide(-1, 4.8, `rgba(125, 211, 252, ${glowAlpha.toFixed(3)})`);
      drawAntlerSide(1, 4.8, `rgba(125, 211, 252, ${glowAlpha.toFixed(3)})`);
      // Crisp luminous silver-white core pass
      drawAntlerSide(-1, 1.4, `rgba(240, 249, 255, ${coreAlpha.toFixed(3)})`);
      drawAntlerSide(1, 1.4, `rgba(240, 249, 255, ${coreAlpha.toFixed(3)})`);

      // Glowing heart-point at the stag's brow
      drawFourPointStar(ctx, 0, -19, 3.0 + depth * 1.4, `rgba(255, 255, 255, ${coreAlpha.toFixed(3)})`);
      ctx.restore();

      // Sparse, serene silver mist motes drifting slowly upward
      const count = 46;
      for (let i = 0; i < count; i++) {
        const p = PARTICLES[i];
        const cycle = (p.v + (prefersReducedMotion ? 0 : phase * 0.045 * p.speed)) % 1;
        const x = p.u * width + Math.sin(t * p.swayFreq + p.phase) * 8;
        const y = height - (6 + cycle * (isTop ? 94 : 78));
        const alpha = Math.sin(cycle * Math.PI) * (0.32 + depth * 0.4) * p.layer;
        const rgb = sampleStops(palette.listeningStops, p.u);
        ctx.fillStyle = `rgba(${Math.round(lerp(rgb[0], 255, 0.55))}, ${Math.round(lerp(rgb[1], 255, 0.55))}, ${Math.round(lerp(rgb[2], 255, 0.55))}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(x, y, p.size * 0.78, 0, Math.PI * 2);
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

      // Calm, meditative breathing cadence when live microphone isn't speaking
      if (!hasExternalAudio && voiceActiveRef.current) {
        const swell = 0.5 + 0.5 * Math.sin(t * 0.65 + Math.sin(t * 0.28) * 0.8);
        const breath = 0.26 + 0.46 * Math.pow(swell, 1.35);
        effLow = breath * (0.78 + 0.22 * Math.sin(t * 0.9 + 0.4));
        effMid = breath * (0.82 + 0.18 * Math.sin(t * 1.15 + 1.2));
        effHigh = breath * (0.72 + 0.28 * Math.sin(t * 1.45 + 2.0));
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
        // Silky, unhurried damping so voice transitions glide gracefully instead of snapping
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

        // Smoothly integrated phase accumulator — zero jitter when voice depth rises/falls
        flowPhase += dt * (0.85 + smooth.depth * 0.72);
      }

      const isTop = variant === 'top-card';

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      switch (magicEffect) {
        case 'clocktower':
          drawClockTower(t, flowPhase, isTop);
          break;
        case 'snitch':
          drawSnitch(t, flowPhase, isTop);
          break;
        case 'orrery':
          drawOrrery(t, flowPhase, isTop);
          break;
        case 'timeturner':
          drawTimeTurner(t, flowPhase, isTop);
          break;
        case 'ink':
          drawInk(t, flowPhase, isTop);
          break;
        case 'patronus':
          drawPatronus(t, flowPhase, isTop);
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
  }, [variant, magicEffect, audioBandsRef, hoverRef, palette, isLightSurface]);

  return (
    <canvas
      ref={canvasRef}
      className={`block w-full h-full pointer-events-none select-none ${className}`}
      aria-hidden="true"
    />
  );
};
