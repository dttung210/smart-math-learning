import type { SceneRenderState } from './types';
import { drawDynamicShadow, drawComboEvolutionAura, drawVictoryPortal3D } from './fx3dHelpers';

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
  carX: number,
  carY: number,
  width: number,
  height: number,
  combo: number,
  deltaText?: string
): void {
  const scaleFactor = clamp(Math.min(width, height) / 220, 0.65, 1.35);

  if (type === 'correct') {
    const colors = ['#38bdf8', '#22d3ee', '#fde047', '#f59e0b', '#e0f2fe'];
    for (let i = 0; i < 24; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      pushParticle({
        x: carX + side * (8 + Math.random() * 14) * scaleFactor,
        y: carY + (Math.random() - 0.3) * 10 * scaleFactor,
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
    floatingBanners.push({
      x: carX,
      y: carY - 34 * scaleFactor,
      vy: -38 * scaleFactor,
      text: label,
      color: '#fef08a',
      glow: '#06b6d4',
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
        x: carX + (Math.random() - 0.5) * 24 * scaleFactor,
        y: carY - 8 * scaleFactor,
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
    floatingBanners.push({
      x: carX,
      y: carY - 30 * scaleFactor,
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
    floatingBanners.push({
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

function drawCyberCar(
  ctx: CanvasRenderingContext2D,
  carX: number,
  groundY: number,
  carW: number,
  vaultY: number,
  joltY: number,
  time: number,
  actionType: SceneRenderState['actionType'],
  actionAge: number,
  combo: number,
  heroClass: 'knight' | 'mage' | 'ranger' = 'knight'
): void {
  const isNitro = actionType === 'correct' && actionAge < 0.85;
  const isWrong = actionType === 'wrong' && actionAge < 0.75;
  const carH = carW * 0.42;
  const x = carX;
  const y = groundY - vaultY + joltY;
  const theme = getCarClassTheme(heroClass);

  ctx.save();

  // Twin volumetric headlight cones forward onto highway
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (const side of [-1, 1]) {
    const hx = x + side * carW * 0.34;
    const hy = y - carH * 0.35;
    const coneLen = carW * 1.15;
    const coneGrad = ctx.createLinearGradient(hx, hy, hx + side * carW * 0.14, hy - coneLen);
    coneGrad.addColorStop(0, isWrong ? 'rgba(251, 113, 133, 0.32)' : theme.headlightRgba);
    coneGrad.addColorStop(1, 'rgba(103, 232, 249, 0)');
    ctx.fillStyle = coneGrad;
    ctx.beginPath();
    ctx.moveTo(hx - carW * 0.06, hy);
    ctx.lineTo(hx + carW * 0.06, hy);
    ctx.lineTo(hx + side * carW * 0.25 + carW * 0.22, hy - coneLen);
    ctx.lineTo(hx + side * carW * 0.25 - carW * 0.22, hy - coneLen);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // Crisp 3D dynamic contact shadow on asphalt (shrinks as car vaults over hurdle!)
  const shadowScale = clamp(1 - vaultY / (carH * 2.2), 0.42, 1);
  drawDynamicShadow(
    ctx,
    x,
    groundY + carH * 0.08,
    carW * 0.62 * shadowScale,
    carH * 0.25 * shadowScale,
    0.7 * shadowScale
  );

  // Combo Evolution speed-aura around cyber car when combo >= 3 / >= 5
  if (combo >= 3) {
    drawComboEvolutionAura(ctx, x, y - carH * 0.34, carW * 0.64, combo, time);
  }

  // Class-themed Neon underglow
  const underGrad = ctx.createRadialGradient(x, y + carH * 0.05, carW * 0.08, x, y + carH * 0.05, carW * 0.68);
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
  ctx.ellipse(x, y + carH * 0.06, carW * 0.68, carH * 0.34, 0, 0, Math.PI * 2);
  ctx.fill();

  // Warning ring on wrong impact
  if (isWrong) {
    const wt = actionAge / 0.75;
    ctx.strokeStyle = `rgba(239, 68, 68, ${(1 - wt).toFixed(3)})`;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.ellipse(
      x,
      y - carH * 0.12,
      carW * (0.52 + wt * 0.45),
      carH * (0.45 + wt * 0.4),
      0,
      0,
      Math.PI * 2
    );
    ctx.stroke();
  }

  // Rear wide tires
  ctx.fillStyle = '#09090b';
  const tireW = carW * 0.17;
  const tireH = carH * 0.38;
  drawRoundedRect(ctx, x - carW * 0.49, y - tireH * 0.68, tireW, tireH, 3);
  ctx.fill();
  drawRoundedRect(ctx, x + carW * 0.49 - tireW, y - tireH * 0.68, tireW, tireH, 3);
  ctx.fill();

  // Lower sculpted cyber chassis body
  const chassisGrad = ctx.createLinearGradient(x, y - carH * 0.72, x, y + carH * 0.12);
  chassisGrad.addColorStop(0, '#312e81');
  chassisGrad.addColorStop(0.5, '#1e1b4b');
  chassisGrad.addColorStop(1, '#0f172a');

  ctx.beginPath();
  ctx.moveTo(x - carW * 0.48, y - carH * 0.15);
  ctx.lineTo(x - carW * 0.44, y - carH * 0.56);
  ctx.lineTo(x - carW * 0.27, y - carH * 0.72);
  ctx.lineTo(x + carW * 0.27, y - carH * 0.72);
  ctx.lineTo(x + carW * 0.44, y - carH * 0.56);
  ctx.lineTo(x + carW * 0.48, y - carH * 0.15);
  ctx.lineTo(x + carW * 0.42, y + carH * 0.08);
  ctx.lineTo(x - carW * 0.42, y + carH * 0.08);
  ctx.closePath();
  ctx.fillStyle = chassisGrad;
  ctx.fill();

  ctx.strokeStyle = isWrong ? '#fb7185' : isNitro ? theme.trimNitro : theme.trimIdle;
  ctx.lineWidth = 1.6;
  ctx.stroke();

  // Sloped tinted cyber canopy with class-themed reflection
  const glassGrad = ctx.createLinearGradient(x, y - carH * 1.02, x, y - carH * 0.62);
  glassGrad.addColorStop(0, theme.canopyTop);
  glassGrad.addColorStop(0.45, '#312e81');
  glassGrad.addColorStop(1, '#0f172a');

  ctx.beginPath();
  ctx.moveTo(x - carW * 0.28, y - carH * 0.64);
  ctx.lineTo(x - carW * 0.19, y - carH * 0.96);
  ctx.lineTo(x + carW * 0.19, y - carH * 0.96);
  ctx.lineTo(x + carW * 0.28, y - carH * 0.64);
  ctx.closePath();
  ctx.fillStyle = glassGrad;
  ctx.fill();
  ctx.strokeStyle = theme.canopyStroke;
  ctx.lineWidth = 1.1;
  ctx.stroke();

  // Crisp glowing class emblem on the car canopy
  ctx.save();
  const emY = y - carH * 0.8;
  const emR = Math.max(3.2, carW * 0.072);
  ctx.translate(x, emY);
  ctx.shadowColor = theme.emblemGlow;
  ctx.shadowBlur = isNitro ? 12 : 7;
  ctx.fillStyle = theme.emblemPrimary;
  ctx.strokeStyle = theme.trimNitro;
  ctx.lineWidth = 1;
  if (heroClass === 'knight') {
    // Golden shield crest
    ctx.beginPath();
    ctx.moveTo(0, -emR);
    ctx.lineTo(emR * 0.85, -emR * 0.42);
    ctx.lineTo(emR * 0.65, emR * 0.45);
    ctx.lineTo(0, emR * 0.95);
    ctx.lineTo(-emR * 0.65, emR * 0.45);
    ctx.lineTo(-emR * 0.85, -emR * 0.42);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (heroClass === 'mage') {
    // 4-point arcane star
    ctx.beginPath();
    for (let k = 0; k < 8; k++) {
      const a = (k * Math.PI) / 4;
      const rad = k % 2 === 0 ? emR * 1.12 : emR * 0.38;
      if (k === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
      else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
    }
    ctx.closePath();
    ctx.fill();
  } else {
    // Twin wind-arrow chevron emblem
    ctx.beginPath();
    ctx.moveTo(0, -emR * 1.05);
    ctx.lineTo(emR * 0.95, emR * 0.35);
    ctx.lineTo(emR * 0.35, emR * 0.35);
    ctx.lineTo(0, -emR * 0.25);
    ctx.lineTo(-emR * 0.35, emR * 0.35);
    ctx.lineTo(-emR * 0.95, emR * 0.35);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // Sleek rear cyber wing spoiler
  ctx.fillStyle = '#0f172a';
  ctx.strokeStyle = theme.spoilerStroke;
  ctx.lineWidth = 1.4;
  drawRoundedRect(ctx, x - carW * 0.46, y - carH * 0.76, carW * 0.92, carH * 0.12, 2);
  ctx.fill();
  ctx.stroke();

  // Combo wingtip neon ribbons when combo >= 3
  if (combo >= 3) {
    ctx.save();
    ctx.strokeStyle = theme.trimNitro;
    ctx.lineWidth = 2;
    for (const side of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(x + side * carW * 0.45, y - carH * 0.7);
      ctx.lineTo(
        x + side * carW * 0.56,
        y - carH * 0.52 + Math.sin(time * 18 + side) * 4
      );
      ctx.stroke();
    }
    ctx.restore();
  }

  // Glowing full-width cyberpunk tail light bar
  ctx.save();
  ctx.shadowColor = '#ff2a6d';
  ctx.shadowBlur = 12;
  ctx.fillStyle = '#ff2a6d';
  drawRoundedRect(ctx, x - carW * 0.39, y - carH * 0.44, carW * 0.78, carH * 0.12, 2);
  ctx.fill();
  ctx.fillStyle = '#ffe4e6';
  ctx.fillRect(x - carW * 0.34, y - carH * 0.41, carW * 0.68, carH * 0.05);
  ctx.restore();

  // Twin exhaust nozzles & Class-themed Nitro flame jets
  for (const side of [-1, 1]) {
    const ex = x + side * carW * 0.2;
    const ey = y - carH * 0.06;
    ctx.fillStyle = '#09090b';
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(ex, ey, carW * 0.055, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Idle subtle class exhaust glow OR huge class-themed Nitro flame jet
    const flameLen = isNitro
      ? carH * (0.95 + 0.45 * Math.sin(time * 42 + side)) * (1 - actionAge * 0.45)
      : carH * (0.18 + 0.08 * Math.sin(time * 24 + side));
    const flameW = isNitro ? carW * 0.095 : carW * 0.04;

    if (flameLen > 2) {
      const fGrad = ctx.createLinearGradient(ex, ey, ex, ey + flameLen);
      fGrad.addColorStop(0, '#ffffff');
      fGrad.addColorStop(0.3, theme.flameMid);
      fGrad.addColorStop(0.7, isNitro ? theme.flameOuterNitro : theme.flameOuterIdle);
      fGrad.addColorStop(1, theme.flameTipFade);
      ctx.fillStyle = fGrad;
      ctx.beginPath();
      ctx.moveTo(ex - flameW, ey);
      ctx.lineTo(ex + flameW, ey);
      ctx.lineTo(ex, ey + flameLen);
      ctx.closePath();
      ctx.fill();
    }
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
  const leftText = compact
    ? `Outrun 3D • ${step}/${total}`
    : `Đường Đua Outrun 3D • ${step}/${total}`;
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
  if (width <= 0 || height <= 0) return;

  const safeDt = clamp(dt || 0.016, 0.001, 0.05);
  const parallaxX = Number.isFinite(state.parallaxX) ? clamp(state.parallaxX!, -1, 1) : 0;
  const parallaxY = Number.isFinite(state.parallaxY) ? clamp(state.parallaxY!, -1, 1) : 0;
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

  const isNitro = actionType === 'correct' && actionAge < 0.85;
  const isWrong = actionType === 'wrong' && actionAge < 0.75;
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
  const carGroundY = height * 0.87;
  const carW = clamp(Math.min(width * 0.22, height * 0.44), 52, 132);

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
        carGroundY - carW * 0.14,
        width,
        height,
        props.combo,
        props.lastDeltaText
      );
    }
  }

  // Victory confetti fireworks
  if (isVictory && time - lastConfettiTime > 0.6) {
    lastConfettiTime = time;
    const scaleFactor = clamp(Math.min(width, height) / 220, 0.65, 1.35);
    spawnConfettiBurst(
      cx + (Math.random() - 0.5) * width * 0.45,
      horizonY + (Math.random() - 0.5) * height * 0.16,
      scaleFactor
    );
  }

  ctx.save();
  ctx.translate(shakeX, shakeY);

  // 1. Vibrant synthwave sunset sky & striped glowing sun (with 3D depth parallax)
  drawSynthwaveSkyAndSun(ctx, width, height, horizonY, time, parallaxX, parallaxY);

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
      ? clamp(0.78 + Math.sin(time * 2.2) * 0.04, 0.72, 0.86)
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
        time,
        actionAge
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
      time,
      isVictory
    );
  }

  // 5. Perspective 3D glowing laser hurdle
  if (!isVictory) {
    let hurdleDepth = 0.44 + Math.sin(time * 1.4) * 0.03;
    if (isNitro) {
      // Hurdle rushes rapidly under the vaulting car
      hurdleDepth = lerp(0.45, 1.15, clamp(actionAge / 0.55, 0, 1));
    } else if (isWrong) {
      // Hurdle flashes right in front of the car on impact
      hurdleDepth = lerp(0.74, 0.56, clamp(actionAge / 0.75, 0, 1));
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
      time,
      isWrong
    );
  }

  // 6. Sleek 3D-shaded cyber racing car (vaults cleanly on correct, jolts back on wrong)
  let vaultY = 0;
  if (isNitro && actionAge < 0.72) {
    vaultY = Math.sin((actionAge / 0.72) * Math.PI) * carW * 0.34;
  }
  let joltY = 0;
  if (isWrong) {
    joltY = Math.sin((actionAge / 0.75) * Math.PI) * carW * 0.14;
  }
  const gentleSwayX = Math.sin(time * 2.1) * (width * 0.008);

  drawCyberCar(
    ctx,
    cx + gentleSwayX,
    carGroundY,
    carW,
    vaultY,
    joltY,
    time,
    actionType,
    actionAge,
    props.combo,
    props.heroClass ?? 'knight'
  );

  // 7. Radial Nitro speed lines
  const nitroIntensity = isNitro ? clamp(1 - actionAge / 0.85, 0, 1) : 0;
  drawNitroSpeedLines(ctx, width, height, horizonY, time, nitroIntensity, props.heroClass ?? 'knight');

  // 8. Red impact screen-edge flash on wrong
  if (isWrong && actionAge < 0.35) {
    const flashAlpha = (1 - actionAge / 0.35) * 0.24;
    ctx.fillStyle = `rgba(239, 68, 68, ${flashAlpha.toFixed(3)})`;
    ctx.fillRect(-16, -16, width + 32, height + 32);
  }

  // 9. Sparks, flames, confetti & floating Nitro/impact banners
  updateAndDrawParticles(ctx, safeDt);

  ctx.restore();

  // 10. Crisp HUD caption pills & distance progress bar (unshaken)
  drawHudPillsAndProgress(ctx, width, height, props, smoothProgress, isNitro);
}
