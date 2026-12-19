import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Compass,
  Crown,
  EyeOff,
  Gamepad2,
  GraduationCap,
  Layers,
  MessageSquareHeart,
  Play,
  RotateCw,
  ShieldCheck,
  Sparkles,
  Target,
  Trophy,
  ZoomIn,
} from 'lucide-react';
import brandLogoUrl from '@/assets/brand-logo.jpg';
import { Button } from '@/components/ui/button';
import { MathFormula, RichMathText } from '@/components/MathText';
import { cn } from '@/lib/utils';

interface MiniChallenge {
  id: string;
  gradeLabel: string;
  topic: string;
  prompt: string;
  options: { key: string; label: string }[];
  correctKey: string;
  explanation: string;
}

const MINI_CHALLENGES: MiniChallenge[] = [
  {
    id: '6',
    gradeLabel: 'Toán 6',
    topic: 'Lũy thừa với số mũ tự nhiên',
    prompt: 'Giá trị của biểu thức $2^3 + 3^2$ bằng bao nhiêu?',
    options: [
      { key: 'A', label: '$13$' },
      { key: 'B', label: '$17$' },
      { key: 'C', label: '$15$' },
      { key: 'D', label: '$19$' },
    ],
    correctKey: 'B',
    explanation: 'Ta có $2^3 = 8$ và $3^2 = 9$, suy ra $2^3 + 3^2 = 8 + 9 = 17$.',
  },
  {
    id: '7',
    gradeLabel: 'Toán 7',
    topic: 'Tỉ lệ thức',
    prompt: 'Cho tỉ lệ thức $\\frac{x}{4} = \\frac{3}{2}$. Giá trị của $x$ là:',
    options: [
      { key: 'A', label: '$x = 4$' },
      { key: 'B', label: '$x = 5$' },
      { key: 'C', label: '$x = 6$' },
      { key: 'D', label: '$x = 8$' },
    ],
    correctKey: 'C',
    explanation: 'Áp dụng tính chất tỉ lệ thức: $x = \\frac{4 \\cdot 3}{2} = 6$.',
  },
  {
    id: '8',
    gradeLabel: 'Toán 8',
    topic: 'Hằng đẳng thức đáng nhớ',
    prompt: 'Khai triển $(x - 3)^2$ ta thu được đa thức nào?',
    options: [
      { key: 'A', label: '$x^2 - 9$' },
      { key: 'B', label: '$x^2 - 6x + 9$' },
      { key: 'C', label: '$x^2 + 6x + 9$' },
      { key: 'D', label: '$x^2 - 3x + 9$' },
    ],
    correctKey: 'B',
    explanation: 'Theo hằng đẳng thức $(A - B)^2 = A^2 - 2AB + B^2$, ta có $(x - 3)^2 = x^2 - 6x + 9$.',
  },
  {
    id: '9',
    gradeLabel: 'Toán 9',
    topic: 'Phương trình bậc hai một ẩn',
    prompt: 'Phương trình $x^2 - 5x + 6 = 0$ có biệt thức $\\Delta$ và nghiệm là:',
    options: [
      { key: 'A', label: '$\\Delta = 1$; $x_1 = 2, \\; x_2 = 3$' },
      { key: 'B', label: '$\\Delta = 1$; $x_1 = -2, \\; x_2 = -3$' },
      { key: 'C', label: '$\\Delta = 49$; $x_1 = 1, \\; x_2 = 6$' },
      { key: 'D', label: 'Phương trình vô nghiệm' },
    ],
    correctKey: 'A',
    explanation: '$\\Delta = (-5)^2 - 4\\cdot 1\\cdot 6 = 1 > 0 \\Rightarrow x_{1,2} = \\frac{5 \\pm \\sqrt{1}}{2}$, được $x_1 = 2, x_2 = 3$.',
  },
];

interface CurriculumTrack {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  dotColor: string;
  badgeColor: string;
  activeTabClass: string;
  headerBannerClass: string;
  panelBorderClass: string;
  chapterNumClass: string;
  ctaClass: string;
  formulaColor: string;
  formulaBadge: string;
  formula: string;
  recallNote: string;
  chapters: string[];
  icon: typeof BookOpen;
}

const CURRICULUM_TRACKS: CurriculumTrack[] = [
  {
    id: '6',
    label: 'Toán 6',
    title: 'Toán 6 — Kết nối Tri thức (KNTT)',
    subtitle: 'Xây nền tảng vững chắc về Số học, Phân số và Hình học phẳng trực quan ngay đầu cấp THCS.',
    dotColor: 'bg-sky-500',
    badgeColor: 'bg-sky-100 text-sky-800 dark:bg-sky-950/70 dark:text-sky-300',
    activeTabClass: 'border-sky-600 bg-sky-600 text-white shadow-md',
    headerBannerClass: 'bg-gradient-to-r from-sky-600 to-blue-700 text-white',
    panelBorderClass: 'border-sky-500 dark:border-sky-400',
    chapterNumClass: 'bg-sky-600 text-white',
    ctaClass: 'bg-sky-500 text-white hover:bg-sky-400',
    formulaColor: 'text-sky-200',
    formulaBadge: 'SỐ HỌC LỚP 6',
    formula: '\\text{ƯCLN}(a,b) \\cdot \\text{BCNN}(a,b) = a \\cdot b',
    recallNote: 'Tích hai số tự nhiên $a, b$ luôn bằng tích của $\\text{ƯCLN}(a,b)$ và $\\text{BCNN}(a,b)$.',
    chapters: [
      'Chương I–II: Tập hợp số tự nhiên & Tính chia hết',
      'Chương III–IV: Số nguyên & Hình phẳng trong thực tiễn',
      'Chương VI–VII: Phân số & Số thập phân',
      'Chương VIII–IX: Hình học cơ bản & Dữ liệu xác suất',
    ],
    icon: BookOpen,
  },
  {
    id: '7',
    label: 'Toán 7',
    title: 'Toán 7 — Kết nối Tri thức (KNTT)',
    subtitle: 'Làm chủ Số hữu tỉ, Tỉ lệ thức, Đại lượng tỉ lệ và kỹ năng chứng minh Tam giác bằng nhau.',
    dotColor: 'bg-emerald-500',
    badgeColor: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300',
    activeTabClass: 'border-emerald-600 bg-emerald-600 text-white shadow-md',
    headerBannerClass: 'bg-gradient-to-r from-emerald-600 to-green-700 text-white',
    panelBorderClass: 'border-emerald-500 dark:border-emerald-400',
    chapterNumClass: 'bg-emerald-600 text-white',
    ctaClass: 'bg-emerald-500 text-white hover:bg-emerald-400',
    formulaColor: 'text-emerald-200',
    formulaBadge: 'TỈ LỆ THỨC LỚP 7',
    formula: '\\frac{a}{b} = \\frac{c}{d} \\Rightarrow ad = bc',
    recallNote: 'Dãy tỉ số bằng nhau: $\\frac{a}{b} = \\frac{c}{d} = \\frac{a+c}{b+d}$ (khi mẫu số khác $0$).',
    chapters: [
      'Chương I–II: Số hữu tỉ & Số thực',
      'Chương III–IV: Góc, đường thẳng song song & Tam giác bằng nhau',
      'Chương VI–VII: Tỉ lệ thức & Biểu thức đại số, Đa thức một biến',
      'Chương VIII–X: Xác suất & Hình khối trong thực tiễn',
    ],
    icon: BookOpen,
  },
  {
    id: '8',
    label: 'Toán 8',
    title: 'Toán 8 — Kết nối Tri thức (KNTT)',
    subtitle: 'Bứt tốc đại số với 7 Hằng đẳng thức, Phân thức, Hàm số bậc nhất và Định lí Thalès.',
    dotColor: 'bg-teal-500',
    badgeColor: 'bg-teal-100 text-teal-800 dark:bg-teal-950/70 dark:text-teal-300',
    activeTabClass: 'border-teal-600 bg-teal-600 text-white shadow-md',
    headerBannerClass: 'bg-gradient-to-r from-teal-600 to-cyan-700 text-white',
    panelBorderClass: 'border-teal-500 dark:border-teal-400',
    chapterNumClass: 'bg-teal-600 text-white',
    ctaClass: 'bg-teal-500 text-white hover:bg-teal-400',
    formulaColor: 'text-teal-200',
    formulaBadge: 'HẰNG ĐẲNG THỨC LỚP 8',
    formula: '(A + B)^2 = A^2 + 2AB + B^2',
    recallNote: 'Kết hợp nhanh với $A^2 - B^2 = (A - B)(A + B)$ để phân tích đa thức thành nhân tử.',
    chapters: [
      'Chương I–II: Đa thức & 7 Hằng đẳng thức đáng nhớ',
      'Chương III–IV: Tứ giác & Định lí Thalès trong tam giác',
      'Chương VI–VII: Phân thức đại số & Phương trình, Hàm số bậc nhất',
      'Chương VIII–X: Tam giác đồng dạng & Hình chóp đều',
    ],
    icon: Layers,
  },
  {
    id: '9',
    label: 'Toán 9',
    title: 'Toán 9 — Kết nối Tri thức (KNTT)',
    subtitle: 'Trọng tâm Căn thức bậc hai, Phương trình bậc hai, Hệ thức Viète, Lượng giác và Đường tròn.',
    dotColor: 'bg-amber-500',
    badgeColor: 'bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300',
    activeTabClass: 'border-amber-600 bg-amber-600 text-white shadow-md',
    headerBannerClass: 'bg-gradient-to-r from-amber-600 to-orange-600 text-white',
    panelBorderClass: 'border-amber-500 dark:border-amber-400',
    chapterNumClass: 'bg-amber-600 text-white',
    ctaClass: 'bg-amber-400 text-slate-950 hover:bg-amber-300',
    formulaColor: 'text-amber-200',
    formulaBadge: 'PHƯƠNG TRÌNH BẬC HAI & VIÈTE',
    formula: 'x_{1,2} = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}',
    recallNote: 'Khi $\\Delta = b^2 - 4ac > 0$, phương trình có 2 nghiệm phân biệt với $x_1 + x_2 = -\\frac{b}{a}$.',
    chapters: [
      'Chương I–III: Hệ phương trình, Bất đẳng thức & Căn bậc hai',
      'Chương IV–V: Hệ thức lượng tam giác vuông & Đường tròn',
      'Chương VI: Hàm số $y = ax^2$, Phương trình bậc hai & Viète',
      'Chương IX–X: Đường tròn nội – ngoại tiếp & Hình trụ, nón, cầu',
    ],
    icon: Compass,
  },
  {
    id: 'nc',
    label: 'Nâng cao 6–9',
    title: 'Toán Nâng cao 6–9 — Chuyên đề Chuyên sâu',
    subtitle: 'Tổ chức linh hoạt theo từng chủ đề bồi dưỡng tư duy, không gò bó chương bài cố định.',
    dotColor: 'bg-indigo-500',
    badgeColor: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950/70 dark:text-indigo-300',
    activeTabClass: 'border-indigo-600 bg-indigo-600 text-white shadow-md',
    headerBannerClass: 'bg-gradient-to-r from-indigo-600 to-violet-700 text-white',
    panelBorderClass: 'border-indigo-500 dark:border-indigo-400',
    chapterNumClass: 'bg-indigo-600 text-white',
    ctaClass: 'bg-indigo-500 text-white hover:bg-indigo-400',
    formulaColor: 'text-indigo-200',
    formulaBadge: 'CHUYÊN ĐỀ TƯ DUY',
    formula: 'a^2 + b^2 + c^2 \\ge ab + bc + ca',
    recallNote: 'Tập trung các kỹ thuật biến đổi đại số, số học chia hết và hình học tổ hợp chọn lọc.',
    chapters: [
      'Toán 6–7 Nâng cao: Số học nguyên tố, Chia hết & Bất đẳng thức cơ bản',
      'Toán 8 Nâng cao: Phân tích đa thức, Tìm GTNN/GTLN & Hình đồng dạng',
      'Toán 9 Nâng cao: Cực trị đại số, Biến đổi căn thức & Đường tròn nâng cao',
      'Video bổ trợ trực tiếp theo từng chuyên đề do Thầy Tùng cập nhật',
    ],
    icon: Award,
  },
  {
    id: '10',
    label: 'Ôn thi vào 10',
    title: 'Luyện thi vào lớp 10 — Thực chiến Điểm cao',
    subtitle: 'Chia 2 lộ trình tách biệt: Hệ thống Kiến thức nền vào 10 và Các chuyên đề Ôn thi vào 10.',
    dotColor: 'bg-rose-500',
    badgeColor: 'bg-rose-100 text-rose-800 dark:bg-rose-950/70 dark:text-rose-300',
    activeTabClass: 'border-rose-600 bg-rose-600 text-white shadow-md',
    headerBannerClass: 'bg-gradient-to-r from-rose-600 to-pink-700 text-white',
    panelBorderClass: 'border-rose-500 dark:border-rose-400',
    chapterNumClass: 'bg-rose-600 text-white',
    ctaClass: 'bg-rose-500 text-white hover:bg-rose-400',
    formulaColor: 'text-rose-200',
    formulaBadge: 'TUYỂN SINH LỚP 10',
    formula: 'a + b \\ge 2\\sqrt{ab} \\quad (a, b \\ge 0)',
    recallNote: 'Bất đẳng thức AM–GM (Cô-si) là chìa khóa cho câu điểm $9$–$10$ đề tuyển sinh vào $10$.',
    chapters: [
      'Nhóm 1 — Kiến thức vào 10 cơ bản: Rút gọn, Hàm số, Giải bài toán lập PT',
      'Nhóm 2 — Các chủ đề Ôn thi vào 10: Viète chứa tham số & Hình học tổng hợp',
      'Video chữa từng dạng bài trọng tâm kèm Infographic công thức cần thuộc',
      'Chủ đề luyện đề cập nhật liên tục sát cấu trúc sở GD&ĐT',
    ],
    icon: Target,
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
  const [challengeGrade, setChallengeGrade] = useState('9');
  const [pickedOption, setPickedOption] = useState<string | null>(null);
  const [activeTrackId, setActiveTrackId] = useState('9');
  const [cardFlipped, setCardFlipped] = useState(false);
  const [logoBroken, setLogoBroken] = useState(false);
  const [announcements, setAnnouncements] = useState<Array<{ id: string; content: string; tone: string }>>([]);

  useEffect(() => {
    fetch('/api/announcements/active')
      .then((r) => r.json())
      .then((d) => {
        if (d?.ok && Array.isArray(d.announcements)) setAnnouncements(d.announcements);
      })
      .catch(() => {});
  }, []);

  const currentChallenge = MINI_CHALLENGES.find((c) => c.id === challengeGrade) || MINI_CHALLENGES[3];
  const currentTrack = CURRICULUM_TRACKS.find((t) => t.id === activeTrackId) || CURRICULUM_TRACKS[3];
  const isCorrect = pickedOption === currentChallenge.correctKey;

  return (
    <div className="space-y-8 sm:space-y-10">
      {announcements.length > 0 && (
        <div className="space-y-2">
          {announcements.map((ann) => (
            <div
              key={ann.id}
              className={cn(
                'flex items-center gap-2.5 rounded-2xl border-2 px-4 py-2.5 text-xs font-extrabold shadow-sm sm:text-sm',
                ann.tone === 'amber'
                  ? 'border-amber-400 bg-amber-50 text-amber-950 dark:border-amber-500/70 dark:bg-amber-950/50 dark:text-amber-200'
                  : ann.tone === 'rose'
                    ? 'border-rose-400 bg-rose-50 text-rose-950 dark:border-rose-500/70 dark:bg-rose-950/50 dark:text-rose-200'
                    : ann.tone === 'indigo'
                      ? 'border-indigo-400 bg-indigo-50 text-indigo-950 dark:border-indigo-500/70 dark:bg-indigo-950/50 dark:text-indigo-200'
                      : 'border-teal-400 bg-teal-50 text-teal-950 dark:border-teal-500/70 dark:bg-teal-950/50 dark:text-teal-200'
              )}
            >
              <span className="rounded-lg bg-slate-900 px-2 py-0.5 text-[10px] font-black text-amber-300 dark:bg-amber-400 dark:text-slate-950">
                THÔNG BÁO
              </span>
              <span className="min-w-0 flex-1">{ann.content}</span>
            </div>
          ))}
        </div>
      )}
      {/* ===================================================================== */}
      {/* VÙNG 1 (NỀN ĐẬM): HERO XANH NGỌC SÂU ↔ HỘP THỬ GIẢI NHANH NỀN TRẮNG  */}
      {/* ===================================================================== */}
      <section className="relative overflow-hidden rounded-[2rem] border border-teal-500/20 bg-gradient-to-br from-[#063437] via-[#0B4F50] to-[#08242C] p-5 text-white shadow-[0_24px_64px_-24px_rgba(6,52,55,0.45)] sm:p-8 lg:p-10">
        {/* Coordinate Grid & Luminous Parabola SVG Backdrop */}
        <div aria-hidden="true" className="math-grid-bg pointer-events-none absolute inset-0 opacity-75" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-teal-400/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-1/3 h-64 w-64 rounded-full bg-amber-400/15 blur-3xl"
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 600 420"
          fill="none"
          className="pointer-events-none absolute -right-10 -top-6 h-[340px] w-[520px] opacity-30"
        >
          <path
            d="M 40 360 Q 300 -60 560 360"
            stroke="#5EEAD4"
            strokeWidth="2.5"
            strokeDasharray="6 6"
          />
          <circle cx="300" cy="150" r="6" fill="#FBBF24" />
          <line x1="20" y1="310" x2="580" y2="310" stroke="#99F6E4" strokeWidth="1" strokeOpacity="0.4" />
          <line x1="300" y1="20" x2="300" y2="400" stroke="#99F6E4" strokeWidth="1" strokeOpacity="0.4" />
        </svg>

        <div className="relative grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Cột Trái (7/12): Editorial Headline & Primary Actions */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="min-w-0 space-y-6 lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 py-1 pl-1.5 pr-4 text-xs font-bold text-teal-100 backdrop-blur-sm">
              {!logoBroken ? (
                <img
                  src={brandLogoUrl}
                  alt="Logo Toán Thầy Tùng"
                  onError={() => setLogoBroken(true)}
                  className="h-6 w-6 rounded-full bg-[#FCF9EC] object-cover ring-1 ring-amber-300/60"
                />
              ) : (
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-amber-400 text-[10px] font-black text-slate-950">
                  TT
                </span>
              )}
              <span>LỚP TOÁN THẦY TÙNG • CHUẨN KNTT</span>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.35rem]">
                Học Toán bài bản.
                <br />
                <span className="text-amber-300">Hiểu sâu từng bản chất.</span>
              </h1>
              <p className="max-w-xl text-sm leading-relaxed text-teal-100/90 sm:text-base">
                Nền tảng học tập chuyên biệt cho học sinh Thầy Tùng: kết hợp <strong className="text-white">Video 16:9</strong> song song{' '}
                <strong className="text-white">Infographic</strong> tóm tắt, <strong className="text-white">Lật thẻ 3D</strong> ghi nhớ lý thuyết,{' '}
                <strong className="text-white">Đấu trường 2.073 câu hỏi</strong> và <strong className="text-white">Diễn đàn hỏi bài ẩn danh</strong>.
              </p>
            </div>

            {/* 2 Primary Tactile CTAs */}
            <div className="flex flex-wrap items-center gap-3">
              <Button
                size="lg"
                className="h-12 rounded-2xl bg-yellow-400 px-6 text-sm font-extrabold text-slate-950 shadow-[0_12px_28px_-8px_rgba(250,204,21,0.75)] transition hover:-translate-y-0.5 hover:bg-yellow-300"
                onClick={onGoStudent}
              >
                Đăng nhập Học sinh <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                size="lg"
                className="h-12 rounded-2xl bg-orange-500 px-5 text-sm font-extrabold text-white shadow-[0_12px_28px_-8px_rgba(249,115,22,0.7)] transition hover:-translate-y-0.5 hover:bg-orange-400"
                onClick={onGoGame || onGoStudent}
              >
                <Gamepad2 className="mr-2 h-4 w-4 text-white" /> Mở Web Game Toán học
              </Button>
            </div>

            {/* Editorial Trust Metrics Strip */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/15 pt-5 text-xs">
              <div>
                <span className="block text-base font-extrabold text-white">160+</span>
                <span className="font-medium text-teal-200/80">Infographic trực quan</span>
              </div>
              <div className="h-7 w-px bg-white/20" />
              <div>
                <span className="block text-base font-extrabold text-amber-300">1.605</span>
                <span className="font-medium text-teal-200/80">Câu hỏi Đấu trường</span>
              </div>
              <div className="h-7 w-px bg-white/20" />
              <div>
                <span className="block text-base font-extrabold text-emerald-300">Không cần Gmail</span>
                <span className="font-medium text-teal-200/80">Đăng nhập bằng mã HS</span>
              </div>
            </div>
          </motion.div>

          {/* Cột Phải (5/12): High-Contrast White Interactive Mini-Challenge Card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.08 }}
            className="min-w-0 lg:col-span-5"
          >
            <div className="rounded-3xl border-2 border-white/40 bg-white p-5 text-slate-900 shadow-[0_24px_56px_-16px_rgba(0,0,0,0.45)] dark:border-sky-400/70 dark:bg-[#1E293B] dark:text-slate-50 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-teal-700 dark:text-teal-300">
                  <Sparkles className="h-4 w-4 text-amber-500" /> Thử giải nhanh ngay tại đây
                </span>
                <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-extrabold text-amber-800 dark:bg-amber-950/70 dark:text-amber-300">
                  Tương tác thật
                </span>
              </div>

              {/* Grade Switcher for Live Challenge */}
              <div className="mt-3.5 grid grid-cols-4 gap-1 rounded-2xl bg-slate-100 p-1 dark:bg-[#071316]">
                {MINI_CHALLENGES.map((item) => {
                  const active = item.id === challengeGrade;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setChallengeGrade(item.id);
                        setPickedOption(null);
                      }}
                      className={cn(
                        'rounded-xl py-1.5 text-xs font-extrabold transition',
                        active
                          ? 'bg-teal-700 text-white shadow-xs dark:bg-teal-500 dark:text-slate-950'
                          : 'text-slate-600 hover:text-teal-700 dark:text-slate-400 dark:hover:text-teal-300'
                      )}
                    >
                      {item.gradeLabel}
                    </button>
                  );
                })}
              </div>

              {/* Question Prompt */}
              <div className="mt-4 rounded-2xl border border-slate-100 bg-[#F7FAF9] p-4 dark:border-teal-900/50 dark:bg-[#071417]">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  {currentChallenge.topic}
                </div>
                <div className="mt-1.5 text-sm font-bold leading-relaxed text-slate-900 dark:text-white">
                  <RichMathText text={currentChallenge.prompt} />
                </div>
              </div>

              {/* 4 Interactive Answer Choices */}
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {currentChallenge.options.map((opt) => {
                  const chosen = pickedOption === opt.key;
                  const rightChoice = opt.key === currentChallenge.correctKey;
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => setPickedOption(opt.key)}
                      className={cn(
                        'flex items-center gap-2.5 rounded-2xl border px-3.5 py-2.5 text-left text-xs font-bold transition',
                        pickedOption === null
                          ? 'border-slate-200 bg-white text-slate-800 hover:border-teal-400 hover:bg-teal-50/50 dark:border-teal-900/60 dark:bg-[#0A191D] dark:text-slate-100 dark:hover:border-teal-500'
                          : rightChoice
                            ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:border-emerald-500 dark:bg-emerald-950/60 dark:text-emerald-200'
                            : chosen
                              ? 'border-rose-400 bg-rose-50 text-rose-800 dark:border-rose-500 dark:bg-rose-950/50 dark:text-rose-200'
                              : 'border-slate-200/60 bg-slate-50/60 text-slate-400 dark:border-slate-800 dark:bg-[#071316]'
                      )}
                    >
                      <span
                        className={cn(
                          'flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-[11px] font-extrabold',
                          pickedOption !== null && rightChoice
                            ? 'bg-emerald-600 text-white'
                            : chosen && !rightChoice
                              ? 'bg-rose-500 text-white'
                              : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                        )}
                      >
                        {opt.key}
                      </span>
                      <span className="min-w-0 leading-snug">
                        <RichMathText text={opt.label} />
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Instant Feedback & Explanation */}
              {pickedOption ? (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={cn(
                    'mt-3.5 rounded-2xl border p-3 text-xs leading-relaxed',
                    isCorrect
                      ? 'border-emerald-200 bg-emerald-50/80 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200'
                      : 'border-amber-200 bg-amber-50/90 text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200'
                  )}
                >
                  <div className="font-extrabold">
                    {isCorrect ? 'Chính xác! Rất vững kiến thức.' : 'Gần đúng rồi — xem lời giải nhanh:'}
                  </div>
                  <div className="mt-1">
                    <RichMathText text={currentChallenge.explanation} />
                  </div>
                  <button
                    type="button"
                    onClick={onGoGame || onGoStudent}
                    className="mt-2 inline-flex items-center gap-1 font-extrabold text-teal-700 underline underline-offset-4 hover:text-teal-900 dark:text-teal-300"
                  >
                    Chinh phục 1.605 câu trong Đấu trường <ArrowRight className="h-3 w-3" />
                  </button>
                </motion.div>
              ) : (
                <div className="mt-3 text-center text-[11px] font-medium text-slate-400">
                  Chạm 1 đáp án bên trên để kiểm tra tức thì — công thức hiển thị bằng KaTeX chuẩn SGK.
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* ACADEMY METRICS BAR — DẢI SỐ LIỆU STUDIO CAO CẤP (v14.0)              */}
      {/* ===================================================================== */}
      <section aria-label="Thống kê học liệu" className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="flex items-center gap-3 rounded-2xl border border-[#DCE6EC] bg-white px-4 py-3.5 shadow-sm dark:border-[#27364F] dark:bg-[#121E31]">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700 dark:bg-teal-950/60 dark:text-teal-300">
            <Gamepad2 className="h-5 w-5" />
          </div>
          <div>
            <p className="text-lg font-extrabold leading-none text-slate-900 dark:text-white">2.073+</p>
            <p className="mt-1 text-[11px] font-bold text-slate-500 dark:text-slate-400">Câu hỏi Đấu trường</p>
          </div>
        </div>
        <div className="flex items-center gap-3 rounded-2xl border border-[#DCE6EC] bg-white px-4 py-3.5 shadow-sm dark:border-[#27364F] dark:bg-[#121E31]">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300">
            <BookOpen className="h-5 w-5" />
          </div>
          <div>
            <p className="text-lg font-extrabold leading-none text-slate-900 dark:text-white">39 Chương</p>
            <p className="mt-1 text-[11px] font-bold text-slate-500 dark:text-slate-400">Chuẩn SGK Kết nối tri thức</p>
          </div>
        </div>
        <div className="flex items-center gap-3 rounded-2xl border border-[#DCE6EC] bg-white px-4 py-3.5 shadow-sm dark:border-[#27364F] dark:bg-[#121E31]">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300">
            <Layers className="h-5 w-5" />
          </div>
          <div>
            <p className="text-lg font-extrabold leading-none text-slate-900 dark:text-white">160+ Trang</p>
            <p className="mt-1 text-[11px] font-bold text-slate-500 dark:text-slate-400">Infographic Tóm tắt</p>
          </div>
        </div>
        <div className="flex items-center gap-3 rounded-2xl border border-[#DCE6EC] bg-white px-4 py-3.5 shadow-sm dark:border-[#27364F] dark:bg-[#121E31]">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <p className="text-lg font-extrabold leading-none text-slate-900 dark:text-white">100% Miễn phí</p>
            <p className="mt-1 text-[11px] font-bold text-slate-500 dark:text-slate-400">Dành riêng học sinh lớp Thầy Tùng</p>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* VÙNG 2: LỘ TRÌNH 6 KHỐI LỚP — DẢI TIÊU ĐỀ MÀU ĐẬM RÕ RỆT            */}
      {/* ===================================================================== */}
      <section className="overflow-hidden rounded-[2rem] border-2 border-slate-300 bg-white shadow-md dark:border-slate-600 dark:bg-[#162033]">
        <div className={cn('px-5 py-5 transition-colors duration-300 sm:px-7', currentTrack.headerBannerClass)}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="inline-block rounded-full bg-black/20 px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-white">
                Vùng 2 • Lộ trình 6 khối lớp
              </span>
              <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                Khám phá chương trình từng khối lớp
              </h2>
            </div>
            <p className="text-xs font-bold text-white/90">
              Chọn khối lớp để đổi màu &amp; xem chương học chi tiết
            </p>
          </div>
        </div>

        <div className="space-y-5 p-5 sm:p-7">
          {/* 6 Grade Pill Tabs with Distinct High-Contrast Active Colors */}
          <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
            {CURRICULUM_TRACKS.map((track) => {
              const active = track.id === activeTrackId;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => setActiveTrackId(track.id)}
                  className={cn(
                    'inline-flex shrink-0 items-center gap-2 rounded-2xl border-2 px-4 py-2.5 text-xs font-extrabold transition',
                    active
                      ? track.activeTabClass
                      : 'border-slate-300 bg-slate-100 text-slate-800 hover:border-slate-500 dark:border-slate-600 dark:bg-[#1E293B] dark:text-slate-100 dark:hover:border-teal-400'
                  )}
                >
                  <span className={cn('h-2.5 w-2.5 rounded-full', active ? 'bg-white' : track.dotColor)} />
                  <span>{track.label}</span>
                </button>
              );
            })}
          </div>

          {/* Interactive Split Curriculum Preview */}
          <motion.div
            key={currentTrack.id}
            initial={{ opacity: 0.7, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22 }}
            className={cn(
              'grid gap-6 rounded-3xl border-2 bg-slate-50 p-5 dark:bg-[#0F172A] sm:p-6 lg:grid-cols-12',
              currentTrack.panelBorderClass
            )}
          >
            {/* Left: Structured Chapters Timeline */}
            <div className="min-w-0 space-y-4 lg:col-span-7">
              <div className="space-y-1.5">
                <span className={cn('inline-block rounded-full px-3 py-1 text-[11px] font-extrabold', currentTrack.badgeColor)}>
                  {currentTrack.label}
                </span>
                <h3 className="text-xl font-extrabold text-slate-950 dark:text-white sm:text-2xl">
                  {currentTrack.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                  {currentTrack.subtitle}
                </p>
              </div>

              <div className="space-y-2.5">
                {currentTrack.chapters.map((chap, idx) => (
                  <div
                    key={chap}
                    className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white px-3.5 py-2.5 shadow-2xs dark:border-slate-700 dark:bg-[#1E293B]"
                  >
                    <span
                      className={cn(
                        'mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-[11px] font-extrabold',
                        currentTrack.chapterNumClass
                      )}
                    >
                      {idx + 1}
                    </span>
                    <span className="text-xs font-bold leading-relaxed text-slate-800 dark:text-slate-100 sm:text-[13px]">
                      <RichMathText text={chap} />
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Signature KaTeX Formula Chalkboard */}
            <div className="flex min-w-0 flex-col justify-between rounded-3xl border-2 border-slate-700 bg-[#0B1120] p-6 text-white shadow-inner lg:col-span-5">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border border-white/20 bg-white/10 px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-teal-200">
                    {currentTrack.formulaBadge}
                  </span>
                  <span className="text-[11px] font-semibold text-slate-300">Công thức trọng tâm</span>
                </div>

                <div
                  className={cn(
                    'no-scrollbar max-w-full overflow-x-auto rounded-2xl border border-slate-700 bg-[#162033] px-4 py-6 text-center text-2xl font-bold leading-normal sm:text-[1.7rem]',
                    currentTrack.formulaColor
                  )}
                >
                  <MathFormula tex={currentTrack.formula} />
                </div>

                <p className="text-xs leading-relaxed text-slate-200">
                  <RichMathText text={currentTrack.recallNote} />
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {['Video 16:9', 'Infographic zoom', 'Thẻ lật Lý thuyết', 'Web Game 4 chế độ'].map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-teal-100"
                    >
                      <CheckCircle2 className="h-3 w-3 text-emerald-300" />
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <Button
                size="lg"
                className={cn('mt-6 h-11 w-full rounded-2xl text-sm font-extrabold shadow-md transition', currentTrack.ctaClass)}
                onClick={onGoStudent}
              >
                Mở lớp {currentTrack.label} ngay <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* VÙNG 3: 4 PHÂN HỆ HỌC TẬP — 4 KHỐI HEADER MÀU ĐẬM KHÁC HẲN NHAU     */}
      {/* ===================================================================== */}
      <section className="space-y-5 rounded-[2rem] border-2 border-slate-300 bg-slate-100/90 p-5 shadow-md dark:border-slate-600 dark:bg-[#111A2E] sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-amber-300 dark:bg-amber-400 dark:text-slate-950">
              Vùng 3 • Hệ sinh thái học tập 4 trong 1
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-3xl">
              Trực quan hóa toàn bộ quá trình tự học
            </h2>
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-12">
          {/* Bento 1 (7 cols — Solid Teal Header): Phòng học Video 16:9 + Infographic */}
          <div className="flex min-w-0 flex-col justify-between overflow-hidden rounded-3xl border-2 border-teal-500/80 bg-white shadow-md dark:border-teal-400/70 dark:bg-[#162033] lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 bg-teal-700 px-5 py-3.5 text-white">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-teal-200">Phòng học 2 trong 1</span>
                <h3 className="text-base font-extrabold text-white">Xem Video 16:9 song song Infographic tóm tắt</h3>
              </div>
              <Button size="sm" className="rounded-xl bg-white text-xs font-extrabold text-teal-900 hover:bg-teal-50" onClick={onGoStudent}>
                Vào phòng học <ArrowRight className="ml-1 h-3.5 w-3.5" />
              </Button>
            </div>
            <div className="p-5">
              <p className="text-xs font-medium leading-relaxed text-slate-700 dark:text-slate-200">
                Không cần chuyển tab: vừa nghe giảng vừa phóng to – thu nhỏ sơ đồ công thức ngay bên cạnh.
              </p>

            {/* Live UI Mockup */}
            <div className="mt-5 grid gap-3 rounded-2xl border border-slate-200/80 bg-[#F4F8F7] p-3 dark:border-teal-900/60 dark:bg-[#071417] sm:grid-cols-5">
              <div className="flex flex-col justify-between rounded-xl bg-gradient-to-br from-[#072629] to-[#0D1E26] p-3.5 text-white sm:col-span-3">
                <div className="flex items-center justify-between text-[10px] font-bold text-teal-200">
                  <span>Bài 2. Căn thức bậc hai</span>
                  <span className="rounded bg-white/10 px-1.5 py-0.5">HD 16:9</span>
                </div>
                <div className="my-4 flex items-center justify-center">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-teal-500 text-white shadow-lg">
                    <Play className="ml-0.5 h-5 w-5 fill-white" />
                  </span>
                </div>
                <div className="space-y-1">
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/15">
                    <div className="h-full w-2/3 rounded-full bg-teal-400" />
                  </div>
                  <div className="flex justify-between text-[10px] text-teal-200/75">
                    <span>11:24</span>
                    <span>16:40</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col justify-between rounded-xl border border-amber-200/90 bg-amber-50/70 p-3 dark:border-amber-800/60 dark:bg-amber-950/30 sm:col-span-2">
                <div className="flex items-center justify-between text-[10px] font-extrabold text-amber-800 dark:text-amber-300">
                  <span>INFOGRAPHIC</span>
                  <ZoomIn className="h-3.5 w-3.5" />
                </div>
                <div className="my-2 rounded-lg bg-white/90 px-2 py-3 text-center text-base font-bold text-teal-800 shadow-2xs dark:bg-[#0B1C20] dark:text-teal-200">
                  <MathFormula tex="\sqrt{A^2} = |A|" />
                </div>
                <div className="text-[10px] font-semibold text-amber-900/80 dark:text-amber-200/80">
                  Tóm tắt trực quan — hỗ trợ phóng to 200%
                </div>
              </div>
            </div>
            </div>
          </div>

          {/* Bento 2 (5 cols — Solid Emerald Header): Interactive 3D Flashcard Flip */}
          <div className="flex min-w-0 flex-col justify-between overflow-hidden rounded-3xl border-2 border-emerald-500/80 bg-white shadow-md dark:border-emerald-400/70 dark:bg-[#162033] lg:col-span-5">
            <div className="bg-emerald-700 px-5 py-3.5 text-white">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-200">Ôn trí nhớ 4 chế độ</span>
              <h3 className="text-base font-extrabold text-white">Thẻ lật Lý thuyết 3D &amp; Nối ô 2 bên</h3>
            </div>
            <div className="p-5">
              <p className="text-xs font-medium leading-relaxed text-slate-700 dark:text-slate-200">
                Chạm vào tấm thẻ bên dưới để thử hiệu ứng lật kiểm tra trí nhớ công thức ngay!
              </p>

            <button
              type="button"
              onClick={() => setCardFlipped((v) => !v)}
              className="perspective-1000 group mt-4 block h-36 w-full text-left"
              aria-label="Chạm để lật thử thẻ lý thuyết"
            >
              <div
                className={cn(
                  'preserve-3d relative h-full w-full transition-transform duration-500',
                  cardFlipped ? 'rotate-y-180' : ''
                )}
              >
                {/* Front Face */}
                <div className="backface-hidden absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-teal-700/20 bg-gradient-to-br from-[#0B3B3D] to-[#082226] p-4 text-center text-white shadow-md">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-teal-200">
                    Mặt trước • Chạm để lật
                  </span>
                  <div className="mt-2 text-lg font-extrabold text-amber-200">
                    <MathFormula tex="(A + B)^2 = \; ?" />
                  </div>
                  <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-teal-200/80">
                    <RotateCw className="h-3 w-3" /> Lật xem đáp án
                  </span>
                </div>
                {/* Back Face */}
                <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-emerald-300 bg-emerald-50 p-4 text-center text-emerald-950 shadow-md dark:border-emerald-700 dark:bg-emerald-950/80 dark:text-emerald-100">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                    Đáp án chuẩn SGK
                  </span>
                  <div className="mt-2 text-lg font-extrabold text-emerald-800 dark:text-emerald-200">
                    <MathFormula tex="A^2 + 2AB + B^2" />
                  </div>
                  <span className="mt-2 text-[11px] font-semibold text-emerald-700/80 dark:text-emerald-300">
                    Chạm lần nữa để lật lại
                  </span>
                </div>
              </div>
            </button>
            </div>
          </div>

          {/* Bento 3 (5 cols — Solid Amber Header): Web Game 4 Chế Độ & Bục Top 3 */}
          <div className="flex min-w-0 flex-col justify-between overflow-hidden rounded-3xl border-2 border-amber-500/80 bg-white shadow-md dark:border-amber-400/70 dark:bg-[#162033] lg:col-span-5">
            <div className="flex items-center justify-between gap-2 bg-amber-600 px-5 py-3.5 text-white">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-100">Web Game 4 Chế Độ • 1.605 Câu</span>
                <h3 className="text-base font-extrabold text-white">Đấu trường, Siêu tốc, Leo Tháp &amp; Boss</h3>
              </div>
              <Trophy className="h-5 w-5 shrink-0 text-yellow-200" />
            </div>
            <div className="p-5">
              <p className="text-xs font-medium leading-relaxed text-slate-700 dark:text-slate-200">
                Thi Chặng Lần 1 tính XP + 3⭐, thử thách Siêu tốc 60s, Leo Tháp 3 tim, Đấu Boss &amp; làm Nhiệm vụ ngày!
              </p>

            {/* Mini Top 3 Podium */}
            <div className="mt-5 grid grid-cols-3 items-end gap-2 rounded-2xl border border-slate-100 bg-[#F8FAF9] px-3 pt-4 pb-3 text-center dark:border-teal-900/40 dark:bg-[#071417]">
              <div className="space-y-1">
                <div className="text-[11px] font-bold text-slate-600 dark:text-slate-300">Minh Anh</div>
                <div className="flex h-14 flex-col items-center justify-center rounded-t-xl bg-slate-200/90 text-xs font-extrabold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                  <span>#2</span>
                  <span className="text-[10px] font-semibold">820 XP</span>
                </div>
              </div>
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1 text-[11px] font-extrabold text-amber-700 dark:text-amber-300">
                  <Crown className="h-3 w-3 text-amber-500" /> Gia Bảo
                </div>
                <div className="flex h-20 flex-col items-center justify-center rounded-t-xl bg-gradient-to-b from-amber-400 to-amber-500 text-xs font-extrabold text-amber-950 shadow-sm">
                  <span>#1</span>
                  <span className="text-[10px] font-bold">1.240 XP</span>
                </div>
              </div>
              <div className="space-y-1">
                <div className="text-[11px] font-bold text-slate-600 dark:text-slate-300">Khánh Linh</div>
                <div className="flex h-11 flex-col items-center justify-center rounded-t-xl bg-teal-100 text-xs font-extrabold text-teal-800 dark:bg-teal-950 dark:text-teal-200">
                  <span>#3</span>
                  <span className="text-[10px] font-semibold">760 XP</span>
                </div>
              </div>
            </div>

              <Button
                size="sm"
                className="mt-4 w-full rounded-xl bg-amber-500 text-xs font-extrabold text-slate-950 hover:bg-amber-400"
                onClick={onGoGame || onGoStudent}
              >
                Mở Web Game Toán học <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
              </Button>
            </div>
          </div>

          {/* Bento 4 (7 cols — Solid Indigo Header): Diễn Đàn Ẩn Danh & Chat 1-1 */}
          <div className="flex min-w-0 flex-col justify-between overflow-hidden rounded-3xl border-2 border-indigo-500/80 bg-white shadow-md dark:border-indigo-400/70 dark:bg-[#162033] lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 bg-indigo-700 px-5 py-3.5 text-white">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-indigo-200">Cộng đồng lớp học</span>
                <h3 className="text-base font-extrabold text-white">Diễn đàn Ẩn danh, 5 Biểu cảm &amp; Hỏi thầy 1–1</h3>
              </div>
              <Button size="sm" className="rounded-xl bg-white text-xs font-extrabold text-indigo-900 hover:bg-indigo-50" onClick={onGoForum || onGoStudent}>
                Mở Diễn đàn <ArrowRight className="ml-1 h-3.5 w-3.5" />
              </Button>
            </div>
            <div className="p-5">
              <p className="text-xs font-medium leading-relaxed text-slate-700 dark:text-slate-200">
                Học sinh tự tin hỏi bài với chế độ ẩn danh, chèn nhanh ký hiệu Toán (`√, Δ, ∠`) và nhận lời giải kèm ảnh.
              </p>

            {/* Mini Forum Thread Mockup */}
            <div className="mt-5 space-y-2.5 rounded-2xl border border-slate-200/80 bg-[#F7FAF9] p-4 dark:border-teal-900/50 dark:bg-[#071417]">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-slate-700 text-white">
                    <EyeOff className="h-3.5 w-3.5" />
                  </span>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">
                    Học sinh ẩn danh{' '}
                    <span className="ml-1 rounded-full bg-teal-50 px-2 py-0.5 text-[10px] font-bold text-teal-700 dark:bg-teal-950 dark:text-teal-300">
                      Toán 9
                    </span>
                  </div>
                </div>
                <span className="text-[10px] font-semibold text-amber-600 dark:text-amber-400">Tự xóa sau 10 ngày</span>
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-200">
                <RichMathText text="Thầy ơi khi tính $\Delta = b^2 - 4ac$ mà gặp hệ số $b$ chẵn thì dùng $\Delta'$ có nhanh hơn không ạ? 🤔" />
              </p>
              <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold">
                <span className="rounded-full bg-white px-2.5 py-0.5 text-slate-700 ring-1 ring-slate-200 dark:bg-[#0D1E22] dark:text-slate-200 dark:ring-teal-900">
                  👍 4
                </span>
                <span className="rounded-full bg-rose-50 px-2.5 py-0.5 text-rose-600 ring-1 ring-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:ring-rose-800">
                  ❤️ 6
                </span>
                <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-amber-700 ring-1 ring-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:ring-amber-800">
                  💡 3
                </span>
              </div>
              <div className="rounded-xl bg-teal-50/90 px-3 py-2 text-xs text-teal-950 ring-1 ring-teal-200/80 dark:bg-teal-950/50 dark:text-teal-100 dark:ring-teal-800">
                <span className="font-extrabold text-teal-700 dark:text-teal-300">Thầy Tùng (Giáo viên): </span>
                <RichMathText text="Đúng rồi em! Khi $b = 2b'$, dùng $\Delta' = (b')^2 - ac$ giúp số gọn hơn hẳn nhé." />
              </div>
            </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* VÙNG 4: KHỐI THƯƠNG HIỆU TOÁN THẦY TÙNG & BẮT ĐẦU 3 BƯỚC              */}
      {/* ===================================================================== */}
      <section className="overflow-hidden rounded-[2rem] border-2 border-slate-700 border-t-4 border-t-amber-400 bg-[#0F172A] p-6 text-white shadow-xl sm:p-8 lg:p-10">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div className="flex items-center gap-3.5">
              {!logoBroken ? (
                <img
                  src={brandLogoUrl}
                  alt="Huy hiệu Toán Thầy Tùng"
                  onError={() => setLogoBroken(true)}
                  className="h-14 w-14 rounded-full bg-[#FCF9EC] object-cover shadow-lg ring-2 ring-amber-300/60"
                />
              ) : (
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-teal-500 text-lg font-black text-white">
                  TT
                </span>
              )}
              <div>
                <div className="text-lg font-extrabold tracking-tight">TOÁN THẦY TÙNG</div>
                <div className="text-xs font-medium text-teal-200/85">Hiểu gốc Lý thuyết — Tự tin Giải toán</div>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-teal-100/85">
              Hệ thống học liệu riêng tư, không quảng cáo, vận hành nhẹ nhàng trên cả máy tính lẫn điện thoại để học sinh
              tập trung 100% vào bài giảng.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <Button
                size="lg"
                className="h-11 rounded-2xl bg-white px-5 text-sm font-extrabold text-teal-950 hover:bg-teal-50"
                onClick={onGoStudent}
              >
                Vào lớp học của em <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-11 rounded-2xl border-white/25 bg-white/10 px-4 text-xs font-bold text-white hover:bg-white/20 hover:text-white"
                onClick={onGoAdmin}
              >
                <GraduationCap className="mr-1.5 h-4 w-4" /> Khu vực Giáo viên
              </Button>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 lg:col-span-7">
            {[
              {
                num: '01',
                title: 'Nhận mã HS',
                desc: 'Dùng mã học sinh (HS001...) & mật khẩu thầy cấp. Không cần Gmail.',
              },
              {
                num: '02',
                title: 'Học Video & Thẻ lật',
                desc: 'Mở đúng lớp được phân quyền, xem Video + Infographic và ôn lý thuyết.',
              },
              {
                num: '03',
                title: 'Đấu trường & Hỏi bài',
                desc: 'Tích điểm XP trên Bảng Vàng hoặc gửi ảnh hỏi bài thầy 1–1 & Diễn đàn.',
              },
            ].map((step) => (
              <div
                key={step.num}
                className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-xs"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-amber-400 text-xs font-extrabold text-slate-950">
                  {step.num}
                </span>
                <h3 className="mt-3 text-sm font-extrabold text-white">{step.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-teal-100/80">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4 text-[11px] text-teal-200/75">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-300" /> Bảo mật phiên học sinh • Chỉ mở đúng khối lớp được cấp quyền
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MessageSquareHeart className="h-3.5 w-3.5 text-amber-300" /> Diễn đàn tự dọn sau 10 ngày • Chat 1–1 tự dọn sau 48h
          </span>
        </div>
      </section>
    </div>
  );
}
