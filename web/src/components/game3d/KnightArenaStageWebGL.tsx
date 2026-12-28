import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import type { Stage3DProps } from './types';
import type { StudentWardrobeState } from '@/lib/wardrobeCatalog';
import { resolveHeroAuraColor, resolveHeroStudioPortrait } from '@/lib/wardrobeStudioAssets';
import type { AvatarAction } from '@/components/avatar/CartoonHeroAvatar';
import { triggerCartoonBurst } from '@/components/cartoon/CartoonBurstFx';
import { triggerConfettiCelebrate } from '@/components/cartoon/ConfettiCelebrate';
import {
  getStageEnemyMeta,
  type EnemyState,
} from './CartoonEnemySprite';

const ArenaBattle3DWebGL = lazy(() => import('./ArenaBattle3DWebGL'));

function resolveStageBossPortrait(stageNum: 1 | 2 | 3 | 4, gradeNum?: number): string {
  if (stageNum === 4) {
    if (gradeNum === 7) return '/images/game3d/boss-g7-golem-3d.jpg';
    if (gradeNum === 8) return '/images/game3d/boss-g8-warlock-3d.jpg';
    if (gradeNum === 9) return '/images/game3d/boss-g9-viete-3d.jpg';
    return '/images/game3d/boss-g6-dragon-3d.jpg';
  }
  if (stageNum === 1) return '/images/game3d/boss-g7-golem-3d.jpg';
  if (stageNum === 2) return '/images/game3d/boss-g8-warlock-3d.jpg';
  return '/images/game3d/boss-g9-viete-3d.jpg';
}

export interface KnightArenaStageProps extends Stage3DProps {
  wardrobe?: StudentWardrobeState | null;
  gradeNum?: number;
  studentName?: string;
}

const STAGE_BACKDROPS: Record<1 | 2 | 3 | 4, string> = {
  1: '/images/game3d/stage1-bridge-3d.jpg',
  2: '/images/game3d/stage2-corridor-3d.jpg',
  3: '/images/game3d/stage3-tower-3d.jpg',
  4: '/images/game3d/stage4-boss-arena-3d.jpg',
};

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
  isUltimate: boolean;
  color: string;
}

interface FloatingText2D {
  x: number;
  y: number;
  vy: number;
  text: string;
  color: string;
  life: number;
  maxLife: number;
  large?: boolean;
}

export default function KnightArenaStageWebGL(props: KnightArenaStageProps) {
  const {
    stageNum,
    progress,
    combo,
    hearts = 3,
    maxHearts = 3,
    bossHpPct = 100,
    bossName,
    lastEvent,
    eventSeq,
    shieldActive = false,
    freezeActive = false,
    doubleActive = false,
    wardrobe,
    gradeNum,
    studentName = 'Chiến Binh',
  } = props;

  const containerRef = useRef<HTMLDivElement | null>(null);
  const bgRef = useRef<HTMLDivElement | null>(null);
  const heroWrapRef = useRef<HTMLDivElement | null>(null);
  const enemyWrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [heroAction, setHeroAction] = useState<AvatarAction>('idle');
  const [enemyState, setEnemyState] = useState<EnemyState>('idle');
  const [ultimateBanner, setUltimateBanner] = useState(false);

  const parallaxTarget = useRef({ x: 0, y: 0 });
  const parallaxCurr = useRef({ x: 0, y: 0 });

  const enemyHpPct =
    stageNum === 4
      ? Math.max(0, Math.min(100, Math.round(bossHpPct)))
      : Math.max(0, Math.min(100, Math.round((1 - Math.max(0, Math.min(1, progress))) * 100)));

  const liveRef = useRef({
    stageNum,
    combo,
    lastEvent,
    eventSeq,
    enemyHpPct,
    outfitColor: '#38BDF8',
  });
  liveRef.current = {
    stageNum,
    combo,
    lastEvent,
    eventSeq,
    enemyHpPct,
    outfitColor: wardrobe?.gender === 'girl' ? '#F472B6' : '#38BDF8',
  };

  // Trigger React action states for Hero & Enemy
  useEffect(() => {
    if (eventSeq === 0) return;
    if (lastEvent === 'correct') {
      const isUlt = combo >= 3;
      setHeroAction(isUlt ? 'ultimate' : 'attack');
      setEnemyState('hurt');
      if (isUlt || enemyHpPct <= 0) {
        if (isUlt) setUltimateBanner(true);
        triggerCartoonBurst(null, 'victory');
      }
      const t = setTimeout(() => {
        setHeroAction('idle');
        setEnemyState(enemyHpPct <= 0 ? 'defeated' : 'idle');
        setUltimateBanner(false);
      }, 650);
      return () => clearTimeout(t);
    }
    if (lastEvent === 'wrong') {
      setHeroAction('hurt');
      setEnemyState('attack');
      const t = setTimeout(() => {
        setHeroAction('idle');
        setEnemyState('idle');
      }, 650);
      return () => clearTimeout(t);
    }
    if (lastEvent === 'victory' || enemyHpPct <= 0) {
      setHeroAction('victory');
      setEnemyState('defeated');
      triggerCartoonBurst(null, 'victory');
      triggerConfettiCelebrate('victory');
    }
  }, [eventSeq, lastEvent, combo, enemyHpPct]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const syncSize = () => {
      const w = Math.max(container.clientWidth || 640, 280);
      const h = Math.max(container.clientHeight || 240, 160);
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
    const floatingTexts: FloatingText2D[] = [];
    let seenSeq = liveRef.current.eventSeq;
    let heroLungeTimer = 0;
    let enemyLungeTimer = 0;
    let shakeTimer = 0;
    let ultFlashTimer = 0;
    let victorySpawned = false;

    const spawnBurst = (x: number, y: number, color: string, count = 20) => {
      for (let i = 0; i < count; i++) {
        const ang = (Math.PI * 2 * i) / count + Math.random() * 0.4;
        const spd = 80 + Math.random() * 150;
        particles.push({
          x,
          y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 20,
          r: 2.2 + Math.random() * 2.8,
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
      const h = container.clientHeight || 240;
      const live = liveRef.current;

      if (live.eventSeq !== seenSeq) {
        seenSeq = live.eventSeq;
        if (live.lastEvent === 'correct') {
          const isUlt = live.combo >= 3;
          heroLungeTimer = 0.42;
          if (isUlt) ultFlashTimer = 0.5;
          projectiles.push({
            x: w * 0.24,
            y: h * 0.56,
            vx: w * 1.65,
            vy: -8,
            life: 0.42,
            isBoss: false,
            isUltimate: isUlt,
            color: isUlt ? '#FBBF24' : live.outfitColor,
          });
          spawnBurst(w * 0.77, h * 0.55, isUlt ? '#FBBF24' : '#38BDF8', isUlt ? 32 : 20);
          floatingTexts.push({
            x: w * 0.76,
            y: h * 0.36,
            vy: -48,
            text: isUlt ? 'CRIT -35 HP!' : '-18 HP',
            color: isUlt ? '#FDE047' : '#34D399',
            life: 0.85,
            maxLife: 0.85,
            large: isUlt,
          });
        } else if (live.lastEvent === 'wrong') {
          enemyLungeTimer = 0.42;
          shakeTimer = 0.38;
          projectiles.push({
            x: w * 0.74,
            y: h * 0.54,
            vx: -w * 1.5,
            vy: 0,
            life: 0.44,
            isBoss: true,
            isUltimate: false,
            color: '#F43F5E',
          });
          spawnBurst(w * 0.22, h * 0.56, '#F43F5E', 18);
          floatingTexts.push({
            x: w * 0.22,
            y: h * 0.38,
            vy: -42,
            text: '-1 ❤️',
            color: '#FB7185',
            life: 0.9,
            maxLife: 0.9,
            large: true,
          });
        }
      }

      if (!victorySpawned && (live.lastEvent === 'victory' || live.enemyHpPct <= 0)) {
        victorySpawned = true;
        spawnBurst(w * 0.76, h * 0.5, '#FBBF24', 34);
        spawnBurst(w * 0.5, h * 0.35, '#34D399', 26);
      }

      heroLungeTimer = Math.max(0, heroLungeTimer - dt);
      enemyLungeTimer = Math.max(0, enemyLungeTimer - dt);
      shakeTimer = Math.max(0, shakeTimer - dt);
      ultFlashTimer = Math.max(0, ultFlashTimer - dt);

      parallaxCurr.current.x += (parallaxTarget.current.x - parallaxCurr.current.x) * 0.1;
      parallaxCurr.current.y += (parallaxTarget.current.y - parallaxCurr.current.y) * 0.1;
      const shakeX = shakeTimer > 0 ? Math.sin(t * 62) * 6 : 0;

      if (bgRef.current) {
        const px = parallaxCurr.current.x;
        const py = parallaxCurr.current.y;
        bgRef.current.style.transform = `perspective(900px) scale(1.06) translate3d(${(-px * 10 + shakeX).toFixed(2)}px, ${(-py * 6).toFixed(2)}px, 0) rotateY(${(px * 1.8).toFixed(2)}deg)`;
      }

      if (heroWrapRef.current) {
        const bobY = Math.sin(t * 3.1) * 3.5;
        const lungeX = heroLungeTimer > 0 ? Math.sin((heroLungeTimer / 0.42) * Math.PI) * 34 : 0;
        const hurtX = shakeTimer > 0 ? -Math.abs(Math.sin(t * 48) * 10) : 0;
        heroWrapRef.current.style.transform = `translate3d(${(lungeX + hurtX).toFixed(1)}px, ${bobY.toFixed(1)}px, 0)`;
      }

      if (enemyWrapRef.current) {
        const eBob = Math.sin(t * 2.5 + 1.1) * 4;
        const eLunge = enemyLungeTimer > 0 ? -Math.sin((enemyLungeTimer / 0.42) * Math.PI) * 32 : 0;
        const eHurt = heroLungeTimer > 0 ? Math.sin(t * 54) * 9 : 0;
        enemyWrapRef.current.style.transform = `translate3d(${(eLunge + eHurt).toFixed(1)}px, ${eBob.toFixed(1)}px, 0)`;
      }

      ctx.clearRect(0, 0, w, h);

      if (ultFlashTimer > 0) {
        ctx.fillStyle = `rgba(251, 191, 36, ${(ultFlashTimer * 0.42).toFixed(2)})`;
        ctx.fillRect(0, 0, w, h);
      }
      if (shakeTimer > 0) {
        ctx.fillStyle = `rgba(244, 63, 94, ${(shakeTimer * 0.55).toFixed(2)})`;
        ctx.fillRect(0, 0, w, h);
      }

      for (let i = projectiles.length - 1; i >= 0; i--) {
        const p = projectiles[i];
        p.life -= dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;

        ctx.save();
        if (p.isBoss) {
          const grad = ctx.createRadialGradient(p.x, p.y, 2, p.x, p.y, 18);
          grad.addColorStop(0, '#FEF08A');
          grad.addColorStop(0.5, '#F43F5E');
          grad.addColorStop(1, 'rgba(244,63,94,0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 18, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.strokeStyle = p.color;
          ctx.lineWidth = p.isUltimate ? 7 : 4.5;
          ctx.shadowColor = p.color;
          ctx.shadowBlur = p.isUltimate ? 20 : 12;
          ctx.beginPath();
          ctx.moveTo(p.x - (p.isUltimate ? 48 : 28), p.y);
          ctx.lineTo(p.x + 18, p.y);
          ctx.stroke();

          ctx.fillStyle = '#FFFFFF';
          ctx.beginPath();
          ctx.arc(p.x + 16, p.y, p.isUltimate ? 8 : 5, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
        if (p.life <= 0) projectiles.splice(i, 1);
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const pt = particles[i];
        pt.life -= dt;
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.vy += 130 * dt;
        ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
        if (pt.life <= 0) particles.splice(i, 1);
      }

      for (let i = floatingTexts.length - 1; i >= 0; i--) {
        const ft = floatingTexts[i];
        ft.life -= dt;
        ft.y += ft.vy * dt;
        ctx.save();
        ctx.globalAlpha = Math.max(0, ft.life / ft.maxLife);
        ctx.font = ft.large ? '900 18px system-ui, sans-serif' : '800 14px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.strokeStyle = '#07151B';
        ctx.lineWidth = 3.5;
        ctx.strokeText(ft.text, ft.x, ft.y);
        ctx.fillStyle = ft.color;
        ctx.fillText(ft.text, ft.x, ft.y);
        ctx.restore();
        if (ft.life <= 0) floatingTexts.splice(i, 1);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  const enemyMeta = getStageEnemyMeta(stageNum, gradeNum, bossName);
  const heroPortrait = resolveHeroStudioPortrait(wardrobe);
  const heroAuraColor = resolveHeroAuraColor(wardrobe);
  const bossPortrait = resolveStageBossPortrait(stageNum, gradeNum);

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
        freezeActive ? 'ring-2 ring-inset ring-sky-300/75' : ''
      }`}
    >
      {/* 4-Stage 3D HD Backdrop */}
      <div
        ref={bgRef}
        className="pointer-events-none absolute inset-0 transition-transform duration-75 will-change-transform"
      >
        <img
          src={STAGE_BACKDROPS[stageNum] || STAGE_BACKDROPS[1]}
          alt={`Đấu trường Ải ${stageNum}`}
          loading="eager"
          decoding="async"
          className="h-full w-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#07151B]/65 via-[#07151B]/20 to-[#07151B]/75" />
      </div>

      {/* Main Full-Width 3D WebGL PBR Arena Stage (4 distinct 3D stages + particles) */}
      <div className="absolute inset-0 z-10">
        <Suspense fallback={null}>
          <ArenaBattle3DWebGL
            stageNum={stageNum}
            gradeNum={gradeNum}
            wardrobe={wardrobe}
            heroAction={heroAction}
            enemyState={enemyState}
            combo={combo}
            progress={progress}
            vfxTriggerKey={eventSeq}
            className="h-full w-full"
          />
        </Suspense>
      </div>

      {/* LEFT: Anime 3D Studio Hero Portrait */}
      <div
        ref={heroWrapRef}
        className="pointer-events-none absolute bottom-3 left-3 z-20 flex flex-col items-center will-change-transform sm:bottom-4 sm:left-8"
      >
        <div
          style={{
            boxShadow:
              heroAction === 'hurt'
                ? '0 0 28px rgba(244,63,94,0.85)'
                : `0 0 26px -2px ${heroAuraColor}`,
          }}
          className={`relative h-28 w-28 overflow-hidden rounded-full border-2 bg-[#090E1C] transition-all duration-150 sm:h-36 sm:w-36 ${
            heroAction === 'hurt'
              ? 'border-rose-400 brightness-110'
              : heroAction === 'attack' || heroAction === 'ultimate'
                ? 'scale-110 border-amber-300'
                : shieldActive
                  ? 'border-cyan-300'
                  : doubleActive
                    ? 'border-amber-400'
                    : 'border-white/40'
          }`}
        >
          <img
            src={heroPortrait}
            alt={studentName}
            loading="eager"
            decoding="async"
            className="h-full w-full object-cover object-top"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-full ring-1 ring-inset ring-white/25"
            style={{
              background:
                'radial-gradient(circle at 50% 45%, transparent 56%, rgba(9,14,28,0.65) 100%)',
            }}
          />
        </div>
        <div
          aria-hidden="true"
          className="-mt-2 h-3 w-24 rounded-full bg-black/60 blur-[3px]"
        />
      </div>

      {/* RIGHT: 3D Studio Boss Portrait */}
      <div
        ref={enemyWrapRef}
        className="pointer-events-none absolute bottom-3 right-3 z-20 flex flex-col items-center will-change-transform sm:bottom-4 sm:right-8"
      >
        <div
          style={{
            boxShadow:
              enemyState === 'hurt'
                ? '0 0 32px rgba(255,255,255,0.9)'
                : enemyState === 'attack'
                  ? '0 0 28px rgba(244,63,94,0.85)'
                  : '0 0 24px rgba(225,29,72,0.45)',
          }}
          className={`relative h-28 w-28 overflow-hidden rounded-full border-2 bg-[#14070D] transition-all duration-150 sm:h-36 sm:w-36 ${
            enemyState === 'defeated'
              ? 'scale-75 border-slate-500 opacity-30 grayscale'
              : enemyState === 'hurt'
                ? 'border-white brightness-150'
                : enemyState === 'attack'
                  ? 'scale-110 border-rose-400'
                  : 'border-rose-400/60'
          }`}
        >
          <img
            src={bossPortrait}
            alt={enemyMeta.name}
            loading="eager"
            decoding="async"
            className="h-full w-full object-cover object-top"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-full ring-1 ring-inset ring-rose-300/25"
            style={{
              background:
                'radial-gradient(circle at 50% 45%, transparent 56%, rgba(20,7,13,0.68) 100%)',
            }}
          />
        </div>
        <div
          aria-hidden="true"
          className="-mt-2 h-3 w-24 rounded-full bg-black/60 blur-[3px]"
        />
      </div>

      {/* TOP VS COMBAT HUD */}
      <div className="pointer-events-none absolute left-2.5 right-2.5 top-2 z-30 flex items-start justify-between gap-2">
        {/* Left: Student Name + Red Hearts */}
        <div className="min-w-0 max-w-[38%] rounded-xl border border-teal-400/30 bg-[#07151B]/80 px-2.5 py-1.5 backdrop-blur-md">
          <div className="truncate text-[11px] font-extrabold text-white">{studentName}</div>
          <div className="mt-0.5 flex items-center gap-0.5 text-xs leading-none">
            {Array.from({ length: Math.max(1, maxHearts) }).map((_, i) => (
              <span key={i} className={i < hearts ? 'drop-shadow' : 'opacity-30 grayscale'}>
                {i < hearts ? '❤️' : '🖤'}
              </span>
            ))}
          </div>
        </div>

        {/* Center: VS + Combo Badge */}
        <div className="flex shrink-0 flex-col items-center">
          <span className="rounded-full border border-amber-300/60 bg-gradient-to-r from-amber-500 to-orange-600 px-2.5 py-0.5 text-[10px] font-black tracking-wider text-white shadow">
            VS
          </span>
          {combo >= 2 && (
            <span className="mt-1 rounded-full bg-amber-400 px-2 py-0.5 text-[10px] font-black text-slate-950 shadow">
              🔥 COMBO x{combo}
            </span>
          )}
        </div>

        {/* Right: Enemy Name + HP Bar */}
        <div className="min-w-0 w-[38%] max-w-[210px] rounded-xl border border-rose-400/35 bg-[#1B0710]/80 px-2.5 py-1.5 text-right backdrop-blur-md">
          <div className="truncate text-[11px] font-extrabold text-rose-100">{enemyMeta.name}</div>
          <div className="mt-1 flex items-center gap-1.5">
            <span className="text-[10px] font-bold tabular-nums text-rose-200">{enemyHpPct}%</span>
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-900/90">
              <div
                className="h-full rounded-full bg-gradient-to-r from-rose-600 to-amber-400 transition-all duration-300"
                style={{ width: `${enemyHpPct}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Combo x3 Ultimate Banner */}
      {ultimateBanner && (
        <div className="pointer-events-none absolute left-1/2 top-14 z-30 -translate-x-1/2 whitespace-nowrap rounded-full border border-amber-200 bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 px-4 py-1 text-xs font-black tracking-wide text-white shadow-lg">
          ⚡ TUYỆT KỸ COMBO x{combo}!
        </div>
      )}

      {/* 60fps Combat Canvas VFX (Floating Damage Numbers) */}
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 z-30 h-full w-full" />
    </div>
  );
}
