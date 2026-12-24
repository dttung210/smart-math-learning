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
