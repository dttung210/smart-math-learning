import { useEffect, useRef } from 'react';
import type { Stage3DProps } from './types';

export interface KnightArenaStageProps extends Stage3DProps {
  gradeNum?: number;
}

const STAGE_BACKDROPS: Record<1 | 2 | 3 | 4, string> = {
  1: '/images/game3d/stage1-bridge-3d.jpg',
  2: '/images/game3d/stage2-corridor-3d.jpg',
  3: '/images/game3d/stage3-tower-3d.jpg',
  4: '/images/game3d/stage4-boss-arena-3d.jpg',
};

const HERO_PORTRAITS: Record<'knight' | 'mage' | 'ranger', { src: string; name: string; border: string; glow: string }> = {
  knight: {
    src: '/images/game3d/hero-knight-3d.jpg',
    name: '⚔️ Hiệp Sĩ Đại Số',
    border: 'border-cyan-400',
    glow: 'shadow-[0_0_24px_rgba(56,189,248,0.65)]',
  },
  mage: {
    src: '/images/game3d/hero-mage-3d.jpg',
    name: '🧙 Pháp Sư Hình Học',
    border: 'border-fuchsia-400',
    glow: 'shadow-[0_0_24px_rgba(232,121,249,0.65)]',
  },
  ranger: {
    src: '/images/game3d/hero-ranger-3d.jpg',
    name: '🏹 Thần Tốc Toán Học',
    border: 'border-emerald-400',
    glow: 'shadow-[0_0_24px_rgba(16,185,129,0.65)]',
  },
};

const BOSS_PORTRAITS: Record<number, string> = {
  6: '/images/game3d/boss-g6-dragon-3d.jpg',
  7: '/images/game3d/boss-g7-golem-3d.jpg',
  8: '/images/game3d/boss-g8-warlock-3d.jpg',
  9: '/images/game3d/boss-g9-viete-3d.jpg',
};

function resolveBossGrade(gradeNum?: number, bossName?: string): number {
  if (gradeNum && BOSS_PORTRAITS[gradeNum]) return gradeNum;
  const label = String(bossName || '').toLowerCase();
  if (label.includes('7') || label.includes('golem')) return 7;
  if (label.includes('8') || label.includes('warlock') || label.includes('phương trình')) return 8;
  if (label.includes('9') || label.includes('viète') || label.includes('viete')) return 9;
  return 6;
}

interface Particle2D {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  life: number;
  maxLife: number;
  color: string;
}

interface Projectile2D {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  isBoss: boolean;
  heroClass: 'knight' | 'mage' | 'ranger';
}

export default function KnightArenaStageWebGL(props: KnightArenaStageProps) {
  const {
    stageNum,
    progress,
    currentStep,
    totalSteps,
    combo,
    bossHpPct = 100,
    bossName = 'Trùm Cuối Toán Học',
    lastEvent,
    eventSeq,
    shieldActive = false,
    freezeActive = false,
    doubleActive = false,
    heroClass = 'knight',
    gradeNum,
  } = props;

  const containerRef = useRef<HTMLDivElement | null>(null);
  const bgRef = useRef<HTMLDivElement | null>(null);
  const heroCardRef = useRef<HTMLDivElement | null>(null);
  const bossCardRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const parallaxTarget = useRef({ x: 0, y: 0 });
  const parallaxCurr = useRef({ x: 0, y: 0 });

  const liveRef = useRef({
    stageNum,
    lastEvent,
    eventSeq,
    bossHpPct,
    heroClass,
  });
  liveRef.current = { stageNum, lastEvent, eventSeq, bossHpPct, heroClass };

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const syncSize = () => {
      const w = Math.max(container.clientWidth || 640, 280);
      const h = Math.max(container.clientHeight || 220, 150);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    syncSize();
    const ro = new ResizeObserver(() => syncSize());
    ro.observe(container);

    const particles: Particle2D[] = [];
    const projectiles: Projectile2D[] = [];
    let seenSeq = liveRef.current.eventSeq;
    let heroAttackTimer = 0;
    let bossHitTimer = 0;
    let shakeTimer = 0;
    let victorySpawned = false;

    const spawnBurst = (x: number, y: number, color: string, count = 18) => {
      for (let i = 0; i < count; i++) {
        const ang = (Math.PI * 2 * i) / count + Math.random() * 0.4;
        const spd = 70 + Math.random() * 140;
        particles.push({
          x,
          y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 20,
          r: 2 + Math.random() * 2.5,
          life: 0.55 + Math.random() * 0.35,
          maxLife: 0.9,
          color,
        });
      }
    };

    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      const dt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;
      const t = now / 1000;

      const w = container.clientWidth || 640;
      const h = container.clientHeight || 220;
      const live = liveRef.current;

      // Detect event triggers
      if (live.eventSeq !== seenSeq) {
        seenSeq = live.eventSeq;
        if (live.lastEvent === 'correct') {
          heroAttackTimer = 0.36;
          projectiles.push({
            x: w * 0.22,
            y: h * 0.48,
            vx: w * 1.45,
            vy: -10,
            life: 0.45,
            isBoss: false,
            heroClass: live.heroClass,
          });
          if (live.stageNum === 4) {
            bossHitTimer = 0.42;
          }
          const burstColor =
            live.heroClass === 'knight'
              ? '#38BDF8'
              : live.heroClass === 'mage'
                ? '#E879F9'
                : '#FBBF24';
          spawnBurst(w * (live.stageNum === 4 ? 0.78 : 0.72), h * 0.46, burstColor, 20);
        } else if (live.lastEvent === 'wrong') {
          shakeTimer = 0.36;
          if (live.stageNum === 4) {
            projectiles.push({
              x: w * 0.76,
              y: h * 0.46,
              vx: -w * 1.35,
              vy: 0,
              life: 0.45,
              isBoss: true,
              heroClass: live.heroClass,
            });
          }
          spawnBurst(w * 0.2, h * 0.48, '#F43F5E', 16);
        }
      }

      if (
        !victorySpawned &&
        (live.lastEvent === 'victory' || (live.stageNum === 4 && (live.bossHpPct ?? 100) <= 0))
      ) {
        victorySpawned = true;
        spawnBurst(w * 0.76, h * 0.44, '#FBBF24', 32);
        spawnBurst(w * 0.5, h * 0.35, '#34D399', 26);
      }

      heroAttackTimer = Math.max(0, heroAttackTimer - dt);
      bossHitTimer = Math.max(0, bossHitTimer - dt);
      shakeTimer = Math.max(0, shakeTimer - dt);

      // 3D Parallax + Shake
      parallaxCurr.current.x += (parallaxTarget.current.x - parallaxCurr.current.x) * 0.1;
      parallaxCurr.current.y += (parallaxTarget.current.y - parallaxCurr.current.y) * 0.1;
      const shakeX = shakeTimer > 0 ? Math.sin(t * 60) * 6 : 0;

      if (bgRef.current) {
        const px = parallaxCurr.current.x;
        const py = parallaxCurr.current.y;
        bgRef.current.style.transform = `perspective(900px) scale(1.06) translate3d(${(-px * 10 + shakeX).toFixed(2)}px, ${(-py * 6).toFixed(2)}px, 0) rotateY(${(px * 2).toFixed(2)}deg)`;
      }

      // Hero 60fps breathing + attack lunge
      if (heroCardRef.current) {
        const bobY = Math.sin(t * 3.1) * 4;
        const lungeX = heroAttackTimer > 0 ? Math.sin((heroAttackTimer / 0.36) * Math.PI) * 26 : 0;
        const hurtX = shakeTimer > 0 ? -Math.abs(Math.sin(t * 50) * 8) : 0;
        heroCardRef.current.style.transform = `translate3d(${(lungeX + hurtX).toFixed(1)}px, ${bobY.toFixed(1)}px, 0)`;
      }

      // Boss 60fps hover + recoil
      if (bossCardRef.current) {
        const bossBob = Math.sin(t * 2.4 + 1.2) * 5;
        const recoilX = bossHitTimer > 0 ? Math.sin(t * 55) * 10 : 0;
        bossCardRef.current.style.transform = `translate3d(${recoilX.toFixed(1)}px, ${bossBob.toFixed(1)}px, 0)`;
      }

      // Draw VFX Canvas
      ctx.clearRect(0, 0, w, h);

      // Wrong flash vignette
      if (shakeTimer > 0) {
        ctx.fillStyle = `rgba(244, 63, 94, ${(shakeTimer * 0.65).toFixed(2)})`;
        ctx.fillRect(0, 0, w, h);
      }

      // Projectiles
      for (let i = projectiles.length - 1; i >= 0; i--) {
        const p = projectiles[i];
        p.life -= dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;

        ctx.save();
        if (p.isBoss) {
          const grad = ctx.createRadialGradient(p.x, p.y, 2, p.x, p.y, 16);
          grad.addColorStop(0, '#FEF08A');
          grad.addColorStop(0.5, '#F43F5E');
          grad.addColorStop(1, 'rgba(244,63,94,0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 16, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.heroClass === 'knight') {
          ctx.strokeStyle = '#38BDF8';
          ctx.lineWidth = 5;
          ctx.shadowColor = '#0EA5E9';
          ctx.shadowBlur = 12;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 22, -Math.PI * 0.42, Math.PI * 0.42);
          ctx.stroke();
        } else if (p.heroClass === 'mage') {
          ctx.fillStyle = '#E879F9';
          ctx.shadowColor = '#C026D3';
          ctx.shadowBlur = 14;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 11, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#FBBF24';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 17, 0, Math.PI * 2);
          ctx.stroke();
        } else {
          ctx.strokeStyle = '#FBBF24';
          ctx.lineWidth = 4;
          ctx.shadowColor = '#F59E0B';
          ctx.shadowBlur = 12;
          ctx.beginPath();
          ctx.moveTo(p.x - 24, p.y);
          ctx.lineTo(p.x + 16, p.y);
          ctx.stroke();
        }
        ctx.restore();

        if (p.life <= 0) projectiles.splice(i, 1);
      }

      // Particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const pt = particles[i];
        pt.life -= dt;
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.vy += 120 * dt;
        ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
        if (pt.life <= 0) particles.splice(i, 1);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  const heroMeta = HERO_PORTRAITS[heroClass] || HERO_PORTRAITS.knight;
  const bossGrade = resolveBossGrade(gradeNum, bossName);
  const bossSrc = BOSS_PORTRAITS[bossGrade] || BOSS_PORTRAITS[6];
  const pct = Math.max(0, Math.min(100, Math.round(progress * 100)));
  const currentFloor = Math.min(10, Math.max(1, Math.round(progress * 10) || currentStep || 1));

  return (
    <div
      ref={containerRef}
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;
        parallaxTarget.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        parallaxTarget.current.y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      }}
      onPointerLeave={() => {
        parallaxTarget.current.x = 0;
        parallaxTarget.current.y = 0;
      }}
      className={`relative h-full w-full overflow-hidden bg-[#07151B] ${
        freezeActive ? 'ring-2 ring-inset ring-sky-300/70' : ''
      }`}
    >
      {/* 3D HD Stage Backdrop */}
      <div
        ref={bgRef}
        className="pointer-events-none absolute inset-0 transition-transform duration-75 will-change-transform"
      >
        <img
          src={STAGE_BACKDROPS[stageNum] || STAGE_BACKDROPS[1]}
          alt={`Bối cảnh Ải ${stageNum}`}
          loading="eager"
          decoding="async"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#07151B]/80 via-[#07151B]/25 to-[#07151B]/80" />
      </div>

      {/* Hero Portrait (Left) */}
      <div
        ref={heroCardRef}
        className="pointer-events-none absolute left-3 top-1/2 z-10 -translate-y-1/2 will-change-transform sm:left-6"
      >
        <div
          className={`relative h-20 w-20 overflow-hidden rounded-2xl border-2 bg-[#07151B]/80 sm:h-28 sm:w-28 ${heroMeta.border} ${heroMeta.glow} ${
            shieldActive ? 'ring-4 ring-cyan-300/80' : doubleActive ? 'ring-4 ring-amber-400/80' : ''
          }`}
        >
          <img
            src={heroMeta.src}
            alt={heroMeta.name}
            loading="eager"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="mt-1 rounded-md bg-[#07151B]/85 px-1.5 py-0.5 text-center text-[10px] font-extrabold text-white backdrop-blur-xs">
          {heroMeta.name}
        </div>
      </div>

      {/* Boss Portrait (Right, Stage 4 1v1) */}
      {stageNum === 4 && (
        <div
          ref={bossCardRef}
          className={`pointer-events-none absolute right-3 top-1/2 z-10 -translate-y-1/2 transition-opacity duration-500 will-change-transform sm:right-6 ${
            bossHpPct <= 0 ? 'opacity-25 grayscale' : 'opacity-100'
          }`}
        >
          <div className="relative h-20 w-20 overflow-hidden rounded-2xl border-2 border-rose-500 bg-[#1B0710]/85 shadow-[0_0_26px_rgba(244,63,94,0.75)] sm:h-28 sm:w-28">
            <img
              src={bossSrc}
              alt={bossName}
              loading="eager"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="mt-1 max-w-[112px] truncate rounded-md bg-rose-950/90 px-1.5 py-0.5 text-center text-[10px] font-extrabold text-rose-100 backdrop-blur-xs">
            🐉 {bossName}
          </div>
        </div>
      )}

      {/* 60fps Canvas VFX Layer */}
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 z-20 h-full w-full" />

      {/* Bottom Stage Progress HUD */}
      <div className="pointer-events-none absolute bottom-2 left-3 right-3 z-30 flex items-center gap-2.5 rounded-xl border border-teal-400/25 bg-[#07151B]/85 px-3 py-1.5 backdrop-blur-md">
        <span className="shrink-0 text-[11px] font-extrabold text-teal-100">
          {stageNum === 1 && `🌉 Cầu Pha Lê: ${currentStep}/${totalSteps || 8}`}
          {stageNum === 2 && `⚡ Tốc Độ Combo: x${combo}`}
          {stageNum === 3 && `🗼 Tháp Tầng: ${currentFloor}/10`}
          {stageNum === 4 && `🐉 Máu Trùm Cuối: ${Math.max(0, Math.round(bossHpPct))}%`}
        </span>
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-800">
          <div
            className={`h-full rounded-full transition-all duration-300 ${
              stageNum === 4
                ? 'bg-gradient-to-r from-rose-600 to-amber-500'
                : 'bg-gradient-to-r from-teal-400 to-amber-400'
            }`}
            style={{
              width: `${stageNum === 4 ? Math.max(0, Math.min(100, bossHpPct)) : pct}%`,
            }}
          />
        </div>
      </div>
    </div>
  );
}
