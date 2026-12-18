import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Compass,
  Gamepad2,
  GraduationCap,
  Layers,
  MessageSquareHeart,
  PlayCircle,
  ShieldCheck,
  Sparkles,
  Target,
  Trophy,
} from 'lucide-react';
import brandLogoUrl from '@/assets/brand-logo.jpg';
import { Button } from '@/components/ui/button';
import { MathFormula, RichMathText } from '@/components/MathText';
import { cn } from '@/lib/utils';

interface FormulaExplorerGrade {
  id: string;
  label: string;
  badge: string;
  title: string;
  formula: string;
  note: string;
  formulaColor: string;
  pillColor: string;
}

const EXPLORER_GRADES: FormulaExplorerGrade[] = [
  {
    id: '6',
    label: 'Toán 6',
    badge: 'KNTT • Nền tảng Số & Hình',
    title: 'Số tự nhiên, ƯCLN – BCNN & Phân số',
    formula: '\\text{ƯCLN}(a,b) \\cdot \\text{BCNN}(a,b) = a \\cdot b',
    note: 'Ghi nhớ nhanh: Tích hai số tự nhiên $a \\cdot b$ luôn bằng tích của $\\text{ƯCLN}$ và $\\text{BCNN}$.',
    formulaColor: 'text-sky-200',
    pillColor: 'bg-sky-500/20 text-sky-200 border-sky-400/30',
  },
  {
    id: '7',
    label: 'Toán 7',
    badge: 'KNTT • Tỉ lệ & Tam giác',
    title: 'Tỉ lệ thức, Dãy tỉ số bằng nhau & Tam giác',
    formula: '\\frac{a}{b} = \\frac{c}{d} \\Rightarrow ad = bc',
    note: 'Mở rộng: $\\frac{a}{b} = \\frac{c}{d} = \\frac{a + c}{b + d}$ khi các mẫu khác $0$.',
    formulaColor: 'text-emerald-200',
    pillColor: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/30',
  },
  {
    id: '8',
    label: 'Toán 8',
    badge: 'KNTT • Hằng đẳng thức & Thalès',
    title: '7 Hằng đẳng thức đáng nhớ & Phân thức đại số',
    formula: '(A + B)^2 = A^2 + 2AB + B^2',
    note: 'Liên hệ ngay: $(A - B)(A + B) = A^2 - B^2$ giúp phân tích đa thức siêu nhanh.',
    formulaColor: 'text-teal-200',
    pillColor: 'bg-teal-500/20 text-teal-200 border-teal-400/30',
  },
  {
    id: '9',
    label: 'Toán 9',
    badge: 'KNTT • Căn thức & Hệ thức Viète',
    title: 'Căn bậc hai, Phương trình bậc hai & Đường tròn',
    formula: 'x_{1,2} = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}',
    note: 'Với $\\Delta = b^2 - 4ac > 0$, phương trình có hai nghiệm phân biệt $x_1 + x_2 = -\\frac{b}{a}$.',
    formulaColor: 'text-amber-200',
    pillColor: 'bg-amber-500/20 text-amber-200 border-amber-400/30',
  },
  {
    id: '10',
    label: 'Vào 10',
    badge: 'Chuyên đề Tuyển sinh 10',
    title: 'Rút gọn biểu thức, Hàm số & Bất đẳng thức',
    formula: 'a + b \\ge 2\\sqrt{ab} \\quad (a, b \\ge 0)',
    note: 'Dấu "$=$" xảy ra khi và chỉ khi $a = b$. Trọng tâm các câu điểm $9$–$10$ đề thi vào $10$.',
    formulaColor: 'text-rose-200',
    pillColor: 'bg-rose-500/20 text-rose-200 border-rose-400/30',
  },
];

const GRADE_TRACKS = [
  {
    grade: 'Toán 6 — KNTT',
    tag: 'Cơ bản chuẩn SGK',
    desc: 'Số tự nhiên, Số nguyên, Phân số & Hình học trực quan dễ hiểu.',
    formula: '\\frac{a}{b} + \\frac{c}{b} = \\frac{a+c}{b}',
    icon: BookOpen,
    cardTone: 'border-sky-200/80 hover:border-sky-400 dark:border-sky-900/60 dark:hover:border-sky-500',
    badgeTone: 'bg-sky-100 text-sky-800 dark:bg-sky-950/70 dark:text-sky-300',
    iconTone: 'bg-sky-500 text-white',
    formulaTone: 'text-sky-700 dark:text-sky-300',
  },
  {
    grade: 'Toán 7 — KNTT',
    tag: 'Cơ bản chuẩn SGK',
    desc: 'Số hữu tỉ, Đại lượng tỉ lệ, Góc song song & Tam giác bằng nhau.',
    formula: '|x| \\ge 0 \\; \\forall x \\in \\mathbb{R}',
    icon: BookOpen,
    cardTone: 'border-emerald-200/80 hover:border-emerald-400 dark:border-emerald-900/60 dark:hover:border-emerald-500',
    badgeTone: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300',
    iconTone: 'bg-emerald-600 text-white',
    formulaTone: 'text-emerald-700 dark:text-emerald-300',
  },
  {
    grade: 'Toán 8 — KNTT',
    tag: 'Cơ bản chuẩn SGK',
    desc: 'Đa thức, Hằng đẳng thức, Định lí Thalès & Tam giác đồng dạng.',
    formula: 'a^3 - b^3 = (a-b)(a^2+ab+b^2)',
    icon: Layers,
    cardTone: 'border-teal-200/80 hover:border-teal-400 dark:border-teal-900/60 dark:hover:border-teal-500',
    badgeTone: 'bg-teal-100 text-teal-800 dark:bg-teal-950/70 dark:text-teal-300',
    iconTone: 'bg-teal-600 text-white',
    formulaTone: 'text-teal-700 dark:text-teal-300',
  },
  {
    grade: 'Toán 9 — KNTT',
    tag: 'Trọng tâm lớp 9',
    desc: 'Căn thức bậc hai, Hệ phương trình, Tứ giác nội tiếp & Hình khối.',
    formula: '\\sqrt{A^2} = |A|',
    icon: Compass,
    cardTone: 'border-amber-200/80 hover:border-amber-400 dark:border-amber-900/60 dark:hover:border-amber-500',
    badgeTone: 'bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300',
    iconTone: 'bg-amber-500 text-white',
    formulaTone: 'text-amber-700 dark:text-amber-300',
  },
  {
    grade: 'Nâng cao 6–9',
    tag: 'Bồi dưỡng tư duy',
    desc: 'Các chuyên đề nâng cao chọn lọc theo chủ đề, rèn tư duy giải bài khó.',
    formula: 'S = \\frac{1}{2} a h_a',
    icon: Award,
    cardTone: 'border-indigo-200/80 hover:border-indigo-400 dark:border-indigo-900/60 dark:hover:border-indigo-500',
    badgeTone: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950/70 dark:text-indigo-300',
    iconTone: 'bg-indigo-600 text-white',
    formulaTone: 'text-indigo-700 dark:text-indigo-300',
  },
  {
    grade: 'Ôn thi vào 10',
    tag: 'Mục tiêu điểm cao',
    desc: 'Hệ thống kiến thức nền vào 10 cùng bộ chuyên đề thực chiến luyện đề.',
    formula: '\\sin^2\\alpha + \\cos^2\\alpha = 1',
    icon: Target,
    cardTone: 'border-rose-200/80 hover:border-rose-400 dark:border-rose-900/60 dark:hover:border-rose-500',
    badgeTone: 'bg-rose-100 text-rose-800 dark:bg-rose-950/70 dark:text-rose-300',
    iconTone: 'bg-rose-600 text-white',
    formulaTone: 'text-rose-700 dark:text-rose-300',
  },
];

export function HomeLanding({
  onGoStudent,
  onGoAdmin,
  onGoGame,
  onGoForum,
}: {
  onGoStudent: () => void;
  onGoAdmin: () => void;
  onGoGame?: () => void;
  onGoForum?: () => void;
}) {
  const [activeGradeId, setActiveGradeId] = useState('9');
  const [heroLogoBroken, setHeroLogoBroken] = useState(false);

  const activeExplorer = EXPLORER_GRADES.find((g) => g.id === activeGradeId) || EXPLORER_GRADES[3];

  const experienceRows = [
    {
      title: 'Phòng Học Video 16:9 & Infographic Song Song',
      desc: 'Vừa xem bài giảng video chi tiết vừa quan sát bảng tóm tắt Infographic (hỗ trợ phóng to – thu nhỏ rõ nét).',
      tag: 'Học bài',
      icon: PlayCircle,
      accent: 'bg-teal-600/12 text-teal-700 dark:bg-teal-500/20 dark:text-teal-300',
      onClick: onGoStudent,
    },
    {
      title: 'Ôn Tập Lý Thuyết Ghi Nhớ Sâu Sau Mỗi Chương',
      desc: 'Lật thẻ ghép cặp, Nối ô 2 bên, Đúng/Sai 10 giây và Tự nhẩm công thức giúp ghi nhớ lý thuyết ngay trên lớp.',
      tag: 'Lý thuyết',
      icon: Layers,
      accent: 'bg-emerald-600/12 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300',
      onClick: onGoStudent,
    },
    {
      title: 'Đấu Trường Trò Chơi Toán Học (1.605 Câu Hỏi)',
      desc: 'Chinh phục chặng theo Học kỳ I/II, thi Lần 1 tính XP + Sao ⭐, nhận Kim cương đổi khung Avatar và leo Bảng Vàng.',
      tag: 'Thi đấu',
      icon: Trophy,
      accent: 'bg-amber-500/15 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300',
      onClick: onGoGame || onGoStudent,
    },
    {
      title: 'Diễn Đàn Hỏi Bài (Ẩn Danh, Icon Toán & Chat 1–1)',
      desc: 'Gửi ảnh đề bài tự do, chọn Đăng ẩn danh nếu ngại hỏi, thả 5 biểu cảm và chèn nhanh ký hiệu Toán học.',
      tag: 'Hỏi đáp',
      icon: MessageSquareHeart,
      accent: 'bg-sky-600/12 text-sky-700 dark:bg-sky-500/20 dark:text-sky-300',
      onClick: onGoForum || onGoStudent,
    },
  ];

  return (
    <div className="space-y-6">
      {/* TẦNG 1: HERO & SỔ TAY CÔNG THỨC TƯƠNG TÁC */}
      <div className="grid items-stretch gap-5 lg:grid-cols-12">
        {/* Cột Trái (7/12): Cổng Vào Chính Dành Cho Học Sinh */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="relative flex min-w-0 flex-col justify-between overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#062C2E] via-[#0B4D4E] to-[#08222B] p-6 text-white shadow-xl shadow-teal-950/15 sm:p-8 lg:col-span-7"
        >
          <div aria-hidden="true" className="math-grid-bg pointer-events-none absolute inset-0 opacity-75" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-14 -top-14 h-64 w-64 rounded-full bg-teal-400/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-16 left-1/3 h-48 w-48 rounded-full bg-emerald-400/15 blur-3xl"
          />

          <div className="relative space-y-5">
            {/* Thương hiệu Thầy Tùng */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/10 py-1 pl-1.5 pr-3.5 text-xs font-bold text-teal-100 backdrop-blur-sm">
              {!heroLogoBroken ? (
                <img
                  src={brandLogoUrl}
                  alt="Logo Toán Thầy Tùng"
                  onError={() => setHeroLogoBroken(true)}
                  className="h-6 w-6 rounded-full bg-[#FCF9EC] object-cover ring-1 ring-white/40"
                />
              ) : (
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-teal-500 text-[10px] font-black text-white">
                  TT
                </span>
              )}
              <span>LỚP TOÁN THẦY TÙNG • CHUẨN KNTT</span>
            </div>

            <div className="space-y-3">
              <h1 className="text-3xl font-extrabold leading-[1.14] tracking-tight sm:text-[2.6rem]">
                Học chắc Lý thuyết.
                <br />
                <span className="text-emerald-200">Vững vàng Giải toán.</span>
              </h1>
              <p className="max-w-xl text-sm leading-relaxed text-teal-100/90 sm:text-[15px]">
                Không gian học Toán dành riêng cho học sinh Thầy Tùng: xem Video bài giảng song song Infographic tóm
                tắt, ôn công thức tương tác, thi Đấu trường 1.605 câu hỏi và hỏi bài thầy bất cứ lúc nào.
              </p>
            </div>

            {/* 3 Điểm nổi bật gọn mắt */}
            <div className="flex flex-wrap gap-2">
              {[
                'Không cần Gmail — Dùng mã HS',
                'Video + Infographic song song',
                'Hỏi đáp 1–1 & Diễn đàn ẩn danh',
              ].map((pill) => (
                <span
                  key={pill}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-teal-50"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-300" />
                  {pill}
                </span>
              ))}
            </div>
          </div>

          {/* 2 Nút CTA chính + Lối vào Giáo viên tinh gọn */}
          <div className="relative mt-7 space-y-3.5 pt-2">
            <div className="flex flex-wrap items-center gap-3">
              <Button
                size="lg"
                className="h-12 rounded-2xl bg-white px-6 text-sm font-extrabold text-teal-950 shadow-lg shadow-black/20 transition hover:scale-[1.02] hover:bg-teal-50"
                onClick={onGoStudent}
              >
                Đăng nhập Học sinh <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-12 rounded-2xl border-amber-300/45 bg-amber-400/15 px-5 text-sm font-bold text-amber-100 backdrop-blur-sm transition hover:bg-amber-400/25 hover:text-white"
                onClick={onGoGame || onGoStudent}
              >
                <Gamepad2 className="mr-2 h-4 w-4 text-amber-300" /> Vào Đấu trường Trò chơi
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-teal-100/75">
              <span className="inline-flex items-center gap-1">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-300" /> Dành cho học sinh lớp Toán Thầy Tùng
              </span>
              <button
                type="button"
                onClick={onGoAdmin}
                className="inline-flex items-center gap-1 font-bold text-teal-200 underline decoration-teal-300/50 underline-offset-4 transition hover:text-white"
              >
                <GraduationCap className="h-3.5 w-3.5" /> Khu vực Giáo viên
              </button>
            </div>
          </div>
        </motion.section>

        {/* Cột Phải (5/12): Sổ Tay Công Thức KaTeX Chuẩn Nét */}
        <motion.aside
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.06 }}
          className="app-surface flex min-w-0 flex-col justify-between rounded-[2rem] border border-teal-900/10 p-5 dark:border-teal-300/15 sm:p-6 lg:col-span-5"
        >
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-teal-700 dark:text-teal-300">
                <Sparkles className="h-4 w-4 text-amber-500" /> Sổ tay Công thức Trọng tâm
              </span>
              <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-[11px] font-bold text-teal-700 dark:bg-teal-950 dark:text-teal-300">
                Hiển thị KaTeX
              </span>
            </div>

            {/* Thanh chọn 5 cấp */}
            <div className="grid grid-cols-5 gap-1 rounded-2xl bg-slate-100/90 p-1 dark:bg-[#061314]">
              {EXPLORER_GRADES.map((g) => {
                const active = g.id === activeGradeId;
                return (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setActiveGradeId(g.id)}
                    className={cn(
                      'rounded-xl py-2 text-[11px] font-extrabold transition',
                      active
                        ? 'bg-teal-600 text-white shadow-xs'
                        : 'text-slate-600 hover:text-teal-700 dark:text-slate-400 dark:hover:text-teal-300'
                    )}
                  >
                    {g.label}
                  </button>
                );
              })}
            </div>

            {/* Bảng Toán Học Tương Tác (KHÔNG BAO GIỜ dùng text-transparent bg-clip-text lên KaTeX!) */}
            <motion.div
              key={activeExplorer.id}
              initial={{ opacity: 0.6, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#062224] via-[#092C2F] to-[#0D1E26] p-5 text-white shadow-inner"
            >
              <div className="math-grid-bg pointer-events-none absolute inset-0 opacity-50" />
              <div className="relative space-y-3 text-center">
                <span
                  className={cn(
                    'inline-block rounded-full border px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider',
                    activeExplorer.pillColor
                  )}
                >
                  {activeExplorer.badge}
                </span>

                <div
                  className={cn(
                    'no-scrollbar max-w-full overflow-x-auto py-2 text-2xl font-bold leading-normal sm:text-[1.75rem]',
                    activeExplorer.formulaColor
                  )}
                >
                  <MathFormula tex={activeExplorer.formula} />
                </div>

                <div className="border-t border-white/10 pt-2.5 text-left text-xs leading-relaxed text-teal-100/85">
                  <RichMathText text={activeExplorer.note} />
                </div>
              </div>
            </motion.div>
          </div>

          {/* 3 Chỉ số gọn & Nút mở lớp */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3.5 dark:border-teal-900/40">
            <div className="flex items-center gap-4 text-xs">
              <div>
                <div className="font-extrabold text-teal-700 dark:text-teal-300">160+</div>
                <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Infographic</div>
              </div>
              <div className="h-6 w-px bg-slate-200 dark:bg-teal-900/60" />
              <div>
                <div className="font-extrabold text-amber-600 dark:text-amber-400">1.605</div>
                <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Câu Trò chơi</div>
              </div>
              <div className="h-6 w-px bg-slate-200 dark:bg-teal-900/60" />
              <div>
                <div className="font-extrabold text-emerald-600 dark:text-emerald-400">6 Khối</div>
                <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Toán 6–9 &amp; Vào 10</div>
              </div>
            </div>

            <Button
              variant="outline"
              size="sm"
              className="rounded-xl border-teal-300 text-xs font-bold text-teal-700 hover:bg-teal-50 dark:border-teal-800 dark:text-teal-300"
              onClick={onGoStudent}
            >
              Vào học {activeExplorer.label} <ArrowRight className="ml-1 h-3.5 w-3.5" />
            </Button>
          </div>
        </motion.aside>
      </div>

      {/* TẦNG 2: BẢN ĐỒ 6 KHỐI LỚP PHÂN MÀU RÕ RỆT */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-end justify-between gap-2 px-1">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-teal-700 dark:text-teal-400">
              Hệ thống khóa học
            </span>
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white sm:text-xl">
              Chương trình học phân tầng theo từng lớp
            </h2>
          </div>
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Chạm vào khối lớp để vào thẳng thư viện bài giảng của em
          </span>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {GRADE_TRACKS.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.grade}
                type="button"
                onClick={onGoStudent}
                className={cn(
                  'app-surface group flex min-w-0 flex-col justify-between rounded-3xl border p-4.5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md',
                  item.cardTone
                )}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={cn(
                          'flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl shadow-xs transition-transform group-hover:scale-105',
                          item.iconTone
                        )}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">{item.grade}</h3>
                        <span className={cn('inline-block rounded-full px-2 py-0.5 text-[10px] font-bold', item.badgeTone)}>
                          {item.tag}
                        </span>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-teal-600" />
                  </div>

                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">{item.desc}</p>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-x-2 gap-y-1 rounded-2xl bg-slate-50/90 px-3 py-2 dark:bg-[#071617]">
                  <span className="shrink-0 text-[10px] font-bold uppercase tracking-wider text-slate-400">Công thức tiêu biểu</span>
                  <span className={cn('text-sm font-bold', item.formulaTone)}>
                    <MathFormula tex={item.formula} />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* TẦNG 3: 4 KHÔNG GIAN TRẢI NGHIỆM & QUY TRÌNH VÀO LỚP 3 BƯỚC */}
      <div className="grid gap-5 lg:grid-cols-12">
        {/* Cột Trái (7/12): 4 Không gian học tập mạch lạc */}
        <section className="app-surface min-w-0 rounded-[2rem] border border-teal-900/10 p-5 dark:border-teal-300/15 sm:p-6 lg:col-span-7">
          <div className="mb-4 flex items-center justify-between gap-2">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                Công cụ học tập 4 trong 1
              </span>
              <h2 className="text-base font-extrabold text-slate-900 dark:text-white sm:text-lg">
                Mọi thứ học sinh cần trên cùng một địa chỉ
              </h2>
            </div>
          </div>

          <div className="space-y-2.5">
            {experienceRows.map((row) => {
              const Icon = row.icon;
              return (
                <button
                  key={row.title}
                  type="button"
                  onClick={row.onClick}
                  className="group flex w-full items-start gap-3.5 rounded-2xl border border-slate-100 bg-[#F6FAFA] p-3.5 text-left transition hover:border-teal-300 hover:bg-white dark:border-teal-900/40 dark:bg-[#071617] dark:hover:border-teal-700"
                >
                  <span className={cn('mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl', row.accent)}>
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-extrabold text-slate-900 transition-colors group-hover:text-teal-700 dark:text-white dark:group-hover:text-teal-300">
                        {row.title}
                      </h3>
                      <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-slate-500 ring-1 ring-slate-200/80 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700">
                        {row.tag}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">{row.desc}</p>
                  </div>
                  <ArrowRight className="mt-2 h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-teal-600" />
                </button>
              );
            })}
          </div>
        </section>

        {/* Cột Phải (5/12): Hướng dẫn vào lớp trong 3 bước đơn giản */}
        <section className="app-surface flex min-w-0 flex-col justify-between rounded-[2rem] border border-teal-900/10 p-5 dark:border-teal-300/15 sm:p-6 lg:col-span-5">
          <div className="space-y-4">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                Hướng dẫn nhanh
              </span>
              <h2 className="text-base font-extrabold text-slate-900 dark:text-white sm:text-lg">
                Bắt đầu học chỉ trong 3 bước
              </h2>
            </div>

            <div className="space-y-3">
              {[
                {
                  step: '01',
                  title: 'Đăng nhập bằng Mã học sinh',
                  detail: 'Nhập mã lớp do Thầy Tùng cấp (ví dụ HS001) và mật khẩu riêng. Hoàn toàn không cần tài khoản Gmail.',
                },
                {
                  step: '02',
                  title: 'Xem Video + Lật thẻ ghi nhớ',
                  detail: 'Mở đúng khối lớp được cấp quyền, xem bài giảng 16:9 kèm Infographic và ôn lý thuyết cuối mỗi chương.',
                },
                {
                  step: '03',
                  title: 'Thi Đấu trường & Hỏi bài kịp thời',
                  detail: 'Chinh phục chặng câu hỏi để tích điểm XP, hoặc gửi ảnh bài khó cho Thầy Tùng và bạn bè trên Diễn đàn.',
                },
              ].map((s) => (
                <div
                  key={s.step}
                  className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-[#F6FAFA] p-3.5 dark:border-teal-900/40 dark:bg-[#071617]"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-teal-600 text-xs font-extrabold text-white shadow-xs">
                    {s.step}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-xs font-extrabold text-slate-900 dark:text-white sm:text-sm">{s.title}</h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">{s.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4 dark:border-teal-900/40">
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              Diễn đàn tự dọn sau 10 ngày • Chat 1–1 sau 48h
            </span>
            <Button
              size="sm"
              className="rounded-xl bg-teal-600 px-4 text-xs font-bold text-white hover:bg-teal-700"
              onClick={onGoStudent}
            >
              Vào lớp học của em <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}
