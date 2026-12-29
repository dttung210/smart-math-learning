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
  auraId?: string;
  shieldId?: string;
  petId?: string;
  action?: HeroStudioAction;
  className?: string;
}

const STUDIO_STAGE_CSS = `
@keyframes studioHaloSpin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
@keyframes studioSparkRise {
  0% { transform: translateY(18px) scale(0.5); opacity: 0; }
  30% { opacity: 0.9; }
  100% { transform: translateY(-110px) scale(1.1); opacity: 0; }
}
@keyframes studioSlashFlash {
  0% { transform: scale(0.75) rotate(-16deg); opacity: 0; }
  35% { transform: scale(1.06) rotate(6deg); opacity: 0.95; }
  100% { transform: scale(1.22) rotate(18deg); opacity: 0; }
}
.studio-halo-spin { animation: studioHaloSpin 16s linear infinite; }
.studio-halo-spin-rev { animation: studioHaloSpin 22s linear infinite reverse; }
.studio-spark { animation: studioSparkRise 2.8s ease-out infinite; }
.studio-slash-flash { animation: studioSlashFlash 0.55s ease-out forwards; }
`;

const SPARK_POSITIONS = [
  { left: '16%', delay: '0s', size: 6 },
  { left: '26%', delay: '0.6s', size: 8 },
  { left: '38%', delay: '1.1s', size: 5 },
  { left: '62%', delay: '0.3s', size: 7 },
  { left: '74%', delay: '0.9s', size: 6 },
  { left: '84%', delay: '1.5s', size: 8 },
];

export default function HeroAvatar3DWebGL({
  gender = 'boy',
  hatId = 'hat_none',
  outfitId = 'outfit_boy_uniform',
  weaponId = 'weapon_wood_sword',
  auraId = 'aura_none',
  shieldId = 'shield_none',
  petId = 'pet_slime_math',
  action = 'idle',
  className = '',
}: HeroAvatar3DWebGLProps) {
  const [equipPulse, setEquipPulse] = useState(false);

  const wardrobeState = { gender, hatId, outfitId, weaponId, auraId, shieldId, petId };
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
  }, [gender, hatId, outfitId, weaponId, auraId, shieldId, petId]);

  return (
    <div
      data-testid="hero-anime-2d-stage"
      className={cn(
        'relative flex h-full w-full items-center justify-center overflow-hidden rounded-2xl bg-[radial-gradient(circle_at_50%_38%,#133A4D_0%,#081924_62%,#040D14_100%)] select-none',
        className
      )}
    >
      <style>{STUDIO_STAGE_CSS}</style>

      {/* Ambient radial glow matching vfxColor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-55 transition-colors duration-300"
        style={{
          background: `radial-gradient(circle at 50% 48%, ${vfxColor}44 0%, transparent 64%)`,
        }}
      />

      {/* Rotating 2D Magic Halo Rings */}
      <div
        aria-hidden="true"
        className="studio-halo-spin pointer-events-none absolute h-56 w-56 rounded-full border-2 border-dashed opacity-50"
        style={{ borderColor: vfxColor }}
      />
      <div
        aria-hidden="true"
        className="studio-halo-spin-rev pointer-events-none absolute h-44 w-44 rounded-full border opacity-35"
        style={{ borderColor: '#FFFFFF' }}
      />

      {/* Rising Sparkle Particles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {SPARK_POSITIONS.map((p, idx) => (
          <span
            key={idx}
            className="studio-spark absolute bottom-6 rounded-full"
            style={{
              left: p.left,
              width: p.size,
              height: p.size,
              backgroundColor: idx % 2 === 0 ? vfxColor : '#FDE68A',
              boxShadow: `0 0 10px ${vfxColor}`,
              animationDelay: p.delay,
            }}
          />
        ))}
      </div>

      {/* Equip / Skill Slash Flash */}
      {(isSkillAction || equipPulse) && (
        <div
          key={`${action}-${hatId}-${outfitId}-${weaponId}-${auraId}`}
          aria-hidden="true"
          className="studio-slash-flash pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <div
            className="h-52 w-52 rounded-full border-4 opacity-80"
            style={{
              borderColor: vfxColor,
              boxShadow: `0 0 28px ${vfxColor}`,
            }}
          />
        </div>
      )}

      {/* Center 2D Articulated Anime Character + Companion Pet */}
      <div className="relative z-10 flex h-full w-full items-end justify-center gap-1 pb-5 pt-1">
        <AnimeHero2DRig
          wardrobe={wardrobeState}
          action={action}
          showPedestal
          className="h-full max-h-[245px] w-auto drop-shadow-[0_14px_24px_rgba(0,0,0,0.68)]"
        />
        {petId && petId !== 'pet_none' && (
          <div className="-ml-4 mb-2 shrink-0">
            <AnimePet2DRig
              petId={petId}
              action={petAction}
              className="h-20 w-20 drop-shadow-[0_10px_18px_rgba(0,0,0,0.6)] sm:h-24 sm:w-24"
            />
          </div>
        )}
      </div>
    </div>
  );
}
