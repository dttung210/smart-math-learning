import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Box,
  ChevronLeft,
  ChevronRight,
  Compass,
  ExternalLink,
  Gamepad2,
  Layers,
  MonitorSmartphone,
  Navigation,
  Sparkles,
  Star,
} from 'lucide-react';
import mathverseHeroUrl from '@/assets/mathverse-hero.jpg';
import mathverseParkUrl from '@/assets/mathverse-park.jpg';
import mathverseGalleryUrl from '@/assets/mathverse-gallery.jpg';
import { Button } from '@/components/ui/button';
import { LiquidMorphOrb } from '@/components/ui/nexus-primitives';

const MATHVERSE_URL = 'https://dttung210.github.io/tungmathverse/';

const MATHVERSE_SLIDES = [
  {
    src: mathverseHeroUrl,
    alt: 'Bảo tàng Ngôi Sao 3D Tùng MathVerse',
    badge: '1/3 • Bảo Tàng Ngôi Sao 3D',
    caption: 'Quảng trường chính dẫn vào Phòng A (35 Kỳ Quan) & Phòng B (5 Sa Bàn)',
  },
  {
    src: mathverseParkUrl,
    alt: 'Công viên Toán học 3D — Vòng Đu Quay & Kéo Co Tri Thức',
    badge: '2/3 • Công Viên & Kéo Co Tri Thức',
    caption: 'Vòng đu quay khổng lồ, Robot hướng dẫn & Đấu trường Kéo Co Tri Thức ngoài trời',
  },
  {
    src: mathverseGalleryUrl,
    alt: 'Phòng Trưng Bày 3D — GPS Giao 3 Mặt Cầu, Trung Tâm Bayes & Phòng Tích Phân',
    badge: '3/3 • Phòng Trưng Bày 3D Tương Tác',
    caption: 'Khám phá trực quan 63 bài học từ Lớp 6 đến Lớp 12: GPS 3 Mặt Cầu, Bayes, Tích Phân',
  },
];

export function MathVerseView({
  onGoGame,
  onGoStudent,
}: {
  onGoGame?: () => void;
  onGoStudent?: () => void;
}) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % MATHVERSE_SLIDES.length);
    }, 3800);
    return () => window.clearInterval(timer);
  }, [paused]);

  const activeSlide = MATHVERSE_SLIDES[slideIdx];
  const goPrev = () => setSlideIdx((prev) => (prev - 1 + MATHVERSE_SLIDES.length) % MATHVERSE_SLIDES.length);
  const goNext = () => setSlideIdx((prev) => (prev + 1) % MATHVERSE_SLIDES.length);
  return (
    <div className="mx-auto max-w-6xl space-y-6 overflow-x-clip pb-6 sm:space-y-8">
      {/* ===================================================================== */}
      {/* TẦNG 1: HERO SHOWCASE VŨ TRỤ TOÁN HỌC 3D (CYBER-NEON PORTAL)         */}
      {/* ===================================================================== */}
      <section className="nexus-featured-card relative overflow-hidden rounded-[2rem] border-2 border-emerald-400/50 bg-gradient-to-br from-[#060b16] via-[#071c1f] to-[#062426] p-5 text-white shadow-[0_26px_64px_-20px_rgba(6,78,59,0.72),0_0_32px_rgba(16,185,129,0.22)] ring-1 ring-emerald-300/35 sm:p-8 lg:p-10 dark:bg-[#070b14]/90 dark:shadow-[0_0_28px_rgba(16,185,129,0.22)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/90 to-transparent"
        />
        <div aria-hidden="true" className="math-grid-bg pointer-events-none absolute inset-0 opacity-60" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 -bottom-24 h-72 w-72 rounded-full bg-emerald-400/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-1/4 -top-24 h-60 w-60 rounded-full bg-cyan-400/20 blur-3xl"
        />
        <LiquidMorphOrb size="lg" className="absolute -right-16 -top-16 opacity-65" />

        <div className="relative grid items-center gap-7 lg:grid-cols-12 lg:gap-9">
          {/* Left copy + CTA */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-5 lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border-2 border-emerald-400/55 bg-emerald-500/15 px-3.5 py-1 text-xs font-extrabold text-emerald-200 shadow-[0_0_16px_rgba(16,185,129,0.28)] backdrop-blur-sm">
              <Box className="h-3.5 w-3.5 text-cyan-300" />
              <span>VŨ TRỤ TOÁN HỌC 3D • MIỄN PHÍ 100%</span>
            </div>

            <div className="space-y-3">
              <h1 className="text-3xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-[2.8rem]">
                Tùng MathVerse —{' '}
                <span className="bg-gradient-to-r from-emerald-300 via-cyan-200 to-amber-300 bg-clip-text text-transparent">
                  Bảo Tàng Toán Học 3D
                </span>
              </h1>
              <p className="text-sm leading-relaxed text-emerald-50/85 sm:text-base">
                Không chỉ nhìn hình vẽ phẳng trên giấy: hãy bước thẳng vào công viên kiến trúc Ngôi sao 3D sống động, điều khiển nhân vật đi dạo qua <strong className="text-white">35 Kỳ Quan Toán học</strong>, <strong className="text-white">5 Sa Bàn Tương Tác</strong> và khám phá <strong className="text-white">63 Bài học trực quan</strong>!
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={MATHVERSE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-2xl border-2 border-emerald-200/85 bg-gradient-to-r from-emerald-300 via-cyan-300 to-amber-300 px-6 text-sm font-black text-slate-950 shadow-[0_6px_0_#047857,0_0_26px_rgba(16,185,129,0.55)] transition-all duration-200 hover:-translate-y-1 hover:brightness-105 hover:shadow-[0_9px_0_#047857,0_0_34px_rgba(34,211,238,0.68)] active:translate-y-0.5 active:shadow-[0_2px_0_#047857]"
              >
                🚀 Vào Vũ Trụ 3D MathVerse ngay
                <ExternalLink className="h-4 w-4" />
              </a>
              <a
                href="#huong-dan-mathverse"
                className="inline-flex h-12 items-center gap-1.5 rounded-2xl border-2 border-cyan-400/45 bg-cyan-500/10 px-4 text-xs font-extrabold text-white shadow-[0_0_16px_rgba(34,211,238,0.18)] backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-cyan-300/80 hover:bg-cyan-400/20 hover:shadow-[0_0_22px_rgba(34,211,238,0.35)]"
              >
                <Compass className="h-4 w-4 text-cyan-300" />
                Xem hướng dẫn tham quan
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] font-bold text-emerald-50/90">
              <span className="rounded-xl border border-emerald-400/40 bg-[#070b14]/70 px-2.5 py-1 shadow-[0_0_12px_rgba(16,185,129,0.18)] backdrop-blur-xs">🏛️ Phòng A • 35 Kỳ Quan 3D</span>
              <span className="rounded-xl border border-cyan-400/40 bg-[#070b14]/70 px-2.5 py-1 shadow-[0_0_12px_rgba(34,211,238,0.18)] backdrop-blur-xs">🗺️ Phòng B • 5 Sa Bàn</span>
              <span className="rounded-xl border border-emerald-400/40 bg-[#070b14]/70 px-2.5 py-1 shadow-[0_0_12px_rgba(16,185,129,0.18)] backdrop-blur-xs">📚 63 Bài học trực quan</span>
              <span className="rounded-xl border border-cyan-400/40 bg-[#070b14]/70 px-2.5 py-1 shadow-[0_0_12px_rgba(34,211,238,0.18)] backdrop-blur-xs">⚡ Tốc độ 1x–4x &amp; Nhảy 3D</span>
            </div>
          </motion.div>

          {/* Right 3D Auto-Play Carousel Showcase (3 real MathVerse screenshots) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, delay: 0.05 }}
            className="space-y-2.5 lg:col-span-6"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div className="group relative overflow-hidden rounded-3xl border-2 border-emerald-400/75 bg-[#070b14] shadow-[0_20px_50px_-14px_rgba(16,185,129,0.45),0_0_24px_rgba(34,211,238,0.22)]">
              <a
                href={MATHVERSE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="relative block aspect-[16/9] w-full overflow-hidden"
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeSlide.src}
                    src={activeSlide.src}
                    alt={activeSlide.alt}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.55, ease: 'easeInOut' }}
                    className="h-full w-full object-cover"
                  />
                </AnimatePresence>

                <div className="absolute left-3 top-3 rounded-full border border-emerald-300/50 bg-slate-950/80 px-3 py-1 text-[11px] font-extrabold text-emerald-200 backdrop-blur-md">
                  {activeSlide.badge}
                </div>

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-slate-950/95 via-slate-950/65 to-transparent px-4 pb-3 pt-8 text-white">
                  <div className="min-w-0 text-xs font-bold leading-snug">
                    <span className="line-clamp-2 text-slate-100">{activeSlide.caption}</span>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-gradient-to-r from-amber-300 to-yellow-400 px-3 py-1 text-[11px] font-black text-slate-950 shadow">
                    Mở 3D <ExternalLink className="h-3 w-3" />
                  </span>
                </div>
              </a>

              {/* Prev / Next Carousel Buttons */}
              <button
                type="button"
                onClick={goPrev}
                aria-label="Ảnh MathVerse trước"
                className="absolute left-2.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-emerald-300/40 bg-slate-950/75 text-white backdrop-blur-md transition hover:scale-105 hover:bg-emerald-900"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Ảnh MathVerse tiếp theo"
                className="absolute right-2.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-emerald-300/40 bg-slate-950/75 text-white backdrop-blur-md transition hover:scale-105 hover:bg-emerald-900"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Thumbnail Strip + Auto-play Status */}
            <div className="flex items-center justify-between gap-2">
              <div className="grid flex-1 grid-cols-3 gap-2">
                {MATHVERSE_SLIDES.map((s, idx) => (
                  <button
                    key={s.badge}
                    type="button"
                    onClick={() => setSlideIdx(idx)}
                    className={`relative overflow-hidden rounded-xl border-2 transition ${
                      idx === slideIdx
                        ? 'border-emerald-300 shadow-[0_0_16px_-2px_rgba(52,211,153,0.75)]'
                        : 'border-white/20 opacity-65 hover:opacity-100'
                    }`}
                  >
                    <img src={s.src} alt={s.alt} className="aspect-[16/9] w-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* TẦNG 2: BÀI REVIEW CHI TIẾT 4 ĐIỂM NỔI BẬT (EMERALD-CYAN CYBER BENTO) */}
      {/* ===================================================================== */}
      <section className="space-y-6 rounded-[2rem] border-2 border-emerald-500/45 bg-gradient-to-br from-emerald-50/90 via-white/95 to-cyan-50/80 p-5 shadow-[0_18px_40px_-18px_rgba(16,185,129,0.28)] sm:p-7 dark:border-emerald-400/45 dark:bg-[#070b14]/90 dark:from-[#070b14]/95 dark:via-[#071520]/92 dark:to-[#071c22]/90 dark:shadow-[0_0_28px_rgba(16,185,129,0.2)]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="min-w-0 flex-1">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/50 bg-gradient-to-r from-emerald-600 to-cyan-600 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white shadow-[0_0_16px_rgba(16,185,129,0.3)]">
              <Sparkles className="h-3.5 w-3.5" /> Review Chi Tiết • Tùng MathVerse
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              Có gì hấp dẫn bên trong Vũ Trụ Toán Học 3D?
            </h2>
          </div>
          <span className="shrink-0 text-xs font-bold text-emerald-800 dark:text-emerald-300">
            Thiết kế riêng cho học sinh THCS yêu thích khám phá trực quan
          </span>
        </div>

        <div className="grid gap-4 sm:gap-5 md:grid-cols-2">
          {/* Card 1 */}
          <div className="vision-card-hover overflow-hidden rounded-3xl border-2 border-emerald-500/65 bg-white/96 shadow-md transition-all hover:shadow-[0_14px_30px_-10px_rgba(16,185,129,0.35)] dark:border-emerald-400/55 dark:bg-[#070b14]/90 dark:shadow-[0_0_20px_rgba(16,185,129,0.16)] dark:hover:border-emerald-300/80 dark:hover:shadow-[0_0_28px_rgba(16,185,129,0.3)]">
            <div className="flex items-center justify-between gap-3 bg-gradient-to-r from-emerald-600 to-teal-600 px-5 py-3.5 text-white">
              <div className="flex min-w-0 items-center gap-2 text-sm font-extrabold">
                <Box className="h-4 w-4 shrink-0" /> <span className="truncate">1. Kiến Trúc Bảo Tàng Ngôi Sao 3D</span>
              </div>
              <span className="shrink-0 rounded-full bg-black/20 px-2.5 py-0.5 text-[10px] font-black">KHÔNG GIAN MỞ</span>
            </div>
            <div className="space-y-2.5 p-5 sm:p-6">
              <p className="text-sm font-medium leading-relaxed text-slate-800 dark:text-slate-100">
                Bước vào quảng trường xanh mát, em sẽ hóa thân thành nhân vật 3D thân thiện để tự do dạo quanh công trình Bảo tàng Ngôi sao nhiều tầng rực rỡ.
              </p>
              <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                Mọi góc nhìn đều xoay 360° mượt mà, tạo cảm giác như đang đi tham quan một công viên khoa học ngoài đời thật.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="vision-card-hover overflow-hidden rounded-3xl border-2 border-cyan-500/65 bg-white/96 shadow-md transition-all hover:shadow-[0_14px_30px_-10px_rgba(6,182,212,0.35)] dark:border-cyan-400/55 dark:bg-[#070b14]/90 dark:shadow-[0_0_20px_rgba(34,211,238,0.16)] dark:hover:border-cyan-300/80 dark:hover:shadow-[0_0_28px_rgba(34,211,238,0.3)]">
            <div className="flex items-center justify-between gap-3 bg-gradient-to-r from-sky-600 to-cyan-600 px-5 py-3.5 text-white">
              <div className="flex min-w-0 items-center gap-2 text-sm font-extrabold">
                <Star className="h-4 w-4 shrink-0 text-amber-300" /> <span className="truncate">2. Phòng A — 35 Kỳ Quan Toán Học 3D</span>
              </div>
              <span className="shrink-0 rounded-full bg-black/20 px-2.5 py-0.5 text-[10px] font-black">35 MÔ HÌNH</span>
            </div>
            <div className="space-y-2.5 p-5 sm:p-6">
              <p className="text-sm font-medium leading-relaxed text-slate-800 dark:text-slate-100">
                Trưng bày <strong>35 mô hình 3D</strong> từ hình phẳng, tính đối xứng, khối chóp, hình trụ – nón – cầu cho tới các kỳ quan hình học nổi tiếng.
              </p>
              <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                Giúp học sinh nhìn thấu cấu tạo không gian thay vì phải tưởng tượng khô khan trên trang giấy phẳng.
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="vision-card-hover overflow-hidden rounded-3xl border-2 border-amber-500/65 bg-white/96 shadow-md transition-all hover:shadow-[0_14px_30px_-10px_rgba(245,158,11,0.35)] dark:border-amber-400/55 dark:bg-[#070b14]/90 dark:shadow-[0_0_20px_rgba(251,191,36,0.16)] dark:hover:border-amber-300/80 dark:hover:shadow-[0_0_28px_rgba(251,191,36,0.28)]">
            <div className="flex items-center justify-between gap-3 bg-gradient-to-r from-amber-600 to-orange-500 px-5 py-3.5 text-white">
              <div className="flex min-w-0 items-center gap-2 text-sm font-extrabold">
                <Layers className="h-4 w-4 shrink-0" /> <span className="truncate">3. Phòng B — 5 Sa Bàn &amp; 63 Bài Học</span>
              </div>
              <span className="shrink-0 rounded-full bg-black/20 px-2.5 py-0.5 text-[10px] font-black">63 CHỦ ĐỀ</span>
            </div>
            <div className="space-y-2.5 p-5 sm:p-6">
              <p className="text-sm font-medium leading-relaxed text-slate-800 dark:text-slate-100">
                Khám phá <strong>5 Sa Bàn Toán học</strong> gắn liền thực tiễn kết hợp thư viện <strong>63 bài học trực quan</strong>, mở nhanh bằng nút menu góc trên.
              </p>
              <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                Rất phù hợp để học sinh ôn nhanh hình dung trực quan trước khi bước vào luyện 4 Ải trong Đấu trường Game.
              </p>
            </div>
          </div>

          {/* Card 4 */}
          <div className="vision-card-hover overflow-hidden rounded-3xl border-2 border-indigo-500/65 bg-white/96 shadow-md transition-all hover:shadow-[0_14px_30px_-10px_rgba(99,102,241,0.35)] dark:border-indigo-400/55 dark:bg-[#070b14]/90 dark:shadow-[0_0_20px_rgba(129,140,248,0.16)] dark:hover:border-indigo-300/80 dark:hover:shadow-[0_0_28px_rgba(129,140,248,0.28)]">
            <div className="flex items-center justify-between gap-3 bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-3.5 text-white">
              <div className="flex min-w-0 items-center gap-2 text-sm font-extrabold">
                <MonitorSmartphone className="h-4 w-4 shrink-0" /> <span className="truncate">4. Điều Khiển Mượt Trên PC &amp; Điện Thoại</span>
              </div>
              <span className="shrink-0 rounded-full bg-black/20 px-2.5 py-0.5 text-[10px] font-black">1x – 4x • NHẢY</span>
            </div>
            <div className="space-y-2.5 p-5 sm:p-6">
              <p className="text-sm font-medium leading-relaxed text-slate-800 dark:text-slate-100">
                Hỗ trợ đầy đủ <strong>phím mũi tên / WASD</strong> trên máy tính và bộ nút cảm ứng <strong>Chạy, Nhảy, đổi tốc độ 1x → 4x</strong> ngay góc phải màn hình.
              </p>
              <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                Chạy trực tiếp trên trình duyệt web, không cần cài đặt ứng dụng nặng hay đăng nhập phức tạp.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* TẦNG 3: HƯỚNG DẪN THAM QUAN 3 BƯỚC CHO HỌC SINH                       */}
      {/* ===================================================================== */}
      <section
        id="huong-dan-mathverse"
        className="rounded-[2rem] border-2 border-emerald-500/40 bg-white/95 p-5 shadow-lg sm:p-7 dark:border-cyan-400/40 dark:bg-[#070b14]/90 dark:shadow-[0_0_24px_rgba(34,211,238,0.15)]"
      >
        <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-emerald-700 dark:text-cyan-300">
          <Navigation className="h-4 w-4" /> Hướng dẫn tham quan nhanh
        </div>
        <h2 className="mt-1.5 text-xl font-extrabold text-slate-900 sm:text-2xl dark:text-white">
          3 Bước Khám Phá MathVerse Hiệu Quả Nhất
        </h2>

        <div className="mt-5 grid gap-4 sm:gap-5 md:grid-cols-3">
          {[
            {
              step: '01',
              title: 'Mở toàn màn hình 3D',
              desc: 'Bấm nút "Vào Vũ Trụ 3D MathVerse ngay". Nếu dùng điện thoại, em hãy xoay ngang màn hình để góc nhìn 3D rộng và mượt nhất.',
              tone: 'bg-gradient-to-br from-emerald-500 to-cyan-600 text-white shadow-emerald-500/35',
            },
            {
              step: '02',
              title: 'Di chuyển vào Phòng A & B',
              desc: 'Dùng phím mũi tên hoặc nút cảm ứng góc phải để đi thẳng vào Bảo tàng Ngôi sao, chỉnh tốc độ 2x–4x hoặc bấm Nhảy để di chuyển nhanh.',
              tone: 'bg-gradient-to-br from-amber-400 to-orange-500 text-slate-950 shadow-amber-500/35',
            },
            {
              step: '03',
              title: 'Kết hợp luyện tập kiếm XP',
              desc: 'Sau khi tham quan các kỳ quan & sa bàn 3D, em quay lại tab Học sinh & Trò chơi trên Toán Thầy Tùng để làm 4 Ải tích XP & Kim cương!',
              tone: 'bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-indigo-500/35',
            },
          ].map((item) => (
            <div
              key={item.step}
              className="vision-card-hover rounded-2xl border-2 border-emerald-200/90 bg-gradient-to-br from-emerald-50/75 via-white to-cyan-50/45 p-5 shadow-sm hover:border-emerald-400/80 hover:shadow-md dark:border-emerald-500/40 dark:bg-[#070b14]/90 dark:from-[#0a1622]/90 dark:via-[#070b14]/95 dark:to-[#071b22]/90 dark:hover:border-cyan-400/70 dark:hover:shadow-[0_0_20px_rgba(34,211,238,0.2)]"
            >
              <span className={`inline-flex h-9 w-9 items-center justify-center rounded-xl text-xs font-black shadow-md ${item.tone}`}>
                {item.step}
              </span>
              <h3 className="mt-3 text-base font-extrabold text-slate-900 dark:text-white">{item.title}</h3>
              <p className="mt-1.5 text-xs font-medium leading-relaxed text-slate-600 dark:text-slate-300">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* TẦNG 4: BANNER KÊU GỌI THAM QUAN CHÂN TRANG                           */}
      {/* ===================================================================== */}
      <section className="relative flex flex-wrap items-center justify-between gap-5 overflow-hidden rounded-[2rem] border-2 border-emerald-400/55 bg-gradient-to-br from-[#060b16] via-[#071c1f] to-[#062426] p-6 text-white shadow-[0_18px_42px_-16px_rgba(6,78,59,0.65),0_0_26px_rgba(16,185,129,0.22)] sm:p-8 dark:bg-[#070b14]/90 dark:shadow-[0_0_28px_rgba(16,185,129,0.24)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-emerald-300/80 to-transparent"
        />
        <div aria-hidden="true" className="math-grid-bg pointer-events-none absolute inset-0 opacity-45" />
        <div className="relative min-w-0 flex-1 space-y-1">
          <div className="text-xs font-extrabold uppercase tracking-wider text-cyan-300">
            Sẵn sàng khám phá thế giới Toán học 3D?
          </div>
          <h3 className="break-words text-xl font-extrabold text-white sm:text-2xl">
            Truy cập ngay:{' '}
            <span className="break-all underline decoration-emerald-300 underline-offset-4">
              dttung210.github.io/tungmathverse
            </span>
          </h3>
        </div>
        <div className="relative flex shrink-0 flex-wrap items-center gap-2.5">
          <a
            href={MATHVERSE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-2 rounded-2xl border-2 border-emerald-200/85 bg-gradient-to-r from-emerald-300 via-cyan-300 to-amber-300 px-5 text-sm font-black text-slate-950 shadow-[0_5px_0_#047857,0_0_22px_rgba(16,185,129,0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 hover:shadow-[0_7px_0_#047857,0_0_30px_rgba(34,211,238,0.6)] active:translate-y-0.5 active:shadow-[0_2px_0_#047857]"
          >
            Mở MathVerse 3D <ExternalLink className="h-4 w-4" />
          </a>
          {onGoGame && (
            <Button
              size="lg"
              variant="outline"
              className="h-11 rounded-2xl border-2 border-cyan-400/45 bg-cyan-500/10 px-4 text-xs font-extrabold text-white transition hover:-translate-y-0.5 hover:border-cyan-300/80 hover:bg-cyan-400/20 hover:text-white hover:shadow-[0_0_18px_rgba(34,211,238,0.3)]"
              onClick={onGoGame}
            >
              <Gamepad2 className="mr-1.5 h-4 w-4" /> Về Đấu trường Trò chơi
            </Button>
          )}
          {onGoStudent && (
            <Button
              size="lg"
              variant="outline"
              className="h-11 rounded-2xl border-2 border-emerald-400/45 bg-emerald-500/10 px-4 text-xs font-extrabold text-white transition hover:-translate-y-0.5 hover:border-emerald-300/80 hover:bg-emerald-400/20 hover:text-white hover:shadow-[0_0_18px_rgba(16,185,129,0.3)]"
              onClick={onGoStudent}
            >
              Vào lớp học <ArrowRight className="ml-1.5 h-4 w-4" />
            </Button>
          )}
        </div>
      </section>
    </div>
  );
}
