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
import { resolveEquippedGearBadges } from '@/lib/wardrobeStudioAssets';
import { cn } from '@/lib/utils';

export interface WardrobeShopModalProps {
  open: boolean;
  onClose: () => void;
  wardrobe: StudentWardrobeState;
  diamonds: number;
  onWardrobeChange: (nextWardrobe: StudentWardrobeState, nextDiamonds?: number) => void;
}

const CATEGORY_TABS: Array<{ id: WardrobeCategory; label: string; emoji: string }> = [
  { id: 'outfit', label: 'Nhân vật & Đồ', emoji: '👗' },
  { id: 'hat', label: 'Mũ', emoji: '👑' },
  { id: 'shield', label: 'Khiên', emoji: '🛡️' },
  { id: 'weapon', label: 'Kiếm & Vũ khí', emoji: '⚔️' },
  { id: 'pet', label: 'Linh vật', emoji: '🐾' },
  { id: 'aura', label: 'Hào quang', emoji: '✨' },
];

const TIER_BADGES: Record<WardrobeItem['tier'], { label: string; cls: string }> = {
  starter: { label: 'Cơ bản', cls: 'bg-slate-700/80 text-slate-200 border-slate-500/50' },
  pro: { label: 'Cao cấp', cls: 'bg-cyan-500/20 text-cyan-200 border-cyan-400/50' },
  legend: { label: 'Huyền thoại', cls: 'bg-amber-500/25 text-amber-200 border-amber-400/60' },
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
    hatId: wardrobe.hatId,
    outfitId: wardrobe.outfitId,
    weaponId: wardrobe.weaponId,
    auraId: wardrobe.auraId,
    shieldId: wardrobe.shieldId || 'shield_none',
    petId: wardrobe.petId || 'pet_slime_math',
  });
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  useEffect(() => {
    if (!open) return;
    setPickedGender(wardrobe.gender ?? 'boy');
    setPreviewSlots({
      hatId: wardrobe.hatId,
      outfitId: wardrobe.outfitId,
      weaponId: wardrobe.weaponId,
      auraId: wardrobe.auraId,
      shieldId: wardrobe.shieldId || 'shield_none',
      petId: wardrobe.petId || 'pet_slime_math',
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
    return getCatalogForGender(effectiveGender).filter((item) => item.category === activeCategory);
  }, [effectiveGender, activeCategory]);

  const activePreviewId =
    activeCategory === 'outfit'
      ? previewSlots.outfitId
      : activeCategory === 'hat'
        ? previewSlots.hatId
        : activeCategory === 'shield'
          ? previewSlots.shieldId
          : activeCategory === 'weapon'
            ? previewSlots.weaponId
            : activeCategory === 'pet'
              ? previewSlots.petId
              : previewSlots.auraId;

  const previewItem = getWardrobeItem(activePreviewId) ?? catalogItems[0];
  const ownedSet = useMemo(() => new Set(wardrobe.ownedItems), [wardrobe.ownedItems]);
  const equippedBadges = useMemo(() => {
    const base = resolveEquippedGearBadges({
      gender: effectiveGender,
      hatId: previewSlots.hatId,
      outfitId: previewSlots.outfitId,
      weaponId: previewSlots.weaponId,
      auraId: previewSlots.auraId,
    });
    const shieldItem = getWardrobeItem(previewSlots.shieldId);
    const petItem = getWardrobeItem(previewSlots.petId);
    return [
      ...base,
      {
        slot: 'shield',
        label: 'Khiên',
        name: shieldItem?.name || 'Không cầm khiên',
        color: shieldItem?.color || '#94A3B8',
      },
      {
        slot: 'pet',
        label: 'Linh vật',
        name: petItem?.name || 'Slime Toán Học',
        color: petItem?.color || '#38BDF8',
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
        hatId: res.wardrobe.hatId,
        outfitId: res.wardrobe.outfitId,
        weaponId: res.wardrobe.weaponId,
        auraId: res.wardrobe.auraId,
        shieldId: res.wardrobe.shieldId || 'shield_none',
        petId: res.wardrobe.petId || 'pet_slime_math',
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
      item.category === 'hat'
        ? 'greet'
        : item.category === 'weapon'
          ? 'attack'
          : 'victory'
    );
    setPreviewSlots((prev) => ({
      ...prev,
      hatId: item.category === 'hat' ? item.id : prev.hatId,
      outfitId: item.category === 'outfit' ? item.id : prev.outfitId,
      weaponId: item.category === 'weapon' ? item.id : prev.weaponId,
      auraId: item.category === 'aura' ? item.id : prev.auraId,
      shieldId: item.category === 'shield' ? item.id : prev.shieldId,
      petId: item.category === 'pet' ? item.id : prev.petId,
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
            : item.category === 'hat'
              ? { hatId: item.id }
              : item.category === 'shield'
                ? { shieldId: item.id }
                : item.category === 'weapon'
                  ? { weaponId: item.id }
                  : item.category === 'pet'
                    ? { petId: item.id }
                    : { auraId: item.id };
        const res = await equipWardrobeItems(payload);
        onWardrobeChange(res.wardrobe);
        setPreviewAction('victory');
        setFeedback({ type: 'ok', text: `Đã mặc: ${item.name}` });
      } else {
        const res = await buyWardrobeItem(item.id);
        onWardrobeChange(res.wardrobe, res.diamonds);
        setPreviewAction('ultimate');
        triggerCartoonBurst(null, 'gold');
        triggerConfettiCelebrate('shop');
        setFeedback({ type: 'ok', text: `Đã mua & mặc ${item.name} (-${item.price} 💎)!` });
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
      (previewItem.category === 'hat' && wardrobe.hatId === previewItem.id) ||
      (previewItem.category === 'shield' && (wardrobe.shieldId || 'shield_none') === previewItem.id) ||
      (previewItem.category === 'weapon' && wardrobe.weaponId === previewItem.id) ||
      (previewItem.category === 'pet' && (wardrobe.petId || 'pet_slime_math') === previewItem.id) ||
      (previewItem.category === 'aura' && wardrobe.auraId === previewItem.id)
    : false;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-2.5 backdrop-blur-sm sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Phòng Thay Đồ & Cửa Hàng Thời Trang"
    >
      <div className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border-2 border-teal-400/40 bg-[#081A24] text-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-[#06131A] px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-500/20 text-lg ring-1 ring-amber-400/40">
              ✨
            </span>
            <div className="min-w-0">
              <h2 className="font-display truncate text-sm font-black text-white sm:text-base">
                Phòng Thay Đồ &amp; Cửa Hàng Kim Cương
              </h2>
              <p className="truncate text-[11px] font-semibold text-teal-200/80">
                Tùy biến nhân vật hoạt hình chuẩn THCS &amp; vung vũ khí chiến đấu
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full border border-violet-400/50 bg-violet-500/20 px-3 py-1 text-xs font-black text-violet-100">
              💎 {diamonds.toLocaleString('vi-VN')}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng Phòng Thay Đồ"
              className="rounded-xl border border-white/15 bg-white/10 p-1.5 text-slate-200 transition hover:bg-white/20 hover:text-white"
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
            {/* Left: Live Cartoon Avatar Stage */}
            <div className="flex flex-col items-center justify-between rounded-2xl border border-teal-400/25 bg-gradient-to-b from-[#0C2736] to-[#06131A] p-4 lg:col-span-5">
              <div className="flex w-full items-center justify-between text-[11px] font-bold text-teal-200">
                <span>Sân khấu Anime 2D</span>
                <button
                  type="button"
                  onClick={() => setPreviewAction((a) => (a === 'attack' ? 'ultimate' : 'attack'))}
                  className="inline-flex items-center gap-1 rounded-lg border border-amber-400/40 bg-amber-500/20 px-2.5 py-1 text-[11px] font-extrabold text-amber-200 transition hover:bg-amber-500/30"
                >
                  <Swords className="h-3.5 w-3.5" />
                  ⚔️ Thử tung chiêu
                </button>
              </div>

              <div className="my-2.5 relative h-[280px] w-full overflow-hidden rounded-2xl border border-teal-400/25 bg-[#06131A]/85 sm:h-[320px]">
                <Suspense
                  fallback={
                    <div className="flex h-full w-full items-center justify-center">
                      <CartoonHeroAvatar
                        gender={effectiveGender}
                        hatId={previewSlots.hatId}
                        outfitId={previewSlots.outfitId}
                        weaponId={previewSlots.weaponId}
                        auraId={previewSlots.auraId}
                        action={previewAction === 'greet' ? 'victory' : previewAction}
                        size={180}
                      />
                    </div>
                  }
                >
                  <HeroAvatar3DWebGL
                    gender={effectiveGender}
                    hatId={previewSlots.hatId}
                    outfitId={previewSlots.outfitId}
                    weaponId={previewSlots.weaponId}
                    auraId={previewSlots.auraId}
                    shieldId={previewSlots.shieldId}
                    petId={previewSlots.petId}
                    action={previewAction}
                    className="h-full w-full"
                  />
                </Suspense>
                <div className="pointer-events-none absolute inset-x-0 bottom-2 flex justify-center px-2">
                  <span className="truncate rounded-full border border-white/15 bg-slate-950/75 px-3 py-0.5 text-[10px] font-bold text-teal-100 backdrop-blur-sm">
                    ✨ Đổi Giáp / Váy / Mũ / Vũ Khí / Cánh — Nhân vật Anime thay đổi chi tiết ngay lập tức!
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
                      'flex w-full items-center justify-center gap-1.5 rounded-xl border-b-[3px] px-4 py-2 text-xs font-black transition active:translate-y-[1px] disabled:cursor-not-allowed disabled:opacity-60',
                      isPreviewEquipped
                        ? 'border-emerald-700 bg-emerald-600/30 text-emerald-200'
                        : isPreviewOwned
                          ? 'border-cyan-700 bg-gradient-to-r from-cyan-500 to-teal-500 text-slate-950 hover:brightness-110'
                          : 'border-amber-700 bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 hover:brightness-110'
                    )}
                  >
                    {isPreviewEquipped ? (
                      <>
                        <Check className="h-4 w-4" /> Đang mặc
                      </>
                    ) : isPreviewOwned ? (
                      <>
                        <Sparkles className="h-4 w-4" /> Mặc ngay
                      </>
                    ) : (
                      <>Mua bằng {previewItem.price} 💎</>
                    )}
                  </button>
                </div>
              )}
            </div>

            {/* Right: 4 Category Tabs & Filtered Catalog */}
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
                        'inline-flex items-center gap-1.5 rounded-xl border-2 border-b-[3px] px-3 py-1.5 text-xs font-extrabold transition active:translate-y-[1px]',
                        active
                          ? 'border-amber-500 border-b-amber-700 bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950'
                          : 'border-white/15 bg-white/5 text-slate-200 hover:bg-white/10'
                      )}
                    >
                      <span>{tab.emoji}</span>
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <CartoonSpringList
                key={activeCategory}
                className="grid max-h-[370px] grid-cols-1 gap-2.5 overflow-y-auto pr-1 sm:grid-cols-2"
              >
                {catalogItems.map((item) => {
                  const isOwned = ownedSet.has(item.id) || item.price === 0;
                  const isSelected = activePreviewId === item.id;
                  const isEquipped =
                    (item.category === 'outfit' && wardrobe.outfitId === item.id) ||
                    (item.category === 'hat' && wardrobe.hatId === item.id) ||
                    (item.category === 'shield' && (wardrobe.shieldId || 'shield_none') === item.id) ||
                    (item.category === 'weapon' && wardrobe.weaponId === item.id) ||
                    (item.category === 'pet' && (wardrobe.petId || 'pet_slime_math') === item.id) ||
                    (item.category === 'aura' && wardrobe.auraId === item.id);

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
                        'flex cursor-pointer flex-col justify-between rounded-xl border-2 p-3 transition',
                        isSelected
                          ? 'border-cyan-400 bg-cyan-500/15 shadow-md'
                          : 'border-white/10 bg-white/5 hover:border-white/25 hover:bg-white/10'
                      )}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span
                              className="h-5 w-5 shrink-0 rounded-full ring-2 ring-white/30"
                              style={{ background: `linear-gradient(135deg, ${item.color}, ${item.accent})` }}
                            />
                            <span className="text-xs font-black text-white">{item.name}</span>
                          </div>
                          {isEquipped && (
                            <span className="shrink-0 rounded-full bg-emerald-500/25 px-2 py-0.5 text-[10px] font-black text-emerald-200">
                              Đang mặc
                            </span>
                          )}
                        </div>
                        <p className="mt-1.5 text-[11px] text-slate-300">{item.description}</p>
                        {item.specialEffect && (
                          <div className="mt-1.5 inline-flex items-center gap-1 rounded-md border border-amber-400/35 bg-amber-500/15 px-2 py-0.5 text-[10px] font-bold text-amber-200">
                            ✨ {item.specialEffect}
                          </div>
                        )}
                      </div>

                      <div className="mt-3 flex items-center justify-between gap-2">
                        <span
                          className={cn(
                            'rounded-full border px-2 py-0.5 text-[10px] font-extrabold',
                            TIER_BADGES[item.tier].cls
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
                            'rounded-lg px-2.5 py-1 text-[11px] font-black transition disabled:opacity-50',
                            isEquipped
                              ? 'bg-emerald-500/20 text-emerald-200'
                              : isOwned
                                ? 'bg-cyan-500/25 text-cyan-100 hover:bg-cyan-500/40'
                                : 'bg-amber-400 text-slate-950 hover:bg-amber-300'
                          )}
                        >
                          {isEquipped ? 'Đang mặc' : isOwned ? 'Mặc' : `Mua ${item.price} 💎`}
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
