import { useEffect, useMemo, useState } from 'react';
import { Sparkles } from 'lucide-react';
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
  student: 'Xem video bài giảng để nhận +10 XP & +5 💎 đổi đồ Anime!',
  exam: 'Phòng luyện thi Azota — làm trắc nghiệm & nộp ảnh bài làm tự luận.',
  theory: 'Chẩn đoán nhanh lý thuyết theo chương & vá kiến thức tức thì.',
  game: 'Vượt 4 Ải Anime Action RPG cùng Linh Vật để săn Kim Cương 💎!',
  forum: 'Đăng câu hỏi kèm ảnh bài làm để Thầy Tùng & bạn bè giải đáp.',
};

export function HeroIdentityHeaderCard({
  activeTab,
  wardrobe,
  diamonds,
  studentName = 'Chiến Binh Toán Học',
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
      { icon: '👗', label: outfit?.name || (isGirl ? 'Đồng phục Nữ' : 'Đồng phục Nam') },
      { icon: '👑', label: hat?.name || 'Không đội mũ' },
      { icon: '🛡️', label: shield?.name || 'Không cầm khiên' },
      { icon: '⚔️', label: weapon?.name || 'Kiếm Gỗ Tập Sự' },
      { icon: '🐾', label: pet?.name || 'Slime Toán Học' },
    ];
  }, [wardrobe, petId]);

  return (
    <section
      data-testid="hero-identity-header-card"
      aria-label="Khung nhận diện nhân vật Anime"
      className={cn(
        'mb-4 flex flex-col gap-3 rounded-2xl border border-border/80 bg-card/90 p-3 shadow-sm backdrop-blur-md sm:flex-row sm:items-center sm:justify-between sm:px-4 sm:py-3',
        className
      )}
    >
      {/* Left: Articulated Anime Hero + Companion Pet */}
      <div className="flex min-w-0 items-center gap-3">
        <div
          className="relative flex shrink-0 items-end gap-0.5 overflow-hidden rounded-2xl border border-primary/35 bg-gradient-to-b from-slate-900 via-[#0C2032] to-slate-950 px-1.5 pt-1 shadow-inner"
          style={{ boxShadow: `inset 0 0 18px ${auraColor}30` }}
        >
          <div className="h-[84px] w-[72px] shrink-0">
            <AnimeHero2DRig
              wardrobe={wardrobe}
              action={emote}
              showPedestal
              className="h-full w-full"
            />
          </div>
          {petId !== 'pet_none' && (
            <div className="-ml-3 mb-1 h-11 w-11 shrink-0">
              <AnimePet2DRig
                petId={petId}
                action={emote === 'attack' ? 'attack' : emote === 'victory' ? 'victory' : 'idle'}
                className="h-full w-full"
              />
            </div>
          )}
        </div>

        {/* Middle: Student Name + Diamonds + 5 Equipped Labels + Tab Hint */}
        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="truncate font-display text-sm font-black text-foreground sm:text-base">
              {studentName}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-violet-500/35 bg-violet-500/15 px-2.5 py-0.5 text-xs font-black text-violet-700 dark:text-violet-200">
              💎 {diamonds.toLocaleString('vi-VN')}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {gearChips.map((chip, idx) => (
              <span
                key={idx}
                className="inline-flex max-w-[175px] items-center gap-1 truncate rounded-lg border border-border/70 bg-muted/60 px-2 py-0.5 text-[11px] font-bold text-foreground/90"
              >
                <span className="shrink-0">{chip.icon}</span>
                <span className="truncate">{chip.label}</span>
              </span>
            ))}
          </div>

          <p className="truncate text-[11px] font-medium text-muted-foreground">
            {TAB_HINTS[activeTab]}
          </p>
        </div>
      </div>

      {/* Right: Quick Emotes + Wardrobe Shop Button */}
      <div className="flex shrink-0 flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setEmote('greet')}
          className={cn(
            'inline-flex items-center gap-1 rounded-xl border border-border bg-muted/60 px-2.5 py-1.5 text-xs font-extrabold text-foreground transition hover:border-primary/50 hover:bg-muted',
            emote === 'greet' && 'border-cyan-500 bg-cyan-500/15 text-cyan-700 dark:text-cyan-200'
          )}
        >
          👋 Vẫy tay
        </button>
        <button
          type="button"
          onClick={() => setEmote('attack')}
          className={cn(
            'inline-flex items-center gap-1 rounded-xl border border-border bg-muted/60 px-2.5 py-1.5 text-xs font-extrabold text-foreground transition hover:border-primary/50 hover:bg-muted',
            emote === 'attack' && 'border-rose-500 bg-rose-500/15 text-rose-700 dark:text-rose-200'
          )}
        >
          ⚔️ Tung chiêu
        </button>
        <button
          type="button"
          onClick={onOpenWardrobe}
          className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 px-3.5 py-1.5 text-xs font-black text-slate-950 shadow-sm transition hover:brightness-105"
        >
          <Sparkles className="h-3.5 w-3.5" />
          Phòng Thay Đồ &amp; Shop
        </button>
      </div>
    </section>
  );
}
