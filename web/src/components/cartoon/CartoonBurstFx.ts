export type BurstVariant = 'gold' | 'candy' | 'victory';

const PALETTES: Record<BurstVariant, string[]> = {
  gold: ['#FBBF24', '#F59E0B', '#FEF08A', '#38BDF8', '#FFFFFF'],
  candy: ['#F472B6', '#38BDF8', '#A855F7', '#34D399', '#FBBF24'],
  victory: ['#FBBF24', '#34D399', '#38BDF8', '#F43F5E', '#E879F9'],
};

function drawStar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  rot: number,
  color: string
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    ctx.lineTo(Math.cos(a + Math.PI / 4) * (r * 0.38), Math.sin(a + Math.PI / 4) * (r * 0.38));
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function triggerCartoonBurst(
  target?: HTMLElement | { x: number; y: number } | null,
  variant: BurstVariant = 'gold'
): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

  let cx = window.innerWidth / 2;
  let cy = window.innerHeight / 2;
  if (target) {
    if ('getBoundingClientRect' in target && typeof target.getBoundingClientRect === 'function') {
      const rect = target.getBoundingClientRect();
      cx = rect.left + rect.width / 2;
      cy = rect.top + rect.height / 2;
    } else if ('x' in target && 'y' in target) {
      cx = target.x;
      cy = target.y;
    }
  }

  const canvas = document.createElement('canvas');
  canvas.style.position = 'fixed';
  canvas.style.inset = '0';
  canvas.style.width = '100vw';
  canvas.style.height = '100vh';
  canvas.style.pointerEvents = 'none';
  canvas.style.zIndex = '9999';

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(window.innerWidth * dpr);
  canvas.height = Math.floor(window.innerHeight * dpr);
  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    canvas.remove();
    return;
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const colors = PALETTES[variant] || PALETTES.gold;
  const particles = Array.from({ length: 14 }, (_, i) => {
    const angle = (Math.PI * 2 * i) / 14 + (Math.random() - 0.5) * 0.25;
    const dist = 56 + Math.random() * 54;
    return {
      angle,
      dist,
      r: 5 + Math.random() * 4.5,
      rot: Math.random() * Math.PI,
      spin: (Math.random() - 0.5) * 7,
      color: colors[i % colors.length],
    };
  });

  const durationMs = 650;
  const startTs = performance.now();
  let rafId = 0;

  const cleanup = () => {
    cancelAnimationFrame(rafId);
    if (canvas.parentNode) canvas.remove();
  };

  const tick = (now: number) => {
    const elapsed = now - startTs;
    const t = Math.min(1, elapsed / durationMs);
    const easeOut = 1 - Math.pow(1 - t, 3);

    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    // Expanding shockwave ring (mo.js style)
    ctx.save();
    ctx.globalAlpha = Math.max(0, 1 - t);
    ctx.strokeStyle = colors[0];
    ctx.lineWidth = Math.max(1, 5 * (1 - t));
    ctx.beginPath();
    ctx.arc(cx, cy, 10 + easeOut * 64, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // 14 Star/Diamond particles
    for (const p of particles) {
      const px = cx + Math.cos(p.angle) * p.dist * easeOut;
      const py = cy + Math.sin(p.angle) * p.dist * easeOut + t * t * 14;
      const alpha = Math.max(0, 1 - Math.pow(t, 1.5));
      ctx.save();
      ctx.globalAlpha = alpha;
      drawStar(ctx, px, py, p.r * (1 - t * 0.35), p.rot + p.spin * t, p.color);
      ctx.restore();
    }

    if (t < 1) {
      rafId = requestAnimationFrame(tick);
    } else {
      cleanup();
    }
  };

  rafId = requestAnimationFrame(tick);
}
