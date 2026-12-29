import { useEffect, useMemo, useState } from 'react';
import AnimeHero2DRig, { type AnimeHeroAction } from './AnimeHero2DRig';
import AnimePet2DRig from './AnimePet2DRig';
import {
  getWardrobeItem,
  type StudentWardrobeState,
} from '@/lib/wardrobeCatalog';
import { resolveHeroAuraColor } from '@/lib/wardrobeStudioAssets';
import { cn } from '@/lib/utils';

export type IdentityTabId = 'student' | 'exam' | 'theory' | 'game' | 'forum';

export interface HeroIdentityHeaderCardProps {
  activeTab: IdentityTabId;
  wardrobe: StudentWardrobeState;
  diamonds: number;
  studentName?: string;
  onOpenWardrobe: () => void;
  className?: string;
}

const TAB_HINTS: Record<IdentityTabId, string> = {
  student: 'Xem video bài giảng để nhận +10 XP & +5 💎 đổi đồ Teyvat!',
  exam: 'Phòng luyện thi Azota — làm trắc nghiệm & nộp ảnh bài làm tự luận.',
  theory: 'Chẩn đoán nhanh lý thuyết theo chương & vá kiến thức tức thì.',
  game: 'Vượt 4 Vùng Đất Teyvat cùng Tiên Linh để săn Kim Cương 💎!',
  forum: 'Đăng câu hỏi kèm ảnh bài làm để Thầy Tùng & bạn bè giải đáp.',
};

export function HeroIdentityHeaderCard({
  activeTab,
  wardrobe,
  diamonds,
  studentName = 'Lữ Khách Teyvat',
  onOpenWardrobe,
  className,
}: HeroIdentityHeaderCardProps) {
  const [emote, setEmote] = useState<AnimeHeroAction>('idle');

  useEffect(() => {
    if (emote === 'idle') return;
    const t = window.setTimeout(() => setEmote('idle'), 950);
    return () => window.clearTimeout(t);
  }, [emote]);

  const auraColor = resolveHeroAuraColor(wardrobe);
  const petId = wardrobe.petId || 'pet_slime_math';

  const gearChips = useMemo(() => {
    const isGirl = wardrobe.gender === 'girl';
    const outfit = getWardrobeItem(
      wardrobe.outfitId || (isGirl ? 'outfit_girl_uniform' : 'outfit_boy_uniform')
    );
    const hat = getWardrobeItem(wardrobe.hatId || 'hat_none');
    const shield = getWardrobeItem(wardrobe.shieldId || 'shield_none');
    const weapon = getWardrobeItem(wardrobe.weaponId || 'weapon_wood_sword');
    const pet = getWardrobeItem(petId);
    return [
      { icon: '✦', label: outfit?.name || (isGirl ? 'Lữ Khách Nữ' : 'Lữ Khách Nam') },
      { icon: '👑', label: hat?.name || 'Không đội mũ' },
      { icon: '🛡️', label: shield?.name || 'Không cầm khiên' },
      { icon: '⚔️', label: weapon?.name || 'Kiếm Gỗ Tập Sự' },
      { icon: '🐾', label: pet?.name || 'Slime Toán Học' },
    ];
  }, [wardrobe, petId]);

  return (
    <section
      data-testid="hero-identity-header-card"
      aria-label="Bảng Hồ Sơ Lữ Khách Teyvat"
      className={cn(
        'mb-4 flex flex-col gap-3 rounded-2xl border border-[#D3BC8E]/65 bg-gradient-to-r from-[#121A30] via-[#1B2848] to-[#262040] p-3 text-[#ECE5D8] shadow-lg sm:flex-row sm:items-center sm:justify-between sm:px-4 sm:py-3',
        className
      )}
    >
      {/* Left: Celestia Astrolabe Frame + Articulated Anime Hero + Pet */}
      <div className="flex min-w-0 items-center gap-3">
        <div
          className="relative flex shrink-0 items-end gap-0.5 overflow-hidden rounded-2xl border border-[#D3BC8E]/55 bg-[#0B1020]/90 px-1.5 pt-1 shadow-inner"
          style={{ boxShadow: `inset 0 0 18px ${auraColor}30` }}
        >
          {/* Subtle Astrolabe Ring Behind Hero */}
          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            className="pointer-events-none absolute left-1 top-1 h-16 w-16 opacity-35"
          >
            <circle cx="50" cy="50" r="42" fill="none" stroke="#D3BC8E" strokeWidth="1.2" strokeDasharray="4 3" />
            <circle cx="50" cy="50" r="32" fill="none" stroke="#D3BC8E" strokeWidth="0.9" />
          </svg>
          <div className="relative z-10 h-[84px] w-[72px] shrink-0">
            <AnimeHero2DRig
              wardrobe={wardrobe}
              action={emote}
              showPedestal
              className="h-full w-full"
            />
          </div>
          {petId !== 'pet_none' && (
            <div className="relative z-10 -ml-3 mb-1 h-11 w-11 shrink-0">
              <AnimePet2DRig
                petId={petId}
                action={emote === 'attack' ? 'attack' : emote === 'victory' ? 'victory' : 'idle'}
                className="h-full w-full"
              />
            </div>
          )}
        </div>

        {/* Middle: Traveler Name + Diamonds + 5 Equipped Labels + Tab Hint */}
        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="truncate font-display text-sm font-black tracking-wide text-[#FFFDF7] sm:text-base">
              ✦ {studentName}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-[#D3BC8E]/60 bg-[#0E1528]/80 px-2.5 py-0.5 text-xs font-black text-[#ECE5D8]">
              💎 {diamonds.toLocaleString('vi-VN')}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {gearChips.map((chip, idx) => (
              <span
                key={idx}
                className="inline-flex max-w-[175px] items-center gap-1 truncate rounded-lg border border-[#D3BC8E]/35 bg-[#0E1528]/65 px-2 py-0.5 text-[11px] font-bold text-[#ECE5D8]"
              >
                <span className="shrink-0 text-[#D3BC8E]">{chip.icon}</span>
                <span className="truncate">{chip.label}</span>
              </span>
            ))}
          </div>

          <p className="truncate text-[11px] font-medium text-[#D3BC8E]/90">
            {TAB_HINTS[activeTab]}
          </p>
        </div>
      </div>

      {/* Right: Celestia Ivory-Cream Action Buttons */}
      <div className="flex shrink-0 flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setEmote('greet')}
          className={cn(
            'inline-flex items-center gap-1 rounded-full border border-[#D3BC8E]/60 bg-[#ECE5D8] px-3 py-1.5 text-xs font-black text-[#1E2538] shadow-sm transition hover:brightness-95',
            emote === 'greet' && 'ring-2 ring-cyan-400'
          )}
        >
          ✦ Vẫy tay
        </button>
        <button
          type="button"
          onClick={() => setEmote('attack')}
          className={cn(
            'inline-flex items-center gap-1 rounded-full border border-[#D3BC8E]/60 bg-[#ECE5D8] px-3 py-1.5 text-xs font-black text-[#1E2538] shadow-sm transition hover:brightness-95',
            emote === 'attack' && 'ring-2 ring-rose-400'
          )}
        >
          ✦ Tung chiêu
        </button>
        <button
          type="button"
          onClick={onOpenWardrobe}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#E8B84B] bg-gradient-to-r from-[#C89B3C] to-[#E8B84B] px-3.5 py-1.5 text-xs font-black text-[#1E2538] shadow-md transition hover:brightness-105"
        >
          ✦ Kho Trang Bị Teyvat
        </button>
      </div>
    </section>
  );
}
