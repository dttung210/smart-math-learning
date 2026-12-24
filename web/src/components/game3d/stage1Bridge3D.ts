import type { SceneRenderState } from './types';
import { drawDynamicShadow, drawComboEvolutionAura, drawVictoryPortal3D } from './fx3dHelpers';

interface CrystalParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  color: string;
  shape: 'diamond' | 'spark' | 'shard' | 'ring';
  rot: number;
  vrot: number;
}

interface FloatingLabel {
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

interface StarPoint {
  nx: number;
  ny: number;
  size: number;
  phase: number;
  speed: number;
}

// Module-level lightweight state for 60fps continuity without allocations per frame
const particles: CrystalParticle[] = [];
const floatingLabels: FloatingLabel[] = [];
let lastSeenEventSeq = -1;
let smoothProgress = 0;
let initializedProgress = false;
let lastVictoryBurstTime = 0;

// Deterministic starfield (no random flicker)
const STARS: StarPoint[] = Array.from({ length: 48 }, (_, i) => {
  const s1 = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  const s2 = Math.sin(i * 269.5 + 183.3) * 43758.5453;
  const s3 = Math.sin(i * 419.2 + 71.9) * 43758.5453;
  return {
    nx: s1 - Math.floor(s1),
    ny: (s2 - Math.floor(s2)) * 0.52,
    size: 0.7 + (s3 - Math.floor(s3)) * 1.5,
    phase: (s1 - Math.floor(s1)) * Math.PI * 2,
    speed: 1.2 + (s2 - Math.floor(s2)) * 2.2,
  };
});

function clamp(v: number, min: number, max: number): number {
  return v < min ? min : v > max ? max : v;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

interface BridgeProjection {
  cx: number;
  horizonY: number;
  bottomY: number;
  fov: number;
  camY: number;
  project: (wx: number, wy: number, wz: number) => { x: number; y: number; scale: number };
}

function createProjection(
  width: number,
  height: number,
  parallaxX = 0,
  parallaxY = 0
): BridgeProjection {
  const cx = width * 0.5 + parallaxX * width * 0.045;
  const horizonY = height * 0.36 + parallaxY * height * 0.035;
  const bottomY = height * 0.98;
  const fov = Math.min(width * 0.92, height * 2.15);
  const camY = 1.65;

  const project = (wx: number, wy: number, wz: number) => {
    const z = Math.max(0.35, wz);
    const scale = fov / z;
    const x = cx + wx * scale;
    const y = horizonY + (camY - wy) * scale * 0.42;
    return { x, y, scale };
  };

  return { cx, horizonY, bottomY, fov, camY, project };
}

function pushParticle(p: CrystalParticle): void {
  if (particles.length >= 160) {
    particles.shift();
  }
  particles.push(p);
}

function seedEventParticles(
  type: SceneRenderState['actionType'],
  heroX: number,
  heroY: number,
  portalX: number,
  portalY: number,
  width: number,
  height: number,
  deltaText?: string,
  combo = 0
): void {
  const scaleFactor = clamp(Math.min(width, height) / 220, 0.65, 1.35);

  if (type === 'correct') {
    const colors = ['#34d399', '#22d3ee', '#67e8f9', '#fef08a', '#a7f3d0'];
    const count = combo >= 3 ? 28 : 20;
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
      const spd = (42 + Math.random() * 115) * scaleFactor;
      pushParticle({
        x: heroX + (Math.random() - 0.5) * 14,
        y: heroY - 6 + (Math.random() - 0.5) * 10,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 35 * scaleFactor,
        size: (2.8 + Math.random() * 4.2) * scaleFactor,
        life: 0,
        maxLife: 0.55 + Math.random() * 0.45,
        color: colors[i % colors.length],
        shape: i % 3 === 0 ? 'spark' : 'diamond',
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 8,
      });
    }
    floatingLabels.push({
      x: heroX,
      y: heroY - 26 * scaleFactor,
      vy: -36 * scaleFactor,
      text: deltaText || '+20 điểm',
      color: '#a7f3d0',
      glow: '#10b981',
      life: 0,
      maxLife: 1.15,
      scale: scaleFactor,
    });
  } else if (type === 'wrong') {
    const colors = ['#f43f5e', '#fb7185', '#fda4af', '#ef4444'];
    for (let i = 0; i < 20; i++) {
      const ang = (Math.PI * 2 * i) / 20 + (Math.random() - 0.5) * 0.4;
      const spd = (35 + Math.random() * 95) * scaleFactor;
      pushParticle({
        x: heroX + (Math.random() - 0.5) * 18,
        y: heroY + 4,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd * 0.65 - 24 * scaleFactor,
        size: (3 + Math.random() * 4.5) * scaleFactor,
        life: 0,
        maxLife: 0.5 + Math.random() * 0.4,
        color: colors[i % colors.length],
        shape: 'shard',
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 12,
      });
    }
    floatingLabels.push({
      x: heroX,
      y: heroY - 22 * scaleFactor,
      vy: -28 * scaleFactor,
      text: deltaText || '-10 điểm',
      color: '#fecdd3',
      glow: '#e11d48',
      life: 0,
      maxLife: 1.1,
      scale: scaleFactor,
    });
  } else if (type === 'victory') {
    spawnFireworkBurst(portalX, portalY, scaleFactor);
    floatingLabels.push({
      x: portalX,
      y: portalY - 12 * scaleFactor,
      vy: -22 * scaleFactor,
      text: deltaText || 'VƯỢT CẦU THÀNH CÔNG!',
      color: '#fef08a',
      glow: '#22d3ee',
      life: 0,
      maxLife: 1.6,
      scale: scaleFactor * 1.05,
    });
  }
}

function spawnFireworkBurst(cx: number, cy: number, scaleFactor: number): void {
  const colors = ['#fde047', '#22d3ee', '#34d399', '#facc15', '#a5f3fc', '#ffffff'];
  const count = 26;
  for (let i = 0; i < count; i++) {
    const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.2;
    const spd = (55 + Math.random() * 120) * scaleFactor;
    pushParticle({
      x: cx,
      y: cy,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd - 20 * scaleFactor,
      size: (2.6 + Math.random() * 3.8) * scaleFactor,
      life: 0,
      maxLife: 0.75 + Math.random() * 0.55,
      color: colors[i % colors.length],
      shape: i % 2 === 0 ? 'diamond' : 'spark',
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 9,
    });
  }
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

function drawSkyAndAurora(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  horizonY: number,
  time: number,
  parallaxX: number,
  parallaxY: number
): void {
  // Deep teal/navy atmospheric chasm sky
  const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
  skyGrad.addColorStop(0, '#030b17');
  skyGrad.addColorStop(0.32, '#071d30');
  skyGrad.addColorStop(0.54, '#0c3547');
  skyGrad.addColorStop(0.78, '#082636');
  skyGrad.addColorStop(1, '#020c14');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(-24, -24, width + 48, height + 48);

  // Horizon atmospheric glow (shifts subtly with parallax)
  const glowX = width * 0.5 + parallaxX * 14;
  const glowY = horizonY + parallaxY * 6;
  const glowGrad = ctx.createRadialGradient(
    glowX,
    glowY,
    4,
    glowX,
    glowY,
    Math.max(width * 0.55, height * 0.7)
  );
  glowGrad.addColorStop(0, 'rgba(34, 211, 238, 0.28)');
  glowGrad.addColorStop(0.35, 'rgba(16, 185, 129, 0.14)');
  glowGrad.addColorStop(1, 'rgba(3, 11, 23, 0)');
  ctx.fillStyle = glowGrad;
  ctx.fillRect(0, 0, width, height);

  // Drifting twinkling starlight with far-layer parallax
  const starShiftX = -parallaxX * 7;
  const starShiftY = -parallaxY * 4;
  for (let i = 0; i < STARS.length; i++) {
    const st = STARS[i];
    const sx = (((st.nx + time * 0.004 * (0.4 + st.size * 0.2)) % 1) * width) + starShiftX;
    const sy = st.ny * height + starShiftY;
    const alpha = 0.28 + 0.65 * (0.5 + 0.5 * Math.sin(time * st.speed + st.phase));
    ctx.fillStyle = `rgba(207, 250, 254, ${alpha.toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(sx, sy, st.size, 0, Math.PI * 2);
    ctx.fill();
  }

  // Flowing aurora ribbons with sky-depth parallax
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const auroraOffX = parallaxX * 16;
  const auroraOffY = parallaxY * 8;
  const ribbons = [
    { yBase: horizonY * 0.34 + auroraOffY * 0.7, amp: height * 0.055, freq: 0.008, speed: 0.55, c1: 'rgba(16, 185, 129, 0.22)', c2: 'rgba(34, 211, 238, 0.0)' },
    { yBase: horizonY * 0.56 + auroraOffY, amp: height * 0.045, freq: 0.011, speed: -0.42, c1: 'rgba(34, 211, 238, 0.19)', c2: 'rgba(129, 140, 248, 0.0)' },
  ];

  for (let r = 0; r < ribbons.length; r++) {
    const rb = ribbons[r];
    const bandH = height * 0.16;
    const grad = ctx.createLinearGradient(0, rb.yBase - bandH * 0.4, 0, rb.yBase + bandH);
    grad.addColorStop(0, rb.c2);
    grad.addColorStop(0.35, rb.c1);
    grad.addColorStop(1, rb.c2);
    ctx.fillStyle = grad;

    ctx.beginPath();
    const steps = 20;
    for (let s = 0; s <= steps; s++) {
      const px = (s / steps) * (width + 40) - 20;
      const py =
        rb.yBase +
        Math.sin((px - auroraOffX) * rb.freq + time * rb.speed + r * 1.7) * rb.amp +
        Math.cos((px - auroraOffX) * rb.freq * 0.5 - time * rb.speed * 0.7) * (rb.amp * 0.45);
      if (s === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    for (let s = steps; s >= 0; s--) {
      const px = (s / steps) * (width + 40) - 20;
      const py =
        rb.yBase +
        bandH +
        Math.sin((px - auroraOffX) * rb.freq + time * rb.speed + r * 1.7 + 0.6) * (rb.amp * 0.7);
      ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

function drawVolumetricLightShafts(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  horizonY: number,
  time: number,
  parallaxX: number
): void {
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const shafts = [
    { nx: 0.22, topW: 0.07, botW: 0.19, tilt: 0.12, phase: 0.4, color: '34, 211, 238' },
    { nx: 0.46, topW: 0.09, botW: 0.24, tilt: 0.06, phase: 1.9, color: '16, 185, 129' },
    { nx: 0.72, topW: 0.08, botW: 0.21, tilt: -0.09, phase: 3.3, color: '103, 232, 249' },
  ];

  for (let i = 0; i < shafts.length; i++) {
    const sh = shafts[i];
    const pulse = 0.055 + 0.035 * Math.sin(time * 0.9 + sh.phase);
    const sway = Math.sin(time * 0.45 + sh.phase) * width * 0.015;
    const topX = width * sh.nx + parallaxX * 18 + sway;
    const botX = topX + width * sh.tilt + parallaxX * 8;
    const topHalf = width * sh.topW * 0.5;
    const botHalf = width * sh.botW * 0.5;

    const grad = ctx.createLinearGradient(topX, 0, botX, height * 0.92);
    grad.addColorStop(0, `rgba(${sh.color}, ${(pulse * 1.35).toFixed(3)})`);
    grad.addColorStop(0.48, `rgba(${sh.color}, ${pulse.toFixed(3)})`);
    grad.addColorStop(1, `rgba(${sh.color}, 0)`);

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(topX - topHalf, -10);
    ctx.lineTo(topX + topHalf, -10);
    ctx.lineTo(botX + botHalf, Math.max(horizonY * 1.9, height * 0.92));
    ctx.lineTo(botX - botHalf, Math.max(horizonY * 1.9, height * 0.92));
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

function drawChasmCrystals(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  horizonY: number,
  time: number,
  parallaxX: number,
  parallaxY: number
): void {
  // Subtle flanking chasm canyon silhouettes & glowing crystal spires with depth parallax
  const drawWall = (side: -1 | 1) => {
    const wallShiftX = parallaxX * 14;
    const wallShiftY = parallaxY * 6;
    const baseX = side === -1 ? -16 : width + 16;
    ctx.save();
    ctx.fillStyle = 'rgba(4, 22, 34, 0.85)';
    ctx.beginPath();
    ctx.moveTo(baseX, height + 16);
    ctx.lineTo(baseX, horizonY * 0.65 + wallShiftY);
    ctx.lineTo(baseX - side * width * 0.12 + wallShiftX, horizonY * 0.86 + wallShiftY);
    ctx.lineTo(baseX - side * width * 0.22 + wallShiftX * 0.7, horizonY * 1.02 + wallShiftY * 0.7);
    ctx.lineTo(baseX - side * width * 0.16 + wallShiftX, height + 16);
    ctx.closePath();
    ctx.fill();

    // Glowing floating crystal shards along the canyon edges (closer shards have stronger parallax)
    for (let i = 0; i < 4; i++) {
      const t = (i + 0.6) / 4.2;
      const depthFactor = 1.4 - t * 0.8;
      const cx =
        (side === -1
          ? width * (0.05 + t * 0.15)
          : width * (0.95 - t * 0.15)) + parallaxX * 16 * depthFactor;
      const bob = Math.sin(time * 1.6 + i * 1.9 + side) * 4;
      const cy = lerp(height * 0.78, horizonY * 0.96, t) + bob + parallaxY * 8 * depthFactor;
      const h = lerp(height * 0.13, height * 0.045, t);
      const w = h * 0.36;

      const grad = ctx.createLinearGradient(cx, cy - h, cx, cy + h * 0.5);
      grad.addColorStop(0, 'rgba(103, 232, 249, 0.55)');
      grad.addColorStop(0.5, 'rgba(16, 185, 129, 0.28)');
      grad.addColorStop(1, 'rgba(6, 78, 59, 0.08)');
      ctx.fillStyle = grad;

      ctx.beginPath();
      ctx.moveTo(cx, cy - h);
      ctx.lineTo(cx + w, cy - h * 0.15);
      ctx.lineTo(cx, cy + h * 0.45);
      ctx.lineTo(cx - w, cy - h * 0.15);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = 'rgba(165, 243, 252, 0.35)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    ctx.restore();
  };

  drawWall(-1);
  drawWall(1);

  // Chasm bottom mist
  const mist = ctx.createLinearGradient(0, height * 0.68, 0, height);
  mist.addColorStop(0, 'rgba(6, 42, 56, 0)');
  mist.addColorStop(1, 'rgba(16, 185, 129, 0.16)');
  ctx.fillStyle = mist;
  ctx.fillRect(0, height * 0.68, width, height * 0.32);
}

function drawPortal(
  ctx: CanvasRenderingContext2D,
  px: number,
  py: number,
  radius: number,
  time: number,
  isVictory: boolean,
  progress: number
): void {
  const pulse = 1 + Math.sin(time * (isVictory ? 6 : 2.8)) * (isVictory ? 0.1 : 0.05);
  const r = radius * pulse;

  ctx.save();
  // Vertical sanctuary light pillar
  const beamW = r * (isVictory ? 2.6 : 1.5);
  const beamGrad = ctx.createLinearGradient(px, py - r * 3.5, px, py + r * 0.4);
  beamGrad.addColorStop(0, 'rgba(34, 211, 238, 0)');
  beamGrad.addColorStop(0.5, isVictory ? 'rgba(253, 224, 71, 0.22)' : 'rgba(34, 211, 238, 0.14)');
  beamGrad.addColorStop(1, isVictory ? 'rgba(34, 211, 238, 0.38)' : 'rgba(16, 185, 129, 0.22)');
  ctx.fillStyle = beamGrad;
  ctx.fillRect(px - beamW * 0.5, py - r * 3.5, beamW, r * 3.9);

  // Outer portal aura
  const aura = ctx.createRadialGradient(px, py, r * 0.15, px, py, r * (isVictory ? 2.8 : 2.1));
  aura.addColorStop(0, isVictory ? 'rgba(254, 240, 138, 0.95)' : 'rgba(165, 243, 252, 0.85)');
  aura.addColorStop(0.35, isVictory ? 'rgba(34, 211, 238, 0.55)' : 'rgba(16, 185, 129, 0.42)');
  aura.addColorStop(0.7, 'rgba(6, 182, 212, 0.12)');
  aura.addColorStop(1, 'rgba(6, 182, 212, 0)');
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(px, py, r * (isVictory ? 2.8 : 2.1), 0, Math.PI * 2);
  ctx.fill();

  // Concentric arcane crystal arch rings
  ctx.translate(px, py);

  // Outer rotating rune ring
  ctx.save();
  ctx.rotate(time * (isVictory ? 1.8 : 0.7));
  ctx.strokeStyle = isVictory ? '#fde047' : '#22d3ee';
  ctx.lineWidth = Math.max(1.5, r * 0.11);
  ctx.setLineDash([r * 0.42, r * 0.24]);
  ctx.beginPath();
  ctx.arc(0, 0, r * 1.12, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // Inner counter-rotating emerald ring
  ctx.save();
  ctx.rotate(-time * (isVictory ? 2.5 : 1.1));
  ctx.strokeStyle = isVictory ? '#67e8f9' : '#34d399';
  ctx.lineWidth = Math.max(1.2, r * 0.09);
  ctx.setLineDash([r * 0.28, r * 0.2]);
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.78, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // Bright core vortex
  const coreScale = 0.42 + progress * 0.28 + (isVictory ? 0.25 : 0);
  const coreGrad = ctx.createRadialGradient(0, 0, 1, 0, 0, r * coreScale);
  coreGrad.addColorStop(0, '#ffffff');
  coreGrad.addColorStop(0.5, isVictory ? '#fde047' : '#67e8f9');
  coreGrad.addColorStop(1, 'rgba(16, 185, 129, 0.1)');
  ctx.fillStyle = coreGrad;
  ctx.beginPath();
  ctx.arc(0, 0, r * coreScale, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawCrystalTile(
  ctx: CanvasRenderingContext2D,
  proj: BridgeProjection,
  zNear: number,
  zFar: number,
  halfW: number,
  tileState: 'completed' | 'current' | 'upcoming' | 'cracked' | 'boosted',
  time: number,
  actionAge: number
): void {
  const fl = proj.project(-halfW, 0, zNear);
  const fr = proj.project(halfW, 0, zNear);
  const bl = proj.project(-halfW, 0, zFar);
  const br = proj.project(halfW, 0, zFar);

  const thickness = Math.max(2.5, (fr.x - fl.x) * 0.075);

  // Soft underside glow reflection
  if (tileState === 'completed' || tileState === 'current' || tileState === 'boosted') {
    ctx.save();
    ctx.fillStyle =
      tileState === 'boosted'
        ? 'rgba(52, 211, 153, 0.26)'
        : tileState === 'current'
        ? 'rgba(34, 211, 238, 0.22)'
        : 'rgba(16, 185, 129, 0.14)';
    ctx.beginPath();
    ctx.moveTo(fl.x - 4, fl.y + thickness + 6);
    ctx.lineTo(fr.x + 4, fr.y + thickness + 6);
    ctx.lineTo(br.x + 2, br.y + thickness * 0.6 + 3);
    ctx.lineTo(bl.x - 2, bl.y + thickness * 0.6 + 3);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Front 3D crystal bevel edge
  ctx.beginPath();
  ctx.moveTo(fl.x, fl.y);
  ctx.lineTo(fr.x, fr.y);
  ctx.lineTo(fr.x, fr.y + thickness);
  ctx.lineTo(fl.x, fl.y + thickness);
  ctx.closePath();

  if (tileState === 'cracked') {
    ctx.fillStyle = 'rgba(159, 18, 57, 0.85)';
  } else if (tileState === 'boosted') {
    ctx.fillStyle = 'rgba(16, 185, 129, 0.9)';
  } else if (tileState === 'current') {
    ctx.fillStyle = 'rgba(8, 145, 178, 0.85)';
  } else if (tileState === 'completed') {
    ctx.fillStyle = 'rgba(13, 148, 136, 0.72)';
  } else {
    ctx.fillStyle = 'rgba(15, 45, 68, 0.72)';
  }
  ctx.fill();

  // Top crystal facet surface
  const topGrad = ctx.createLinearGradient(0, bl.y, 0, fl.y);
  if (tileState === 'cracked') {
    topGrad.addColorStop(0, 'rgba(225, 29, 72, 0.72)');
    topGrad.addColorStop(1, 'rgba(136, 19, 55, 0.88)');
  } else if (tileState === 'boosted') {
    topGrad.addColorStop(0, 'rgba(167, 243, 208, 0.92)');
    topGrad.addColorStop(1, 'rgba(16, 185, 129, 0.88)');
  } else if (tileState === 'current') {
    const pulse = 0.72 + 0.16 * Math.sin(time * 4.5);
    topGrad.addColorStop(0, `rgba(103, 232, 249, ${pulse.toFixed(2)})`);
    topGrad.addColorStop(1, 'rgba(14, 116, 144, 0.82)');
  } else if (tileState === 'completed') {
    topGrad.addColorStop(0, 'rgba(52, 211, 153, 0.58)');
    topGrad.addColorStop(1, 'rgba(6, 95, 70, 0.75)');
  } else {
    topGrad.addColorStop(0, 'rgba(56, 189, 248, 0.22)');
    topGrad.addColorStop(1, 'rgba(12, 54, 78, 0.58)');
  }

  ctx.beginPath();
  ctx.moveTo(bl.x, bl.y);
  ctx.lineTo(br.x, br.y);
  ctx.lineTo(fr.x, fr.y);
  ctx.lineTo(fl.x, fl.y);
  ctx.closePath();
  ctx.fillStyle = topGrad;
  ctx.fill();

  // Inner crystalline facet highlight diagonal + animated crisp specular reflection
  ctx.beginPath();
  ctx.moveTo(bl.x, bl.y);
  ctx.lineTo(lerp(bl.x, br.x, 0.42), bl.y);
  ctx.lineTo(lerp(fl.x, fr.x, 0.25), fl.y);
  ctx.lineTo(fl.x, fl.y);
  ctx.closePath();
  ctx.fillStyle = tileState === 'current' || tileState === 'boosted' ? 'rgba(255, 255, 255, 0.16)' : 'rgba(255, 255, 255, 0.09)';
  ctx.fill();

  // Animated specular crystal glint ribbon sweeping across tile top
  const glintPhase = 0.5 + 0.5 * Math.sin(time * 1.9 - zNear * 0.55);
  const g0 = clamp(glintPhase * 0.72, 0.05, 0.72);
  const g1 = clamp(g0 + 0.18, 0.15, 0.95);
  ctx.beginPath();
  ctx.moveTo(lerp(bl.x, br.x, g0), bl.y);
  ctx.lineTo(lerp(bl.x, br.x, g1), bl.y);
  ctx.lineTo(lerp(fl.x, fr.x, clamp(g1 - 0.08, 0.08, 0.95)), fl.y);
  ctx.lineTo(lerp(fl.x, fr.x, clamp(g0 - 0.08, 0.02, 0.85)), fl.y);
  ctx.closePath();
  ctx.fillStyle =
    tileState === 'boosted'
      ? 'rgba(254, 240, 138, 0.24)'
      : tileState === 'current' || tileState === 'completed'
      ? 'rgba(224, 242, 254, 0.18)'
      : 'rgba(186, 230, 253, 0.08)';
  ctx.fill();

  // Crisp front-top bevel specular highlight line
  ctx.beginPath();
  ctx.moveTo(fl.x + 1, fl.y + 0.5);
  ctx.lineTo(fr.x - 1, fr.y + 0.5);
  ctx.strokeStyle =
    tileState === 'boosted' || tileState === 'current'
      ? 'rgba(255, 255, 255, 0.55)'
      : 'rgba(207, 250, 254, 0.24)';
  ctx.lineWidth = 1;
  ctx.stroke();

  // Rim border glow
  ctx.beginPath();
  ctx.moveTo(bl.x, bl.y);
  ctx.lineTo(br.x, br.y);
  ctx.lineTo(fr.x, fr.y);
  ctx.lineTo(fl.x, fl.y);
  ctx.closePath();
  ctx.lineWidth = tileState === 'current' || tileState === 'boosted' ? 1.6 : 1;
  ctx.strokeStyle =
    tileState === 'cracked'
      ? 'rgba(251, 113, 133, 0.95)'
      : tileState === 'boosted'
      ? 'rgba(254, 240, 138, 0.95)'
      : tileState === 'current'
      ? 'rgba(165, 243, 252, 0.9)'
      : tileState === 'completed'
      ? 'rgba(110, 231, 183, 0.65)'
      : 'rgba(56, 189, 248, 0.34)';
  ctx.stroke();

  // Jagged crimson fractures + expanding red shockwave ring when cracked
  if (tileState === 'cracked') {
    const cx = (fl.x + fr.x + bl.x + br.x) * 0.25;
    const cy = (fl.y + fr.y + bl.y + br.y) * 0.25;
    const rx = (fr.x - fl.x) * 0.4;
    const ry = (fl.y - bl.y) * 0.4;

    ctx.save();
    ctx.strokeStyle = '#fecdd3';
    ctx.shadowColor = '#f43f5e';
    ctx.shadowBlur = 8;
    ctx.lineWidth = 1.6;
    const crackAngles = [0.2, 1.35, 2.55, 3.85, 5.15];
    for (let i = 0; i < crackAngles.length; i++) {
      const a = crackAngles[i];
      const midX = cx + Math.cos(a + 0.18) * rx * 0.48;
      const midY = cy + Math.sin(a + 0.18) * ry * 0.48;
      const endX = cx + Math.cos(a) * rx * 0.95;
      const endY = cy + Math.sin(a) * ry * 0.95;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(midX, midY);
      ctx.lineTo(endX, endY);
      ctx.stroke();
    }

    // Expanding red shockwave ring
    if (actionAge < 0.85) {
      const waveT = actionAge / 0.85;
      ctx.strokeStyle = `rgba(244, 63, 94, ${(1 - waveT).toFixed(3)})`;
      ctx.lineWidth = 2.4 * (1 - waveT * 0.5);
      ctx.beginPath();
      ctx.ellipse(
        cx,
        cy,
        rx * (0.5 + waveT * 2.1),
        Math.max(4, ry * (0.5 + waveT * 2.1)),
        0,
        0,
        Math.PI * 2
      );
      ctx.stroke();
    }
    ctx.restore();
  }

  // Expanding emerald/cyan illumination ring on correct boost
  if (tileState === 'boosted' && actionAge < 0.75) {
    const cx = (fl.x + fr.x + bl.x + br.x) * 0.25;
    const cy = (fl.y + fr.y + bl.y + br.y) * 0.25;
    const rx = (fr.x - fl.x) * 0.42;
    const ry = (fl.y - bl.y) * 0.42;
    const waveT = actionAge / 0.75;
    ctx.save();
    ctx.strokeStyle = `rgba(110, 231, 183, ${(1 - waveT).toFixed(3)})`;
    ctx.lineWidth = 2.2 * (1 - waveT * 0.4);
    ctx.beginPath();
    ctx.ellipse(
      cx,
      cy,
      rx * (0.45 + waveT * 1.9),
      Math.max(4, ry * (0.45 + waveT * 1.9)),
      0,
      0,
      Math.PI * 2
    );
    ctx.stroke();
    ctx.restore();
  }
}

function drawHeroExplorer(
  ctx: CanvasRenderingContext2D,
  x: number,
  groundY: number,
  radius: number,
  hopHeight: number,
  wobbleX: number,
  time: number,
  actionType: SceneRenderState['actionType'],
  actionAge: number,
  combo: number
): void {
  const hoverBob = Math.sin(time * 4.2) * radius * 0.14;
  const hx = x + wobbleX;
  const hy = groundY - radius * 1.15 - hopHeight + hoverBob;

  ctx.save();

  // Projected 3D dynamic contact shadow on crystal tile (shrinks as hero hops)
  const shadowScale = clamp(1 - hopHeight / (radius * 4.5), 0.35, 1);
  drawDynamicShadow(
    ctx,
    hx,
    groundY + radius * 0.08,
    radius * 1.08 * shadowScale,
    radius * 0.34 * shadowScale,
    0.55 * shadowScale
  );

  // Combo Evolution Aura when combo >= 3 / >= 5
  if (combo >= 3) {
    drawComboEvolutionAura(ctx, hx, hy, radius * 1.38, combo, time);
  }

  // Outer orb glow halo
  const isWrong = actionType === 'wrong' && actionAge < 0.75;
  const isCorrect = actionType === 'correct' && actionAge < 0.8;
  const haloGrad = ctx.createRadialGradient(hx, hy, radius * 0.3, hx, hy, radius * 1.9);
  haloGrad.addColorStop(
    0,
    isWrong
      ? 'rgba(251, 113, 133, 0.55)'
      : isCorrect
      ? 'rgba(110, 231, 183, 0.65)'
      : 'rgba(34, 211, 238, 0.45)'
  );
  haloGrad.addColorStop(1, 'rgba(34, 211, 238, 0)');
  ctx.fillStyle = haloGrad;
  ctx.beginPath();
  ctx.arc(hx, hy, radius * 1.9, 0, Math.PI * 2);
  ctx.fill();

  // Floating crystal halo crown above explorer
  ctx.strokeStyle = isWrong ? '#fda4af' : '#67e8f9';
  ctx.lineWidth = Math.max(1.2, radius * 0.1);
  ctx.beginPath();
  ctx.ellipse(hx, hy - radius * 1.18, radius * 0.52, radius * 0.16, 0, 0, Math.PI * 2);
  ctx.stroke();

  // 3D shaded orb body
  const bodyGrad = ctx.createRadialGradient(
    hx - radius * 0.32,
    hy - radius * 0.35,
    radius * 0.12,
    hx,
    hy,
    radius
  );
  if (isWrong) {
    bodyGrad.addColorStop(0, '#fff1f2');
    bodyGrad.addColorStop(0.45, '#fb7185');
    bodyGrad.addColorStop(1, '#881337');
  } else if (isCorrect) {
    bodyGrad.addColorStop(0, '#ecfdf5');
    bodyGrad.addColorStop(0.42, '#34d399');
    bodyGrad.addColorStop(1, '#065f46');
  } else {
    bodyGrad.addColorStop(0, '#ecfeff');
    bodyGrad.addColorStop(0.45, '#22d3ee');
    bodyGrad.addColorStop(1, '#0e7490');
  }

  ctx.fillStyle = bodyGrad;
  ctx.beginPath();
  ctx.arc(hx, hy, radius, 0, Math.PI * 2);
  ctx.fill();

  // Glossy specular highlight
  ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
  ctx.beginPath();
  ctx.ellipse(
    hx - radius * 0.34,
    hy - radius * 0.38,
    radius * 0.28,
    radius * 0.16,
    -0.55,
    0,
    Math.PI * 2
  );
  ctx.fill();

  // Cute explorer visor faceplate
  ctx.fillStyle = 'rgba(4, 24, 38, 0.82)';
  ctx.beginPath();
  ctx.ellipse(hx, hy + radius * 0.04, radius * 0.64, radius * 0.38, 0, 0, Math.PI * 2);
  ctx.fill();

  // Expressive glowing eyes
  const eyeOffset = radius * 0.25;
  const eyeY = hy + radius * 0.02;
  ctx.strokeStyle = isWrong ? '#fda4af' : '#a5f3fc';
  ctx.fillStyle = isWrong ? '#fda4af' : '#a5f3fc';
  ctx.lineWidth = Math.max(1.3, radius * 0.11);
  ctx.lineCap = 'round';

  if (isCorrect || actionType === 'victory') {
    // Happy crescent eyes
    for (const dir of [-1, 1]) {
      ctx.beginPath();
      ctx.arc(hx + dir * eyeOffset, eyeY + radius * 0.06, radius * 0.14, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
    }
  } else if (isWrong) {
    // X-eyes on wrong wobble
    const s = radius * 0.11;
    for (const dir of [-1, 1]) {
      const ex = hx + dir * eyeOffset;
      ctx.beginPath();
      ctx.moveTo(ex - s, eyeY - s);
      ctx.lineTo(ex + s, eyeY + s);
      ctx.moveTo(ex + s, eyeY - s);
      ctx.lineTo(ex - s, eyeY + s);
      ctx.stroke();
    }
  } else {
    // Periodic cute blink
    const blinkCycle = time % 3.6;
    const blinking = blinkCycle > 3.46;
    for (const dir of [-1, 1]) {
      const ex = hx + dir * eyeOffset;
      if (blinking) {
        ctx.beginPath();
        ctx.moveTo(ex - radius * 0.11, eyeY);
        ctx.lineTo(ex + radius * 0.11, eyeY);
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.ellipse(ex, eyeY, radius * 0.1, radius * 0.14, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }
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
    p.vy += 120 * dt; // subtle gravity
    p.rot += p.vrot * dt;

    const alpha = clamp(1 - p.life / p.maxLife, 0, 1);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.fillStyle = p.color;

    if (p.shape === 'diamond') {
      const s = p.size;
      ctx.beginPath();
      ctx.moveTo(0, -s);
      ctx.lineTo(s * 0.65, 0);
      ctx.lineTo(0, s);
      ctx.lineTo(-s * 0.65, 0);
      ctx.closePath();
      ctx.fill();
    } else if (p.shape === 'shard') {
      const s = p.size;
      ctx.beginPath();
      ctx.moveTo(0, -s);
      ctx.lineTo(s * 0.55, s * 0.6);
      ctx.lineTo(-s * 0.7, s * 0.35);
      ctx.closePath();
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.arc(0, 0, p.size * 0.65, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  for (let i = floatingLabels.length - 1; i >= 0; i--) {
    const lb = floatingLabels[i];
    lb.life += dt;
    if (lb.life >= lb.maxLife) {
      floatingLabels.splice(i, 1);
      continue;
    }
    lb.y += lb.vy * dt;
    lb.vy *= Math.pow(0.25, dt);

    const t = lb.life / lb.maxLife;
    const alpha = t < 0.2 ? t / 0.2 : clamp(1 - (t - 0.2) / 0.8, 0, 1);
    const fontSize = Math.round(13 * lb.scale);

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.font = `700 ${fontSize}px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = lb.glow;
    ctx.shadowBlur = 10;
    ctx.fillStyle = lb.color;
    ctx.fillText(lb.text, lb.x, lb.y);
    ctx.restore();
  }
}

function drawHudPills(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  props: SceneRenderState['props']
): void {
  const compact = height < 165 || width < 380;
  const padX = compact ? 8 : 12;
  const padY = compact ? 7 : 10;
  const fontSize = compact ? 10.5 : 12;
  const pillH = compact ? 22 : 26;

  ctx.save();
  ctx.font = `600 ${fontSize}px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
  ctx.textBaseline = 'middle';

  // Top-left caption pill: Cầu Pha Lê 3D • Bước x/y
  const total = Math.max(1, props.totalSteps || 1);
  const step = clamp(props.currentStep, 0, total);
  const leftText = compact
    ? `Cầu Pha Lê • ${step}/${total}`
    : `Cầu Pha Lê 3D • Bước ${step}/${total}`;
  const leftW = ctx.measureText(leftText).width + (compact ? 22 : 28);

  drawRoundedRect(ctx, padX, padY, leftW, pillH, pillH * 0.5);
  ctx.fillStyle = 'rgba(4, 24, 38, 0.72)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(34, 211, 238, 0.45)';
  ctx.lineWidth = 1;
  ctx.stroke();

  // Glowing crystal indicator dot
  ctx.fillStyle = '#34d399';
  ctx.beginPath();
  ctx.arc(padX + (compact ? 10 : 12), padY + pillH * 0.5, compact ? 3 : 3.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#ecfeff';
  ctx.textAlign = 'left';
  ctx.fillText(leftText, padX + (compact ? 17 : 21), padY + pillH * 0.5 + 0.5);

  // Top-right combo / progress pill
  const showCombo = props.combo >= 2;
  const pct = Math.round(clamp(props.progress, 0, 1) * 100);
  const rightText = showCombo ? `Combo x${props.combo}` : `${pct}%`;
  const rightW = ctx.measureText(rightText).width + (compact ? 18 : 24);
  const rx = width - padX - rightW;

  drawRoundedRect(ctx, rx, padY, rightW, pillH, pillH * 0.5);
  ctx.fillStyle = showCombo ? 'rgba(6, 78, 59, 0.78)' : 'rgba(4, 24, 38, 0.72)';
  ctx.fill();
  ctx.strokeStyle =
    props.combo >= 3
      ? 'rgba(253, 224, 71, 0.8)'
      : showCombo
      ? 'rgba(52, 211, 153, 0.65)'
      : 'rgba(34, 211, 238, 0.4)';
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.fillStyle = props.combo >= 3 ? '#fef08a' : '#a7f3d0';
  ctx.textAlign = 'center';
  ctx.fillText(rightText, rx + rightW * 0.5, padY + pillH * 0.5 + 0.5);

  ctx.restore();
}

export function renderStage1Bridge3D(state: SceneRenderState): void {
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
    smoothProgress = lerp(smoothProgress, targetProgress, 1 - Math.exp(-9 * safeDt));
  }

  const proj = createProjection(width, height, parallaxX, parallaxY);
  const numTiles = clamp(props.totalSteps || 8, 5, 12);
  const zNearBridge = 2.05;
  const zFarBridge = 13.5;
  const tileDepth = (zFarBridge - zNearBridge) / numTiles;
  const bridgeHalfW = 1.05;

  // Compute portal & hero projected coordinates for event particle seeding
  const portalPos = proj.project(0, 0.72, zFarBridge + 1.0);
  const portalRadius = clamp(portalPos.scale * 0.72, 14, Math.min(width, height) * 0.16);

  const heroZ = lerp(zNearBridge + tileDepth * 0.45, zFarBridge - tileDepth * 0.35, smoothProgress);
  const heroProj = proj.project(0, 0, heroZ);

  // Trigger particles & floating text on eventSeq change
  if (props.eventSeq !== lastSeenEventSeq) {
    const isInitial = lastSeenEventSeq === -1;
    lastSeenEventSeq = props.eventSeq;
    if (props.eventSeq === 0) {
      particles.length = 0;
      floatingLabels.length = 0;
    } else if (!isInitial) {
      seedEventParticles(
        actionType,
        heroProj.x,
        heroProj.y,
        portalPos.x,
        portalPos.y,
        width,
        height,
        props.lastDeltaText,
        props.combo
      );
    }
  }

  // Continuous golden/cyan crystal fireworks during victory
  if (actionType === 'victory' && time - lastVictoryBurstTime > 0.65) {
    lastVictoryBurstTime = time;
    const scaleFactor = clamp(Math.min(width, height) / 220, 0.65, 1.35);
    const fx = portalPos.x + (Math.random() - 0.5) * width * 0.42;
    const fy = portalPos.y + (Math.random() - 0.5) * height * 0.26;
    spawnFireworkBurst(fx, fy, scaleFactor);
  }

  ctx.save();
  ctx.translate(shakeX, shakeY);

  // 1. Sky, stars & aurora ribbons (with 3D depth parallax)
  drawSkyAndAurora(ctx, width, height, proj.horizonY, time, parallaxX, parallaxY);

  // 2. Chasm flanking cliffs & floating crystals (with 3D depth parallax)
  drawChasmCrystals(ctx, width, height, proj.horizonY, time, parallaxX, parallaxY);

  // 2.5 Volumetric god-ray light shafts descending over the chasm
  drawVolumetricLightShafts(ctx, width, height, proj.horizonY, time, parallaxX);

  // 3. Glowing portal at vanishing point (+ 3D Victory Portal vortex on victory)
  drawPortal(
    ctx,
    portalPos.x,
    portalPos.y,
    portalRadius,
    time,
    actionType === 'victory' || smoothProgress >= 0.99,
    smoothProgress
  );
  if (actionType === 'victory') {
    drawVictoryPortal3D(ctx, portalPos.x, portalPos.y, portalRadius * 1.48, time, actionAge);
  }

  // 4. Perspective 3D glowing crystal bridge (draw back-to-front for proper painter's order)
  const activeTileIndex = clamp(
    Math.floor(smoothProgress * numTiles),
    0,
    numTiles - 1
  );

  // Subtle glowing guide rails along bridge sides
  ctx.save();
  for (const side of [-1, 1]) {
    const pNear = proj.project(side * (bridgeHalfW + 0.14), 0.08, zNearBridge);
    const pFar = proj.project(side * (bridgeHalfW + 0.14), 0.08, zFarBridge);
    const railGrad = ctx.createLinearGradient(pNear.x, pNear.y, pFar.x, pFar.y);
    railGrad.addColorStop(0, 'rgba(34, 211, 238, 0.55)');
    railGrad.addColorStop(1, 'rgba(16, 185, 129, 0.25)');
    ctx.strokeStyle = railGrad;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(pNear.x, pNear.y);
    ctx.lineTo(pFar.x, pFar.y);
    ctx.stroke();
  }
  ctx.restore();

  const gap = tileDepth * 0.09;
  for (let i = numTiles - 1; i >= 0; i--) {
    const z0 = zNearBridge + i * tileDepth + gap * 0.5;
    const z1 = zNearBridge + (i + 1) * tileDepth - gap * 0.5;
    let tileState: 'completed' | 'current' | 'upcoming' | 'cracked' | 'boosted' = 'upcoming';

    if (i < activeTileIndex || actionType === 'victory') {
      tileState = 'completed';
    } else if (i === activeTileIndex) {
      if (actionType === 'wrong' && actionAge < 1.15) {
        tileState = 'cracked';
      } else if (actionType === 'correct' && actionAge < 0.9) {
        tileState = 'boosted';
      } else {
        tileState = 'current';
      }
    }

    drawCrystalTile(ctx, proj, z0, z1, bridgeHalfW, tileState, time, actionAge);
  }

  // 5. Cute 3D-shaded glowing explorer orb
  const heroRadius = clamp(heroProj.scale * 0.24, 9, Math.min(width, height) * 0.11);
  let hopHeight = 0;
  if (actionType === 'correct' && actionAge < 0.8) {
    const hopT = actionAge / 0.8;
    hopHeight = Math.sin(hopT * Math.PI) * heroRadius * 2.25;
  } else if (actionType === 'victory') {
    hopHeight = Math.abs(Math.sin(time * 5.2)) * heroRadius * 1.1;
  }

  let wobbleX = 0;
  if (actionType === 'wrong' && actionAge < 0.7) {
    const decay = 1 - actionAge / 0.7;
    wobbleX = Math.sin(actionAge * 40) * heroRadius * 0.55 * decay;
  }

  drawHeroExplorer(
    ctx,
    heroProj.x,
    heroProj.y,
    heroRadius,
    hopHeight,
    wobbleX,
    time,
    actionType,
    actionAge,
    props.combo
  );

  // 6. Crystal sparkles, shards, fireworks & floating text
  updateAndDrawParticles(ctx, safeDt);

  ctx.restore();

  // 7. Crisp HUD caption pills (unshaken)
  drawHudPills(ctx, width, height, props);
}
