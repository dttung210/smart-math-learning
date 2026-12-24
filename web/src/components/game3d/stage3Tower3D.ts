import type { SceneRenderState } from './types';
import { drawDynamicShadow, drawComboEvolutionAura, drawVictoryPortal3D } from './fx3dHelpers';

interface TowerParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  color: string;
  shape: 'star' | 'shard' | 'spark' | 'ring';
  rot: number;
  vrot: number;
  gravity: number;
}

interface FloatingLabel {
  x: number;
  y: number;
  vy: number;
  text: string;
  color: string;
  life: number;
  maxLife: number;
}

const TOTAL_FLOORS = 10;
const MAX_PARTICLES = 160;

// Lightweight module-level state persisted across 60fps frames
let lastEventSeq = -1;
let smoothFloor = 0;
let prevFloor = 0;
let fireworkCooldown = 0;
const particles: TowerParticle[] = [];
const labels: FloatingLabel[] = [];

// Deterministic starfield (computed once, zero per-frame allocations)
interface Star {
  nx: number;
  ny: number;
  r: number;
  phase: number;
  speed: number;
  hue: string;
}

const STARS: Star[] = Array.from({ length: 56 }, (_, i) => {
  const s1 = Math.sin(i * 12.9898) * 43758.5453;
  const s2 = Math.sin(i * 78.233 + 1.7) * 24634.6345;
  const s3 = Math.sin(i * 39.425 + 4.1) * 19531.1234;
  const f1 = s1 - Math.floor(s1);
  const f2 = s2 - Math.floor(s2);
  const f3 = s3 - Math.floor(s3);
  const hues = ['#ffffff', '#e9d5ff', '#fde68a', '#c4b5fd', '#bae6fd'];
  return {
    nx: f1,
    ny: f2 * 0.82,
    r: 0.7 + f3 * 1.5,
    phase: f1 * Math.PI * 2,
    speed: 1.2 + f2 * 2.5,
    hue: hues[i % hues.length],
  };
});

const FLOATING_RUNES = [
  { nx: 0.12, ny: 0.28, glyph: '◈', depth: 0.7, phase: 0.5 },
  { nx: 0.87, ny: 0.24, glyph: '✦', depth: 0.85, phase: 1.8 },
  { nx: 0.18, ny: 0.68, glyph: '⬡', depth: 1.25, phase: 2.9 },
  { nx: 0.83, ny: 0.64, glyph: '◇', depth: 1.3, phase: 4.1 },
  { nx: 0.28, ny: 0.44, glyph: '△', depth: 0.6, phase: 5.2 },
  { nx: 0.74, ny: 0.41, glyph: '✦', depth: 0.95, phase: 3.4 },
];

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function pushParticle(p: TowerParticle): void {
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
  shape: TowerParticle['shape'],
  speedMin: number,
  speedMax: number,
  gravity = 60,
  sizeMin = 2.5,
  sizeMax = 6
): void {
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
    const speed = lerp(speedMin, speedMax, Math.random());
    const maxLife = 0.55 + Math.random() * 0.65;
    pushParticle({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - (gravity > 0 ? 35 : 0),
      size: lerp(sizeMin, sizeMax, Math.random()),
      life: maxLife,
      maxLife,
      color: colors[i % colors.length],
      shape,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 8,
      gravity,
    });
  }
}

function drawStarShape(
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
    const rad = i % 2 === 0 ? r : r * 0.42;
    const a = (i * Math.PI) / 4;
    if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
    else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawShardShape(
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
  ctx.moveTo(0, -r * 1.2);
  ctx.lineTo(r * 0.75, 0);
  ctx.lineTo(0, r * 1.1);
  ctx.lineTo(-r * 0.65, -r * 0.15);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawCrystalHeart(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size: number,
  active: boolean,
  cracking: boolean,
  time: number
): void {
  ctx.save();
  const shake = cracking ? Math.sin(time * 55) * 2.2 : 0;
  const pulse = active ? 1 + Math.sin(time * 3.5 + cx * 0.1) * 0.04 : 1;
  ctx.translate(cx + shake, cy);
  ctx.scale(pulse, pulse);

  const s = size;
  // Heart silhouette path (faceted gemstone style)
  const traceHeart = () => {
    ctx.beginPath();
    ctx.moveTo(0, s * 0.92);
    ctx.lineTo(-s * 0.95, -s * 0.05);
    ctx.lineTo(-s * 0.78, -s * 0.68);
    ctx.lineTo(-s * 0.28, -s * 0.85);
    ctx.lineTo(0, -s * 0.45);
    ctx.lineTo(s * 0.28, -s * 0.85);
    ctx.lineTo(s * 0.78, -s * 0.68);
    ctx.lineTo(s * 0.95, -s * 0.05);
    ctx.closePath();
  };

  if (active) {
    // Ruby glow halo
    ctx.shadowColor = 'rgba(244, 63, 94, 0.85)';
    ctx.shadowBlur = 10;
    const grad = ctx.createLinearGradient(-s, -s, s, s);
    grad.addColorStop(0, '#fda4af');
    grad.addColorStop(0.35, '#f43f5e');
    grad.addColorStop(0.8, '#be123c');
    grad.addColorStop(1, '#881337');
    traceHeart();
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.shadowBlur = 0;

    // 3D Facet overlays
    // Top-left bright facet
    ctx.beginPath();
    ctx.moveTo(-s * 0.78, -s * 0.68);
    ctx.lineTo(-s * 0.28, -s * 0.85);
    ctx.lineTo(0, -s * 0.45);
    ctx.lineTo(-s * 0.22, -s * 0.02);
    ctx.lineTo(-s * 0.95, -s * 0.05);
    ctx.closePath();
    ctx.fillStyle = 'rgba(255, 228, 230, 0.32)';
    ctx.fill();

    // Right shadow facet
    ctx.beginPath();
    ctx.moveTo(0, -s * 0.45);
    ctx.lineTo(s * 0.78, -s * 0.68);
    ctx.lineTo(s * 0.95, -s * 0.05);
    ctx.lineTo(0, s * 0.92);
    ctx.lineTo(s * 0.15, 0);
    ctx.closePath();
    ctx.fillStyle = 'rgba(136, 19, 55, 0.35)';
    ctx.fill();

    // Specular glint
    ctx.beginPath();
    ctx.moveTo(-s * 0.56, -s * 0.52);
    ctx.lineTo(-s * 0.32, -s * 0.64);
    ctx.lineTo(-s * 0.24, -s * 0.34);
    ctx.closePath();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
    ctx.fill();

    // Crisp rim
    traceHeart();
    ctx.strokeStyle = 'rgba(255, 228, 230, 0.78)';
    ctx.lineWidth = 1.1;
    ctx.stroke();
  } else {
    // Shattered dim outline
    traceHeart();
    ctx.fillStyle = cracking
      ? 'rgba(244, 63, 94, 0.35)'
      : 'rgba(30, 20, 56, 0.55)';
    ctx.fill();
    ctx.strokeStyle = cracking
      ? 'rgba(251, 113, 133, 0.95)'
      : 'rgba(148, 163, 184, 0.38)';
    ctx.lineWidth = 1.15;
    ctx.stroke();

    // Crack lines inside lost heart
    ctx.beginPath();
    ctx.moveTo(0, -s * 0.42);
    ctx.lineTo(-s * 0.18, -s * 0.04);
    ctx.lineTo(s * 0.14, s * 0.28);
    ctx.lineTo(-s * 0.05, s * 0.72);
    ctx.strokeStyle = cracking
      ? 'rgba(255, 241, 242, 0.9)'
      : 'rgba(148, 163, 184, 0.35)';
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  ctx.restore();
}

function drawJaggedLightning(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  alpha: number,
  seed: number
): void {
  const segments = 9;
  const pts: Array<{ x: number; y: number }> = [{ x: x1, y: y1 }];
  for (let i = 1; i < segments; i++) {
    const t = i / segments;
    const jitter =
      Math.sin(seed * 17.3 + i * 9.7) * (1 - Math.abs(t - 0.5) * 1.4) * 26;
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

  // Outer magenta-red glow
  ctx.beginPath();
  pts.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
  ctx.strokeStyle = '#e11d48';
  ctx.lineWidth = 7;
  ctx.shadowColor = '#f43f5e';
  ctx.shadowBlur = 18;
  ctx.stroke();

  // Mid violet-rose bolt
  ctx.strokeStyle = '#f472b6';
  ctx.lineWidth = 3.2;
  ctx.stroke();

  // Core white flash
  ctx.shadowBlur = 0;
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 1.4;
  ctx.stroke();
  ctx.restore();
}

export function renderStage3Tower3D(state: SceneRenderState): void {
  const { ctx, width, height, time, props, actionAge, actionType, shakeX, shakeY } = state;
  if (width <= 0 || height <= 0) return;
  const dt = clamp(state.dt || 0.016, 0.001, 0.05);

  const isCompact = height < 260;
  const parallaxX = Number.isFinite(state.parallaxX) ? clamp(state.parallaxX!, -1, 1) : 0;
  const parallaxY = Number.isFinite(state.parallaxY) ? clamp(state.parallaxY!, -1, 1) : 0;
  const cx = width * 0.5 + parallaxX * width * 0.03;

  // Target floor calculation (0..TOTAL_FLOORS)
  const rawProgress = clamp(
    props.totalSteps > 0 ? Math.max(props.progress, props.currentStep / props.totalSteps) : props.progress,
    0,
    1
  );
  const targetFloor =
    actionType === 'victory' ? TOTAL_FLOORS : rawProgress * TOTAL_FLOORS;

  // Smoothly interpolate climber floor
  if (Math.abs(targetFloor - smoothFloor) > 4.5) {
    smoothFloor = targetFloor;
  } else {
    smoothFloor = lerp(smoothFloor, targetFloor, 1 - Math.exp(-dt * 6.5));
  }

  // Geometry metrics for the 10-floor crystal spire
  const baseRadius = clamp(Math.min(width * 0.21, isCompact ? 56 : 78), 34, 82);
  const topRadius = baseRadius * 0.56;
  const floorStepY = isCompact ? Math.max(13, height * 0.072) : Math.max(22, height * 0.068);
  const floorHeight = floorStepY * 0.72;
  const tilt = clamp((isCompact ? 0.31 : 0.34) + parallaxY * 0.045, 0.24, 0.42);

  // Camera vertical framing: fit entire tower on desktop; gently follow climber on compact mobile
  const fullTowerSpan = TOTAL_FLOORS * floorStepY;
  let baseY: number;
  if (isCompact) {
    const focusRatio = clamp(smoothFloor / TOTAL_FLOORS, 0, 1);
    const bottomAnchor = height * 0.86;
    const topPanOffset = focusRatio * Math.max(0, fullTowerSpan - height * 0.54);
    baseY = bottomAnchor + topPanOffset;
  } else {
    baseY = height * 0.86;
  }

  const getFloorY = (floorIdx: number) => baseY - floorIdx * floorStepY;
  const getFloorRadius = (floorIdx: number) =>
    lerp(baseRadius, topRadius, clamp(floorIdx / TOTAL_FLOORS, 0, 1));

  // Heart HUD layout (top-left)
  const maxHearts = Math.max(1, props.maxHearts ?? 3);
  const hearts = clamp(props.hearts ?? 3, 0, maxHearts);
  const heartSize = isCompact ? 8.5 : 10.5;
  const heartSpacing = heartSize * 2.55;
  const heartStartX = 20;
  const heartStartY = isCompact ? 20 : 24;

  // Detect new eventSeq to seed particles & labels
  if (props.eventSeq !== lastEventSeq) {
    lastEventSeq = props.eventSeq;
    const heroFloorIdx = clamp(smoothFloor, 0, TOTAL_FLOORS);
    const hx = cx;
    const hy = getFloorY(heroFloorIdx) - floorHeight * 0.9;

    if (actionType === 'correct') {
      prevFloor = Math.max(0, targetFloor - 1);
      spawnBurst(
        hx,
        hy,
        24,
        ['#fde047', '#f59e0b', '#ffffff', '#e879f9'],
        'star',
        45,
        145,
        30,
        3,
        6.5
      );
      labels.push({
        x: hx,
        y: hy - 14,
        vy: -36,
        text: props.lastDeltaText || `★ TẦNG ${Math.max(1, Math.round(targetFloor))}!`,
        color: '#fde047',
        life: 1.15,
        maxLife: 1.15,
      });
    } else if (actionType === 'wrong') {
      // Lightning sparks on current tower step
      spawnBurst(
        hx,
        hy,
        20,
        ['#f43f5e', '#c026d3', '#fda4af', '#ffffff'],
        'spark',
        60,
        175,
        85,
        2,
        4.5
      );
      // Ruby shards bursting from the cracking heart in top-left
      const crackedIdx = clamp(hearts, 0, maxHearts - 1);
      const crackedX = heartStartX + crackedIdx * heartSpacing;
      spawnBurst(
        crackedX,
        heartStartY,
        16,
        ['#f43f5e', '#fb7185', '#be123c', '#ffe4e6'],
        'shard',
        40,
        130,
        110,
        3,
        5.5
      );
      if (props.lastDeltaText) {
        labels.push({
          x: hx,
          y: hy - 12,
          vy: -28,
          text: props.lastDeltaText,
          color: '#fb7185',
          life: 1.0,
          maxLife: 1.0,
        });
      }
    } else if (actionType === 'victory') {
      const summitY = getFloorY(TOTAL_FLOORS) - floorHeight - 24;
      spawnBurst(
        cx,
        Math.max(36, summitY),
        40,
        ['#fde047', '#f59e0b', '#e879f9', '#38bdf8', '#ffffff'],
        'star',
        65,
        210,
        45,
        3.5,
        7.5
      );
    }
  }

  // Victory continuous fireworks
  if (actionType === 'victory') {
    fireworkCooldown -= dt;
    if (fireworkCooldown <= 0) {
      fireworkCooldown = 0.52 + Math.random() * 0.35;
      const fx = width * (0.18 + Math.random() * 0.64);
      const fy = height * (0.12 + Math.random() * 0.38);
      spawnBurst(
        fx,
        fy,
        22,
        ['#fde047', '#c084fc', '#38bdf8', '#fb7185', '#ffffff'],
        'star',
        45,
        135,
        40,
        2.5,
        5.5
      );
    }
  }

  // Update particles & floating labels
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.life -= dt;
    if (p.life <= 0) {
      particles.splice(i, 1);
      continue;
    }
    p.vy += p.gravity * dt;
    p.vx *= 1 - dt * 1.1;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.rot += p.vrot * dt;
  }

  for (let i = labels.length - 1; i >= 0; i--) {
    const lb = labels[i];
    lb.life -= dt;
    if (lb.life <= 0) {
      labels.splice(i, 1);
      continue;
    }
    lb.y += lb.vy * dt;
    lb.vy *= 1 - dt * 1.6;
  }

  ctx.save();
  ctx.translate(shakeX, shakeY);

  // 1. Starry Twilight Sky Backdrop
  const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
  if (actionType === 'defeat') {
    skyGrad.addColorStop(0, '#090514');
    skyGrad.addColorStop(0.55, '#1b0d2e');
    skyGrad.addColorStop(1, '#261028');
  } else {
    skyGrad.addColorStop(0, '#070518');
    skyGrad.addColorStop(0.45, '#190e3d');
    skyGrad.addColorStop(0.82, '#2d1659');
    skyGrad.addColorStop(1, '#1a0c38');
  }
  ctx.fillStyle = skyGrad;
  ctx.fillRect(-12, -12, width + 24, height + 24);

  // Soft royal-violet & gold nebula glow behind spire (with deep twilight parallax)
  const nebulaCx = width * 0.5 + parallaxX * width * 0.06;
  const nebulaCy = height * 0.42 + parallaxY * height * 0.045;
  const nebulaGrad = ctx.createRadialGradient(
    nebulaCx,
    nebulaCy,
    8,
    nebulaCx,
    nebulaCy,
    Math.max(width, height) * 0.62
  );
  nebulaGrad.addColorStop(
    0,
    actionType === 'victory' ? 'rgba(250, 204, 21, 0.28)' : 'rgba(168, 85, 247, 0.26)'
  );
  nebulaGrad.addColorStop(0.5, 'rgba(91, 33, 182, 0.14)');
  nebulaGrad.addColorStop(1, 'rgba(15, 10, 36, 0)');
  ctx.fillStyle = nebulaGrad;
  ctx.fillRect(0, 0, width, height);

  // Victory Aurora Ribbons
  if (actionType === 'victory') {
    ctx.save();
    for (let r = 0; r < 3; r++) {
      ctx.beginPath();
      const baseAy = height * (0.16 + r * 0.1) + parallaxY * 8;
      for (let x = 0; x <= width; x += 18) {
        const wave =
          Math.sin((x - parallaxX * 14) * 0.015 + time * (1.8 + r * 0.4) + r * 2) * (14 + r * 5);
        if (x === 0) ctx.moveTo(x, baseAy + wave);
        else ctx.lineTo(x, baseAy + wave);
      }
      ctx.strokeStyle =
        r === 1 ? 'rgba(253, 224, 71, 0.34)' : 'rgba(192, 132, 252, 0.28)';
      ctx.lineWidth = isCompact ? 12 : 20;
      ctx.lineCap = 'round';
      ctx.stroke();
    }
    ctx.restore();
  }

  // Twinkling Stars (with far-layer parallax)
  for (let i = 0; i < STARS.length; i++) {
    const s = STARS[i];
    const twinkle = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(time * s.speed + s.phase));
    ctx.fillStyle = s.hue;
    ctx.globalAlpha = twinkle;
    ctx.beginPath();
    ctx.arc(s.nx * width - parallaxX * 8, s.ny * height - parallaxY * 5, s.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Floating glowing arcane runes with multi-depth parallax
  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (let i = 0; i < FLOATING_RUNES.length; i++) {
    const rn = FLOATING_RUNES[i];
    const rx = rn.nx * width + parallaxX * 18 * rn.depth;
    const ry = rn.ny * height + parallaxY * 10 * rn.depth + Math.sin(time * 1.4 + rn.phase) * 6;
    const rAlpha = 0.22 + 0.28 * (0.5 + 0.5 * Math.sin(time * 2.1 + rn.phase));
    ctx.font = `700 ${Math.round((isCompact ? 11 : 14) * rn.depth)}px system-ui, sans-serif`;
    ctx.fillStyle = i % 2 === 0 ? `rgba(253, 224, 71, ${rAlpha.toFixed(3)})` : `rgba(196, 181, 253, ${rAlpha.toFixed(3)})`;
    ctx.shadowColor = i % 2 === 0 ? '#f59e0b' : '#a855f7';
    ctx.shadowBlur = 8;
    ctx.fillText(rn.glyph, rx, ry);
  }
  ctx.restore();

  // Distant floating crystal monolith silhouettes for 3D depth
  const drawFloatingShard = (mx: number, my: number, mw: number, mh: number, bobPhase: number, depth = 1) => {
    const sx = mx + parallaxX * 16 * depth;
    const by = my + parallaxY * 8 * depth + Math.sin(time * 1.1 + bobPhase) * 5;
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(sx, by - mh * 0.55);
    ctx.lineTo(sx + mw * 0.5, by);
    ctx.lineTo(sx, by + mh * 0.55);
    ctx.lineTo(sx - mw * 0.5, by);
    ctx.closePath();
    const g = ctx.createLinearGradient(sx - mw, by - mh, sx + mw, by + mh);
    g.addColorStop(0, 'rgba(139, 92, 246, 0.22)');
    g.addColorStop(1, 'rgba(30, 16, 66, 0.35)');
    ctx.fillStyle = g;
    ctx.fill();
    ctx.strokeStyle = 'rgba(196, 181, 253, 0.24)';
    ctx.lineWidth = 0.8;
    ctx.stroke();
    ctx.restore();
  };

  drawFloatingShard(width * 0.14, height * 0.56, 16, 44, 0.3, 1.15);
  drawFloatingShard(width * 0.86, height * 0.46, 18, 52, 2.1, 1.25);
  if (!isCompact) {
    drawFloatingShard(width * 0.21, height * 0.32, 11, 30, 4.2, 0.75);
    drawFloatingShard(width * 0.81, height * 0.72, 13, 36, 1.4, 0.85);
  }

  // 2. Summit Golden Crown Light Pillar (behind upper spire)
  const summitY = getFloorY(TOTAL_FLOORS);
  const beamWidth =
    (isCompact ? 22 : 34) * (actionType === 'victory' ? 1.85 : 0.75 + rawProgress * 0.55);
  const beamGrad = ctx.createLinearGradient(cx, summitY, cx, 0);
  beamGrad.addColorStop(
    0,
    actionType === 'victory' ? 'rgba(253, 224, 71, 0.65)' : 'rgba(250, 204, 21, 0.38)'
  );
  beamGrad.addColorStop(0.55, 'rgba(192, 132, 252, 0.18)');
  beamGrad.addColorStop(1, 'rgba(253, 224, 71, 0)');
  ctx.fillStyle = beamGrad;
  ctx.fillRect(cx - beamWidth * 0.5, 0, beamWidth, Math.max(0, summitY + 20));

  // Correct reaction: Golden Ascension Beam surging through the whole spire
  if (actionType === 'correct' && actionAge < 1.0) {
    const beamAlpha = Math.sin(clamp(actionAge / 1.0, 0, 1) * Math.PI) * 0.55;
    const ascW = baseRadius * (0.95 + (1 - actionAge) * 0.4);
    const ascGrad = ctx.createLinearGradient(cx - ascW, 0, cx + ascW, 0);
    ascGrad.addColorStop(0, 'rgba(253, 224, 71, 0)');
    ascGrad.addColorStop(0.5, `rgba(253, 224, 71, ${beamAlpha.toFixed(3)})`);
    ascGrad.addColorStop(1, 'rgba(253, 224, 71, 0)');
    ctx.fillStyle = ascGrad;
    ctx.fillRect(cx - ascW, 0, ascW * 2, height);
  }

  // Floating Base Pedestal Glow
  const baseGlow = ctx.createRadialGradient(
    cx,
    baseY + 8,
    4,
    cx,
    baseY + 8,
    baseRadius * 1.55
  );
  baseGlow.addColorStop(0, 'rgba(168, 85, 247, 0.45)');
  baseGlow.addColorStop(0.6, 'rgba(88, 28, 135, 0.16)');
  baseGlow.addColorStop(1, 'rgba(15, 10, 36, 0)');
  ctx.fillStyle = baseGlow;
  ctx.beginPath();
  ctx.ellipse(cx, baseY + 8, baseRadius * 1.55, baseRadius * 0.52, 0, 0, Math.PI * 2);
  ctx.fill();

  // 3. Render 10 Stacked 3D Hexagonal Crystal Floors (bottom to top)
  const unlockedCount = Math.floor(smoothFloor + 0.05);
  const currentFloorIdx = clamp(Math.floor(smoothFloor), 0, TOTAL_FLOORS - 1);
  const wrongRipple = actionType === 'wrong' && actionAge < 0.75;

  for (let i = 0; i < TOTAL_FLOORS; i++) {
    const fy = getFloorY(i);
    // Cull off-screen floors gracefully
    if (fy - floorHeight > height + 30 || fy + 30 < -20) continue;

    const rBot = getFloorRadius(i);
    const rTop = getFloorRadius(i + 0.85);
    const isUnlocked = i < unlockedCount || actionType === 'victory';
    const isCurrent = i === currentFloorIdx;
    const rot = time * 0.16 + i * 0.08;

    // Compute 6 top and 6 bottom projected vertices
    const topPts: Array<{ x: number; y: number; z: number }> = [];
    const botPts: Array<{ x: number; y: number; z: number }> = [];

    for (let k = 0; k < 6; k++) {
      const a = rot + (k * Math.PI) / 3;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      topPts.push({
        x: cx + ca * rTop,
        y: fy - floorHeight + sa * rTop * tilt,
        z: sa,
      });
      botPts.push({
        x: cx + ca * rBot,
        y: fy + sa * rBot * tilt,
        z: sa,
      });
    }

    // Draw visible front side faces (where average z > -0.15)
    for (let k = 0; k < 6; k++) {
      const next = (k + 1) % 6;
      const midZ = (topPts[k].z + topPts[next].z) * 0.5;
      if (midZ < -0.15) continue;

      const shade = clamp((midZ + 0.25) / 1.25, 0.2, 1);
      const midX = (topPts[k].x + topPts[next].x) * 0.5 - cx;
      const lightBias = midX < 0 ? 1.12 : 0.82;

      ctx.beginPath();
      ctx.moveTo(topPts[k].x, topPts[k].y);
      ctx.lineTo(topPts[next].x, topPts[next].y);
      ctx.lineTo(botPts[next].x, botPts[next].y);
      ctx.lineTo(botPts[k].x, botPts[k].y);
      ctx.closePath();

      if (wrongRipple && isCurrent) {
        const flash = 1 - actionAge / 0.75;
        ctx.fillStyle = `rgba(${Math.round(180 + 70 * flash)}, 34, 78, ${(0.7 + 0.25 * shade).toFixed(2)})`;
      } else if (isUnlocked) {
        const g = ctx.createLinearGradient(
          topPts[k].x,
          topPts[k].y,
          botPts[next].x,
          botPts[next].y
        );
        g.addColorStop(
          0,
          `rgba(${Math.round(180 * lightBias)}, ${Math.round(118 * lightBias)}, 248, ${(0.82 * shade + 0.14).toFixed(2)})`
        );
        g.addColorStop(
          1,
          `rgba(${Math.round(76 * lightBias)}, 29, 149, ${(0.88 * shade + 0.1).toFixed(2)})`
        );
        ctx.fillStyle = g;
      } else {
        ctx.fillStyle = `rgba(46, 26, 84, ${(0.55 * shade + 0.22).toFixed(2)})`;
      }
      ctx.fill();

      // Crystal edge stroke
      ctx.strokeStyle = isUnlocked
        ? `rgba(253, 224, 71, ${(0.45 + 0.4 * shade).toFixed(2)})`
        : `rgba(167, 139, 250, ${(0.22 + 0.2 * shade).toFixed(2)})`;
      ctx.lineWidth = isCurrent ? 1.4 : 0.9;
      ctx.stroke();
    }

    // Draw top hexagonal crystal deck
    ctx.beginPath();
    for (let k = 0; k < 6; k++) {
      if (k === 0) ctx.moveTo(topPts[k].x, topPts[k].y);
      else ctx.lineTo(topPts[k].x, topPts[k].y);
    }
    ctx.closePath();

    const deckGrad = ctx.createRadialGradient(
      cx,
      fy - floorHeight,
      2,
      cx,
      fy - floorHeight,
      rTop
    );
    if (wrongRipple && isCurrent) {
      deckGrad.addColorStop(0, 'rgba(251, 113, 133, 0.92)');
      deckGrad.addColorStop(1, 'rgba(136, 19, 55, 0.85)');
    } else if (isUnlocked) {
      deckGrad.addColorStop(0, isCurrent ? 'rgba(254, 240, 138, 0.82)' : 'rgba(250, 204, 21, 0.42)');
      deckGrad.addColorStop(0.55, 'rgba(126, 34, 206, 0.72)');
      deckGrad.addColorStop(1, 'rgba(76, 29, 149, 0.88)');
    } else {
      deckGrad.addColorStop(0, 'rgba(88, 28, 135, 0.45)');
      deckGrad.addColorStop(1, 'rgba(30, 16, 62, 0.78)');
    }
    ctx.fillStyle = deckGrad;
    ctx.fill();

    ctx.strokeStyle = isUnlocked
      ? isCurrent
        ? '#fde047'
        : 'rgba(253, 224, 71, 0.65)'
      : 'rgba(196, 181, 253, 0.28)';
    ctx.lineWidth = isCurrent ? 1.6 : 0.95;
    ctx.stroke();

    // Glowing rim-light highlight along front-facing hexagonal crystal rim
    ctx.save();
    ctx.beginPath();
    let startedRim = false;
    for (let k = 0; k < 6; k++) {
      const next = (k + 1) % 6;
      if (topPts[k].z > 0.05 || topPts[next].z > 0.05) {
        if (!startedRim) {
          ctx.moveTo(topPts[k].x, topPts[k].y);
          startedRim = true;
        }
        ctx.lineTo(topPts[next].x, topPts[next].y);
      }
    }
    if (startedRim) {
      ctx.strokeStyle = isUnlocked
        ? isCurrent
          ? 'rgba(255, 255, 255, 0.85)'
          : 'rgba(254, 240, 138, 0.62)'
        : 'rgba(221, 214, 254, 0.36)';
      ctx.shadowColor = isUnlocked ? '#fde047' : '#a855f7';
      ctx.shadowBlur = isCurrent ? 10 : 5;
      ctx.lineWidth = isCurrent ? 2.1 : 1.25;
      ctx.stroke();
    }
    ctx.restore();

    // Red ripple wave on wrong floor
    if (wrongRipple && isCurrent) {
      const tWave = actionAge / 0.75;
      const rw = rTop * (0.9 + tWave * 1.15);
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(cx, fy - floorHeight, rw, rw * tilt, 0, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(244, 63, 94, ${(1 - tWave).toFixed(2)})`;
      ctx.lineWidth = 2.6 * (1 - tWave * 0.5);
      ctx.stroke();
      ctx.restore();
    }
  }

  // 4. Summit Floating 3D Golden Crown Beacon (+ 3D Victory Portal at summit on victory)
  const crownY = summitY - floorHeight - (isCompact ? 16 : 24) + Math.sin(time * 2.6) * 4;
  if (actionType === 'victory') {
    drawVictoryPortal3D(
      ctx,
      cx,
      Math.max(36, crownY),
      isCompact ? 34 : 52,
      time,
      actionAge
    );
  }
  if (crownY > -20 && crownY < height + 20) {
    const crownR = isCompact ? 11 : 15;
    ctx.save();
    ctx.translate(cx, crownY);

    // Radiant halo
    const halo = ctx.createRadialGradient(0, 0, 2, 0, 0, crownR * 2.6);
    halo.addColorStop(0, 'rgba(254, 240, 138, 0.9)');
    halo.addColorStop(0.45, 'rgba(245, 158, 11, 0.35)');
    halo.addColorStop(1, 'rgba(245, 158, 11, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(0, 0, crownR * 2.6, 0, Math.PI * 2);
    ctx.fill();

    // 3D Rotating Golden Octahedron Crown Crystal
    const spin = time * 1.4;
    const x1 = Math.cos(spin) * crownR * 0.78;
    const x2 = Math.cos(spin + Math.PI * 0.5) * crownR * 0.78;

    // Left/right upper facets
    ctx.beginPath();
    ctx.moveTo(0, -crownR * 1.25);
    ctx.lineTo(x1, 0);
    ctx.lineTo(0, crownR * 1.1);
    ctx.lineTo(-x1, 0);
    ctx.closePath();
    ctx.fillStyle = '#f59e0b';
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(0, -crownR * 1.25);
    ctx.lineTo(x2, 0);
    ctx.lineTo(0, crownR * 1.1);
    ctx.closePath();
    ctx.fillStyle = '#fef08a';
    ctx.fill();

    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();
  }

  // 5. Glowing Climber Hero Avatar
  const isLeaping = actionType === 'correct' && actionAge < 0.65;
  const deckY = getFloorY(smoothFloor) - floorHeight;
  let heroY = deckY - (isCompact ? 9 : 13);
  let heroX = cx;

  if (isLeaping) {
    const leapT = clamp(actionAge / 0.65, 0, 1);
    const arc = Math.sin(leapT * Math.PI) * (isCompact ? 20 : 30);
    const fromY = getFloorY(prevFloor) - floorHeight - (isCompact ? 9 : 13);
    const toY = getFloorY(targetFloor) - floorHeight - (isCompact ? 9 : 13);
    heroY = lerp(fromY, toY, leapT) - arc;
    heroX = cx + Math.sin(leapT * Math.PI) * 8;
  } else {
    heroY += Math.sin(time * 4.2) * 2.5;
  }

  const heroScale = isCompact ? 0.85 : 1.05;

  // Crisp 3D dynamic contact shadow under climber on hex deck
  const leapLift = Math.max(0, deckY - heroY - (isCompact ? 9 : 13));
  const climberShadowScale = clamp(1 - leapLift / 38, 0.36, 1);
  drawDynamicShadow(
    ctx,
    heroX,
    deckY + 1,
    13.5 * heroScale * climberShadowScale,
    5.2 * heroScale * climberShadowScale,
    0.54 * climberShadowScale
  );

  // Combo Evolution Aura when combo >= 3 / >= 5
  if (props.combo >= 3) {
    drawComboEvolutionAura(ctx, heroX, heroY, 21 * heroScale, props.combo, time);
  }

  ctx.save();
  ctx.translate(heroX, heroY);

  // Hero outer light halo
  const hGlow = ctx.createRadialGradient(0, 0, 1, 0, 0, 20 * heroScale);
  hGlow.addColorStop(0, 'rgba(254, 240, 138, 0.85)');
  hGlow.addColorStop(0.5, 'rgba(56, 189, 248, 0.35)');
  hGlow.addColorStop(1, 'rgba(56, 189, 248, 0)');
  ctx.fillStyle = hGlow;
  ctx.beginPath();
  ctx.arc(0, 0, 20 * heroScale, 0, Math.PI * 2);
  ctx.fill();

  // Stylized 3D faceted cloak body
  ctx.beginPath();
  ctx.moveTo(0, -10 * heroScale);
  ctx.lineTo(7.5 * heroScale, 7 * heroScale);
  ctx.lineTo(0, 4 * heroScale);
  ctx.lineTo(-7.5 * heroScale, 7 * heroScale);
  ctx.closePath();
  const cloakGrad = ctx.createLinearGradient(0, -10 * heroScale, 0, 7 * heroScale);
  cloakGrad.addColorStop(0, '#fde047');
  cloakGrad.addColorStop(0.55, '#38bdf8');
  cloakGrad.addColorStop(1, '#4f46e5');
  ctx.fillStyle = cloakGrad;
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
  ctx.lineWidth = 1;
  ctx.stroke();

  // Glowing head orb
  ctx.beginPath();
  ctx.arc(0, -11.5 * heroScale, 4.4 * heroScale, 0, Math.PI * 2);
  ctx.fillStyle = '#ffffff';
  ctx.shadowColor = '#fde047';
  ctx.shadowBlur = 10;
  ctx.fill();
  ctx.shadowBlur = 0;

  ctx.restore();

  // 6. Wrong Reaction: Purple-Red Lightning Strike + Edge Crimson Flash
  if (actionType === 'wrong' && actionAge < 0.65) {
    const boltAlpha = 1 - actionAge / 0.65;
    drawJaggedLightning(
      ctx,
      cx + Math.sin(props.eventSeq * 3.1) * 45,
      0,
      heroX,
      heroY,
      boltAlpha,
      props.eventSeq + Math.floor(time * 24)
    );

    // Subtle red flash vignette
    const vig = ctx.createRadialGradient(
      cx,
      height * 0.5,
      Math.min(width, height) * 0.25,
      cx,
      height * 0.5,
      Math.max(width, height) * 0.75
    );
    vig.addColorStop(0, 'rgba(225, 29, 72, 0)');
    vig.addColorStop(1, `rgba(225, 29, 72, ${(boltAlpha * 0.34).toFixed(3)})`);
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
      drawStarShape(ctx, p.x, p.y, p.size, p.rot);
    } else if (p.shape === 'shard') {
      drawShardShape(ctx, p.x, p.y, p.size, p.rot);
    } else {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * 0.6, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // 8. Render Floating Reaction Labels
  for (let i = 0; i < labels.length; i++) {
    const lb = labels[i];
    const alpha = clamp(lb.life / lb.maxLife, 0, 1);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.font = `800 ${isCompact ? 12 : 14}px system-ui, -apple-system, sans-serif`;
    ctx.textAlign = 'center';
    ctx.lineWidth = 3;
    ctx.strokeStyle = 'rgba(15, 7, 34, 0.85)';
    ctx.strokeText(lb.text, lb.x, lb.y);
    ctx.fillStyle = lb.color;
    ctx.fillText(lb.text, lb.x, lb.y);
    ctx.restore();
  }

  // 9. Top-Left 3D Faceted Crystal Hearts HUD
  const crackingSlot =
    actionType === 'wrong' && actionAge < 0.75 ? clamp(hearts, 0, maxHearts - 1) : -1;
  for (let h = 0; h < maxHearts; h++) {
    const hx = heartStartX + h * heartSpacing;
    drawCrystalHeart(
      ctx,
      hx,
      heartStartY,
      heartSize,
      h < hearts,
      h === crackingSlot,
      time
    );
  }

  // Subtle floor progress indicator under hearts (keeps top-right clear for Sound Toggle)
  ctx.save();
  ctx.font = `700 ${isCompact ? 10 : 11}px system-ui, -apple-system, sans-serif`;
  ctx.textAlign = 'left';
  ctx.fillStyle = 'rgba(253, 224, 71, 0.88)';
  const displayStep = clamp(Math.round(smoothFloor), 0, TOTAL_FLOORS);
  ctx.fillText(`Tầng ${displayStep}/${TOTAL_FLOORS}`, heartStartX - 6, heartStartY + heartSize + 15);
  ctx.restore();

  ctx.restore();
}
