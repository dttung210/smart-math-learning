import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Box,
  CheckCircle2,
  Compass,
  Crown,
  ExternalLink,
  EyeOff,
  Gamepad2,
  Gem,
  GraduationCap,
  Layers,
  MessageSquareHeart,
  Play,
  RotateCw,
  ShieldCheck,
  Sparkles,
  Target,
  Trophy,
  Zap,
  ZoomIn,
} from 'lucide-react';
import brandLogoUrl from '@/assets/brand-logo.jpg';
import mathverseHeroUrl from '@/assets/mathverse-hero.jpg';
import { Button } from '@/components/ui/button';
import { MathFormula, RichMathText } from '@/components/MathText';
import { getGameLevelInfo } from '@/lib/api';
import { cn } from '@/lib/utils';

interface MiniChallenge {
  id: string;
  gradeLabel: string;
  topic: string;
  prompt: string;
  options: { key: string; label: string }[];
  correctKey: string;
  explanation: string;
  infographicTitle: string;
  infographicFormula: string;
  infographicTip: string;
  flashcardFront: string;
  flashcardBack: string;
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
    infographicTitle: 'Nhân chia hai lũy thừa cùng cơ số',
    infographicFormula: 'a^m \\cdot a^n = a^{m+n} \\quad | \\quad a^m : a^n = a^{m-n}',
    infographicTip: 'Giữ nguyên cơ số $a$, nhân thì cộng số mũ, chia thì trừ số mũ ($a \\neq 0, m \\ge n$).',
    flashcardFront: 'Quy ước $a^0$ (với $a \\neq 0$) và $a^1$ bằng bao nhiêu?',
    flashcardBack: '$a^0 = 1 \\quad \\text{và} \\quad a^1 = a$',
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
    infographicTitle: 'Tính chất dãy tỉ số bằng nhau',
    infographicFormula: '\\frac{a}{b} = \\frac{c}{d} = \\frac{a + c}{b + d} = \\frac{a - c}{b - d}',
    infographicTip: 'Nhân chéo $ad = bc$ để tìm nhanh thành phần chưa biết trong tỉ lệ thức.',
    flashcardFront: 'Tổng ba góc trong một tam giác bất kỳ bằng bao nhiêu độ?',
    flashcardBack: '$\\widehat{A} + \\widehat{B} + \\widehat{C} = 180^\\circ$',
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
    infographicTitle: 'Bộ 3 Hằng đẳng thức hay dùng nhất',
    infographicFormula: 'A^2 - B^2 = (A - B)(A + B)',
    infographicTip: 'Nhớ tách dấu trừ ở $(A - B)^2 = A^2 - 2AB + B^2$ — đừng quên $2AB$!',
    flashcardFront: 'Phát biểu hệ quả Định lí Thalès khi $MN \\parallel BC$ ($M \\in AB, N \\in AC$)?',
    flashcardBack: '$\\frac{AM}{AB} = \\frac{AN}{AC} = \\frac{MN}{BC}$',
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
    infographicTitle: 'Công thức nghiệm & Hệ thức Viète',
    infographicFormula: 'x_1 + x_2 = -\\frac{b}{a} \\quad \\text{và} \\quad x_1 \\cdot x_2 = \\frac{c}{a}',
    infographicTip: 'Luôn kiểm tra điều kiện $\\Delta = b^2 - 4ac \\ge 0$ trước khi áp dụng hệ thức Viète!',
    flashcardFront: 'Hằng đẳng thức căn bậc hai $\\sqrt{A^2}$ cho kết quả gì?',
    flashcardBack: '$\\sqrt{A^2} = |A| = \\begin{cases} A & \\text{nếu } A \\ge 0 \\\\ -A & \\text{nếu } A < 0 \\end{cases}$',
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
    activeTabClass: 'border-sky-600 bg-sky-600 text-white shadow-sm',
    headerBannerClass: 'bg-gradient-to-r from-sky-600 to-blue-700 text-white',
    panelBorderClass: 'border-sky-200 dark:border-sky-800/70',
    chapterNumClass: 'bg-sky-600 text-white',
    ctaClass: 'bg-sky-600 text-white hover:bg-sky-500',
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
    activeTabClass: 'border-emerald-600 bg-emerald-600 text-white shadow-sm',
    headerBannerClass: 'bg-gradient-to-r from-emerald-600 to-green-700 text-white',
    panelBorderClass: 'border-emerald-200 dark:border-emerald-800/70',
    chapterNumClass: 'bg-emerald-600 text-white',
    ctaClass: 'bg-emerald-600 text-white hover:bg-emerald-500',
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
    activeTabClass: 'border-[#0B4F50] bg-[#0B4F50] text-white shadow-sm dark:border-teal-500 dark:bg-teal-600',
    headerBannerClass: 'bg-gradient-to-r from-teal-700 to-cyan-700 text-white',
    panelBorderClass: 'border-teal-200 dark:border-teal-800/70',
    chapterNumClass: 'bg-teal-600 text-white',
    ctaClass: 'bg-teal-600 text-white hover:bg-teal-500',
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
    activeTabClass: 'border-amber-600 bg-amber-600 text-white shadow-sm',
    headerBannerClass: 'bg-gradient-to-r from-amber-600 to-orange-600 text-white',
    panelBorderClass: 'border-amber-200 dark:border-amber-800/70',
    chapterNumClass: 'bg-amber-600 text-white',
    ctaClass: 'bg-amber-500 text-slate-950 hover:bg-amber-400',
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
    activeTabClass: 'border-indigo-600 bg-indigo-600 text-white shadow-sm',
    headerBannerClass: 'bg-gradient-to-r from-indigo-600 to-violet-700 text-white',
    panelBorderClass: 'border-indigo-200 dark:border-indigo-800/70',
    chapterNumClass: 'bg-indigo-600 text-white',
    ctaClass: 'bg-indigo-600 text-white hover:bg-indigo-500',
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
    activeTabClass: 'border-rose-600 bg-rose-600 text-white shadow-sm',
    headerBannerClass: 'bg-gradient-to-r from-rose-600 to-pink-700 text-white',
    panelBorderClass: 'border-rose-200 dark:border-rose-800/70',
    chapterNumClass: 'bg-rose-600 text-white',
    ctaClass: 'bg-rose-600 text-white hover:bg-rose-500',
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

interface HomeSummary {
  authenticated: boolean;
  student?: { fullName: string; gradeLevel: number };
  wallet?: { totalXp: number; diamonds: number };
  topThree?: Array<{ fullName: string; totalXp: number }>;
}

export function HomeLanding({
  isAuthenticated = false,
  onGoStudent,
  onGoAdmin,
  onGoGame,
  onGoForum,
  onGoMathVerse,
}: {
  isAuthenticated?: boolean;
  onGoStudent: () => void;
  onGoAdmin: () => void;
  onGoGame?: () => void;
  onGoForum?: () => void;
  onGoMathVerse?: () => void;
}) {
  const [challengeGrade, setChallengeGrade] = useState('9');
  const [heroDemoTab, setHeroDemoTab] = useState<'quiz' | 'infographic' | 'flashcard'>('quiz');
  const [heroCardFlipped, setHeroCardFlipped] = useState(false);
  const [pickedOption, setPickedOption] = useState<string | null>(null);
  const [activeTrackId, setActiveTrackId] = useState('9');
  const [cardFlipped, setCardFlipped] = useState(false);
  const [logoBroken, setLogoBroken] = useState(false);
  const [announcements, setAnnouncements] = useState<Array<{ id: string; content: string; tone: string }>>([]);
  const [homeSummary, setHomeSummary] = useState<HomeSummary | null>(null);

  useEffect(() => {
    fetch('/api/announcements/active')
      .then((r) => r.json())
      .then((d) => {
        if (d?.ok && Array.isArray(d.announcements)) setAnnouncements(d.announcements);
      })
      .catch(() => {});

    fetch('/api/home/summary', { credentials: 'include' })
      .then((r) => r.json())
      .then((d) => {
        if (d?.ok) setHomeSummary(d as HomeSummary);
      })
      .catch(() => {});
  }, []);

  const currentChallenge = MINI_CHALLENGES.find((c) => c.id === challengeGrade) || MINI_CHALLENGES[3];
  const currentTrack = CURRICULUM_TRACKS.find((t) => t.id === activeTrackId) || CURRICULUM_TRACKS[3];
  const isCorrect = pickedOption === currentChallenge.correctKey;
  const studentLevel = homeSummary?.authenticated ? getGameLevelInfo(homeSummary.wallet?.totalXp || 0) : null;

  return (
    <div className="space-y-8 sm:space-y-10">
      {/* THÔNG BÁO GHIM CỦA THẦY TÙNG */}
      {announcements.length > 0 && (
        <div className="space-y-2">
          {announcements.map((ann) => (
            <div
              key={ann.id}
              className={cn(
                'flex items-center gap-2.5 rounded-2xl border px-4 py-2.5 text-xs font-bold shadow-2xs sm:text-sm',
                ann.tone === 'amber'
                  ? 'border-amber-300 bg-amber-50 text-amber-950 dark:border-amber-500/60 dark:bg-amber-950/50 dark:text-amber-200'
                  : ann.tone === 'rose'
                    ? 'border-rose-300 bg-rose-50 text-rose-950 dark:border-rose-500/60 dark:bg-rose-950/50 dark:text-rose-200'
                    : ann.tone === 'indigo'
                      ? 'border-indigo-300 bg-indigo-50 text-indigo-950 dark:border-indigo-500/60 dark:bg-indigo-950/50 dark:text-indigo-200'
                      : 'border-teal-300 bg-teal-50 text-teal-950 dark:border-teal-500/60 dark:bg-teal-950/50 dark:text-teal-200'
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
      {/* TẦNG 1: HERO NỀN ĐẬM THEO GÓI MÀU ↔ HỘP HỌC THỬ 3-TRONG-1 TƯƠNG PHẢN */}
      {/* ===================================================================== */}
      <section
        style={{ background: 'var(--hero-gradient)' }}
        className="relative overflow-hidden rounded-[2rem] border-2 border-white/15 p-5 text-white shadow-[0_24px_60px_-20px_rgba(11,79,80,0.45)] sm:p-8 lg:p-10"
      >
        <div aria-hidden="true" className="math-grid-bg pointer-events-none absolute inset-0 opacity-70" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-white/10 blur-3xl"
        />

        <div className="relative grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Cột Trái (6/12): Editorial Headline & Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="min-w-0 space-y-6 lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 py-1 pl-1.5 pr-4 text-xs font-extrabold text-amber-200 backdrop-blur-sm">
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
              <span>HỌC VIỆN TOÁN THẦY TÙNG • SGK KNTT</span>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.3rem]">
                Hiểu bản chất Toán học.
                <br />
                <span className="text-amber-300">Chinh phục mọi kỳ thi.</span>
              </h1>
              <p className="max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
                Không học vẹt công thức: kết hợp <strong className="text-white">Video 16:9</strong> song song{' '}
                <strong className="text-white">Infographic</strong> trực quan,{' '}
                <strong className="text-white">Thẻ lật 3D</strong>,{' '}
                <strong className="text-white">Đấu trường Game 3 cấp độ</strong> và{' '}
                <strong className="text-white">Hỏi đáp 1–1</strong> cùng Thầy Tùng.
              </p>
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3">
              <Button
                size="lg"
                className="h-12 rounded-2xl bg-yellow-400 px-6 text-sm font-extrabold text-slate-950 shadow-[0_12px_28px_-8px_rgba(250,204,21,0.75)] transition hover:-translate-y-0.5 hover:bg-yellow-300"
                onClick={onGoStudent}
              >
                {homeSummary?.authenticated ? 'Tiếp tục học ngay' : 'Đăng nhập Học sinh'}{' '}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                size="lg"
                className="h-12 rounded-2xl bg-orange-500 px-5 text-sm font-extrabold text-white shadow-[0_12px_28px_-8px_rgba(249,115,22,0.65)] transition hover:-translate-y-0.5 hover:bg-orange-400"
                onClick={onGoGame || onGoStudent}
              >
                <Gamepad2 className="mr-2 h-4 w-4 text-white" /> Đấu trường Trò chơi
              </Button>
              <button
                type="button"
                onClick={onGoAdmin}
                className="inline-flex h-12 items-center gap-1.5 rounded-2xl border border-white/25 bg-white/10 px-3.5 text-xs font-bold text-white transition hover:bg-white/20"
              >
                <GraduationCap className="h-4 w-4" /> Khu vực Giáo viên
              </button>
            </div>
          </motion.div>

          {/* Cột Phải (6/12): Hộp Học Thử Tương tác 3-trong-1 */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.06 }}
            className="min-w-0 lg:col-span-6"
          >
            <div className="rounded-3xl border border-[#DCE6EC] bg-[#F5F8FA] p-4 shadow-sm dark:border-[#27364F] dark:bg-[#09111E] sm:p-5">
              {/* Header: 3 Interactive Demo Mode Tabs + Grade Selector */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
                <div className="inline-flex rounded-xl bg-white p-1 shadow-2xs ring-1 ring-[#DCE6EC] dark:bg-[#121E31] dark:ring-[#27364F]">
                  {[
                    { id: 'quiz' as const, label: 'Giải nhanh' },
                    { id: 'infographic' as const, label: 'Infographic' },
                    { id: 'flashcard' as const, label: 'Lật thẻ' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => {
                        setHeroDemoTab(tab.id);
                        setHeroCardFlipped(false);
                      }}
                      className={cn(
                        'rounded-lg px-2.5 py-1.5 text-[11px] font-extrabold transition',
                        heroDemoTab === tab.id
                          ? 'bg-[#0B4F50] text-white dark:bg-teal-500 dark:text-slate-950'
                          : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                      )}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1">
                  {MINI_CHALLENGES.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setChallengeGrade(item.id);
                        setPickedOption(null);
                        setHeroCardFlipped(false);
                      }}
                      className={cn(
                        'rounded-lg px-2 py-1 text-[11px] font-extrabold transition',
                        challengeGrade === item.id
                          ? 'bg-amber-400 text-slate-950 shadow-2xs'
                          : 'bg-white text-slate-600 ring-1 ring-[#DCE6EC] hover:bg-slate-50 dark:bg-[#121E31] dark:text-slate-300 dark:ring-[#27364F]'
                      )}
                    >
                      {item.gradeLabel}
                    </button>
                  ))}
                </div>
              </div>

              {/* TAB 1: MINI QUIZ KATEX */}
              {heroDemoTab === 'quiz' && (
                <div className="rounded-2xl border border-[#DCE6EC] bg-white p-4 dark:border-[#27364F] dark:bg-[#121E31]">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-teal-700 dark:text-teal-300">
                    <span className="inline-flex items-center gap-1">
                      <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                      {currentChallenge.gradeLabel} • {currentChallenge.topic}
                    </span>
                    <span className="rounded-full bg-teal-50 px-2 py-0.5 text-[10px] font-extrabold text-teal-700 dark:bg-teal-950/70 dark:text-teal-300">
                      KaTeX chuẩn SGK
                    </span>
                  </div>
                  <div className="mt-2.5 text-sm font-bold leading-relaxed text-slate-900 dark:text-white">
                    <RichMathText text={currentChallenge.prompt} />
                  </div>

                  <div className="mt-3.5 grid gap-2 sm:grid-cols-2">
                    {currentChallenge.options.map((opt) => {
                      const chosen = pickedOption === opt.key;
                      const right = opt.key === currentChallenge.correctKey;
                      return (
                        <button
                          key={opt.key}
                          type="button"
                          onClick={() => setPickedOption(opt.key)}
                          className={cn(
                            'flex items-center gap-2 rounded-xl border px-3 py-2 text-left text-xs font-bold transition',
                            pickedOption === null
                              ? 'border-[#DCE6EC] bg-[#F5F8FA] text-slate-800 hover:border-teal-500 hover:bg-teal-50/60 dark:border-[#27364F] dark:bg-[#09111E] dark:text-slate-100'
                              : right
                                ? 'border-emerald-500 bg-emerald-50 text-emerald-950 dark:bg-emerald-950/60 dark:text-emerald-100'
                                : chosen
                                  ? 'border-rose-400 bg-rose-50 text-rose-900 dark:bg-rose-950/60 dark:text-rose-200'
                                  : 'border-[#DCE6EC] bg-[#F5F8FA] text-slate-400 opacity-65 dark:border-[#27364F] dark:bg-[#09111E]'
                          )}
                        >
                          <span
                            className={cn(
                              'flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-[10px] font-extrabold',
                              pickedOption !== null && right
                                ? 'bg-emerald-600 text-white'
                                : chosen && !right
                                  ? 'bg-rose-500 text-white'
                                  : 'bg-white text-slate-700 ring-1 ring-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:ring-slate-700'
                            )}
                          >
                            {opt.key}
                          </span>
                          <span className="min-w-0 flex-1">
                            <RichMathText text={opt.label} />
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {pickedOption ? (
                    <div
                      className={cn(
                        'mt-3 rounded-xl px-3.5 py-2.5 text-xs leading-relaxed',
                        isCorrect
                          ? 'bg-emerald-50 text-emerald-950 ring-1 ring-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-100 dark:ring-emerald-800'
                          : 'bg-amber-50 text-amber-950 ring-1 ring-amber-200 dark:bg-amber-950/50 dark:text-amber-100 dark:ring-amber-800'
                      )}
                    >
                      <div className="flex items-center gap-1.5 font-extrabold">
                        <CheckCircle2 className={cn('h-4 w-4', isCorrect ? 'text-emerald-600' : 'text-amber-600')} />
                        {isCorrect ? 'Chính xác! Rất vững kiến thức.' : `Đáp án đúng là ${currentChallenge.correctKey}.`}
                      </div>
                      <div className="mt-1">
                        <RichMathText text={currentChallenge.explanation} />
                      </div>
                    </div>
                  ) : (
                    <div className="mt-3 text-center text-[11px] font-semibold text-slate-400">
                      Chạm 1 đáp án để kiểm tra tư duy ngay tức thì.
                    </div>
                  )}
                </div>
              )}

              {/* TAB 2: INFOGRAPHIC PREVIEW */}
              {heroDemoTab === 'infographic' && (
                <div className="rounded-2xl border border-[#DCE6EC] bg-white p-4 dark:border-[#27364F] dark:bg-[#121E31]">
                  <div className="flex items-center justify-between text-[11px] font-extrabold text-amber-700 dark:text-amber-300">
                    <span>INFOGRAPHIC TRỌNG TÂM • {currentChallenge.gradeLabel.toUpperCase()}</span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-[10px] dark:bg-amber-950/60">
                      <ZoomIn className="h-3 w-3" /> Có nút Phóng to 200%
                    </span>
                  </div>
                  <div className="mt-2.5 text-sm font-extrabold text-slate-900 dark:text-white">
                    {currentChallenge.infographicTitle}
                  </div>
                  <div className="my-3 rounded-xl border border-teal-200/80 bg-[#0B4F50] px-3 py-4 text-center text-base font-bold text-amber-200 shadow-inner">
                    <MathFormula tex={currentChallenge.infographicFormula} />
                  </div>
                  <div className="rounded-xl bg-[#F5F8FA] px-3 py-2 text-xs font-medium text-slate-700 dark:bg-[#09111E] dark:text-slate-200">
                    <strong className="text-[#0B4F50] dark:text-teal-300">Mẹo Thầy Tùng: </strong>
                    <RichMathText text={currentChallenge.infographicTip} />
                  </div>
                </div>
              )}

              {/* TAB 3: INTERACTIVE FLASHCARD */}
              {heroDemoTab === 'flashcard' && (
                <div className="rounded-2xl border border-[#DCE6EC] bg-white p-4 dark:border-[#27364F] dark:bg-[#121E31]">
                  <div className="mb-2 flex items-center justify-between text-[11px] font-extrabold text-emerald-700 dark:text-emerald-300">
                    <span>THẺ LẬT GHI NHỚ • {currentChallenge.gradeLabel.toUpperCase()}</span>
                    <span className="text-[10px] text-slate-400">Chạm vào thẻ để lật</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setHeroCardFlipped((v) => !v)}
                    className="perspective-1000 block h-40 w-full text-left"
                    aria-label="Lật thẻ thử nghiệm"
                  >
                    <div
                      className={cn(
                        'preserve-3d relative h-full w-full transition-transform duration-500',
                        heroCardFlipped ? 'rotate-y-180' : ''
                      )}
                    >
                      <div className="backface-hidden absolute inset-0 flex flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-[#0B4F50] to-[#082B33] p-4 text-center text-white shadow-md">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-teal-200">
                          Câu hỏi lý thuyết
                        </span>
                        <div className="mt-2 text-sm font-bold leading-relaxed text-white">
                          <RichMathText text={currentChallenge.flashcardFront} />
                        </div>
                        <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold text-amber-300">
                          <RotateCw className="h-3 w-3" /> Chạm để xem công thức
                        </span>
                      </div>
                      <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col items-center justify-center rounded-2xl border-2 border-emerald-400 bg-emerald-50 p-4 text-center text-emerald-950 shadow-md dark:bg-emerald-950/80 dark:text-emerald-100">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                          Công thức chuẩn SGK
                        </span>
                        <div className="mt-2 text-base font-extrabold text-emerald-900 dark:text-emerald-100">
                          <RichMathText text={currentChallenge.flashcardBack} />
                        </div>
                      </div>
                    </div>
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* ACADEMY METRICS BAR — 4 THẺ SỐ LIỆU VIỀN MÀU TƯƠNG PHẢN               */}
      {/* ===================================================================== */}
      <section aria-label="Thống kê học liệu" className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="flex items-center gap-3 rounded-2xl border-2 border-teal-400/70 bg-card px-4 py-3.5 shadow-sm dark:border-teal-500/50">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-600 text-white">
            <Gamepad2 className="h-5 w-5" />
          </div>
          <div>
            <p className="text-lg font-extrabold leading-none text-foreground">2.073+</p>
            <p className="mt-1 text-[11px] font-bold text-muted-foreground">Câu hỏi Đấu trường</p>
          </div>
        </div>
        <div className="flex items-center gap-3 rounded-2xl border-2 border-amber-400/70 bg-card px-4 py-3.5 shadow-sm dark:border-amber-500/50">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500 text-slate-950">
            <BookOpen className="h-5 w-5" />
          </div>
          <div>
            <p className="text-lg font-extrabold leading-none text-foreground">39 Chương</p>
            <p className="mt-1 text-[11px] font-bold text-muted-foreground">Chuẩn SGK Kết nối tri thức</p>
          </div>
        </div>
        <div className="flex items-center gap-3 rounded-2xl border-2 border-sky-400/70 bg-card px-4 py-3.5 shadow-sm dark:border-sky-500/50">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-600 text-white">
            <Layers className="h-5 w-5" />
          </div>
          <div>
            <p className="text-lg font-extrabold leading-none text-foreground">160+ Trang</p>
            <p className="mt-1 text-[11px] font-bold text-muted-foreground">Infographic Tóm tắt</p>
          </div>
        </div>
        <div className="flex items-center gap-3 rounded-2xl border-2 border-emerald-400/70 bg-card px-4 py-3.5 shadow-sm dark:border-emerald-500/50">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <p className="text-lg font-extrabold leading-none text-foreground">100% Miễn phí</p>
            <p className="mt-1 text-[11px] font-bold text-muted-foreground">Dành riêng học sinh lớp Thầy Tùng</p>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* TẦNG 2: DẢI CÁ NHÂN HÓA (KHI ĐĂNG NHẬP) & LỘ TRÌNH 6 KHỐI LỚP         */}
      {/* ===================================================================== */}
      {homeSummary?.authenticated && homeSummary.student && studentLevel && (
        <section className="grid gap-4 rounded-3xl border border-teal-200 bg-gradient-to-r from-[#0B4F50] via-[#0F3D5E] to-[#121E31] p-5 text-white shadow-md lg:grid-cols-12 lg:items-center">
          <div className="space-y-2 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-amber-400 px-2.5 py-0.5 text-[10px] font-black uppercase text-slate-950">
                LV. {studentLevel.level} • {studentLevel.title}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-xs font-extrabold text-amber-200">
                <Zap className="h-3.5 w-3.5" /> {homeSummary.wallet?.totalXp || 0} XP
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-xs font-extrabold text-cyan-200">
                <Gem className="h-3.5 w-3.5" /> {homeSummary.wallet?.diamonds || 0} 💎
              </span>
            </div>
            <h2 className="text-xl font-extrabold sm:text-2xl">
              Chào mừng trở lại, {homeSummary.student.fullName}!
            </h2>
            <p className="text-xs font-medium text-teal-100/85">
              Em đang mở lộ trình Toán {homeSummary.student.gradeLevel}. Tiếp tục xem video (+10 XP) hoặc chinh phục Đấu trường 3 Cấp độ ngay!
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <Button
                size="sm"
                className="rounded-xl bg-amber-400 font-extrabold text-slate-950 hover:bg-amber-300"
                onClick={onGoStudent}
              >
                Tiếp tục học bài <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="rounded-xl border-white/25 bg-white/10 font-bold text-white hover:bg-white/20 hover:text-white"
                onClick={onGoGame || onGoStudent}
              >
                Vào Đấu trường Game
              </Button>
            </div>
          </div>

          {homeSummary.topThree && homeSummary.topThree.length > 0 && (
            <div className="rounded-2xl border border-white/15 bg-white/10 p-3.5 backdrop-blur-xs lg:col-span-5">
              <div className="mb-2 flex items-center justify-between text-[11px] font-extrabold uppercase tracking-wider text-amber-300">
                <span className="inline-flex items-center gap-1">
                  <Crown className="h-3.5 w-3.5" /> Bảng Vàng Lớp Tuần Này
                </span>
                <button
                  type="button"
                  onClick={onGoGame || onGoStudent}
                  className="text-teal-200 underline underline-offset-2 hover:text-white"
                >
                  Xem toàn bộ
                </button>
              </div>
              <div className="space-y-1.5">
                {homeSummary.topThree.map((item, i) => (
                  <div
                    key={`${item.fullName}-${i}`}
                    className="flex items-center justify-between rounded-xl bg-black/20 px-3 py-1.5 text-xs font-bold"
                  >
                    <span className="truncate">
                      {i === 0 ? '🥇' : i === 1 ? '🥈' : '🥉'} {item.fullName}
                    </span>
                    <span className="shrink-0 font-extrabold text-amber-300">{item.totalXp} XP</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      <section className="overflow-hidden rounded-[2rem] border-2 border-border bg-card shadow-md">
        <div className={cn('px-5 py-5 transition-colors duration-300 sm:px-7', currentTrack.headerBannerClass)}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="inline-block rounded-full bg-black/25 px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-white">
                Vùng 2 • Lộ trình 6 khối lớp chuẩn KNTT
              </span>
              <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                Khám phá chương trình từng khối lớp
              </h2>
            </div>
            <p className="text-xs font-bold text-white/90">
              Chọn khối lớp để đổi màu &amp; xem chương trọng tâm
            </p>
          </div>
        </div>

        <div className="space-y-5 p-5 sm:p-7">
          <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
            {CURRICULUM_TRACKS.map((track) => {
              const active = track.id === activeTrackId;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => setActiveTrackId(track.id)}
                  className={cn(
                    'inline-flex shrink-0 items-center gap-2 rounded-2xl border px-4 py-2 text-xs font-extrabold transition',
                    active
                      ? track.activeTabClass
                      : 'border-[#DCE6EC] bg-[#F5F8FA] text-slate-700 hover:bg-slate-100 dark:border-[#27364F] dark:bg-[#09111E] dark:text-slate-200 dark:hover:bg-slate-800'
                  )}
                >
                  <span className={cn('h-2 w-2 rounded-full', active ? 'bg-white' : track.dotColor)} />
                  {track.label}
                </button>
              );
            })}
          </div>

          <motion.div
            key={currentTrack.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className={cn(
              'grid gap-6 rounded-3xl border bg-[#F5F8FA] p-5 dark:bg-[#09111E] lg:grid-cols-12 lg:p-6',
              currentTrack.panelBorderClass
            )}
          >
            <div className="space-y-4 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className={cn('rounded-full px-3 py-1 text-[11px] font-extrabold', currentTrack.badgeColor)}>
                  {currentTrack.label}
                </span>
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Mở khóa đúng lớp giáo viên đã phân quyền
                </span>
              </div>
              <h3 className="text-xl font-extrabold text-slate-950 dark:text-white sm:text-2xl">
                {currentTrack.title}
              </h3>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{currentTrack.subtitle}</p>

              <ul className="space-y-2.5 pt-1">
                {currentTrack.chapters.map((chapter, i) => (
                  <li
                    key={chapter}
                    className="flex items-start gap-2.5 rounded-xl border border-[#DCE6EC] bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-800 shadow-2xs dark:border-[#27364F] dark:bg-[#121E31] dark:text-slate-100 sm:text-sm"
                  >
                    <span
                      className={cn(
                        'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-[10px] font-extrabold',
                        currentTrack.chapterNumClass
                      )}
                    >
                      {i + 1}
                    </span>
                    <span>{chapter}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between rounded-2xl bg-gradient-to-br from-[#063437] to-[#0B1928] p-5 text-white shadow-md lg:col-span-5">
              <div>
                <div className="flex items-center justify-between text-[11px] font-bold">
                  <span className={currentTrack.formulaColor}>{currentTrack.formulaBadge}</span>
                  <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-teal-100">KaTeX Formula</span>
                </div>
                <div className="my-5 rounded-xl border border-white/15 bg-black/25 px-3 py-5 text-center text-lg text-amber-200 sm:text-xl">
                  <MathFormula tex={currentTrack.formula} />
                </div>
                <div className="rounded-xl bg-white/10 px-3.5 py-3 text-xs leading-relaxed text-teal-50">
                  <RichMathText text={currentTrack.recallNote} />
                </div>
              </div>
              <Button
                className={cn('mt-5 w-full rounded-xl font-extrabold shadow-md', currentTrack.ctaClass)}
                onClick={onGoStudent}
              >
                Mở khóa học {currentTrack.label} <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* TẦNG 3: BENTO 4 PHÂN HỆ — HEADER MÀU ĐẬM & VIỀN TƯƠNG PHẢN RÕ RỆT     */}
      {/* ===================================================================== */}
      <section
        style={{ backgroundColor: 'var(--zone-surface)' }}
        className="space-y-5 rounded-[2rem] border-2 border-border p-5 shadow-md sm:p-7"
      >
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-primary-foreground">
            Vùng 3 • Hệ sinh thái học tập 4 trong 1
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
            Trực quan hóa toàn bộ quá trình tự học
          </h2>
        </div>

        <div className="grid gap-5 lg:grid-cols-12">
          {/* Bento 1 (7 cols — Primary Header): Phòng học Video 16:9 + Infographic */}
          <div className="flex min-w-0 flex-col justify-between overflow-hidden rounded-3xl border-2 border-primary/70 bg-card shadow-md lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 bg-primary px-5 py-3.5 text-primary-foreground">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider opacity-85">
                  Phòng học 2 trong 1
                </span>
                <h3 className="text-base font-extrabold">
                  Xem Video 16:9 song song Infographic tóm tắt
                </h3>
              </div>
              <Button size="sm" className="rounded-xl bg-white text-xs font-extrabold text-slate-950 hover:bg-slate-100" onClick={onGoStudent}>
                Vào phòng học <ArrowRight className="ml-1 h-3.5 w-3.5" />
              </Button>
            </div>
            <div className="p-5">
            <p className="text-xs font-medium leading-relaxed text-muted-foreground">
              Không cần chuyển tab: vừa nghe giảng vừa phóng to – thu nhỏ sơ đồ công thức ngay bên cạnh và tích +10 XP mỗi bài.
            </p>

            <div className="mt-4 grid gap-3 rounded-2xl border border-border bg-muted/60 p-3 sm:grid-cols-5">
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
                <div className="my-2 rounded-lg bg-white/95 px-2 py-3 text-center text-base font-bold text-teal-800 shadow-2xs dark:bg-[#121E31] dark:text-teal-200">
                  <MathFormula tex="\sqrt{A^2} = |A|" />
                </div>
                <div className="text-[10px] font-semibold text-amber-900/80 dark:text-amber-200/80">
                  Tóm tắt trực quan — phóng to 200%
                </div>
              </div>
            </div>
            </div>
          </div>

          {/* Bento 2 (5 cols — Emerald Header): Interactive 3D Flashcard Flip */}
          <div className="flex min-w-0 flex-col justify-between overflow-hidden rounded-3xl border-2 border-emerald-500/80 bg-card shadow-md dark:border-emerald-400/70 lg:col-span-5">
            <div className="bg-emerald-700 px-5 py-3.5 text-white">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-200">
                Ôn trí nhớ 4 chế độ
              </span>
              <h3 className="text-base font-extrabold text-white">
                Thẻ lật Lý thuyết 3D &amp; Nối ô 2 bên
              </h3>
            </div>
            <div className="p-5">
            <p className="text-xs font-medium leading-relaxed text-muted-foreground">
              Chạm vào tấm thẻ bên dưới để thử hiệu ứng lật kiểm tra trí nhớ công thức chuẩn SGK ngay!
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

          {/* Bento 3 (5 cols — Amber Header): Web Game 3 Cấp độ & Bục Top 3 */}
          <div className="flex min-w-0 flex-col justify-between overflow-hidden rounded-3xl border-2 border-amber-500/80 bg-card shadow-md dark:border-amber-400/70 lg:col-span-5">
            <div className="flex items-center justify-between gap-2 bg-amber-600 px-5 py-3.5 text-white">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-100">
                  Đấu trường 3 Cấp độ • 2.073+ Câu
                </span>
                <h3 className="text-base font-extrabold text-white">
                  Chinh phục 4 Ải &amp; Săn Vương Miện
                </h3>
              </div>
              <Trophy className="h-5 w-5 shrink-0 text-yellow-200" />
            </div>
            <div className="p-5">
            <p className="text-xs font-medium leading-relaxed text-muted-foreground">
              Vượt Tân Binh → Cao Thủ → Huyền Thoại, làm Nhiệm vụ ẩn &amp; mở khóa Khung Avatar lấp lánh trên Bảng Vàng!
            </p>

            <div className="mt-4 grid grid-cols-3 items-end gap-2 rounded-2xl border border-border bg-muted/60 px-3 pt-4 pb-3 text-center">
              <div className="space-y-1">
                <div className="text-[11px] font-bold text-slate-600 dark:text-slate-300">Hạng #2</div>
                <div className="flex h-14 flex-col items-center justify-center rounded-t-xl bg-slate-200/90 text-xs font-extrabold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                  <span>Cao Thủ</span>
                  <span className="text-[10px] font-semibold">⚡ XP</span>
                </div>
              </div>
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1 text-[11px] font-extrabold text-amber-700 dark:text-amber-300">
                  <Crown className="h-3 w-3 text-amber-500" /> Hạng #1
                </div>
                <div className="flex h-20 flex-col items-center justify-center rounded-t-xl bg-gradient-to-b from-amber-400 to-amber-500 text-xs font-extrabold text-amber-950 shadow-sm">
                  <span>Huyền Thoại</span>
                  <span className="text-[10px] font-bold">👑 Top 1</span>
                </div>
              </div>
              <div className="space-y-1">
                <div className="text-[11px] font-bold text-slate-600 dark:text-slate-300">Hạng #3</div>
                <div className="flex h-11 flex-col items-center justify-center rounded-t-xl bg-teal-100 text-xs font-extrabold text-teal-800 dark:bg-teal-950 dark:text-teal-200">
                  <span>Tân Binh</span>
                  <span className="text-[10px] font-semibold">💎 Quà</span>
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

          {/* Bento 4 (7 cols — Indigo Header): Diễn Đàn Ẩn Danh & Chat 1-1 */}
          <div className="flex min-w-0 flex-col justify-between overflow-hidden rounded-3xl border-2 border-indigo-500/80 bg-card shadow-md dark:border-indigo-400/70 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 bg-indigo-700 px-5 py-3.5 text-white">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-indigo-200">
                  Cộng đồng lớp học
                </span>
                <h3 className="text-base font-extrabold text-white">
                  Diễn đàn Ẩn danh, 5 Biểu cảm &amp; Hỏi thầy 1–1
                </h3>
              </div>
              <Button size="sm" className="rounded-xl bg-white text-xs font-extrabold text-indigo-950 hover:bg-indigo-50" onClick={onGoForum || onGoStudent}>
                Mở Diễn đàn <ArrowRight className="ml-1 h-3.5 w-3.5" />
              </Button>
            </div>
            <div className="p-5">
            <p className="text-xs font-medium leading-relaxed text-muted-foreground">
              Học sinh tự tin hỏi bài với chế độ ẩn danh, dán ảnh bài tập trực tiếp (`Ctrl + V`) và nhận lời giải chuẩn ghim đầu bài.
            </p>

            <div className="mt-4 space-y-2.5 rounded-2xl border border-border bg-muted/60 p-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-slate-700 text-white">
                    <EyeOff className="h-3.5 w-3.5" />
                  </span>
                  <div className="text-xs font-bold text-foreground">
                    Học sinh ẩn danh{' '}
                    <span className="ml-1 rounded-full bg-teal-50 px-2 py-0.5 text-[10px] font-bold text-teal-700 dark:bg-teal-950 dark:text-teal-300">
                      Toán 9
                    </span>
                  </div>
                </div>
                <span className="text-[10px] font-semibold text-amber-600 dark:text-amber-400">Tự xóa sau 10 ngày</span>
              </div>
              <p className="text-xs text-foreground">
                <RichMathText text="Thầy ơi khi tính $\Delta = b^2 - 4ac$ mà gặp hệ số $b$ chẵn thì dùng $\Delta'$ có nhanh hơn không ạ? 🤔" />
              </p>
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
      {/* KHỐI NỔI BẬT: VŨ TRỤ TOÁN HỌC 3D — TÙNG MATHVERSE                     */}
      {/* ===================================================================== */}
      <section className="overflow-hidden rounded-[2rem] border-2 border-cyan-500/80 bg-card shadow-md">
        <div className="flex flex-wrap items-center justify-between gap-2 bg-gradient-to-r from-cyan-700 via-sky-700 to-indigo-700 px-5 py-3.5 text-white sm:px-7">
          <div className="flex items-center gap-2">
            <Box className="h-5 w-5 text-amber-300" />
            <span className="text-xs font-extrabold uppercase tracking-wider text-amber-200">
              Trải nghiệm mới • Không gian 3D tương tác
            </span>
          </div>
          <span className="rounded-full bg-black/25 px-3 py-0.5 text-[11px] font-extrabold">
            35 Kỳ Quan • 5 Sa Bàn • 63 Bài Học
          </span>
        </div>
        <div className="grid items-center gap-6 p-5 sm:p-7 lg:grid-cols-12">
          <div className="overflow-hidden rounded-2xl border-2 border-border bg-slate-950 lg:col-span-5">
            <img
              src={mathverseHeroUrl}
              alt="Bảo tàng Toán học 3D Tùng MathVerse"
              className="aspect-[16/9] w-full object-cover"
            />
          </div>
          <div className="space-y-3.5 lg:col-span-7">
            <h2 className="text-xl font-extrabold text-foreground sm:text-2xl">
              Tham Quan Vũ Trụ Toán Học 3D — Tùng MathVerse
            </h2>
            <p className="text-sm font-medium leading-relaxed text-muted-foreground">
              Bước vào Bảo tàng Ngôi sao 3D sống động, điều khiển nhân vật đi dạo tự do khám phá <strong>Phòng A (35 Kỳ Quan 3D)</strong> và <strong>Phòng B (5 Sa Bàn Tương Tác)</strong> ngay trên trình duyệt — hoàn toàn miễn phí!
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              {isAuthenticated ? (
                <>
                  <a
                    href="https://dttung210.github.io/tungmathverse/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center gap-2 rounded-2xl bg-cyan-600 px-5 text-sm font-extrabold text-white shadow transition hover:bg-cyan-500"
                  >
                    🚀 Mở Vũ Trụ 3D ngay <ExternalLink className="h-4 w-4" />
                  </a>
                  {onGoMathVerse && (
                    <Button
                      size="lg"
                      variant="outline"
                      className="h-11 rounded-2xl border-2 border-cyan-500/60 px-5 text-xs font-extrabold"
                      onClick={onGoMathVerse}
                    >
                      Xem bài Review chi tiết <ArrowRight className="ml-1.5 h-4 w-4" />
                    </Button>
                  )}
                </>
              ) : (
                <Button
                  size="lg"
                  className="h-11 rounded-2xl bg-cyan-600 px-5 text-sm font-extrabold text-white shadow transition hover:bg-cyan-500"
                  onClick={onGoStudent}
                >
                  🔒 Đăng nhập Học sinh để mở MathVerse 3D <ArrowRight className="ml-1.5 h-4 w-4" />
                </Button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* TẦNG 4: GÓC THẦY TÙNG & QUY TRÌNH 3 BƯỚC BẮT ĐẦU                      */}
      {/* ===================================================================== */}
      <section className="overflow-hidden rounded-[2rem] border-2 border-slate-700 border-t-4 border-t-amber-400 bg-[#0B1928] p-6 text-white shadow-xl sm:p-8 lg:p-10">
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
                <div className="text-xs font-medium text-teal-200/85">Hiểu bản chất — Nhớ lâu — Thi chắc</div>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-teal-100/85">
              Hệ thống học liệu riêng tư, không quảng cáo, tối ưu mượt mà trên cả máy tính lẫn điện thoại PWA để học sinh tập trung 100% vào bài giảng.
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
                desc: 'Cày XP lên cấp 1–100 hoặc gửi ảnh hỏi bài thầy 1–1 & Diễn đàn.',
              },
            ].map((step) => (
              <div key={step.num} className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-xs">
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
