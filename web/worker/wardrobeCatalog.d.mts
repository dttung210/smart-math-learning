export type AvatarGender = 'boy' | 'girl';
export type WardrobeCategory = 'outfit' | 'hat' | 'weapon' | 'shield' | 'wing' | 'pet' | 'supercar' | 'aura';

export interface WardrobeItem {
  id: string;
  name: string;
  category: WardrobeCategory;
  genderScope: 'boy' | 'girl' | 'unisex';
  price: number;
  tier: 'starter' | 'pro' | 'legend' | 'mythic';
  color: string;
  accent: string;
  vfxColor?: string;
  specialEffect?: string;
  description: string;
}

export interface StudentWardrobeState {
  gender: AvatarGender | null;
  genderLocked: boolean;
  hatId: string;
  outfitId: string;
  weaponId: string;
  shieldId?: string;
  wingId?: string;
  petId?: string;
  supercarId?: string;
  auraId: string;
  ownedItems: string[];
}

export const WARDROBE_CATALOG: WardrobeItem[];
export function getStarterOwnedItems(): string[];
export function getDefaultWardrobeState(gender?: AvatarGender | null): StudentWardrobeState;
export function getWardrobeItem(id: string): WardrobeItem | undefined;
export function getCatalogForGender(gender: AvatarGender | null): WardrobeItem[];
