import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Minimize2, Sparkles, X } from 'lucide-react';
import AnimeHero2DRig, { type AnimeHeroAction } from './AnimeHero2DRig';
import type { StudentWardrobeState } from '@/lib/wardrobeCatalog';
import { resolveHeroAuraColor } from '@/lib/wardrobeStudioAssets';
import { cn } from '@/lib/utils';

export type CompanionTabId =
  | 'home'
  | 'student'
  | 'theory'
  | 'game'
  | 'tools'
  | 'mathverse'
  | 'forum'
  | 'admin';

export interface CompanionAvatar3DProps {
  activeTab: CompanionTabId;
  wardrobe?: StudentWardrobeState | null;
  hidden?: boolean;
  onOpenWardrobe?: () => void;
}

type CompanionEmote = 'idle' | 'wave' | 'cheer' | 'strike';

const TAB_GUIDES: Record<
  CompanionTabId,
  { shortHint: string; title: string; detail: string }
> = {
  home: {
    shortHint: 'Chào em! Bấm vào mình để xem hướng dẫn nhé!',
    title: 'Trang chủ Học viện',
    detail:
      'Em có thể thử giải nhanh KaTeX, lật thẻ Lý thuyết 3D hoặc bấm "Đăng nhập Học sinh" để vào lớp học ngay!',
  },
  student: {
    shortHint: 'Xem Video +10 XP & +5 💎 mỗi bài!',
    title: 'Cổng Học sinh',
    detail:
      'Chọn lớp Cơ bản hoặc Nâng cao để xem Video 60fps, mở Infographic công thức và nhận Kim Cương mua trang phục!',
  },
  theory: {
    shortHint: 'Chẩn đoán Lý thuyết 3 màu cực nhanh!',
    title: 'Phòng Lý thuyết',
    detail:
      'Làm bài kiểm tra ngắn theo từng chương để phát hiện lỗ hổng kiến thức và xem ngay Video vá kiến thức tức thì.',
  },
  game: {
    shortHint: 'Vượt 4 Ải 3D để săn Kim Cương 💎!',
    title: 'Đấu trường 3D RPG',
    detail:
      'Chọn hệ Anh hùng, vượt 3 Ải tiền tuyến để khiêu chiến Trùm Cuối ở Ải 4 và dùng Kim Cương mở khóa giáp huyền thoại!',
  },
  tools: {
    shortHint: 'Vẽ hình GeoGebra & tính toán nhanh!',
    title: 'Công cụ Toán học',
    detail:
      'Sử dụng GeoGebra 2D/3D và máy tính mô phỏng ngay trên trình duyệt để kiểm tra bài tập trực quan.',
  },
  mathverse: {
    shortHint: 'Khám phá 35 kỳ quan Hình học 3D!',
    title: 'Vũ trụ MathVerse 3D',
    detail:
      'Xoay, phóng to và quan sát trực tiếp các khối đa diện, hình không gian 3D sống động.',
  },
  forum: {
    shortHint: 'Hỏi bài khó & dán ảnh Ctrl+V tại đây!',
    title: 'Diễn đàn Hỏi bài',
    detail:
      'Đăng câu hỏi kèm ảnh chụp bài làm (Ctrl+V) hoặc #hashtag để Thầy Tùng và bạn bè hỗ trợ giải đáp.',
  },
  admin: {
    shortHint: 'Bảng điều khiển dành cho Giáo viên!',
    title: 'Khu vực Giáo viên',
    detail:
      'Quản lý học liệu, học sinh, mở khóa giới tính nhân vật, chấm hỏi đáp và theo dõi tiến độ lớp học.',
  },
};

export function CompanionAvatar3D({
  activeTab,
  wardrobe,
  hidden = false,
  onOpenWardrobe,
}: CompanionAvatar3DProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);
  const [emote, setEmote] = useState<CompanionEmote>('idle');

  useEffect(() => {
    if (emote === 'idle') return;
    const t = window.setTimeout(() => setEmote('idle'), 1100);
    return () => window.clearTimeout(t);
  }, [emote]);

  if (hidden) return null;

  const auraColor = resolveHeroAuraColor(wardrobe);
  const guide = TAB_GUIDES[activeTab] || TAB_GUIDES.home;
  const rigAction: AnimeHeroAction =
    emote === 'wave' ? 'greet' : emote === 'cheer' ? 'victory' : emote === 'strike' ? 'attack' : 'idle';

  if (collapsed) {
    return (
      <div className="fixed bottom-4 right-4 z-40">
        <button
          type="button"
          onClick={() => setCollapsed(false)}
          aria-label="Mở Trợ lý Anime 2D"
          title="Mở Trợ lý Anime 2D"
          style={{ boxShadow: `0 6px 20px -4px ${auraColor}` }}
          className="group relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border-2 border-amber-300/80 bg-[#090E1C] p-0.5 transition hover:scale-105"
        >
          <AnimeHero2DRig
            wardrobe={wardrobe}
            action="idle"
            compact
            className="h-full w-full"
          />
        </button>
      </div>
    );
  }

  return (
    <div
      data-testid="companion-avatar-3d"
      className="fixed bottom-4 right-4 z-40 flex max-w-[calc(100vw-2rem)] flex-col items-end gap-2"
    >
      {/* Interactive Panel when opened */}
      <AnimatePresence>
        {panelOpen && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.94 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="w-[290px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl border-2 border-amber-400/50 bg-[#091224]/95 p-3.5 text-white shadow-2xl backdrop-blur-md sm:w-[320px]"
          >
            <div className="flex items-start justify-between gap-2 border-b border-white/10 pb-2">
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-xs font-black text-amber-300">
                  <Sparkles className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{guide.title}</span>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  onClick={() => {
                    setPanelOpen(false);
                    setCollapsed(true);
                  }}
                  aria-label="Thu gọn Trợ lý"
                  title="Thu gọn"
                  className="rounded-lg p-1 text-slate-300 hover:bg-white/10 hover:text-white"
                >
                  <Minimize2 className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setPanelOpen(false)}
                  aria-label="Đóng bảng hướng dẫn"
                  className="rounded-lg p-1 text-slate-300 hover:bg-white/10 hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <p className="mt-2.5 text-xs leading-relaxed text-slate-200">{guide.detail}</p>

            {/* 3 Animated Emote Buttons */}
            <div className="mt-3 grid grid-cols-3 gap-1.5">
              <button
                type="button"
                onClick={() => setEmote('wave')}
                className={cn(
                  'rounded-xl border border-white/15 bg-white/10 px-2 py-1.5 text-[11px] font-bold text-white transition hover:bg-white/20',
                  emote === 'wave' && 'border-cyan-400 bg-cyan-500/25 text-cyan-200'
                )}
              >
                👋 Vẫy tay
              </button>
              <button
                type="button"
                onClick={() => setEmote('cheer')}
                className={cn(
                  'rounded-xl border border-white/15 bg-white/10 px-2 py-1.5 text-[11px] font-bold text-white transition hover:bg-white/20',
                  emote === 'cheer' && 'border-amber-400 bg-amber-500/25 text-amber-200'
                )}
              >
                🎉 Cổ vũ
              </button>
              <button
                type="button"
                onClick={() => setEmote('strike')}
                className={cn(
                  'rounded-xl border border-white/15 bg-white/10 px-2 py-1.5 text-[11px] font-bold text-white transition hover:bg-white/20',
                  emote === 'strike' && 'border-rose-400 bg-rose-500/25 text-rose-200'
                )}
              >
                ⚔️ Tung chiêu
              </button>
            </div>

            {onOpenWardrobe && (
              <button
                type="button"
                onClick={() => {
                  setPanelOpen(false);
                  onOpenWardrobe();
                }}
                className="mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 px-3 py-2 text-xs font-black text-slate-950 shadow-md transition hover:brightness-105"
              >
                ✨ Mở Phòng Thay Đồ Anime
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Default Compact Floating Character + 1-line Greeting */}
      <div className="flex items-end gap-2">
        {!panelOpen && (
          <button
            type="button"
            onClick={() => setPanelOpen(true)}
            className="hidden max-w-[210px] truncate rounded-2xl border border-amber-400/40 bg-[#091224]/90 px-3 py-1.5 text-left text-[11px] font-bold text-amber-100 shadow-lg backdrop-blur-md transition hover:border-amber-300 sm:block"
          >
            {guide.shortHint}
          </button>
        )}

        <div className="relative">
          <button
            type="button"
            onClick={() => setCollapsed(true)}
            aria-label="Thu gọn Trợ lý 3D"
            title="Thu gọn"
            className="absolute -right-1 -top-1 z-20 flex h-5 w-5 items-center justify-center rounded-full border border-white/25 bg-slate-900 text-[10px] text-slate-300 shadow hover:bg-rose-600 hover:text-white"
          >
            <X className="h-3 w-3" />
          </button>

          <motion.button
            type="button"
            onClick={() => setPanelOpen((v) => !v)}
            aria-label="Mở Trợ lý Anime 2D"
            animate={
              emote === 'wave'
                ? { rotate: [0, -10, 10, -8, 8, 0], y: [0, -4, 0] }
                : emote === 'cheer'
                  ? { y: [0, -14, 0, -10, 0], scale: [1, 1.08, 1] }
                  : emote === 'strike'
                    ? { x: [0, -18, 6, 0], scale: [1, 1.12, 1] }
                    : { y: [0, -4, 0] }
            }
            transition={
              emote === 'idle'
                ? { duration: 2.8, repeat: Infinity, ease: 'easeInOut' }
                : { duration: 0.65, ease: 'easeOut' }
            }
            style={{
              boxShadow: `0 8px 24px -4px ${auraColor}`,
            }}
            className="relative flex h-24 w-20 items-center justify-center overflow-hidden rounded-2xl border-2 border-amber-300/75 bg-[#090E1C] p-0.5 shadow-xl transition hover:border-amber-200 sm:h-28 sm:w-24"
          >
            <AnimeHero2DRig
              wardrobe={wardrobe}
              action={rigAction}
              showPedestal
              className="h-full w-full"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 50% 40%, transparent 55%, rgba(9,14,28,0.6) 100%)',
              }}
            />

            {/* Emote VFX Overlays */}
            {emote === 'wave' && (
              <span className="pointer-events-none absolute right-1 top-1 text-sm drop-shadow">
                ✨
              </span>
            )}
            {emote === 'cheer' && (
              <span className="pointer-events-none absolute inset-x-0 top-1 text-center text-sm drop-shadow">
                ⭐🎉⭐
              </span>
            )}
            {emote === 'strike' && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 animate-ping rounded-2xl border-2"
                style={{ borderColor: auraColor }}
              />
            )}
          </motion.button>
        </div>
      </div>
    </div>
  );
}
