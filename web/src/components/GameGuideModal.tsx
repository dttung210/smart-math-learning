import { BookOpen, CheckCircle2, Flame, Gem, Heart, Shield, Sparkles, Swords, Trophy, X, Zap } from 'lucide-react';

interface GameGuideModalProps {
  open: boolean;
  onClose: () => void;
}

export function GameGuideModal({ open, onClose }: GameGuideModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Sổ tay hướng dẫn chơi Siêu Trò Chơi Toán Học"
    >
      <div className="max-h-[88vh] w-full max-w-3xl overflow-hidden rounded-3xl border-2 border-teal-400/70 bg-white shadow-2xl dark:border-teal-400/60 dark:bg-[#162033]">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 bg-gradient-to-r from-teal-700 via-emerald-700 to-indigo-700 px-5 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/15">
              <BookOpen className="h-5 w-5 text-amber-300" />
            </span>
            <div>
              <h2 className="text-base font-extrabold sm:text-lg">
                Sổ Tay Hướng Dẫn — Vương Quốc Toán Học (4 Ải Liên Hoàn)
              </h2>
              <p className="text-xs font-medium text-teal-100">
                Vượt lần lượt Ải 1 → Ải 2 → Ải 3 → Ải 4 Đại Boss để nhận Huy Chương Vàng &amp; Đổi Quà
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng hướng dẫn chơi"
            className="rounded-xl bg-white/15 p-2 text-white transition hover:bg-white/25"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="max-h-[70vh] space-y-5 overflow-y-auto p-5 text-slate-800 dark:text-slate-100">
          {/* Vòng lặp liên kết 3 bước */}
          <div className="rounded-2xl border-2 border-indigo-300/80 bg-indigo-50 p-4 dark:border-indigo-500/60 dark:bg-[#1E293B]">
            <div className="mb-2.5 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
              <Sparkles className="h-4 w-4 text-amber-500" />
              Luật Khóa / Mở 4 Ải Bắt Buộc Trong Mỗi Chương
            </div>
            <div className="grid gap-2.5 sm:grid-cols-2">
              <div className="rounded-xl border border-teal-300 bg-white p-3 dark:border-teal-500/50 dark:bg-[#0F172A]">
                <div className="text-xs font-extrabold text-teal-700 dark:text-teal-300">Ải 1 • Khai Phá Lý Thuyết — 3 Phút (Mở sẵn)</div>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  Ghép <strong>8 cặp thẻ lý thuyết (chia 2 đợt, mỗi đợt 4 cặp)</strong> + <strong>8 câu Đúng/Sai</strong> trong 3 phút → Thưởng <strong>+30 XP, +10 💎</strong> &amp; mở <strong>Ải 2</strong>.
                </p>
              </div>
              <div className="rounded-xl border border-amber-300 bg-white p-3 dark:border-amber-500/50 dark:bg-[#0F172A]">
                <div className="text-xs font-extrabold text-amber-700 dark:text-amber-300">Ải 2 • Đường Đua Tia Chớp — 3 Phút (Mở sau Ải 1)</div>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  <strong>18 câu</strong> trộn Trắc nghiệm &amp; Đúng/Sai trong <strong>3 phút (180s)</strong>, đúng chuỗi 3 câu <strong>+5s</strong> → Thưởng <strong>+40 XP, +15 💎</strong> &amp; mở <strong>Ải 3</strong>.
                </p>
              </div>
              <div className="rounded-xl border border-sky-300 bg-white p-3 dark:border-sky-500/50 dark:bg-[#0F172A]">
                <div className="text-xs font-extrabold text-sky-700 dark:text-sky-300">Ải 3 • Tháp Thử Thách 3 Tim — 3 Phút (Mở sau Ải 2)</div>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  Leo <strong>10 tầng</strong> tháp tăng dần độ khó trong 3 phút với 3 tim → Thưởng <strong>+50 XP, +20 💎</strong> &amp; <strong>🗝️ Khóa Boss</strong> mở <strong>Ải 4</strong>.
                </p>
              </div>
              <div className="rounded-xl border border-rose-300 bg-white p-3 dark:border-rose-500/50 dark:bg-[#0F172A]">
                <div className="text-xs font-extrabold text-rose-700 dark:text-rose-300">Ải 4 • Đại Chiến Boss Chương — 3 Phút (Mở sau Ải 3)</div>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  <strong>12 câu</strong> tổng hợp 3 dạng trong 3 phút → Hạ Boss nhận <strong>+100 XP, +40 💎 &amp; 🏅 Huy Chương Chương</strong>!
                </p>
              </div>
            </div>
          </div>

          {/* Cách Kiếm Sao (⭐) & Quy Đổi Điểm */}
          <div className="rounded-2xl border-2 border-yellow-400/90 bg-yellow-50 p-4 dark:border-yellow-500/60 dark:bg-yellow-950/30">
            <div className="mb-2 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-900 dark:text-yellow-300">
              ⭐ Làm Sao Để Kiếm Sao (TỔNG SAO)?
            </div>
            <p className="text-xs font-medium leading-relaxed text-slate-700 dark:text-slate-200">
              Học sinh nhận tối đa <strong>3 Sao (⭐⭐⭐)</strong> cho mỗi Chương khi hoàn thành <strong>Đấu trường Chặng Lần 1</strong> hoặc <strong>Hạ gục Boss Ải 4</strong> của chương đó:
            </p>
            <div className="mt-2.5 grid gap-2 sm:grid-cols-3">
              <div className="rounded-xl border border-amber-300 bg-white p-2.5 text-xs dark:border-amber-600/50 dark:bg-[#0F172A]">
                <div className="font-extrabold text-amber-600">⭐ 1 Sao</div>
                <p className="mt-0.5 text-slate-600 dark:text-slate-300">Đạt từ <strong>50% – 79%</strong> số câu đúng.</p>
              </div>
              <div className="rounded-xl border border-amber-400 bg-white p-2.5 text-xs dark:border-amber-500/60 dark:bg-[#0F172A]">
                <div className="font-extrabold text-amber-600">⭐⭐ 2 Sao</div>
                <p className="mt-0.5 text-slate-600 dark:text-slate-300">Đạt từ <strong>80% – 99%</strong> số câu đúng.</p>
              </div>
              <div className="rounded-xl border border-yellow-500 bg-white p-2.5 text-xs dark:border-yellow-400/70 dark:bg-[#0F172A]">
                <div className="font-extrabold text-amber-600">⭐⭐⭐ 3 Sao (Hoàn hảo)</div>
                <p className="mt-0.5 text-slate-600 dark:text-slate-300">Đạt <strong>100%</strong> hoặc hạ Boss Ải 4 còn nguyên 3 Tim!</p>
              </div>
            </div>
          </div>

          {/* Cách mở khóa 3 Cấp độ Tân Binh -> Cao Thủ -> Huyền Thoại */}
          <div className="rounded-2xl border-2 border-amber-400/80 bg-amber-50 p-4 dark:border-amber-500/60 dark:bg-amber-950/30">
            <div className="mb-2.5 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-900 dark:text-amber-300">
              <Trophy className="h-4 w-4 text-amber-500" />
              Cách Mở Khóa 3 Cấp Độ Thử Thách Trong Mỗi Chương
            </div>
            <div className="grid gap-2.5 sm:grid-cols-3">
              <div className="rounded-xl border border-emerald-300 bg-white p-3 dark:border-emerald-600/60 dark:bg-[#0F172A]">
                <div className="text-xs font-extrabold text-emerald-700 dark:text-emerald-300">1. 🌱 Cấp 1: Tân Binh</div>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  <strong>Mở sẵn</strong> cho mọi chương. Vượt lần lượt Ải 1 → Ải 4 và <strong>hạ gục Boss Ải 4</strong> để nhận Huy chương Vàng &amp; mở khóa Cấp 2.
                </p>
              </div>
              <div className="rounded-xl border border-sky-300 bg-white p-3 dark:border-sky-600/60 dark:bg-[#0F172A]">
                <div className="text-xs font-extrabold text-sky-700 dark:text-sky-300">2. ⚡ Cấp 2: Cao Thủ</div>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  <strong>Điều kiện mở:</strong> Hạ Boss Ải 4 ở Cấp 1 Tân Binh. Câu hỏi nâng độ khó (Trung bình &amp; Khó), thưởng thêm <strong>+40 XP, +20 💎</strong> ở Ải 4.
                </p>
              </div>
              <div className="rounded-xl border border-rose-300 bg-white p-3 dark:border-rose-600/60 dark:bg-[#0F172A]">
                <div className="text-xs font-extrabold text-rose-700 dark:text-rose-300">3. 🔥 Cấp 3: Huyền Thoại</div>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  <strong>Điều kiện mở:</strong> Hạ Boss Ải 4 ở Cấp 2 Cao Thủ. Thưởng lớn <strong>+80 XP, +35 💎</strong> và trao <strong>👑 Vương Miện Chương</strong>!
                </p>
              </div>
            </div>
          </div>

          {/* Luật Đấu Boss Đúng / Sai */}
          <div className="grid gap-3.5 sm:grid-cols-2">
            <div className="rounded-2xl border-2 border-emerald-400/80 bg-emerald-50 p-4 dark:border-emerald-500/60 dark:bg-emerald-950/35">
              <div className="flex items-center gap-2 text-sm font-extrabold text-emerald-800 dark:text-emerald-300">
                <Swords className="h-4 w-4" /> Khi em TRẢ LỜI ĐÚNG ở Đấu Boss
              </div>
              <ul className="mt-2 space-y-1.5 text-xs font-medium text-slate-700 dark:text-slate-200">
                <li className="flex items-start gap-1.5">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <span>Chiến Binh phóng <strong>Tia Sét Toán học ⚡</strong> trừ ngay <strong>-15 HP</strong> của Boss.</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <Flame className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange-500" />
                  <span>Đạt chuỗi <strong>Combo ≥ 3 câu đúng</strong> tung đòn <strong>CHÍ MẠNG (CRIT -25 HP!)</strong>.</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <Trophy className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500" />
                  <span>Đưa HP Boss về <strong>0%</strong> sẽ kích hoạt pháo hoa &amp; bật rương thưởng <strong>+25 💎</strong>!</span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border-2 border-rose-400/80 bg-rose-50 p-4 dark:border-rose-500/60 dark:bg-rose-950/35">
              <div className="flex items-center gap-2 text-sm font-extrabold text-rose-800 dark:text-rose-300">
                <Heart className="h-4 w-4 fill-rose-500 text-rose-500" /> Khi em TRẢ LỜI SAI ở Đấu Boss
              </div>
              <ul className="mt-2 space-y-1.5 text-xs font-medium text-slate-700 dark:text-slate-200">
                <li className="flex items-start gap-1.5">
                  <Zap className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-500" />
                  <span>Boss sẽ phản đòn phóng <strong>Cầu Lửa 🔥</strong> làm Chiến Binh mất <strong>-1 Tim ❤️</strong>.</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <BookOpen className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-600 dark:text-sky-400" />
                  <span>Hiện ngay <strong>Bí kíp lời giải KaTeX</strong> để em nắm chắc lỗi sai trước câu tiếp theo.</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <Shield className="mt-0.5 h-3.5 w-3.5 shrink-0 text-indigo-500" />
                  <span>Có thể dùng <strong>Kim cương 💎</strong> kích hoạt <strong>Khiên Bảo Vệ</strong>, <strong>Hồi 1 Tim</strong>, <strong>Chí Mạng x2</strong> hoặc <strong>50/50</strong> để lật ngược tình thế!</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Luật Công bằng & Kim cương */}
          <div className="rounded-2xl border-2 border-amber-400/80 bg-amber-50 p-4 dark:border-amber-500/60 dark:bg-[#1E293B]">
            <div className="flex items-center gap-2 text-sm font-extrabold text-amber-900 dark:text-amber-300">
              <Gem className="h-4 w-4 text-cyan-500" /> Quy tắc Công bằng &amp; Sử dụng Kim cương ảo
            </div>
            <div className="mt-2 grid gap-2 text-xs font-medium text-slate-700 dark:text-slate-200 sm:grid-cols-2">
              <div>
                • <strong>Thăng Cấp Level 1 → 100</strong>: Mỗi <strong>300 XP</strong> lên 1 Level và mở khóa các Bậc Danh Hiệu cao quý.
              </div>
              <div>
                • <strong>Kho Báu Cao Cấp (1.000 – 3.500 💎)</strong>: Khung Avatar từ <strong>1.000 💎</strong> phát <strong>hào quang &amp; ngôi sao lấp lánh</strong>, kèm Nền Hồ Sơ Hoàng Gia, Linh Vật Đồng Hành &amp; Bảo Vật Huyền Thoại!
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end border-t border-slate-200 bg-slate-50 px-5 py-3.5 dark:border-slate-700 dark:bg-[#0F172A]">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-teal-600 px-5 py-2 text-xs font-extrabold text-white shadow hover:bg-teal-500"
          >
            Đã hiểu • Bắt đầu chiến đấu!
          </button>
        </div>
      </div>
    </div>
  );
}
