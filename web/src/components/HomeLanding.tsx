import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Box,
  Brain,
  CheckCircle2,
  Compass,
  Crown,
  Gamepad2,
  Gem,
  GraduationCap,
  Layers,
  MessageSquareHeart,
  RotateCw,
  ShieldCheck,
  Sparkles,
  Target,
  Trophy,
  Video,
  Zap,
  ZoomIn,
} from 'lucide-react';
import brandLogoUrl from '@/assets/brand-logo.jpg';
import { Button } from '@/components/ui/button';
import { MagicGlassCard, MorphReveal } from '@/components/ui/nexus-primitives';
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
  gradeNum: string;
  label: string;
  shortDesc: string;
  title: string;
  subtitle: string;
  formulaBadge: string;
  formula: string;
  recallNote: string;
  chapters: string[];
  accent: 'cyan' | 'emerald' | 'violet' | 'amber';
  icon: typeof BookOpen;
}

const GRADE_TRACKS: CurriculumTrack[] = [
  {
    id: '6',
    gradeNum: 'Lớp 6',
    label: 'Toán 6',
    shortDesc: 'Số học, Phân số & Hình phẳng',
    title: 'Toán 6 — Kết nối Tri thức (KNTT)',
    subtitle: 'Xây nền tảng vững chắc về Số học, Phân số và Hình học phẳng trực quan ngay đầu cấp THCS.',
    formulaBadge: 'SỐ HỌC LỚP 6',
    formula: '\\text{ƯCLN}(a,b) \\cdot \\text{BCNN}(a,b) = a \\cdot b',
    recallNote: 'Tích hai số tự nhiên $a, b$ luôn bằng tích của $\\text{ƯCLN}(a,b)$ và $\\text{BCNN}(a,b)$.',
    chapters: [
      'Chương I–II: Tập hợp số tự nhiên & Tính chia hết',
      'Chương III–IV: Số nguyên & Hình phẳng trong thực tiễn',
      'Chương VI–VII: Phân số & Số thập phân',
      'Chương VIII–IX: Hình học cơ bản & Dữ liệu xác suất',
    ],
    accent: 'cyan',
    icon: BookOpen,
  },
  {
    id: '7',
    gradeNum: 'Lớp 7',
    label: 'Toán 7',
    shortDesc: 'Số hữu tỉ, Tỉ lệ thức & Tam giác',
    title: 'Toán 7 — Kết nối Tri thức (KNTT)',
    subtitle: 'Làm chủ Số hữu tỉ, Tỉ lệ thức, Đại lượng tỉ lệ và kỹ năng chứng minh Tam giác bằng nhau.',
    formulaBadge: 'TỈ LỆ THỨC LỚP 7',
    formula: '\\frac{a}{b} = \\frac{c}{d} \\Rightarrow ad = bc',
    recallNote: 'Dãy tỉ số bằng nhau: $\\frac{a}{b} = \\frac{c}{d} = \\frac{a+c}{b+d}$ (khi mẫu số khác $0$).',
    chapters: [
      'Chương I–II: Số hữu tỉ & Số thực',
      'Chương III–IV: Góc, đường thẳng song song & Tam giác bằng nhau',
      'Chương VI–VII: Tỉ lệ thức & Biểu thức đại số, Đa thức một biến',
      'Chương VIII–X: Xác suất & Hình khối trong thực tiễn',
    ],
    accent: 'emerald',
    icon: Layers,
  },
  {
    id: '8',
    gradeNum: 'Lớp 8',
    label: 'Toán 8',
    shortDesc: 'Hằng đẳng thức, Hàm số & Thalès',
    title: 'Toán 8 — Kết nối Tri thức (KNTT)',
    subtitle: 'Bứt tốc đại số với 7 Hằng đẳng thức, Phân thức, Hàm số bậc nhất và Định lí Thalès.',
    formulaBadge: 'HẰNG ĐẲNG THỨC LỚP 8',
    formula: '(A + B)^2 = A^2 + 2AB + B^2',
    recallNote: 'Kết hợp nhanh với $A^2 - B^2 = (A - B)(A + B)$ để phân tích đa thức thành nhân tử.',
    chapters: [
      'Chương I–II: Đa thức & 7 Hằng đẳng thức đáng nhớ',
      'Chương III–IV: Tứ giác & Định lí Thalès trong tam giác',
      'Chương VI–VII: Phân thức đại số & Phương trình, Hàm số bậc nhất',
      'Chương VIII–X: Tam giác đồng dạng & Hình chóp đều',
    ],
    accent: 'violet',
    icon: Award,
  },
  {
    id: '9',
    gradeNum: 'Lớp 9',
    label: 'Toán 9',
    shortDesc: 'Căn thức, Viète, Đường tròn & Vào 10',
    title: 'Toán 9 — Kết nối Tri thức & Luyện thi vào 10',
    subtitle: 'Trọng tâm Căn thức bậc hai, Phương trình bậc hai, Hệ thức Viète, Lượng giác và Đường tròn.',
    formulaBadge: 'PHƯƠNG TRÌNH BẬC HAI & VIÈTE',
    formula: 'x_{1,2} = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}',
    recallNote: 'Khi $\\Delta = b^2 - 4ac > 0$, phương trình có 2 nghiệm phân biệt với $x_1 + x_2 = -\\frac{b}{a}$.',
    chapters: [
      'Chương I–III: Hệ phương trình, Bất đẳng thức & Căn bậc hai',
      'Chương IV–V: Hệ thức lượng tam giác vuông & Đường tròn',
      'Chương VI: Hàm số $y = ax^2$, Phương trình bậc hai & Viète',
      'Chương IX–X: Đường tròn nội – ngoại tiếp & Ôn thi vào 10',
    ],
    accent: 'amber',
    icon: Compass,
  },
];

interface HomeSummary {
  authenticated: boolean;
  role?: 'student' | 'admin' | null;
  student?: { fullName: string; gradeLevel: number };
  wallet?: { totalXp: number; diamonds: number };
  topThree?: Array<{ fullName: string; totalXp: number }>;
}

function CyberCorners({ color }: { color: 'cyan' | 'violet' | 'amber' | 'emerald' }) {
  const borderClass =
    color === 'cyan'
      ? 'border-cyan-500/80 dark:border-cyan-400'
      : color === 'violet'
        ? 'border-violet-500/80 dark:border-violet-400'
        : color === 'amber'
          ? 'border-amber-500/80 dark:border-amber-400'
          : 'border-emerald-500/80 dark:border-emerald-400';

  return (
    <>
      <span
        aria-hidden="true"
        className={cn('pointer-events-none absolute left-3 top-3 h-4 w-4 rounded-tl-md border-l-2 border-t-2', borderClass)}
      />
      <span
        aria-hidden="true"
        className={cn('pointer-events-none absolute right-3 top-3 h-4 w-4 rounded-tr-md border-r-2 border-t-2', borderClass)}
      />
      <span
        aria-hidden="true"
        className={cn('pointer-events-none absolute bottom-3 left-3 h-4 w-4 rounded-bl-md border-b-2 border-l-2', borderClass)}
      />
      <span
        aria-hidden="true"
        className={cn('pointer-events-none absolute bottom-3 right-3 h-4 w-4 rounded-br-md border-b-2 border-r-2', borderClass)}
      />
    </>
  );
}

const SHOWCASE_CARDS = [
  {
    num: '01',
    title: 'Phòng học Video & Infographic 3D',
    description: 'Tự động nhận diện học xong Video + Thẻ lật 3D song song Infographic công thức phóng to 200%.',
    image: '/images/home-classroom-3d.jpg',
    imageAlt: 'Phòng học Video và Infographic 3D Toán Thầy Tùng',
    tag: 'Video 16:9 • Thẻ lật 3D',
    cta: 'Vào phòng học',
    tone: 'cyan' as const,
    icon: Video,
    actionKey: 'student' as const,
  },
  {
    num: '02',
    title: 'Đấu trường 4 Game 3D RPG',
    description: '3 Hệ Anh Hùng xuyên suốt 4 chặng Game 3D 60fps & Xếp hạng 3 cấp độ Tân Binh → Huyền Thoại.',
    image: '/images/home-rpg-arena-3d.jpg',
    imageAlt: 'Đấu trường 4 Game 3D RPG Toán Thầy Tùng',
    tag: '3 Hệ Anh Hùng • 60fps',
    cta: 'Vào Đấu trường',
    tone: 'amber' as const,
    icon: Gamepad2,
    actionKey: 'game' as const,
  },
  {
    num: '03',
    title: 'Phòng Chẩn đoán Lý thuyết',
    description: 'Bản đồ 3 màu từng bài học trực quan + đề xuất Video vá lỗ hổng kiến thức tức thì chỉ với 1 chạm.',
    image: '/images/home-theory-lab-3d.jpg',
    imageAlt: 'Phòng Chẩn đoán Lý thuyết 3D Toán Thầy Tùng',
    tag: 'Bản đồ 3 màu • 350+ SVG',
    cta: 'Chẩn đoán ngay',
    tone: 'violet' as const,
    icon: Brain,
    actionKey: 'student' as const,
  },
];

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
  }, [isAuthenticated]);

  const currentChallenge = MINI_CHALLENGES.find((c) => c.id === challengeGrade) || MINI_CHALLENGES[3];
  const currentTrack = GRADE_TRACKS.find((t) => t.id === activeTrackId) || GRADE_TRACKS[3];
  const isCorrect = pickedOption === currentChallenge.correctKey;
  const studentLevel =
    homeSummary?.authenticated && homeSummary.student
      ? getGameLevelInfo(homeSummary.wallet?.totalXp || 0)
      : null;

  const scrollToShowcase = () => {
    document.getElementById('showcase-gallery')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="mx-auto max-w-[1220px] space-y-16 overflow-x-clip pb-12 sm:space-y-24">
      {/* THÔNG BÁO GHIM CỦA THẦY TÙNG */}
      {announcements.length > 0 && (
        <div className="space-y-2">
          {announcements.map((ann) => (
            <div
              key={ann.id}
              className="nexus-glass flex items-center gap-3 rounded-2xl border border-slate-200/90 px-4 py-3 text-xs font-medium text-foreground dark:border-slate-700/80 sm:text-sm"
            >
              <span className="shrink-0 rounded-full bg-primary px-2.5 py-0.5 text-[10px] font-bold text-primary-foreground">
                Thông báo
              </span>
              <span className="min-w-0 flex-1 break-words">{ann.content}</span>
            </div>
          ))}
        </div>
      )}

      {/* ===================================================================== */}
      {/* TIER 1: 2-COLUMN GAMING ARENA NEON HERO BANNER                        */}
      {/* ===================================================================== */}
      <section className="relative overflow-hidden rounded-[2rem] border-2 border-cyan-500/35 bg-white/95 px-5 py-7 shadow-[0_24px_60px_-28px_rgba(6,182,212,0.3)] backdrop-blur-xl dark:border-cyan-400/50 dark:bg-[#070b14]/92 dark:shadow-[0_0_44px_rgba(34,211,238,0.18)] sm:px-8 sm:py-10 lg:px-10 lg:py-12">
        <div
          aria-hidden="true"
          className="studio-grid-light pointer-events-none absolute inset-0 opacity-70 dark:opacity-100"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-500 to-transparent dark:via-cyan-400"
        />
        <CyberCorners color="cyan" />

        <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Typography, Value Prop, 4-Metric Cyber HUD, Tactile 3D CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-5 lg:col-span-6"
          >
            <div className="inline-flex max-w-full items-center gap-2.5 rounded-full border-2 border-cyan-500/40 bg-white py-1.5 pl-2 pr-4 text-xs font-extrabold tracking-wide text-slate-900 shadow-sm dark:border-cyan-400/60 dark:bg-[#0b1324] dark:text-cyan-100 dark:shadow-[0_0_18px_rgba(34,211,238,0.24)]">
              {!logoBroken ? (
                <img
                  src={brandLogoUrl}
                  alt="Logo Toán Thầy Tùng"
                  onError={() => setLogoBroken(true)}
                  className="h-6 w-6 shrink-0 rounded-full object-cover ring-2 ring-cyan-500/70 dark:ring-cyan-400"
                />
              ) : (
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cyan-600 text-[9px] font-bold text-white dark:bg-cyan-400 dark:text-slate-950">
                  TT
                </span>
              )}
              <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-emerald-500 dark:bg-cyan-400" />
              <span className="truncate">Học viện Toán Thầy Tùng • 3D Visual Showcase</span>
            </div>

            <h1 className="font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-foreground dark:text-white sm:text-5xl lg:text-[3.25rem]">
              Hiểu bản chất Toán học.{' '}
              <span className="text-cyan-700 dark:text-cyan-300 dark:drop-shadow-[0_0_18px_rgba(34,211,238,0.45)]">
                Chinh phục mọi kỳ thi.
              </span>
            </h1>

            <p className="max-w-xl text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
              Nền tảng học Toán THCS 6–9 &amp; Ôn thi vào 10 chuẩn SGK Kết nối Tri thức: kết hợp{' '}
              <strong className="font-bold text-slate-950 dark:text-white">Phòng học Video 3D</strong>,{' '}
              <strong className="font-bold text-slate-950 dark:text-white">Chẩn đoán Lý thuyết thông minh</strong> và{' '}
              <strong className="font-bold text-slate-950 dark:text-white">Đấu trường 4 Game 3D RPG</strong>.
            </p>

            {/* 4-Metric Cyber HUD */}
            <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
              <div className="rounded-2xl border-2 border-cyan-500/35 bg-white/95 px-3.5 py-3 shadow-xs transition-all hover:-translate-y-0.5 hover:border-cyan-500 dark:border-cyan-400/50 dark:bg-[#0b1324]/90 dark:shadow-[0_0_18px_rgba(34,211,238,0.14)]">
                <div className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-cyan-800 dark:text-cyan-300">
                  <BookOpen className="h-3.5 w-3.5" /> Ngân hàng đề
                </div>
                <div className="font-display mt-1 text-lg font-extrabold text-slate-950 dark:text-white sm:text-xl">
                  4.134+ Câu hỏi SGK
                </div>
              </div>

              <div className="rounded-2xl border-2 border-violet-500/35 bg-white/95 px-3.5 py-3 shadow-xs transition-all hover:-translate-y-0.5 hover:border-violet-500 dark:border-violet-400/50 dark:bg-[#0b1324]/90 dark:shadow-[0_0_18px_rgba(139,92,246,0.16)]">
                <div className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-violet-800 dark:text-violet-300">
                  <Sparkles className="h-3.5 w-3.5" /> Hình học trực quan
                </div>
                <div className="font-display mt-1 text-lg font-extrabold text-slate-950 dark:text-white sm:text-xl">
                  350+ Hình SVG
                </div>
              </div>

              <div className="rounded-2xl border-2 border-amber-500/35 bg-white/95 px-3.5 py-3 shadow-xs transition-all hover:-translate-y-0.5 hover:border-amber-500 dark:border-amber-400/50 dark:bg-[#0b1324]/90 dark:shadow-[0_0_18px_rgba(251,191,36,0.14)]">
                <div className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                  <Gamepad2 className="h-3.5 w-3.5" /> Thực chiến 60fps
                </div>
                <div className="font-display mt-1 text-lg font-extrabold text-slate-950 dark:text-white sm:text-xl">
                  4 Game 3D RPG
                </div>
              </div>

              <div className="rounded-2xl border-2 border-emerald-500/35 bg-white/95 px-3.5 py-3 shadow-xs transition-all hover:-translate-y-0.5 hover:border-emerald-500 dark:border-emerald-400/50 dark:bg-[#0b1324]/90 dark:shadow-[0_0_18px_rgba(52,211,153,0.14)]">
                <div className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                  <Trophy className="h-3.5 w-3.5" /> Vinh danh lớp học
                </div>
                <div className="font-display mt-1 text-lg font-extrabold text-slate-950 dark:text-white sm:text-xl">
                  Xếp hạng 3 Cấp
                </div>
              </div>
            </div>

            {/* Tactile 3D CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onGoStudent}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl border border-cyan-400/50 bg-gradient-to-r from-cyan-600 via-teal-600 to-emerald-600 px-7 text-sm font-extrabold text-white shadow-[0_4px_0_#0f766e,0_10px_24px_-4px_rgba(8,145,178,0.45)] transition-all hover:-translate-y-0.5 hover:brightness-110 active:translate-y-[2px] active:shadow-[0_2px_0_#0f766e] dark:border-cyan-300/70 dark:from-cyan-400 dark:via-teal-400 dark:to-emerald-400 dark:text-slate-950 dark:shadow-[0_4px_0_#0e7490,0_0_24px_rgba(34,211,238,0.45)]"
              >
                {isAuthenticated ? 'Tiếp tục học ngay' : 'Đăng nhập Học sinh'}
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={scrollToShowcase}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl border-2 border-slate-300 bg-white px-6 text-sm font-extrabold text-slate-900 shadow-[0_4px_0_rgba(148,163,184,0.55)] transition-all hover:-translate-y-0.5 hover:border-cyan-500 hover:bg-cyan-50/70 active:translate-y-[2px] active:shadow-[0_2px_0_rgba(148,163,184,0.55)] dark:border-violet-400/70 dark:bg-[#10152b] dark:text-violet-100 dark:shadow-[0_4px_0_rgba(139,92,246,0.55),0_0_18px_rgba(139,92,246,0.24)] dark:hover:bg-[#182040]"
              >
                <Sparkles className="h-4 w-4 text-cyan-600 dark:text-violet-300" />
                Khám phá ngay
              </button>
            </div>

            {/* Personalized Student Bar when logged in */}
            {homeSummary?.authenticated && homeSummary.student && studentLevel && (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-cyan-500/35 bg-cyan-50/60 px-4 py-2.5 dark:border-cyan-400/45 dark:bg-[#0b1324]/90">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-cyan-600/15 text-cyan-700 dark:text-cyan-300">
                    <Crown className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="truncate text-xs font-bold text-slate-950 dark:text-white">
                      Chào mừng trở lại, {homeSummary.student.fullName}
                    </div>
                    <div className="text-[11px] text-slate-600 dark:text-slate-300">
                      Cấp {studentLevel.level} • {studentLevel.title}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-xs font-bold">
                  <span className="inline-flex items-center gap-1 rounded-full border border-amber-300 bg-amber-50 px-2.5 py-0.5 text-amber-950 dark:border-amber-500/60 dark:bg-amber-950/70 dark:text-amber-200">
                    <Zap className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" /> {homeSummary.wallet?.totalXp || 0} XP
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-300 bg-emerald-50 px-2.5 py-0.5 text-emerald-950 dark:border-emerald-500/60 dark:bg-emerald-950/70 dark:text-emerald-200">
                    <Gem className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" /> {homeSummary.wallet?.diamonds || 0}
                  </span>
                </div>
              </div>
            )}
          </motion.div>

          {/* Right Column: Bold 16:9 3D Hero Illustration inside Glowing Neon Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.48, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="group relative rounded-[1.75rem] border-2 border-cyan-500/50 bg-gradient-to-br from-cyan-500/15 via-white to-violet-500/15 p-2 shadow-[0_24px_54px_-18px_rgba(6,182,212,0.4)] dark:border-cyan-400/75 dark:from-cyan-500/20 dark:via-[#081020] dark:to-violet-500/20 dark:shadow-[0_0_40px_rgba(34,211,238,0.28)]">
              <div className="relative aspect-video w-full overflow-hidden rounded-[1.3rem] bg-slate-950">
                <img
                  src="/images/home-hero-academy-3d.jpg"
                  alt="Học viện Toán Thầy Tùng 3D Showcase"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-slate-950/20" />

                {/* Floating Stat Pill — Top Left */}
                <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-cyan-300/70 bg-slate-950/80 px-3 py-1 text-[11px] font-extrabold text-cyan-200 shadow-lg backdrop-blur-md">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                  Chuẩn SGK KNTT 6–9
                </div>

                {/* Floating Stat Pill — Top Right */}
                <div className="absolute right-3 top-3 hidden items-center gap-1.5 rounded-full border border-amber-300/70 bg-slate-950/80 px-3 py-1 text-[11px] font-extrabold text-amber-200 shadow-lg backdrop-blur-md sm:inline-flex">
                  <Gamepad2 className="h-3.5 w-3.5 text-amber-300" />
                  4 Game 3D • 60fps
                </div>

                {/* Floating Bottom Stat Bar */}
                <div className="absolute inset-x-3 bottom-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/15 bg-slate-950/78 px-3.5 py-2.5 text-white backdrop-blur-md">
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-cyan-400/20 text-cyan-300">
                      <Target className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="text-[11px] font-extrabold leading-tight">Học tập • Chẩn đoán • Thi đấu 3D</div>
                      <div className="text-[10px] text-slate-300">Tự động lưu tiến độ &amp; cộng XP mỗi bài học</div>
                    </div>
                  </div>
                  <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[10px] font-extrabold text-emerald-300 ring-1 ring-emerald-400/40">
                    100% Miễn phí
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* TIER 2: 3-CARD 3D VISUAL SHOWCASE GALLERY                             */}
      {/* ===================================================================== */}
      <section id="showcase-gallery" className="scroll-mt-24 space-y-7">
        <MorphReveal className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/35 bg-cyan-50/90 px-3 py-1 text-[11px] font-extrabold uppercase tracking-widest text-cyan-900 dark:border-cyan-400/50 dark:bg-cyan-950/60 dark:text-cyan-300">
            <Sparkles className="h-3.5 w-3.5" /> 3 Không gian Học tập 3D
          </p>
          <h2 className="font-display mt-3 text-3xl font-extrabold text-slate-950 dark:text-white sm:text-4xl">
            Trực quan hóa mọi kiến thức Toán học.
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 sm:text-base">
            Mỗi phòng học được thiết kế chuyên biệt để học sinh vừa hiểu sâu bản chất, vừa hào hứng rèn luyện mỗi ngày.
          </p>
        </MorphReveal>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {SHOWCASE_CARDS.map((card, index) => {
            const Icon = card.icon;
            const toneStyles =
              card.tone === 'cyan'
                ? {
                    border:
                      'border-cyan-500/45 hover:border-cyan-500 dark:border-cyan-400/60 dark:hover:border-cyan-300',
                    shadow:
                      'shadow-[0_14px_34px_-18px_rgba(6,182,212,0.35)] dark:shadow-[0_0_28px_rgba(34,211,238,0.18)]',
                    badge:
                      'border-cyan-300 bg-cyan-50 text-cyan-900 dark:border-cyan-400/60 dark:bg-cyan-950/80 dark:text-cyan-200',
                    num: 'text-cyan-700 dark:text-cyan-300',
                    btn: 'bg-cyan-600 text-white hover:bg-cyan-700 dark:bg-cyan-400 dark:text-slate-950 dark:hover:bg-cyan-300',
                  }
                : card.tone === 'amber'
                  ? {
                      border:
                        'border-amber-500/45 hover:border-amber-500 dark:border-amber-400/60 dark:hover:border-amber-300',
                      shadow:
                        'shadow-[0_14px_34px_-18px_rgba(245,158,11,0.35)] dark:shadow-[0_0_28px_rgba(251,191,36,0.18)]',
                      badge:
                        'border-amber-300 bg-amber-50 text-amber-950 dark:border-amber-400/60 dark:bg-amber-950/80 dark:text-amber-200',
                      num: 'text-amber-700 dark:text-amber-300',
                      btn: 'bg-amber-600 text-white hover:bg-amber-700 dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300',
                    }
                  : {
                      border:
                        'border-violet-500/45 hover:border-violet-500 dark:border-violet-400/60 dark:hover:border-violet-300',
                      shadow:
                        'shadow-[0_14px_34px_-18px_rgba(139,92,246,0.35)] dark:shadow-[0_0_28px_rgba(139,92,246,0.2)]',
                      badge:
                        'border-violet-300 bg-violet-50 text-violet-950 dark:border-violet-400/60 dark:bg-violet-950/80 dark:text-violet-200',
                      num: 'text-violet-700 dark:text-violet-300',
                      btn: 'bg-violet-600 text-white hover:bg-violet-700 dark:bg-violet-400 dark:text-slate-950 dark:hover:bg-violet-300',
                    };

            const handleAction = () => {
              if (card.actionKey === 'game') {
                (onGoGame || onGoStudent)();
              } else {
                onGoStudent();
              }
            };

            return (
              <MorphReveal key={card.num} delay={index * 0.06}>
                <article
                  className={cn(
                    'group flex h-full flex-col overflow-hidden rounded-3xl border-2 bg-white/95 p-3.5 transition-all duration-300 hover:-translate-y-1 dark:bg-[#091020]/95',
                    toneStyles.border,
                    toneStyles.shadow
                  )}
                >
                  {/* 16:9 3D Illustration */}
                  <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-slate-950">
                    <img
                      src={card.image}
                      alt={card.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent" />
                    <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full border border-white/25 bg-slate-950/80 px-2.5 py-1 text-[11px] font-extrabold text-white backdrop-blur-md">
                      <Icon className="h-3.5 w-3.5" /> {card.num}
                    </span>
                    <span className="absolute bottom-2.5 left-3 rounded-full border border-white/20 bg-slate-950/75 px-2.5 py-0.5 text-[10px] font-bold text-slate-100 backdrop-blur-md">
                      {card.tag}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between px-1.5 pb-1 pt-4">
                    <div>
                      <div className="mb-2 flex items-center gap-2">
                        <span
                          className={cn(
                            'inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider',
                            toneStyles.badge
                          )}
                        >
                          Không gian {card.num}
                        </span>
                      </div>
                      <h3 className="font-display text-lg font-extrabold leading-snug text-slate-950 dark:text-white">
                        <span className={cn('mr-1.5', toneStyles.num)}>{card.num}</span>
                        {card.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {card.description}
                      </p>
                    </div>

                    <div className="mt-5 pt-2">
                      <button
                        type="button"
                        onClick={handleAction}
                        className={cn(
                          'inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl px-4 text-xs font-extrabold transition-all',
                          toneStyles.btn
                        )}
                      >
                        {card.cta} <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              </MorphReveal>
            );
          })}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* TIER 3: INTERACTIVE TRY-IT LAB (KATEX QUIZ + 3D FLIP CARD)            */}
      {/* ===================================================================== */}
      <MorphReveal>
        <section id="try-it-lab" className="scroll-mt-24 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-100/90 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-sky-900 dark:border-sky-700/70 dark:bg-sky-950/70 dark:text-sky-200">
                <Sparkles className="h-3.5 w-3.5" /> Interactive Try-It Lab
              </span>
              <h2 className="font-display mt-2 text-2xl font-extrabold text-slate-950 dark:text-white sm:text-3xl">
                Học thử 1 chạm: Trắc nghiệm KaTeX &amp; Thẻ lật 3D
              </h2>
            </div>

            {/* Morphing Grade Selector */}
            <div className="flex flex-wrap items-center gap-1 rounded-full border border-slate-200/90 bg-white/90 p-1 shadow-xs dark:border-slate-700/80 dark:bg-[#0b1324]/90">
              {MINI_CHALLENGES.map((item) => {
                const active = challengeGrade === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setChallengeGrade(item.id);
                      setPickedOption(null);
                      setHeroCardFlipped(false);
                    }}
                    className={cn(
                      'relative rounded-full px-3 py-1.5 text-xs font-bold transition-colors sm:px-3.5',
                      active ? 'text-primary-foreground' : 'text-slate-600 hover:text-foreground dark:text-slate-300'
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="sandboxGradePill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-full bg-primary shadow-xs"
                      />
                    )}
                    {item.gradeLabel}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left (7 cols): KaTeX Mini-Challenge + Infographic + Flashcard Tabs */}
            <MagicGlassCard
              tone="cyan"
              featured
              className="border-2 border-cyan-500/30 p-5 dark:border-cyan-400/45 sm:p-7 lg:col-span-7"
            >
              {/* Morphing Mode Tabs */}
              <div className="mb-5 grid grid-cols-3 gap-1.5 rounded-2xl border border-slate-200/90 bg-background/75 p-1.5 dark:border-slate-700/80">
                {[
                  { id: 'quiz' as const, label: 'Giải nhanh' },
                  { id: 'infographic' as const, label: 'Infographic' },
                  { id: 'flashcard' as const, label: 'Thẻ lật 3D' },
                ].map((tab) => {
                  const active = heroDemoTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setHeroDemoTab(tab.id)}
                      className={cn(
                        'relative rounded-xl py-2 text-xs font-bold transition-colors sm:text-sm',
                        active ? 'text-primary' : 'text-slate-600 hover:text-foreground dark:text-slate-300'
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="sandboxModePill"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 -z-10 rounded-xl border border-slate-200/90 bg-card shadow-xs dark:border-slate-700/80"
                        />
                      )}
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                {heroDemoTab === 'quiz' && (
                  <motion.div
                    key={`quiz-${challengeGrade}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                    className="space-y-4"
                  >
                    <div className="rounded-2xl border border-slate-200/90 bg-card/95 p-4 dark:border-slate-700/80 sm:p-5">
                      <div className="mb-1.5 text-xs font-bold text-sky-700 dark:text-sky-300">
                        {currentChallenge.gradeLabel} • {currentChallenge.topic}
                      </div>
                      <p className="text-base font-semibold leading-relaxed text-foreground">
                        <RichMathText text={currentChallenge.prompt} />
                      </p>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      {currentChallenge.options.map((opt) => {
                        const chosen = pickedOption === opt.key;
                        const showRight = pickedOption && opt.key === currentChallenge.correctKey;
                        const showWrong = chosen && !isCorrect;
                        return (
                          <button
                            key={opt.key}
                            type="button"
                            onClick={() => setPickedOption(opt.key)}
                            className={cn(
                              'flex items-center gap-3 rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition-all',
                              showRight
                                ? 'border-emerald-500 bg-emerald-50 text-emerald-950 shadow-sm dark:bg-emerald-950/75 dark:text-emerald-100'
                                : showWrong
                                  ? 'border-rose-500 bg-rose-50 text-rose-950 shadow-sm dark:bg-rose-950/75 dark:text-rose-100'
                                  : 'border-slate-200/90 bg-card/95 text-foreground hover:-translate-y-0.5 hover:border-sky-500/70 hover:shadow-md dark:border-slate-700/80 dark:hover:border-sky-400/70'
                            )}
                          >
                            <span
                              className={cn(
                                'flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-extrabold',
                                showRight
                                  ? 'bg-emerald-600 text-white'
                                  : showWrong
                                    ? 'bg-rose-600 text-white'
                                    : 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-100'
                              )}
                            >
                              {opt.key}
                            </span>
                            <span className="min-w-0 flex-1 overflow-x-auto">
                              <RichMathText text={opt.label} />
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {pickedOption && (
                      <div
                        className={cn(
                          'rounded-2xl border p-4 text-sm leading-relaxed',
                          isCorrect
                            ? 'border-emerald-400/80 bg-emerald-50 text-emerald-950 dark:border-emerald-700/80 dark:bg-emerald-950/60 dark:text-emerald-100'
                            : 'border-amber-400/80 bg-amber-50 text-amber-950 dark:border-amber-700/80 dark:bg-amber-950/60 dark:text-amber-100'
                        )}
                      >
                        <div className="font-bold">
                          {isCorrect ? 'Chính xác! Rất vững kiến thức.' : 'Chưa đúng rồi, xem gợi ý bên dưới nhé:'}
                        </div>
                        <div className="mt-1 text-xs sm:text-sm">
                          <RichMathText text={currentChallenge.explanation} />
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}

                {heroDemoTab === 'infographic' && (
                  <motion.div
                    key={`info-${challengeGrade}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                    className="space-y-4 rounded-2xl border border-slate-200/90 bg-card/95 p-6 text-center dark:border-slate-700/80"
                  >
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 dark:text-sky-300">
                      <ZoomIn className="h-4 w-4" /> {currentChallenge.infographicTitle}
                    </div>
                    <div className="overflow-x-auto rounded-2xl border border-slate-200/80 bg-muted/70 px-4 py-6 text-lg font-bold text-foreground dark:border-slate-700/70 sm:text-xl">
                      <MathFormula tex={currentChallenge.infographicFormula} />
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-300">
                      <RichMathText text={currentChallenge.infographicTip} />
                    </p>
                  </motion.div>
                )}

                {heroDemoTab === 'flashcard' && (
                  <motion.div
                    key={`fc-${challengeGrade}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                  >
                    <button
                      type="button"
                      onClick={() => setHeroCardFlipped((v) => !v)}
                      className="perspective-1000 block h-48 w-full text-left"
                    >
                      <div
                        className={cn(
                          'preserve-3d relative h-full w-full transition-transform duration-500',
                          heroCardFlipped ? 'rotate-y-180' : ''
                        )}
                      >
                        <div className="backface-hidden absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-slate-700/80 bg-slate-900 p-6 text-center text-white shadow-lg">
                          <span className="text-xs font-semibold text-slate-300">Chạm để lật xem đáp án</span>
                          <div className="mt-3 text-lg font-bold">
                            <RichMathText text={currentChallenge.flashcardFront} />
                          </div>
                        </div>
                        <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-emerald-400/80 bg-emerald-50 p-6 text-center text-emerald-950 shadow-lg dark:border-emerald-700/80 dark:bg-emerald-950/95 dark:text-emerald-100">
                          <span className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                            Đáp án chuẩn SGK
                          </span>
                          <div className="mt-3 text-lg font-bold">
                            <RichMathText text={currentChallenge.flashcardBack} />
                          </div>
                        </div>
                      </div>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </MagicGlassCard>

            {/* Right (5 cols): Dedicated 3D Flip Card */}
            <MagicGlassCard
              tone="emerald"
              className="border-2 border-emerald-500/30 p-5 dark:border-emerald-400/45 sm:p-7 lg:col-span-5"
            >
              <div className="flex h-full flex-col justify-between">
                <div>
                  <span className="inline-flex rounded-full border border-teal-200 bg-teal-100/90 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-teal-900 dark:border-teal-700/70 dark:bg-teal-950/70 dark:text-teal-200">
                    Ghi nhớ sâu
                  </span>
                  <h3 className="font-display mt-2 text-xl font-bold text-foreground">Thẻ lật Lý thuyết 3D</h3>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                    Chạm vào tấm thẻ bên dưới để thử hiệu ứng lật 3D kiểm tra công thức chuẩn SGK.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setCardFlipped((v) => !v)}
                  className="perspective-1000 group my-6 block h-44 w-full text-left"
                  aria-label="Chạm để lật thử thẻ lý thuyết"
                >
                  <div
                    className={cn(
                      'preserve-3d relative h-full w-full transition-transform duration-500',
                      cardFlipped ? 'rotate-y-180' : ''
                    )}
                  >
                    <div className="backface-hidden absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-slate-700/80 bg-slate-900 p-5 text-center text-white shadow-md">
                      <span className="text-[11px] font-medium text-slate-300">Mặt trước • Chạm để lật</span>
                      <div className="mt-2.5 text-xl font-bold text-white">
                        <MathFormula tex="(A + B)^2 = \; ?" />
                      </div>
                      <span className="mt-3 inline-flex items-center gap-1 text-xs text-slate-200">
                        <RotateCw className="h-3.5 w-3.5" /> Lật xem đáp án
                      </span>
                    </div>
                    <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-emerald-400/80 bg-emerald-50 p-5 text-center text-emerald-950 shadow-md dark:border-emerald-700/80 dark:bg-emerald-950/95 dark:text-emerald-100">
                      <span className="text-[11px] font-semibold text-emerald-800 dark:text-emerald-300">
                        Đáp án chuẩn SGK
                      </span>
                      <div className="mt-2.5 text-xl font-bold">
                        <MathFormula tex="A^2 + 2AB + B^2" />
                      </div>
                      <span className="mt-3 text-xs opacity-80">Chạm lần nữa để lật lại</span>
                    </div>
                  </div>
                </button>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/90 pt-4 text-xs text-slate-600 dark:border-slate-700/80 dark:text-slate-300">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-foreground">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" /> 459+ Thẻ lý thuyết
                  </span>
                  {onGoForum && (
                    <button type="button" onClick={onGoForum} className="font-semibold text-primary hover:underline">
                      Hỏi đáp Diễn đàn →
                    </button>
                  )}
                </div>
              </div>
            </MagicGlassCard>
          </div>
        </section>
      </MorphReveal>

      {/* ===================================================================== */}
      {/* TIER 4: 4-GRADE KNTT ROADMAP (TOÁN 6–9) & FINAL CTA                   */}
      {/* ===================================================================== */}
      <MorphReveal>
        <section className="section-band space-y-6 rounded-[2rem] border border-slate-200/90 p-5 dark:border-slate-700/80 sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-xs font-bold uppercase tracking-widest text-primary">Lộ trình chuẩn SGK KNTT</p>
              <h2 className="font-display text-2xl font-extrabold text-slate-950 dark:text-white sm:text-3xl">
                Lộ trình 4 Khối lớp Toán 6 – Toán 9
              </h2>
            </div>
            {onGoMathVerse && (
              <button
                type="button"
                onClick={onGoMathVerse}
                className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/50 bg-emerald-50/90 px-3.5 py-1.5 text-xs font-bold text-emerald-900 transition hover:bg-emerald-100 dark:border-emerald-400/50 dark:bg-emerald-950/60 dark:text-emerald-200"
              >
                <Box className="h-3.5 w-3.5" /> Khám phá Vũ trụ MathVerse 3D →
              </button>
            )}
          </div>

          {/* 4-Grade Selector Cards */}
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {GRADE_TRACKS.map((track) => {
              const active = activeTrackId === track.id;
              const TrackIcon = track.icon;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => setActiveTrackId(track.id)}
                  className={cn(
                    'flex flex-col items-start rounded-2xl border-2 p-4 text-left transition-all',
                    active
                      ? 'border-cyan-500 bg-cyan-50/80 shadow-md dark:border-cyan-400 dark:bg-cyan-950/50 dark:shadow-[0_0_20px_rgba(34,211,238,0.2)]'
                      : 'border-slate-200/90 bg-white/90 hover:-translate-y-0.5 hover:border-cyan-400/60 dark:border-slate-700/80 dark:bg-[#0b1324]/85'
                  )}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-cyan-800 dark:text-cyan-300">
                      <TrackIcon className="h-3.5 w-3.5" /> {track.gradeNum}
                    </span>
                    {active && <span className="h-2 w-2 rounded-full bg-cyan-500 dark:bg-cyan-400" />}
                  </div>
                  <div className="font-display mt-1.5 text-base font-extrabold text-slate-950 dark:text-white">
                    {track.label}
                  </div>
                  <div className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">{track.shortDesc}</div>
                </button>
              );
            })}
          </div>

          {/* Active Grade Detail Card */}
          <MagicGlassCard tone="indigo" className="border border-slate-200/90 p-5 dark:border-slate-700/80 sm:p-7">
            <div className="grid items-center gap-6 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex rounded-full border border-indigo-200 bg-indigo-100/90 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-indigo-900 dark:border-indigo-700/70 dark:bg-indigo-950/70 dark:text-indigo-200">
                    {currentTrack.formulaBadge}
                  </span>
                  <Button size="sm" className="rounded-full px-4 text-xs font-bold" onClick={onGoStudent}>
                    Vào {currentTrack.label} <ArrowRight className="ml-1 h-3.5 w-3.5" />
                  </Button>
                </div>
                <div>
                  <h3 className="font-display text-xl font-extrabold text-foreground">{currentTrack.title}</h3>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{currentTrack.subtitle}</p>
                </div>
                <div className="overflow-x-auto rounded-2xl border border-slate-200/90 bg-card/95 px-4 py-4 text-center dark:border-slate-700/80">
                  <div className="text-lg font-bold text-foreground sm:text-xl">
                    <MathFormula tex={currentTrack.formula} />
                  </div>
                  <p className="mt-2 text-xs text-slate-600 dark:text-slate-300">
                    <RichMathText text={currentTrack.recallNote} />
                  </p>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
                {currentTrack.chapters.map((ch, idx) => (
                  <div
                    key={ch}
                    className="flex items-start gap-2.5 rounded-2xl border border-slate-200/90 bg-card/90 p-3.5 text-xs font-medium text-foreground transition-all hover:-translate-y-0.5 hover:shadow-md dark:border-slate-700/80"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-indigo-100 text-[11px] font-extrabold text-indigo-800 dark:bg-indigo-950/80 dark:text-indigo-200">
                      {idx + 1}
                    </span>
                    <span className="min-w-0 leading-relaxed">
                      <RichMathText text={ch} />
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </MagicGlassCard>
        </section>
      </MorphReveal>

      {/* FINAL CTA BANNER */}
      <MorphReveal>
        <section className="overflow-hidden rounded-[2rem] border border-slate-700/80 bg-gradient-to-br from-slate-900 via-[#0d2233] to-slate-950 p-6 text-white shadow-2xl sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <div className="flex items-center gap-3.5">
                {!logoBroken ? (
                  <img
                    src={brandLogoUrl}
                    alt="Huy hiệu Toán Thầy Tùng"
                    onError={() => setLogoBroken(true)}
                    className="h-12 w-12 rounded-full object-cover ring-2 ring-teal-400/50"
                  />
                ) : (
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-teal-500 text-sm font-bold text-slate-950">
                    TT
                  </span>
                )}
                <div>
                  <div className="font-display text-base font-extrabold text-white">TOÁN THẦY TÙNG</div>
                  <div className="text-xs text-teal-200/90">Hiểu bản chất — Nhớ lâu — Thi chắc</div>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-slate-300">
                100% miễn phí cho học sinh lớp học Thầy Tùng — không quảng cáo, tối ưu mượt mà trên máy tính lẫn điện thoại PWA.
              </p>
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={onGoStudent}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-6 text-xs font-extrabold text-slate-950 shadow transition-all hover:-translate-y-0.5 hover:bg-slate-100 hover:shadow-lg"
                >
                  {isAuthenticated ? 'Vào lớp học của em' : 'Đăng nhập Học sinh'} <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onGoAdmin}
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 text-xs font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-white/20"
                >
                  <GraduationCap className="h-4 w-4" /> Khu vực Giáo viên
                </button>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
              {[
                { num: '01', title: 'Nhận mã HS', desc: 'Đăng nhập bằng mã học sinh (HS001...) do thầy cấp.' },
                { num: '02', title: 'Học & Chẩn đoán', desc: 'Xem Video + Infographic và kiểm tra bản đồ lý thuyết 3 màu.' },
                { num: '03', title: 'Thực chiến 3D', desc: 'Chinh phục 4 Game 3D RPG 60fps & Xếp hạng 3 cấp độ.' },
              ].map((step) => (
                <div
                  key={step.num}
                  className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-teal-400/50 hover:shadow-lg"
                >
                  <span className="font-display text-xs font-extrabold text-teal-300">{step.num}</span>
                  <h3 className="font-display mt-2 text-sm font-bold text-white">{step.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-200">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4 text-xs text-slate-200">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" /> Bảo mật phiên học sinh • Đúng khối lớp được cấp quyền
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MessageSquareHeart className="h-3.5 w-3.5 text-teal-300" /> Diễn đàn tự dọn sau 10 ngày • Chat 1–1 tự dọn sau 48h
            </span>
          </div>
        </section>
      </MorphReveal>
    </div>
  );
}
