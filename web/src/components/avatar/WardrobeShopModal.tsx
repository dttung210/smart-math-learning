import { lazy, Suspense, useEffect, useMemo, useState } from 'react';
import { Check, Lock, Sparkles, Swords, X } from 'lucide-react';
import { CartoonHeroAvatar } from './CartoonHeroAvatar';
import type { HeroStudioAction } from './HeroAvatar3DWebGL';

const HeroAvatar3DWebGL = lazy(() => import('./HeroAvatar3DWebGL'));
import { triggerCartoonBurst } from '@/components/cartoon/CartoonBurstFx';
import { triggerConfettiCelebrate } from '@/components/cartoon/ConfettiCelebrate';
import { CartoonSpringList } from '@/components/cartoon/CartoonSpringList';
import {
  buyWardrobeItem,
  chooseStudentGender,
  equipWardrobeItems,
} from '@/lib/api';
import {
  getCatalogForGender,
  getWardrobeItem,
  type AvatarGender,
  type StudentWardrobeState,
  type WardrobeCategory,
  type WardrobeItem,
} from '@/lib/wardrobeCatalog';
import { getSupercarImageSrc } from '@/lib/wardrobeStudioAssets';
import { cn } from '@/lib/utils';

export interface WardrobeShopModalProps {
  open: boolean;
  onClose: () => void;
  wardrobe: StudentWardrobeState;
  diamonds: number;
  onWardrobeChange: (nextWardrobe: StudentWardrobeState, nextDiamonds?: number) => void;
}

const CATEGORY_TABS: Array<{ id: WardrobeCategory; label: string; emoji: string }> = [
  { id: 'outfit', label: 'Trang Phục', emoji: '✦' },
  { id: 'supercar', label: 'Siêu Xe', emoji: '🏎️' },
  { id: 'pet', label: 'Linh Vật', emoji: '🐾' },
  { id: 'wing', label: 'Cánh Lượn', emoji: '🪽' },
  { id: 'aura', label: 'Hiệu Ứng', emoji: '✨' },
];

// 100% HAND-ILLUSTRATED UNIQUE ANIME OUTFITS ONLY — ZERO RECOLORS! (17 Boy + 20 Girl, incl. 10 Mythic 10k-25k 💎)
const CURATED_OUTFIT_IDS: Record<AvatarGender, string[]> = {
  boy: [
    'outfit_boy_uniform',
    'outfit_boy_neon_jacket',
    'outfit_boy_soccer_math',
    'outfit_boy_geo_spear',
    'outfit_boy_dendro_bow',
    'outfit_boy_silver_armor',
    'outfit_boy_shadow_dual',
    'outfit_boy_frost_staff',
    'outfit_boy_thunder_warrior',
    'outfit_boy_royal_cannon',
    'outfit_boy_abyss_sword',
    'outfit_boy_fire_dragon',
    'outfit_boy_mythic_dragon',
    'outfit_boy_mythic_quantum',
    'outfit_boy_mythic_thunder',
    'outfit_boy_mythic_ocean',
    'outfit_boy_mythic_cosmos',
  ],
  girl: [
    'outfit_girl_uniform',
    'outfit_girl_sporty',
    'outfit_girl_morning_star',
    'outfit_girl_frost_staff',
    'outfit_girl_dendro_bow',
    'outfit_girl_ruby_warrior',
    'outfit_girl_moon_mage',
    'outfit_girl_electro_katana',
    'outfit_girl_jade_mermaid',
    'outfit_girl_geo_spear',
    'outfit_girl_starlight_princess',
    'outfit_girl_royal_sniper',
    'outfit_girl_celestia_dual',
    'outfit_girl_storm_valkyrie',
    'outfit_girl_phoenix_queen',
    'outfit_girl_mythic_phoenix',
    'outfit_girl_mythic_quantum',
    'outfit_girl_mythic_moon',
    'outfit_girl_mythic_seraphim',
    'outfit_girl_mythic_cosmos',
  ],
};

const CURATED_PET_IDS = [
  'pet_none',
  'pet_slime_math',
  'pet_robo_cat',
  'pet_thunder_mouse',
  'pet_flame_lizard',
  'pet_aqua_turtle',
  'pet_phoenix_spirit',
];

const CURATED_AURA_IDS = [
  'aura_none',
  'aura_sakura_petals',
  'aura_frost_crystal',
  'aura_electro_storm',
  'aura_fire_dragon',
  'aura_celestia_runes',
  'aura_galaxy_halo',
];

const TIER_BADGES: Record<
  WardrobeItem['tier'],
  { label: string; stars: string; cls: string; headerGradient: string; borderCls: string }
> = {
  starter: {
    label: '★★★',
    stars: '★★★',
    cls: 'bg-[#355C8C]/80 text-sky-100 border-[#4F86C6]/70',
    headerGradient: 'linear-gradient(135deg, #355C8C 0%, #4F86C6 100%)',
    borderCls: 'border-[#4F86C6]/50',
  },
  pro: {
    label: '★★★★',
    stars: '★★★★',
    cls: 'bg-[#634294]/85 text-purple-100 border-[#9A68D8]/75',
    headerGradient: 'linear-gradient(135deg, #634294 0%, #9A68D8 100%)',
    borderCls: 'border-[#9A68D8]/60',
  },
  legend: {
    label: '★★★★★',
    stars: '★★★★★',
    cls: 'bg-[#A66A1E]/90 text-amber-100 border-[#E8A838]/85',
    headerGradient: 'linear-gradient(135deg, #A66A1E 0%, #E8A838 100%)',
    borderCls: 'border-[#E8A838]/75',
  },
  mythic: {
    label: '✦ THẦN THOẠI',
    stars: '★★★★★★',
    cls: 'bg-gradient-to-r from-[#8B1E2B] to-[#C89B3C] text-amber-50 border-[#FDE047]/90',
    headerGradient: 'linear-gradient(135deg, #8B1E2B 0%, #B91C1C 45%, #C89B3C 100%)',
    borderCls: 'border-[#FDE047]/80',
  },
};

export function WardrobeShopModal({
  open,
  onClose,
  wardrobe,
  diamonds,
  onWardrobeChange,
}: WardrobeShopModalProps) {
  const [activeCategory, setActiveCategory] = useState<WardrobeCategory>('outfit');
  const [pickedGender, setPickedGender] = useState<AvatarGender>(wardrobe.gender ?? 'boy');
  const [previewAction, setPreviewAction] = useState<HeroStudioAction>('idle');
  const [previewSlots, setPreviewSlots] = useState({
    outfitId: wardrobe.outfitId,
    petId: wardrobe.petId || 'pet_slime_math',
    supercarId: wardrobe.supercarId || 'car_none',
    wingId: wardrobe.wingId || 'wing_none',
    auraId: wardrobe.auraId || 'aura_none',
  });
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  useEffect(() => {
    if (!open) return;
    setPickedGender(wardrobe.gender ?? 'boy');
    setPreviewSlots({
      outfitId: wardrobe.outfitId,
      petId: wardrobe.petId || 'pet_slime_math',
      supercarId: wardrobe.supercarId || 'car_none',
      wingId: wardrobe.wingId || 'wing_none',
      auraId: wardrobe.auraId || 'aura_none',
    });
    setFeedback(null);
  }, [open, wardrobe]);

  useEffect(() => {
    if (previewAction === 'idle') return;
    const t = window.setTimeout(() => setPreviewAction('idle'), 1100);
    return () => window.clearTimeout(t);
  }, [previewAction]);

  const effectiveGender: AvatarGender = wardrobe.genderLocked && wardrobe.gender ? wardrobe.gender : pickedGender;
  const needsGenderLock = !wardrobe.genderLocked || !wardrobe.gender;

  const catalogItems = useMemo(() => {
    const allForGender = getCatalogForGender(effectiveGender).filter(
      (item) => item.category === activeCategory
    );
    if (activeCategory === 'outfit') {
      const allowed = CURATED_OUTFIT_IDS[effectiveGender];
      return allowed
        .map((id) => allForGender.find((it) => it.id === id))
        .filter((it): it is WardrobeItem => Boolean(it));
    }
    if (activeCategory === 'pet') {
      return CURATED_PET_IDS
        .map((id) => allForGender.find((it) => it.id === id))
        .filter((it): it is WardrobeItem => Boolean(it));
    }
    if (activeCategory === 'aura') {
      return CURATED_AURA_IDS
        .map((id) => allForGender.find((it) => it.id === id))
        .filter((it): it is WardrobeItem => Boolean(it));
    }
    return allForGender;
  }, [effectiveGender, activeCategory]);

  const activePreviewId =
    activeCategory === 'outfit'
      ? previewSlots.outfitId
      : activeCategory === 'supercar'
        ? previewSlots.supercarId
        : activeCategory === 'pet'
          ? previewSlots.petId
          : activeCategory === 'wing'
            ? previewSlots.wingId
            : previewSlots.auraId;

  const previewItem = getWardrobeItem(activePreviewId) ?? catalogItems[0];
  const ownedSet = useMemo(() => new Set(wardrobe.ownedItems), [wardrobe.ownedItems]);
  const ownedSupercarsCount = useMemo(
    () => wardrobe.ownedItems.filter((id) => id.startsWith('car_') && id !== 'car_none').length,
    [wardrobe.ownedItems]
  );
  const previewSupercarSrc = getSupercarImageSrc(previewSlots.supercarId);
  const equippedBadges = useMemo(() => {
    const outfitItem = getWardrobeItem(previewSlots.outfitId);
    const carItem = getWardrobeItem(previewSlots.supercarId);
    const petItem = getWardrobeItem(previewSlots.petId);
    const wingItem = getWardrobeItem(previewSlots.wingId);
    const auraItem = getWardrobeItem(previewSlots.auraId);
    const hasCar = Boolean(previewSlots.supercarId && previewSlots.supercarId !== 'car_none');
    return [
      {
        slot: 'outfit',
        label: 'Trang phục',
        name: outfitItem?.name || (effectiveGender === 'girl' ? 'Đồng phục Nữ' : 'Đồng phục Nam'),
        color: outfitItem?.color || '#38BDF8',
      },
      {
        slot: hasCar ? 'supercar' : 'pet',
        label: hasCar ? '🏎️ Siêu Xe' : 'Linh vật',
        name: hasCar ? carItem?.name || 'Siêu Xe' : petItem?.name || 'Slime Toán Học',
        color: hasCar ? carItem?.color || '#F59E0B' : petItem?.color || '#38BDF8',
      },
      {
        slot: 'wing',
        label: 'Cánh lượn',
        name: wingItem?.name || 'Không mang cánh',
        color: wingItem?.color || '#D3BC8E',
      },
      {
        slot: 'aura',
        label: 'Hiệu ứng',
        name: auraItem?.name || 'Tắt hiệu ứng',
        color: auraItem?.color || '#94A3B8',
      },
    ];
  }, [effectiveGender, previewSlots]);

  if (!open) return null;

  async function handleConfirmGender() {
    setBusy(true);
    setFeedback(null);
    try {
      const res = await chooseStudentGender(pickedGender);
      onWardrobeChange(res.wardrobe);
      setPreviewSlots({
        outfitId: res.wardrobe.outfitId,
        petId: res.wardrobe.petId || 'pet_slime_math',
        supercarId: res.wardrobe.supercarId || 'car_none',
        wingId: res.wardrobe.wingId || 'wing_none',
        auraId: res.wardrobe.auraId || 'aura_none',
      });
      setPreviewAction('victory');
      triggerCartoonBurst(null, 'candy');
      setFeedback({ type: 'ok', text: `Đã chốt nhân vật ${pickedGender === 'boy' ? 'Nam' : 'Nữ'}!` });
    } catch (err) {
      setFeedback({
        type: 'err',
        text: err instanceof Error ? err.message : 'Không thể chốt giới tính nhân vật.',
      });
    } finally {
      setBusy(false);
    }
  }

  function handleSelectPreview(item: WardrobeItem) {
    setFeedback(null);
    setPreviewAction(
      item.category === 'pet' || item.category === 'supercar'
        ? 'attack'
        : item.category === 'aura'
          ? 'ultimate'
          : 'victory'
    );
    setPreviewSlots((prev) => ({
      ...prev,
      outfitId: item.category === 'outfit' ? item.id : prev.outfitId,
      petId: item.category === 'pet' ? item.id : prev.petId,
      supercarId: item.category === 'supercar' ? item.id : prev.supercarId,
      wingId: item.category === 'wing' ? item.id : prev.wingId,
      auraId: item.category === 'aura' ? item.id : prev.auraId,
    }));
  }

  async function handleEquipOrBuy(item: WardrobeItem) {
    if (needsGenderLock) {
      setFeedback({ type: 'err', text: 'Hãy chốt giới tính Nam/Nữ trước khi mua hoặc mặc đồ!' });
      return;
    }
    const isOwned = ownedSet.has(item.id) || item.price === 0;
    setBusy(true);
    setFeedback(null);
    try {
      if (isOwned) {
        const payload =
          item.category === 'outfit'
            ? { outfitId: item.id }
            : item.category === 'supercar'
              ? { supercarId: item.id }
              : item.category === 'pet'
                ? { petId: item.id, supercarId: 'car_none' }
                : item.category === 'wing'
                  ? { wingId: item.id }
                  : { auraId: item.id };
        const res = await equipWardrobeItems(payload);
        onWardrobeChange(res.wardrobe);
        setPreviewAction('victory');
        setFeedback({ type: 'ok', text: `Đã trang bị: ${item.name}` });
      } else {
        const res = await buyWardrobeItem(item.id);
        onWardrobeChange(res.wardrobe, res.diamonds);
        setPreviewAction('ultimate');
        triggerCartoonBurst(null, 'gold');
        triggerConfettiCelebrate('shop');
        setFeedback({ type: 'ok', text: `Đã mua & trang bị ${item.name} (-${item.price.toLocaleString('vi-VN')} 💎)!` });
      }
    } catch (err) {
      setFeedback({
        type: 'err',
        text: err instanceof Error ? err.message : 'Thao tác thất bại, vui lòng thử lại.',
      });
    } finally {
      setBusy(false);
    }
  }

  const isPreviewOwned = previewItem ? ownedSet.has(previewItem.id) || previewItem.price === 0 : false;
  const isPreviewEquipped = previewItem
    ? (previewItem.category === 'outfit' && wardrobe.outfitId === previewItem.id) ||
      (previewItem.category === 'supercar' && (wardrobe.supercarId || 'car_none') === previewItem.id) ||
      (previewItem.category === 'pet' && (wardrobe.petId || 'pet_slime_math') === previewItem.id && (wardrobe.supercarId || 'car_none') === 'car_none') ||
      (previewItem.category === 'wing' && (wardrobe.wingId || 'wing_none') === previewItem.id) ||
      (previewItem.category === 'aura' && (wardrobe.auraId || 'aura_none') === previewItem.id)
    : false;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-2.5 backdrop-blur-sm sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Phòng Thay Đồ & Cửa Hàng Thời Trang"
    >
      <div className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-[#D3BC8E]/70 bg-gradient-to-b from-[#0E1528] via-[#131C35] to-[#0B1020] text-[#ECE5D8] shadow-[0_24px_80px_rgba(0,0,0,0.8)]">
        {/* Celestia Header */}
        <div className="flex items-center justify-between gap-3 border-b border-[#D3BC8E]/30 bg-[#0B1122]/95 px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#D3BC8E]/55 bg-[#D3BC8E]/15 text-base font-black text-[#D3BC8E]">
              ✦
            </span>
            <div className="min-w-0">
              <h2 className="font-display truncate text-sm font-black tracking-wide text-[#ECE5D8] sm:text-base">
                ✦ Kho Trang Bị &amp; Nhân Vật Teyvat
              </h2>
              <p className="truncate text-[11px] font-semibold text-[#D3BC8E]/85">
                Phòng Thay Đồ Celestia • Chuẩn Độ Hiếm ★★★ / ★★★★ / ★★★★★
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full border border-[#D3BC8E]/60 bg-[#1B2746] px-3 py-1 text-xs font-black text-[#ECE5D8]">
              💎 {diamonds.toLocaleString('vi-VN')}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng Phòng Thay Đồ"
              className="rounded-full border border-[#D3BC8E]/40 bg-white/5 p-1.5 text-[#ECE5D8] transition hover:bg-[#D3BC8E]/20"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5">
          {/* 1-Time Gender Selection Banner */}
          {needsGenderLock ? (
            <div className="mb-5 rounded-2xl border-2 border-amber-400/50 bg-amber-500/10 p-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="flex items-center gap-2 text-sm font-black text-amber-300">
                    <span>👦👧 Chọn Giới Tính Nhân Vật (1 Lần Duy Nhất)</span>
                  </div>
                  <p className="mt-1 text-xs font-semibold text-amber-100/90">
                    Chỉ chọn 1 lần duy nhất — sau khi chốt cần Giáo viên mở khóa mới đổi được.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setPickedGender('boy');
                      setPreviewSlots((p) => ({ ...p, outfitId: 'outfit_boy_uniform' }));
                    }}
                    className={cn(
                      'inline-flex items-center gap-1.5 rounded-xl border-2 px-3.5 py-2 text-xs font-black transition',
                      pickedGender === 'boy'
                        ? 'border-cyan-400 bg-cyan-500/25 text-cyan-100'
                        : 'border-white/15 bg-white/5 text-slate-300 hover:bg-white/10'
                    )}
                  >
                    👦 Nam
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setPickedGender('girl');
                      setPreviewSlots((p) => ({ ...p, outfitId: 'outfit_girl_uniform' }));
                    }}
                    className={cn(
                      'inline-flex items-center gap-1.5 rounded-xl border-2 px-3.5 py-2 text-xs font-black transition',
                      pickedGender === 'girl'
                        ? 'border-rose-400 bg-rose-500/25 text-rose-100'
                        : 'border-white/15 bg-white/5 text-slate-300 hover:bg-white/10'
                    )}
                  >
                    👧 Nữ
                  </button>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => void handleConfirmGender()}
                    className="inline-flex items-center gap-1.5 rounded-xl border-b-[3px] border-amber-700 bg-gradient-to-r from-amber-400 to-orange-500 px-4 py-2 text-xs font-black text-slate-950 shadow-md transition hover:brightness-105 active:translate-y-[1px] disabled:opacity-60"
                  >
                    <Check className="h-4 w-4" />
                    Chốt Nhân Vật
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-teal-400/25 bg-white/5 px-3.5 py-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-teal-200">
                <Lock className="h-3.5 w-3.5 text-amber-300" />
                Nhân vật đã chốt: {wardrobe.gender === 'girl' ? '👧 Nữ (Đã khóa)' : '👦 Nam (Đã khóa)'}
              </span>
              <span className="text-[11px] font-medium text-slate-300">
                Liên hệ Giáo viên nếu cần mở khóa đổi giới tính
              </span>
            </div>
          )}

          {feedback && (
            <div
              className={cn(
                'mb-4 rounded-xl border px-3.5 py-2 text-xs font-bold',
                feedback.type === 'ok'
                  ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200'
                  : 'border-rose-400/40 bg-rose-500/15 text-rose-200'
              )}
            >
              {feedback.text}
            </div>
          )}

          {/* 2-Column Stage + Shop */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Left: Live Celestia Anime Stage */}
            <div className="flex flex-col items-center justify-between rounded-2xl border border-[#D3BC8E]/35 bg-gradient-to-b from-[#15203B]/90 to-[#0B1020] p-4 lg:col-span-5">
              <div className="flex w-full items-center justify-between text-[11px] font-bold text-[#D3BC8E]">
                <span>✦ Sân khấu Celestia</span>
                <button
                  type="button"
                  onClick={() => setPreviewAction((a) => (a === 'attack' ? 'ultimate' : 'attack'))}
                  className="inline-flex items-center gap-1 rounded-full border border-[#D3BC8E]/60 bg-[#ECE5D8] px-3 py-1 text-[11px] font-black text-[#2B303A] shadow transition hover:brightness-95"
                >
                  <Swords className="h-3.5 w-3.5 text-[#A66A1E]" />
                  ⚔️ Thử tung chiêu
                </button>
              </div>

              <div className="my-2.5 relative h-[280px] w-full overflow-hidden rounded-2xl border border-teal-400/25 bg-[#06131A]/85 sm:h-[320px]">
                <Suspense
                  fallback={
                    <div className="flex h-full w-full items-center justify-center">
                      <CartoonHeroAvatar
                        gender={effectiveGender}
                        outfitId={previewSlots.outfitId}
                        auraId={previewSlots.auraId}
                        action={previewAction === 'greet' ? 'victory' : previewAction}
                        size={180}
                      />
                    </div>
                  }
                >
                  <HeroAvatar3DWebGL
                    gender={effectiveGender}
                    outfitId={previewSlots.outfitId}
                    petId={previewSupercarSrc ? 'pet_none' : previewSlots.petId}
                    wingId={previewSlots.wingId}
                    auraId={previewSlots.auraId}
                    action={previewAction}
                    className="h-full w-full"
                  />
                </Suspense>
                {previewSupercarSrc && (
                  <img
                    src={previewSupercarSrc}
                    alt="Siêu Xe 2D Anime"
                    className="pointer-events-none absolute bottom-7 right-2 z-20 h-24 w-auto max-w-[54%] object-contain drop-shadow-[0_10px_22px_rgba(251,191,36,0.55)]"
                  />
                )}
                <div className="pointer-events-none absolute inset-x-0 bottom-2 flex justify-center px-2">
                  <span className="truncate rounded-full border border-white/15 bg-slate-950/75 px-3 py-0.5 text-[10px] font-bold text-teal-100 backdrop-blur-sm">
                    ✨ 37 Trang phục Anime (10 Thần Thoại) • 10 Siêu Xe 2D • 10 Cánh Lượn!
                  </span>
                </div>
              </div>

              {/* 4 Equipped Gear Badges */}
              <div className="mb-2.5 grid w-full grid-cols-2 gap-1.5">
                {equippedBadges.map((b) => (
                  <div
                    key={b.slot}
                    className="flex min-w-0 items-center gap-1.5 rounded-lg border border-white/10 bg-slate-950/55 px-2 py-1 text-[10px]"
                  >
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full ring-1 ring-white/30"
                      style={{ backgroundColor: b.color }}
                    />
                    <span className="shrink-0 font-bold text-slate-400">{b.label}:</span>
                    <span className="truncate font-extrabold text-white">{b.name}</span>
                  </div>
                ))}
              </div>

              {previewItem && (
                <div className="w-full space-y-2 rounded-xl border border-white/10 bg-slate-950/60 p-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-xs font-black text-white">{previewItem.name}</span>
                    <span
                      className={cn(
                        'shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-extrabold',
                        TIER_BADGES[previewItem.tier].cls
                      )}
                    >
                      {TIER_BADGES[previewItem.tier].label}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-300">{previewItem.description}</p>
                  {previewItem.specialEffect && (
                    <div className="inline-flex items-center gap-1 rounded-lg border border-amber-400/40 bg-amber-500/15 px-2.5 py-1 text-[10px] font-extrabold text-amber-200">
                      <Sparkles className="h-3 w-3 shrink-0 text-amber-300" />
                      <span>Hiệu ứng: {previewItem.specialEffect}</span>
                    </div>
                  )}
                  <button
                    type="button"
                    disabled={busy || isPreviewEquipped}
                    onClick={() => void handleEquipOrBuy(previewItem)}
                    className={cn(
                      'flex w-full items-center justify-center gap-1.5 rounded-full border border-[#D3BC8E]/60 px-4 py-2 text-xs font-black transition active:translate-y-[1px] disabled:cursor-not-allowed disabled:opacity-60',
                      isPreviewEquipped
                        ? 'bg-emerald-600/30 text-emerald-200 border-emerald-400/50'
                        : 'bg-[#ECE5D8] text-[#2B303A] shadow-md hover:brightness-95'
                    )}
                  >
                    {isPreviewEquipped ? (
                      <>
                        <Check className="h-4 w-4" /> Đang trang bị
                      </>
                    ) : isPreviewOwned ? (
                      <>
                        <span className="text-[#A66A1E]">◆</span> Trang bị ngay
                      </>
                    ) : (
                      <>
                        <span className="text-[#A66A1E]">◆</span> Mở khóa {previewItem.price} 💎
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>

            {/* Right: 6 Celestia Category Tabs & Rarity Cards */}
            <div className="flex flex-col lg:col-span-7">
              <div className="mb-3 flex flex-wrap gap-1.5">
                {CATEGORY_TABS.map((tab) => {
                  const active = activeCategory === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveCategory(tab.id)}
                      className={cn(
                        'inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-extrabold transition',
                        active
                          ? 'border-[#D3BC8E] bg-[#ECE5D8] text-[#2B303A] shadow'
                          : 'border-[#D3BC8E]/30 bg-[#1B2746]/70 text-[#ECE5D8] hover:border-[#D3BC8E]/70'
                      )}
                    >
                      <span className={active ? 'text-[#A66A1E]' : 'text-[#D3BC8E]'}>{tab.emoji}</span>
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {activeCategory === 'supercar' && (
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-400/45 bg-gradient-to-r from-[#8B1E2B]/40 via-[#1B2746]/80 to-[#C89B3C]/30 px-3.5 py-2 text-xs">
                  <span className="font-black text-amber-200">
                    🏎️ Bộ Sưu Tập Siêu Xe 2D Anime: {ownedSupercarsCount} / 10 Siêu Xe
                  </span>
                  <span className="text-[11px] font-bold text-emerald-300">
                    Thay Pet phóng Tên Lửa • +10 💎/câu đúng • Đỗ cạnh Avatar BXH!
                  </span>
                </div>
              )}

              <CartoonSpringList
                key={activeCategory}
                className="grid max-h-[460px] grid-cols-1 gap-3 overflow-y-auto pr-1.5 sm:grid-cols-2"
              >
                {catalogItems.map((item) => {
                  const isOwned = ownedSet.has(item.id) || item.price === 0;
                  const isSelected = activePreviewId === item.id;
                  const isEquipped =
                    (item.category === 'outfit' && wardrobe.outfitId === item.id) ||
                    (item.category === 'supercar' && (wardrobe.supercarId || 'car_none') === item.id) ||
                    (item.category === 'pet' && (wardrobe.petId || 'pet_slime_math') === item.id && (wardrobe.supercarId || 'car_none') === 'car_none') ||
                    (item.category === 'wing' && (wardrobe.wingId || 'wing_none') === item.id) ||
                    (item.category === 'aura' && (wardrobe.auraId || 'aura_none') === item.id);
                  const tierMeta = TIER_BADGES[item.tier];
                  const carThumb = item.category === 'supercar' ? getSupercarImageSrc(item.id) : null;

                  return (
                    <div
                      key={item.id}
                      onClick={() => handleSelectPreview(item)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleSelectPreview(item);
                        }
                      }}
                      className={cn(
                        'flex min-h-[150px] cursor-pointer flex-col justify-between overflow-hidden rounded-xl border bg-[#111930]/95 transition',
                        isSelected
                          ? 'border-[#D3BC8E] ring-2 ring-[#D3BC8E]/40 shadow-lg'
                          : `${tierMeta.borderCls} hover:border-[#D3BC8E]/75`
                      )}
                    >
                      <div>
                        {/* Genshin Rarity Header Strip */}
                        <div
                          className="flex items-center justify-between gap-2 px-3 py-2 text-white"
                          style={{ background: tierMeta.headerGradient }}
                        >
                          <div className="flex min-w-0 items-center gap-2">
                            <span
                              className="h-4 w-4 shrink-0 rounded-full ring-2 ring-white/50"
                              style={{ background: `linear-gradient(135deg, ${item.color}, ${item.accent})` }}
                            />
                            <span className="truncate text-xs font-black drop-shadow-sm">{item.name}</span>
                          </div>
                          <span className="shrink-0 text-[10px] font-black tracking-tight text-amber-100 drop-shadow">
                            {tierMeta.stars}
                          </span>
                        </div>
                        <div className="px-3 pt-2">
                          {carThumb && (
                            <div className="mb-2 flex h-20 items-center justify-center rounded-lg border border-white/10 bg-slate-950/70 p-1.5">
                              <img
                                src={carThumb}
                                alt={item.name}
                                className="max-h-full w-auto object-contain drop-shadow-[0_4px_12px_rgba(251,191,36,0.45)]"
                                loading="lazy"
                              />
                            </div>
                          )}
                          {isEquipped && (
                            <span className="mb-1 inline-block rounded-full bg-emerald-500/25 px-2 py-0.5 text-[10px] font-black text-emerald-200">
                              ✓ Đang trang bị
                            </span>
                          )}
                          <p className="text-[11px] text-[#ECE5D8]/80">{item.description}</p>
                          {item.specialEffect && (
                            <div className="mt-1.5 inline-flex items-center gap-1 rounded-md border border-[#D3BC8E]/40 bg-[#D3BC8E]/10 px-2 py-0.5 text-[10px] font-bold text-[#D3BC8E]">
                              ✦ {item.specialEffect}
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="mt-3 flex items-center justify-between gap-2 px-3 pb-2.5">
                        <span
                          className={cn(
                            'rounded-full border px-2 py-0.5 text-[10px] font-extrabold',
                            tierMeta.cls
                          )}
                        >
                          {item.price === 0 ? 'Miễn phí' : `${item.price} 💎`}
                        </span>
                        <button
                          type="button"
                          disabled={busy || isEquipped}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSelectPreview(item);
                            void handleEquipOrBuy(item);
                          }}
                          className={cn(
                            'rounded-full px-3 py-1 text-[11px] font-black transition disabled:opacity-50',
                            isEquipped
                              ? 'bg-emerald-500/20 text-emerald-200'
                              : 'bg-[#ECE5D8] text-[#2B303A] hover:brightness-95'
                          )}
                        >
                          {isEquipped ? 'Đang mặc' : isOwned ? '◆ Mặc' : `◆ ${item.price} 💎`}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </CartoonSpringList>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
