import { getWardrobeItem, type StudentWardrobeState } from './wardrobeCatalog';

export interface EquippedGearBadge {
  slot: 'outfit' | 'hat' | 'weapon' | 'aura';
  label: string;
  name: string;
  color: string;
  tier: 'starter' | 'pro' | 'legend' | 'mythic';
}

export const SUPERCAR_IMAGE_MAP: Record<string, string> = {
  car_dragon: '/supercars/car_dragon.png',
  car_phoenix: '/supercars/car_phoenix.png',
  car_quantum: '/supercars/car_quantum.png',
  car_thunder: '/supercars/car_thunder.png',
  car_ocean: '/supercars/car_ocean.png',
  car_tiger: '/supercars/car_tiger.png',
  car_xuanwu: '/supercars/car_xuanwu.png',
  car_angel: '/supercars/car_angel.png',
  car_black_dragon: '/supercars/car_black_dragon.png',
  car_galaxy: '/supercars/car_galaxy.png',
};

export function getSupercarImageSrc(supercarId?: string | null): string | null {
  if (!supercarId || supercarId === 'car_none') return null;
  return SUPERCAR_IMAGE_MAP[supercarId] || null;
}

const BOY_PORTRAITS: Record<string, string> = {
  outfit_boy_uniform: '/images/wardrobe3d/boy-t1-uniform.jpg',
  outfit_boy_neon_jacket: '/images/wardrobe3d/boy-t1-uniform.jpg',
  outfit_boy_soccer_math: '/images/wardrobe3d/boy-t1-uniform.jpg',
  outfit_boy_silver_armor: '/images/wardrobe3d/boy-t2-crystal.jpg',
  outfit_boy_night_mage: '/images/wardrobe3d/boy-t2-crystal.jpg',
  outfit_boy_thunder_warrior: '/images/wardrobe3d/boy-t3-storm.jpg',
  outfit_boy_galaxy_prince: '/images/wardrobe3d/boy-t3-storm.jpg',
  outfit_boy_fire_dragon: '/images/wardrobe3d/boy-t4-dragon.jpg',
};

const GIRL_PORTRAITS: Record<string, string> = {
  outfit_girl_uniform: '/images/wardrobe3d/girl-t1-uniform.jpg',
  outfit_girl_morning_star: '/images/wardrobe3d/girl-t1-uniform.jpg',
  outfit_girl_sporty: '/images/wardrobe3d/girl-t1-uniform.jpg',
  outfit_girl_ruby_warrior: '/images/wardrobe3d/girl-t2-starlight.jpg',
  outfit_girl_moon_mage: '/images/wardrobe3d/girl-t2-starlight.jpg',
  outfit_girl_jade_mermaid: '/images/wardrobe3d/girl-t3-valkyrie.jpg',
  outfit_girl_starlight_princess: '/images/wardrobe3d/girl-t3-valkyrie.jpg',
  outfit_girl_phoenix_queen: '/images/wardrobe3d/girl-t4-phoenix.jpg',
};

export function resolveHeroStudioPortrait(
  wardrobe?: Partial<StudentWardrobeState> | null
): string {
  const outfitId = String(wardrobe?.outfitId || '').trim();
  const isGirl = wardrobe?.gender === 'girl' || outfitId.startsWith('outfit_girl_');

  if (isGirl) {
    return GIRL_PORTRAITS[outfitId] || '/images/wardrobe3d/girl-t1-uniform.jpg';
  }
  return BOY_PORTRAITS[outfitId] || '/images/wardrobe3d/boy-t1-uniform.jpg';
}

export function resolveHeroAuraColor(
  wardrobe?: Partial<StudentWardrobeState> | null
): string {
  const auraItem = wardrobe?.auraId ? getWardrobeItem(wardrobe.auraId) : undefined;
  const weaponItem = wardrobe?.weaponId ? getWardrobeItem(wardrobe.weaponId) : undefined;
  const outfitItem = wardrobe?.outfitId ? getWardrobeItem(wardrobe.outfitId) : undefined;

  return (
    auraItem?.vfxColor ||
    weaponItem?.vfxColor ||
    outfitItem?.vfxColor ||
    (wardrobe?.gender === 'girl' ? '#F472B6' : '#38BDF8')
  );
}

export function resolveEquippedGearBadges(
  wardrobe?: Partial<StudentWardrobeState> | null
): EquippedGearBadge[] {
  const isGirl = wardrobe?.gender === 'girl';
  const outfitId = wardrobe?.outfitId || (isGirl ? 'outfit_girl_uniform' : 'outfit_boy_uniform');
  const hatId = wardrobe?.hatId || 'hat_none';
  const weaponId = wardrobe?.weaponId || 'weapon_wood_sword';
  const auraId = wardrobe?.auraId || 'aura_none';

  const outfitItem = getWardrobeItem(outfitId);
  const hatItem = getWardrobeItem(hatId);
  const weaponItem = getWardrobeItem(weaponId);
  const auraItem = getWardrobeItem(auraId);

  return [
    {
      slot: 'outfit',
      label: isGirl ? 'Váy/Giáp' : 'Giáp/Áo',
      name: outfitItem?.name || (isGirl ? 'Đồng phục Nữ' : 'Đồng phục Nam'),
      color: outfitItem?.color || (isGirl ? '#EC4899' : '#0284C7'),
      tier: outfitItem?.tier || 'starter',
    },
    {
      slot: 'hat',
      label: 'Mũ',
      name: hatItem?.name || 'Không đội mũ',
      color: hatItem?.color || '#94A3B8',
      tier: hatItem?.tier || 'starter',
    },
    {
      slot: 'weapon',
      label: 'Vũ khí',
      name: weaponItem?.name || 'Kiếm Gỗ Tập Sự',
      color: weaponItem?.color || '#B45309',
      tier: weaponItem?.tier || 'starter',
    },
    {
      slot: 'aura',
      label: 'Hào quang',
      name: auraItem?.name || 'Không hào quang',
      color: auraItem?.color || '#94A3B8',
      tier: auraItem?.tier || 'starter',
    },
  ];
}
