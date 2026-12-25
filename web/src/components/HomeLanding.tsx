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
import { MorphReveal } from '@/components/ui/nexus-primitives';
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

const GRADE_VIBRANT_STYLES: Record<
  string,
  {
    activeGradient: string;
    cardBorder: string;
    headerTint: string;
    btnClass: string;
    iconText: string;
    stepBadge: string;
  }
> = {
  '6': {
    activeGradient: 'bg-gradient-to-r from-sky-600 to-blue-600 text-white shadow-md shadow-sky-500/25',
    cardBorder: 'border-sky-300 dark:border-sky-700/80',
    headerTint: 'bg-gradient-to-r from-sky-50 to-blue-50 dark:from-sky-950/60 dark:to-blue-950/60',
    btnClass: 'btn-vibrant-sky',
    iconText: 'text-sky-600 dark:text-sky-400',
    stepBadge: 'bg-gradient-to-br from-sky-600 to-blue-600 text-white',
  },
  '7': {
    activeGradient: 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-500/25',
    cardBorder: 'border-emerald-300 dark:border-emerald-700/80',
    headerTint: 'bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-950/60 dark:to-teal-950/60',
    btnClass: 'btn-vibrant-emerald',
    iconText: 'text-emerald-600 dark:text-emerald-400',
    stepBadge: 'bg-gradient-to-br from-emerald-600 to-teal-600 text-white',
  },
  '8': {
    activeGradient: 'bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-md shadow-amber-500/25',
    cardBorder: 'border-amber-300 dark:border-amber-700/80',
    headerTint: 'bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-950/60 dark:to-orange-950/60',
    btnClass: 'btn-vibrant-amber',
    iconText: 'text-amber-600 dark:text-amber-400',
    stepBadge: 'bg-gradient-to-br from-amber-500 to-orange-600 text-white',
  },
  '9': {
    activeGradient: 'bg-gradient-to-r from-violet-600 to-pink-600 text-white shadow-md shadow-violet-500/25',
    cardBorder: 'border-violet-300 dark:border-violet-700/80',
    headerTint: 'bg-gradient-to-r from-violet-50 to-fuchsia-50 dark:from-violet-950/60 dark:to-fuchsia-950/60',
    btnClass: 'btn-vibrant-violet',
    iconText: 'text-violet-600 dark:text-violet-400',
    stepBadge: 'bg-gradient-to-br from-violet-600 to-pink-600 text-white',
  },
};

const SHOWCASE_CARDS = [
  {
    num: '01',
    title: 'Phòng học Video & Infographic 3D',
    description: 'Tự động nhận diện học xong Video + Thẻ lật 3D song song Infographic công thức phóng to 200%.',
    image: '/images/home-classroom-3d.jpg',
    imageAlt: 'Phòng học Video và Infographic 3D Toán Thầy Tùng',
    tag: 'Video 16:9 • Thẻ lật 3D',
    cta: 'Vào phòng học',
    cardBorder: 'border-sky-300 dark:border-sky-700/80',
    topBar: 'bg-gradient-to-r from-sky-500 to-cyan-500',
    badgeClass:
      'border-sky-200 bg-sky-50 text-sky-800 dark:border-sky-500/40 dark:bg-sky-950/70 dark:text-sky-200',
    numClass: 'text-sky-600 dark:text-sky-400',
    btnClass: 'btn-vibrant-sky',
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
    cardBorder: 'border-amber-300 dark:border-amber-700/80',
    topBar: 'bg-gradient-to-r from-amber-500 to-orange-500',
    badgeClass:
      'border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-500/40 dark:bg-amber-950/70 dark:text-amber-200',
    numClass: 'text-amber-600 dark:text-amber-400',
    btnClass: 'btn-vibrant-amber',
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
    cardBorder: 'border-violet-300 dark:border-violet-700/80',
    topBar: 'bg-gradient-to-r from-violet-500 to-pink-500',
    badgeClass:
      'border-violet-200 bg-violet-50 text-violet-900 dark:border-violet-500/40 dark:bg-violet-950/70 dark:text-violet-200',
    numClass: 'text-violet-600 dark:text-violet-400',
    btnClass: 'btn-vibrant-violet',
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
  const activeTrackStyle = GRADE_VIBRANT_STYLES[currentTrack.id] || GRADE_VIBRANT_STYLES['9'];
  const isCorrect = pickedOption === currentChallenge.correctKey;
  const studentLevel =
    homeSummary?.authenticated && homeSummary.student
      ? getGameLevelInfo(homeSummary.wallet?.totalXp || 0)
      : null;

  const scrollToShowcase = () => {
    document.getElementById('showcase-gallery')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="w-full overflow-x-clip">
      {/* ===================================================================== */}
      {/* BAND 1: VIBRANT HERO BANNER (.band-hero-vibrant)                      */}
      {/* ===================================================================== */}
      <section className="band-hero-vibrant w-full border-t-0 py-8 sm:py-12 lg:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          {/* THÔNG BÁO GHIM CỦA THẦY TÙNG */}
          {announcements.length > 0 && (
            <div className="mb-6 space-y-2">
              {announcements.map((ann) => (
                <div
                  key={ann.id}
                  className="editorial-card flex items-center gap-3 rounded-2xl border-sky-300 bg-white px-4 py-3 text-xs font-medium text-foreground dark:border-sky-700/80 dark:bg-slate-900 sm:text-sm"
                >
                  <span className="btn-vibrant-sky shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-bold">
                    Thông báo
                  </span>
                  <span className="min-w-0 flex-1 break-words">{ann.content}</span>
                </div>
              ))}
            </div>
          )}

          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Typography, Value Prop, 4-Color Metric Grid, Vibrant CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-6 lg:col-span-6"
            >
              <div className="inline-flex max-w-full items-center gap-2.5 rounded-full border-[1.5px] border-sky-300 bg-white py-1.5 pl-2 pr-4 text-xs font-extrabold tracking-wide text-slate-800 shadow-2xs dark:border-sky-700/80 dark:bg-[#162032] dark:text-slate-100">
                {!logoBroken ? (
                  <img
                    src={brandLogoUrl}
                    alt="Logo Toán Thầy Tùng"
                    onError={() => setLogoBroken(true)}
                    className="h-6 w-6 shrink-0 rounded-full object-cover ring-2 ring-sky-500/50"
                  />
                ) : (
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-sky-600 to-indigo-600 text-[9px] font-bold text-white">
                    TT
                  </span>
                )}
                <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
                <span className="truncate">Học viện Toán Thầy Tùng • 3D Visual Showcase</span>
              </div>

              <h1 className="font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-foreground dark:text-white sm:text-5xl lg:text-[3.25rem]">
                Hiểu bản chất Toán học.{' '}
                <span className="text-sky-600 dark:text-sky-400">Chinh phục mọi kỳ thi.</span>
              </h1>

              <p className="max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                Nền tảng học Toán THCS 6–9 &amp; Ôn thi vào 10 chuẩn SGK Kết nối Tri thức: kết hợp{' '}
                <strong className="font-bold text-foreground dark:text-white">Phòng học Video 3D</strong>,{' '}
                <strong className="font-bold text-foreground dark:text-white">Chẩn đoán Lý thuyết thông minh</strong> và{' '}
                <strong className="font-bold text-foreground dark:text-white">Đấu trường 4 Game 3D RPG</strong>.
              </p>

              {/* 4-Metric Vibrant Identity Stat Grid (Sky / Emerald / Amber / Violet) */}
              <div className="grid grid-cols-2 gap-3">
                <div className="editorial-card border-t-4 border-t-sky-500 bg-white px-4 py-3.5 dark:bg-slate-900">
                  <div className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-wider text-sky-700 dark:text-sky-300">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-sky-500 to-blue-600 text-white shadow-xs">
                      <BookOpen className="h-3.5 w-3.5" />
                    </span>
                    Ngân hàng đề
                  </div>
                  <div className="font-display mt-1.5 text-base font-extrabold text-foreground dark:text-white sm:text-lg">
                    4.134+ Câu hỏi SGK
                  </div>
                </div>

                <div className="editorial-card border-t-4 border-t-emerald-500 bg-white px-4 py-3.5 dark:bg-slate-900">
                  <div className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-xs">
                      <Sparkles className="h-3.5 w-3.5" />
                    </span>
                    Hình học trực quan
                  </div>
                  <div className="font-display mt-1.5 text-base font-extrabold text-foreground dark:text-white sm:text-lg">
                    350+ Hình SVG
                  </div>
                </div>

                <div className="editorial-card border-t-4 border-t-amber-500 bg-white px-4 py-3.5 dark:bg-slate-900">
                  <div className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-xs">
                      <Gamepad2 className="h-3.5 w-3.5" />
                    </span>
                    Thực chiến 60fps
                  </div>
                  <div className="font-display mt-1.5 text-base font-extrabold text-foreground dark:text-white sm:text-lg">
                    4 Game 3D RPG
                  </div>
                </div>

                <div className="editorial-card border-t-4 border-t-violet-500 bg-white px-4 py-3.5 dark:bg-slate-900">
                  <div className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-wider text-violet-700 dark:text-violet-300">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-pink-600 text-white shadow-xs">
                      <Trophy className="h-3.5 w-3.5" />
                    </span>
                    Vinh danh lớp học
                  </div>
                  <div className="font-display mt-1.5 text-base font-extrabold text-foreground dark:text-white sm:text-lg">
                    Xếp hạng 3 Cấp
                  </div>
                </div>
              </div>

              {/* Vibrant Gradient CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={onGoStudent}
                  className="btn-vibrant-sky inline-flex h-12 items-center justify-center gap-2 rounded-xl px-7 text-sm font-extrabold"
                >
                  {isAuthenticated ? 'Tiếp tục học ngay' : 'Đăng nhập Học sinh'}
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={scrollToShowcase}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border-[1.5px] border-indigo-300 bg-white px-6 text-sm font-extrabold text-foreground shadow-xs transition-all hover:-translate-y-0.5 hover:border-indigo-500 hover:text-indigo-700 dark:border-indigo-700 dark:bg-[#162032] dark:text-white dark:hover:border-indigo-400"
                >
                  <Sparkles className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                  Khám phá ngay
                </button>
              </div>

              {/* Personalized Student Bar when logged in */}
              {homeSummary?.authenticated && homeSummary.student && studentLevel && (
                <div className="editorial-card flex flex-wrap items-center justify-between gap-3 border-sky-300 bg-white px-4 py-3 dark:border-sky-700/80 dark:bg-slate-900">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-indigo-600 text-white shadow-xs">
                      <Crown className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="truncate text-xs font-bold text-foreground dark:text-white">
                        Chào mừng trở lại, {homeSummary.student.fullName}
                      </div>
                      <div className="text-[11px] text-muted-foreground">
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

            {/* Right Column: Crisp 16:9 3D Hero Illustration inside Vibrant Bordered Frame */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.48, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              <div className="editorial-card group relative border-sky-300/90 bg-white p-2.5 dark:border-sky-700/80 dark:bg-slate-900 sm:p-3">
                <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-slate-950">
                  <img
                    src="/images/home-hero-academy-3d.jpg"
                    alt="Học viện Toán Thầy Tùng 3D Showcase"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/20" />

                  {/* Floating Stat Pill — Top Left */}
                  <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-slate-950/85 px-3 py-1 text-[11px] font-extrabold text-white shadow-md backdrop-blur-md">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    Chuẩn SGK KNTT 6–9
                  </div>

                  {/* Floating Stat Pill — Top Right */}
                  <div className="absolute right-3 top-3 hidden items-center gap-1.5 rounded-full border border-amber-300/60 bg-slate-950/85 px-3 py-1 text-[11px] font-extrabold text-amber-200 shadow-md backdrop-blur-md sm:inline-flex">
                    <Gamepad2 className="h-3.5 w-3.5 text-amber-300" />
                    4 Game 3D • 60fps
                  </div>

                  {/* Floating Bottom Stat Bar */}
                  <div className="absolute inset-x-3 bottom-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/15 bg-slate-950/85 px-3.5 py-2.5 text-white backdrop-blur-md">
                    <div className="flex items-center gap-2">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/25 text-sky-300">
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
        </div>
      </section>

      {/* ===================================================================== */}
      {/* BAND 2: 3-CARD 3D VISUAL SHOWCASE GALLERY (.band-sky-indigo)          */}
      {/* ===================================================================== */}
      <section
        id="showcase-gallery"
        className="band-sky-indigo w-full scroll-mt-20 border-y border-indigo-200/80 py-14 dark:border-indigo-900/60 sm:py-20"
      >
        <div className="mx-auto max-w-[1280px] space-y-10 px-4 sm:px-6">
          <MorphReveal className="mx-auto max-w-2xl text-center">
            <p className="inline-flex items-center gap-1.5 rounded-full border border-indigo-300 bg-white px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-widest text-indigo-700 shadow-2xs dark:border-indigo-700 dark:bg-[#162032] dark:text-indigo-300">
              <Sparkles className="h-3.5 w-3.5" /> 3 Không gian Học tập 3D
            </p>
            <h2 className="font-display mt-3 text-3xl font-extrabold text-foreground dark:text-white sm:text-4xl">
              Trực quan hóa mọi kiến thức Toán học.
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 sm:text-base">
              Mỗi phòng học được thiết kế chuyên biệt để học sinh vừa hiểu sâu bản chất, vừa hào hứng rèn luyện mỗi ngày.
            </p>
          </MorphReveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {SHOWCASE_CARDS.map((card, index) => {
              const Icon = card.icon;
              const handleAction = () => {
                if (card.actionKey === 'game') {
                  (onGoGame || onGoStudent)();
                } else {
                  onGoStudent();
                }
              };

              return (
                <MorphReveal key={card.num} delay={index * 0.06}>
                  <article className={cn('editorial-card group flex h-full flex-col overflow-hidden bg-white dark:bg-slate-900', card.cardBorder)}>
                    {/* Vibrant Top Gradient Strip: Sky / Amber / Violet */}
                    <div aria-hidden="true" className={cn('h-1.5 w-full shrink-0', card.topBar)} />

                    <div className="flex flex-1 flex-col p-4">
                      {/* 16:9 3D Illustration */}
                      <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-slate-950">
                        <img
                          src={card.image}
                          alt={card.imageAlt}
                          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent" />
                        <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full border border-white/25 bg-slate-950/85 px-2.5 py-1 text-[11px] font-extrabold text-white backdrop-blur-md">
                          <Icon className="h-3.5 w-3.5" /> {card.num}
                        </span>
                        <span className="absolute bottom-2.5 left-3 rounded-full border border-white/20 bg-slate-950/80 px-2.5 py-0.5 text-[10px] font-bold text-slate-100 backdrop-blur-md">
                          {card.tag}
                        </span>
                      </div>

                      {/* Card Body */}
                      <div className="flex flex-1 flex-col justify-between pt-4">
                        <div>
                          <div className="mb-2 flex items-center gap-2">
                            <span
                              className={cn(
                                'inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider',
                                card.badgeClass
                              )}
                            >
                              Không gian {card.num}
                            </span>
                          </div>
                          <h3 className="font-display text-lg font-extrabold leading-snug text-foreground dark:text-white">
                            <span className={cn('mr-1.5', card.numClass)}>{card.num}</span>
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
                              'inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl px-4 text-xs font-extrabold',
                              card.btnClass
                            )}
                          >
                            {card.cta} <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                </MorphReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* BAND 3: INTERACTIVE TRY-IT LAB (.band-mint-emerald)                   */}
      {/* ===================================================================== */}
      <section
        id="try-it-lab"
        className="band-mint-emerald w-full scroll-mt-20 border-b border-emerald-200/80 py-14 dark:border-emerald-900/60 sm:py-16"
      >
        <MorphReveal className="mx-auto max-w-[1280px] space-y-6 px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300 bg-white px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-emerald-700 dark:border-emerald-700 dark:bg-slate-900 dark:text-emerald-300">
                <Sparkles className="h-3.5 w-3.5" /> Interactive Try-It Lab
              </span>
              <h2 className="font-display mt-2 text-2xl font-extrabold text-foreground dark:text-white sm:text-3xl">
                Học thử 1 chạm: Trắc nghiệm KaTeX &amp; Thẻ lật 3D
              </h2>
            </div>

            {/* Vibrant Grade Selector (4 distinct gradients, always crisp text-white!) */}
            <div className="flex flex-wrap items-center gap-1 rounded-xl border border-emerald-300/80 bg-white/95 p-1 shadow-xs dark:border-emerald-800 dark:bg-slate-900">
              {MINI_CHALLENGES.map((item) => {
                const active = challengeGrade === item.id;
                const gStyle = GRADE_VIBRANT_STYLES[item.id] || GRADE_VIBRANT_STYLES['9'];
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setChallengeGrade(item.id);
                      setPickedOption(null);
                      setHeroCardFlipped(false);
                    }}
                    className={cn(
                      'rounded-lg px-3 py-1.5 text-xs transition-all sm:px-3.5',
                      active
                        ? cn(gStyle.activeGradient, 'font-extrabold')
                        : 'font-bold text-slate-700 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-white'
                    )}
                  >
                    {item.gradeLabel}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left (7 cols): KaTeX Mini-Challenge + Infographic + Flashcard Tabs */}
            <div className="editorial-card flex flex-col overflow-hidden border-teal-300 bg-white dark:border-teal-700/80 dark:bg-slate-900 lg:col-span-7">
              {/* Tinted Teal→Sky Card Header Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-teal-200/80 bg-gradient-to-r from-teal-50 to-sky-50 px-5 py-3.5 dark:border-teal-800/70 dark:from-teal-950/60 dark:to-sky-950/60 sm:px-6">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-r from-teal-500 to-sky-500" />
                  <span className="text-xs font-extrabold uppercase tracking-wider text-teal-900 dark:text-teal-200">
                    {currentChallenge.gradeLabel} • {currentChallenge.topic}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-1 rounded-xl border border-teal-200/90 bg-white/90 p-1 dark:border-teal-800 dark:bg-slate-900/90">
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
                          'rounded-lg px-2.5 py-1.5 text-[11px] transition-colors sm:px-3 sm:text-xs',
                          active
                            ? 'bg-gradient-to-r from-emerald-600 to-teal-600 font-extrabold text-white shadow-sm'
                            : 'font-bold text-slate-700 hover:bg-teal-50 hover:text-slate-950 dark:text-slate-200 dark:hover:bg-slate-800'
                        )}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex-1 p-5 sm:p-6">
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
                      <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-700 dark:bg-slate-800/50 sm:p-5">
                        <p className="text-base font-semibold leading-relaxed text-foreground dark:text-white">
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
                                'flex items-center gap-3 rounded-xl border-[1.5px] px-4 py-3 text-left text-sm font-semibold transition-all',
                                showRight
                                  ? 'border-emerald-600 bg-emerald-50 text-emerald-950 shadow-sm dark:border-emerald-400 dark:bg-emerald-950/75 dark:text-emerald-100'
                                  : showWrong
                                    ? 'border-rose-600 bg-rose-50 text-rose-950 shadow-sm dark:border-rose-400 dark:bg-rose-950/75 dark:text-rose-100'
                                    : 'border-slate-200 bg-white text-foreground hover:-translate-y-0.5 hover:border-teal-500 hover:shadow-sm dark:border-slate-700 dark:bg-slate-800/60 dark:text-white dark:hover:border-teal-400'
                              )}
                            >
                              <span
                                className={cn(
                                  'flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-extrabold',
                                  showRight
                                    ? 'bg-emerald-600 text-white'
                                    : showWrong
                                      ? 'bg-rose-600 text-white'
                                      : 'bg-slate-100 text-slate-900 dark:bg-slate-700 dark:text-white'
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
                            'rounded-xl border-[1.5px] p-4 text-sm leading-relaxed',
                            isCorrect
                              ? 'border-emerald-500 bg-emerald-50 text-emerald-950 dark:border-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-100'
                              : 'border-amber-500 bg-amber-50 text-amber-950 dark:border-amber-600 dark:bg-amber-950/60 dark:text-amber-100'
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
                      className="space-y-4 rounded-xl border border-slate-200 bg-slate-50/70 p-6 text-center dark:border-slate-700 dark:bg-slate-800/50"
                    >
                      <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-teal-700 dark:text-teal-300">
                        <ZoomIn className="h-4 w-4" /> {currentChallenge.infographicTitle}
                      </div>
                      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white px-4 py-6 text-lg font-bold text-foreground dark:border-slate-700 dark:bg-slate-900 dark:text-white sm:text-xl">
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
                          <div className="backface-hidden absolute inset-0 flex flex-col items-center justify-center rounded-xl border border-slate-700 bg-slate-900 p-6 text-center text-white shadow-md">
                            <span className="text-xs font-semibold text-slate-300">Chạm để lật xem đáp án</span>
                            <div className="mt-3 text-lg font-bold">
                              <RichMathText text={currentChallenge.flashcardFront} />
                            </div>
                          </div>
                          <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col items-center justify-center rounded-xl border border-emerald-500 bg-emerald-50 p-6 text-center text-emerald-950 shadow-md dark:border-emerald-600 dark:bg-emerald-950/95 dark:text-emerald-100">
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
              </div>
            </div>

            {/* Right (5 cols): Dedicated 3D Flip Card */}
            <div className="editorial-card flex flex-col overflow-hidden border-violet-300 bg-white dark:border-violet-700/80 dark:bg-slate-900 lg:col-span-5">
              {/* Tinted Violet→Fuchsia Card Header Bar */}
              <div className="flex items-center justify-between gap-2 border-b border-violet-200/80 bg-gradient-to-r from-violet-50 to-fuchsia-50 px-5 py-3.5 dark:border-violet-800/70 dark:from-violet-950/60 dark:to-fuchsia-950/60 sm:px-6">
                <span className="text-xs font-extrabold uppercase tracking-wider text-violet-900 dark:text-violet-200">
                  Thẻ lật Lý thuyết 3D
                </span>
                <span className="rounded-full bg-gradient-to-r from-violet-600 to-pink-600 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white">
                  Ghi nhớ sâu
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  Chạm vào tấm thẻ bên dưới để thử hiệu ứng lật 3D kiểm tra công thức chuẩn SGK.
                </p>

                <button
                  type="button"
                  onClick={() => setCardFlipped((v) => !v)}
                  className="perspective-1000 group my-5 block h-44 w-full text-left"
                  aria-label="Chạm để lật thử thẻ lý thuyết"
                >
                  <div
                    className={cn(
                      'preserve-3d relative h-full w-full transition-transform duration-500',
                      cardFlipped ? 'rotate-y-180' : ''
                    )}
                  >
                    <div className="backface-hidden absolute inset-0 flex flex-col items-center justify-center rounded-xl border border-indigo-500/40 bg-gradient-to-br from-slate-900 via-indigo-950 to-violet-950 p-5 text-center text-white shadow-md">
                      <span className="text-[11px] font-medium text-violet-200">Mặt trước • Chạm để lật</span>
                      <div className="mt-2.5 text-xl font-bold text-white">
                        <MathFormula tex="(A + B)^2 = \; ?" />
                      </div>
                      <span className="mt-3 inline-flex items-center gap-1 text-xs text-sky-200">
                        <RotateCw className="h-3.5 w-3.5" /> Lật xem đáp án
                      </span>
                    </div>
                    <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col items-center justify-center rounded-xl border border-emerald-500 bg-emerald-50 p-5 text-center text-emerald-950 shadow-md dark:border-emerald-600 dark:bg-emerald-950/95 dark:text-emerald-100">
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

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-4 text-xs text-slate-600 dark:border-slate-700 dark:text-slate-300">
                  <span className="inline-flex items-center gap-1.5 font-bold text-foreground dark:text-white">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" /> 459+ Thẻ lý thuyết
                  </span>
                  {onGoForum && (
                    <button type="button" onClick={onGoForum} className="font-bold text-violet-700 hover:underline dark:text-violet-300">
                      Hỏi đáp Diễn đàn →
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </MorphReveal>
      </section>

      {/* ===================================================================== */}
      {/* BAND 4: 4-GRADE KNTT ROADMAP (.band-amber-rose)                       */}
      {/* ===================================================================== */}
      <section className="band-amber-rose w-full border-b border-amber-200/80 py-14 dark:border-amber-900/50 sm:py-16">
        <MorphReveal className="mx-auto max-w-[1280px] space-y-6 px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-xs font-extrabold uppercase tracking-widest text-amber-800 dark:text-amber-300">
                Lộ trình chuẩn SGK KNTT
              </p>
              <h2 className="font-display text-2xl font-extrabold text-foreground dark:text-white sm:text-3xl">
                Lộ trình 4 Khối lớp Toán 6 – Toán 9
              </h2>
            </div>
            {onGoMathVerse && (
              <button
                type="button"
                onClick={onGoMathVerse}
                className="btn-vibrant-cosmic inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold"
              >
                <Box className="h-3.5 w-3.5" /> Khám phá Vũ trụ MathVerse 3D →
              </button>
            )}
          </div>

          {/* 4-Grade Vibrant Selector Cards (6 Sky, 7 Emerald, 8 Amber, 9 Violet) */}
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {GRADE_TRACKS.map((track) => {
              const active = activeTrackId === track.id;
              const TrackIcon = track.icon;
              const gStyle = GRADE_VIBRANT_STYLES[track.id] || GRADE_VIBRANT_STYLES['9'];
              return (
                <button
                  key={track.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveTrackId(track.id)}
                  className={cn(
                    'flex flex-col items-start rounded-2xl border-[1.5px] p-4 text-left transition-all',
                    active
                      ? cn('border-transparent', gStyle.activeGradient)
                      : 'border-slate-300/90 bg-white text-foreground shadow-xs hover:-translate-y-0.5 hover:border-amber-400 dark:border-slate-700 dark:bg-[#162032] dark:text-white dark:hover:border-amber-500'
                  )}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span
                      className={cn(
                        'inline-flex items-center gap-1.5 text-xs font-extrabold',
                        active ? 'text-white/95' : gStyle.iconText
                      )}
                    >
                      <TrackIcon className="h-3.5 w-3.5" /> {track.gradeNum}
                    </span>
                    {active && <span className="h-2 w-2 rounded-full bg-white" />}
                  </div>
                  <div className="font-display mt-1.5 text-base font-extrabold">{track.label}</div>
                  <div
                    className={cn(
                      'mt-0.5 text-xs',
                      active ? 'text-white/90' : 'text-slate-600 dark:text-slate-300'
                    )}
                  >
                    {track.shortDesc}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Grade Detail Card (Matched Border, Header Tint & Gradient CTA!) */}
          <div className={cn('editorial-card overflow-hidden bg-white dark:bg-slate-900', activeTrackStyle.cardBorder)}>
            <div className={cn('flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-3.5 dark:border-slate-700 sm:px-7', activeTrackStyle.headerTint)}>
              <span className={cn('inline-flex items-center gap-1.5 rounded-full border bg-white px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wider dark:bg-slate-900', activeTrackStyle.cardBorder, activeTrackStyle.iconText)}>
                {currentTrack.formulaBadge}
              </span>
              <button
                type="button"
                onClick={onGoStudent}
                className={cn('inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-xs font-extrabold', activeTrackStyle.btnClass)}
              >
                Vào {currentTrack.label} <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="grid items-center gap-6 p-5 sm:p-7 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-5">
                <div>
                  <h3 className="font-display text-xl font-extrabold text-foreground dark:text-white">
                    {currentTrack.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{currentTrack.subtitle}</p>
                </div>
                <div className="overflow-x-auto rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-4 text-center dark:border-slate-700 dark:bg-slate-800/60">
                  <div className="text-lg font-bold text-foreground dark:text-white sm:text-xl">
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
                    className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50/60 p-3.5 text-xs font-medium text-foreground transition-all hover:-translate-y-0.5 hover:border-primary/60 hover:bg-white hover:shadow-sm dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-100 dark:hover:bg-slate-800"
                  >
                    <span className={cn('flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-[11px] font-extrabold', activeTrackStyle.stepBadge)}>
                      {idx + 1}
                    </span>
                    <span className="min-w-0 leading-relaxed">
                      <RichMathText text={ch} />
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </MorphReveal>
      </section>

      {/* ===================================================================== */}
      {/* BAND 5: FULL-BLEED COSMIC FINAL CTA BANNER (.band-cosmic-cta)         */}
      {/* ===================================================================== */}
      <section className="band-cosmic-cta w-full py-14 text-white sm:py-16">
        <MorphReveal className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <div className="flex items-center gap-3.5">
                {!logoBroken ? (
                  <img
                    src={brandLogoUrl}
                    alt="Huy hiệu Toán Thầy Tùng"
                    onError={() => setLogoBroken(true)}
                    className="h-12 w-12 rounded-full object-cover ring-2 ring-sky-400/70"
                  />
                ) : (
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-indigo-600 text-sm font-bold text-white">
                    TT
                  </span>
                )}
                <div>
                  <div className="font-display text-base font-extrabold text-white">TOÁN THẦY TÙNG</div>
                  <div className="text-xs text-sky-300">Hiểu bản chất — Nhớ lâu — Thi chắc</div>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-slate-200">
                100% miễn phí cho học sinh lớp học Thầy Tùng — không quảng cáo, tối ưu mượt mà trên máy tính lẫn điện thoại PWA.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={onGoStudent}
                  className="btn-vibrant-amber inline-flex h-11 items-center gap-2 rounded-xl px-6 text-xs font-extrabold"
                >
                  {isAuthenticated ? 'Vào lớp học của em' : 'Đăng nhập Học sinh'} <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onGoAdmin}
                  className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 text-xs font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-white/20"
                >
                  <GraduationCap className="h-4 w-4" /> Khu vực Giáo viên
                </button>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
              {[
                {
                  num: '01',
                  title: 'Nhận mã HS',
                  desc: 'Đăng nhập bằng mã học sinh (HS001...) do thầy cấp.',
                  badge: 'bg-gradient-to-br from-sky-500 to-cyan-500 text-white',
                  border: 'hover:border-sky-400/70',
                },
                {
                  num: '02',
                  title: 'Học & Chẩn đoán',
                  desc: 'Xem Video + Infographic và kiểm tra bản đồ lý thuyết 3 màu.',
                  badge: 'bg-gradient-to-br from-amber-500 to-orange-500 text-white',
                  border: 'hover:border-amber-400/70',
                },
                {
                  num: '03',
                  title: 'Thực chiến 3D',
                  desc: 'Chinh phục 4 Game 3D RPG 60fps & Xếp hạng 3 cấp độ.',
                  badge: 'bg-gradient-to-br from-emerald-500 to-teal-500 text-white',
                  border: 'hover:border-emerald-400/70',
                },
              ].map((step) => (
                <div
                  key={step.num}
                  className={cn(
                    'rounded-2xl border border-white/15 bg-white/8 p-5 backdrop-blur-xs transition-all hover:-translate-y-0.5 hover:bg-white/12',
                    step.border
                  )}
                >
                  <span className={cn('inline-flex h-7 w-7 items-center justify-center rounded-lg font-display text-xs font-extrabold shadow-xs', step.badge)}>
                    {step.num}
                  </span>
                  <h3 className="font-display mt-3 text-sm font-bold text-white">{step.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-200">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-5 text-xs text-slate-200">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" /> Bảo mật phiên học sinh • Đúng khối lớp được cấp quyền
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MessageSquareHeart className="h-3.5 w-3.5 text-sky-300" /> Diễn đàn tự dọn sau 10 ngày • Chat 1–1 tự dọn sau 48h
            </span>
          </div>
        </MorphReveal>
      </section>
    </div>
  );
}
