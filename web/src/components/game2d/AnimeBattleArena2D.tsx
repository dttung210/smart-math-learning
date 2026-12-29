import { useEffect, useRef, useState } from 'react';
import AnimeHero2DRig, { type AnimeHeroAction } from '@/components/avatar/AnimeHero2DRig';
import AnimePet2DRig from '@/components/avatar/AnimePet2DRig';
import AnimeMonster2DRig from './AnimeMonster2DRig';
import { getWardrobeItem, type StudentWardrobeState } from '@/lib/wardrobeCatalog';
import { getSupercarImageSrc, resolveHeroAuraColor } from '@/lib/wardrobeStudioAssets';
import type { EnemyState } from '@/components/game3d/CartoonEnemySprite';
import { cn } from '@/lib/utils';

export interface AnimeBattleArena2DProps {
  stageNum: 1 | 2 | 3 | 4;
  gradeNum?: number;
  wardrobe?: StudentWardrobeState | null;
  heroAction: AnimeHeroAction | 'defeat';
  enemyState: EnemyState;
  combo: number;
  progress: number;
  vfxTriggerKey: number;
  className?: string;
}

const ARENA_CSS = `
@keyframes parallaxSlow {
  0% { transform: translateX(0%); }
  100% { transform: translateX(-50%); }
}
@keyframes parallaxFast {
  0% { transform: translateX(0%); }
  100% { transform: translateX(-50%); }
}
@keyframes arenaShake {
  0%, 100% { transform: translate(0, 0); }
  20% { transform: translate(-8px, 4px); }
  40% { transform: translate(8px, -4px); }
  60% { transform: translate(-6px, -3px); }
  80% { transform: translate(6px, 3px); }
}
@keyframes projFlyRight {
  0% { transform: translateX(0px) scale(0.7); opacity: 0.95; }
  80% { transform: translateX(260px) scale(1.15); opacity: 1; }
  100% { transform: translateX(300px) scale(1.4); opacity: 0; }
}
@keyframes projFlyLeft {
  0% { transform: translateX(0px) scale(0.8); opacity: 0.95; }
  85% { transform: translateX(-260px) scale(1.15); opacity: 1; }
  100% { transform: translateX(-300px) scale(1.35); opacity: 0; }
}
@keyframes impactBurst {
  0% { transform: scale(0.3); opacity: 1; }
  100% { transform: scale(1.8); opacity: 0; }
}
@keyframes cutInSlide {
  0% { transform: translateX(-100%) skewX(-12deg); opacity: 0; }
  18% { transform: translateX(0%) skewX(-12deg); opacity: 1; }
  82% { transform: translateX(0%) skewX(-12deg); opacity: 1; }
  100% { transform: translateX(100%) skewX(-12deg); opacity: 0; }
}
@keyframes emberRise {
  0% { transform: translateY(0px) scale(1); opacity: 0.9; }
  100% { transform: translateY(-220px) scale(0.3); opacity: 0; }
}
@keyframes starFall {
  0% { transform: translateY(-40px); opacity: 0; }
  20% { opacity: 0.95; }
  100% { transform: translateY(240px); opacity: 0; }
}
@keyframes astroSpin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
@keyframes fireBreathBeam {
  0% { transform: scaleX(0.1); opacity: 0.4; }
  30% { transform: scaleX(1.02); opacity: 1; }
  80% { transform: scaleX(1); opacity: 0.96; }
  100% { transform: scaleX(1.08); opacity: 0; }
}
@keyframes xSlashPop {
  0% { transform: scale(0.4) rotate(-15deg); opacity: 0; }
  35% { transform: scale(1.15) rotate(0deg); opacity: 1; }
  100% { transform: scale(1.35) rotate(8deg); opacity: 0; }
}
@keyframes reactionPop {
  0% { transform: translateY(14px) scale(0.75); opacity: 0; }
  25% { transform: translateY(-4px) scale(1.12); opacity: 1; }
  80% { transform: translateY(-12px) scale(1); opacity: 1; }
  100% { transform: translateY(-22px) scale(0.95); opacity: 0; }
}
@keyframes lanternRise {
  0% { transform: translateY(0px); opacity: 0.9; }
  100% { transform: translateY(-180px); opacity: 0; }
}
`;

function resolvePetSkillMeta(petId: string): {
  kind: 'air_cannon' | 'thunderbolt' | 'fireball' | 'hydro_pump' | 'phoenix_cyclone' | 'crystal_bubbles';
  label: string;
  color: string;
} {
  if (petId === 'pet_robo_cat') {
    return { kind: 'air_cannon', label: '🌸 HỒ HỎA TINH TÚ!', color: '#F472B6' };
  }
  if (petId === 'pet_thunder_mouse' || petId === 'pet_cat_lightning') {
    return { kind: 'thunderbolt', label: '⚡ THẬP VẠN VÔN!', color: '#FACC15' };
  }
  if (petId === 'pet_flame_lizard' || petId === 'pet_dragon_baby') {
    return { kind: 'fireball', label: '🔥 CẦU LỬA RỰC CHÁY!', color: '#F97316' };
  }
  if (petId === 'pet_aqua_turtle') {
    return { kind: 'hydro_pump', label: '🌊 THỦY PHÁO ÁP SUẤT!', color: '#0EA5E9' };
  }
  if (petId === 'pet_phoenix_spirit') {
    return { kind: 'phoenix_cyclone', label: '🔥 LỐC LỬA PHƯỢNG HOÀNG!', color: '#F59E0B' };
  }
  return { kind: 'crystal_bubbles', label: '💧 BỌT PHA LÊ TOÁN HỌC!', color: '#38BDF8' };
}

export default function AnimeBattleArena2D({
  stageNum,
  gradeNum = 6,
  wardrobe,
  heroAction,
  enemyState,
  combo,
  progress,
  vfxTriggerKey,
  className = '',
}: AnimeBattleArena2DProps) {
  const [introRunning, setIntroRunning] = useState(true);
  const [heroPhase, setHeroPhase] = useState<'idle' | 'dash' | 'strike' | 'retreat'>('idle');
  const [bossPhase, setBossPhase] = useState<'idle' | 'charge' | 'strike'>('idle');
  const [shaking, setShaking] = useState(false);
  const [heroSkillBurst, setHeroSkillBurst] = useState<number>(0);
  const [enemyAttackBurst, setEnemyAttackBurst] = useState<number>(0);
  const [showCutIn, setShowCutIn] = useState(false);
  const [heroHitFlash, setHeroHitFlash] = useState(false);

  const lastTriggeredKeyRef = useRef<number>(0);
  const heroTimersRef = useRef<number[]>([]);
  const bossTimersRef = useRef<number[]>([]);

  const clearTimerList = (ref: { current: number[] }) => {
    for (const id of ref.current) window.clearTimeout(id);
    ref.current = [];
  };

  useEffect(() => {
    return () => {
      clearTimerList(heroTimersRef);
      clearTimerList(bossTimersRef);
    };
  }, []);

  const vfxColor = resolveHeroAuraColor(wardrobe);
  const isGunner =
    wardrobe?.outfitId === 'outfit_boy_neon_jacket' ||
    wardrobe?.outfitId === 'outfit_girl_sporty';
  const skillType = isGunner ? 'arrow' : 'slash';

  // Initial 1.1s Auto-Run entrance into battle stance
  useEffect(() => {
    setIntroRunning(true);
    const t = window.setTimeout(() => setIntroRunning(false), 1100);
    return () => window.clearTimeout(t);
  }, [stageNum]);

  // Ref-managed Combat Choreography (NEVER cancelled when parent resets heroAction/enemyState to 'idle'!)
  useEffect(() => {
    if (!vfxTriggerKey || vfxTriggerKey === lastTriggeredKeyRef.current) return;
    lastTriggeredKeyRef.current = vfxTriggerKey;

    if (heroAction === 'attack' || heroAction === 'ultimate') {
      clearTimerList(heroTimersRef);
      setIntroRunning(false);
      setHeroPhase('dash');
      const isUlt = heroAction === 'ultimate' || combo >= 3;
      if (isUlt) setShowCutIn(true);

      heroTimersRef.current.push(
        window.setTimeout(() => {
          setHeroPhase('strike');
          setHeroSkillBurst(vfxTriggerKey);
          setShaking(true);
        }, 420),
        window.setTimeout(() => {
          setHeroPhase('retreat');
          setShaking(false);
        }, 1180),
        window.setTimeout(() => {
          setHeroPhase('idle');
          setHeroSkillBurst(0);
          setShowCutIn(false);
        }, 1680)
      );
      return;
    }

    if (enemyState === 'attack') {
      clearTimerList(bossTimersRef);
      setBossPhase('charge');
      setEnemyAttackBurst(0);
      setHeroHitFlash(false);

      bossTimersRef.current.push(
        window.setTimeout(() => {
          setBossPhase('strike');
          setEnemyAttackBurst(vfxTriggerKey);
        }, 380),
        window.setTimeout(() => {
          setHeroHitFlash(true);
          setShaking(true);
        }, 620),
        window.setTimeout(() => {
          setShaking(false);
        }, 1180),
        window.setTimeout(() => {
          setHeroHitFlash(false);
          setBossPhase('idle');
          setEnemyAttackBurst(0);
        }, 1620)
      );
    }
  }, [vfxTriggerKey, heroAction, enemyState, combo]);

  const effectiveHeroAction: AnimeHeroAction = introRunning
    ? 'run'
    : heroPhase === 'dash' || heroPhase === 'retreat'
      ? 'run'
      : heroPhase === 'strike'
        ? heroAction === 'ultimate' || combo >= 3
          ? 'ultimate'
          : 'attack'
        : heroAction === 'defeat' || heroHitFlash
          ? 'hurt'
          : heroAction;

  const heroDashing = heroPhase === 'dash' || heroPhase === 'strike';
  const petId = wardrobe?.petId || 'pet_slime_math';
  const supercarId = wardrobe?.supercarId || 'car_none';
  const supercarSrc = getSupercarImageSrc(supercarId);
  const supercarItem = supercarId !== 'car_none' ? getWardrobeItem(supercarId) : undefined;
  const outfitItem = wardrobe?.outfitId ? getWardrobeItem(wardrobe.outfitId) : undefined;
  const correctBonusDiamonds =
    (supercarSrc && (supercarItem?.price || 0) > 5000 ? 10 : 0) +
    ((outfitItem?.price || 0) >= 10000 ? 20 : 0);
  const petAction: 'idle' | 'attack' | 'victory' =
    heroAction === 'victory' || enemyState === 'defeated'
      ? 'victory'
      : heroDashing
        ? 'attack'
        : 'idle';
  // Pet flies in an arc up and straight toward Boss to attack, then glides back!
  const petLeft = heroPhase === 'dash' ? '38%' : heroPhase === 'strike' ? '56%' : '7%';
  const petBottom = heroPhase === 'dash' ? '44%' : heroPhase === 'strike' ? '36%' : '15%';
  const petTilt = heroPhase === 'dash' ? 'rotate(12deg) scale(1.12)' : heroPhase === 'strike' ? 'rotate(-6deg) scale(1.18)' : 'rotate(0deg) scale(1)';
  const petSkill = resolvePetSkillMeta(petId);

  const stageBgMap: Record<1 | 2 | 3 | 4, string> = {
    1: '/images/game3d/stage1-bridge-3d.jpg',
    2: '/images/game3d/stage2-corridor-3d.jpg',
    3: '/images/game3d/stage3-tower-3d.jpg',
    4: '/images/game3d/stage4-boss-arena-3d.jpg',
  };
  const stageBgUrl = stageBgMap[stageNum] || stageBgMap[1];

  // Hero walks step-by-step smoothly toward Boss (Gunners stop at mid-range 34% to fire laser; Melee walks up to 55%!)
  const heroLeft =
    heroPhase === 'dash' || heroPhase === 'strike'
      ? isGunner
        ? '34%'
        : '55%'
      : heroHitFlash
        ? '9%'
        : '14%';
  const heroJumpY = '0px';
  const pct = Math.max(0, Math.min(1, Number(progress || 0)));

  const skyGradient =
    stageNum === 1
      ? 'from-[#0c4a6e] via-[#0f172a] to-[#020617]'
      : stageNum === 2
        ? 'from-[#1e0b36] via-[#2e1065] to-[#0f172a]'
        : stageNum === 3
          ? 'from-[#451a03] via-[#1c1917] to-[#09090b]'
          : 'from-[#2a0808] via-[#450a0a] to-[#09090b]';

  const reactionLabel =
    stageNum === 1
      ? { text: '🌪️ KHUẾCH TÁN!', color: '#34D399' }
      : stageNum === 2
        ? { text: '⚡ QUÁ TẢI!', color: '#C084FC' }
        : stageNum === 3
          ? { text: '💎 KẾT TINH!', color: '#FBBF24' }
          : { text: '🔥 BỐC HƠI!', color: '#F97316' };

  return (
    <div
      data-testid="anime-battle-arena-2d"
      className={cn(
        'game-live-motion relative h-full w-full overflow-hidden rounded-2xl bg-gradient-to-b select-none',
        skyGradient,
        className
      )}
      style={shaking ? { animation: 'arenaShake 0.35s ease-in-out' } : undefined}
    >
      <style>{ARENA_CSS}</style>

      {/* ================= LAYER 1 & 2: FULL-HD PAINTED FANTASY STAGE BACKDROP ================= */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src={stageBgUrl}
          alt={`Bối cảnh Ải ${stageNum}`}
          className="h-full w-full object-cover object-center transition-transform duration-500"
          style={{
            transform: heroPhase === 'strike' ? 'scale(1.06)' : 'scale(1.01)',
          }}
        />
        {/* Cinematic depth vignette & readable ground horizon */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-slate-950/45" />
        <div
          className="absolute inset-0"
          style={{
            background:
              stageNum === 1
                ? 'radial-gradient(ellipse at 50% 45%, rgba(56,189,248,0.14), transparent 65%)'
                : stageNum === 2
                  ? 'radial-gradient(ellipse at 50% 45%, rgba(192,132,252,0.22), transparent 65%)'
                  : stageNum === 3
                    ? 'radial-gradient(ellipse at 50% 45%, rgba(251,191,36,0.18), transparent 65%)'
                    : 'radial-gradient(ellipse at 70% 40%, rgba(244,63,94,0.28), transparent 65%)',
          }}
        />
      </div>

      {/* ================= LAYER 3: MIDGROUND PARTICLES (ANEMO / SAKURA / PYRO) ================= */}
      <div className="pointer-events-none absolute inset-x-0 bottom-[20%] h-[42%] overflow-hidden">
        {stageNum === 1 && (
          <div className="relative h-full w-full">
            {Array.from({ length: 14 }).map((_, i) => (
              <span
                key={i}
                className="absolute h-2.5 w-2.5 rounded-full bg-emerald-300/85 shadow-[0_0_10px_#34d399]"
                style={{
                  left: `${(i * 7.2 + 5) % 94}%`,
                  bottom: `${(i * 19) % 70}%`,
                  animation: `emberRise ${2.6 + (i % 3) * 0.7}s ease-out infinite`,
                }}
              />
            ))}
          </div>
        )}
        {stageNum === 2 && (
          <div className="relative h-full w-full">
            {Array.from({ length: 16 }).map((_, i) => (
              <span
                key={i}
                className="absolute h-2.5 w-4 rotate-45 rounded-full bg-pink-300/85 shadow-[0_0_8px_#f472b6]"
                style={{
                  left: `${(i * 6.5 + 3) % 95}%`,
                  animation: `starFall ${2.4 + (i % 4) * 0.6}s linear infinite`,
                  animationDelay: `${(i % 5) * 0.35}s`,
                }}
              />
            ))}
          </div>
        )}
        {stageNum === 4 && (
          <div className="relative h-full w-full">
            {Array.from({ length: 28 }).map((_, i) => (
              <span
                key={i}
                className="absolute bottom-0 h-2 w-2 rounded-full bg-amber-400 shadow-[0_0_8px_#f97316]"
                style={{
                  left: `${(i * 3.6 + 2) % 96}%`,
                  animation: `emberRise ${1.8 + (i % 4) * 0.5}s ease-out infinite`,
                  animationDelay: `${(i % 6) * 0.3}s`,
                }}
              />
            ))}
          </div>
        )}
      </div>

      {/* ================= LAYER 4: INTERACTIVE FLOOR ================= */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[22%] border-t-2 border-white/15 bg-slate-950/85">
        {stageNum === 1 && (
          <div className="mx-auto flex h-full max-w-4xl items-center justify-between gap-2 px-6">
            {Array.from({ length: 10 }).map((_, idx) => {
              const lit = idx < Math.round(pct * 10);
              return (
                <div
                  key={idx}
                  className={cn(
                    'h-4 flex-1 rounded-md border transition-all duration-300',
                    lit
                      ? 'border-emerald-300 bg-emerald-400/80 shadow-[0_0_14px_#34d399]'
                      : 'border-sky-500/40 bg-sky-900/50'
                  )}
                />
              );
            })}
          </div>
        )}
        {stageNum === 2 && (
          <div className="h-full w-full border-t-4 border-amber-400/80 bg-gradient-to-b from-indigo-950 to-slate-950" />
        )}
        {stageNum === 3 && (
          <div className="mx-auto flex h-full max-w-4xl items-center justify-around px-6">
            {Array.from({ length: 10 }).map((_, idx) => (
              <div
                key={idx}
                className={cn(
                  'h-3 w-12 rounded-full transition-all',
                  idx <= Math.round(pct * 9)
                    ? 'bg-purple-400 shadow-[0_0_12px_#c084fc]'
                    : 'bg-slate-800'
                )}
              />
            ))}
          </div>
        )}
        {stageNum === 4 && (
          <div className="h-full w-full border-t-4 border-rose-500 bg-gradient-to-b from-rose-950/90 via-orange-950/70 to-zinc-950 shadow-[inset_0_8px_24px_rgba(244,63,94,0.45)]" />
        )}
      </div>

      {/* ================= GENSHIN ELEMENTAL BURST CUT-IN ================= */}
      {showCutIn && (
        <div
          className="pointer-events-none absolute inset-x-0 top-[24%] z-30 flex items-center justify-center"
          style={{ animation: 'cutInSlide 1.0s ease-out forwards' }}
        >
          <div className="rounded-xl border-2 border-[#D3BC8E] bg-gradient-to-r from-[#0E1528]/95 via-amber-600/95 to-[#1B2746]/95 px-6 py-2 text-sm font-black tracking-wider text-[#ECE5D8] shadow-[0_0_30px_rgba(211,188,142,0.85)]">
            ✦ NỘ NGUYÊN TỐ • COMBO x{Math.max(combo, 3)}!
          </div>
        </div>
      )}

      {/* ================= GENSHIN ELEMENTAL REACTION POPUP ON BOSS ================= */}
      {heroSkillBurst > 0 && (
        <div
          key={`react-${heroSkillBurst}`}
          className="pointer-events-none absolute right-[10%] top-[18%] z-30 rounded-full border border-[#D3BC8E]/80 bg-slate-950/80 px-3.5 py-1 text-xs font-black tracking-wide shadow-lg"
          style={{
            color: reactionLabel.color,
            animation: 'reactionPop 0.75s ease-out forwards',
          }}
        >
          {reactionLabel.text}
        </div>
      )}

      {/* ================= COMPANION: 2D ANIME SUPERCAR (REPLACES PET & FIRES MISSILES!) OR PET ================= */}
      {supercarSrc ? (
        <>
          <div
            data-testid="arena-supercar-companion"
            className="pointer-events-none absolute bottom-[10%] left-[1.5%] z-25 flex h-[34%] w-36 items-end justify-center transition-all duration-300 sm:w-44"
            style={{
              transform: heroDashing
                ? 'translateX(14px) rotate(-3deg) scale(1.06)'
                : 'translateX(0px) scale(1)',
            }}
          >
            <div
              className="pointer-events-none absolute bottom-0 inset-x-3 h-3 rounded-full blur-md opacity-80"
              style={{ backgroundColor: supercarItem?.vfxColor || '#F59E0B' }}
            />
            <img
              src={supercarSrc}
              alt={supercarItem?.name || 'Siêu Xe 2D Anime'}
              className="h-full w-full object-contain drop-shadow-[0_10px_18px_rgba(0,0,0,0.65)]"
            />
          </div>

          {heroSkillBurst > 0 && (
            <div
              key={`car-missile-${heroSkillBurst}`}
              className="pointer-events-none absolute bottom-[26%] left-[14%] right-[14%] z-30 h-20 origin-left"
              style={{ animation: 'fireBreathBeam 0.85s cubic-bezier(0.22, 1, 0.36, 1) forwards' }}
            >
              <svg viewBox="0 0 520 80" preserveAspectRatio="none" className="h-full w-full overflow-visible">
                <path
                  d="M 10 56 Q 250 2 490 36"
                  fill="none"
                  stroke={supercarItem?.vfxColor || '#F97316'}
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray="18 8"
                  opacity="0.9"
                />
                <path d="M 10 56 Q 250 2 490 36" fill="none" stroke="#FEF08A" strokeWidth="3" strokeLinecap="round" />
                <path
                  d="M 18 66 Q 260 44 495 48"
                  fill="none"
                  stroke="#EF4444"
                  strokeWidth="7"
                  strokeLinecap="round"
                  opacity="0.85"
                />
                <path d="M 18 66 Q 260 44 495 48" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
                <g transform="translate(480, 34) rotate(8)">
                  <polygon points="0,-6 18,0 0,6 4,0" fill="#FFFFFF" stroke="#F59E0B" strokeWidth="2" />
                </g>
                <g transform="translate(486, 48) rotate(3)">
                  <polygon points="0,-5 16,0 0,5 3,0" fill="#FEF08A" stroke="#EF4444" strokeWidth="2" />
                </g>
                <circle cx="502" cy="42" r="24" fill="#F97316" fillOpacity="0.85" />
                <circle cx="502" cy="42" r="14" fill="#FEF08A" fillOpacity="0.95" />
              </svg>
            </div>
          )}
        </>
      ) : petId !== 'pet_none' ? (
        <div
          className="pointer-events-none absolute z-25 h-[28%] w-20 transition-all duration-500 ease-in-out"
          style={{ left: petLeft, bottom: petBottom, transform: petTilt }}
        >
          {heroDashing && (
            <div
              className="pointer-events-none absolute -left-8 top-1/2 h-3 w-12 -translate-y-1/2 rounded-full blur-sm opacity-80"
              style={{ background: `linear-gradient(90deg, transparent, ${petSkill.color})` }}
            />
          )}
          <AnimePet2DRig petId={petId} action={petAction} className="h-full w-full" />
        </div>
      ) : null}

      {heroSkillBurst > 0 && correctBonusDiamonds > 0 && (
        <div
          key={`dia-bonus-${heroSkillBurst}`}
          className="pointer-events-none absolute left-[18%] top-[16%] z-35 rounded-full border-2 border-amber-300 bg-gradient-to-r from-[#8B1E2B] via-amber-600 to-yellow-500 px-3.5 py-1 text-xs font-black text-white shadow-[0_0_20px_rgba(251,191,36,0.85)]"
          style={{ animation: 'reactionPop 1.15s ease-out forwards' }}
        >
          💎 +{correctBonusDiamonds} Kim Cương!
        </div>
      )}

      {/* ================= HERO 2D ANIME RIG (SMOOTH WALKING STEP FORWARD, LEAN-SLASH & GUARANTEED RETURN) ================= */}
      <div
        data-testid="arena-hero-wrapper"
        className="pointer-events-none absolute bottom-[10%] z-20 h-[72%] w-44 transition-all duration-500 ease-in-out"
        style={{
          left: heroLeft,
          transform:
            heroPhase === 'strike'
              ? 'translateY(-6px) rotate(12deg) scale(1.07)'
              : `translateY(${heroJumpY})`,
        }}
      >
        {/* Subtle footstep dust puffs while Hero walks forward */}
        {heroPhase === 'dash' && (
          <div className="pointer-events-none absolute bottom-2 -left-6 flex items-center gap-1.5 opacity-80">
            <span className="h-3 w-3 rounded-full bg-amber-100/80 blur-[1px]" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/70 blur-[1px]" />
            <span className="h-2 w-2 rounded-full bg-amber-200/70" />
          </div>
        )}
        {/* Red Hurt Flash & Floating -1 Heart Damage Number when struck */}
        {heroHitFlash && (
          <>
            <div className="absolute inset-2 rounded-full bg-rose-500/40 blur-md" />
            <div
              className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full border border-rose-300 bg-rose-600/95 px-2.5 py-0.5 text-xs font-black text-white shadow-lg"
              style={{ animation: 'reactionPop 0.7s ease-out forwards' }}
            >
              -1 ❤️
            </div>
          </>
        )}
        <div className="h-full w-full">
          <AnimeHero2DRig
            wardrobe={wardrobe}
            action={effectiveHeroAction}
            facing="right"
            compact
          />
        </div>
      </div>

      {/* ================= MONSTER / DRAGON AAA ANIME BOSS RIG ================= */}
      <div
        className="pointer-events-none absolute bottom-[10%] z-20 h-[76%] w-52 transition-all duration-300"
        style={{
          right: bossPhase === 'strike' ? '15%' : '8%',
          transform: heroPhase === 'strike' ? 'translateX(16px) rotate(4deg)' : 'translateX(0px)',
        }}
      >
        {/* Phase 1 Boss Charge Glow Ring before unleashing attack */}
        {bossPhase === 'charge' && (
          <div
            className="pointer-events-none absolute inset-4 rounded-full border-4 border-amber-300/90 bg-rose-500/20 blur-[1px]"
            style={{ animation: 'impactBurst 0.42s ease-out infinite' }}
          />
        )}
        {heroSkillBurst > 0 && (
          <div
            key={`dmg-${heroSkillBurst}`}
            className="absolute -top-2 left-1/2 z-30 -translate-x-1/2 rounded-full border border-amber-300 bg-amber-500/95 px-3 py-0.5 text-xs font-black text-slate-950 shadow-lg"
            style={{ animation: 'reactionPop 1.25s ease-out forwards' }}
          >
            {combo >= 3 ? `💥 CRIT -${18 + combo * 4}%` : '⚔️ -15% HP'}
          </div>
        )}
        <AnimeMonster2DRig stageNum={stageNum} state={enemyState} gradeNum={gradeNum} className="h-full w-full" />
      </div>

      {/* ================= CINEMATIC HERO SLASH / GUNNER LASER ALIGNED TO BOSS HITBOX (~1.05s) ================= */}
      {heroSkillBurst > 0 && (
        skillType === 'arrow' ? (
          /* Fontaine Gunner: Continuous Crystal Energy Beam from Hero Gun Barrel (left 43%) straight into Boss Chest (right 16%)! */
          <div
            key={`hero-beam-${heroSkillBurst}`}
            className="pointer-events-none absolute bottom-[34%] left-[43%] right-[16%] z-25 h-16 origin-left"
            style={{ animation: 'fireBreathBeam 0.95s ease-out forwards' }}
          >
            <svg viewBox="0 0 460 64" preserveAspectRatio="none" className="h-full w-full overflow-visible">
              <line x1="0" y1="32" x2="425" y2="32" stroke="#0284C7" strokeWidth="22" strokeLinecap="round" opacity="0.65" />
              <line x1="4" y1="32" x2="430" y2="32" stroke="#38BDF8" strokeWidth="12" strokeLinecap="round" />
              <line x1="10" y1="32" x2="428" y2="32" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
              <circle cx="436" cy="32" r="24" fill="#FEF08A" fillOpacity="0.9" stroke="#38BDF8" strokeWidth="4" />
            </svg>
          </div>
        ) : (
          /* Melee Hero: Huge 3-Layer Crescent Sword Slash right at Hero-Boss intersection (right 13%) */
          <div
            key={`hero-vfx-${heroSkillBurst}`}
            className="pointer-events-none absolute bottom-[22%] right-[13%] z-25"
            style={{ animation: 'xSlashPop 1.05s cubic-bezier(0.22, 1, 0.36, 1) forwards' }}
          >
            <svg width="176" height="176" viewBox="0 0 176 176">
              <path d="M22 14 Q160 88 22 162 Q90 88 22 14 Z" fill={vfxColor} fillOpacity="0.92" stroke="#FFFFFF" strokeWidth="4.5" />
              <path d="M40 28 Q138 88 40 148 Q90 88 40 28 Z" fill="#FEF08A" fillOpacity="0.95" />
              <line x1="20" y1="156" x2="156" y2="20" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
              {(heroAction === 'ultimate' || combo >= 3) && (
                <path d="M154 14 Q16 88 154 162 Q86 88 154 14 Z" fill="#FDE047" fillOpacity="0.88" stroke="#FFFFFF" strokeWidth="3.5" />
              )}
            </svg>
          </div>
        )
      )}

      {/* ================= PET SIGNATURE COMBAT SKILL VFX ================= */}
      {heroSkillBurst > 0 && petId !== 'pet_none' && (
        <div key={`pet-skill-${heroSkillBurst}`} className="pointer-events-none absolute inset-0 z-25">
          {/* Pet Skill Name Popup Badge */}
          <div
            className="absolute bottom-[54%] left-[40%] rounded-full border border-white/60 bg-slate-950/85 px-3 py-0.5 text-[11px] font-black shadow-lg"
            style={{
              color: petSkill.color,
              animation: 'reactionPop 0.8s ease-out forwards',
            }}
          >
            {petSkill.label}
          </div>

          {petSkill.kind === 'air_cannon' && (
            /* Kitsune Sacred Fox-Fire Orbs spiraling into Boss */
            <div
              className="absolute bottom-[30%] left-[48%]"
              style={{ animation: 'projFlyRight 0.72s cubic-bezier(0.22, 1, 0.36, 1) forwards' }}
            >
              <svg width="104" height="84" viewBox="0 0 104 84">
                <circle cx="24" cy="42" r="14" fill="#F472B6" fillOpacity="0.85" stroke="#FEF08A" strokeWidth="3" />
                <circle cx="56" cy="24" r="16" fill="#EC4899" fillOpacity="0.9" stroke="#FFFFFF" strokeWidth="3" />
                <circle cx="78" cy="52" r="15" fill="#FDE047" fillOpacity="0.9" stroke="#F472B6" strokeWidth="3" />
              </svg>
            </div>
          )}

          {petSkill.kind === 'thunderbolt' && (
            /* Pikachu 100,000V Sky Thunderbolt striking straight onto Boss */
            <div
              className="absolute right-[12%] top-[4%] bottom-[16%] w-28"
              style={{ animation: 'xSlashPop 0.52s ease-out forwards' }}
            >
              <svg viewBox="0 0 110 220" className="h-full w-full overflow-visible">
                <polygon
                  points="62,0 24,92 54,92 30,210 92,76 58,76"
                  fill="#FACC15"
                  stroke="#FFFFFF"
                  strokeWidth="4"
                />
                <circle cx="52" cy="196" r="24" fill="#FEF08A" opacity="0.85" />
              </svg>
            </div>
          )}

          {petSkill.kind === 'fireball' && (
            /* Charmander Swirling Fireball */
            <div
              className="absolute bottom-[30%] left-[44%]"
              style={{ animation: 'projFlyRight 0.5s cubic-bezier(0.22, 1, 0.36, 1) forwards' }}
            >
              <svg width="88" height="68" viewBox="0 0 88 68">
                <ellipse cx="46" cy="34" rx="34" ry="22" fill="#EA580C" opacity="0.9" />
                <ellipse cx="54" cy="34" rx="22" ry="15" fill="#F97316" />
                <circle cx="62" cy="34" r="11" fill="#FEF08A" />
              </svg>
            </div>
          )}

          {petSkill.kind === 'hydro_pump' && (
            /* Squirtle High-Pressure Hydro Pump Beam */
            <div
              className="absolute bottom-[30%] left-[46%] right-[16%] h-14 origin-left"
              style={{ animation: 'fireBreathBeam 0.52s ease-out forwards' }}
            >
              <svg viewBox="0 0 420 56" preserveAspectRatio="none" className="h-full w-full">
                <rect x="0" y="10" width="420" height="36" rx="18" fill="#0284C7" opacity="0.88" />
                <rect x="0" y="18" width="420" height="20" rx="10" fill="#38BDF8" />
                <rect x="0" y="24" width="420" height="8" rx="4" fill="#E0F2FE" />
              </svg>
            </div>
          )}

          {petSkill.kind === 'phoenix_cyclone' && (
            /* Phoenix Golden Flame Cyclone */
            <div
              className="absolute bottom-[20%] right-[10%]"
              style={{ animation: 'xSlashPop 0.58s ease-out forwards' }}
            >
              <svg width="136" height="136" viewBox="0 0 136 136">
                <circle cx="68" cy="68" r="54" fill="none" stroke="#F97316" strokeWidth="9" strokeDasharray="24 12" />
                <circle cx="68" cy="68" r="36" fill="#FDE047" fillOpacity="0.45" stroke="#FEF08A" strokeWidth="5" />
              </svg>
            </div>
          )}

          {petSkill.kind === 'crystal_bubbles' && (
            /* Slime Crystal Water Bubble Burst */
            <div
              className="absolute bottom-[30%] left-[44%]"
              style={{ animation: 'projFlyRight 0.5s cubic-bezier(0.22, 1, 0.36, 1) forwards' }}
            >
              <svg width="86" height="64" viewBox="0 0 86 64">
                <circle cx="26" cy="36" r="14" fill="#38BDF8" fillOpacity="0.75" stroke="#E0F2FE" strokeWidth="3" />
                <circle cx="52" cy="24" r="16" fill="#0EA5E9" fillOpacity="0.82" stroke="#FFFFFF" strokeWidth="3" />
                <circle cx="68" cy="44" r="12" fill="#7DD3FC" fillOpacity="0.85" stroke="#FFFFFF" strokeWidth="2.5" />
              </svg>
            </div>
          )}
        </div>
      )}

      {/* ================= STAGE-SPECIFIC BOSS SIGNATURE COUNTERATTACKS (~1.35s SLOW-MO) ================= */}
      {enemyAttackBurst > 0 && (
        <div key={`enemy-vfx-${enemyAttackBurst}`} className="pointer-events-none absolute inset-0 z-25">
          {/* Boss Skill Banner Popup */}
          <div
            className="absolute right-[18%] top-[14%] z-30 rounded-full border-2 border-rose-300 bg-slate-950/90 px-4 py-1 text-xs font-black tracking-wide text-amber-200 shadow-xl"
            style={{ animation: 'reactionPop 1.35s ease-out forwards' }}
          >
            {stageNum === 4
              ? '🔥 HỎA LONG PHUN LỬA!'
              : stageNum === 3
                ? '🔮 CẦU HẮC ÁM THIÊN THẠCH!'
                : stageNum === 2
                  ? '⚡ LÔI QUANG SONG TRẢM!'
                  : '🪨 ĐỊA CHẤN THẠCH ĐÌNH!'}
          </div>

          {stageNum === 4 ? (
            /* Ải 4: Massive 3-Layer Dragon Fire Breath Beam from Dragon Mouth straight to Hero */
            <div
              className="absolute bottom-[28%] left-[14%] right-[20%] h-28 origin-right"
              style={{ animation: 'fireBreathBeam 1.35s ease-out forwards' }}
            >
              <svg viewBox="0 0 600 110" preserveAspectRatio="none" className="h-full w-full overflow-visible">
                <polygon points="600,42 10,6 0,55 10,104 600,68" fill="#DC2626" opacity="0.92" />
                <polygon points="600,46 28,22 10,55 28,88 600,64" fill="#F97316" opacity="0.96" />
                <polygon points="600,50 54,38 26,55 54,72 600,60" fill="#FEF08A" />
                {[50, 120, 200, 290, 380, 470, 540].map((cx, i) => (
                  <circle key={i} cx={cx} cy={22 + (i % 3) * 28} r={6 + (i % 2) * 4} fill="#FDE047" />
                ))}
              </svg>
            </div>
          ) : stageNum === 3 ? (
            /* Ải 3: 3 Rotating Dark Void Orbs + Purple-Gold Arcane Beam */
            <div
              className="absolute bottom-[30%] left-[15%] right-[20%] h-24 origin-right"
              style={{ animation: 'fireBreathBeam 1.3s ease-out forwards' }}
            >
              <svg viewBox="0 0 600 96" preserveAspectRatio="none" className="h-full w-full">
                <rect x="0" y="30" width="600" height="36" rx="18" fill="#4C1D95" opacity="0.92" />
                <rect x="0" y="38" width="600" height="20" rx="10" fill="#C084FC" />
                <rect x="0" y="44" width="600" height="8" rx="4" fill="#FEF08A" />
                <circle cx="80" cy="48" r="20" fill="#7C3AED" stroke="#FDE047" strokeWidth="4" />
                <circle cx="240" cy="24" r="15" fill="#A855F7" stroke="#FDE047" strokeWidth="3" />
                <circle cx="420" cy="70" r="15" fill="#A855F7" stroke="#FDE047" strokeWidth="3" />
              </svg>
            </div>
          ) : stageNum === 2 ? (
            /* Ải 2: Dual Electro-Gold X-Slash Waves flying across from Samurai to Hero */
            <>
              <div
                className="absolute bottom-[26%] right-[24%]"
                style={{ animation: 'projFlyLeft 1.15s cubic-bezier(0.22, 1, 0.36, 1) forwards' }}
              >
                <svg width="140" height="140" viewBox="0 0 140 140">
                  <path d="M120 14 Q28 70 120 126 Q74 70 120 14 Z" fill="#A855F7" stroke="#FEF08A" strokeWidth="4" />
                  <path d="M98 22 Q16 70 98 118 Q58 70 98 22 Z" fill="#FACC15" stroke="#FFFFFF" strokeWidth="3" />
                </svg>
              </div>
              <div
                className="absolute bottom-[20%] left-[10%] z-25"
                style={{ animation: 'xSlashPop 1.2s ease-out forwards' }}
              >
                <svg width="150" height="150" viewBox="0 0 150 150">
                  <line x1="16" y1="16" x2="134" y2="134" stroke="#A855F7" strokeWidth="16" strokeLinecap="round" />
                  <line x1="134" y1="16" x2="16" y2="134" stroke="#FACC15" strokeWidth="14" strokeLinecap="round" />
                  <line x1="16" y1="16" x2="134" y2="134" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
                  <line x1="134" y1="16" x2="16" y2="134" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
                </svg>
              </div>
            </>
          ) : (
            /* Ải 1: Earth-Shattering Crystal Pillars erupting from right to left onto Hero */
            <div
              className="absolute bottom-[16%] left-[14%] right-[20%] h-28 origin-right"
              style={{ animation: 'fireBreathBeam 1.25s ease-out forwards' }}
            >
              <svg viewBox="0 0 600 112" preserveAspectRatio="none" className="h-full w-full">
                <rect x="10" y="92" width="580" height="16" rx="8" fill="#0EA5E9" opacity="0.7" />
                <polygon points="40,104 72,18 104,104" fill="#38BDF8" stroke="#E0F2FE" strokeWidth="4" />
                <polygon points="150,104 186,10 222,104" fill="#0284C7" stroke="#E0F2FE" strokeWidth="4" />
                <polygon points="270,104 304,22 338,104" fill="#38BDF8" stroke="#E0F2FE" strokeWidth="4" />
                <polygon points="390,104 426,14 462,104" fill="#0EA5E9" stroke="#E0F2FE" strokeWidth="4" />
                <polygon points="500,104 532,30 564,104" fill="#7DD3FC" stroke="#E0F2FE" strokeWidth="4" />
              </svg>
            </div>
          )}
        </div>
      )}

      {/* Impact Burst */}
      {heroSkillBurst > 0 && (
        <div
          key={`burst-${heroSkillBurst}`}
          className="pointer-events-none absolute bottom-[34%] right-[16%] z-25 h-24 w-24 rounded-full border-4 border-amber-300/90"
          style={{ animation: 'impactBurst 0.45s ease-out forwards' }}
        />
      )}
    </div>
  );
}
