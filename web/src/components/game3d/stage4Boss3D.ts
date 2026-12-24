import type { SceneRenderState } from './types';
import { drawDynamicShadow, drawComboEvolutionAura, drawVictoryPortal3D } from './fx3dHelpers';

interface BossParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  color: string;
  shape: 'spark' | 'shard' | 'star' | 'ring';
  rot: number;
  vrot: number;
  gravity: number;
}

interface BossShard {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  vrot: number;
  color: string;
  edge: string;
}

interface DamagePopup {
  x: number;
  y: number;
  vy: number;
  text: string;
  subText?: string;
  color: string;
  life: number;
  maxLife: number;
}

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

const MAX_PARTICLES = 180;

// Unit octahedron vertices & triangular faces for the 3D Geometric Boss
const OCTA_VERTS: Vec3[] = [
  { x: 0, y: -1.18, z: 0 }, // 0 top
  { x: 1, y: 0, z: 0 },     // 1 right
  { x: 0, y: 0, z: 1 },     // 2 front
  { x: -1, y: 0, z: 0 },    // 3 left
  { x: 0, y: 0, z: -1 },    // 4 back
  { x: 0, y: 1.18, z: 0 },  // 5 bottom
];

const OCTA_FACES: Array<[number, number, number]> = [
  [0, 1, 2],
  [0, 2, 3],
  [0, 3, 4],
  [0, 4, 1],
  [5, 2, 1],
  [5, 3, 2],
  [5, 4, 3],
  [5, 1, 4],
];

// Lightweight module-level state
let lastEventSeq = -1;
let displayHpPct = 100;
let bossShattered = false;
let fireworkCooldown = 0;
const particles: BossParticle[] = [];
const bossShards: BossShard[] = [];
const popups: DamagePopup[] = [];

// Deterministic ambient magma embers (zero per-frame allocations)
const MAGMA_EMBERS = Array.from({ length: 22 }, (_, i) => {
  const s1 = Math.sin(i * 57.3 + 11.7) * 43758.5453;
  const s2 = Math.sin(i * 131.9 + 29.1) * 24634.6345;
  const s3 = Math.sin(i * 83.1 + 7.3) * 19531.1234;
  return {
    nx: s1 - Math.floor(s1),
    phase: s2 - Math.floor(s2),
    speed: 0.14 + (s3 - Math.floor(s3)) * 0.22,
    size: 1.2 + (s1 - Math.floor(s1)) * 2.1,
    depth: 0.55 + (s2 - Math.floor(s2)) * 1.15,
  };
});

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function pushParticle(p: BossParticle): void {
  if (particles.length >= MAX_PARTICLES) {
    particles.shift();
  }
  particles.push(p);
}

function spawnBurst(
  x: number,
  y: number,
  count: number,
  colors: string[],
  shape: BossParticle['shape'],
  speedMin: number,
  speedMax: number,
  gravity = 80,
  sizeMin = 2.2,
  sizeMax = 5.8
): void {
  for (let i = 0; i < count; i++) {
    const a = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.55;
    const sp = lerp(speedMin, speedMax, Math.random());
    const maxLife = 0.48 + Math.random() * 0.58;
    pushParticle({
      x,
      y,
      vx: Math.cos(a) * sp,
      vy: Math.sin(a) * sp - (gravity > 0 ? 25 : 0),
      size: lerp(sizeMin, sizeMax, Math.random()),
      life: maxLife,
      maxLife,
      color: colors[i % colors.length],
      shape,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 9,
      gravity,
    });
  }
}

function rotate3D(v: Vec3, rx: number, ry: number, rz: number): Vec3 {
  // Rotate around Y
  const cy = Math.cos(ry);
  const sy = Math.sin(ry);
  const x1 = v.x * cy - v.z * sy;
  const z1 = v.x * sy + v.z * cy;
  const y1 = v.y;

  // Rotate around X
  const cx = Math.cos(rx);
  const sx = Math.sin(rx);
  const y2 = y1 * cx - z1 * sx;
  const z2 = y1 * sx + z1 * cx;
  const x2 = x1;

  // Rotate around Z
  const cz = Math.cos(rz);
  const sz = Math.sin(rz);
  return {
    x: x2 * cz - y2 * sz,
    y: x2 * sz + y2 * cz,
    z: z2,
  };
}

function drawStar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  rot: number
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const rad = i % 2 === 0 ? r : r * 0.4;
    const a = (i * Math.PI) / 4;
    if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
    else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawEnergyPillar(
  ctx: CanvasRenderingContext2D,
  x: number,
  baseY: number,
  pillarW: number,
  pillarH: number,
  time: number,
  phase: number,
  alertRed: boolean
): void {
  const topY = baseY - pillarH;
  const pulse = 0.65 + 0.35 * Math.sin(time * 3.1 + phase);
  const accent = alertRed ? '244, 63, 94' : '99, 102, 241';
  const glowColor = alertRed ? '#f43f5e' : '#38bdf8';

  ctx.save();
  // Obsidian column body (left lit face + right dark face)
  ctx.fillStyle = '#141126';
  ctx.fillRect(x - pillarW * 0.5, topY, pillarW * 0.55, pillarH);
  ctx.fillStyle = '#0a0817';
  ctx.fillRect(x + pillarW * 0.05, topY, pillarW * 0.45, pillarH);

  // Glowing vertical energy rune seam
  ctx.fillStyle = `rgba(${accent}, ${(0.45 + 0.45 * pulse).toFixed(2)})`;
  ctx.fillRect(x - pillarW * 0.1, topY + pillarH * 0.12, pillarW * 0.2, pillarH * 0.78);

  // Top energy cap crystal
  ctx.beginPath();
  ctx.moveTo(x, topY - pillarW * 0.65);
  ctx.lineTo(x + pillarW * 0.58, topY);
  ctx.lineTo(x, topY + pillarW * 0.25);
  ctx.lineTo(x - pillarW * 0.58, topY);
  ctx.closePath();
  ctx.fillStyle = glowColor;
  ctx.globalAlpha = 0.75 + 0.25 * pulse;
  ctx.fill();

  // Pillar outline
  ctx.globalAlpha = 1;
  ctx.strokeStyle = `rgba(${accent}, 0.55)`;
  ctx.lineWidth = 1;
  ctx.strokeRect(x - pillarW * 0.5, topY, pillarW, pillarH);
  ctx.restore();
}

function drawJaggedMagmaBeam(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  alpha: number,
  seed: number
): void {
  const segments = 10;
  const pts: Array<{ x: number; y: number }> = [{ x: x1, y: y1 }];
  for (let i = 1; i < segments; i++) {
    const t = i / segments;
    const jitter =
      Math.sin(seed * 19.7 + i * 11.3) * (1 - Math.abs(t - 0.5) * 1.45) * 24;
    pts.push({
      x: lerp(x1, x2, t) + jitter,
      y: lerp(y1, y2, t),
    });
  }
  pts.push({ x: x2, y: y2 });

  ctx.save();
  ctx.globalAlpha = clamp(alpha, 0, 1);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Outer crimson-magma glow
  ctx.beginPath();
  pts.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
  ctx.strokeStyle = '#dc2626';
  ctx.lineWidth = 9;
  ctx.shadowColor = '#f97316';
  ctx.shadowBlur = 18;
  ctx.stroke();

  // Mid molten orange core
  ctx.strokeStyle = '#fb923c';
  ctx.lineWidth = 4;
  ctx.stroke();

  // White-hot center
  ctx.shadowBlur = 0;
  ctx.strokeStyle = '#fef08a';
  ctx.lineWidth = 1.6;
  ctx.stroke();
  ctx.restore();
}

function drawHeroLaserBeam(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  intensity: number,
  time: number
): void {
  ctx.save();
  ctx.globalAlpha = clamp(intensity, 0, 1);
  ctx.lineCap = 'round';

  // Outer golden-cyan aura beam
  const beamW = 14 * intensity + Math.sin(time * 50) * 2;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.55)';
  ctx.lineWidth = beamW * 1.6;
  ctx.shadowColor = '#38bdf8';
  ctx.shadowBlur = 22;
  ctx.stroke();

  // Mid golden plasma beam
  ctx.strokeStyle = '#fbbf24';
  ctx.lineWidth = beamW * 0.72;
  ctx.shadowColor = '#fde047';
  ctx.shadowBlur = 12;
  ctx.stroke();

  // White-cyan razor core
  ctx.shadowBlur = 0;
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = Math.max(2, beamW * 0.3);
  ctx.stroke();

  // Spiral energy ribbon around the laser
  ctx.beginPath();
  const steps = 18;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const bx = lerp(x1, x2, t);
    const by = lerp(y1, y2, t);
    const wave = Math.sin(t * 14 - time * 32) * (10 * intensity);
    if (i === 0) ctx.moveTo(bx + wave, by);
    else ctx.lineTo(bx + wave, by);
  }
  ctx.strokeStyle = 'rgba(254, 240, 138, 0.85)';
  ctx.lineWidth = 1.8;
  ctx.stroke();

  ctx.restore();
}

function drawOrbitRing(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  tiltAngle: number,
  startA: number,
  endA: number,
  color: string,
  lineWidth: number
): void {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(tiltAngle);
  ctx.beginPath();
  ctx.ellipse(0, 0, rx, ry, 0, startA, endA);
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.stroke();
  ctx.restore();
}

export function renderStage4Boss3D(state: SceneRenderState): void {
  const { ctx, width, height, time, props, actionAge, actionType, shakeX, shakeY } = state;
  if (width <= 0 || height <= 0) return;
  const dt = clamp(state.dt || 0.016, 0.001, 0.05);

  const isCompact = height < 260;
  const parallaxX = Number.isFinite(state.parallaxX) ? clamp(state.parallaxX!, -1, 1) : 0;
  const parallaxY = Number.isFinite(state.parallaxY) ? clamp(state.parallaxY!, -1, 1) : 0;
  const cx = width * 0.5;
  const vpX = cx + parallaxX * width * 0.04;
  const horizonY = height * (isCompact ? 0.5 : 0.46) + parallaxY * height * 0.03;

  // Target HP tracking
  const targetHpPct = clamp(
    actionType === 'victory' ? 0 : (props.bossHpPct ?? Math.round((1 - props.progress) * 100)),
    0,
    100
  );
  if (Math.abs(targetHpPct - displayHpPct) > 65 && props.eventSeq <= 1) {
    displayHpPct = targetHpPct;
  } else {
    displayHpPct = lerp(displayHpPct, targetHpPct, 1 - Math.exp(-dt * 5.2));
  }

  // Boss & Hero anchor coordinates (leaving top space for HP bar and bottom space for status badge)
  const bossBaseY = isCompact ? height * 0.44 : height * 0.39;
  const bossRadius = clamp(Math.min(width * 0.13, isCompact ? 28 : 48), 22, 52);
  const heroY = isCompact ? height * 0.77 : height * 0.8;
  const heroScale = isCompact ? 0.78 : 1.05;

  // Boss recoil on correct hit + 3D hover parallax perspective
  const isBossHit = actionType === 'correct' && actionAge < 0.75;
  const recoilY = isBossHit ? -Math.sin(clamp(actionAge / 0.45, 0, 1) * Math.PI) * (isCompact ? 10 : 18) : 0;
  const recoilX = isBossHit ? Math.sin(actionAge * 45) * (1 - actionAge / 0.75) * 6 : 0;
  const bossHover = Math.sin(time * 2.2) * (isCompact ? 3.5 : 6);
  const bossX = cx + recoilX + parallaxX * width * 0.032;
  const bossY = bossBaseY + bossHover + recoilY + parallaxY * height * 0.025;

  // Reset shatter state if a new battle starts (HP > 0 and not victory)
  if (actionType !== 'victory' && targetHpPct > 0) {
    bossShattered = false;
    if (bossShards.length > 0) bossShards.length = 0;
  }

  // Detect eventSeq changes to seed particles & popups
  if (props.eventSeq !== lastEventSeq) {
    lastEventSeq = props.eventSeq;

    if (actionType === 'correct') {
      spawnBurst(
        bossX,
        bossY,
        28,
        ['#38bdf8', '#fde047', '#ffffff', '#f97316'],
        'spark',
        65,
        205,
        40,
        2.5,
        5.5
      );
      popups.push({
        x: bossX + (Math.random() - 0.5) * 28,
        y: bossY - bossRadius * 0.4,
        vy: -42,
        text: props.combo >= 3 ? 'CRIT!' : 'HIT!',
        subText: props.lastDeltaText || '-HP',
        color: props.combo >= 3 ? '#fde047' : '#38bdf8',
        life: 1.05,
        maxLife: 1.05,
      });
    } else if (actionType === 'wrong') {
      // Sparks spraying off Hero's energy shield
      spawnBurst(
        cx,
        heroY - 18 * heroScale,
        24,
        ['#f97316', '#ef4444', '#fde047', '#fb7185'],
        'spark',
        65,
        185,
        120,
        2.4,
        5.2
      );
      popups.push({
        x: cx,
        y: heroY - 34 * heroScale,
        vy: -30,
        text: props.lastDeltaText || 'PHẢN ĐÒN!',
        color: '#fb7185',
        life: 0.95,
        maxLife: 0.95,
      });
    } else if (actionType === 'victory') {
      bossShattered = true;
      bossShards.length = 0;
      const shardColors = ['#38bdf8', '#fde047', '#6366f1', '#1e1b4b', '#f59e0b'];
      for (let s = 0; s < 28; s++) {
        const a = (Math.PI * 2 * s) / 28 + (Math.random() - 0.5) * 0.3;
        const sp = 75 + Math.random() * 190;
        bossShards.push({
          x: bossX + (Math.random() - 0.5) * 16,
          y: bossY + (Math.random() - 0.5) * 16,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp - 45,
          size: 5 + Math.random() * 9,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 10,
          color: shardColors[s % shardColors.length],
          edge: s % 2 === 0 ? '#fef08a' : '#7dd3fc',
        });
      }
      spawnBurst(
        bossX,
        bossY,
        42,
        ['#fde047', '#38bdf8', '#ffffff', '#f59e0b'],
        'star',
        75,
        235,
        50,
        3.5,
        7.5
      );
    }
  }

  // Victory continuous fireworks
  if (actionType === 'victory') {
    fireworkCooldown -= dt;
    if (fireworkCooldown <= 0) {
      fireworkCooldown = 0.5 + Math.random() * 0.35;
      const fx = width * (0.16 + Math.random() * 0.68);
      const fy = height * (0.14 + Math.random() * 0.38);
      spawnBurst(
        fx,
        fy,
        24,
        ['#fde047', '#38bdf8', '#a855f7', '#ffffff'],
        'star',
        50,
        145,
        45,
        2.6,
        5.8
      );
    }
  }

  // Update particles, boss shards, popups
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.life -= dt;
    if (p.life <= 0) {
      particles.splice(i, 1);
      continue;
    }
    p.vy += p.gravity * dt;
    p.vx *= 1 - dt * 1.15;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.rot += p.vrot * dt;
  }

  for (let i = 0; i < bossShards.length; i++) {
    const sh = bossShards[i];
    sh.vy += 170 * dt;
    sh.vx *= 1 - dt * 0.45;
    sh.x += sh.vx * dt;
    sh.y += sh.vy * dt;
    sh.rot += sh.vrot * dt;
  }

  for (let i = popups.length - 1; i >= 0; i--) {
    const pop = popups[i];
    pop.life -= dt;
    if (pop.life <= 0) {
      popups.splice(i, 1);
      continue;
    }
    pop.y += pop.vy * dt;
    pop.vy *= 1 - dt * 1.8;
  }

  ctx.save();
  ctx.translate(shakeX, shakeY);

  // 1. Volcanic-Obsidian & Electric-Indigo Backdrop
  const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
  bgGrad.addColorStop(0, '#070614');
  bgGrad.addColorStop(0.42, '#160d2e');
  bgGrad.addColorStop(0.54, '#2b0f24');
  bgGrad.addColorStop(1, '#090710');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(-12, -12, width + 24, height + 24);

  // Atmospheric electric-indigo / magma horizon glow
  const horizonGlow = ctx.createRadialGradient(
    cx,
    horizonY,
    8,
    cx,
    horizonY,
    Math.max(width, height) * 0.62
  );
  horizonGlow.addColorStop(
    0,
    actionType === 'victory'
      ? 'rgba(56, 189, 248, 0.34)'
      : actionType === 'wrong' && actionAge < 0.7
        ? 'rgba(239, 68, 68, 0.38)'
        : 'rgba(234, 88, 12, 0.24)'
  );
  horizonGlow.addColorStop(0.48, 'rgba(79, 70, 229, 0.16)');
  horizonGlow.addColorStop(1, 'rgba(7, 6, 20, 0)');
  ctx.fillStyle = horizonGlow;
  ctx.fillRect(0, 0, width, height);

  // 2. 3D Perspective Obsidian Arena Floor with Magma Cracks
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, horizonY, width, height - horizonY);
  ctx.clip();

  const floorGrad = ctx.createLinearGradient(0, horizonY, 0, height);
  floorGrad.addColorStop(0, '#1a0c24');
  floorGrad.addColorStop(0.35, '#120d1f');
  floorGrad.addColorStop(1, '#090712');
  ctx.fillStyle = floorGrad;
  ctx.fillRect(0, horizonY, width, height - horizonY);

  // Perspective grid lines converging to vanishing point (vpX, horizonY)
  ctx.strokeStyle = 'rgba(99, 102, 241, 0.24)';
  ctx.lineWidth = 1;
  const spokeCount = 10;
  for (let i = -spokeCount; i <= spokeCount; i++) {
    const bottomX = cx + i * (width * 0.12) - parallaxX * 10;
    ctx.beginPath();
    ctx.moveTo(vpX, horizonY);
    ctx.lineTo(bottomX, height);
    ctx.stroke();
  }

  // Horizontal perspective depth rings
  const ringRows = 7;
  for (let r = 1; r <= ringRows; r++) {
    const t = Math.pow(r / ringRows, 1.85);
    const ry = lerp(horizonY, height, t);
    ctx.beginPath();
    ctx.moveTo(0, ry);
    ctx.lineTo(width, ry);
    ctx.strokeStyle = `rgba(99, 102, 241, ${(0.08 + t * 0.24).toFixed(2)})`;
    ctx.stroke();
  }

  // Glowing Volcanic Magma Cracks in perspective
  const magmaPulse = 0.65 + 0.35 * Math.sin(time * 2.8);
  const drawMagmaCrack = (side: -1 | 1, offset: number) => {
    ctx.save();
    ctx.beginPath();
    const startX = cx + side * width * offset;
    ctx.moveTo(startX, horizonY + 4);
    ctx.lineTo(cx + side * width * (offset + 0.08), lerp(horizonY, height, 0.28));
    ctx.lineTo(cx + side * width * (offset + 0.03), lerp(horizonY, height, 0.56));
    ctx.lineTo(cx + side * width * (offset + 0.17), lerp(horizonY, height, 0.82));
    ctx.lineTo(cx + side * width * (offset + 0.24), height + 4);
    ctx.strokeStyle = `rgba(249, 115, 22, ${(0.45 * magmaPulse).toFixed(2)})`;
    ctx.lineWidth = 4.2;
    ctx.shadowColor = '#ea580c';
    ctx.shadowBlur = 10;
    ctx.stroke();

    ctx.shadowBlur = 0;
    ctx.strokeStyle = `rgba(253, 224, 71, ${(0.65 * magmaPulse).toFixed(2)})`;
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.restore();
  };

  drawMagmaCrack(-1, 0.09);
  drawMagmaCrack(1, 0.1);
  drawMagmaCrack(-1, 0.26);
  drawMagmaCrack(1, 0.27);
  ctx.restore();

  // Horizon glowing seam
  ctx.beginPath();
  ctx.moveTo(0, horizonY);
  ctx.lineTo(width, horizonY);
  ctx.strokeStyle = 'rgba(129, 140, 248, 0.45)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // 3. Flanking 3D Energy Pillars in Depth Perspective (with foreground/background parallax)
  const alertRed = actionType === 'wrong' && actionAge < 0.75;
  const backShiftX = parallaxX * 10;
  const backShiftY = parallaxY * 5;
  const frontShiftX = parallaxX * 22;
  const frontShiftY = parallaxY * 10;
  // Back pair (smaller, near horizon)
  drawEnergyPillar(
    ctx,
    width * 0.19 + backShiftX,
    horizonY + (isCompact ? 12 : 22) + backShiftY,
    isCompact ? 10 : 14,
    isCompact ? 38 : 66,
    time,
    0.5,
    alertRed
  );
  drawEnergyPillar(
    ctx,
    width * 0.81 + backShiftX,
    horizonY + (isCompact ? 12 : 22) + backShiftY,
    isCompact ? 10 : 14,
    isCompact ? 38 : 66,
    time,
    2.1,
    alertRed
  );
  // Front pair (taller, closer to viewer)
  drawEnergyPillar(
    ctx,
    width * 0.08 + frontShiftX,
    horizonY + (isCompact ? 34 : 64) + frontShiftY,
    isCompact ? 14 : 20,
    isCompact ? 58 : 104,
    time,
    1.2,
    alertRed
  );
  drawEnergyPillar(
    ctx,
    width * 0.92 + frontShiftX,
    horizonY + (isCompact ? 34 : 64) + frontShiftY,
    isCompact ? 14 : 20,
    isCompact ? 58 : 104,
    time,
    3.4,
    alertRed
  );

  // 3.5 Floating Magma Embers rising in 3D depth parallax
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < MAGMA_EMBERS.length; i++) {
    const em = MAGMA_EMBERS[i];
    const progressY = (em.phase + time * em.speed) % 1;
    const ex =
      em.nx * width +
      Math.sin(time * 2.1 + i * 1.7) * 10 * em.depth +
      parallaxX * (8 + em.depth * 14);
    const ey = lerp(height * 0.96, height * 0.08, progressY) + parallaxY * 6 * em.depth;
    const eAlpha = Math.sin(progressY * Math.PI) * 0.72;
    ctx.fillStyle =
      i % 3 === 0
        ? `rgba(253, 224, 71, ${eAlpha.toFixed(3)})`
        : `rgba(249, 115, 22, ${eAlpha.toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(ex, ey, em.size * em.depth, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // 4. Render 3D Geometric Boss (or Shattered Victory Shards)
  const isBossCounter = actionType === 'wrong' && actionAge < 0.8;
  const hitFlash = isBossHit ? Math.max(0, 1 - actionAge / 0.32) : 0;

  if (!bossShattered && actionType !== 'victory') {
    const bossScale = actionType === 'defeat' ? 1.15 : 1;
    const br = bossRadius * bossScale;

    // Back halves of orbiting 3D energy rings (behind Boss)
    drawOrbitRing(
      ctx,
      bossX,
      bossY,
      br * 1.55,
      br * 0.42,
      Math.sin(time * 0.7) * 0.25 + 0.22,
      Math.PI,
      Math.PI * 2,
      isBossCounter ? 'rgba(244, 63, 94, 0.7)' : 'rgba(99, 102, 241, 0.65)',
      2
    );
    drawOrbitRing(
      ctx,
      bossX,
      bossY,
      br * 1.32,
      br * 0.36,
      -0.38 - Math.cos(time * 0.8) * 0.2,
      Math.PI,
      Math.PI * 2,
      'rgba(249, 115, 22, 0.65)',
      1.6
    );

    // Dramatic 3D dynamic shadow beneath Boss on arena floor
    const shadowW = br * 1.32;
    drawDynamicShadow(
      ctx,
      bossX,
      horizonY + (isCompact ? 10 : 18),
      shadowW,
      shadowW * 0.26,
      0.66
    );

    // Inner glowing magma-indigo core aura
    const coreAura = ctx.createRadialGradient(bossX, bossY, 2, bossX, bossY, br * 1.45);
    coreAura.addColorStop(
      0,
      hitFlash > 0.1
        ? 'rgba(255, 255, 255, 0.95)'
        : isBossCounter
          ? 'rgba(244, 63, 94, 0.75)'
          : 'rgba(139, 92, 246, 0.55)'
    );
    coreAura.addColorStop(0.55, 'rgba(234, 88, 12, 0.22)');
    coreAura.addColorStop(1, 'rgba(15, 10, 36, 0)');
    ctx.fillStyle = coreAura;
    ctx.beginPath();
    ctx.arc(bossX, bossY, br * 1.45, 0, Math.PI * 2);
    ctx.fill();

    // Project 3D Rotating Octahedron Armor (subtly reacts to camera parallax)
    const rx = Math.sin(time * 0.9) * 0.28 + parallaxY * 0.2;
    const ry = time * (isBossCounter ? 1.8 : 0.75) + parallaxX * 0.26;
    const rz = Math.cos(time * 0.65) * 0.14;
    const fov = 3.2;

    const proj = OCTA_VERTS.map((v) => {
      const r = rotate3D(v, rx, ry, rz);
      const persp = fov / (fov - r.z);
      return {
        x: bossX + r.x * br * persp,
        y: bossY + r.y * br * persp,
        z: r.z,
      };
    });

    // Painter's algorithm sort (back to front)
    const sortedFaces = OCTA_FACES.map((f) => ({
      f,
      avgZ: (proj[f[0]].z + proj[f[1]].z + proj[f[2]].z) / 3,
    })).sort((a, b) => a.avgZ - b.avgZ);

    for (let i = 0; i < sortedFaces.length; i++) {
      const { f, avgZ } = sortedFaces[i];
      const p0 = proj[f[0]];
      const p1 = proj[f[1]];
      const p2 = proj[f[2]];

      // Backface culling via 2D cross product
      const cross = (p1.x - p0.x) * (p2.y - p0.y) - (p1.y - p0.y) * (p2.x - p0.x);
      if (cross < 0) continue;

      const light = clamp((avgZ + 0.85) / 1.7, 0.2, 1);

      ctx.beginPath();
      ctx.moveTo(p0.x, p0.y);
      ctx.lineTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.closePath();

      if (hitFlash > 0.05) {
        const mix = hitFlash;
        ctx.fillStyle = `rgba(${Math.round(lerp(42, 255, mix))}, ${Math.round(lerp(28, 250, mix))}, ${Math.round(lerp(88, 255, mix))}, 0.92)`;
      } else {
        const rCol = Math.round(lerp(22, 68, light) + (isBossCounter ? 75 : 0));
        const gCol = Math.round(lerp(16, 36, light));
        const bCol = Math.round(lerp(48, 128, light));
        ctx.fillStyle = `rgba(${rCol}, ${gCol}, ${bCol}, 0.92)`;
      }
      ctx.fill();

      // Specular energy sheen on lit octahedron facets
      if (hitFlash <= 0.05 && light > 0.48) {
        const sheenAlpha = clamp((light - 0.45) * 0.65, 0, 0.38);
        const sheenGrad = ctx.createLinearGradient(p0.x, p0.y, (p1.x + p2.x) * 0.5, (p1.y + p2.y) * 0.5);
        sheenGrad.addColorStop(
          0,
          isBossCounter
            ? `rgba(254, 205, 211, ${(sheenAlpha * 1.15).toFixed(3)})`
            : `rgba(186, 230, 253, ${sheenAlpha.toFixed(3)})`
        );
        sheenGrad.addColorStop(1, 'rgba(99, 102, 241, 0)');
        ctx.fillStyle = sheenGrad;
        ctx.fill();
      }

      ctx.strokeStyle =
        hitFlash > 0.1
          ? '#ffffff'
          : isBossCounter
            ? 'rgba(251, 113, 133, 0.95)'
            : 'rgba(249, 115, 22, 0.78)';
      ctx.lineWidth = 1.4;
      ctx.stroke();
    }

    // Glowing Magma Eyes on front face of Boss
    const eyeSpread = br * 0.34;
    const eyeY = bossY - br * 0.08;
    const eyeW = br * 0.24;
    const eyeH = br * (isBossCounter ? 0.16 : 0.11);

    ctx.save();
    ctx.shadowColor = isBossCounter ? '#ef4444' : '#f97316';
    ctx.shadowBlur = isBossCounter ? 16 : 10;
    ctx.fillStyle = isBossCounter ? '#fecdd3' : '#fde047';

    // Left angled eye
    ctx.beginPath();
    ctx.moveTo(bossX - eyeSpread - eyeW * 0.6, eyeY - eyeH * 0.7);
    ctx.lineTo(bossX - eyeSpread + eyeW * 0.6, eyeY + eyeH * 0.2);
    ctx.lineTo(bossX - eyeSpread - eyeW * 0.15, eyeY + eyeH * 0.75);
    ctx.closePath();
    ctx.fill();

    // Right angled eye
    ctx.beginPath();
    ctx.moveTo(bossX + eyeSpread + eyeW * 0.6, eyeY - eyeH * 0.7);
    ctx.lineTo(bossX + eyeSpread - eyeW * 0.6, eyeY + eyeH * 0.2);
    ctx.lineTo(bossX + eyeSpread + eyeW * 0.15, eyeY + eyeH * 0.75);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Front halves of orbiting 3D energy rings (in front of Boss)
    drawOrbitRing(
      ctx,
      bossX,
      bossY,
      br * 1.55,
      br * 0.42,
      Math.sin(time * 0.7) * 0.25 + 0.22,
      0,
      Math.PI,
      isBossCounter ? 'rgba(251, 113, 133, 0.92)' : 'rgba(56, 189, 248, 0.85)',
      2.3
    );
    drawOrbitRing(
      ctx,
      bossX,
      bossY,
      br * 1.32,
      br * 0.36,
      -0.38 - Math.cos(time * 0.8) * 0.2,
      0,
      Math.PI,
      'rgba(253, 224, 71, 0.85)',
      1.8
    );

    // Plasma shockwave ring on Boss hit
    if (isBossHit) {
      const waveT = clamp(actionAge / 0.65, 0, 1);
      const swR = br * (0.8 + waveT * 1.9);
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(bossX, bossY, swR, swR * 0.45, 0, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(56, 189, 248, ${(1 - waveT).toFixed(2)})`;
      ctx.lineWidth = 3.5 * (1 - waveT * 0.6);
      ctx.stroke();
      ctx.restore();
    }
  } else {
    // Victory: 3D Victory Portal opening behind the defeated Boss + Shattered Supernova & Flying Shards
    drawVictoryPortal3D(ctx, bossX, bossY, bossRadius * 1.48, time, actionAge);

    if (actionAge < 0.9) {
      const boomT = clamp(actionAge / 0.9, 0, 1);
      const flashR = bossRadius * (1.2 + boomT * 3.2);
      const flashG = ctx.createRadialGradient(bossX, bossY, 2, bossX, bossY, flashR);
      flashG.addColorStop(0, `rgba(255, 255, 255, ${(1 - boomT).toFixed(2)})`);
      flashG.addColorStop(0.45, `rgba(253, 224, 71, ${((1 - boomT) * 0.65).toFixed(2)})`);
      flashG.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = flashG;
      ctx.beginPath();
      ctx.arc(bossX, bossY, flashR, 0, Math.PI * 2);
      ctx.fill();
    }

    for (let i = 0; i < bossShards.length; i++) {
      const sh = bossShards[i];
      ctx.save();
      ctx.translate(sh.x, sh.y);
      ctx.rotate(sh.rot);
      ctx.beginPath();
      ctx.moveTo(0, -sh.size);
      ctx.lineTo(sh.size * 0.85, sh.size * 0.7);
      ctx.lineTo(-sh.size * 0.75, sh.size * 0.5);
      ctx.closePath();
      ctx.fillStyle = sh.color;
      ctx.fill();
      ctx.strokeStyle = sh.edge;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();
    }
  }

  // 5. Combat Beams (Hero Cyan-Gold Laser OR Boss Magma-Lightning Counter)
  const heroFireY = heroY - 16 * heroScale;
  if (actionType === 'correct' && actionAge < 0.62) {
    const beamIntensity = Math.sin(clamp(actionAge / 0.62, 0, 1) * Math.PI);
    drawHeroLaserBeam(ctx, cx, heroFireY, bossX, bossY, beamIntensity, time);
  }

  if (actionType === 'wrong' && actionAge < 0.68) {
    const boltAlpha = 1 - actionAge / 0.68;
    const shieldHitY = heroY - 22 * heroScale;
    drawJaggedMagmaBeam(
      ctx,
      bossX,
      bossY + bossRadius * 0.2,
      cx,
      shieldHitY,
      boltAlpha,
      props.eventSeq + Math.floor(time * 26)
    );
  }

  // 6. Hero Guardian Avatar & Energy Shield (Foreground-Bottom)
  const shieldImpact = actionType === 'wrong' && actionAge < 0.68;
  const heroRecoilY = shieldImpact ? Math.sin(clamp(actionAge / 0.45, 0, 1) * Math.PI) * 5 : 0;
  const hy = heroY + heroRecoilY;

  // Dramatic 3D contact shadow beneath Hero Guardian
  drawDynamicShadow(
    ctx,
    cx,
    hy + 12 * heroScale,
    27 * heroScale,
    8.5 * heroScale,
    0.58
  );

  // Combo Evolution Aura on Hero when combo >= 3 / >= 5
  if (props.combo >= 3) {
    drawComboEvolutionAura(ctx, cx, hy - 3 * heroScale, 26 * heroScale, props.combo, time);
  }

  ctx.save();
  ctx.translate(cx, hy);

  // Summon circle on arena floor
  ctx.beginPath();
  ctx.ellipse(0, 11 * heroScale, 28 * heroScale, 8 * heroScale, 0, 0, Math.PI * 2);
  ctx.strokeStyle =
    props.combo >= 3 ? 'rgba(253, 224, 71, 0.75)' : 'rgba(56, 189, 248, 0.6)';
  ctx.lineWidth = 1.6;
  ctx.stroke();

  // Guardian silhouette (3D shaded shoulders + armored core)
  ctx.beginPath();
  ctx.moveTo(0, -14 * heroScale);
  ctx.lineTo(13 * heroScale, -3 * heroScale);
  ctx.lineTo(9 * heroScale, 11 * heroScale);
  ctx.lineTo(-9 * heroScale, 11 * heroScale);
  ctx.lineTo(-13 * heroScale, -3 * heroScale);
  ctx.closePath();
  const armorG = ctx.createLinearGradient(0, -14 * heroScale, 0, 11 * heroScale);
  armorG.addColorStop(0, '#38bdf8');
  armorG.addColorStop(0.55, '#1d4ed8');
  armorG.addColorStop(1, '#1e1b4b');
  ctx.fillStyle = armorG;
  ctx.fill();
  ctx.strokeStyle = '#bae6fd';
  ctx.lineWidth = 1.1;
  ctx.stroke();

  // Guardian helmet / radiant core
  ctx.beginPath();
  ctx.arc(0, -16 * heroScale, 5.2 * heroScale, 0, Math.PI * 2);
  ctx.fillStyle = '#e0f2fe';
  ctx.shadowColor = '#38bdf8';
  ctx.shadowBlur = 10;
  ctx.fill();
  ctx.shadowBlur = 0;

  // Curved 3D Energy Shield arcing in front of Hero
  if (actionType !== 'defeat') {
    const shieldR = 26 * heroScale;
    const shieldAlpha = shieldImpact ? 0.95 : 0.62 + 0.14 * Math.sin(time * 4);
    ctx.beginPath();
    ctx.arc(0, -4 * heroScale, shieldR, Math.PI * 1.16, Math.PI * 1.84);
    ctx.strokeStyle = shieldImpact
      ? `rgba(251, 146, 60, ${shieldAlpha.toFixed(2)})`
      : `rgba(56, 189, 248, ${shieldAlpha.toFixed(2)})`;
    ctx.lineWidth = shieldImpact ? 4.2 : 2.6;
    ctx.shadowColor = shieldImpact ? '#f97316' : '#38bdf8';
    ctx.shadowBlur = shieldImpact ? 16 : 10;
    ctx.stroke();

    // Inner translucent shield dome arc
    ctx.shadowBlur = 0;
    ctx.beginPath();
    ctx.arc(0, -4 * heroScale, shieldR - 3, Math.PI * 1.2, Math.PI * 1.8);
    ctx.strokeStyle = shieldImpact
      ? 'rgba(254, 215, 170, 0.7)'
      : 'rgba(186, 230, 253, 0.35)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
  }

  ctx.restore();

  // Wrong reaction crimson edge vignette
  if (actionType === 'wrong' && actionAge < 0.65) {
    const va = (1 - actionAge / 0.65) * 0.34;
    const vig = ctx.createRadialGradient(
      cx,
      height * 0.5,
      Math.min(width, height) * 0.24,
      cx,
      height * 0.5,
      Math.max(width, height) * 0.75
    );
    vig.addColorStop(0, 'rgba(220, 38, 38, 0)');
    vig.addColorStop(1, `rgba(220, 38, 38, ${va.toFixed(3)})`);
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, width, height);
  }

  // 7. Render Particles
  for (let i = 0; i < particles.length; i++) {
    const p = particles[i];
    const alpha = clamp(p.life / p.maxLife, 0, 1);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = p.color;
    if (p.shape === 'star') {
      drawStar(ctx, p.x, p.y, p.size, p.rot);
    } else {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * 0.62, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // 8. Render Floating CRIT! / -HP Popups
  for (let i = 0; i < popups.length; i++) {
    const pop = popups[i];
    const alpha = clamp(pop.life / pop.maxLife, 0, 1);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.textAlign = 'center';
    ctx.font = `900 ${isCompact ? 13 : 16}px system-ui, -apple-system, sans-serif`;
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = 'rgba(7, 6, 20, 0.9)';
    ctx.strokeText(pop.text, pop.x, pop.y);
    ctx.fillStyle = pop.color;
    ctx.fillText(pop.text, pop.x, pop.y);

    if (pop.subText) {
      ctx.font = `700 ${isCompact ? 10 : 12}px system-ui, -apple-system, sans-serif`;
      ctx.strokeText(pop.subText, pop.x, pop.y + (isCompact ? 13 : 16));
      ctx.fillStyle = '#ffffff';
      ctx.fillText(pop.subText, pop.x, pop.y + (isCompact ? 13 : 16));
    }
    ctx.restore();
  }

  // 9. Sleek Glowing 3D Boss HP Bar & Boss Name Label (Top-Center, clear of top-right Sound Toggle)
  const barMaxW = Math.min(width - 116, isCompact ? 210 : 270);
  const barW = Math.max(115, barMaxW);
  const barH = isCompact ? 10 : 12;
  // Slight left bias on very narrow screens so top-right sound button never overlaps
  const barX = width < 380 ? 14 : cx - barW * 0.5;
  const barY = isCompact ? 22 : 28;
  const bossTitle = (props.bossName || 'BOSS ĐẤU TRƯỜNG').toUpperCase();

  ctx.save();
  // Boss Name Label
  ctx.font = `800 ${isCompact ? 10 : 11.5}px system-ui, -apple-system, sans-serif`;
  ctx.textAlign = 'left';
  ctx.fillStyle = '#fde68a';
  ctx.shadowColor = 'rgba(0,0,0,0.85)';
  ctx.shadowBlur = 4;
  ctx.fillText(bossTitle, barX, barY - 6);

  // HP Percentage label
  ctx.textAlign = 'right';
  ctx.fillStyle = targetHpPct <= 25 ? '#fda4af' : '#e0f2fe';
  ctx.fillText(`${Math.round(targetHpPct)}%`, barX + barW, barY - 6);
  ctx.shadowBlur = 0;

  // 3D Beveled Bar Track
  const radius = barH * 0.5;
  ctx.beginPath();
  ctx.roundRect(barX, barY, barW, barH, radius);
  ctx.fillStyle = 'rgba(15, 10, 32, 0.86)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(129, 140, 248, 0.55)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Trailing damage drain bar (warm white/amber)
  const trailFillW = Math.max(0, (barW - 2) * (clamp(displayHpPct, 0, 100) / 100));
  if (trailFillW > 1) {
    ctx.beginPath();
    ctx.roundRect(barX + 1, barY + 1, trailFillW, barH - 2, radius - 1);
    ctx.fillStyle = 'rgba(253, 224, 71, 0.55)';
    ctx.fill();
  }

  // Actual HP Fill Bar
  const hpFillW = Math.max(0, (barW - 2) * (targetHpPct / 100));
  if (hpFillW > 1) {
    const hpGrad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
    if (targetHpPct > 50) {
      hpGrad.addColorStop(0, '#ec4899');
      hpGrad.addColorStop(0.5, '#f43f5e');
      hpGrad.addColorStop(1, '#f97316');
    } else if (targetHpPct > 25) {
      hpGrad.addColorStop(0, '#f97316');
      hpGrad.addColorStop(1, '#ef4444');
    } else {
      hpGrad.addColorStop(0, '#ef4444');
      hpGrad.addColorStop(1, '#991b1b');
    }
    ctx.beginPath();
    ctx.roundRect(barX + 1, barY + 1, hpFillW, barH - 2, radius - 1);
    ctx.fillStyle = hpGrad;
    ctx.shadowColor = '#f43f5e';
    ctx.shadowBlur = 8;
    ctx.fill();
    ctx.shadowBlur = 0;

    // 3D Top Gloss Highlight
    ctx.beginPath();
    ctx.roundRect(barX + 2, barY + 1.5, Math.max(0, hpFillW - 2), (barH - 2) * 0.42, radius - 1);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.32)';
    ctx.fill();
  }
  ctx.restore();

  ctx.restore();
}
