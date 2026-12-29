import { useEffect, useState } from 'react';
import AnimeHero2DRig, { type AnimeHeroAction } from '@/components/avatar/AnimeHero2DRig';
import AnimePet2DRig from '@/components/avatar/AnimePet2DRig';
import AnimeMonster2DRig from './AnimeMonster2DRig';
import type { StudentWardrobeState } from '@/lib/wardrobeCatalog';
import { resolveHeroAuraColor } from '@/lib/wardrobeStudioAssets';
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

function resolveWeaponSkillType(weaponId: string): 'slash' | 'arrow' | 'magic' | 'petal' | 'thunder' | 'spear' {
  if (weaponId === 'weapon_leaf_bow' || weaponId === 'weapon_rose_bow') return 'arrow';
  if (weaponId === 'weapon_magic_wand' || weaponId === 'weapon_octa_staff') return 'magic';
  if (weaponId === 'weapon_butterfly_fan') return 'petal';
  if (weaponId === 'weapon_thunder_hammer') return 'thunder';
  if (weaponId === 'weapon_dragon_spear') return 'spear';
  return 'slash';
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
  const [shaking, setShaking] = useState(false);
  const [heroSkillBurst, setHeroSkillBurst] = useState<number>(0);
  const [enemyAttackBurst, setEnemyAttackBurst] = useState<number>(0);
  const [showCutIn, setShowCutIn] = useState(false);
  const [heroHitFlash, setHeroHitFlash] = useState(false);

  const vfxColor = resolveHeroAuraColor(wardrobe);
  const weaponId = wardrobe?.weaponId || 'weapon_wood_sword';
  const skillType = resolveWeaponSkillType(weaponId);

  // Initial 1.1s Auto-Run entrance into battle stance
  useEffect(() => {
    setIntroRunning(true);
    const t = window.setTimeout(() => setIntroRunning(false), 1100);
    return () => window.clearTimeout(t);
  }, [stageNum]);

  // 3-Phase Melee Choreography (860ms) + Stage-Specific Enemy Counterattacks
  useEffect(() => {
    if (!vfxTriggerKey) return;
    if (heroAction === 'attack' || heroAction === 'ultimate') {
      setIntroRunning(false);
      setHeroPhase('dash');
      const isUlt = heroAction === 'ultimate' || combo >= 3;
      if (isUlt) setShowCutIn(true);

      const t1 = window.setTimeout(() => {
        setHeroPhase('strike');
        setHeroSkillBurst(vfxTriggerKey);
        setShaking(true);
      }, 260);

      const t2 = window.setTimeout(() => {
        setHeroPhase('retreat');
        setShaking(false);
      }, 580);

      const t3 = window.setTimeout(() => {
        setHeroPhase('idle');
        setShowCutIn(false);
      }, 860);

      return () => {
        window.clearTimeout(t1);
        window.clearTimeout(t2);
        window.clearTimeout(t3);
      };
    }
    if (enemyState === 'attack') {
      setEnemyAttackBurst(vfxTriggerKey);
      setHeroHitFlash(true);
      setShaking(true);
      const t1 = window.setTimeout(() => setShaking(false), 400);
      const t2 = window.setTimeout(() => setHeroHitFlash(false), 700);
      return () => {
        window.clearTimeout(t1);
        window.clearTimeout(t2);
      };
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
  const petAction: 'idle' | 'attack' | 'victory' =
    heroAction === 'victory' || enemyState === 'defeated'
      ? 'victory'
      : heroDashing
        ? 'attack'
        : 'idle';
  const petLeft = heroPhase === 'dash' || heroPhase === 'strike' ? '45%' : '7%';
  const petProjColor =
    petId === 'pet_dragon_baby' || petId === 'pet_phoenix_spirit'
      ? '#F97316'
      : petId === 'pet_cat_lightning'
        ? '#FACC15'
        : petId === 'pet_owl_sage'
          ? '#C084FC'
          : petId === 'pet_fox_star'
            ? '#FBBF24'
            : '#38BDF8';

  const heroLeft =
    heroPhase === 'dash' || heroPhase === 'strike'
      ? '56%'
      : heroHitFlash
        ? '10%'
        : '14%';
  const pct = Math.max(0, Math.min(1, Number(progress || 0)));

  const skyGradient =
    stageNum === 1
      ? 'from-[#0ea5e9] via-[#38bdf8] to-[#bae6fd]' // Mondstadt bright Anemo sky
      : stageNum === 2
        ? 'from-[#1e0b36] via-[#4c1d95] to-[#2e1065]' // Inazuma Electro violet dusk
        : stageNum === 3
          ? 'from-[#451a03] via-[#b45309] to-[#f59e0b]' // Liyue golden-amber sunset
          : 'from-[#2a0808] via-[#7f1d1d] to-[#1c0d0d]'; // Natlan Pyro eclipse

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
      className={cn(
        'relative h-full w-full overflow-hidden rounded-2xl bg-gradient-to-b select-none',
        skyGradient,
        className
      )}
      style={shaking ? { animation: 'arenaShake 0.35s ease-in-out' } : undefined}
    >
      <style>{ARENA_CSS}</style>

      {/* ================= LAYER 1: TEYVAT SKY / CLOUDS / ECLIPSE ================= */}
      <div className="pointer-events-none absolute inset-0">
        {stageNum === 1 && (
          /* Mondstadt Sun & Drifting White Clouds */
          <>
            <div className="absolute right-[14%] top-[8%] h-14 w-14 rounded-full bg-amber-100/95 shadow-[0_0_40px_rgba(254,240,138,0.85)]" />
            <div
              className="flex w-[200%] items-center justify-around pt-6 opacity-80"
              style={{ animation: 'parallaxSlow 26s linear infinite' }}
            >
              {[1, 2, 3, 4, 5, 6].map((c) => (
                <div key={c} className="h-7 w-28 rounded-full bg-white/75 blur-[2px]" />
              ))}
            </div>
          </>
        )}
        {stageNum === 2 && (
          /* Inazuma Electro Dusk & Lightning Glow */
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_18%,rgba(192,132,252,0.32),transparent_62%)]" />
        )}
        {stageNum === 3 && (
          /* Liyue Golden Sunset & Rising Red Paper Lanterns */
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute left-[46%] top-[12%] h-20 w-20 rounded-full bg-amber-200/80 blur-sm" />
            {Array.from({ length: 10 }).map((_, i) => (
              <div
                key={i}
                className="absolute bottom-4 h-5 w-3.5 rounded-sm border border-amber-300 bg-rose-600/90 shadow-[0_0_10px_#f59e0b]"
                style={{
                  left: `${(i * 9.5 + 4) % 92}%`,
                  animation: `lanternRise ${4.2 + (i % 3) * 1.1}s linear infinite`,
                  animationDelay: `${(i % 4) * 0.8}s`,
                }}
              />
            ))}
          </div>
        )}
        {stageNum === 4 && (
          /* Natlan Pyro Solar Eclipse */
          <>
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_72%_30%,rgba(244,63,94,0.4),transparent_60%)]" />
            <div className="absolute right-[24%] top-[10%] h-16 w-16 rounded-full border-4 border-amber-400 bg-zinc-950 shadow-[0_0_38px_#f97316]" />
          </>
        )}
      </div>

      {/* ================= LAYER 2: TEYVAT DISTANT LANDMARKS ================= */}
      <div className="pointer-events-none absolute inset-x-0 bottom-[22%] h-[58%]">
        {stageNum === 1 && (
          /* Mondstadt Rotating Windmill + White Stone Walls & Red Roofs */
          <svg viewBox="0 0 1200 220" preserveAspectRatio="none" className="h-full w-full">
            <rect x="820" y="90" width="290" height="130" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" />
            <polygon points="810,90 965,44 1120,90" fill="#dc2626" stroke="#991b1b" strokeWidth="2" />
            <rect x="210" y="70" width="56" height="150" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="2" />
            <polygon points="200,70 238,34 276,70" fill="#dc2626" />
            <g style={{ transformOrigin: '238px 82px', animation: 'astroSpin 9s linear infinite' }}>
              <rect x="233" y="22" width="10" height="120" rx="4" fill="#fde68a" stroke="#92400e" strokeWidth="2" />
              <rect x="178" y="77" width="120" height="10" rx="4" fill="#fde68a" stroke="#92400e" strokeWidth="2" />
            </g>
          </svg>
        )}
        {stageNum === 2 && (
          /* Inazuma Crimson Torii Gate & Sacred Sakura Tree */
          <svg viewBox="0 0 1200 220" preserveAspectRatio="none" className="h-full w-full opacity-90">
            <rect x="460" y="65" width="24" height="155" fill="#991b1b" />
            <rect x="680" y="65" width="24" height="155" fill="#991b1b" />
            <path d="M415 56 Q582 72 749 56 L736 74 Q582 86 428 74 Z" fill="#dc2626" stroke="#450a0a" strokeWidth="2" />
            <rect x="442" y="96" width="280" height="14" fill="#b91c1c" />
            {/* Sacred Sakura Canopy */}
            <circle cx="980" cy="96" r="68" fill="#f472b6" fillOpacity="0.65" />
            <circle cx="920" cy="118" r="46" fill="#fbcfe8" fillOpacity="0.55" />
          </svg>
        )}
        {stageNum === 3 && (
          /* Liyue Karst Peaks + Golden Geo Astrolabe */
          <div className="relative flex h-full w-full items-center justify-center">
            <svg viewBox="0 0 1200 220" preserveAspectRatio="none" className="absolute inset-0 h-full w-full opacity-75">
              <polygon points="80,220 140,40 200,220" fill="#78350f" />
              <polygon points="240,220 310,65 380,220" fill="#92400e" />
              <polygon points="860,220 930,30 1000,220" fill="#78350f" />
            </svg>
            <div
              className="h-48 w-48 rounded-full border-4 border-dashed border-[#D3BC8E]/80 shadow-[0_0_30px_rgba(251,191,36,0.35)]"
              style={{ animation: 'astroSpin 18s linear infinite' }}
            />
          </div>
        )}
        {stageNum === 4 && (
          /* Natlan Volcanic Fortress & Dragon Throne */
          <svg viewBox="0 0 1200 220" preserveAspectRatio="none" className="h-full w-full opacity-85">
            <polygon points="40,220 40,90 110,120 140,70 190,220" fill="#18181b" stroke="#f43f5e" strokeWidth="2" />
            <polygon points="880,220 910,60 950,20 980,95 1030,95 1060,20 1100,60 1130,220" fill="#18181b" stroke="#f97316" strokeWidth="3" />
            <circle cx="1005" cy="120" r="18" fill="#f43f5e" opacity="0.8" />
          </svg>
        )}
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

      {/* ================= COMPANION PET 2D ANIME RIG ================= */}
      {petId !== 'pet_none' && (
        <div
          className="pointer-events-none absolute bottom-[15%] z-20 h-[28%] w-20 transition-all duration-300 ease-out"
          style={{ left: petLeft }}
        >
          <AnimePet2DRig petId={petId} action={petAction} className="h-full w-full" />
        </div>
      )}

      {/* ================= HERO 2D ANIME RIG ================= */}
      <div
        className="pointer-events-none absolute bottom-[12%] z-20 h-[62%] w-40 transition-all duration-200 ease-out"
        style={{ left: heroLeft }}
      >
        {/* 2 Speed Afterimages while Dashing / Striking */}
        {heroDashing && (
          <>
            <div className="absolute inset-0 -translate-x-14 opacity-25 blur-[1.5px]">
              <AnimeHero2DRig wardrobe={wardrobe} action="run" facing="right" compact />
            </div>
            <div className="absolute inset-0 -translate-x-7 opacity-40 blur-[0.8px]">
              <AnimeHero2DRig wardrobe={wardrobe} action="attack" facing="right" compact />
            </div>
          </>
        )}
        {/* Red Hurt Flash Aura when struck */}
        {heroHitFlash && (
          <div className="absolute inset-2 rounded-full bg-rose-500/35 blur-md" />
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

      {/* ================= MONSTER / DRAGON 2D ANIME RIG ================= */}
      <div className="pointer-events-none absolute bottom-[12%] right-[10%] z-20 h-[66%] w-44">
        <AnimeMonster2DRig stageNum={stageNum} state={enemyState} gradeNum={gradeNum} className="h-full w-full" />
      </div>

      {/* ================= WEAPON-SPECIFIC MELEE SLASH ON BOSS ================= */}
      {heroSkillBurst > 0 && (
        <div
          key={`hero-vfx-${heroSkillBurst}`}
          className="pointer-events-none absolute bottom-[26%] right-[12%] z-25"
          style={{ animation: 'xSlashPop 0.45s cubic-bezier(0.22, 1, 0.36, 1) forwards' }}
        >
          {skillType === 'arrow' ? (
            <svg width="130" height="44" viewBox="0 0 130 44">
              <line x1="6" y1="22" x2="108" y2="22" stroke={vfxColor} strokeWidth="7" strokeLinecap="round" />
              <polygon points="100,6 128,22 100,38" fill="#FEF08A" />
            </svg>
          ) : skillType === 'magic' ? (
            <svg width="108" height="108" viewBox="0 0 108 108">
              <circle cx="54" cy="54" r="38" fill={vfxColor} fillOpacity="0.45" stroke="#FEF08A" strokeWidth="5" />
              <polygon points="54,10 98,54 54,98 10,54" fill="#FFFFFF" fillOpacity="0.85" />
            </svg>
          ) : skillType === 'petal' ? (
            <svg width="116" height="90" viewBox="0 0 116 90">
              <ellipse cx="34" cy="28" rx="18" ry="8" transform="rotate(-24 34 28)" fill="#F472B6" />
              <ellipse cx="78" cy="52" rx="20" ry="9" transform="rotate(18 78 52)" fill="#FBCFE8" />
              <ellipse cx="56" cy="22" rx="16" ry="7" fill="#67E8F9" />
            </svg>
          ) : skillType === 'thunder' ? (
            <svg width="100" height="120" viewBox="0 0 100 120">
              <polygon points="56,4 22,62 48,62 34,116 82,46 54,46" fill="#FACC15" stroke="#FEF08A" strokeWidth="3.5" />
            </svg>
          ) : skillType === 'spear' ? (
            <svg width="136" height="52" viewBox="0 0 136 52">
              <path d="M6 26 L108 26" stroke="#F97316" strokeWidth="9" strokeLinecap="round" />
              <polygon points="98,6 134,26 98,46" fill="#FEF08A" />
            </svg>
          ) : (
            /* Huge Crescent Sword Slash (or X-Slash on Ultimate) */
            <svg width="128" height="128" viewBox="0 0 128 128">
              <path d="M18 14 Q112 64 18 114 Q68 64 18 14 Z" fill={vfxColor} stroke="#FFFFFF" strokeWidth="3.5" />
              {(heroAction === 'ultimate' || combo >= 3) && (
                <path d="M110 14 Q16 64 110 114 Q60 64 110 14 Z" fill="#FDE047" fillOpacity="0.85" stroke="#FFFFFF" strokeWidth="3" />
              )}
            </svg>
          )}
        </div>
      )}

      {/* ================= PET MINI SUPPORT PROJECTILE ================= */}
      {heroSkillBurst > 0 && petId !== 'pet_none' && (
        <div
          key={`pet-vfx-${heroSkillBurst}`}
          className="pointer-events-none absolute bottom-[30%] left-[44%] z-25"
          style={{ animation: 'projFlyRight 0.45s cubic-bezier(0.22, 1, 0.36, 1) forwards' }}
        >
          <svg width="34" height="34" viewBox="0 0 34 34">
            <polygon
              points="17,2 21,12 32,13 23,20 26,31 17,25 8,31 11,20 2,13 13,12"
              fill={petProjColor}
              stroke="#FFFFFF"
              strokeWidth="2"
            />
          </svg>
        </div>
      )}

      {/* ================= STAGE-SPECIFIC ENEMY COUNTERATTACKS ================= */}
      {enemyAttackBurst > 0 && (
        <div key={`enemy-vfx-${enemyAttackBurst}`} className="pointer-events-none absolute inset-0 z-25">
          {stageNum === 4 ? (
            /* Ải 4: Massive 3-Layer Dragon Fire Breath Beam from Dragon Mouth straight to Hero */
            <div
              className="absolute bottom-[32%] left-[18%] right-[22%] h-24 origin-right"
              style={{ animation: 'fireBreathBeam 0.65s ease-out forwards' }}
            >
              <svg viewBox="0 0 600 96" preserveAspectRatio="none" className="h-full w-full overflow-visible">
                <polygon points="600,40 12,8 0,48 12,88 600,56" fill="#DC2626" opacity="0.88" />
                <polygon points="600,43 26,20 10,48 26,76 600,53" fill="#F97316" opacity="0.95" />
                <polygon points="600,46 48,34 24,48 48,62 600,50" fill="#FEF08A" />
                {[60, 130, 210, 300, 390, 480].map((cx, i) => (
                  <circle key={i} cx={cx} cy={22 + (i % 3) * 24} r={5 + (i % 2) * 3} fill="#FDE047" />
                ))}
              </svg>
            </div>
          ) : stageNum === 3 ? (
            /* Ải 3: Purple-Black Dark Energy Beam + 3 Magic Orbs */
            <div
              className="absolute bottom-[34%] left-[18%] right-[22%] h-16 origin-right"
              style={{ animation: 'fireBreathBeam 0.58s ease-out forwards' }}
            >
              <svg viewBox="0 0 600 64" preserveAspectRatio="none" className="h-full w-full">
                <rect x="0" y="18" width="600" height="28" rx="14" fill="#581C87" opacity="0.9" />
                <rect x="0" y="25" width="600" height="14" rx="7" fill="#C084FC" />
                <circle cx="80" cy="32" r="14" fill="#A855F7" stroke="#FDE047" strokeWidth="3" />
                <circle cx="240" cy="20" r="11" fill="#A855F7" stroke="#FDE047" strokeWidth="2.5" />
                <circle cx="420" cy="44" r="11" fill="#A855F7" stroke="#FDE047" strokeWidth="2.5" />
              </svg>
            </div>
          ) : stageNum === 2 ? (
            /* Ải 2: Golden Dual-Sword X-Slash on Hero */
            <div
              className="absolute bottom-[24%] left-[12%] z-25"
              style={{ animation: 'xSlashPop 0.52s ease-out forwards' }}
            >
              <svg width="132" height="132" viewBox="0 0 132 132">
                <line x1="16" y1="16" x2="116" y2="116" stroke="#FACC15" strokeWidth="12" strokeLinecap="round" />
                <line x1="116" y1="16" x2="16" y2="116" stroke="#FEF08A" strokeWidth="12" strokeLinecap="round" />
              </svg>
            </div>
          ) : (
            /* Ải 1: Stone Shockwave & 4 Sharp Crystal Shards */
            <div
              className="absolute bottom-[18%] left-[16%] right-[22%] h-20 origin-right"
              style={{ animation: 'fireBreathBeam 0.55s ease-out forwards' }}
            >
              <svg viewBox="0 0 600 80" preserveAspectRatio="none" className="h-full w-full">
                <polygon points="100,76 126,18 152,76" fill="#38BDF8" stroke="#E0F2FE" strokeWidth="3" />
                <polygon points="220,76 248,14 276,76" fill="#0EA5E9" stroke="#E0F2FE" strokeWidth="3" />
                <polygon points="350,76 376,22 402,76" fill="#38BDF8" stroke="#E0F2FE" strokeWidth="3" />
                <polygon points="470,76 496,26 522,76" fill="#0EA5E9" stroke="#E0F2FE" strokeWidth="3" />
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
