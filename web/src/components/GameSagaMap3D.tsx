import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Box, Crown, Layers, Lock, Sparkles, Star } from 'lucide-react';
import { drawRpgHeroAvatar3D } from './game3d/fx3dHelpers';
import { useGraphicsMode } from './game3d/useGraphicsMode';

const KnightFortressMapWebGL = lazy(() => import('./game3d/KnightFortressMapWebGL'));

export interface SagaStageNode {
  stageNum: 1 | 2 | 3 | 4;
  title: string;
  done: boolean;
  unlocked: boolean;
}

export interface GameSagaMap3DProps {
  chapterTitle: string;
  tier: 1 | 2 | 3;
  stages: SagaStageNode[];
  onSelectStage: (stageNum: 1 | 2 | 3 | 4) => void;
  heroClass?: 'knight' | 'mage' | 'ranger';
  bossName?: string;
}

type StageNum = 1 | 2 | 3 | 4;

interface IslandHitbox {
  stageNum: StageNum;
  x: number;
  y: number;
  radius: number;
}

interface StarParticle {
  x: number;
  y: number;
  size: number;
  depth: number;
  speed: number;
  phase: number;
  hue: number;
}

interface DustParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  phase: number;
}

const STAGE_PILL_LABELS: Record<StageNum, string> = {
  1: 'Ải 1: Cầu Pha Lê',
  2: 'Ải 2: Hành Lang',
  3: 'Ải 3: Tháp Ánh Sáng',
  4: 'Ải 4: Trùm Cuối',
};

const TIER_META: Record<
  1 | 2 | 3,
  {
    label: string;
    badgeClass: string;
    skyTop: string;
    skyMid: string;
    skyBottom: string;
    nebulaA: string;
    nebulaB: string;
    gridColor: string;
  }
> = {
  1: {
    label: 'Cấp 1',
    badgeClass: 'bg-cyan-500/20 text-cyan-200 border-cyan-400/40',
    skyTop: '#04091b',
    skyMid: '#0b1838',
    skyBottom: '#13274f',
    nebulaA: 'rgba(34, 211, 238, 0.22)',
    nebulaB: 'rgba(129, 140, 248, 0.20)',
    gridColor: 'rgba(56, 189, 248, 0.20)',
  },
  2: {
    label: '⚡ Cấp 2',
    badgeClass: 'bg-violet-500/25 text-violet-200 border-violet-400/45',
    skyTop: '#09061e',
    skyMid: '#18103e',
    skyBottom: '#261854',
    nebulaA: 'rgba(168, 85, 247, 0.25)',
    nebulaB: 'rgba(34, 211, 238, 0.20)',
    gridColor: 'rgba(167, 139, 250, 0.22)',
  },
  3: {
    label: '🔥 Cấp 3',
    badgeClass: 'bg-rose-500/25 text-amber-200 border-rose-400/50',
    skyTop: '#120516',
    skyMid: '#240b2c',
    skyBottom: '#321226',
    nebulaA: 'rgba(244, 63, 94, 0.24)',
    nebulaB: 'rgba(245, 158, 11, 0.20)',
    gridColor: 'rgba(251, 113, 133, 0.20)',
  },
};

// Normalized anchor layout for the winding 3D journey path (left-front -> mid-left -> mid-right -> boss right-high)
const ISLAND_ANCHORS: Record<
  StageNum,
  { nx: number; ny: number; depth: number; scale: number; phase: number }
> = {
  1: { nx: 0.155, ny: 0.61, depth: 1.0, scale: 1.04, phase: 0.0 },
  2: { nx: 0.385, ny: 0.47, depth: 0.84, scale: 0.96, phase: 1.55 },
  3: { nx: 0.625, ny: 0.54, depth: 0.88, scale: 0.98, phase: 3.1 },
  4: { nx: 0.845, ny: 0.38, depth: 0.72, scale: 1.08, phase: 4.65 },
};

function createStarField(count: number): StarParticle[] {
  const stars: StarParticle[] = [];
  for (let i = 0; i < count; i++) {
    // Deterministic pseudo-random distribution so initial render is balanced
    const s1 = Math.sin(i * 12.9898) * 43758.5453;
    const s2 = Math.sin(i * 78.233 + 1.7) * 24634.6345;
    const s3 = Math.sin(i * 45.164 + 3.1) * 19532.1234;
    const r1 = s1 - Math.floor(s1);
    const r2 = s2 - Math.floor(s2);
    const r3 = s3 - Math.floor(s3);
    stars.push({
      x: r1,
      y: r2 * 0.82,
      size: 0.7 + r3 * 1.7,
      depth: 0.25 + r3 * 0.75,
      speed: 0.004 + r3 * 0.008,
      phase: r1 * Math.PI * 2,
      hue: i % 3 === 0 ? 190 : i % 3 === 1 ? 265 : 48,
    });
  }
  return stars;
}

function createAmbientDust(count: number): DustParticle[] {
  const dust: DustParticle[] = [];
  for (let i = 0; i < count; i++) {
    const s1 = Math.sin(i * 31.7 + 2.3) * 15731.743;
    const s2 = Math.sin(i * 67.1 + 5.9) * 32411.123;
    const r1 = s1 - Math.floor(s1);
    const r2 = s2 - Math.floor(s2);
    dust.push({
      x: r1,
      y: 0.2 + r2 * 0.65,
      vx: (r1 - 0.5) * 0.012,
      vy: -0.008 - r2 * 0.012,
      size: 1.1 + r2 * 1.6,
      alpha: 0.22 + r1 * 0.35,
      phase: r2 * Math.PI * 2,
    });
  }
  return dust;
}

function evalQuadBezier(
  t: number,
  x0: number,
  y0: number,
  cx: number,
  cy: number,
  x1: number,
  y1: number,
): { x: number; y: number } {
  const u = 1 - t;
  return {
    x: u * u * x0 + 2 * u * t * cx + t * t * x1,
    y: u * u * y0 + 2 * u * t * cy + t * t * y1,
  };
}

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function drawSkyAndNebula(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  px: number,
  py: number,
  tier: 1 | 2 | 3,
): void {
  const palette = TIER_META[tier];

  // Deep sky gradient
  const skyGrad = ctx.createLinearGradient(0, 0, 0, h);
  skyGrad.addColorStop(0, palette.skyTop);
  skyGrad.addColorStop(0.55, palette.skyMid);
  skyGrad.addColorStop(1, palette.skyBottom);
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, w, h);

  // Volumetric drifting nebula clouds with parallax
  const neb1X = w * (0.24 + Math.sin(t * 0.14) * 0.04) - px * 16;
  const neb1Y = h * (0.30 + Math.cos(t * 0.11) * 0.03) - py * 9;
  const neb1 = ctx.createRadialGradient(neb1X, neb1Y, 4, neb1X, neb1Y, w * 0.36);
  neb1.addColorStop(0, palette.nebulaA);
  neb1.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = neb1;
  ctx.fillRect(0, 0, w, h);

  const neb2X = w * (0.76 + Math.cos(t * 0.12) * 0.04) - px * 22;
  const neb2Y = h * (0.26 + Math.sin(t * 0.15) * 0.03) - py * 11;
  const neb2 = ctx.createRadialGradient(neb2X, neb2Y, 4, neb2X, neb2Y, w * 0.34);
  neb2.addColorStop(0, palette.nebulaB);
  neb2.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = neb2;
  ctx.fillRect(0, 0, w, h);

  // Subtle horizon aurora glow
  const horizonGlow = ctx.createLinearGradient(0, h * 0.55, 0, h);
  horizonGlow.addColorStop(0, 'rgba(56, 189, 248, 0)');
  horizonGlow.addColorStop(0.65, 'rgba(56, 189, 248, 0.08)');
  horizonGlow.addColorStop(1, 'rgba(15, 23, 42, 0.55)');
  ctx.fillStyle = horizonGlow;
  ctx.fillRect(0, h * 0.55, w, h * 0.45);
}

function drawStarlight(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  px: number,
  py: number,
  stars: StarParticle[],
): void {
  ctx.save();
  for (let i = 0; i < stars.length; i++) {
    const s = stars[i];
    const driftX = (s.x + t * s.speed) % 1;
    const sx = driftX * w - px * 18 * s.depth;
    const sy = s.y * h - py * 10 * s.depth;
    const twinkle = 0.45 + 0.55 * Math.sin(t * 2.2 + s.phase);
    const alpha = (0.25 + s.depth * 0.55) * twinkle;

    ctx.fillStyle = `hsla(${s.hue}, 90%, 86%, ${alpha.toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(sx, sy, s.size, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawPerspectiveGrid(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  px: number,
  py: number,
  tier: 1 | 2 | 3,
): void {
  const horizonY = h * 0.46 - py * 8;
  const vanishX = w * 0.5 - px * 26;
  const bottomY = h + 12;

  ctx.save();
  ctx.beginPath();
  ctx.rect(0, horizonY, w, h - horizonY);
  ctx.clip();

  const gridTint = TIER_META[tier].gridColor;
  ctx.strokeStyle = gridTint;
  ctx.lineWidth = 1;

  // Converging depth rays
  const rayCount = 14;
  for (let i = -rayCount; i <= rayCount; i++) {
    const spread = (i / rayCount) * w * 1.45;
    const bx = vanishX + spread;
    ctx.beginPath();
    ctx.moveTo(vanishX, horizonY);
    ctx.lineTo(bx, bottomY);
    ctx.stroke();
  }

  // Receding perspective horizontal lines with animated forward scroll
  const rowCount = 9;
  const scroll = (t * 0.35) % 1;
  for (let r = 0; r < rowCount; r++) {
    const p = (r + scroll) / rowCount;
    const eased = p * p; // quadratic perspective foreshortening
    const y = horizonY + eased * (bottomY - horizonY);
    ctx.globalAlpha = 0.12 + eased * 0.55;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  // Horizon fade mask so grid blends into cosmic mist
  const fade = ctx.createLinearGradient(0, horizonY, 0, horizonY + (h - horizonY) * 0.45);
  fade.addColorStop(0, TIER_META[tier].skyMid);
  fade.addColorStop(1, 'rgba(11, 24, 56, 0)');
  ctx.globalAlpha = 0.85;
  ctx.fillStyle = fade;
  ctx.fillRect(0, horizonY, w, (h - horizonY) * 0.45);

  ctx.restore();
}

function drawEnergyBridge(
  ctx: CanvasRenderingContext2D,
  from: { x: number; y: number },
  to: { x: number; y: number },
  active: boolean,
  t: number,
  bridgeIndex: number,
): void {
  const midX = (from.x + to.x) * 0.5;
  const arcLift = bridgeIndex === 1 ? 16 : -18;
  const midY = (from.y + to.y) * 0.5 + arcLift;

  ctx.save();

  if (active) {
    // Outer emerald/gold aura ribbon
    ctx.lineCap = 'round';
    const grad = ctx.createLinearGradient(from.x, from.y, to.x, to.y);
    grad.addColorStop(0, 'rgba(16, 185, 129, 0.85)');
    grad.addColorStop(0.5, 'rgba(250, 204, 21, 0.95)');
    grad.addColorStop(1, 'rgba(52, 211, 153, 0.9)');

    ctx.strokeStyle = 'rgba(16, 185, 129, 0.25)';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.quadraticCurveTo(midX, midY, to.x, to.y);
    ctx.stroke();

    ctx.strokeStyle = grad;
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.quadraticCurveTo(midX, midY, to.x, to.y);
    ctx.stroke();

    // Inner bright core
    ctx.strokeStyle = 'rgba(254, 249, 195, 0.8)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.quadraticCurveTo(midX, midY, to.x, to.y);
    ctx.stroke();

    // Animated flowing light packets
    const packetCount = 4;
    for (let i = 0; i < packetCount; i++) {
      const progress = (t * 0.52 + i / packetCount + bridgeIndex * 0.17) % 1;
      const pt = evalQuadBezier(progress, from.x, from.y, midX, midY, to.x, to.y);
      const glow = ctx.createRadialGradient(pt.x, pt.y, 0.5, pt.x, pt.y, 8);
      glow.addColorStop(0, 'rgba(254, 240, 138, 1)');
      glow.addColorStop(0.45, 'rgba(52, 211, 153, 0.75)');
      glow.addColorStop(1, 'rgba(16, 185, 129, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 8, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    // Dim dashed violet locked bridge
    ctx.strokeStyle = 'rgba(139, 92, 246, 0.32)';
    ctx.lineWidth = 2.2;
    ctx.setLineDash([5, 6]);
    ctx.lineDashOffset = -t * 10;
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.quadraticCurveTo(midX, midY, to.x, to.y);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  ctx.restore();
}

function drawIslandBase(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  rx: number,
  ry: number,
  stage: SagaStageNode,
  isHovered: boolean,
  isActive: boolean,
  t: number,
): void {
  ctx.save();

  // Palette by stage state
  let topFillA = '#1e293b';
  let topFillB = '#334155';
  let rimStroke = 'rgba(139, 92, 246, 0.45)';
  let crystalLeft = '#1e1b4b';
  let crystalMid = '#312e81';
  let crystalRight = '#0f172a';
  let auraColor = 'rgba(139, 92, 246, 0.18)';

  if (stage.done) {
    topFillA = '#065f46';
    topFillB = '#0f766e';
    rimStroke = 'rgba(250, 204, 21, 0.95)';
    crystalLeft = '#064e3b';
    crystalMid = '#0d9488';
    crystalRight = '#042f2e';
    auraColor = 'rgba(16, 185, 129, 0.34)';
  } else if (stage.unlocked) {
    if (stage.stageNum === 4) {
      topFillA = '#4c0519';
      topFillB = '#7f1d1d';
      rimStroke = 'rgba(251, 146, 60, 0.9)';
      crystalLeft = '#450a0a';
      crystalMid = '#9f1239';
      crystalRight = '#1c0a12';
      auraColor = 'rgba(244, 63, 94, 0.34)';
    } else if (stage.stageNum === 3) {
      topFillA = '#3b0764';
      topFillB = '#581c87';
      rimStroke = 'rgba(234, 179, 8, 0.85)';
      crystalLeft = '#2e1065';
      crystalMid = '#6d28d9';
      crystalRight = '#1e1b4b';
      auraColor = 'rgba(168, 85, 247, 0.32)';
    } else if (stage.stageNum === 2) {
      topFillA = '#172554';
      topFillB = '#1e3a8a';
      rimStroke = 'rgba(34, 211, 238, 0.9)';
      crystalLeft = '#0c4a6e';
      crystalMid = '#0284c7';
      crystalRight = '#0f172a';
      auraColor = 'rgba(34, 211, 238, 0.32)';
    } else {
      topFillA = '#064e3b';
      topFillB = '#0f766e';
      rimStroke = 'rgba(52, 211, 153, 0.92)';
      crystalLeft = '#022c22';
      crystalMid = '#059669';
      crystalRight = '#064e3b';
      auraColor = 'rgba(52, 211, 153, 0.32)';
    }
  }

  // Under-island volumetric glow
  const glowRadius = rx * (isHovered ? 1.85 : isActive ? 1.65 : 1.35);
  const underGlow = ctx.createRadialGradient(x, y + ry * 0.4, 2, x, y + ry * 0.4, glowRadius);
  underGlow.addColorStop(0, auraColor);
  underGlow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = underGlow;
  ctx.beginPath();
  ctx.ellipse(x, y + ry * 0.4, glowRadius, glowRadius * 0.56, 0, 0, Math.PI * 2);
  ctx.fill();

  // Isometric crystal underside facets (inverted faceted pyramid)
  const depthH = ry * 1.95;
  const tipY = y + depthH;

  // Left facet
  ctx.fillStyle = crystalLeft;
  ctx.beginPath();
  ctx.moveTo(x - rx, y);
  ctx.lineTo(x - rx * 0.32, y + ry * 0.85);
  ctx.lineTo(x, tipY);
  ctx.closePath();
  ctx.fill();

  // Front-center facet
  ctx.fillStyle = crystalMid;
  ctx.beginPath();
  ctx.moveTo(x - rx * 0.32, y + ry * 0.85);
  ctx.lineTo(x + rx * 0.32, y + ry * 0.85);
  ctx.lineTo(x, tipY);
  ctx.closePath();
  ctx.fill();

  // Right facet
  ctx.fillStyle = crystalRight;
  ctx.beginPath();
  ctx.moveTo(x + rx * 0.32, y + ry * 0.85);
  ctx.lineTo(x + rx, y);
  ctx.lineTo(x, tipY);
  ctx.closePath();
  ctx.fill();

  // Subtle crystal facet edge highlight
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.moveTo(x - rx * 0.32, y + ry * 0.85);
  ctx.lineTo(x, tipY);
  ctx.lineTo(x + rx * 0.32, y + ry * 0.85);
  ctx.stroke();

  // Top isometric diamond/hexagonal platform deck
  const deckGrad = ctx.createLinearGradient(x - rx, y - ry, x + rx, y + ry);
  deckGrad.addColorStop(0, topFillB);
  deckGrad.addColorStop(1, topFillA);

  ctx.fillStyle = deckGrad;
  ctx.beginPath();
  ctx.moveTo(x, y - ry);
  ctx.lineTo(x + rx, y);
  ctx.lineTo(x + rx * 0.32, y + ry * 0.85);
  ctx.lineTo(x - rx * 0.32, y + ry * 0.85);
  ctx.lineTo(x - rx, y);
  ctx.closePath();
  ctx.fill();

  // Glowing rim around platform deck
  ctx.strokeStyle = rimStroke;
  ctx.lineWidth = isHovered ? 2.6 : stage.done || isActive ? 2.0 : 1.2;
  ctx.stroke();

  // Pulsing concentric beacon ring for the active target stage
  if (isActive && stage.unlocked) {
    const pulse = (t * 0.9) % 1;
    const prx = rx * (0.75 + pulse * 0.72);
    const pry = ry * (0.75 + pulse * 0.72);
    ctx.strokeStyle = `rgba(34, 211, 238, ${((1 - pulse) * 0.85).toFixed(3)})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(x, y - ry * 0.05, prx, pry, 0, 0, Math.PI * 2);
    ctx.stroke();

    const pulse2 = (t * 0.9 + 0.5) % 1;
    const prx2 = rx * (0.75 + pulse2 * 0.72);
    const pry2 = ry * (0.75 + pulse2 * 0.72);
    ctx.strokeStyle = `rgba(250, 204, 21, ${((1 - pulse2) * 0.6).toFixed(3)})`;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.ellipse(x, y - ry * 0.05, prx2, pry2, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.restore();
}

function drawStage1Monument(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  s: number,
  unlocked: boolean,
  t: number,
): void {
  // Stage 1: Emerald Crystal Bridge (twin crystal pylons + glowing arched span)
  ctx.save();
  ctx.globalAlpha = unlocked ? 1 : 0.42;

  const leftX = x - 13 * s;
  const rightX = x + 13 * s;
  const baseY = y - 2 * s;

  // Twin emerald crystal pylons
  const drawPylon = (px: number, h: number) => {
    const grad = ctx.createLinearGradient(px, baseY - h, px, baseY);
    grad.addColorStop(0, '#a7f3d0');
    grad.addColorStop(0.45, '#10b981');
    grad.addColorStop(1, '#065f46');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(px, baseY - h);
    ctx.lineTo(px + 5.5 * s, baseY - h * 0.35);
    ctx.lineTo(px + 4 * s, baseY);
    ctx.lineTo(px - 4 * s, baseY);
    ctx.lineTo(px - 5.5 * s, baseY - h * 0.35);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(167, 243, 208, 0.75)';
    ctx.lineWidth = 0.9;
    ctx.stroke();
  };

  drawPylon(leftX, 24 * s);
  drawPylon(rightX, 24 * s);

  // Arched crystalline bridge span
  ctx.strokeStyle = '#6ee7b7';
  ctx.lineWidth = 3 * s;
  ctx.beginPath();
  ctx.moveTo(leftX, baseY - 12 * s);
  ctx.quadraticCurveTo(x, baseY - 24 * s, rightX, baseY - 12 * s);
  ctx.stroke();

  // Floating emerald core shard
  const floatY = baseY - 26 * s + Math.sin(t * 3.1) * 2.5 * s;
  ctx.fillStyle = '#d1fae5';
  ctx.beginPath();
  ctx.moveTo(x, floatY - 5 * s);
  ctx.lineTo(x + 3.5 * s, floatY);
  ctx.lineTo(x, floatY + 5 * s);
  ctx.lineTo(x - 3.5 * s, floatY);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

function drawStage2Monument(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  s: number,
  unlocked: boolean,
  t: number,
): void {
  // Stage 2: Neon Outrun Arch (double glowing cyan/amber-magenta portal arch + speed chevrons)
  ctx.save();
  ctx.globalAlpha = unlocked ? 1 : 0.42;

  const baseY = y - 2 * s;

  // Outer neon arch
  const archGrad = ctx.createLinearGradient(x - 16 * s, baseY - 28 * s, x + 16 * s, baseY);
  archGrad.addColorStop(0, '#22d3ee');
  archGrad.addColorStop(0.5, '#f59e0b');
  archGrad.addColorStop(1, '#ec4899');

  ctx.strokeStyle = 'rgba(34, 211, 238, 0.28)';
  ctx.lineWidth = 7 * s;
  ctx.beginPath();
  ctx.arc(x, baseY - 6 * s, 15 * s, Math.PI, 0, false);
  ctx.stroke();

  ctx.strokeStyle = archGrad;
  ctx.lineWidth = 3 * s;
  ctx.beginPath();
  ctx.arc(x, baseY - 6 * s, 15 * s, Math.PI, 0, false);
  ctx.stroke();

  // Inner speed portal ring
  ctx.strokeStyle = '#67e8f9';
  ctx.lineWidth = 1.6 * s;
  ctx.beginPath();
  ctx.arc(x, baseY - 6 * s, 10 * s, Math.PI, 0, false);
  ctx.stroke();

  // Base pillars
  ctx.fillStyle = '#0e7490';
  ctx.fillRect(x - 17 * s, baseY - 6 * s, 4 * s, 6 * s);
  ctx.fillRect(x + 13 * s, baseY - 6 * s, 4 * s, 6 * s);

  // Animated neon speed chevrons inside the arch
  const pulse = (t * 2.2) % 1;
  for (let i = 0; i < 2; i++) {
    const p = (pulse + i * 0.5) % 1;
    const cy = baseY - 4 * s - p * 12 * s;
    const w = (7 - p * 3.5) * s;
    ctx.strokeStyle = `rgba(251, 191, 36, ${((1 - p) * 0.9).toFixed(3)})`;
    ctx.lineWidth = 1.5 * s;
    ctx.beginPath();
    ctx.moveTo(x - w, cy + 2 * s);
    ctx.lineTo(x, cy - 2 * s);
    ctx.lineTo(x + w, cy + 2 * s);
    ctx.stroke();
  }

  ctx.restore();
}

function drawStage3Monument(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  s: number,
  unlocked: boolean,
  t: number,
): void {
  // Stage 3: Golden-Violet Spire (tall obelisk spire + orbiting rune ring + radiant apex)
  ctx.save();
  ctx.globalAlpha = unlocked ? 1 : 0.42;

  const baseY = y - 2 * s;
  const spireH = 34 * s;

  // Spire left face (violet)
  const leftGrad = ctx.createLinearGradient(x - 8 * s, baseY - spireH, x, baseY);
  leftGrad.addColorStop(0, '#fde047');
  leftGrad.addColorStop(0.4, '#a855f7');
  leftGrad.addColorStop(1, '#3b0764');
  ctx.fillStyle = leftGrad;
  ctx.beginPath();
  ctx.moveTo(x, baseY - spireH);
  ctx.lineTo(x - 8 * s, baseY - 4 * s);
  ctx.lineTo(x, baseY + 1 * s);
  ctx.closePath();
  ctx.fill();

  // Spire right face (golden-indigo)
  const rightGrad = ctx.createLinearGradient(x, baseY - spireH, x + 8 * s, baseY);
  rightGrad.addColorStop(0, '#fef08a');
  rightGrad.addColorStop(0.45, '#f59e0b');
  rightGrad.addColorStop(1, '#4c1d95');
  ctx.fillStyle = rightGrad;
  ctx.beginPath();
  ctx.moveTo(x, baseY - spireH);
  ctx.lineTo(x + 8 * s, baseY - 4 * s);
  ctx.lineTo(x, baseY + 1 * s);
  ctx.closePath();
  ctx.fill();

  // Orbiting golden rune ring
  const ringY = baseY - spireH * 0.56 + Math.sin(t * 2.4) * 1.6 * s;
  ctx.strokeStyle = 'rgba(250, 204, 21, 0.85)';
  ctx.lineWidth = 1.6 * s;
  ctx.beginPath();
  ctx.ellipse(x, ringY, 13 * s, 4.2 * s, -0.15, 0, Math.PI * 2);
  ctx.stroke();

  // Radiant apex diamond
  const apexGlow = ctx.createRadialGradient(
    x,
    baseY - spireH,
    1,
    x,
    baseY - spireH,
    9 * s,
  );
  apexGlow.addColorStop(0, 'rgba(254, 249, 195, 1)');
  apexGlow.addColorStop(0.5, 'rgba(250, 204, 21, 0.65)');
  apexGlow.addColorStop(1, 'rgba(168, 85, 247, 0)');
  ctx.fillStyle = apexGlow;
  ctx.beginPath();
  ctx.arc(x, baseY - spireH, 9 * s, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawStage4BossCitadel(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  s: number,
  unlocked: boolean,
  t: number,
): void {
  // Stage 4: Volcanic Boss Citadel with floating golden crown
  ctx.save();
  ctx.globalAlpha = unlocked ? 1 : 0.45;

  const baseY = y - 2 * s;

  // Volcanic aura behind citadel
  const lavaGlow = ctx.createRadialGradient(x, baseY - 14 * s, 2, x, baseY - 14 * s, 24 * s);
  lavaGlow.addColorStop(0, 'rgba(244, 63, 94, 0.55)');
  lavaGlow.addColorStop(0.6, 'rgba(249, 115, 22, 0.22)');
  lavaGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = lavaGlow;
  ctx.beginPath();
  ctx.arc(x, baseY - 14 * s, 24 * s, 0, Math.PI * 2);
  ctx.fill();

  // Main obsidian keep
  const keepGrad = ctx.createLinearGradient(x, baseY - 30 * s, x, baseY);
  keepGrad.addColorStop(0, '#4c0519');
  keepGrad.addColorStop(0.55, '#1f1224');
  keepGrad.addColorStop(1, '#0f0a14');
  ctx.fillStyle = keepGrad;

  // Central fortress body
  ctx.beginPath();
  ctx.moveTo(x - 13 * s, baseY);
  ctx.lineTo(x - 10 * s, baseY - 22 * s);
  ctx.lineTo(x - 4 * s, baseY - 26 * s);
  ctx.lineTo(x, baseY - 31 * s);
  ctx.lineTo(x + 4 * s, baseY - 26 * s);
  ctx.lineTo(x + 10 * s, baseY - 22 * s);
  ctx.lineTo(x + 13 * s, baseY);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = 'rgba(251, 113, 133, 0.72)';
  ctx.lineWidth = 1.1;
  ctx.stroke();

  // Twin side battlements
  ctx.fillStyle = '#271022';
  ctx.fillRect(x - 17 * s, baseY - 15 * s, 5 * s, 15 * s);
  ctx.fillRect(x + 12 * s, baseY - 15 * s, 5 * s, 15 * s);

  // Glowing magma gate / fissures
  const magmaPulse = 0.75 + 0.25 * Math.sin(t * 4.2);
  ctx.fillStyle = `rgba(251, 146, 60, ${magmaPulse.toFixed(3)})`;
  ctx.beginPath();
  ctx.moveTo(x - 4 * s, baseY);
  ctx.lineTo(x - 3 * s, baseY - 9 * s);
  ctx.lineTo(x, baseY - 12 * s);
  ctx.lineTo(x + 3 * s, baseY - 9 * s);
  ctx.lineTo(x + 4 * s, baseY);
  ctx.closePath();
  ctx.fill();

  // Floating golden Boss Crown above citadel
  const crownY = baseY - 39 * s + Math.sin(t * 2.9) * 2.8 * s;
  const cw = 9 * s;
  const ch = 6.5 * s;

  const crownGlow = ctx.createRadialGradient(x, crownY, 1, x, crownY, 12 * s);
  crownGlow.addColorStop(0, 'rgba(250, 204, 21, 0.85)');
  crownGlow.addColorStop(1, 'rgba(250, 204, 21, 0)');
  ctx.fillStyle = crownGlow;
  ctx.beginPath();
  ctx.arc(x, crownY, 12 * s, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#facc15';
  ctx.strokeStyle = '#fef9c3';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x - cw, crownY + ch * 0.5);
  ctx.lineTo(x - cw * 0.85, crownY - ch * 0.45);
  ctx.lineTo(x - cw * 0.35, crownY + ch * 0.05);
  ctx.lineTo(x, crownY - ch * 0.75);
  ctx.lineTo(x + cw * 0.35, crownY + ch * 0.05);
  ctx.lineTo(x + cw * 0.85, crownY - ch * 0.45);
  ctx.lineTo(x + cw, crownY + ch * 0.5);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.restore();
}

function drawCompletedStarBanner(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  s: number,
  t: number,
): void {
  const by = y + Math.sin(t * 2.6 + 0.8) * 2 * s;
  const bw = 20 * s;
  const bh = 15 * s;

  ctx.save();
  // Banner glow
  const glow = ctx.createRadialGradient(x, by, 1, x, by, 14 * s);
  glow.addColorStop(0, 'rgba(250, 204, 21, 0.65)');
  glow.addColorStop(1, 'rgba(16, 185, 129, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(x, by, 14 * s, 0, Math.PI * 2);
  ctx.fill();

  // Floating badge pill
  const grad = ctx.createLinearGradient(x - bw / 2, by - bh / 2, x + bw / 2, by + bh / 2);
  grad.addColorStop(0, '#10b981');
  grad.addColorStop(1, '#eab308');
  ctx.fillStyle = grad;
  drawRoundedRectPath(ctx, x - bw / 2, by - bh / 2, bw, bh, 6 * s);
  ctx.fill();

  ctx.strokeStyle = 'rgba(254, 249, 195, 0.95)';
  ctx.lineWidth = 1.1;
  ctx.stroke();

  // Crisp ★ symbol
  ctx.fillStyle = '#fffbeb';
  ctx.font = `700 ${Math.round(10.5 * s)}px system-ui, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('★', x, by + 0.5 * s);
  ctx.restore();
}

function drawLockedShroudAndIcon(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  rx: number,
  s: number,
  t: number,
): void {
  ctx.save();

  // Misty violet shroud enveloping the locked island
  const mist = ctx.createRadialGradient(x, y - 6 * s, 3, x, y - 6 * s, rx * 1.45);
  mist.addColorStop(0, 'rgba(88, 28, 135, 0.48)');
  mist.addColorStop(0.6, 'rgba(59, 7, 100, 0.28)');
  mist.addColorStop(1, 'rgba(30, 27, 75, 0)');
  ctx.fillStyle = mist;
  ctx.beginPath();
  ctx.ellipse(x, y - 6 * s, rx * 1.45, rx * 0.95, 0, 0, Math.PI * 2);
  ctx.fill();

  // Subtle drifting mist wisps
  const wispX = x + Math.sin(t * 1.3) * 6 * s;
  ctx.fillStyle = 'rgba(196, 181, 253, 0.14)';
  ctx.beginPath();
  ctx.ellipse(wispX, y - 3 * s, rx * 0.95, 7 * s, 0, 0, Math.PI * 2);
  ctx.fill();

  // Lock badge circle
  const ly = y - 16 * s;
  ctx.fillStyle = 'rgba(15, 23, 42, 0.84)';
  ctx.strokeStyle = 'rgba(167, 139, 250, 0.72)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(x, ly, 9.5 * s, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Lock shackle
  ctx.strokeStyle = '#ddd6fe';
  ctx.lineWidth = 1.6 * s;
  ctx.beginPath();
  ctx.arc(x, ly - 1.8 * s, 3.2 * s, Math.PI, 0, false);
  ctx.stroke();

  // Lock body
  ctx.fillStyle = '#c4b5fd';
  drawRoundedRectPath(ctx, x - 4.4 * s, ly - 1.2 * s, 8.8 * s, 6.4 * s, 1.8 * s);
  ctx.fill();

  ctx.restore();
}

function drawIslandLabel(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  canvasWidth: number,
  stage: SagaStageNode,
  isHovered: boolean,
  isActive: boolean,
): void {
  const compact = canvasWidth < 540;
  const label = STAGE_PILL_LABELS[stage.stageNum];
  ctx.save();
  const fontSize = compact ? (isHovered ? 9.5 : 8.8) : isHovered ? 11 : 10;
  ctx.font = `700 ${fontSize}px system-ui, -apple-system, sans-serif`;
  const textW = ctx.measureText(label).width;
  const padX = compact ? 5 : 7;
  const boxW = textW + padX * 2;
  const boxH = compact ? 16 : 18;
  const clampedX = Math.max(boxW / 2 + 4, Math.min(canvasWidth - boxW / 2 - 4, x));
  const bx = clampedX - boxW / 2;
  const by = y;

  ctx.fillStyle = isHovered
    ? 'rgba(8, 47, 73, 0.92)'
    : isActive
      ? 'rgba(15, 23, 42, 0.86)'
      : 'rgba(15, 23, 42, 0.72)';
  ctx.strokeStyle = stage.done
    ? 'rgba(250, 204, 21, 0.75)'
    : isHovered || isActive
      ? 'rgba(34, 211, 238, 0.85)'
      : 'rgba(148, 163, 184, 0.32)';
  ctx.lineWidth = isHovered ? 1.4 : 1;

  drawRoundedRectPath(ctx, bx, by, boxW, boxH, 9);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = stage.unlocked ? '#f8fafc' : '#94a3b8';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, clampedX, by + boxH / 2 + 0.5);
  ctx.restore();
}

export function GameSagaMap3D({
  chapterTitle,
  tier,
  stages,
  onSelectStage,
  heroClass = 'knight',
  bossName = 'Trùm Cuối Chương',
}: GameSagaMap3DProps) {
  const { mode, toggleMode, webglSupported } = useGraphicsMode();
  const isWebGLActive = mode === '3d' && webglSupported;
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [hoveredStage, setHoveredStage] = useState<StageNum | null>(null);

  // Normalize incoming stages to guaranteed ordered 1..4 array
  const normalizedStages = useMemo<SagaStageNode[]>(() => {
    const byNum = new Map<StageNum, SagaStageNode>();
    for (const s of stages) {
      byNum.set(s.stageNum, s);
    }
    return ([1, 2, 3, 4] as const).map((num) => {
      const found = byNum.get(num);
      return (
        found ?? {
          stageNum: num,
          title: STAGE_PILL_LABELS[num],
          done: false,
          unlocked: num === 1,
        }
      );
    });
  }, [stages]);

  // Active target stage: highest unlocked not-yet-done, or Stage 4 if all done
  const activeStageNum = useMemo<StageNum | null>(() => {
    const unlockedNotDone = normalizedStages.filter((s) => s.unlocked && !s.done);
    if (unlockedNotDone.length > 0) {
      return unlockedNotDone[unlockedNotDone.length - 1].stageNum;
    }
    if (normalizedStages.every((s) => s.done)) {
      return 4;
    }
    return null;
  }, [normalizedStages]);

  const completedCount = useMemo(
    () => normalizedStages.filter((s) => s.done).length,
    [normalizedStages],
  );

  // Mutable refs for 60fps loop without tearing down RAF on state changes
  const stateRef = useRef({
    stages: normalizedStages,
    tier,
    heroClass,
    activeStageNum,
    hoveredStage: null as StageNum | null,
  });
  stateRef.current.stages = normalizedStages;
  stateRef.current.tier = tier;
  stateRef.current.heroClass = heroClass;
  stateRef.current.activeStageNum = activeStageNum;
  stateRef.current.hoveredStage = hoveredStage;

  const hitboxesRef = useRef<IslandHitbox[]>([]);
  const pointerTargetRef = useRef({ x: 0, y: 0 });
  const pointerSmoothRef = useRef({ x: 0, y: 0 });
  const hoverLerpRef = useRef<Record<StageNum, number>>({ 1: 0, 2: 0, 3: 0, 4: 0 });
  const starsRef = useRef<StarParticle[] | null>(null);
  const dustRef = useRef<DustParticle[] | null>(null);

  if (!starsRef.current) {
    starsRef.current = createStarField(56);
  }
  if (!dustRef.current) {
    dustRef.current = createAmbientDust(18);
  }

  const hitTestStage = useCallback((clientX: number, clientY: number): StageNum | null => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    let closest: StageNum | null = null;
    let bestDist = Infinity;

    for (const box of hitboxesRef.current) {
      const dx = x - box.x;
      const dy = y - box.y;
      const dist = Math.hypot(dx, dy);
      if (dist <= box.radius && dist < bestDist) {
        bestDist = dist;
        closest = box.stageNum;
      }
    }
    return closest;
  }, []);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLCanvasElement>) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
        pointerTargetRef.current.x = Math.max(-1, Math.min(1, nx));
        pointerTargetRef.current.y = Math.max(-1, Math.min(1, ny));
      }

      const hit = hitTestStage(e.clientX, e.clientY);
      if (hit !== stateRef.current.hoveredStage) {
        setHoveredStage(hit);
      }
    },
    [hitTestStage],
  );

  const handlePointerLeave = useCallback(() => {
    pointerTargetRef.current.x = 0;
    pointerTargetRef.current.y = 0;
    if (stateRef.current.hoveredStage !== null) {
      setHoveredStage(null);
    }
  }, []);

  const handleCanvasClick = useCallback(
    (e: React.MouseEvent<HTMLCanvasElement>) => {
      const hit = hitTestStage(e.clientX, e.clientY);
      if (!hit) return;
      const node = stateRef.current.stages.find((s) => s.stageNum === hit);
      if (node?.unlocked) {
        onSelectStage(hit);
      }
    },
    [hitTestStage, onSelectStage],
  );

  useEffect(() => {
    if (isWebGLActive) return;
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = container.clientWidth || 640;
    let height = container.clientHeight || 240;

    const resize = () => {
      const nextW = Math.max(1, container.clientWidth);
      const nextH = Math.max(1, container.clientHeight);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = nextW;
      height = nextH;
      canvas.width = Math.round(nextW * dpr);
      canvas.height = Math.round(nextH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(() => resize());
    ro.observe(container);

    let rafId = 0;
    const startTime = performance.now();

    const renderFrame = (now: number) => {
      const t = (now - startTime) * 0.001;
      const {
        stages: curStages,
        tier: curTier,
        heroClass: curHeroClass,
        activeStageNum: curActive,
        hoveredStage: curHover,
      } = stateRef.current;

      // Smooth pointer parallax
      pointerSmoothRef.current.x +=
        (pointerTargetRef.current.x - pointerSmoothRef.current.x) * 0.08;
      pointerSmoothRef.current.y +=
        (pointerTargetRef.current.y - pointerSmoothRef.current.y) * 0.08;
      const px = pointerSmoothRef.current.x;
      const py = pointerSmoothRef.current.y;

      // Smooth hover glow/lift interpolation per stage
      for (const num of [1, 2, 3, 4] as const) {
        const node = curStages[num - 1];
        const target = curHover === num && node?.unlocked ? 1 : 0;
        hoverLerpRef.current[num] += (target - hoverLerpRef.current[num]) * 0.16;
      }

      // 1. Deep sky + volumetric nebula
      drawSkyAndNebula(ctx, width, height, t, px, py, curTier);

      // 2. Drifting starlight
      if (starsRef.current) {
        drawStarlight(ctx, width, height, t, px, py, starsRef.current);
      }

      // 3. Subtle 3D perspective energy grid
      drawPerspectiveGrid(ctx, width, height, t, px, py, curTier);

      // Compute responsive island screen positions
      const compactScale = Math.max(0.68, Math.min(1.12, Math.min(width / 620, height / 225)));
      const positions: Record<StageNum, { x: number; y: number; scale: number; rx: number; ry: number }> =
        {} as Record<StageNum, { x: number; y: number; scale: number; rx: number; ry: number }>;

      const nextHitboxes: IslandHitbox[] = [];

      for (const num of [1, 2, 3, 4] as const) {
        const anchor = ISLAND_ANCHORS[num];
        const hoverAmt = hoverLerpRef.current[num];
        const bob = Math.sin(t * 1.9 + anchor.phase) * 3.8 * compactScale;
        const lift = hoverAmt * 5.5 * compactScale;

        const ix = width * anchor.nx - px * 11 * anchor.depth;
        const iy = height * anchor.ny + bob - lift - py * 6 * anchor.depth;
        const s = anchor.scale * compactScale * (1 + hoverAmt * 0.06);
        const rx = 31 * s;
        const ry = 13.5 * s;

        positions[num] = { x: ix, y: iy, scale: s, rx, ry };
        nextHitboxes.push({
          stageNum: num,
          x: ix,
          y: iy - 10 * s,
          radius: Math.max(34, 42 * s),
        });
      }
      hitboxesRef.current = nextHitboxes;

      // 4. Draw 3 glowing 3D energy bridges (1->2, 2->3, 3->4)
      for (let i = 1; i <= 3; i++) {
        const fromNum = i as StageNum;
        const toNum = (i + 1) as StageNum;
        const prevStage = curStages[fromNum - 1];
        drawEnergyBridge(
          ctx,
          { x: positions[fromNum].x, y: positions[fromNum].y + 2 },
          { x: positions[toNum].x, y: positions[toNum].y + 2 },
          Boolean(prevStage?.done),
          t,
          i - 1,
        );
      }

      // 5. Draw 4 floating 3D isometric crystal islands + monuments (back-to-front by Y)
      const drawOrder = ([1, 2, 3, 4] as const).slice().sort((a, b) => positions[a].y - positions[b].y);

      for (const num of drawOrder) {
        const stage = curStages[num - 1];
        const pos = positions[num];
        const isHovered = curHover === num && stage.unlocked;
        const isActive = curActive === num;

        drawIslandBase(ctx, pos.x, pos.y, pos.rx, pos.ry, stage, isHovered, isActive, t);

        if (num === 1) {
          drawStage1Monument(ctx, pos.x, pos.y, pos.scale, stage.unlocked, t);
        } else if (num === 2) {
          drawStage2Monument(ctx, pos.x, pos.y, pos.scale, stage.unlocked, t);
        } else if (num === 3) {
          drawStage3Monument(ctx, pos.x, pos.y, pos.scale, stage.unlocked, t);
        } else {
          drawStage4BossCitadel(ctx, pos.x, pos.y, pos.scale, stage.unlocked, t);
        }

        // State overlays on monument
        if (!stage.unlocked) {
          drawLockedShroudAndIcon(ctx, pos.x, pos.y, pos.rx, pos.scale, t);
        } else {
          if (stage.done) {
            const bannerOffsetY = num === 4 ? 52 * pos.scale : 41 * pos.scale;
            drawCompletedStarBanner(ctx, pos.x + 14 * pos.scale, pos.y - bannerOffsetY, pos.scale, t);
          }
          if (isActive) {
            const avatarOffsetY = num === 4 ? 54 * pos.scale : 42 * pos.scale;
            const avatarX = pos.x - (stage.done ? 13 * pos.scale : 0);
            const avatarY = pos.y - avatarOffsetY + Math.sin(t * 3.8) * 3.6 * pos.scale;
            drawRpgHeroAvatar3D(ctx, avatarX, avatarY, 10.5 * pos.scale, curHeroClass, t, 'idle', 999);
          }
        }

        // Floating stage label below crystal tip
        drawIslandLabel(ctx, pos.x, pos.y + pos.ry * 1.95 + 4, width, stage, isHovered, isActive);
      }

      // 6. Subtle floating ambient cosmic dust
      if (dustRef.current) {
        ctx.save();
        for (const d of dustRef.current) {
          const dx = ((d.x + t * d.vx) % 1 + 1) % 1;
          const dy = ((d.y + t * d.vy) % 1 + 1) % 1;
          const alpha = d.alpha * (0.55 + 0.45 * Math.sin(t * 2 + d.phase));
          ctx.fillStyle = `rgba(186, 230, 253, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(dx * width, dy * height, d.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      rafId = window.requestAnimationFrame(renderFrame);
    };

    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [isWebGLActive]);

  const hoveredNode = hoveredStage ? normalizedStages[hoveredStage - 1] : null;
  const isHoveredUnlocked = Boolean(hoveredNode?.unlocked);
  const tierMeta = TIER_META[tier];
  const dialogueLine =
    activeStageNum === 4 || activeStageNum === null
      ? `⚔️ Hiệp Sĩ: "Đã mở cổng Ngai Vàng! Sẵn sàng đối đầu ${bossName}!"`
      : `🛡️ Hiệp Sĩ: "Vượt 3 Pháo Đài Tiền Tuyến (Ải ${activeStageNum}/3) để tiến vào Ải 4 Đấu ${bossName}!"`;

  const renderStagePills = (overlay = false) => (
    <div
      className={
        overlay
          ? 'absolute inset-x-2 bottom-2 flex flex-wrap items-center justify-center gap-1 sm:gap-1.5'
          : 'flex flex-wrap items-center justify-center gap-1.5 px-2.5 py-2 bg-slate-950/85 border-t border-teal-500/20'
      }
      role="group"
      aria-label="Chọn ải trong chiến dịch"
    >
      {normalizedStages.map((stage) => {
        const isHovered = hoveredStage === stage.stageNum;
        const isActive = activeStageNum === stage.stageNum;
        const isBoss = stage.stageNum === 4;

        let pillStyle =
          'bg-slate-950/75 text-slate-400 border-violet-500/30 opacity-75 cursor-not-allowed';

        if (stage.unlocked) {
          if (stage.done) {
            pillStyle = isHovered
              ? 'bg-emerald-600/90 text-amber-100 border-amber-300 shadow-md shadow-emerald-500/30 scale-[1.03]'
              : 'bg-emerald-950/80 text-emerald-200 border-emerald-400/50 hover:border-amber-300';
          } else if (isActive) {
            pillStyle = isHovered
              ? 'bg-cyan-500/90 text-slate-950 border-cyan-200 shadow-md shadow-cyan-400/40 scale-[1.03]'
              : 'bg-cyan-950/85 text-cyan-100 border-cyan-400/80 shadow-sm shadow-cyan-500/30';
          } else if (isBoss) {
            pillStyle = isHovered
              ? 'bg-rose-600/90 text-amber-100 border-amber-300 shadow-md shadow-rose-500/35 scale-[1.03]'
              : 'bg-rose-950/80 text-rose-200 border-rose-400/50';
          } else {
            pillStyle = isHovered
              ? 'bg-sky-600/90 text-white border-cyan-300 shadow-md shadow-cyan-500/30 scale-[1.03]'
              : 'bg-slate-900/80 text-slate-100 border-cyan-500/40';
          }
        }

        return (
          <button
            key={stage.stageNum}
            type="button"
            disabled={!stage.unlocked}
            title={
              stage.unlocked
                ? `${STAGE_PILL_LABELS[stage.stageNum]}: ${stage.title}`
                : `${STAGE_PILL_LABELS[stage.stageNum]} (Chưa mở khóa)`
            }
            aria-label={`${STAGE_PILL_LABELS[stage.stageNum]} - ${stage.title}${
              stage.done ? ' (Đã hoàn thành)' : !stage.unlocked ? ' (Đã khóa)' : ''
            }`}
            onClick={() => {
              if (stage.unlocked) {
                onSelectStage(stage.stageNum);
              }
            }}
            onMouseEnter={() => setHoveredStage(stage.stageNum)}
            onMouseLeave={() =>
              setHoveredStage((prev) => (prev === stage.stageNum ? null : prev))
            }
            onFocus={() => setHoveredStage(stage.stageNum)}
            onBlur={() =>
              setHoveredStage((prev) => (prev === stage.stageNum ? null : prev))
            }
            className={`inline-flex items-center gap-1 rounded-full border px-2 sm:px-2.5 py-0.5 sm:py-1 text-[10px] sm:text-[11px] font-semibold backdrop-blur-md transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 ${pillStyle}`}
          >
            {!stage.unlocked ? (
              <Lock className="w-3 h-3 shrink-0 opacity-80" />
            ) : stage.done ? (
              <Star className="w-3 h-3 shrink-0 text-amber-300 fill-amber-300" />
            ) : isBoss ? (
              <Crown className="w-3 h-3 shrink-0 text-amber-300" />
            ) : isActive ? (
              <span className="w-2 h-2 rounded-full bg-cyan-300 animate-pulse shrink-0" />
            ) : null}
            <span>{STAGE_PILL_LABELS[stage.stageNum]}</span>
          </button>
        );
      })}
    </div>
  );

  return (
    <div className="space-y-2 rounded-2xl border border-teal-500/30 bg-slate-950/95 p-2.5 shadow-lg select-none">
      {/* Top Campaign Map Toolbar: Story Label + 3D WebGL <-> 2D Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <div className="flex min-w-0 items-center gap-2">
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-amber-400/40 bg-amber-500/15 px-2.5 py-0.5 text-[10px] sm:text-[11px] font-extrabold text-amber-200">
            ⚔️ Hiệp Sĩ Đấu Boss
          </span>
          <span className="truncate text-[11px] font-semibold text-teal-100/85">
            3 Ải liên tiếp → Ải 4 Đấu Trùm Cuối
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <span className="hidden sm:inline-flex items-center gap-1 rounded-full border border-teal-400/30 bg-slate-900/90 px-2.5 py-0.5 text-[10px] font-bold text-teal-200">
            {isWebGLActive ? 'Đang chạy: 3D WebGL' : 'Đang chạy: 2D Mượt'}
          </span>
          <button
            type="button"
            onClick={toggleMode}
            disabled={!webglSupported && mode === '2d'}
            title={
              !webglSupported
                ? 'Thiết bị không hỗ trợ WebGL — đang dùng bản đồ 2D mượt'
                : isWebGLActive
                  ? 'Chuyển sang bản đồ 2D mượt'
                  : 'Chuyển sang bản đồ 3D WebGL'
            }
            className="inline-flex items-center gap-1.5 rounded-xl border border-teal-400/45 bg-gradient-to-r from-[#0F766E] to-[#0891B2] px-3 py-1 text-[11px] font-extrabold text-white shadow-sm transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isWebGLActive ? <Layers className="h-3.5 w-3.5" /> : <Box className="h-3.5 w-3.5" />}
            <span>3D WebGL ↔ 2D</span>
          </button>
        </div>
      </div>

      {isWebGLActive ? (
        <div className="overflow-hidden rounded-xl border border-teal-400/25 bg-slate-950">
          <Suspense
            fallback={
              <div className="flex h-[240px] sm:h-[280px] w-full items-center justify-center bg-slate-950 text-xs font-bold text-teal-200">
                Đang tải bản đồ Pháo Đài 3D WebGL...
              </div>
            }
          >
            <KnightFortressMapWebGL
              stages={normalizedStages.map((s) => ({
                stageNum: s.stageNum,
                title: s.title,
                unlocked: s.unlocked,
                completed: s.done,
              }))}
              activeStageNum={activeStageNum ?? 4}
              bossName={bossName}
              chapterTitle={chapterTitle}
              onSelectStage={(s) => {
                if (s >= 1 && s <= 4) {
                  onSelectStage(s as StageNum);
                }
              }}
            />
          </Suspense>
          {renderStagePills(false)}
        </div>
      ) : (
        <div
          ref={containerRef}
          className="relative h-[210px] sm:h-[245px] w-full rounded-xl overflow-hidden border border-cyan-500/30 bg-slate-950"
        >
          <canvas
            ref={canvasRef}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            onClick={handleCanvasClick}
            style={{ cursor: isHoveredUnlocked ? 'pointer' : 'default' }}
            className="block w-full h-full touch-manipulation"
            aria-label={`Bản đồ chiến dịch 3D: ${chapterTitle}`}
          />

          {/* Top HUD: Chapter title + Tier + Progress */}
          <div className="pointer-events-none absolute inset-x-2.5 top-2 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 min-w-0 rounded-full bg-slate-950/70 backdrop-blur-md border border-cyan-400/25 px-2.5 py-1 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-cyan-300 shrink-0" />
              <span className="text-[11px] sm:text-xs font-semibold text-slate-100 truncate">
                {chapterTitle}
              </span>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <span
                className={`rounded-full border px-2 py-0.5 text-[10px] sm:text-[11px] font-semibold backdrop-blur-md ${tierMeta.badgeClass}`}
              >
                {tierMeta.label}
              </span>
              <span className="rounded-full bg-slate-950/70 border border-emerald-400/30 px-2 py-0.5 text-[10px] sm:text-[11px] font-semibold text-emerald-200 backdrop-blur-md">
                {completedCount}/4 ★
              </span>
            </div>
          </div>

          {/* Hover stage title tooltip */}
          {hoveredNode && (
            <div className="pointer-events-none absolute left-1/2 top-10 -translate-x-1/2 hidden sm:flex items-center gap-1.5 rounded-full bg-slate-950/85 border border-cyan-400/40 px-3 py-0.5 text-[11px] text-cyan-100 shadow-md backdrop-blur-md whitespace-nowrap">
              <span className="truncate max-w-[300px] font-bold text-amber-200">{hoveredNode.title}</span>
              {!hoveredNode.unlocked && (
                <span className="text-violet-300 text-[10px]">(Chưa mở khóa)</span>
              )}
            </div>
          )}

          {renderStagePills(true)}
        </div>
      )}

      {/* 1-line Knight / Boss Story Dialogue Bar (non-blocking) */}
      <div className="pointer-events-none flex items-center justify-between gap-2 rounded-xl border border-teal-500/20 bg-slate-900/90 px-3 py-1.5 text-[11px] font-semibold text-teal-100">
        <span className="truncate">{dialogueLine}</span>
        <span className="shrink-0 text-[10px] font-bold text-amber-300">
          {completedCount}/4 Ải ★
        </span>
      </div>
    </div>
  );
}

export default GameSagaMap3D;
