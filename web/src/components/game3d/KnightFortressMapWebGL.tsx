import { useEffect, useRef, useState } from 'react';

export interface KnightFortressStageNode {
  stageNum: number;
  title: string;
  subtitle?: string;
  unlocked: boolean;
  completed: boolean;
  stars?: number;
}

export interface KnightFortressMapWebGLProps {
  stages: KnightFortressStageNode[];
  activeStageNum: number;
  bossName: string;
  chapterTitle: string;
  onSelectStage: (stageNum: number) => void;
  className?: string;
}

const HOTSPOT_COORDS: Record<number, { left: string; top: string }> = {
  1: { left: '16%', top: '64%' },
  2: { left: '34%', top: '46%' },
  3: { left: '55%', top: '36%' },
  4: { left: '81%', top: '48%' },
};

export default function KnightFortressMapWebGL({
  stages,
  activeStageNum,
  bossName,
  chapterTitle,
  onSelectStage,
  className = '',
}: KnightFortressMapWebGLProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const bgLayerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [hoveredStage, setHoveredStage] = useState<number | null>(null);

  const targetParallax = useRef({ x: 0, y: 0 });
  const currentParallax = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const syncSize = () => {
      const w = Math.max(container.clientWidth || 640, 280);
      const h = Math.max(container.clientHeight || 260, 200);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    syncSize();

    const ro = new ResizeObserver(() => syncSize());
    ro.observe(container);

    const motes = Array.from({ length: 28 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      r: 1.2 + (i % 3) * 0.9,
      vy: 0.018 + (i % 4) * 0.008,
      vx: (Math.random() - 0.5) * 0.01,
      gold: i % 3 === 0,
      phase: Math.random() * Math.PI * 2,
    }));

    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      const dt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;
      const t = now / 1000;

      // Smooth 60fps 3D parallax lerp
      currentParallax.current.x += (targetParallax.current.x - currentParallax.current.x) * 0.09;
      currentParallax.current.y += (targetParallax.current.y - currentParallax.current.y) * 0.09;

      if (bgLayerRef.current) {
        const px = currentParallax.current.x;
        const py = currentParallax.current.y;
        bgLayerRef.current.style.transform = `perspective(960px) scale(1.06) translate3d(${(-px * 12).toFixed(2)}px, ${(-py * 8).toFixed(2)}px, 0) rotateY(${(px * 2.2).toFixed(2)}deg) rotateX(${(-py * 1.8).toFixed(2)}deg)`;
      }

      const w = container.clientWidth || 640;
      const h = container.clientHeight || 260;
      ctx.clearRect(0, 0, w, h);

      for (const m of motes) {
        m.y -= m.vy * dt;
        m.x += m.vx * dt;
        if (m.y < -0.05) m.y = 1.05;
        if (m.x < -0.05) m.x = 1.05;
        if (m.x > 1.05) m.x = -0.05;

        const alpha = 0.32 + 0.35 * Math.sin(t * 2.2 + m.phase);
        ctx.beginPath();
        ctx.arc(m.x * w, m.y * h, m.r, 0, Math.PI * 2);
        ctx.fillStyle = m.gold
          ? `rgba(251, 191, 36, ${alpha.toFixed(2)})`
          : `rgba(45, 212, 191, ${alpha.toFixed(2)})`;
        ctx.fill();
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    targetParallax.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    targetParallax.current.y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
  };

  const handlePointerLeave = () => {
    targetParallax.current.x = 0;
    targetParallax.current.y = 0;
    setHoveredStage(null);
  };

  const sortedStages = [...stages].sort((a, b) => a.stageNum - b.stageNum).slice(0, 4);

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative h-[240px] w-full overflow-hidden rounded-2xl border border-teal-400/30 bg-[#07151B] shadow-xl sm:h-[280px] ${className}`}
    >
      {/* 3D Parallax Archipelago Backdrop */}
      <div
        ref={bgLayerRef}
        className="pointer-events-none absolute inset-0 transition-transform duration-75 will-change-transform"
      >
        <img
          src="/images/game3d/map-fortress-archipelago-3d.jpg"
          alt="Bản đồ Quần Đảo Pháo Đài 3D"
          loading="eager"
          decoding="async"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07151B]/80 via-[#07151B]/15 to-[#07151B]/45" />
      </div>

      {/* 60fps Floating Light Motes */}
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 z-10 h-full w-full" />

      {/* Top-left Story & Boss HUD */}
      <div className="pointer-events-none absolute left-3 top-3 z-20 flex max-w-[calc(100%-24px)] flex-wrap items-center gap-2">
        <span className="rounded-lg border border-teal-400/35 bg-[#07151B]/85 px-2.5 py-1 text-[11px] font-bold text-teal-100 backdrop-blur-sm">
          🏰 {chapterTitle}
        </span>
        <span className="rounded-lg border border-rose-400/40 bg-rose-950/80 px-2.5 py-1 text-[11px] font-bold text-rose-200 backdrop-blur-sm">
          🐉 Trùm cuối: {bossName}
        </span>
      </div>

      {/* Top-right Interactive Hint */}
      <div className="pointer-events-none absolute right-3 top-3 z-20 hidden rounded-lg border border-amber-400/30 bg-[#07151B]/80 px-2.5 py-1 text-[10px] font-semibold text-amber-200 backdrop-blur-sm sm:block">
        {hoveredStage ? `Bấm để chọn Ải ${hoveredStage}` : 'Rê chuột góc nhìn 3D • Bấm trực tiếp vào Đảo'}
      </div>

      {/* 4 Interactive 3D Island Hotspots */}
      <div className="absolute inset-0 z-20">
        {sortedStages.map((st) => {
          const pos = HOTSPOT_COORDS[st.stageNum] || { left: `${st.stageNum * 20}%`, top: '50%' };
          const active = st.stageNum === activeStageNum;
          const isBoss = st.stageNum === 4;

          return (
            <button
              key={`island-hotspot-${st.stageNum}`}
              type="button"
              onClick={() => onSelectStage(st.stageNum)}
              onMouseEnter={() => setHoveredStage(st.stageNum)}
              onMouseLeave={() => setHoveredStage(null)}
              style={{ left: pos.left, top: pos.top }}
              aria-label={`Chọn Ải ${st.stageNum}: ${st.title}`}
              className={`group absolute -translate-x-1/2 -translate-y-1/2 rounded-xl border px-2.5 py-1.5 text-left shadow-lg backdrop-blur-md transition-all duration-200 hover:scale-105 ${
                active
                  ? isBoss
                    ? 'border-rose-300 bg-rose-600/90 text-white ring-2 ring-amber-300/80'
                    : 'border-amber-300 bg-amber-500/95 text-slate-950 ring-2 ring-white/70'
                  : st.completed
                    ? 'border-emerald-300/70 bg-emerald-950/85 text-emerald-100 hover:border-emerald-200'
                    : st.unlocked
                      ? 'border-teal-300/70 bg-[#07151B]/85 text-teal-50 hover:border-amber-300'
                      : 'border-slate-500/60 bg-slate-900/80 text-slate-300 opacity-85'
              }`}
            >
              <div className="flex items-center gap-1.5 whitespace-nowrap text-[11px] font-extrabold">
                <span>{isBoss ? '👑' : st.completed ? '🏅' : st.unlocked ? '⚔️' : '🔒'}</span>
                <span>{isBoss ? 'Ải 4 • Boss' : `Ải ${st.stageNum}`}</span>
                {st.completed && <span className="text-emerald-300">✓</span>}
              </div>
              {typeof st.stars === 'number' && st.stars > 0 && (
                <div className="mt-0.5 text-[9px] leading-none text-amber-300">
                  {'★'.repeat(Math.min(3, st.stars))}
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
