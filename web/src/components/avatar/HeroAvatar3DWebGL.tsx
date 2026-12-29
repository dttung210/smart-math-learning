import { useEffect, useState } from 'react';
import AnimeHero2DRig from './AnimeHero2DRig';
import AnimePet2DRig from './AnimePet2DRig';
import { resolveHeroAuraColor } from '@/lib/wardrobeStudioAssets';
import type { AvatarGender } from '@/lib/wardrobeCatalog';
import { cn } from '@/lib/utils';

export type HeroStudioAction = 'idle' | 'attack' | 'ultimate' | 'greet' | 'hurt' | 'victory';

export interface HeroAvatar3DWebGLProps {
  gender?: AvatarGender;
  hatId?: string;
  outfitId?: string;
  weaponId?: string;
  wingId?: string;
  auraId?: string;
  shieldId?: string;
  petId?: string;
  action?: HeroStudioAction;
  className?: string;
}

const CELESTIA_STAGE_CSS = `
@keyframes celestiaSpin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
@keyframes celestiaSparkRise {
  0% { transform: translateY(18px) scale(0.5); opacity: 0; }
  30% { opacity: 0.92; }
  100% { transform: translateY(-118px) scale(1.05); opacity: 0; }
}
@keyframes celestiaSlashFlash {
  0% { transform: scale(0.76) rotate(-14deg); opacity: 0; }
  35% { transform: scale(1.06) rotate(6deg); opacity: 0.95; }
  100% { transform: scale(1.22) rotate(18deg); opacity: 0; }
}
.celestia-spin { animation: celestiaSpin 34s linear infinite; }
.celestia-spin-rev { animation: celestiaSpin 48s linear infinite reverse; }
.celestia-spark { animation: celestiaSparkRise 3.1s ease-out infinite; }
.celestia-slash-flash { animation: celestiaSlashFlash 0.55s ease-out forwards; }
`;

const STAR_SPARKS = [
  { left: '14%', delay: '0s', size: 5 },
  { left: '24%', delay: '0.7s', size: 7 },
  { left: '38%', delay: '1.3s', size: 4 },
  { left: '64%', delay: '0.4s', size: 6 },
  { left: '76%', delay: '1.0s', size: 5 },
  { left: '86%', delay: '1.7s', size: 7 },
];

export default function HeroAvatar3DWebGL({
  gender = 'boy',
  hatId = 'hat_none',
  outfitId = 'outfit_boy_uniform',
  weaponId = 'weapon_wood_sword',
  wingId = 'wing_none',
  auraId = 'aura_none',
  shieldId = 'shield_none',
  petId = 'pet_slime_math',
  action = 'idle',
  className = '',
}: HeroAvatar3DWebGLProps) {
  const [equipPulse, setEquipPulse] = useState(false);

  const wardrobeState = { gender, hatId, outfitId, weaponId, wingId, auraId, shieldId, petId };
  const vfxColor = resolveHeroAuraColor(wardrobeState);
  const isSkillAction = action === 'attack' || action === 'ultimate' || action === 'victory';
  const petAction: 'idle' | 'attack' | 'victory' =
    action === 'attack' || action === 'ultimate'
      ? 'attack'
      : action === 'victory'
        ? 'victory'
        : 'idle';

  useEffect(() => {
    setEquipPulse(true);
    const t = window.setTimeout(() => setEquipPulse(false), 620);
    return () => window.clearTimeout(t);
  }, [gender, hatId, outfitId, weaponId, wingId, auraId, shieldId, petId]);

  return (
    <div
      data-testid="hero-anime-2d-stage"
      className={cn(
        'game-live-motion relative flex h-full w-full items-center justify-center overflow-hidden rounded-2xl border border-[#D3BC8E]/35 select-none',
        className
      )}
      style={{
        background: 'linear-gradient(180deg, #0E1528 0%, #15203B 55%, #1B2746 100%)',
      }}
    >
      <style>{CELESTIA_STAGE_CSS}</style>

      {/* Elemental Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60 transition-colors duration-300"
        style={{
          background: `radial-gradient(circle at 50% 48%, ${vfxColor}3D 0%, transparent 64%)`,
        }}
      />

      {/* 2-Layer Astrolabe Star Chart Ring (#D3BC8E Bronze-Gold) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 260 260"
        className="celestia-spin pointer-events-none absolute h-[240px] w-[240px] opacity-55"
      >
        <circle cx="130" cy="130" r="118" fill="none" stroke="#D3BC8E" strokeWidth="1.2" strokeDasharray="8 6" />
        <circle cx="130" cy="130" r="102" fill="none" stroke="#D3BC8E" strokeWidth="1.5" opacity="0.7" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          const x = 130 + Math.cos(rad) * 110;
          const y = 130 + Math.sin(rad) * 110;
          return <circle key={deg} cx={x} cy={y} r="2.2" fill="#ECE5D8" />;
        })}
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 260 260"
        className="celestia-spin-rev pointer-events-none absolute h-[196px] w-[196px] opacity-45"
      >
        <circle cx="130" cy="130" r="92" fill="none" stroke="#D3BC8E" strokeWidth="1" strokeDasharray="3 5" />
        <polygon points="130,28 218,180 42,180" fill="none" stroke="#D3BC8E" strokeWidth="0.9" opacity="0.65" />
        <polygon points="130,232 218,80 42,80" fill="none" stroke="#D3BC8E" strokeWidth="0.9" opacity="0.65" />
      </svg>

      {/* Rising Celestia Star Dust */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {STAR_SPARKS.map((p, idx) => (
          <span
            key={idx}
            className="celestia-spark absolute bottom-6 rounded-full"
            style={{
              left: p.left,
              width: p.size,
              height: p.size,
              backgroundColor: idx % 2 === 0 ? '#ECE5D8' : vfxColor,
              boxShadow: `0 0 10px ${idx % 2 === 0 ? '#D3BC8E' : vfxColor}`,
              animationDelay: p.delay,
            }}
          />
        ))}
      </div>

      {/* Elemental Ground Pedestal */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-4 h-7 w-48 rounded-full opacity-60 blur-md"
        style={{ background: `radial-gradient(circle, ${vfxColor}AA 0%, transparent 72%)` }}
      />

      {/* Equip / Skill Slash Flash */}
      {(isSkillAction || equipPulse) && (
        <div
          key={`${action}-${outfitId}-${wingId}-${auraId}-${petId}`}
          aria-hidden="true"
          className="celestia-slash-flash pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <div
            className="h-52 w-52 rounded-full border-2 opacity-85"
            style={{
              borderColor: '#D3BC8E',
              boxShadow: `0 0 28px ${vfxColor}`,
            }}
          />
        </div>
      )}

      {/* Center Genshin-style Anime Character + Seelie/Pet Companion */}
      <div className="relative z-10 flex h-full w-full items-end justify-center gap-1 pb-5 pt-1">
        <AnimeHero2DRig
          wardrobe={wardrobeState}
          action={action}
          showPedestal
          className="h-full max-h-[256px] w-auto drop-shadow-[0_14px_26px_rgba(0,0,0,0.72)]"
        />
        {petId && petId !== 'pet_none' && (
          <div className="-ml-4 mb-3 shrink-0">
            <AnimePet2DRig
              petId={petId}
              action={petAction}
              className="h-20 w-20 drop-shadow-[0_10px_18px_rgba(0,0,0,0.62)] sm:h-24 sm:w-24"
            />
          </div>
        )}
      </div>
    </div>
  );
}
