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
import { RoughHighlight } from '@/components/cartoon/RoughHighlight';
import { TealGlassCard, TealReveal } from '@/components/ui/TealGlassPrimitives';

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

const REVIEW_CARDS = [
  {
    num: '01',
    accent: 'bg-[#0F766E]',
    iconBg: 'bg-[#0F766E] text-white shadow-sm',
    btnClass: 'btn-teal-primary',
    btnLabel: 'Tham quan Bảo tàng 3D',
    icon: Box,
    title: 'Kiến Trúc Bảo Tàng Ngôi Sao 3D',
    tag: 'KHÔNG GIAN MỞ',
    lead: 'Bước vào quảng trường xanh mát, em sẽ hóa thân thành nhân vật 3D thân thiện để tự do dạo quanh công trình Bảo tàng Ngôi sao nhiều tầng rực rỡ.',
    detail: 'Mọi góc nhìn đều xoay 360° mượt mà, tạo cảm giác như đang đi tham quan một công viên khoa học ngoài đời thật.',
  },
  {
    num: '02',
    accent: 'bg-[#0D9488]',
    iconBg: 'bg-[#0D9488] text-white shadow-sm',
    btnClass: 'btn-teal-glass',
    btnLabel: 'Khám phá 35 Kỳ Quan',
    icon: Star,
    title: 'Phòng A — 35 Kỳ Quan Toán Học 3D',
    tag: '35 MÔ HÌNH',
    lead: 'Trưng bày 35 mô hình 3D từ hình phẳng, tính đối xứng, khối chóp, hình trụ – nón – cầu cho tới các kỳ quan hình học nổi tiếng.',
    detail: 'Giúp học sinh nhìn thấu cấu tạo không gian thay vì phải tưởng tượng khô khan trên trang giấy phẳng.',
  },
  {
    num: '03',
    accent: 'bg-[#0891B2]',
    iconBg: 'bg-[#0891B2] text-white shadow-sm',
    btnClass: 'btn-teal-glass',
    btnLabel: 'Mở 5 Sa Bàn & 63 Bài học',
    icon: Layers,
    title: 'Phòng B — 5 Sa Bàn & 63 Bài Học',
    tag: '63 CHỦ ĐỀ',
    lead: 'Khám phá 5 Sa Bàn Toán học gắn liền thực tiễn kết hợp thư viện 63 bài học trực quan, mở nhanh bằng nút menu góc trên.',
    detail: 'Rất phù hợp để học sinh ôn nhanh hình dung trực quan trước khi bước vào luyện 4 Ải trong Đấu trường Game.',
  },
  {
    num: '04',
    accent: 'bg-[#047857]',
    iconBg: 'bg-[#047857] text-white shadow-sm',
    btnClass: 'btn-teal-primary',
    btnLabel: 'Trải nghiệm trên trình duyệt',
    icon: MonitorSmartphone,
    title: 'Điều Khiển Mượt Trên PC & Điện Thoại',
    tag: '1x – 4x • NHẢY',
    lead: 'Hỗ trợ đầy đủ phím mũi tên / WASD trên máy tính và bộ nút cảm ứng Chạy, Nhảy, đổi tốc độ 1x → 4x ngay góc phải màn hình.',
    detail: 'Chạy trực tiếp trên trình duyệt web, không cần cài đặt ứng dụng nặng hay đăng nhập phức tạp.',
  },
];

const EXPERIENCE_STEPS = [
  {
    step: '01',
    badgeClass: 'bg-[#0F766E] text-white shadow-sm',
    title: 'Mở toàn màn hình 3D',
    desc: 'Bấm nút "Vào Vũ Trụ 3D MathVerse ngay". Nếu dùng điện thoại, em hãy xoay ngang màn hình để góc nhìn 3D rộng và mượt nhất.',
  },
  {
    step: '02',
    badgeClass: 'bg-[#0D9488] text-white shadow-sm',
    title: 'Di chuyển vào Phòng A & B',
    desc: 'Dùng phím mũi tên hoặc nút cảm ứng góc phải để đi thẳng vào Bảo tàng Ngôi sao, chỉnh tốc độ 2x–4x hoặc bấm Nhảy để di chuyển nhanh.',
  },
  {
    step: '03',
    badgeClass: 'bg-[#0891B2] text-white shadow-sm',
    title: 'Kết hợp luyện tập kiếm XP',
    desc: 'Sau khi tham quan các kỳ quan & sa bàn 3D, em quay lại tab Học sinh & Trò chơi trên Toán Thầy Tùng để làm 4 Ải tích XP & Kim cương!',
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
    <div className="mx-auto max-w-6xl space-y-6 overflow-x-clip pb-8 sm:space-y-8">
      {/* ===================================================================== */}
      {/* TẦNG 1: BANNER TEAL DEEP GLASS (.teal-band-deep)                      */}
      {/* ===================================================================== */}
      <TealReveal>
      <section className="teal-band-deep rounded-2xl p-6 text-white shadow-lg sm:p-8 lg:p-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-teal-100">
              <Box className="h-3.5 w-3.5 text-teal-300" />
              <span>Vũ Trụ Toán Học 3D • Miễn Phí 100%</span>
            </div>

            <div className="space-y-2.5">
              <h1 className="font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-4xl">
                Tùng MathVerse — <RoughHighlight type="underline" color="#F59E0B">Bảo Tàng Toán Học 3D</RoughHighlight>
              </h1>
              <p className="text-sm leading-relaxed text-teal-100/90 sm:text-base">
                Không chỉ nhìn hình vẽ phẳng trên giấy: hãy bước thẳng vào công viên kiến trúc Ngôi sao 3D sống động, điều khiển nhân vật đi dạo qua{' '}
                <strong className="text-white">35 Kỳ Quan Toán học</strong>,{' '}
                <strong className="text-white">5 Sa Bàn Tương Tác</strong> và khám phá{' '}
                <strong className="text-white">63 Bài học trực quan</strong>.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] font-bold text-white">
              <span className="rounded-lg border border-white/20 bg-white/10 px-2.5 py-1">🏛️ Phòng A • 35 Kỳ Quan 3D</span>
              <span className="rounded-lg border border-white/20 bg-white/10 px-2.5 py-1">🗺️ Phòng B • 5 Sa Bàn</span>
              <span className="rounded-lg border border-white/20 bg-white/10 px-2.5 py-1">📚 63 Bài học trực quan</span>
              <span className="rounded-lg border border-white/20 bg-white/10 px-2.5 py-1">⚡ Tốc độ 1x–4x &amp; Nhảy 3D</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 lg:shrink-0 lg:flex-col lg:items-stretch">
            <a
              href={MATHVERSE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-teal-primary inline-flex h-12 items-center justify-center gap-2 rounded-xl px-6 text-sm font-extrabold"
            >
              🚀 Vào Vũ Trụ 3D MathVerse ngay
              <ExternalLink className="h-4 w-4" />
            </a>
            <a
              href="#huong-dan-mathverse"
              className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-4 text-xs font-extrabold text-white backdrop-blur-md transition hover:bg-white/20"
            >
              <Compass className="h-4 w-4 text-teal-300" />
              Xem hướng dẫn tham quan
            </a>
          </div>
        </div>
      </section>
      </TealReveal>

      {/* ===================================================================== */}
      {/* TẦNG 2: KHUNG CAROUSEL KÍNH MỜ TEAL (.teal-glass-panel)               */}
      {/* ===================================================================== */}
      <section
        className="teal-glass-panel overflow-hidden rounded-2xl"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* Carousel Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-teal-500/20 bg-white/60 px-4 py-3 dark:border-teal-400/20 dark:bg-slate-900/60 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="rounded-full bg-[#0D9488] px-3 py-1 text-[11px] font-extrabold text-white shadow-xs">
              {activeSlide.badge}
            </span>
            <span className="hidden text-xs font-semibold text-slate-700 dark:text-slate-200 sm:inline">
              {paused ? 'Đang tạm dừng khi rê chuột' : 'Tự động chuyển ảnh minh họa'}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {/* Dot Indicators */}
            <div className="flex items-center gap-1.5" role="tablist" aria-label="Chọn ảnh MathVerse">
              {MATHVERSE_SLIDES.map((s, idx) => (
                <button
                  key={s.badge}
                  type="button"
                  role="tab"
                  aria-selected={idx === slideIdx}
                  aria-label={`Xem ảnh ${idx + 1}: ${s.alt}`}
                  onClick={() => setSlideIdx(idx)}
                  className={`h-2.5 rounded-full transition-all ${
                    idx === slideIdx
                      ? 'w-7 bg-[#0D9488] shadow-xs'
                      : 'w-2.5 bg-slate-300 hover:bg-slate-400 dark:bg-slate-600 dark:hover:bg-slate-500'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Ảnh MathVerse trước"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-teal-500/25 bg-white/80 text-slate-800 transition hover:bg-teal-50 dark:border-teal-400/25 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Ảnh MathVerse tiếp theo"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-teal-500/25 bg-white/80 text-slate-800 transition hover:bg-teal-50 dark:border-teal-400/25 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Main 16:9 Slide Viewport */}
        <div className="relative bg-slate-950">
          <a
            href={MATHVERSE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="relative block aspect-[16/9] max-h-[460px] w-full overflow-hidden"
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={activeSlide.src}
                src={activeSlide.src}
                alt={activeSlide.alt}
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.99 }}
                transition={{ duration: 0.5, ease: 'easeInOut' }}
                className="h-full w-full object-cover"
              />
            </AnimatePresence>

            <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 bg-gradient-to-t from-slate-950/95 via-slate-950/65 to-transparent px-4 pb-4 pt-10 text-white sm:px-6">
              <div className="min-w-0 flex-1 text-xs font-bold leading-snug sm:text-sm">
                <span className="line-clamp-2 text-slate-100">{activeSlide.caption}</span>
              </div>
              <span className="btn-teal-primary inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-extrabold">
                Mở 3D <ExternalLink className="h-3.5 w-3.5" />
              </span>
            </div>
          </a>
        </div>

        {/* Thumbnail Strip */}
        <div className="grid grid-cols-3 gap-2.5 border-t border-teal-500/20 bg-white/60 p-3 dark:border-teal-400/20 dark:bg-slate-900/60 sm:gap-3 sm:p-4">
          {MATHVERSE_SLIDES.map((s, idx) => (
            <button
              key={s.badge}
              type="button"
              onClick={() => setSlideIdx(idx)}
              className={`relative overflow-hidden rounded-xl border-2 transition ${
                idx === slideIdx
                  ? 'border-[#0D9488] shadow-sm'
                  : 'border-teal-500/20 opacity-70 hover:opacity-100 dark:border-teal-400/20'
              }`}
            >
              <img src={s.src} alt={s.alt} className="aspect-[16/9] w-full object-cover" />
            </button>
          ))}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* TẦNG 3: BÀI REVIEW CHI TIẾT & 4 THẺ ĐIỂM NỔI BẬT (TealGlassCard)      */}
      {/* ===================================================================== */}
      <section className="space-y-5">
        <div className="unified-action-ribbon flex flex-wrap items-end justify-between gap-3 rounded-2xl p-4">
          <div className="min-w-0 flex-1 space-y-1.5">
            <span className="btn-teal-primary inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider shadow-xs">
              <Sparkles className="h-3.5 w-3.5" /> Review Chi Tiết • Tùng MathVerse
            </span>
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-foreground dark:text-white sm:text-3xl">
              Có gì hấp dẫn bên trong Vũ Trụ Toán Học 3D?
            </h2>
          </div>
          <a
            href={MATHVERSE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-teal-primary inline-flex h-10 shrink-0 items-center gap-1.5 rounded-xl px-4 text-xs font-extrabold"
          >
            Trải nghiệm trực tiếp <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="grid gap-4 sm:gap-5 md:grid-cols-2">
          {REVIEW_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <TealGlassCard
                key={card.title}
                className="flex flex-col justify-between overflow-hidden rounded-2xl p-0"
              >
                <div className={`h-1.5 w-full shrink-0 ${card.accent}`} />
                <div className="flex flex-1 flex-col justify-between gap-4 p-5 sm:p-6">
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${card.iconBg}`}>
                          <Icon className="h-5 w-5" />
                        </span>
                        <h3 className="font-display text-base font-extrabold leading-snug text-foreground dark:text-white">
                          <span className="mr-1.5 text-teal-700 dark:text-teal-300">{card.num}.</span>
                          {card.title}
                        </h3>
                      </div>
                      <span className="shrink-0 rounded-full border border-teal-500/25 bg-teal-50/80 px-2.5 py-0.5 text-[10px] font-black text-teal-900 dark:border-teal-400/25 dark:bg-teal-950/60 dark:text-teal-200">
                        {card.tag}
                      </span>
                    </div>
                    <p className="text-sm font-medium leading-relaxed text-slate-800 dark:text-slate-100">
                      {card.lead}
                    </p>
                    <p className="text-xs font-medium leading-relaxed text-slate-600 dark:text-slate-300">
                      {card.detail}
                    </p>
                  </div>
                  <div className="pt-1">
                    <a
                      href={MATHVERSE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${card.btnClass} inline-flex h-9 items-center gap-1.5 rounded-xl px-4 text-xs font-extrabold`}
                    >
                      {card.btnLabel} <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </TealGlassCard>
            );
          })}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* TẦNG 4: HƯỚNG DẪN THAM QUAN 3 BƯỚC (.teal-glass-card)                 */}
      {/* ===================================================================== */}
      <section
        id="huong-dan-mathverse"
        className="teal-glass-card candy-comic-card rounded-2xl p-5 sm:p-7"
      >
        <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-teal-700 dark:text-teal-300">
          <Navigation className="h-4 w-4" /> Hướng dẫn tham quan nhanh
        </div>
        <h2 className="font-display mt-1.5 text-xl font-extrabold text-foreground dark:text-white sm:text-2xl">
          3 Bước Khám Phá MathVerse Hiệu Quả Nhất
        </h2>

        <div className="mt-5 grid gap-4 sm:gap-5 md:grid-cols-3">
          {EXPERIENCE_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-xl border border-teal-500/20 bg-white/75 p-5 dark:border-teal-400/20 dark:bg-slate-900/75"
            >
              <span className={`font-display inline-flex h-9 w-9 items-center justify-center rounded-lg text-xs font-black ${item.badgeClass}`}>
                {item.step}
              </span>
              <h3 className="font-display mt-3 text-base font-extrabold text-foreground dark:text-white">
                {item.title}
              </h3>
              <p className="mt-1.5 text-xs font-medium leading-relaxed text-slate-600 dark:text-slate-300">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* TẦNG 5: KHỐI CTA DEEP TEAL CUỐI TRANG (.teal-band-deep)               */}
      {/* ===================================================================== */}
      <TealReveal>
      <section className="teal-band-deep flex flex-wrap items-center justify-between gap-5 rounded-2xl p-6 text-white shadow-lg sm:p-8">
        <div className="min-w-0 flex-1 space-y-1">
          <div className="text-xs font-extrabold uppercase tracking-wider text-teal-200">
            Sẵn sàng khám phá thế giới Toán học 3D?
          </div>
          <h3 className="font-display break-words text-xl font-extrabold text-white sm:text-2xl">
            Truy cập ngay:{' '}
            <span className="break-all underline decoration-teal-300 underline-offset-4">
              dttung210.github.io/tungmathverse
            </span>
          </h3>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2.5">
          <a
            href={MATHVERSE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-teal-primary inline-flex h-11 items-center gap-2 rounded-xl px-5 text-sm font-extrabold"
          >
            Mở MathVerse 3D <ExternalLink className="h-4 w-4" />
          </a>
          {onGoGame && (
            <Button
              size="lg"
              variant="outline"
              className="h-11 rounded-xl border border-white/25 bg-white/10 px-4 text-xs font-extrabold text-white backdrop-blur-xs hover:bg-white/20 hover:text-white"
              onClick={onGoGame}
            >
              <Gamepad2 className="mr-1.5 h-4 w-4" /> Về Đấu trường Trò chơi
            </Button>
          )}
          {onGoStudent && (
            <Button
              size="lg"
              variant="outline"
              className="h-11 rounded-xl border border-white/25 bg-white/10 px-4 text-xs font-extrabold text-white backdrop-blur-xs hover:bg-white/20 hover:text-white"
              onClick={onGoStudent}
            >
              Vào lớp học <ArrowRight className="ml-1.5 h-4 w-4" />
            </Button>
          )}
        </div>
      </section>
      </TealReveal>
    </div>
  );
}
