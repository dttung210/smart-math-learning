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
  const [heroDashing, setHeroDashing] = useState(false);
  const [shaking, setShaking] = useState(false);
  const [heroSkillBurst, setHeroSkillBurst] = useState<number>(0);
  const [enemyAttackBurst, setEnemyAttackBurst] = useState<number>(0);
  const [showCutIn, setShowCutIn] = useState(false);

  const vfxColor = resolveHeroAuraColor(wardrobe);
  const weaponId = wardrobe?.weaponId || 'weapon_wood_sword';
  const skillType = resolveWeaponSkillType(weaponId);

  // Initial 1.1s Auto-Run entrance into battle stance
  useEffect(() => {
    setIntroRunning(true);
    const t = window.setTimeout(() => setIntroRunning(false), 1100);
    return () => window.clearTimeout(t);
  }, [stageNum]);

  // Trigger interactive combat choreography on vfxTriggerKey
  useEffect(() => {
    if (!vfxTriggerKey) return;
    if (heroAction === 'attack' || heroAction === 'ultimate') {
      setIntroRunning(false);
      setHeroDashing(true);
      setHeroSkillBurst(vfxTriggerKey);
      const isUlt = heroAction === 'ultimate' || combo >= 3;
      if (isUlt) {
        setShowCutIn(true);
        setShaking(true);
      } else {
        setShaking(true);
      }
      const t1 = window.setTimeout(() => setHeroDashing(false), 480);
      const t2 = window.setTimeout(() => setShaking(false), 360);
      const t3 = window.setTimeout(() => setShowCutIn(false), 1050);
      return () => {
        window.clearTimeout(t1);
        window.clearTimeout(t2);
        window.clearTimeout(t3);
      };
    }
    if (enemyState === 'attack') {
      setEnemyAttackBurst(vfxTriggerKey);
      setShaking(true);
      const t = window.setTimeout(() => setShaking(false), 400);
      return () => window.clearTimeout(t);
    }
  }, [vfxTriggerKey, heroAction, enemyState, combo]);

  const effectiveHeroAction: AnimeHeroAction = introRunning
    ? 'run'
    : heroAction === 'defeat'
      ? 'hurt'
      : heroAction;

  const petId = wardrobe?.petId || 'pet_slime_math';
  const petAction: 'idle' | 'attack' | 'victory' =
    heroAction === 'victory' || enemyState === 'defeated'
      ? 'victory'
      : heroAction === 'attack' || heroAction === 'ultimate' || heroDashing
        ? 'attack'
        : 'idle';
  const petLeft = introRunning ? '7%' : heroDashing ? '41%' : '7%';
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

  const heroLeft = introRunning ? '14%' : heroDashing ? '50%' : '14%';
  const pct = Math.max(0, Math.min(1, Number(progress || 0)));

  const skyGradient =
    stageNum === 1
      ? 'from-[#081b33] via-[#0f3460] to-[#16213e]'
      : stageNum === 2
        ? 'from-[#1a0b2e] via-[#31105e] to-[#1e1b4b]'
        : stageNum === 3
          ? 'from-[#042f2e] via-[#1e1b4b] to-[#31105e]'
          : 'from-[#2a0808] via-[#6b0f1a] to-[#1c0d0d]';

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

      {/* ================= LAYER 1: SKY / STARS / AURORA ================= */}
      <div className="pointer-events-none absolute inset-0">
        {stageNum === 1 && (
          <>
            <div className="absolute right-[14%] top-[10%] h-14 w-14 rounded-full bg-sky-100/90 shadow-[0_0_40px_rgba(125,211,252,0.75)]" />
            <div className="absolute inset-x-0 top-0 h-1/2 opacity-50" style={{ backgroundImage: 'radial-gradient(circle at 20% 30%, #bae6fd 1.5px, transparent 1.5px), radial-gradient(circle at 60% 20%, #e0f2fe 2px, transparent 2px), radial-gradient(circle at 82% 38%, #7dd3fc 1.5px, transparent 1.5px)', backgroundSize: '180px 120px' }} />
          </>
        )}
        {stageNum === 2 && (
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_15%,rgba(250,204,21,0.22),transparent_60%)]" />
        )}
        {stageNum === 3 && (
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {Array.from({ length: 14 }).map((_, i) => (
              <span
                key={i}
                className="absolute h-2 w-2 rotate-45 bg-amber-300/80 shadow-[0_0_8px_#fde047]"
                style={{
                  left: `${(i * 7.3 + 5) % 95}%`,
                  animation: `starFall ${2.2 + (i % 4) * 0.5}s linear infinite`,
                  animationDelay: `${(i % 5) * 0.4}s`,
                }}
              />
            ))}
          </div>
        )}
        {stageNum === 4 && (
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_35%,rgba(244,63,94,0.35),transparent_60%)]" />
        )}
      </div>

      {/* ================= LAYER 2: DISTANT ARCHITECTURE ================= */}
      <div className="pointer-events-none absolute inset-x-0 bottom-[22%] h-[58%]">
        {stageNum === 1 && (
          <svg viewBox="0 0 1200 220" preserveAspectRatio="none" className="h-full w-full opacity-75">
            {/* Floating Crystal Islands */}
            <polygon points="120,90 210,70 185,125 140,120" fill="#0f3d4c" stroke="#38bdf8" strokeWidth="2" />
            <polygon points="480,60 590,45 550,110 500,100" fill="#0f3d4c" stroke="#38bdf8" strokeWidth="2" />
            {/* Ancient City Gate at End of Bridge */}
            <rect x="930" y="55" width="44" height="165" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
            <rect x="1080" y="55" width="44" height="165" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
            <rect x="920" y="75" width="214" height="32" fill="#334155" stroke="#38bdf8" strokeWidth="2" />
            <path d="M985 220 A42 52 0 0 1 1069 220" fill="#0ea5e9" fillOpacity="0.35" stroke="#7dd3fc" strokeWidth="4" />
          </svg>
        )}
        {stageNum === 2 && (
          <div
            className="flex h-full w-[200%] items-end opacity-55"
            style={{ animation: `parallaxSlow ${Math.max(4, 10 - combo)}s linear infinite` }}
          >
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="mx-10 flex h-[85%] w-10 flex-col items-center justify-between border-x-2 border-amber-400/50 bg-indigo-950/75">
                <div className="h-4 w-14 rounded bg-amber-400/70" />
                <div className="h-3 w-3 rounded-full bg-yellow-300 shadow-[0_0_12px_#fde047]" />
                <div className="h-4 w-14 rounded bg-amber-400/70" />
              </div>
            ))}
          </div>
        )}
        {stageNum === 3 && (
          <div className="relative flex h-full w-full items-center justify-center opacity-75">
            <div
              className="h-52 w-52 rounded-full border-4 border-dashed border-amber-400/60 shadow-[0_0_30px_rgba(251,191,36,0.3)]"
              style={{ animation: 'astroSpin 18s linear infinite' }}
            />
            <div
              className="absolute h-36 w-36 rounded-full border-4 border-purple-400/65"
              style={{ animation: 'astroSpin 11s linear infinite reverse' }}
            />
          </div>
        )}
        {stageNum === 4 && (
          <svg viewBox="0 0 1200 220" preserveAspectRatio="none" className="h-full w-full opacity-85">
            {/* Ruined Fortress & Dragon Throne Silhouette */}
            <polygon points="40,220 40,90 110,120 140,70 190,220" fill="#18181b" stroke="#f43f5e" strokeWidth="2" />
            <polygon points="880,220 910,60 950,20 980,95 1030,95 1060,20 1100,60 1130,220" fill="#18181b" stroke="#f97316" strokeWidth="3" />
            <circle cx="1005" cy="120" r="18" fill="#f43f5e" opacity="0.8" />
          </svg>
        )}
      </div>

      {/* ================= LAYER 3: MIDGROUND SCROLLING VFX ================= */}
      <div className="pointer-events-none absolute inset-x-0 bottom-[20%] h-[42%] overflow-hidden">
        {stageNum === 1 && (
          <div
            className="flex h-full w-[200%] items-end justify-around"
            style={{ animation: 'parallaxSlow 16s linear infinite' }}
          >
            {Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="h-5 w-5 rotate-45 rounded-sm bg-sky-400 shadow-[0_0_16px_#38bdf8]" />
                <div className="h-16 w-2 bg-slate-700" />
              </div>
            ))}
          </div>
        )}
        {stageNum === 2 && (
          <div
            className="flex h-full w-[200%] items-center justify-around opacity-65"
            style={{ animation: `parallaxFast ${Math.max(1.5, 4.5 - combo * 0.35)}s linear infinite` }}
          >
            {Array.from({ length: 14 }).map((_, i) => (
              <div key={i} className="h-1 w-24 rounded-full bg-gradient-to-r from-transparent via-amber-300 to-transparent" />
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

      {/* ================= ANIME CUT-IN BANNER ON COMBO / ULTIMATE ================= */}
      {showCutIn && (
        <div
          className="pointer-events-none absolute inset-x-0 top-[26%] z-30 flex items-center justify-center"
          style={{ animation: 'cutInSlide 1.0s ease-out forwards' }}
        >
          <div className="rounded-xl border-2 border-amber-300 bg-gradient-to-r from-rose-600/95 via-amber-500/95 to-purple-600/95 px-6 py-2 text-sm font-black tracking-wider text-white shadow-[0_0_30px_rgba(251,191,36,0.85)]">
            ⚡ TUYỆT KỸ ANIME COMBO x{Math.max(combo, 3)}!
          </div>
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
        className="pointer-events-none absolute bottom-[12%] z-20 h-[62%] w-40 transition-all duration-300 ease-out"
        style={{ left: heroLeft }}
      >
        {/* Speed Afterimage while Dashing */}
        {heroDashing && (
          <div className="absolute inset-0 -translate-x-8 opacity-35 blur-[1px]">
            <AnimeHero2DRig wardrobe={wardrobe} action="attack" facing="right" compact />
          </div>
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

      {/* ================= WEAPON-SPECIFIC 2D SKILL PROJECTILE ================= */}
      {heroSkillBurst > 0 && (
        <div
          key={`hero-vfx-${heroSkillBurst}`}
          className="pointer-events-none absolute bottom-[38%] left-[24%] z-25"
          style={{ animation: 'projFlyRight 0.48s cubic-bezier(0.22, 1, 0.36, 1) forwards' }}
        >
          {skillType === 'arrow' ? (
            <svg width="88" height="28" viewBox="0 0 88 28">
              <line x1="4" y1="14" x2="72" y2="14" stroke={vfxColor} strokeWidth="5" strokeLinecap="round" />
              <polygon points="68,4 88,14 68,24" fill="#FEF08A" />
            </svg>
          ) : skillType === 'magic' ? (
            <svg width="64" height="64" viewBox="0 0 64 64">
              <circle cx="32" cy="32" r="22" fill={vfxColor} fillOpacity="0.45" stroke="#FEF08A" strokeWidth="4" />
              <polygon points="32,8 56,32 32,56 8,32" fill="#FFFFFF" fillOpacity="0.8" />
            </svg>
          ) : skillType === 'petal' ? (
            <svg width="72" height="54" viewBox="0 0 72 54">
              <ellipse cx="22" cy="18" rx="12" ry="6" transform="rotate(-20 22 18)" fill="#F472B6" />
              <ellipse cx="46" cy="34" rx="14" ry="7" transform="rotate(15 46 34)" fill="#FBCFE8" />
              <ellipse cx="36" cy="14" rx="10" ry="5" fill="#67E8F9" />
            </svg>
          ) : skillType === 'thunder' ? (
            <svg width="68" height="72" viewBox="0 0 68 72">
              <polygon points="38,4 16,38 34,38 24,68 54,28 36,28" fill="#FACC15" stroke="#FEF08A" strokeWidth="2.5" />
            </svg>
          ) : skillType === 'spear' ? (
            <svg width="96" height="32" viewBox="0 0 96 32">
              <path d="M4 16 L76 16" stroke="#F97316" strokeWidth="7" strokeLinecap="round" />
              <polygon points="70,4 96,16 70,28" fill="#FEF08A" />
            </svg>
          ) : (
            /* Crescent Sword Wave */
            <svg width="74" height="84" viewBox="0 0 74 84">
              <path d="M16 8 Q68 42 16 76 Q44 42 16 8 Z" fill={vfxColor} stroke="#FFFFFF" strokeWidth="2.5" />
            </svg>
          )}
        </div>
      )}

      {/* ================= PET MINI SUPPORT PROJECTILE ================= */}
      {heroSkillBurst > 0 && petId !== 'pet_none' && (
        <div
          key={`pet-vfx-${heroSkillBurst}`}
          className="pointer-events-none absolute bottom-[30%] left-[16%] z-25"
          style={{ animation: 'projFlyRight 0.52s cubic-bezier(0.22, 1, 0.36, 1) forwards' }}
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

      {/* ================= ENEMY ATTACK PROJECTILE ================= */}
      {enemyAttackBurst > 0 && (
        <div
          key={`enemy-vfx-${enemyAttackBurst}`}
          className="pointer-events-none absolute bottom-[38%] right-[24%] z-25"
          style={{ animation: 'projFlyLeft 0.48s ease-out forwards' }}
        >
          <svg width="58" height="58" viewBox="0 0 58 58">
            <circle
              cx="29"
              cy="29"
              r="20"
              fill={stageNum === 4 ? '#F97316' : stageNum === 3 ? '#A855F7' : stageNum === 2 ? '#FACC15' : '#38BDF8'}
              stroke="#FEF08A"
              strokeWidth="4"
            />
          </svg>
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
