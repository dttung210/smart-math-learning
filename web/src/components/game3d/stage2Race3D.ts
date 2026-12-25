import type { SceneRenderState } from './types';
import {
  drawDynamicShadow,
  drawComboEvolutionAura,
  drawVictoryPortal3D,
  drawRpgHeroAvatar3D,
  type RpgHeroClass,
} from './fx3dHelpers';

interface RaceParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  color: string;
  shape: 'spark' | 'confetti' | 'flame';
  rot: number;
  vrot: number;
}

interface FloatingBanner {
  x: number;
  y: number;
  vy: number;
  text: string;
  color: string;
  glow: string;
  life: number;
  maxLife: number;
  scale: number;
}

const particles: RaceParticle[] = [];
const floatingBanners: FloatingBanner[] = [];
let lastEventSeq = -1;
let roadScroll = 0;
let smoothProgress = 0;
let initializedProgress = false;
let lastConfettiTime = 0;
let lastTrailTime = 0;

function clamp(v: number, min: number, max: number): number {
  return v < min ? min : v > max ? max : v;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function pushParticle(p: RaceParticle): void {
  if (particles.length >= 170) {
    particles.shift();
  }
  particles.push(p);
}

function pushFloatingBanner(b: FloatingBanner): void {
  if (floatingBanners.length >= 8) {
    floatingBanners.shift();
  }
  floatingBanners.push(b);
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  const rr = Math.min(r, w * 0.5, h * 0.5);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

function seedEventEffects(
  type: SceneRenderState['actionType'],
  heroX: number,
  heroY: number,
  width: number,
  height: number,
  combo: number,
  heroClass: RpgHeroClass,
  deltaText?: string
): void {
  const scaleFactor = clamp(Math.min(width, height) / 220, 0.65, 1.35);

  if (type === 'correct') {
    const colors =
      heroClass === 'mage'
        ? ['#e879f9', '#c084fc', '#38bdf8', '#a855f7', '#fae8ff']
        : heroClass === 'ranger'
        ? ['#a3e635', '#34d399', '#10b981', '#bef264', '#ecfccb']
        : ['#fde047', '#f59e0b', '#38bdf8', '#22d3ee', '#fef9c3'];
    for (let i = 0; i < 24; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      pushParticle({
        x: heroX + side * (8 + Math.random() * 14) * scaleFactor,
        y: heroY + (Math.random() - 0.3) * 10 * scaleFactor,
        vx: side * (30 + Math.random() * 95) * scaleFactor,
        vy: (20 + Math.random() * 70) * scaleFactor,
        size: (2.6 + Math.random() * 3.8) * scaleFactor,
        life: 0,
        maxLife: 0.45 + Math.random() * 0.35,
        color: colors[i % colors.length],
        shape: i % 3 === 0 ? 'flame' : 'spark',
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 10,
      });
    }
    const label =
      deltaText ||
      (combo >= 2 ? `NITRO! +Combo x${combo}` : 'NITRO!');
    const bannerGlow =
      heroClass === 'mage'
        ? '#c026d3'
        : heroClass === 'ranger'
        ? '#10b981'
        : '#06b6d4';
    pushFloatingBanner({
      x: heroX,
      y: heroY - 38 * scaleFactor,
      vy: -38 * scaleFactor,
      text: label,
      color: '#fef08a',
      glow: bannerGlow,
      life: 0,
      maxLife: 1.05,
      scale: scaleFactor,
    });
  } else if (type === 'wrong') {
    const colors = ['#ef4444', '#f97316', '#fb923c', '#fde047', '#fb7185'];
    for (let i = 0; i < 26; i++) {
      const ang = -Math.PI * 0.9 + Math.random() * Math.PI * 0.8;
      const spd = (55 + Math.random() * 130) * scaleFactor;
      pushParticle({
        x: heroX + (Math.random() - 0.5) * 24 * scaleFactor,
        y: heroY - 8 * scaleFactor,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 20 * scaleFactor,
        size: (2.5 + Math.random() * 3.6) * scaleFactor,
        life: 0,
        maxLife: 0.42 + Math.random() * 0.35,
        color: colors[i % colors.length],
        shape: 'spark',
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 14,
      });
    }
    pushFloatingBanner({
      x: heroX,
      y: heroY - 34 * scaleFactor,
      vy: -26 * scaleFactor,
      text: deltaText || 'VA CHẠM!',
      color: '#fecdd3',
      glow: '#ef4444',
      life: 0,
      maxLife: 1.05,
      scale: scaleFactor,
    });
  } else if (type === 'victory') {
    spawnConfettiBurst(width * 0.5, height * 0.42, scaleFactor);
    pushFloatingBanner({
      x: width * 0.5,
      y: height * 0.36,
      vy: -20 * scaleFactor,
      text: deltaText || 'VỀ ĐÍCH!',
      color: '#fef08a',
      glow: '#ec4899',
      life: 0,
      maxLife: 1.6,
      scale: scaleFactor * 1.15,
    });
  }
}

function emitMountTrail(
  heroX: number,
  mountY: number,
  mountW: number,
  heroClass: RpgHeroClass,
  isNitro: boolean
): void {
  const s = clamp(mountW / 90, 0.65, 1.3);
  if (heroClass === 'knight') {
    // Twin golden-blue thruster sparks
    for (const side of [-1, 1]) {
      pushParticle({
        x: heroX + side * mountW * 0.2 + (Math.random() - 0.5) * 4,
        y: mountY + mountW * 0.08,
        vx: side * (6 + Math.random() * 14) * s,
        vy: (isNitro ? 95 : 46) * s + Math.random() * 24,
        size: (isNitro ? 2.8 : 2.0) * s,
        life: 0,
        maxLife: isNitro ? 0.32 : 0.24,
        color: Math.random() > 0.45 ? '#fde047' : '#38bdf8',
        shape: Math.random() > 0.5 ? 'spark' : 'flame',
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 8,
      });
    }
  } else if (heroClass === 'mage') {
    // Orbiting violet-cyan stardust trail
    const ang = Math.random() * Math.PI * 2;
    pushParticle({
      x: heroX + Math.cos(ang) * mountW * 0.42,
      y: mountY + Math.sin(ang) * mountW * 0.13,
      vx: (Math.random() - 0.5) * 26 * s,
      vy: (isNitro ? 72 : 34) * s,
      size: (isNitro ? 2.9 : 2.1) * s,
      life: 0,
      maxLife: isNitro ? 0.42 : 0.32,
      color: Math.random() > 0.45 ? '#e879f9' : '#67e8f9',
      shape: 'flame',
      rot: 0,
      vrot: 0,
    });
  } else {
    // Emerald-lime aero slipstream sparks
    for (const side of [-1, 1]) {
      pushParticle({
        x: heroX + side * mountW * 0.34,
        y: mountY + mountW * 0.05,
        vx: side * (12 + Math.random() * 16) * s,
        vy: (isNitro ? 105 : 52) * s,
        size: (isNitro ? 2.6 : 1.9) * s,
        life: 0,
        maxLife: isNitro ? 0.3 : 0.22,
        color: Math.random() > 0.45 ? '#a3e635' : '#34d399',
        shape: 'spark',
        rot: Math.PI * 0.5,
        vrot: 0,
      });
    }
  }
}

function spawnConfettiBurst(cx: number, cy: number, scaleFactor: number): void {
  const colors = ['#ec4899', '#22d3ee', '#fde047', '#34d399', '#a855f7', '#fb923c'];
  for (let i = 0; i < 28; i++) {
    const ang = (Math.PI * 2 * i) / 28 + (Math.random() - 0.5) * 0.3;
    const spd = (55 + Math.random() * 130) * scaleFactor;
    pushParticle({
      x: cx + (Math.random() - 0.5) * 30,
      y: cy + (Math.random() - 0.5) * 14,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd - 45 * scaleFactor,
      size: (3 + Math.random() * 4) * scaleFactor,
      life: 0,
      maxLife: 0.9 + Math.random() * 0.6,
      color: colors[i % colors.length],
      shape: 'confetti',
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 12,
    });
  }
}

function drawSynthwaveSkyAndSun(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  horizonY: number,
  time: number,
  parallaxX: number,
  parallaxY: number
): void {
  // Vibrant Outrun sunset sky
  const skyGrad = ctx.createLinearGradient(0, 0, 0, horizonY);
  skyGrad.addColorStop(0, '#09041e');
  skyGrad.addColorStop(0.4, '#240a47');
  skyGrad.addColorStop(0.75, '#7e1758');
  skyGrad.addColorStop(1, '#f43f5e');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(-24, -24, width + 48, horizonY + 28);

  // Lower dark cyber terrain base
  const groundGrad = ctx.createLinearGradient(0, horizonY, 0, height);
  groundGrad.addColorStop(0, '#1e0836');
  groundGrad.addColorStop(0.35, '#120624');
  groundGrad.addColorStop(1, '#070312');
  ctx.fillStyle = groundGrad;
  ctx.fillRect(-24, horizonY, width + 48, height - horizonY + 28);

  // Subtle stars in upper purple sky with gentle far parallax
  ctx.fillStyle = 'rgba(254, 240, 138, 0.55)';
  for (let i = 0; i < 24; i++) {
    const sx = ((Math.sin(i * 91.7) * 0.5 + 0.5) * width) - parallaxX * 7;
    const sy = ((Math.cos(i * 47.3) * 0.5 + 0.5) * horizonY * 0.58) - parallaxY * 4;
    const r = 0.7 + (i % 3) * 0.45;
    ctx.globalAlpha = 0.35 + 0.45 * Math.sin(time * 2.2 + i);
    ctx.beginPath();
    ctx.arc(sx, sy, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Striped glowing Outrun sun sitting on the horizon with depth parallax
  const sunX = width * 0.5 + parallaxX * width * 0.025;
  const sunR = clamp(Math.min(width * 0.14, horizonY * 0.68), 22, 74);
  const sunY = horizonY - sunR * 0.22 + parallaxY * height * 0.014;

  // Sun outer bloom
  const bloom = ctx.createRadialGradient(sunX, sunY, sunR * 0.3, sunX, sunY, sunR * 2.4);
  bloom.addColorStop(0, 'rgba(253, 224, 71, 0.45)');
  bloom.addColorStop(0.45, 'rgba(244, 63, 94, 0.26)');
  bloom.addColorStop(1, 'rgba(244, 63, 94, 0)');
  ctx.fillStyle = bloom;
  ctx.beginPath();
  ctx.arc(sunX, sunY, sunR * 2.4, 0, Math.PI * 2);
  ctx.fill();

  // Clip sun above horizon & draw striped horizontal slices
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, width, horizonY);
  ctx.clip();

  const sunGrad = ctx.createLinearGradient(sunX, sunY - sunR, sunX, sunY + sunR);
  sunGrad.addColorStop(0, '#fef08a');
  sunGrad.addColorStop(0.42, '#fb923c');
  sunGrad.addColorStop(0.78, '#f43f5e');
  sunGrad.addColorStop(1, '#c026d3');

  ctx.beginPath();
  ctx.arc(sunX, sunY, sunR, 0, Math.PI * 2);
  ctx.clip();

  ctx.fillStyle = sunGrad;
  ctx.fillRect(sunX - sunR, sunY - sunR, sunR * 2, sunR * 2);

  // Classic synthwave scanline cutouts across lower half of sun
  ctx.fillStyle = '#3b0c4f';
  const stripeStart = sunY + sunR * 0.02;
  const scrollPhase = (time * 0.35) % 1;
  for (let s = 0; s < 6; s++) {
    const t = (s + scrollPhase * 0.4) / 6;
    const sy = stripeStart + t * sunR * 0.92;
    const sh = Math.max(1.2, sunR * (0.028 + t * 0.068));
    ctx.fillRect(sunX - sunR, sy, sunR * 2, sh);
  }
  ctx.restore();
}

function drawNeonGridHills(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  horizonY: number,
  vpX: number,
  scroll: number,
  parallaxX: number
): void {
  const cx = vpX;

  // Perspective neon grid flanking the highway
  ctx.save();
  ctx.strokeStyle = 'rgba(192, 38, 211, 0.36)';
  ctx.lineWidth = 1;

  // Horizontal perspective grid lines on terrain
  const numRows = 10;
  for (let i = 0; i < numRows; i++) {
    const raw = ((i / numRows) + (scroll % 1) / numRows) % 1;
    const p = raw * raw; // perspective foreshortening
    const y = lerp(horizonY, height, p);
    ctx.strokeStyle = `rgba(217, 70, 239, ${(0.12 + p * 0.32).toFixed(3)})`;
    ctx.beginPath();
    ctx.moveTo(-24, y);
    ctx.lineTo(width + 24, y);
    ctx.stroke();
  }

  // Radial perspective terrain lines outside road
  for (let k = -6; k <= 6; k++) {
    if (k === 0) continue;
    const bottomX = width * 0.5 + k * width * 0.24 - parallaxX * 10;
    ctx.strokeStyle = 'rgba(168, 85, 247, 0.22)';
    ctx.beginPath();
    ctx.moveTo(cx + k * width * 0.03, horizonY);
    ctx.lineTo(bottomX, height);
    ctx.stroke();
  }

  // Far distant mountain silhouettes (slower parallax layer)
  const farShift = parallaxX * 9;
  const drawFarRange = (side: -1 | 1) => {
    const peaks = [0.05, 0.16, 0.27, 0.38];
    const heights = [0.34, 0.44, 0.3, 0.14];
    ctx.beginPath();
    if (side === -1) {
      ctx.moveTo(-24, horizonY);
      for (let i = 0; i < peaks.length; i++) {
        ctx.lineTo(width * peaks[i] + farShift, horizonY - horizonY * heights[i]);
      }
      ctx.lineTo(width * 0.48 + farShift, horizonY);
    } else {
      ctx.moveTo(width + 24, horizonY);
      for (let i = 0; i < peaks.length; i++) {
        ctx.lineTo(width * (1 - peaks[i]) + farShift, horizonY - horizonY * heights[i]);
      }
      ctx.lineTo(width * 0.52 + farShift, horizonY);
    }
    ctx.closePath();
    ctx.fillStyle = 'rgba(24, 10, 54, 0.72)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(192, 38, 211, 0.32)';
    ctx.lineWidth = 1;
    ctx.stroke();
  };
  drawFarRange(-1);
  drawFarRange(1);

  // Near left & right jagged wireframe synthwave mountain silhouettes (stronger parallax layer)
  const nearShift = parallaxX * 19;
  const drawRange = (side: -1 | 1) => {
    const peaks = [0.02, 0.12, 0.22, 0.32, 0.42];
    const heights = [0.22, 0.34, 0.25, 0.16, 0.04];

    ctx.beginPath();
    if (side === -1) {
      ctx.moveTo(-24, horizonY);
      for (let i = 0; i < peaks.length; i++) {
        ctx.lineTo(width * peaks[i] + nearShift, horizonY - horizonY * heights[i]);
      }
      ctx.lineTo(width * 0.46 + nearShift, horizonY);
    } else {
      ctx.moveTo(width + 24, horizonY);
      for (let i = 0; i < peaks.length; i++) {
        ctx.lineTo(width * (1 - peaks[i]) + nearShift, horizonY - horizonY * heights[i]);
      }
      ctx.lineTo(width * 0.54 + nearShift, horizonY);
    }
    ctx.closePath();

    const mGrad = ctx.createLinearGradient(0, horizonY * 0.65, 0, horizonY);
    mGrad.addColorStop(0, '#1e1042');
    mGrad.addColorStop(1, '#0c051e');
    ctx.fillStyle = mGrad;
    ctx.fill();

    ctx.strokeStyle = 'rgba(34, 211, 238, 0.65)';
    ctx.lineWidth = 1.3;
    ctx.stroke();
  };

  drawRange(-1);
  drawRange(1);

  // Horizon neon laser line
  ctx.strokeStyle = 'rgba(244, 63, 94, 0.85)';
  ctx.shadowColor = '#f43f5e';
  ctx.shadowBlur = 10;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(-24, horizonY);
  ctx.lineTo(width + 24, horizonY);
  ctx.stroke();
  ctx.restore();
}

function roadXAt(cx: number, halfWidthAtY: number, laneNorm: number): number {
  return cx + halfWidthAtY * laneNorm;
}

function drawHighway(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  horizonY: number,
  vpX: number,
  scroll: number,
  isNitro: boolean
): { topHalfW: number; botHalfW: number } {
  const botCx = width * 0.5;
  const topHalfW = Math.max(12, width * 0.045);
  const botHalfW = Math.min(width * 0.44, height * 1.15);

  // Asphalt road trapezoid
  const roadGrad = ctx.createLinearGradient(0, horizonY, 0, height);
  roadGrad.addColorStop(0, '#180c2e');
  roadGrad.addColorStop(0.45, '#110a22');
  roadGrad.addColorStop(1, '#090616');

  ctx.beginPath();
  ctx.moveTo(vpX - topHalfW, horizonY);
  ctx.lineTo(vpX + topHalfW, horizonY);
  ctx.lineTo(botCx + botHalfW, height);
  ctx.lineTo(botCx - botHalfW, height);
  ctx.closePath();
  ctx.fillStyle = roadGrad;
  ctx.fill();

  // Volumetric glowing road reflections (wet cyber-asphalt sunset & neon rail reflections)
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const sheen = ctx.createLinearGradient(0, horizonY, 0, height);
  sheen.addColorStop(0, 'rgba(244, 63, 94, 0.34)');
  sheen.addColorStop(0.32, 'rgba(251, 146, 60, 0.14)');
  sheen.addColorStop(0.65, isNitro ? 'rgba(34, 211, 238, 0.16)' : 'rgba(34, 211, 238, 0.08)');
  sheen.addColorStop(1, 'rgba(34, 211, 238, 0)');
  ctx.beginPath();
  ctx.moveTo(vpX - topHalfW * 0.52, horizonY);
  ctx.lineTo(vpX + topHalfW * 0.52, horizonY);
  ctx.lineTo(botCx + botHalfW * 0.36, height);
  ctx.lineTo(botCx - botHalfW * 0.36, height);
  ctx.closePath();
  ctx.fillStyle = sheen;
  ctx.fill();

  // Inner edge neon-magenta & cyan wet asphalt reflections
  for (const side of [-1, 1]) {
    const edgeRefl = ctx.createLinearGradient(0, horizonY, 0, height);
    edgeRefl.addColorStop(0, 'rgba(236, 72, 153, 0.18)');
    edgeRefl.addColorStop(0.6, 'rgba(34, 211, 238, 0.12)');
    edgeRefl.addColorStop(1, 'rgba(236, 72, 153, 0.03)');
    ctx.beginPath();
    ctx.moveTo(vpX + side * topHalfW * 0.92, horizonY);
    ctx.lineTo(vpX + side * topHalfW * 0.62, horizonY);
    ctx.lineTo(botCx + side * botHalfW * 0.68, height);
    ctx.lineTo(botCx + side * botHalfW * 0.94, height);
    ctx.closePath();
    ctx.fillStyle = edgeRefl;
    ctx.fill();
  }
  ctx.restore();

  // Scrolling dashed lane dividers (3-lane cyber highway)
  const segCount = 9;
  const frac = scroll % 1;
  ctx.save();
  for (let i = 0; i < segCount; i++) {
    const t0 = clamp((i + frac) / segCount, 0, 1);
    const t1 = clamp((i + frac + 0.48) / segCount, 0, 1);
    const p0 = t0 * t0;
    const p1 = t1 * t1;
    const y0 = lerp(horizonY, height, p0);
    const y1 = lerp(horizonY, height, p1);
    const cx0 = lerp(vpX, botCx, p0);
    const cx1 = lerp(vpX, botCx, p1);
    const hw0 = lerp(topHalfW, botHalfW, p0);
    const hw1 = lerp(topHalfW, botHalfW, p1);

    for (const lane of [-0.33, 0.33]) {
      ctx.strokeStyle = isNitro
        ? `rgba(103, 232, 249, ${(0.35 + p1 * 0.65).toFixed(3)})`
        : `rgba(56, 189, 248, ${(0.25 + p1 * 0.6).toFixed(3)})`;
      ctx.lineWidth = Math.max(1, 1 + p1 * 2.5);
      ctx.beginPath();
      ctx.moveTo(roadXAt(cx0, hw0, lane), y0);
      ctx.lineTo(roadXAt(cx1, hw1, lane), y1);
      ctx.stroke();
    }
  }

  // Glowing neon side rails (magenta outer + cyan inner curb)
  for (const side of [-1, 1]) {
    ctx.strokeStyle = '#ec4899';
    ctx.shadowColor = '#ec4899';
    ctx.shadowBlur = isNitro ? 14 : 9;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(vpX + side * topHalfW, horizonY);
    ctx.lineTo(botCx + side * botHalfW, height);
    ctx.stroke();

    ctx.shadowBlur = 6;
    ctx.strokeStyle = '#22d3ee';
    ctx.shadowColor = '#22d3ee';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(vpX + side * topHalfW * 0.88, horizonY);
    ctx.lineTo(botCx + side * botHalfW * 0.93, height);
    ctx.stroke();
  }

  // Rushing neon roadside pylons
  ctx.shadowBlur = 0;
  for (let i = 0; i < 6; i++) {
    const raw = ((i + frac) / 6) % 1;
    const p = raw * raw * raw;
    if (p < 0.02) continue;
    const y = lerp(horizonY, height, p);
    const rowCx = lerp(vpX, botCx, p);
    const hw = lerp(topHalfW, botHalfW, p);
    const postH = lerp(4, height * 0.16, p);
    const postW = Math.max(1.5, 1.5 + p * 3);

    for (const side of [-1, 1]) {
      const px = rowCx + side * (hw + 6 + p * 18);
      ctx.fillStyle = `rgba(236, 72, 153, ${(0.25 + p * 0.7).toFixed(3)})`;
      ctx.fillRect(px - postW * 0.5, y - postH, postW, postH);
      ctx.fillStyle = '#67e8f9';
      ctx.fillRect(px - postW * 0.65, y - postH, postW * 1.3, Math.max(2, postH * 0.18));
    }
  }

  ctx.restore();
  return { topHalfW, botHalfW };
}

function drawCheckeredFinishArch(
  ctx: CanvasRenderingContext2D,
  cx: number,
  horizonY: number,
  height: number,
  topHalfW: number,
  botHalfW: number,
  depthT: number,
  time: number,
  isVictory: boolean
): void {
  const p = depthT * depthT;
  const y = lerp(horizonY, height, p);
  const hw = lerp(topHalfW, botHalfW, p) * 1.08;
  const archH = lerp(14, height * 0.44, p);
  const pillarW = Math.max(3, hw * 0.09);
  const bannerH = Math.max(6, archH * 0.24);

  ctx.save();
  // Glowing arch pillars
  const pillarColor = isVictory ? '#fde047' : '#22d3ee';
  ctx.fillStyle = '#1e1b4b';
  ctx.strokeStyle = pillarColor;
  ctx.lineWidth = Math.max(1.2, 2.2 * p);
  ctx.shadowColor = pillarColor;
  ctx.shadowBlur = isVictory ? 14 : 8;

  ctx.fillRect(cx - hw - pillarW * 0.5, y - archH, pillarW, archH);
  ctx.strokeRect(cx - hw - pillarW * 0.5, y - archH, pillarW, archH);
  ctx.fillRect(cx + hw - pillarW * 0.5, y - archH, pillarW, archH);
  ctx.strokeRect(cx + hw - pillarW * 0.5, y - archH, pillarW, archH);

  // Checkered overhead banner
  const cols = 10;
  const rows = 2;
  const totalW = hw * 2;
  const cellW = totalW / cols;
  const cellH = bannerH / rows;
  const topY = y - archH;

  ctx.shadowBlur = isVictory ? 12 : 5;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const isWhite = (r + c) % 2 === 0;
      ctx.fillStyle = isWhite
        ? isVictory
          ? '#fef08a'
          : '#f8fafc'
        : '#0f172a';
      ctx.fillRect(cx - hw + c * cellW, topY + r * cellH, cellW + 0.5, cellH + 0.5);
    }
  }

  ctx.strokeStyle = isVictory
    ? `rgba(253, 224, 71, ${(0.75 + 0.25 * Math.sin(time * 8)).toFixed(2)})`
    : '#ec4899';
  ctx.lineWidth = Math.max(1.5, 2.5 * p);
  ctx.strokeRect(cx - hw, topY, totalW, bannerH);

  ctx.restore();
}

function drawLaserHurdle(
  ctx: CanvasRenderingContext2D,
  cx: number,
  horizonY: number,
  height: number,
  topHalfW: number,
  botHalfW: number,
  depthT: number,
  time: number,
  isImpact: boolean
): void {
  if (depthT <= 0.03 || depthT >= 1.12) return;
  const p = depthT * depthT;
  const y = lerp(horizonY, height, p);
  const hw = lerp(topHalfW, botHalfW, p) * 0.86;
  const hurdleH = lerp(6, height * 0.16, p);
  const postW = Math.max(2, hw * 0.08);

  ctx.save();
  const beamColor = isImpact ? '#ef4444' : '#f43f5e';
  const glowColor = isImpact ? '#fb923c' : '#ec4899';

  // Side emitter posts
  ctx.fillStyle = '#1e1b4b';
  ctx.strokeStyle = isImpact ? '#fde047' : '#22d3ee';
  ctx.lineWidth = Math.max(1, 1.8 * p);
  ctx.fillRect(cx - hw - postW * 0.5, y - hurdleH, postW, hurdleH);
  ctx.strokeRect(cx - hw - postW * 0.5, y - hurdleH, postW, hurdleH);
  ctx.fillRect(cx + hw - postW * 0.5, y - hurdleH, postW, hurdleH);
  ctx.strokeRect(cx + hw - postW * 0.5, y - hurdleH, postW, hurdleH);

  // Translucent laser energy barrier fill
  const barrierAlpha = isImpact ? 0.52 : 0.22 + 0.08 * Math.sin(time * 9);
  ctx.fillStyle = isImpact
    ? `rgba(239, 68, 68, ${barrierAlpha.toFixed(3)})`
    : `rgba(244, 63, 94, ${barrierAlpha.toFixed(3)})`;
  ctx.fillRect(cx - hw, y - hurdleH * 0.85, hw * 2, hurdleH * 0.68);

  // Twin glowing laser beams
  ctx.strokeStyle = beamColor;
  ctx.shadowColor = glowColor;
  ctx.shadowBlur = isImpact ? 18 : 10;
  ctx.lineWidth = Math.max(1.5, (isImpact ? 4.2 : 2.6) * p);
  for (const fracY of [0.28, 0.72]) {
    const by = y - hurdleH * fracY;
    ctx.beginPath();
    ctx.moveTo(cx - hw, by);
    ctx.lineTo(cx + hw, by);
    ctx.stroke();
  }

  // Bright core beam
  ctx.strokeStyle = '#fff1f2';
  ctx.lineWidth = Math.max(0.8, 1.1 * p);
  ctx.beginPath();
  ctx.moveTo(cx - hw, y - hurdleH * 0.72);
  ctx.lineTo(cx + hw, y - hurdleH * 0.72);
  ctx.stroke();

  ctx.restore();
}

interface CarClassTheme {
  trimIdle: string;
  trimNitro: string;
  spoilerStroke: string;
  canopyStroke: string;
  canopyTop: string;
  underglowIdle: string;
  underglowNitro: string;
  underglowFade: string;
  headlightRgba: string;
  flameMid: string;
  flameOuterNitro: string;
  flameOuterIdle: string;
  flameTipFade: string;
  emblemPrimary: string;
  emblemGlow: string;
  speedLineA: string;
  speedLineB: string;
}

function getCarClassTheme(heroClass: 'knight' | 'mage' | 'ranger' = 'knight'): CarClassTheme {
  if (heroClass === 'mage') {
    return {
      trimIdle: '#c084fc',
      trimNitro: '#f0abfc',
      spoilerStroke: '#e879f9',
      canopyStroke: 'rgba(232, 121, 249, 0.85)',
      canopyTop: '#d946ef',
      underglowIdle: 'rgba(168, 85, 247, 0.68)',
      underglowNitro: 'rgba(232, 121, 249, 0.9)',
      underglowFade: 'rgba(168, 85, 247, 0)',
      headlightRgba: 'rgba(216, 180, 254, 0.34)',
      flameMid: '#e879f9',
      flameOuterNitro: '#a855f7',
      flameOuterIdle: '#7e22ce',
      flameTipFade: 'rgba(192, 38, 211, 0)',
      emblemPrimary: '#f5d0fe',
      emblemGlow: '#d946ef',
      speedLineA: '232, 121, 249',
      speedLineB: '168, 85, 247',
    };
  }
  if (heroClass === 'ranger') {
    return {
      trimIdle: '#34d399',
      trimNitro: '#bef264',
      spoilerStroke: '#a3e635',
      canopyStroke: 'rgba(163, 230, 53, 0.85)',
      canopyTop: '#10b981',
      underglowIdle: 'rgba(16, 185, 129, 0.68)',
      underglowNitro: 'rgba(163, 230, 53, 0.88)',
      underglowFade: 'rgba(16, 185, 129, 0)',
      headlightRgba: 'rgba(163, 230, 53, 0.32)',
      flameMid: '#a3e635',
      flameOuterNitro: '#10b981',
      flameOuterIdle: '#059669',
      flameTipFade: 'rgba(16, 185, 129, 0)',
      emblemPrimary: '#ecfccb',
      emblemGlow: '#84cc16',
      speedLineA: '163, 230, 53',
      speedLineB: '52, 211, 153',
    };
  }
  // knight: gold-cyan
  return {
    trimIdle: '#38bdf8',
    trimNitro: '#fde047',
    spoilerStroke: '#facc15',
    canopyStroke: 'rgba(253, 224, 71, 0.85)',
    canopyTop: '#38bdf8',
    underglowIdle: 'rgba(34, 211, 238, 0.68)',
    underglowNitro: 'rgba(250, 204, 21, 0.88)',
    underglowFade: 'rgba(34, 211, 238, 0)',
    headlightRgba: 'rgba(103, 232, 249, 0.34)',
    flameMid: '#38bdf8',
    flameOuterNitro: '#facc15',
    flameOuterIdle: '#0284c7',
    flameTipFade: 'rgba(245, 158, 11, 0)',
    emblemPrimary: '#fef08a',
    emblemGlow: '#38bdf8',
    speedLineA: '253, 224, 71',
    speedLineB: '34, 211, 238',
  };
}

function drawKnightShieldHoverboard(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  mountW: number,
  mountH: number,
  time: number,
  isNitro: boolean,
  isWrong: boolean,
  actionAge: number
): void {
  const pulse = 0.5 + 0.5 * Math.sin(time * 7);
  ctx.save();
  ctx.translate(x, y);

  // Twin rear golden-blue thrusters & Nitro plasma jets
  for (const side of [-1, 1]) {
    const tx = side * mountW * 0.22;
    const ty = mountH * 0.24;
    const flameLen = isNitro
      ? mountH * (1.55 + 0.55 * Math.sin(time * 44 + side)) * (1 - actionAge * 0.42)
      : mountH * (0.45 + 0.14 * Math.sin(time * 24 + side));
    const flameW = isNitro ? mountW * 0.105 : mountW * 0.055;

    if (flameLen > 2) {
      const fGrad = ctx.createLinearGradient(tx, ty, tx, ty + flameLen);
      fGrad.addColorStop(0, '#ffffff');
      fGrad.addColorStop(0.28, '#fde047');
      fGrad.addColorStop(0.68, isNitro ? '#38bdf8' : '#0284c7');
      fGrad.addColorStop(1, 'rgba(34, 211, 238, 0)');
      ctx.fillStyle = fGrad;
      ctx.beginPath();
      ctx.moveTo(tx - flameW, ty);
      ctx.lineTo(tx + flameW, ty);
      ctx.lineTo(tx, ty + flameLen);
      ctx.closePath();
      ctx.fill();
    }

    // Metallic thruster pod nozzle
    ctx.fillStyle = '#0f172a';
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.ellipse(tx, ty - mountH * 0.04, mountW * 0.08, mountH * 0.14, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  // 3D beveled lower rim of Golden-Cyan Shield Hoverboard
  ctx.fillStyle = '#92400e';
  ctx.beginPath();
  ctx.moveTo(0, -mountH * 0.52);
  ctx.lineTo(mountW * 0.5, -mountH * 0.12);
  ctx.lineTo(mountW * 0.4, mountH * 0.36);
  ctx.lineTo(0, mountH * 0.48);
  ctx.lineTo(-mountW * 0.4, mountH * 0.36);
  ctx.lineTo(-mountW * 0.5, -mountH * 0.12);
  ctx.closePath();
  ctx.fill();

  // Top sculpted energy shield deck
  const deckGrad = ctx.createLinearGradient(0, -mountH * 0.56, 0, mountH * 0.36);
  deckGrad.addColorStop(0, isWrong ? '#fda4af' : '#fef08a');
  deckGrad.addColorStop(0.35, isWrong ? '#e11d48' : '#0284c7');
  deckGrad.addColorStop(0.8, '#1e3a8a');
  deckGrad.addColorStop(1, '#0f172a');

  ctx.beginPath();
  ctx.moveTo(0, -mountH * 0.58);
  ctx.lineTo(mountW * 0.48, -mountH * 0.18);
  ctx.lineTo(mountW * 0.38, mountH * 0.24);
  ctx.lineTo(0, mountH * 0.35);
  ctx.lineTo(-mountW * 0.38, mountH * 0.24);
  ctx.lineTo(-mountW * 0.48, -mountH * 0.18);
  ctx.closePath();
  ctx.fillStyle = deckGrad;
  ctx.fill();

  ctx.strokeStyle = isWrong ? '#fb7185' : isNitro ? '#fef08a' : '#fbbf24';
  ctx.shadowColor = isWrong ? '#ef4444' : '#38bdf8';
  ctx.shadowBlur = isNitro ? 14 : 8;
  ctx.lineWidth = 2;
  ctx.stroke();

  // Glowing cyan energy core inlay on board
  ctx.shadowBlur = 0;
  ctx.strokeStyle = `rgba(165, 243, 252, ${(0.65 + pulse * 0.3).toFixed(3)})`;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(0, -mountH * 0.38);
  ctx.lineTo(mountW * 0.28, -mountH * 0.08);
  ctx.lineTo(mountW * 0.21, mountH * 0.15);
  ctx.lineTo(0, mountH * 0.22);
  ctx.lineTo(-mountW * 0.21, mountH * 0.15);
  ctx.lineTo(-mountW * 0.28, -mountH * 0.08);
  ctx.closePath();
  ctx.stroke();

  ctx.restore();
}

function drawMageArcaneCircleMount(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  mountW: number,
  mountH: number,
  time: number,
  isNitro: boolean,
  isWrong: boolean,
  actionAge: number
): void {
  const rx = mountW * (isNitro ? 0.58 : 0.52);
  const ry = mountH * (isNitro ? 0.46 : 0.4);
  const pulse = 0.5 + 0.5 * Math.sin(time * 6.2);

  ctx.save();
  ctx.translate(x, y + mountH * 0.06);

  // Downward arcane thrust plume on Nitro
  if (isNitro) {
    const jetLen = mountH * (1.4 + 0.35 * Math.sin(time * 36)) * (1 - actionAge * 0.45);
    if (jetLen > 2) {
      const jGrad = ctx.createLinearGradient(0, 0, 0, jetLen);
      jGrad.addColorStop(0, 'rgba(240, 171, 252, 0.85)');
      jGrad.addColorStop(0.5, 'rgba(56, 189, 248, 0.45)');
      jGrad.addColorStop(1, 'rgba(168, 85, 247, 0)');
      ctx.fillStyle = jGrad;
      ctx.beginPath();
      ctx.moveTo(-rx * 0.55, 0);
      ctx.lineTo(rx * 0.55, 0);
      ctx.lineTo(0, jetLen);
      ctx.closePath();
      ctx.fill();
    }
  }

  // Translucent arcane platform fill
  const discGrad = ctx.createRadialGradient(0, 0, rx * 0.1, 0, 0, rx);
  discGrad.addColorStop(0, isWrong ? 'rgba(244, 63, 94, 0.48)' : 'rgba(103, 232, 249, 0.45)');
  discGrad.addColorStop(0.55, isWrong ? 'rgba(190, 18, 60, 0.3)' : 'rgba(168, 85, 247, 0.32)');
  discGrad.addColorStop(1, 'rgba(88, 28, 135, 0)');
  ctx.fillStyle = discGrad;
  ctx.beginPath();
  ctx.ellipse(0, 0, rx * 1.08, ry * 1.08, 0, 0, Math.PI * 2);
  ctx.fill();

  // Outer spinning violet-magenta ring
  ctx.save();
  ctx.scale(1, ry / Math.max(1, rx));
  ctx.rotate(time * (isNitro ? 4.4 : 2.1));

  ctx.strokeStyle = isWrong ? '#fb7185' : isNitro ? '#f0abfc' : '#c084fc';
  ctx.shadowColor = isWrong ? '#ef4444' : '#d946ef';
  ctx.shadowBlur = isNitro ? 14 : 9;
  ctx.lineWidth = 2.6;
  ctx.setLineDash([rx * 0.42, rx * 0.16]);
  ctx.beginPath();
  ctx.arc(0, 0, rx, 0, Math.PI * 2);
  ctx.stroke();

  // Inner counter-spinning cyan magic sigil (6-point star)
  ctx.rotate(-time * (isNitro ? 7.6 : 3.8));
  ctx.setLineDash([]);
  ctx.strokeStyle = isWrong ? '#fda4af' : '#67e8f9';
  ctx.shadowColor = '#22d3ee';
  ctx.shadowBlur = 8;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(0, 0, rx * 0.72, 0, Math.PI * 2);
  ctx.stroke();

  for (let tri = 0; tri < 2; tri++) {
    const offset = tri * (Math.PI / 3);
    ctx.beginPath();
    for (let v = 0; v < 3; v++) {
      const a = offset + (v * Math.PI * 2) / 3;
      const px = Math.cos(a) * rx * 0.68;
      const py = Math.sin(a) * rx * 0.68;
      if (v === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.stroke();
  }
  ctx.restore();

  // 6 orbiting glowing arcane runes around the perimeter
  for (let i = 0; i < 6; i++) {
    const a = time * (isNitro ? 4.2 : 2.2) + (i * Math.PI * 2) / 6;
    const gx = Math.cos(a) * rx * 1.06;
    const gy = Math.sin(a) * ry * 1.06;
    const depth = 0.65 + 0.45 * ((Math.sin(a) + 1) * 0.5);
    const rSize = (2.6 + pulse * 0.9) * depth;

    ctx.fillStyle = i % 2 === 0 ? '#fae8ff' : '#67e8f9';
    ctx.beginPath();
    ctx.moveTo(gx, gy - rSize * 1.3);
    ctx.lineTo(gx + rSize, gy);
    ctx.lineTo(gx, gy + rSize * 1.3);
    ctx.lineTo(gx - rSize, gy);
    ctx.closePath();
    ctx.fill();
  }

  ctx.restore();
}

function drawRangerWindSkisMount(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  mountW: number,
  mountH: number,
  time: number,
  isNitro: boolean,
  isWrong: boolean,
  actionAge: number
): void {
  const wingPulse = Math.sin(time * (isNitro ? 14 : 6.5)) * 0.08;
  ctx.save();
  ctx.translate(x, y);

  // Swept-back translucent Emerald-Lime Energy Wind Wings + aerodynamic slipstream ribbons
  for (const side of [-1, 1] as const) {
    ctx.save();
    ctx.scale(side, 1);

    // Aerodynamic neon slipstream ribbon trailing behind each wingtip
    const ribbonLen = mountH * (isNitro ? 1.85 : 1.05);
    const wave = Math.sin(time * 16 + side) * mountW * 0.06;
    ctx.strokeStyle = isWrong
      ? 'rgba(251, 113, 133, 0.72)'
      : isNitro
      ? 'rgba(190, 242, 100, 0.88)'
      : 'rgba(52, 211, 153, 0.68)';
    ctx.lineWidth = isNitro ? 2.6 : 1.8;
    ctx.beginPath();
    ctx.moveTo(mountW * 0.54, -mountH * 0.08);
    ctx.bezierCurveTo(
      mountW * 0.66 + wave,
      mountH * 0.45,
      mountW * 0.44 - wave,
      mountH * 0.95,
      mountW * 0.52 + wave * 0.5,
      ribbonLen
    );
    ctx.stroke();

    // Energy wind wing blade
    ctx.rotate(wingPulse);
    const wingGrad = ctx.createLinearGradient(mountW * 0.14, 0, mountW * 0.66, -mountH * 0.32);
    wingGrad.addColorStop(0, isWrong ? 'rgba(244, 63, 94, 0.8)' : 'rgba(163, 230, 53, 0.82)');
    wingGrad.addColorStop(0.55, isWrong ? 'rgba(225, 29, 72, 0.45)' : 'rgba(16, 185, 129, 0.55)');
    wingGrad.addColorStop(1, 'rgba(16, 185, 129, 0.05)');
    ctx.fillStyle = wingGrad;
    ctx.beginPath();
    ctx.moveTo(mountW * 0.16, mountH * 0.1);
    ctx.quadraticCurveTo(mountW * 0.46, -mountH * 0.42, mountW * 0.68, -mountH * 0.2);
    ctx.quadraticCurveTo(mountW * 0.48, mountH * 0.14, mountW * 0.18, mountH * 0.24);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = isWrong ? '#fda4af' : '#bef264';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Sleek 3D Aero-Ski blade under each foot
    const skiX = mountW * 0.2;
    const skiGrad = ctx.createLinearGradient(skiX, -mountH * 0.55, skiX, mountH * 0.42);
    skiGrad.addColorStop(0, '#ecfccb');
    skiGrad.addColorStop(0.35, '#10b981');
    skiGrad.addColorStop(1, '#064e3b');
    ctx.fillStyle = skiGrad;
    ctx.beginPath();
    ctx.moveTo(skiX - mountW * 0.05, -mountH * 0.54);
    ctx.lineTo(skiX + mountW * 0.06, -mountH * 0.34);
    ctx.lineTo(skiX + mountW * 0.08, mountH * 0.34);
    ctx.lineTo(skiX - mountW * 0.07, mountH * 0.38);
    ctx.lineTo(skiX - mountW * 0.09, -mountH * 0.34);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = isWrong ? '#fb7185' : isNitro ? '#d9f99d' : '#34d399';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Nitro emerald-lime jet under ski tail
    const jetLen = isNitro
      ? mountH * (1.35 + 0.4 * Math.sin(time * 40 + side)) * (1 - actionAge * 0.42)
      : mountH * 0.35;
    if (jetLen > 2) {
      const jGrad = ctx.createLinearGradient(skiX, mountH * 0.32, skiX, mountH * 0.32 + jetLen);
      jGrad.addColorStop(0, '#ffffff');
      jGrad.addColorStop(0.35, '#a3e635');
      jGrad.addColorStop(1, 'rgba(16, 185, 129, 0)');
      ctx.fillStyle = jGrad;
      ctx.beginPath();
      ctx.moveTo(skiX - mountW * 0.06, mountH * 0.32);
      ctx.lineTo(skiX + mountW * 0.06, mountH * 0.32);
      ctx.lineTo(skiX, mountH * 0.32 + jetLen);
      ctx.closePath();
      ctx.fill();
    }

    ctx.restore();
  }

  ctx.restore();
}

function drawHeroEnergySurfer(
  ctx: CanvasRenderingContext2D,
  heroX: number,
  groundY: number,
  mountW: number,
  vaultY: number,
  vaultNorm: number,
  joltY: number,
  swayLean: number,
  time: number,
  actionType: SceneRenderState['actionType'],
  actionAge: number,
  combo: number,
  heroClass: RpgHeroClass = 'knight'
): void {
  const isNitro = actionType === 'correct' && actionAge < 0.85;
  const isWrong = actionType === 'wrong' && actionAge < 0.75;
  const mountH = mountW * 0.42;
  const hoverBob = Math.sin(time * 4.8) * (mountW * 0.032) + (isNitro ? mountW * 0.035 : 0);
  const x = heroX;
  const mountY = groundY - vaultY + joltY - hoverBob;
  const heroR = clamp(mountW * 0.35, 17, 42);
  const heroY = mountY - heroR * 0.92;
  const theme = getCarClassTheme(heroClass);

  ctx.save();

  // Forward volumetric energy beam onto corridor floor
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const coneLen = mountW * 1.1;
  const coneGrad = ctx.createLinearGradient(x, mountY - mountH * 0.25, x, mountY - coneLen);
  coneGrad.addColorStop(0, isWrong ? 'rgba(251, 113, 133, 0.34)' : theme.headlightRgba);
  coneGrad.addColorStop(1, 'rgba(103, 232, 249, 0)');
  ctx.fillStyle = coneGrad;
  ctx.beginPath();
  ctx.moveTo(x - mountW * 0.24, mountY - mountH * 0.2);
  ctx.lineTo(x + mountW * 0.24, mountY - mountH * 0.2);
  ctx.lineTo(x + mountW * 0.48, mountY - coneLen);
  ctx.lineTo(x - mountW * 0.48, mountY - coneLen);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Crisp 3D dynamic contact shadow on asphalt (shrinks dynamically with vault height!)
  const totalHeight = Math.max(0, vaultY + hoverBob);
  const shadowScale = clamp(1 - totalHeight / (mountW * 0.78), 0.34, 1);
  drawDynamicShadow(
    ctx,
    x,
    groundY + mountH * 0.1,
    mountW * 0.6 * shadowScale,
    mountH * 0.24 * shadowScale,
    0.72 * shadowScale
  );

  // Class-themed neon underglow on corridor surface
  const underGrad = ctx.createRadialGradient(
    x,
    groundY + mountH * 0.05,
    mountW * 0.08,
    x,
    groundY + mountH * 0.05,
    mountW * 0.66 * shadowScale
  );
  underGrad.addColorStop(
    0,
    isWrong
      ? 'rgba(239, 68, 68, 0.75)'
      : isNitro
      ? theme.underglowNitro
      : theme.underglowIdle
  );
  underGrad.addColorStop(1, theme.underglowFade);
  ctx.fillStyle = underGrad;
  ctx.beginPath();
  ctx.ellipse(
    x,
    groundY + mountH * 0.06,
    mountW * 0.66 * shadowScale,
    mountH * 0.3 * shadowScale,
    0,
    0,
    Math.PI * 2
  );
  ctx.fill();

  // Combo Evolution Aura behind hero when combo >= 3 / >= 5
  if (combo >= 3) {
    drawComboEvolutionAura(ctx, x, heroY, heroR * 1.48, combo, time);
  }

  // Apply gentle banking lean & vault lift scale to mount + hero together
  ctx.save();
  ctx.translate(x, mountY);
  ctx.rotate(swayLean);
  const vaultScale = 1 + vaultNorm * 0.08;
  ctx.scale(vaultScale, vaultScale);

  // 1. Class-specific 3D Energy Mount / Hovercraft
  if (heroClass === 'mage') {
    drawMageArcaneCircleMount(ctx, 0, 0, mountW, mountH, time, isNitro, isWrong, actionAge);
  } else if (heroClass === 'ranger') {
    drawRangerWindSkisMount(ctx, 0, 0, mountW, mountH, time, isNitro, isWrong, actionAge);
  } else {
    drawKnightShieldHoverboard(ctx, 0, 0, mountW, mountH, time, isNitro, isWrong, actionAge);
  }

  // 2. Chosen 3D RPG Hero standing atop the energy mount
  drawRpgHeroAvatar3D(ctx, 0, -heroR * 0.92, heroR, heroClass, time, actionType, actionAge);

  ctx.restore();

  // Crimson laser-barrier impact flash ring on wrong
  if (isWrong) {
    const wt = clamp(actionAge / 0.75, 0, 1);
    ctx.strokeStyle = `rgba(239, 68, 68, ${(1 - wt).toFixed(3)})`;
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.ellipse(
      x,
      mountY - heroR * 0.45,
      mountW * (0.48 + wt * 0.48),
      mountH * (0.55 + wt * 0.46),
      0,
      0,
      Math.PI * 2
    );
    ctx.stroke();
  }

  ctx.restore();
}

function drawNitroSpeedLines(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  horizonY: number,
  time: number,
  intensity: number,
  heroClass: 'knight' | 'mage' | 'ranger' = 'knight'
): void {
  if (intensity <= 0.02) return;
  const cx = width * 0.5;
  const maxR = Math.hypot(width, height) * 0.65;
  const theme = getCarClassTheme(heroClass);

  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const count = 18;
  for (let i = 0; i < count; i++) {
    const ang = (Math.PI * 2 * i) / count + Math.sin(i * 13.7) * 0.14;
    const phase = ((time * 4.5 + i * 0.37) % 1);
    const r0 = maxR * (0.28 + phase * 0.38);
    const r1 = r0 + maxR * (0.18 + intensity * 0.16);
    ctx.strokeStyle =
      i % 3 === 0
        ? `rgba(${theme.speedLineA}, ${(intensity * 0.55).toFixed(3)})`
        : `rgba(${theme.speedLineB}, ${(intensity * 0.62).toFixed(3)})`;
    ctx.lineWidth = 1.4 + intensity * 1.4;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(ang) * r0, horizonY + Math.sin(ang) * r0);
    ctx.lineTo(cx + Math.cos(ang) * r1, horizonY + Math.sin(ang) * r1);
    ctx.stroke();
  }
  ctx.restore();
}

function updateAndDrawParticles(ctx: CanvasRenderingContext2D, dt: number): void {
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.life += dt;
    if (p.life >= p.maxLife) {
      particles.splice(i, 1);
      continue;
    }
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    if (p.shape === 'confetti') {
      p.vy += 110 * dt;
    } else if (p.shape === 'spark') {
      p.vy += 170 * dt;
    }
    p.rot += p.vrot * dt;

    const alpha = clamp(1 - p.life / p.maxLife, 0, 1);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.fillStyle = p.color;

    if (p.shape === 'confetti') {
      ctx.fillRect(-p.size * 0.7, -p.size * 0.35, p.size * 1.4, p.size * 0.7);
    } else if (p.shape === 'flame') {
      ctx.beginPath();
      ctx.arc(0, 0, p.size * 0.85, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillRect(-p.size, -p.size * 0.28, p.size * 2, p.size * 0.56);
    }
    ctx.restore();
  }

  for (let i = floatingBanners.length - 1; i >= 0; i--) {
    const b = floatingBanners[i];
    b.life += dt;
    if (b.life >= b.maxLife) {
      floatingBanners.splice(i, 1);
      continue;
    }
    b.y += b.vy * dt;
    b.vy *= Math.pow(0.22, dt);

    const t = b.life / b.maxLife;
    const alpha = t < 0.16 ? t / 0.16 : clamp(1 - (t - 0.16) / 0.84, 0, 1);
    const fontSize = Math.round(13.5 * b.scale);

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.font = `800 italic ${fontSize}px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = b.glow;
    ctx.shadowBlur = 12;
    ctx.fillStyle = b.color;
    ctx.fillText(b.text, b.x, b.y);
    ctx.restore();
  }
}

function drawHudPillsAndProgress(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  props: SceneRenderState['props'],
  progress: number,
  isNitro: boolean
): void {
  const compact = height < 165 || width < 380;
  const padX = compact ? 8 : 12;
  const padY = compact ? 7 : 10;
  const fontSize = compact ? 10.5 : 12;
  const pillH = compact ? 22 : 26;

  ctx.save();
  ctx.font = `700 ${fontSize}px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
  ctx.textBaseline = 'middle';

  // Top-left caption pill
  const total = Math.max(1, props.totalSteps || 1);
  const step = clamp(props.currentStep, 0, total);
  const leftText = `⚡ Hành Lang Chớp Nhoáng • ${step}/${total}`;
  const leftW = ctx.measureText(leftText).width + (compact ? 22 : 28);

  drawRoundedRect(ctx, padX, padY, leftW, pillH, pillH * 0.5);
  ctx.fillStyle = 'rgba(15, 6, 36, 0.74)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(236, 72, 153, 0.55)';
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.fillStyle = '#22d3ee';
  ctx.beginPath();
  ctx.arc(padX + (compact ? 10 : 12), padY + pillH * 0.5, compact ? 3 : 3.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#fdf2f8';
  ctx.textAlign = 'left';
  ctx.fillText(leftText, padX + (compact ? 17 : 21), padY + pillH * 0.5 + 0.5);

  // Top-right speed / Nitro combo pill
  const speedKmh = Math.round(180 + progress * 90 + (isNitro ? 140 : 0) + props.combo * 14);
  const rightText =
    props.combo >= 2
      ? `NITRO x${props.combo}`
      : `${speedKmh} km/h`;
  const rightW = ctx.measureText(rightText).width + (compact ? 18 : 24);
  const rx = width - padX - rightW;

  drawRoundedRect(ctx, rx, padY, rightW, pillH, pillH * 0.5);
  ctx.fillStyle = isNitro || props.combo >= 3 ? 'rgba(8, 51, 68, 0.84)' : 'rgba(15, 6, 36, 0.74)';
  ctx.fill();
  ctx.strokeStyle = isNitro || props.combo >= 3 ? 'rgba(253, 224, 71, 0.8)' : 'rgba(34, 211, 238, 0.5)';
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.fillStyle = isNitro || props.combo >= 3 ? '#fef08a' : '#67e8f9';
  ctx.textAlign = 'center';
  ctx.fillText(rightText, rx + rightW * 0.5, padY + pillH * 0.5 + 0.5);

  // Sleek distance progress bar toward checkered finish arch (bottom-left or top-center if wide)
  const barW = clamp(width * (compact ? 0.36 : 0.28), 96, 200);
  const barH = compact ? 6 : 7;
  const barX = width - padX - barW;
  const barY = height - (compact ? 12 : 14);

  drawRoundedRect(ctx, barX, barY, barW, barH, barH * 0.5);
  ctx.fillStyle = 'rgba(15, 6, 36, 0.78)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(236, 72, 153, 0.45)';
  ctx.lineWidth = 1;
  ctx.stroke();

  const fillW = Math.max(barH, barW * clamp(progress, 0, 1));
  const barGrad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
  barGrad.addColorStop(0, '#ec4899');
  barGrad.addColorStop(0.55, '#22d3ee');
  barGrad.addColorStop(1, '#fde047');
  drawRoundedRect(ctx, barX, barY, fillW, barH, barH * 0.5);
  ctx.fillStyle = barGrad;
  ctx.fill();

  // Tiny checkered finish icon at right end of bar
  const flagX = barX + barW - 3;
  const flagY = barY - 2;
  ctx.fillStyle = '#fef08a';
  ctx.beginPath();
  ctx.arc(flagX, barY + barH * 0.5, compact ? 3.5 : 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(flagX - 1.5, flagY + 3.5, 3, 3);

  ctx.restore();
}

export function renderStage2Race3D(state: SceneRenderState): void {
  const { ctx, width, height, time, dt, props, actionAge, actionType, shakeX, shakeY } = state;
  if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) return;

  const safeTime = Number.isFinite(time) ? time : 0;
  const safeAge = Number.isFinite(actionAge) ? Math.max(0, actionAge) : 999;
  const safeDt = clamp(Number.isFinite(dt) && dt > 0 ? dt : 0.016, 0.001, 0.05);
  const parallaxX = Number.isFinite(state.parallaxX) ? clamp(state.parallaxX!, -1, 1) : 0;
  const parallaxY = Number.isFinite(state.parallaxY) ? clamp(state.parallaxY!, -1, 1) : 0;
  const heroClass: RpgHeroClass = props.heroClass ?? 'knight';
  const targetProgress = clamp(
    Number.isFinite(props.progress)
      ? props.progress
      : props.totalSteps > 0
      ? props.currentStep / props.totalSteps
      : 0,
    0,
    1
  );

  if (!initializedProgress || Math.abs(targetProgress - smoothProgress) > 0.65) {
    smoothProgress = targetProgress;
    initializedProgress = true;
  } else {
    smoothProgress = lerp(smoothProgress, targetProgress, 1 - Math.exp(-8 * safeDt));
  }

  const isNitro = actionType === 'correct' && safeAge < 0.85;
  const isWrong = actionType === 'wrong' && safeAge < 0.75;
  const isVictory = actionType === 'victory';

  // Highway scroll speed accelerates sharply on Nitro and slows briefly on collision
  const speed = isNitro
    ? 6.2
    : isWrong
    ? 0.9
    : isVictory
    ? 3.2
    : 2.6 + smoothProgress * 0.9;
  roadScroll = (roadScroll + safeDt * speed) % 1000;

  const horizonY = height * 0.43 + parallaxY * height * 0.035;
  const cx = width * 0.5;
  const vpX = cx + parallaxX * width * 0.045;
  const heroGroundY = height * 0.87;
  const mountW = clamp(Math.min(width * 0.22, height * 0.44), 52, 132);
  const gentleSwayX = Math.sin(safeTime * 2.1) * (width * 0.008);
  const swayLean = Math.cos(safeTime * 2.1) * 0.045;

  // Smooth parabolic vault on `correct`, brief jolt on `wrong`
  let vaultY = 0;
  let vaultNorm = 0;
  if (isNitro && safeAge < 0.74) {
    const vt = clamp(safeAge / 0.74, 0, 1);
    vaultNorm = 4 * vt * (1 - vt);
    vaultY = vaultNorm * mountW * 0.46;
  }
  let joltY = 0;
  if (isWrong) {
    joltY = Math.sin((safeAge / 0.75) * Math.PI) * mountW * 0.14;
  }

  // Trigger particles & floating banners on eventSeq change
  if (props.eventSeq !== lastEventSeq) {
    const isInitial = lastEventSeq === -1;
    lastEventSeq = props.eventSeq;
    if (props.eventSeq === 0) {
      particles.length = 0;
      floatingBanners.length = 0;
    } else if (!isInitial) {
      seedEventEffects(
        actionType,
        cx,
        heroGroundY - mountW * 0.24,
        width,
        height,
        props.combo,
        heroClass,
        props.lastDeltaText
      );
    }
  }

  // Continuous class-specific mount trail particles (capped pool)
  const trailInterval = isNitro ? 0.032 : 0.065;
  if (safeTime - lastTrailTime >= trailInterval) {
    lastTrailTime = safeTime;
    emitMountTrail(cx + gentleSwayX, heroGroundY - vaultY + joltY, mountW, heroClass, isNitro);
  }

  // Victory confetti fireworks
  if (isVictory && safeTime - lastConfettiTime > 0.6) {
    lastConfettiTime = safeTime;
    const scaleFactor = clamp(Math.min(width, height) / 220, 0.65, 1.35);
    spawnConfettiBurst(
      cx + (Math.random() - 0.5) * width * 0.45,
      horizonY + (Math.random() - 0.5) * height * 0.16,
      scaleFactor
    );
  }

  ctx.save();
  ctx.translate(Number.isFinite(shakeX) ? shakeX : 0, Number.isFinite(shakeY) ? shakeY : 0);

  // 1. Vibrant synthwave sunset sky & striped glowing sun (with 3D depth parallax)
  drawSynthwaveSkyAndSun(ctx, width, height, horizonY, safeTime, parallaxX, parallaxY);

  // 2. Perspective 3D neon grid hills & layered mountain silhouettes
  drawNeonGridHills(ctx, width, height, horizonY, vpX, roadScroll, parallaxX);

  // 3. Scrolling high-speed 3D highway, volumetric road reflections & neon side rails
  const { topHalfW, botHalfW } = drawHighway(
    ctx,
    width,
    height,
    horizonY,
    vpX,
    roadScroll,
    isNitro
  );

  // 4. Checkered finish arch approaching as progress -> 1 (+ 3D Victory Portal on victory)
  if (smoothProgress > 0.25 || isVictory) {
    const archDepth = isVictory
      ? clamp(0.78 + Math.sin(safeTime * 2.2) * 0.04, 0.72, 0.86)
      : lerp(0.14, 0.82, clamp((smoothProgress - 0.25) / 0.75, 0, 1));
    const archP = archDepth * archDepth;
    const archCx = lerp(vpX, cx, archP);
    if (isVictory) {
      const archY = lerp(horizonY, height, archP);
      const archH = lerp(14, height * 0.44, archP);
      drawVictoryPortal3D(
        ctx,
        archCx,
        archY - archH * 0.46,
        clamp(archH * 0.56, 22, Math.min(width, height) * 0.24),
        safeTime,
        safeAge
      );
    }
    drawCheckeredFinishArch(
      ctx,
      archCx,
      horizonY,
      height,
      topHalfW,
      botHalfW,
      archDepth,
      safeTime,
      isVictory
    );
  }

  // 5. Perspective 3D glowing laser hurdle
  if (!isVictory) {
    let hurdleDepth = 0.44 + Math.sin(safeTime * 1.4) * 0.03;
    if (isNitro) {
      // Hurdle rushes rapidly under the vaulting hero
      hurdleDepth = lerp(0.45, 1.15, clamp(safeAge / 0.55, 0, 1));
    } else if (isWrong) {
      // Hurdle flashes right in front of the hero on impact
      hurdleDepth = lerp(0.74, 0.56, clamp(safeAge / 0.75, 0, 1));
    }
    const hurdleCx = lerp(vpX, cx, clamp(hurdleDepth * hurdleDepth, 0, 1));
    drawLaserHurdle(
      ctx,
      hurdleCx,
      horizonY,
      height,
      topHalfW,
      botHalfW,
      hurdleDepth,
      safeTime,
      isWrong
    );
  }

  // 6. Chosen 3D RPG Hero Energy-Surfing on class-specific 3D mount
  drawHeroEnergySurfer(
    ctx,
    cx + gentleSwayX,
    heroGroundY,
    mountW,
    vaultY,
    vaultNorm,
    joltY,
    swayLean,
    safeTime,
    actionType,
    safeAge,
    props.combo,
    heroClass
  );

  // 7. Radial class-colored Nitro speed lines
  const nitroIntensity = isNitro ? clamp(1 - safeAge / 0.85, 0, 1) : 0;
  drawNitroSpeedLines(ctx, width, height, horizonY, safeTime, nitroIntensity, heroClass);

  // 8. Crimson laser-barrier impact flash on wrong
  if (isWrong && safeAge < 0.35) {
    const flashAlpha = (1 - safeAge / 0.35) * 0.26;
    ctx.fillStyle = `rgba(239, 68, 68, ${flashAlpha.toFixed(3)})`;
    ctx.fillRect(-16, -16, width + 32, height + 32);
  }

  // 9. Sparks, flames, confetti & floating Nitro/impact banners
  updateAndDrawParticles(ctx, safeDt);

  ctx.restore();

  // 10. Crisp HUD caption pills & distance progress bar (unshaken)
  drawHudPillsAndProgress(ctx, width, height, props, smoothProgress, isNitro);
}
