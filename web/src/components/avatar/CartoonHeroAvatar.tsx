import AnimeHero2DRig from './AnimeHero2DRig';
import type { AvatarGender } from '@/lib/wardrobeCatalog';
import { cn } from '@/lib/utils';

export type AvatarAction = 'idle' | 'attack' | 'ultimate' | 'hurt' | 'victory';

export interface CartoonHeroAvatarProps {
  gender?: AvatarGender;
  hatId?: string;
  outfitId?: string;
  weaponId?: string;
  auraId?: string;
  action?: AvatarAction;
  size?: number;
  facing?: 'right' | 'left';
  className?: string;
}

export function CartoonHeroAvatar({
  gender = 'boy',
  hatId = 'hat_none',
  outfitId,
  weaponId = 'weapon_wood_sword',
  auraId = 'aura_none',
  action = 'idle',
  size = 160,
  facing = 'right',
  className = '',
}: CartoonHeroAvatarProps) {
  const resolvedOutfitId =
    outfitId || (gender === 'girl' ? 'outfit_girl_uniform' : 'outfit_boy_uniform');

  return (
    <div
      className={cn('inline-flex shrink-0 items-center justify-center select-none', className)}
      style={{ width: size, height: size }}
    >
      <AnimeHero2DRig
        wardrobe={{
          gender,
          hatId,
          outfitId: resolvedOutfitId,
          weaponId,
          auraId,
        }}
        action={action}
        facing={facing}
        compact={size <= 88}
        showPedestal={size >= 110}
        className="h-full w-full"
      />
    </div>
  );
}
