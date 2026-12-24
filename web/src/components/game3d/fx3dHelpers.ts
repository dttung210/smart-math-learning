import type { Stage3DProps } from './types';

/**
 * Soft radial 3D contact shadow under hero, car, tower platform, or boss.
 */
export function drawDynamicShadow(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  rx: number,
  ry: number,
  alpha = 0.45
): void {
  if (rx <= 0.5 || ry <= 0.5 || alpha <= 0) return;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1, ry / rx);

  // Outer soft ambient occlusion shadow
  const outerGrad = ctx.createRadialGradient(0, 0, rx * 0.08, 0, 0, rx);
  outerGrad.addColorStop(0, `rgba(2, 6, 23, ${Math.min(0.95, alpha).toFixed(3)})`);
  outerGrad.addColorStop(0.55, `rgba(2, 6, 23, ${(alpha * 0.52).toFixed(3)})`);
  outerGrad.addColorStop(1, 'rgba(2, 6, 23, 0)');

  ctx.fillStyle = outerGrad;
  ctx.beginPath();
  ctx.arc(0, 0, rx, 0, Math.PI * 2);
  ctx.fill();

  // Tighter dark contact core directly beneath object
  const coreGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, rx * 0.52);
  coreGrad.addColorStop(0, `rgba(1, 4, 15, ${Math.min(0.95, alpha * 0.85).toFixed(3)})`);
  coreGrad.addColorStop(1, 'rgba(1, 4, 15, 0)');

  ctx.fillStyle = coreGrad;
  ctx.beginPath();
  ctx.arc(0, 0, rx * 0.52, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

/**
 * Combo evolution aura around the player/hero/vehicle:
 * - combo >= 3: rotating dual energy rings + orbiting sparks.
 * - combo >= 5: radiant golden-cyan energy wings / dragon-flame aura pulsing smoothly.
 */
export function drawComboEvolutionAura(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  combo: number,
  time: number
): void {
  if (combo < 3 || radius <= 1) return;

  const isSuper = combo >= 5;
  const pulse = 0.5 + 0.5 * Math.sin(time * (isSuper ? 5.2 : 3.8));

  ctx.save();
  ctx.translate(x, y);

  // Ambient aura glow backdrop
  const glowRadius = radius * (isSuper ? 1.85 + pulse * 0.22 : 1.45 + pulse * 0.14);
  const bgGlow = ctx.createRadialGradient(0, 0, radius * 0.15, 0, 0, glowRadius);
  if (isSuper) {
    bgGlow.addColorStop(0, 'rgba(253, 224, 71, 0.34)');
    bgGlow.addColorStop(0.45, 'rgba(34, 211, 238, 0.22)');
    bgGlow.addColorStop(0.75, 'rgba(245, 158, 11, 0.12)');
    bgGlow.addColorStop(1, 'rgba(245, 158, 11, 0)');
  } else {
    bgGlow.addColorStop(0, 'rgba(56, 189, 248, 0.26)');
    bgGlow.addColorStop(0.55, 'rgba(251, 146, 60, 0.14)');
    bgGlow.addColorStop(1, 'rgba(251, 146, 60, 0)');
  }
  ctx.fillStyle = bgGlow;
  ctx.beginPath();
  ctx.arc(0, 0, glowRadius, 0, Math.PI * 2);
  ctx.fill();

  // Combo >= 5: Radiant golden-cyan energy wings & dragon-flame wisps
  if (isSuper) {
    const flap = Math.sin(time * 5.0) * 0.14;

    for (const side of [-1, 1] as const) {
      ctx.save();
      ctx.scale(side, 1);
      ctx.rotate(-0.18 + flap);

      // Outer golden wing feathers (3 layered blades)
      for (let i = 0; i < 3; i++) {
        const span = radius * (1.75 - i * 0.28);
        const lift = -radius * (0.45 - i * 0.26);
        const wingGrad = ctx.createLinearGradient(0, 0, span, lift);
        wingGrad.addColorStop(0, 'rgba(253, 224, 71, 0.72)');
        wingGrad.addColorStop(0.55, 'rgba(251, 146, 60, 0.5)');
        wingGrad.addColorStop(1, 'rgba(34, 211, 238, 0.05)');

        ctx.fillStyle = wingGrad;
        ctx.beginPath();
        ctx.moveTo(radius * 0.2, i * 3);
        ctx.quadraticCurveTo(span * 0.55, lift - radius * 0.32, span, lift);
        ctx.quadraticCurveTo(span * 0.55, lift + radius * 0.28, radius * 0.18, radius * 0.22 + i * 2);
        ctx.closePath();
        ctx.fill();
      }

      // Inner cyan energy feather core
      const innerGrad = ctx.createLinearGradient(0, 0, radius * 1.25, -radius * 0.35);
      innerGrad.addColorStop(0, 'rgba(224, 242, 254, 0.85)');
      innerGrad.addColorStop(0.55, 'rgba(34, 211, 238, 0.58)');
      innerGrad.addColorStop(1, 'rgba(34, 211, 238, 0)');
      ctx.fillStyle = innerGrad;
      ctx.beginPath();
      ctx.moveTo(radius * 0.18, 0);
      ctx.quadraticCurveTo(radius * 0.72, -radius * 0.42, radius * 1.28, -radius * 0.25);
      ctx.quadraticCurveTo(radius * 0.7, radius * 0.12, radius * 0.16, radius * 0.14);
      ctx.closePath();
      ctx.fill();

      ctx.restore();
    }

    // Rising dragon-flame tongues
    const flameCount = 6;
    for (let i = 0; i < flameCount; i++) {
      const phase = (time * 2.2 + i / flameCount) % 1;
      const angle = (i / flameCount) * Math.PI * 2 + time * 1.3;
      const fx = Math.cos(angle) * radius * (0.62 + phase * 0.25);
      const fy = Math.sin(angle) * radius * 0.32 - phase * radius * 0.95;
      const fSize = radius * 0.22 * (1 - phase * 0.65);
      const fAlpha = (1 - phase) * 0.72;

      ctx.fillStyle =
        i % 2 === 0
          ? `rgba(253, 224, 71, ${fAlpha.toFixed(3)})`
          : `rgba(34, 211, 238, ${fAlpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.moveTo(fx, fy - fSize * 1.5);
      ctx.quadraticCurveTo(fx + fSize, fy, fx, fy + fSize);
      ctx.quadraticCurveTo(fx - fSize, fy, fx, fy - fSize * 1.5);
      ctx.fill();
    }
  }

  // Rotating dual 3D tilted energy rings (combo >= 3)
  const ringConfigs = [
    {
      tilt: -0.32 + Math.sin(time * 1.4) * 0.08,
      rx: radius * 1.18,
      ry: radius * 0.42,
      speed: 2.6,
      color: isSuper ? 'rgba(253, 224, 71, 0.85)' : 'rgba(56, 189, 248, 0.82)',
      dash: [radius * 0.55, radius * 0.28],
    },
    {
      tilt: 0.34 + Math.cos(time * 1.2) * 0.08,
      rx: radius * 1.02,
      ry: radius * 0.38,
      speed: -2.1,
      color: isSuper ? 'rgba(34, 211, 238, 0.88)' : 'rgba(251, 146, 60, 0.8)',
      dash: [radius * 0.42, radius * 0.24],
    },
  ];

  for (const ring of ringConfigs) {
    ctx.save();
    ctx.rotate(ring.tilt);
    ctx.strokeStyle = ring.color;
    ctx.lineWidth = isSuper ? 2.4 : 1.9;
    ctx.setLineDash(ring.dash);
    ctx.lineDashOffset = -time * radius * ring.speed;
    ctx.beginPath();
    ctx.ellipse(0, 0, ring.rx, ring.ry, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
  ctx.setLineDash([]);

  // Orbiting sparks
  const sparkCount = isSuper ? 8 : 6;
  for (let i = 0; i < sparkCount; i++) {
    const a = time * (isSuper ? 3.6 : 2.8) + (i / sparkCount) * Math.PI * 2;
    const orbitRx = radius * (1.12 + (i % 2) * 0.22);
    const orbitRy = radius * (0.46 + (i % 2) * 0.14);
    const sx = Math.cos(a) * orbitRx;
    const sy = Math.sin(a) * orbitRy + Math.sin(time * 4 + i) * 3;
    const depthScale = 0.65 + 0.45 * ((Math.sin(a) + 1) * 0.5);
    const sparkR = (isSuper ? 3.0 : 2.3) * depthScale;

    ctx.fillStyle =
      i % 2 === 0
        ? isSuper
          ? '#FEF08A'
          : '#7DD3FC'
        : isSuper
          ? '#22D3EE'
          : '#FDBA74';
    ctx.beginPath();
    ctx.arc(sx, sy, sparkR, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

/**
 * Swirling 3D energy vortex portal opening smoothly with concentric rings,
 * volumetric light rays, and floating energy motes when a stage is won.
 */
export function drawVictoryPortal3D(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  time: number,
  actionAge: number
): void {
  if (radius <= 1) return;

  const openT = Math.min(1, Math.max(0, actionAge / 0.65));
  const ease = 1 - Math.pow(1 - openT, 3);
  const r = radius * (0.15 + 0.85 * ease);
  const pulse = 1 + Math.sin(time * 4.5) * 0.04;
  const activeR = r * pulse;

  ctx.save();
  ctx.translate(x, y);
  ctx.globalAlpha = Math.min(1, ease * 1.15);

  // Volumetric spinning light rays behind the portal
  const rayCount = 12;
  ctx.save();
  ctx.rotate(time * 0.55);
  for (let i = 0; i < rayCount; i++) {
    const a = (i / rayCount) * Math.PI * 2;
    const rayLen = activeR * (1.55 + (i % 2) * 0.35);
    const spread = 0.085;
    const rayGrad = ctx.createRadialGradient(0, 0, activeR * 0.15, 0, 0, rayLen);
    rayGrad.addColorStop(0, 'rgba(254, 240, 138, 0.38)');
    rayGrad.addColorStop(0.5, 'rgba(34, 211, 238, 0.18)');
    rayGrad.addColorStop(1, 'rgba(34, 211, 238, 0)');
    ctx.fillStyle = rayGrad;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(a - spread) * rayLen, Math.sin(a - spread) * rayLen * 0.78);
    ctx.lineTo(Math.cos(a + spread) * rayLen, Math.sin(a + spread) * rayLen * 0.78);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // Outer ambient vortex glow
  const outerGlow = ctx.createRadialGradient(0, 0, activeR * 0.1, 0, 0, activeR * 1.35);
  outerGlow.addColorStop(0, 'rgba(255, 255, 255, 0.92)');
  outerGlow.addColorStop(0.28, 'rgba(103, 232, 249, 0.72)');
  outerGlow.addColorStop(0.58, 'rgba(99, 102, 241, 0.42)');
  outerGlow.addColorStop(0.82, 'rgba(250, 204, 21, 0.18)');
  outerGlow.addColorStop(1, 'rgba(15, 23, 42, 0)');
  ctx.fillStyle = outerGlow;
  ctx.beginPath();
  ctx.ellipse(0, 0, activeR * 1.35, activeR * 1.05, 0, 0, Math.PI * 2);
  ctx.fill();

  // Concentric 3D perspective swirling rings
  const ringCount = 4;
  for (let i = 0; i < ringCount; i++) {
    const frac = 0.35 + (i / (ringCount - 1)) * 0.65;
    const rx = activeR * frac;
    const ry = rx * 0.74;
    const dir = i % 2 === 0 ? 1 : -1;
    const rot = time * (1.8 + (ringCount - i) * 0.45) * dir;

    ctx.save();
    ctx.rotate(Math.sin(time * 0.9 + i) * 0.12);
    ctx.strokeStyle =
      i === 0
        ? 'rgba(255, 255, 255, 0.92)'
        : i === 1
          ? 'rgba(34, 211, 238, 0.86)'
          : i === 2
            ? 'rgba(167, 139, 250, 0.78)'
            : 'rgba(253, 224, 71, 0.85)';
    ctx.lineWidth = Math.max(1.5, 3.2 - i * 0.45);
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, rot, rot + Math.PI * 1.45);
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, rot + Math.PI * 1.62, rot + Math.PI * 1.9);
    ctx.stroke();
    ctx.restore();
  }

  // Radiant inner portal core
  const coreGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, activeR * 0.42);
  coreGrad.addColorStop(0, 'rgba(255, 255, 255, 0.98)');
  coreGrad.addColorStop(0.55, 'rgba(165, 243, 252, 0.78)');
  coreGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
  ctx.fillStyle = coreGrad;
  ctx.beginPath();
  ctx.ellipse(0, 0, activeR * 0.42, activeR * 0.32, 0, 0, Math.PI * 2);
  ctx.fill();

  // Floating energy motes spiraling around the portal
  const moteCount = 12;
  for (let i = 0; i < moteCount; i++) {
    const cycle = (time * 0.85 + i / moteCount) % 1;
    const angle = i * 1.37 + time * 2.4 + cycle * 2.6;
    const dist = activeR * (1.28 - cycle * 0.88);
    const mx = Math.cos(angle) * dist;
    const my = Math.sin(angle) * dist * 0.76 - cycle * 12;
    const alpha = Math.sin(cycle * Math.PI);
    const size = 1.6 + (i % 3) * 0.9;

    ctx.fillStyle =
      i % 2 === 0
        ? `rgba(254, 240, 138, ${(alpha * 0.95).toFixed(3)})`
        : `rgba(103, 232, 249, ${(alpha * 0.95).toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(mx, my, size, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

/**
 * Renders active tactical skill overlays across the 3D stage:
 * - shieldActive: glowing translucent cyan hexagonal energy barrier arc + subtle pulse badge.
 * - freezeActive: crystalline frost vignette around borders + gently drifting icy snowflakes.
 * - doubleActive: golden electric lightning arcs crackling along top/bottom frame edges.
 */
export function drawSkillOverlays3D(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  time: number,
  props: Stage3DProps
): void {
  if (!props.shieldActive && !props.freezeActive && !props.doubleActive) return;

  ctx.save();

  // 1. SHIELD ACTIVE: Glowing translucent cyan hexagonal energy barrier arc + subtle pulse badge
  if (props.shieldActive) {
    const pulse = 0.5 + 0.5 * Math.sin(time * 4.2);
    const cx = width * 0.5;
    const domeRadius = Math.max(width, height) * 0.62;
    const cy = height * 0.78;

    ctx.save();
    // Translucent cyan barrier arc sweep across top/sides
    const arcGrad = ctx.createRadialGradient(cx, cy, domeRadius * 0.76, cx, cy, domeRadius * 1.04);
    arcGrad.addColorStop(0, 'rgba(34, 211, 238, 0)');
    arcGrad.addColorStop(0.75, `rgba(34, 211, 238, ${(0.09 + pulse * 0.06).toFixed(3)})`);
    arcGrad.addColorStop(0.95, `rgba(103, 232, 249, ${(0.28 + pulse * 0.12).toFixed(3)})`);
    arcGrad.addColorStop(1, 'rgba(34, 211, 238, 0)');

    ctx.fillStyle = arcGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, domeRadius * 1.04, Math.PI * 1.08, Math.PI * 1.92);
    ctx.arc(cx, cy, domeRadius * 0.76, Math.PI * 1.92, Math.PI * 1.08, true);
    ctx.closePath();
    ctx.fill();

    // Glowing cyan energy rim arc
    ctx.strokeStyle = `rgba(103, 232, 249, ${(0.62 + pulse * 0.25).toFixed(3)})`;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(cx, cy, domeRadius * 0.94, Math.PI * 1.12, Math.PI * 1.88);
    ctx.stroke();

    // Hexagonal energy cells distributed along the barrier arc
    const hexCount = 9;
    const hexR = Math.max(8, Math.min(13, width * 0.024));
    ctx.strokeStyle = `rgba(165, 243, 252, ${(0.34 + pulse * 0.22).toFixed(3)})`;
    ctx.lineWidth = 1.1;
    for (let i = 0; i < hexCount; i++) {
      const frac = i / (hexCount - 1);
      const angle = Math.PI * (1.16 + frac * 0.68);
      const hx = cx + Math.cos(angle) * (domeRadius * 0.91);
      const hy = cy + Math.sin(angle) * (domeRadius * 0.91);
      if (hx < -hexR || hx > width + hexR || hy < -hexR || hy > height + hexR) continue;
      ctx.beginPath();
      for (let v = 0; v < 6; v++) {
        const va = (v / 6) * Math.PI * 2 + Math.PI / 6;
        const vx = hx + Math.cos(va) * hexR;
        const vy = hy + Math.sin(va) * hexR;
        if (v === 0) ctx.moveTo(vx, vy);
        else ctx.lineTo(vx, vy);
      }
      ctx.closePath();
      ctx.stroke();
    }

    // Subtle pulsing shield badge in top-left corner
    const bx = 22;
    const by = 22;
    const badgeR = 11 + pulse * 1.6;
    ctx.fillStyle = 'rgba(8, 47, 73, 0.72)';
    ctx.strokeStyle = `rgba(34, 211, 238, ${(0.75 + pulse * 0.25).toFixed(3)})`;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(bx, by, badgeR, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Inner shield glyph
    ctx.fillStyle = '#A5F3FC';
    ctx.beginPath();
    ctx.moveTo(bx, by - 5.5);
    ctx.lineTo(bx + 4.8, by - 3.2);
    ctx.lineTo(bx + 4.2, by + 1.5);
    ctx.quadraticCurveTo(bx, by + 5.8, bx, by + 6);
    ctx.quadraticCurveTo(bx, by + 5.8, bx - 4.2, by + 1.5);
    ctx.lineTo(bx - 4.8, by - 3.2);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }

  // 2. FREEZE ACTIVE: Crystalline frost vignette around borders + gently drifting icy snowflakes
  if (props.freezeActive) {
    const shimmer = 0.5 + 0.5 * Math.sin(time * 2.8);

    ctx.save();
    // Frost vignette around borders
    const edgeThick = Math.max(24, Math.min(48, Math.min(width, height) * 0.2));

    const topGrad = ctx.createLinearGradient(0, 0, 0, edgeThick);
    topGrad.addColorStop(0, `rgba(186, 230, 253, ${(0.32 + shimmer * 0.08).toFixed(3)})`);
    topGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
    ctx.fillStyle = topGrad;
    ctx.fillRect(0, 0, width, edgeThick);

    const botGrad = ctx.createLinearGradient(0, height, 0, height - edgeThick);
    botGrad.addColorStop(0, `rgba(186, 230, 253, ${(0.28 + shimmer * 0.08).toFixed(3)})`);
    botGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
    ctx.fillStyle = botGrad;
    ctx.fillRect(0, height - edgeThick, width, edgeThick);

    const leftGrad = ctx.createLinearGradient(0, 0, edgeThick, 0);
    leftGrad.addColorStop(0, `rgba(125, 211, 252, ${(0.28 + shimmer * 0.08).toFixed(3)})`);
    leftGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
    ctx.fillStyle = leftGrad;
    ctx.fillRect(0, 0, edgeThick, height);

    const rightGrad = ctx.createLinearGradient(width, 0, width - edgeThick, 0);
    rightGrad.addColorStop(0, `rgba(125, 211, 252, ${(0.28 + shimmer * 0.08).toFixed(3)})`);
    rightGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
    ctx.fillStyle = rightGrad;
    ctx.fillRect(width - edgeThick, 0, edgeThick, height);

    // Crisp icy inner border stroke
    ctx.strokeStyle = `rgba(224, 242, 254, ${(0.42 + shimmer * 0.2).toFixed(3)})`;
    ctx.lineWidth = 2;
    ctx.strokeRect(1.5, 1.5, width - 3, height - 3);

    // Gently drifting crystalline snowflakes
    const flakeCount = 16;
    ctx.strokeStyle = 'rgba(224, 242, 254, 0.85)';
    ctx.lineWidth = 1.1;
    for (let i = 0; i < flakeCount; i++) {
      const seed = (i * 0.6180339) % 1;
      const speedY = 14 + (i % 4) * 6;
      const fx = ((seed * width + Math.sin(time * 0.9 + i * 1.7) * 16) % width + width) % width;
      const fy = ((i * 37.3 + time * speedY) % (height + 16)) - 8;
      const size = 2.4 + (i % 3) * 1.3;
      const alpha = 0.45 + 0.4 * Math.sin(time * 2.2 + i);

      ctx.save();
      ctx.translate(fx, fy);
      ctx.rotate(time * (0.4 + (i % 3) * 0.2) + i);
      ctx.globalAlpha = alpha;

      // 6-spoke ice crystal
      for (let spoke = 0; spoke < 3; spoke++) {
        const a = (spoke / 3) * Math.PI;
        ctx.beginPath();
        ctx.moveTo(-Math.cos(a) * size, -Math.sin(a) * size);
        ctx.lineTo(Math.cos(a) * size, Math.sin(a) * size);
        ctx.stroke();
      }
      ctx.restore();
    }

    ctx.restore();
  }

  // 3. DOUBLE ACTIVE (x2): Golden electric lightning arcs crackling along top/bottom frame edges
  if (props.doubleActive) {
    const flicker = 0.72 + 0.28 * Math.sin(time * 24);
    const stepSeed = Math.floor(time * 18);

    const drawElectricEdge = (baseY: number, dir: 1 | -1, salt: number) => {
      const segments = 14;
      const stepX = width / segments;

      // Outer golden glow stroke
      ctx.save();
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';

      const buildPath = () => {
        ctx.beginPath();
        ctx.moveTo(4, baseY);
        for (let i = 1; i < segments; i++) {
          const px = i * stepX;
          const jitter =
            Math.sin(stepSeed * 3.17 + i * 2.41 + salt) * 5.2 +
            Math.cos(time * 19 + i * 1.7 + salt) * 2.4;
          const py = baseY + dir * Math.abs(jitter);
          ctx.lineTo(px, py);
        }
        ctx.lineTo(width - 4, baseY);
      };

      ctx.strokeStyle = `rgba(245, 158, 11, ${(0.55 * flicker).toFixed(3)})`;
      ctx.lineWidth = 4.2;
      buildPath();
      ctx.stroke();

      ctx.strokeStyle = `rgba(254, 240, 138, ${(0.95 * flicker).toFixed(3)})`;
      ctx.lineWidth = 1.6;
      buildPath();
      ctx.stroke();

      ctx.restore();
    };

    drawElectricEdge(3.5, 1, 1.3);
    drawElectricEdge(height - 3.5, -1, 5.7);

    // Subtle golden edge sparks
    for (let i = 0; i < 6; i++) {
      const isTop = i % 2 === 0;
      const sx = ((i * 0.19 + time * 0.22) % 1) * (width - 24) + 12;
      const sy = isTop ? 7 + Math.sin(time * 14 + i) * 3 : height - 7 + Math.cos(time * 14 + i) * 3;
      ctx.fillStyle = `rgba(254, 249, 195, ${(0.75 * flicker).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(sx, sy, 2.1, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.restore();
}

export type RpgHeroClass = 'knight' | 'mage' | 'ranger';
export type RpgHeroAction = 'idle' | 'correct' | 'wrong' | 'victory' | 'defeat';

/**
 * Renders a distinct 60fps 3D-shaded RPG Hero Avatar for Knight, Mage, or Ranger.
 * - knight: cobalt-blue & gold 3D armored visor helmet, glowing energy shield on left,
 *           golden energy sword raised on right (swings forward on `correct`).
 * - mage:   royal-violet pointed wizard hat with gold band, floating crystal staff with
 *           glowing orb on right, arcane runes orbiting gently.
 * - ranger: emerald-teal hooded cloak with glowing visor, neon energy bow drawn on right,
 *           wind-stream ribbons trailing behind.
 */
export function drawRpgHeroAvatar3D(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  heroClass: RpgHeroClass = 'knight',
  time = 0,
  actionType: RpgHeroAction = 'idle',
  actionAge = 999
): void {
  if (
    !Number.isFinite(x) ||
    !Number.isFinite(y) ||
    !Number.isFinite(radius) ||
    radius <= 0.5
  ) {
    return;
  }

  const safeTime = Number.isFinite(time) ? time : 0;
  const safeAge = Number.isFinite(actionAge) ? Math.max(0, actionAge) : 999;
  const r = Math.min(radius, 180);

  const isCorrect = actionType === 'correct' && safeAge < 0.78;
  const isWrong = actionType === 'wrong' && safeAge < 0.72;
  const isVictory = actionType === 'victory';
  const isDefeat = actionType === 'defeat';

  // Normalized attack swing progress [0..1] during correct action
  const attackT = isCorrect ? Math.min(1, safeAge / 0.58) : 0;
  const swingEase = isCorrect ? Math.sin(attackT * Math.PI) : 0;
  const pulse = 0.5 + 0.5 * Math.sin(safeTime * 4.2);

  ctx.save();
  ctx.translate(x, y);
  if (isDefeat) {
    ctx.globalAlpha = 0.72;
    ctx.translate(0, r * 0.12);
  }

  // Class ambient aura backdrop
  const auraR = r * (isCorrect ? 2.15 : isVictory ? 2.25 : 1.75);
  const auraGrad = ctx.createRadialGradient(0, 0, r * 0.18, 0, 0, auraR);
  if (isWrong) {
    auraGrad.addColorStop(0, 'rgba(244, 63, 94, 0.55)');
    auraGrad.addColorStop(0.6, 'rgba(225, 29, 72, 0.18)');
    auraGrad.addColorStop(1, 'rgba(225, 29, 72, 0)');
  } else if (heroClass === 'knight') {
    auraGrad.addColorStop(0, isCorrect || isVictory ? 'rgba(253, 224, 71, 0.58)' : 'rgba(56, 189, 248, 0.45)');
    auraGrad.addColorStop(0.55, 'rgba(37, 99, 235, 0.22)');
    auraGrad.addColorStop(1, 'rgba(37, 99, 235, 0)');
  } else if (heroClass === 'mage') {
    auraGrad.addColorStop(0, isCorrect || isVictory ? 'rgba(232, 121, 249, 0.62)' : 'rgba(168, 85, 247, 0.48)');
    auraGrad.addColorStop(0.55, 'rgba(56, 189, 248, 0.2)');
    auraGrad.addColorStop(1, 'rgba(139, 92, 246, 0)');
  } else {
    auraGrad.addColorStop(0, isCorrect || isVictory ? 'rgba(163, 230, 53, 0.56)' : 'rgba(16, 185, 129, 0.45)');
    auraGrad.addColorStop(0.55, 'rgba(20, 184, 166, 0.2)');
    auraGrad.addColorStop(1, 'rgba(16, 185, 129, 0)');
  }
  ctx.fillStyle = auraGrad;
  ctx.beginPath();
  ctx.arc(0, 0, auraR, 0, Math.PI * 2);
  ctx.fill();

  if (heroClass === 'knight') {
    // --- KNIGHT: Cobalt-blue & gold 3D armored visor helmet, energy shield on left, golden energy sword on right ---

    // 1. Armored cobalt-blue pauldrons & torso base
    const bodyGrad = ctx.createLinearGradient(0, r * 0.05, 0, r * 0.95);
    bodyGrad.addColorStop(0, isWrong ? '#be123c' : '#2563eb');
    bodyGrad.addColorStop(0.55, isWrong ? '#881337' : '#1e3a8a');
    bodyGrad.addColorStop(1, '#0f172a');
    ctx.fillStyle = bodyGrad;
    ctx.beginPath();
    ctx.moveTo(-r * 0.78, r * 0.35);
    ctx.quadraticCurveTo(-r * 0.88, r * 0.06, -r * 0.42, r * 0.05);
    ctx.lineTo(r * 0.42, r * 0.05);
    ctx.quadraticCurveTo(r * 0.88, r * 0.06, r * 0.78, r * 0.35);
    ctx.lineTo(r * 0.56, r * 0.88);
    ctx.lineTo(-r * 0.56, r * 0.88);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = Math.max(1, r * 0.09);
    ctx.stroke();

    // Gold chest trim V
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = Math.max(1, r * 0.08);
    ctx.beginPath();
    ctx.moveTo(-r * 0.32, r * 0.28);
    ctx.lineTo(0, r * 0.56);
    ctx.lineTo(r * 0.32, r * 0.28);
    ctx.stroke();

    // 2. Golden Energy Sword raised on right (swings forward on `correct`)
    ctx.save();
    const swordPivotX = r * 0.74;
    const swordPivotY = r * 0.22;
    ctx.translate(swordPivotX, swordPivotY);
    const idleTilt = 0.26 + Math.sin(safeTime * 3.1) * 0.06;
    const swingAngle = isCorrect
      ? idleTilt - swingEase * 1.45
      : isVictory
        ? -0.15 + Math.sin(safeTime * 6) * 0.14
        : idleTilt;
    ctx.rotate(swingAngle);

    // Radiant slash arc trail while swinging on `correct`
    if (isCorrect && swingEase > 0.12) {
      ctx.save();
      ctx.strokeStyle = `rgba(253, 224, 71, ${(swingEase * 0.85).toFixed(3)})`;
      ctx.lineWidth = Math.max(2, r * 0.24);
      ctx.beginPath();
      ctx.arc(0, 0, r * 1.18, -Math.PI * 0.82, -Math.PI * 0.18);
      ctx.stroke();
      ctx.strokeStyle = `rgba(103, 232, 249, ${(swingEase * 0.9).toFixed(3)})`;
      ctx.lineWidth = Math.max(1.2, r * 0.1);
      ctx.beginPath();
      ctx.arc(0, 0, r * 1.24, -Math.PI * 0.78, -Math.PI * 0.22);
      ctx.stroke();
      ctx.restore();
    }

    // Sword blade glow
    const bladeLen = r * 1.38;
    const bladeGrad = ctx.createLinearGradient(0, 0, 0, -bladeLen);
    bladeGrad.addColorStop(0, '#f59e0b');
    bladeGrad.addColorStop(0.55, '#fde047');
    bladeGrad.addColorStop(1, '#ffffff');
    ctx.fillStyle = bladeGrad;
    ctx.beginPath();
    ctx.moveTo(-r * 0.11, -r * 0.14);
    ctx.lineTo(0, -bladeLen);
    ctx.lineTo(r * 0.11, -r * 0.14);
    ctx.closePath();
    ctx.fill();

    // Blade cyan energy edge highlight
    ctx.strokeStyle = isCorrect ? '#a5f3fc' : 'rgba(254, 249, 195, 0.9)';
    ctx.lineWidth = Math.max(0.9, r * 0.06);
    ctx.stroke();

    // Gold crossguard & hilt
    ctx.fillStyle = '#d97706';
    ctx.fillRect(-r * 0.24, -r * 0.18, r * 0.48, r * 0.12);
    ctx.fillStyle = '#1e3a8a';
    ctx.fillRect(-r * 0.07, -r * 0.06, r * 0.14, r * 0.28);
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.arc(0, r * 0.24, r * 0.09, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 3. Cobalt-blue & gold 3D armored visor helmet
    const helmY = -r * 0.28;
    const helmR = r * 0.64;

    // Golden helmet crest plume
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.moveTo(0, helmY - helmR * 1.38);
    ctx.quadraticCurveTo(helmR * 0.42, helmY - helmR * 1.05, helmR * 0.16, helmY - helmR * 0.72);
    ctx.lineTo(-helmR * 0.16, helmY - helmR * 0.72);
    ctx.quadraticCurveTo(-helmR * 0.42, helmY - helmR * 1.05, 0, helmY - helmR * 1.38);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#fef08a';
    ctx.lineWidth = Math.max(0.8, r * 0.05);
    ctx.stroke();

    // Helmet metallic dome
    const helmGrad = ctx.createRadialGradient(
      -helmR * 0.3,
      helmY - helmR * 0.35,
      helmR * 0.1,
      0,
      helmY,
      helmR * 1.05
    );
    helmGrad.addColorStop(0, '#93c5fd');
    helmGrad.addColorStop(0.45, '#2563eb');
    helmGrad.addColorStop(1, '#1e1b4b');
    ctx.fillStyle = helmGrad;
    ctx.beginPath();
    ctx.arc(0, helmY, helmR, 0, Math.PI * 2);
    ctx.fill();

    // Gold helmet rim & central ridge
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = Math.max(1.1, r * 0.085);
    ctx.stroke();

    // Dark recessed T-visor faceplate
    ctx.fillStyle = '#090d1f';
    ctx.beginPath();
    ctx.moveTo(-helmR * 0.68, helmY - helmR * 0.12);
    ctx.lineTo(helmR * 0.68, helmY - helmR * 0.12);
    ctx.lineTo(helmR * 0.54, helmY + helmR * 0.34);
    ctx.lineTo(0, helmY + helmR * 0.52);
    ctx.lineTo(-helmR * 0.54, helmY + helmR * 0.34);
    ctx.closePath();
    ctx.fill();

    // Glowing cyan/gold visor eyes slit
    const visorColor = isWrong ? '#fb7185' : isCorrect || isVictory ? '#fde047' : '#38bdf8';
    ctx.fillStyle = visorColor;
    ctx.beginPath();
    ctx.moveTo(-helmR * 0.5, helmY + helmR * 0.02);
    ctx.lineTo(-helmR * 0.1, helmY + helmR * 0.1);
    ctx.lineTo(-helmR * 0.16, helmY + helmR * 0.24);
    ctx.lineTo(-helmR * 0.44, helmY + helmR * 0.16);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(helmR * 0.5, helmY + helmR * 0.02);
    ctx.lineTo(helmR * 0.1, helmY + helmR * 0.1);
    ctx.lineTo(helmR * 0.16, helmY + helmR * 0.24);
    ctx.lineTo(helmR * 0.44, helmY + helmR * 0.16);
    ctx.closePath();
    ctx.fill();

    // 4. Glowing Energy Shield on left
    ctx.save();
    const shieldX = -r * 0.82;
    const shieldY = r * 0.16 + Math.sin(safeTime * 3.4) * r * 0.05;
    ctx.translate(shieldX, shieldY);
    const shW = r * 0.46;
    const shH = r * 0.62;

    const shGrad = ctx.createLinearGradient(-shW, -shH, shW, shH);
    shGrad.addColorStop(0, `rgba(165, 243, 252, ${(0.78 + pulse * 0.16).toFixed(3)})`);
    shGrad.addColorStop(0.5, 'rgba(34, 211, 238, 0.52)');
    shGrad.addColorStop(1, 'rgba(29, 78, 216, 0.72)');
    ctx.fillStyle = shGrad;
    ctx.beginPath();
    ctx.moveTo(0, -shH);
    ctx.lineTo(shW, -shH * 0.52);
    ctx.lineTo(shW * 0.84, shH * 0.34);
    ctx.lineTo(0, shH);
    ctx.lineTo(-shW * 0.84, shH * 0.34);
    ctx.lineTo(-shW, -shH * 0.52);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = isWrong ? '#fda4af' : '#fde047';
    ctx.lineWidth = Math.max(1.2, r * 0.09);
    ctx.stroke();

    // Shield inner star emblem
    ctx.fillStyle = '#fef9c3';
    ctx.beginPath();
    ctx.moveTo(0, -shH * 0.42);
    ctx.lineTo(shW * 0.28, 0);
    ctx.lineTo(0, shH * 0.42);
    ctx.lineTo(-shW * 0.28, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  } else if (heroClass === 'mage') {
    // --- MAGE: Royal-violet pointed wizard hat with gold band, floating crystal staff with glowing orb on right, orbiting arcane runes ---

    // 1. Back half of orbiting arcane rune ring
    ctx.save();
    ctx.rotate(-0.22);
    ctx.strokeStyle = `rgba(192, 132, 252, ${(0.55 + pulse * 0.25).toFixed(3)})`;
    ctx.lineWidth = Math.max(1, r * 0.075);
    ctx.setLineDash([r * 0.26, r * 0.18]);
    ctx.lineDashOffset = -safeTime * r * 1.4;
    ctx.beginPath();
    ctx.ellipse(0, r * 0.14, r * 1.24, r * 0.38, 0, Math.PI, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    // 2. Royal-violet 3D mystic robe torso
    const robeGrad = ctx.createLinearGradient(0, -r * 0.05, 0, r * 0.95);
    robeGrad.addColorStop(0, isWrong ? '#9f1239' : '#7c3aed');
    robeGrad.addColorStop(0.55, isWrong ? '#4c0519' : '#4c1d95');
    robeGrad.addColorStop(1, '#1e1b4b');
    ctx.fillStyle = robeGrad;
    ctx.beginPath();
    ctx.moveTo(-r * 0.46, r * 0.06);
    ctx.lineTo(r * 0.46, r * 0.06);
    ctx.lineTo(r * 0.72, r * 0.9);
    ctx.lineTo(0, r * 0.76);
    ctx.lineTo(-r * 0.72, r * 0.9);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = Math.max(1, r * 0.075);
    ctx.stroke();

    // Mystical shadowed face under hat brim + glowing arcane eyes
    const headY = -r * 0.18;
    const headR = r * 0.5;
    ctx.fillStyle = '#140b29';
    ctx.beginPath();
    ctx.arc(0, headY, headR, 0, Math.PI * 2);
    ctx.fill();

    const eyeColor = isWrong ? '#fb7185' : isCorrect || isVictory ? '#fde047' : '#67e8f9';
    ctx.fillStyle = eyeColor;
    for (const dir of [-1, 1]) {
      ctx.beginPath();
      ctx.ellipse(dir * headR * 0.36, headY + headR * 0.08, headR * 0.16, headR * 0.12, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // 3. Royal-violet pointed wizard hat with gold band
    const brimY = headY - headR * 0.35;
    // Wide tilted brim
    const brimGrad = ctx.createLinearGradient(-r * 0.95, brimY, r * 0.95, brimY);
    brimGrad.addColorStop(0, '#4c1d95');
    brimGrad.addColorStop(0.5, '#8b5cf6');
    brimGrad.addColorStop(1, '#3b0764');
    ctx.fillStyle = brimGrad;
    ctx.beginPath();
    ctx.ellipse(0, brimY, r * 0.92, r * 0.25, -0.05, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#c4b5fd';
    ctx.lineWidth = Math.max(0.9, r * 0.06);
    ctx.stroke();

    // Tall curved pointed crown
    const hatGrad = ctx.createLinearGradient(-r * 0.4, brimY - r * 1.15, r * 0.4, brimY);
    hatGrad.addColorStop(0, '#a855f7');
    hatGrad.addColorStop(0.55, '#6d28d9');
    hatGrad.addColorStop(1, '#2e1065');
    ctx.fillStyle = hatGrad;
    ctx.beginPath();
    ctx.moveTo(-r * 0.52, brimY - r * 0.02);
    ctx.quadraticCurveTo(-r * 0.28, brimY - r * 0.72, r * 0.18, brimY - r * 1.16);
    ctx.quadraticCurveTo(r * 0.16, brimY - r * 0.56, r * 0.52, brimY - r * 0.02);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(216, 180, 254, 0.75)';
    ctx.lineWidth = Math.max(0.9, r * 0.055);
    ctx.stroke();

    // Gold hat band & central buckle star
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.moveTo(-r * 0.49, brimY - r * 0.02);
    ctx.lineTo(r * 0.49, brimY - r * 0.02);
    ctx.lineTo(r * 0.43, brimY - r * 0.2);
    ctx.lineTo(-r * 0.43, brimY - r * 0.2);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#fef9c3';
    ctx.beginPath();
    ctx.arc(0, brimY - r * 0.11, r * 0.11, 0, Math.PI * 2);
    ctx.fill();

    // 4. Floating Crystal Staff with Glowing Orb on right
    ctx.save();
    const staffBob = Math.sin(safeTime * 3.8) * r * 0.08 - swingEase * r * 0.34;
    const staffX = r * 0.86;
    const staffY = r * 0.05 + staffBob;
    ctx.translate(staffX, staffY);
    ctx.rotate(isCorrect ? -0.22 * swingEase : 0.1);

    // Ornate staff shaft
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = Math.max(1.6, r * 0.12);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, r * 0.82);
    ctx.lineTo(0, -r * 0.52);
    ctx.stroke();

    // Staff golden prongs cradling orb
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = Math.max(1.1, r * 0.08);
    ctx.beginPath();
    ctx.arc(0, -r * 0.68, r * 0.24, Math.PI * 0.15, Math.PI * 0.85);
    ctx.stroke();

    // Glowing crystal orb
    const orbR = r * (0.27 + (isCorrect ? 0.12 * swingEase : pulse * 0.04));
    const orbGlow = ctx.createRadialGradient(0, -r * 0.72, orbR * 0.15, 0, -r * 0.72, orbR * 2.2);
    orbGlow.addColorStop(0, 'rgba(255, 255, 255, 0.96)');
    orbGlow.addColorStop(0.4, 'rgba(103, 232, 249, 0.82)');
    orbGlow.addColorStop(0.75, 'rgba(192, 132, 252, 0.35)');
    orbGlow.addColorStop(1, 'rgba(168, 85, 247, 0)');
    ctx.fillStyle = orbGlow;
    ctx.beginPath();
    ctx.arc(0, -r * 0.72, orbR * 2.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#e0f2fe';
    ctx.beginPath();
    ctx.arc(0, -r * 0.72, orbR, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 5. Front half of orbiting arcane rune ring + 3 glowing orbiting rune diamonds
    ctx.save();
    ctx.rotate(-0.22);
    ctx.strokeStyle = `rgba(103, 232, 249, ${(0.62 + pulse * 0.25).toFixed(3)})`;
    ctx.lineWidth = Math.max(1.1, r * 0.08);
    ctx.beginPath();
    ctx.ellipse(0, r * 0.14, r * 1.24, r * 0.38, 0, 0, Math.PI);
    ctx.stroke();

    for (let i = 0; i < 3; i++) {
      const a = safeTime * 2.4 + (i * Math.PI * 2) / 3;
      const rx = Math.cos(a) * r * 1.24;
      const ry = r * 0.14 + Math.sin(a) * r * 0.38;
      const rs = r * (0.14 + 0.05 * ((Math.sin(a) + 1) * 0.5));
      ctx.fillStyle = i % 2 === 0 ? '#fde047' : '#67e8f9';
      ctx.beginPath();
      ctx.moveTo(rx, ry - rs);
      ctx.lineTo(rx + rs * 0.72, ry);
      ctx.lineTo(rx, ry + rs);
      ctx.lineTo(rx - rs * 0.72, ry);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  } else {
    // --- RANGER: Emerald-teal hooded cloak with glowing visor, neon energy bow drawn on right, wind-stream ribbons trailing behind ---

    // 1. Animated wind-stream ribbons trailing behind left side
    ctx.save();
    ctx.lineCap = 'round';
    for (let i = 0; i < 3; i++) {
      const yOff = -r * 0.22 + i * r * 0.32;
      const wave = Math.sin(safeTime * 6.2 + i * 1.7) * r * 0.18;
      const len = r * (1.28 + (i % 2) * 0.34);
      const ribGrad = ctx.createLinearGradient(-r * 0.35, yOff, -r * 0.35 - len, yOff + wave);
      ribGrad.addColorStop(0, i === 1 ? 'rgba(163, 230, 53, 0.78)' : 'rgba(52, 211, 153, 0.72)');
      ribGrad.addColorStop(1, 'rgba(16, 185, 129, 0)');
      ctx.strokeStyle = ribGrad;
      ctx.lineWidth = Math.max(1.2, r * (0.11 - i * 0.02));
      ctx.beginPath();
      ctx.moveTo(-r * 0.36, yOff);
      ctx.quadraticCurveTo(-r * 0.36 - len * 0.5, yOff - wave, -r * 0.36 - len, yOff + wave * 0.7);
      ctx.stroke();
    }
    ctx.restore();

    // 2. Emerald-teal ranger cloak & agile mantle
    const cloakGrad = ctx.createLinearGradient(0, -r * 0.1, 0, r * 0.92);
    cloakGrad.addColorStop(0, isWrong ? '#be123c' : '#10b981');
    cloakGrad.addColorStop(0.55, isWrong ? '#881337' : '#0f766e');
    cloakGrad.addColorStop(1, '#042f2e');
    ctx.fillStyle = cloakGrad;
    ctx.beginPath();
    ctx.moveTo(-r * 0.56, r * 0.04);
    ctx.lineTo(r * 0.52, r * 0.04);
    ctx.lineTo(r * 0.64, r * 0.86);
    ctx.lineTo(r * 0.14, r * 0.72);
    ctx.lineTo(-r * 0.22, r * 0.9);
    ctx.lineTo(-r * 0.76, r * 0.74);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#6ee7b7';
    ctx.lineWidth = Math.max(1, r * 0.075);
    ctx.stroke();

    // Scarf / collar accent
    ctx.fillStyle = '#a3e635';
    ctx.beginPath();
    ctx.moveTo(-r * 0.44, r * 0.12);
    ctx.quadraticCurveTo(0, r * 0.32, r * 0.44, r * 0.12);
    ctx.lineTo(r * 0.36, r * 0.28);
    ctx.quadraticCurveTo(0, r * 0.45, -r * 0.36, r * 0.28);
    ctx.closePath();
    ctx.fill();

    // 3. Pointed Emerald-Teal Hood & Glowing Visor
    const hoodY = -r * 0.28;
    const hoodR = r * 0.64;
    const hoodGrad = ctx.createRadialGradient(-hoodR * 0.25, hoodY - hoodR * 0.35, hoodR * 0.1, 0, hoodY, hoodR * 1.15);
    hoodGrad.addColorStop(0, '#34d399');
    hoodGrad.addColorStop(0.55, '#0d9488');
    hoodGrad.addColorStop(1, '#064e3b');
    ctx.fillStyle = hoodGrad;
    ctx.beginPath();
    ctx.moveTo(0, hoodY - hoodR * 1.24);
    ctx.quadraticCurveTo(hoodR * 0.98, hoodY - hoodR * 0.65, hoodR * 0.88, hoodY + hoodR * 0.55);
    ctx.quadraticCurveTo(0, hoodY + hoodR * 0.86, -hoodR * 0.88, hoodY + hoodR * 0.55);
    ctx.quadraticCurveTo(-hoodR * 0.98, hoodY - hoodR * 0.65, 0, hoodY - hoodR * 1.24);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#a7f3d0';
    ctx.lineWidth = Math.max(1, r * 0.075);
    ctx.stroke();

    // Dark recessed hood face shadow
    ctx.fillStyle = '#041c1a';
    ctx.beginPath();
    ctx.ellipse(0, hoodY + hoodR * 0.14, hoodR * 0.56, hoodR * 0.44, 0, 0, Math.PI * 2);
    ctx.fill();

    // Sharp glowing neon-lime / emerald visor eyes
    const visorFill = isWrong ? '#fb7185' : isCorrect || isVictory ? '#fef08a' : '#a3e635';
    ctx.fillStyle = visorFill;
    ctx.beginPath();
    ctx.moveTo(-hoodR * 0.42, hoodY + hoodR * 0.06);
    ctx.lineTo(-hoodR * 0.08, hoodY + hoodR * 0.16);
    ctx.lineTo(-hoodR * 0.36, hoodY + hoodR * 0.24);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(hoodR * 0.42, hoodY + hoodR * 0.06);
    ctx.lineTo(hoodR * 0.08, hoodY + hoodR * 0.16);
    ctx.lineTo(hoodR * 0.36, hoodY + hoodR * 0.24);
    ctx.closePath();
    ctx.fill();

    // 4. Neon Energy Bow Drawn on Right
    ctx.save();
    const bowX = r * 0.76;
    const bowY = r * 0.04;
    ctx.translate(bowX, bowY);
    const drawPull = isCorrect ? 0.28 + swingEase * 0.42 : 0.2 + pulse * 0.06;

    // Glowing recurve bow limbs
    const bowH = r * 0.84;
    ctx.strokeStyle = '#34d399';
    ctx.lineWidth = Math.max(1.8, r * 0.13);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-r * 0.06, -bowH);
    ctx.quadraticCurveTo(r * 0.48, -bowH * 0.45, r * 0.34, 0);
    ctx.quadraticCurveTo(r * 0.48, bowH * 0.45, -r * 0.06, bowH);
    ctx.stroke();

    // Bright inner neon edge on bow
    ctx.strokeStyle = '#d9f99d';
    ctx.lineWidth = Math.max(0.9, r * 0.055);
    ctx.stroke();

    // Drawn energy bowstring
    const pullX = -r * 0.06 - r * drawPull;
    ctx.strokeStyle = 'rgba(254, 240, 138, 0.9)';
    ctx.lineWidth = Math.max(0.9, r * 0.055);
    ctx.beginPath();
    ctx.moveTo(-r * 0.06, -bowH);
    ctx.lineTo(pullX, 0);
    ctx.lineTo(-r * 0.06, bowH);
    ctx.stroke();

    // Nocked glowing emerald-gold energy arrow
    const arrowTipX = r * (0.68 + (isCorrect ? swingEase * 0.36 : 0));
    ctx.strokeStyle = '#fef08a';
    ctx.lineWidth = Math.max(1.3, r * 0.085);
    ctx.beginPath();
    ctx.moveTo(pullX, 0);
    ctx.lineTo(arrowTipX, 0);
    ctx.stroke();

    ctx.fillStyle = '#a3e635';
    ctx.beginPath();
    ctx.moveTo(arrowTipX + r * 0.22, 0);
    ctx.lineTo(arrowTipX - r * 0.06, -r * 0.13);
    ctx.lineTo(arrowTipX - r * 0.06, r * 0.13);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  ctx.restore();
}

/**
 * Renders a class-specific 3D Boss attack projectile/beam from hero to boss:
 * - knight: radiant golden-cyan crescent sword-slash wave flying toward Boss.
 * - mage:   spiraling violet-cyan arcane lightning beam + glowing magic circle at impact.
 * - ranger: triple high-speed emerald-gold energy arrows with sleek wind trails.
 */
export function drawRpgAttackBeam3D(
  ctx: CanvasRenderingContext2D,
  fromX: number,
  fromY: number,
  toX: number,
  toY: number,
  heroClass: RpgHeroClass = 'knight',
  progress = 0.5,
  time = 0
): void {
  if (
    !Number.isFinite(fromX) ||
    !Number.isFinite(fromY) ||
    !Number.isFinite(toX) ||
    !Number.isFinite(toY)
  ) {
    return;
  }

  const p = Math.max(0, Math.min(1, Number.isFinite(progress) ? progress : 0.5));
  const safeTime = Number.isFinite(time) ? time : 0;
  const dx = toX - fromX;
  const dy = toY - fromY;
  const dist = Math.hypot(dx, dy);
  if (dist < 1) return;

  const angle = Math.atan2(dy, dx);
  const envelope = Math.sin(p * Math.PI); // smooth fade in & out

  ctx.save();

  if (heroClass === 'knight') {
    // --- KNIGHT: Radiant golden-cyan crescent sword-slash wave flying toward Boss ---
    const travel = Math.min(1, p * 1.18);
    const waveX = fromX + dx * travel;
    const waveY = fromY + dy * travel;
    const waveRadius = Math.max(18, Math.min(46, dist * 0.24)) * (0.75 + 0.4 * travel);

    // Energized golden-cyan wake beam behind the crescent
    ctx.save();
    ctx.globalAlpha = Math.min(1, envelope * 0.9);
    const wakeGrad = ctx.createLinearGradient(fromX, fromY, waveX, waveY);
    wakeGrad.addColorStop(0, 'rgba(34, 211, 238, 0)');
    wakeGrad.addColorStop(0.55, 'rgba(56, 189, 248, 0.35)');
    wakeGrad.addColorStop(1, 'rgba(253, 224, 71, 0.72)');
    ctx.strokeStyle = wakeGrad;
    ctx.lineWidth = waveRadius * 0.65;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(fromX, fromY);
    ctx.lineTo(waveX, waveY);
    ctx.stroke();
    ctx.restore();

    // Crescent slash wave aligned with flight direction
    ctx.save();
    ctx.translate(waveX, waveY);
    ctx.rotate(angle);
    ctx.globalAlpha = Math.min(1, envelope * 1.15);

    // Outer cyan aura crescent
    ctx.strokeStyle = 'rgba(34, 211, 238, 0.82)';
    ctx.lineWidth = Math.max(6, waveRadius * 0.36);
    ctx.lineCap = 'round';
    ctx.shadowColor = '#22d3ee';
    ctx.shadowBlur = 18;
    ctx.beginPath();
    ctx.arc(-waveRadius * 0.35, 0, waveRadius, -Math.PI * 0.42, Math.PI * 0.42);
    ctx.stroke();

    // Mid radiant golden blade wave
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = Math.max(3.5, waveRadius * 0.2);
    ctx.shadowColor = '#f59e0b';
    ctx.shadowBlur = 12;
    ctx.beginPath();
    ctx.arc(-waveRadius * 0.28, 0, waveRadius * 0.96, -Math.PI * 0.44, Math.PI * 0.44);
    ctx.stroke();

    // Razor-white leading edge
    ctx.shadowBlur = 0;
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = Math.max(1.8, waveRadius * 0.08);
    ctx.beginPath();
    ctx.arc(-waveRadius * 0.22, 0, waveRadius * 0.92, -Math.PI * 0.36, Math.PI * 0.36);
    ctx.stroke();
    ctx.restore();

    // Impact golden cross-flare near Boss
    if (travel > 0.65) {
      const impT = (travel - 0.65) / 0.35;
      const impR = waveRadius * (0.6 + impT * 0.9);
      const impG = ctx.createRadialGradient(toX, toY, 2, toX, toY, impR);
      impG.addColorStop(0, `rgba(255, 255, 255, ${(envelope * 0.95).toFixed(3)})`);
      impG.addColorStop(0.45, `rgba(253, 224, 71, ${(envelope * 0.65).toFixed(3)})`);
      impG.addColorStop(1, 'rgba(34, 211, 238, 0)');
      ctx.fillStyle = impG;
      ctx.beginPath();
      ctx.arc(toX, toY, impR, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (heroClass === 'mage') {
    // --- MAGE: Spiraling violet-cyan arcane lightning beam + glowing magic circle at impact ---
    const reach = Math.min(1, p * 1.45);
    const curX = fromX + dx * reach;
    const curY = fromY + dy * reach;
    const nx = -dy / dist;
    const ny = dx / dist;

    ctx.globalAlpha = Math.min(1, envelope * 1.15);

    // 1. Glowing 3D magic circle at impact point (toX, toY)
    if (p > 0.12) {
      const circleR = Math.max(18, Math.min(44, dist * 0.23)) * (0.55 + 0.55 * Math.min(1, p * 1.6));
      ctx.save();
      ctx.translate(toX, toY);

      const mGlow = ctx.createRadialGradient(0, 0, 2, 0, 0, circleR * 1.35);
      mGlow.addColorStop(0, 'rgba(232, 121, 249, 0.58)');
      mGlow.addColorStop(0.55, 'rgba(56, 189, 248, 0.32)');
      mGlow.addColorStop(1, 'rgba(139, 92, 246, 0)');
      ctx.fillStyle = mGlow;
      ctx.beginPath();
      ctx.arc(0, 0, circleR * 1.35, 0, Math.PI * 2);
      ctx.fill();

      // Rotating outer & inner arcane rings
      ctx.rotate(safeTime * 3.2);
      ctx.strokeStyle = '#c084fc';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(0, 0, circleR, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = '#67e8f9';
      ctx.lineWidth = 1.4;
      ctx.setLineDash([circleR * 0.35, circleR * 0.2]);
      ctx.beginPath();
      ctx.arc(0, 0, circleR * 0.72, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Inscribed arcane hexagram (two overlaid triangles)
      ctx.strokeStyle = 'rgba(254, 240, 138, 0.85)';
      ctx.lineWidth = 1.3;
      for (const offset of [0, Math.PI / 3]) {
        ctx.beginPath();
        for (let k = 0; k < 3; k++) {
          const a = offset + (k * Math.PI * 2) / 3;
          const vx = Math.cos(a) * circleR * 0.86;
          const vy = Math.sin(a) * circleR * 0.86;
          if (k === 0) ctx.moveTo(vx, vy);
          else ctx.lineTo(vx, vy);
        }
        ctx.closePath();
        ctx.stroke();
      }
      ctx.restore();
    }

    // 2. Jagged violet-cyan arcane lightning core
    const segs = 12;
    const pts: Array<{ x: number; y: number }> = [{ x: fromX, y: fromY }];
    const seed = Math.floor(safeTime * 28);
    for (let i = 1; i < segs; i++) {
      const t = i / segs;
      const jitter = Math.sin(seed * 13.7 + i * 7.9) * (1 - Math.abs(t - 0.5) * 1.4) * 14 * envelope;
      pts.push({
        x: fromX + (curX - fromX) * t + nx * jitter,
        y: fromY + (curY - fromY) * t + ny * jitter,
      });
    }
    pts.push({ x: curX, y: curY });

    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    const traceBolt = () => {
      ctx.beginPath();
      for (let i = 0; i < pts.length; i++) {
        if (i === 0) ctx.moveTo(pts[i].x, pts[i].y);
        else ctx.lineTo(pts[i].x, pts[i].y);
      }
    };

    ctx.strokeStyle = 'rgba(168, 85, 247, 0.7)';
    ctx.lineWidth = 11 * envelope + 2;
    ctx.shadowColor = '#a855f7';
    ctx.shadowBlur = 20;
    traceBolt();
    ctx.stroke();

    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 4.5 * envelope + 1;
    ctx.shadowColor = '#38bdf8';
    ctx.shadowBlur = 10;
    traceBolt();
    ctx.stroke();

    ctx.shadowBlur = 0;
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.8;
    traceBolt();
    ctx.stroke();

    // 3. Twin counter-spiraling violet & cyan arcane helix ribbons
    const steps = 20;
    for (const dir of [-1, 1]) {
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const amp = Math.sin(t * Math.PI) * 11 * envelope;
        const offset = Math.sin(t * 15 - safeTime * 28) * amp * dir;
        const bx = fromX + (curX - fromX) * t + nx * offset;
        const by = fromY + (curY - fromY) * t + ny * offset;
        if (i === 0) ctx.moveTo(bx, by);
        else ctx.lineTo(bx, by);
      }
      ctx.strokeStyle = dir === 1 ? 'rgba(232, 121, 249, 0.9)' : 'rgba(103, 232, 249, 0.9)';
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  } else {
    // --- RANGER: Triple high-speed emerald-gold energy arrows with sleek wind trails ---
    const nx = -dy / dist;
    const ny = dx / dist;
    const arrows = [
      { lateral: 0, lag: 0, scale: 1.08 },
      { lateral: -13, lag: 0.11, scale: 0.92 },
      { lateral: 13, lag: 0.11, scale: 0.92 },
    ];

    for (let i = 0; i < arrows.length; i++) {
      const ar = arrows[i];
      const ap = Math.max(0, Math.min(1, (p - ar.lag) / (1 - ar.lag)));
      if (ap <= 0.01) continue;

      // Converge slightly toward the target center as arrows fly
      const lat = ar.lateral * (1 - ap * 0.72);
      const headDist = dist * Math.min(1, ap * 1.12);
      const tailDist = Math.max(0, headDist - Math.min(dist * 0.45, 76 * ar.scale));

      const hx = fromX + (dx / dist) * headDist + nx * lat;
      const hy = fromY + (dy / dist) * headDist + ny * lat;
      const tx = fromX + (dx / dist) * tailDist + nx * (lat * 1.15);
      const ty = fromY + (dy / dist) * tailDist + ny * (lat * 1.15);

      ctx.save();
      ctx.globalAlpha = Math.min(1, Math.sin(ap * Math.PI) * 1.25);

      // Sleek translucent emerald wind-stream slipstream trail
      const trailGrad = ctx.createLinearGradient(tx, ty, hx, hy);
      trailGrad.addColorStop(0, 'rgba(16, 185, 129, 0)');
      trailGrad.addColorStop(0.55, 'rgba(52, 211, 153, 0.55)');
      trailGrad.addColorStop(1, 'rgba(253, 224, 71, 0.95)');

      ctx.strokeStyle = trailGrad;
      ctx.lineWidth = 6.5 * ar.scale;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(tx, ty);
      ctx.lineTo(hx, hy);
      ctx.stroke();

      // Subtle sinusoidal wind ribbon coiling around arrow shaft
      ctx.beginPath();
      const wSteps = 10;
      for (let s = 0; s <= wSteps; s++) {
        const st = s / wSteps;
        const wx = tx + (hx - tx) * st + nx * Math.sin(st * 9 - safeTime * 30 + i * 2) * 3.8 * st;
        const wy = ty + (hy - ty) * st + ny * Math.sin(st * 9 - safeTime * 30 + i * 2) * 3.8 * st;
        if (s === 0) ctx.moveTo(wx, wy);
        else ctx.lineTo(wx, wy);
      }
      ctx.strokeStyle = 'rgba(167, 243, 208, 0.65)';
      ctx.lineWidth = 1.4;
      ctx.stroke();

      // Crisp golden-white arrow shaft core
      ctx.strokeStyle = '#fef9c3';
      ctx.lineWidth = 2.2 * ar.scale;
      ctx.beginPath();
      ctx.moveTo(tx + (hx - tx) * 0.35, ty + (hy - ty) * 0.35);
      ctx.lineTo(hx, hy);
      ctx.stroke();

      // Razor emerald-gold energy arrowhead
      ctx.translate(hx, hy);
      ctx.rotate(angle);
      const ah = 9 * ar.scale;
      ctx.fillStyle = '#fde047';
      ctx.shadowColor = '#34d399';
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.moveTo(ah * 1.1, 0);
      ctx.lineTo(-ah * 0.7, -ah * 0.52);
      ctx.lineTo(-ah * 0.3, 0);
      ctx.lineTo(-ah * 0.7, ah * 0.52);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // Emerald-gold impact bloom when arrows hit Boss
    if (p > 0.65) {
      const impR = Math.max(16, Math.min(38, dist * 0.2)) * (0.6 + ((p - 0.65) / 0.35) * 0.8);
      const impGrad = ctx.createRadialGradient(toX, toY, 2, toX, toY, impR);
      impGrad.addColorStop(0, `rgba(254, 249, 195, ${(envelope * 0.95).toFixed(3)})`);
      impGrad.addColorStop(0.5, `rgba(52, 211, 153, ${(envelope * 0.65).toFixed(3)})`);
      impGrad.addColorStop(1, 'rgba(16, 185, 129, 0)');
      ctx.fillStyle = impGrad;
      ctx.beginPath();
      ctx.arc(toX, toY, impR, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.restore();
}
