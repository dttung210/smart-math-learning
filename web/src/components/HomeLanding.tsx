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
import { TealGlassCard, TealReveal } from '@/components/ui/TealGlassPrimitives';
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
  {
    id: '10',
    gradeNum: 'Tuyển sinh',
    label: 'Ôn thi vào 10',
    shortDesc: 'Chuyên đề & Đề thi thử vào 10',
    title: 'Ôn thi vào lớp 10 — Chuyên đề Trọng tâm & Luyện đề',
    subtitle: 'Hệ thống 5 chuyên đề ăn điểm chắc chắn trong đề thi tuyển sinh vào lớp 10 công lập.',
    formulaBadge: 'CHUYÊN ĐỀ TUYỂN SINH 10',
    formula: 'x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1x_2',
    recallNote: 'Biến đổi đối xứng nghiệm theo $S = x_1 + x_2$ và $P = x_1x_2$ giúp giải nhanh bài toán tham số $m$.',
    chapters: [
      'Chuyên đề 1: Rút gọn biểu thức chứa căn & Bài toán phụ',
      'Chuyên đề 2: Giải bài toán bằng cách lập PT / Hệ PT',
      'Chuyên đề 3: Hàm số bậc hai, Parabol & Định lý Viète',
      'Chuyên đề 4–5: Tứ giác nội tiếp, Hình không gian & Luyện đề thi thử vào 10',
    ],
    accent: 'emerald',
    icon: Trophy,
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
    image: '/images/home-classroom-editorial.jpg',
    imageAlt: 'Minh họa sách biên tập: Phòng học Video và Infographic Toán Thầy Tùng',
    caption: 'Hình 01 • Phòng Học Video 60fps',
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
    image: '/images/home-arena-editorial.jpg',
    imageAlt: 'Minh họa sách biên tập: Đấu trường 4 Game 3D RPG Toán Thầy Tùng',
    caption: 'Hình 02 • Đấu Trường 4 Game',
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
    image: '/images/home-theory-editorial.jpg',
    imageAlt: 'Minh họa sách biên tập: Phòng Chẩn đoán Lý thuyết 3 màu Toán Thầy Tùng',
    caption: 'Hình 03 • Chẩn Đoán 3 Màu',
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
  const [heroDemoTab, setHeroDemoTab] = useState<'quiz' | 'flashcard'>('quiz');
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
      {/* BAND 1: TEAL GLASS HERO — MASTHEAD + 40% PROFILE / 60% GLASS PANEL    */}
      {/* ===================================================================== */}
      <section className="teal-band-mist w-full border-t-0 py-8 sm:py-12 lg:py-14">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          {/* THÔNG BÁO GHIM CỦA THẦY TÙNG */}
          {announcements.length > 0 && (
            <div className="mb-6 space-y-2">
              {announcements.map((ann) => (
                <div
                  key={ann.id}
                  className="teal-glass-card flex items-center gap-3 rounded-xl px-4 py-3 text-xs font-medium text-foreground sm:text-sm"
                >
                  <span className="btn-teal-primary shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-bold">
                    Thông báo
                  </span>
                  <span className="min-w-0 flex-1 break-words">{ann.content}</span>
                </div>
              ))}
            </div>
          )}

          {/* Full-width Teal Glass Masthead */}
          <TealReveal className="border-b border-teal-500/20 pb-6 dark:border-teal-400/20 sm:pb-8">
            <div className="mb-3 inline-flex max-w-full items-center gap-2.5 rounded-full border border-teal-500/25 bg-white/80 py-1 pl-2 pr-3.5 text-xs font-bold tracking-wide text-teal-900 backdrop-blur-md dark:border-teal-400/25 dark:bg-slate-900/80 dark:text-teal-100">
              {!logoBroken ? (
                <img
                  src={brandLogoUrl}
                  alt="Logo Toán Thầy Tùng"
                  onError={() => setLogoBroken(true)}
                  className="h-6 w-6 shrink-0 rounded-full object-cover ring-1 ring-teal-600/40"
                />
              ) : (
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-700 text-[9px] font-bold text-white">
                  TT
                </span>
              )}
              <span className="truncate">Học viện Toán Thầy Tùng • Toán THCS 6–9 &amp; Ôn thi vào 10 (KNTT)</span>
            </div>

            <h1 className="font-editorial-serif max-w-4xl text-3xl font-extrabold leading-[1.1] tracking-tight text-foreground dark:text-white sm:text-5xl lg:text-[3.35rem]">
              Hiểu bản chất Toán học.{' '}
              <span className="text-teal-700 dark:text-teal-300">Chinh phục mọi kỳ thi.</span>
            </h1>
          </TealReveal>

          {/* 40% Left Profile & Teal Glass Metrics / 60% Right Frosted Panel */}
          <div className="mt-7 grid items-start gap-7 lg:grid-cols-12 lg:gap-8">
            {/* Left Column (40% -> 5 cols): Hồ sơ sư phạm Thầy Tùng + CTA + 4 chỉ số */}
            <TealReveal delay={0.04} className="space-y-5 lg:col-span-5">
              <div className="teal-glass-card rounded-2xl p-5 sm:p-6">
                <div className="text-[11px] font-extrabold uppercase tracking-widest text-teal-700 dark:text-teal-300">
                  Hồ sơ sư phạm • Thầy Tùng
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  Giáo viên Toán THCS trực tiếp biên soạn giáo án chuẩn sách Kết nối Tri thức, quay bài giảng video 60fps và theo sát từng bước trình bày bài làm của học sinh lớp 6–9.
                </p>

                {/* 4 Teal Glass Metrics */}
                <dl className="mt-5 divide-y divide-teal-500/15 border-y border-teal-500/15 text-xs dark:divide-teal-400/15 dark:border-teal-400/15">
                  <div className="flex items-center justify-between py-2.5">
                    <dt className="font-semibold text-slate-600 dark:text-slate-300">01. Ngân hàng câu hỏi SGK</dt>
                    <dd className="font-editorial-serif text-sm font-extrabold text-teal-900 dark:text-teal-200">4.134+ câu</dd>
                  </div>
                  <div className="flex items-center justify-between py-2.5">
                    <dt className="font-semibold text-slate-600 dark:text-slate-300">02. Hình học trực quan</dt>
                    <dd className="font-editorial-serif text-sm font-extrabold text-teal-900 dark:text-teal-200">350+ hình SVG</dd>
                  </div>
                  <div className="flex items-center justify-between py-2.5">
                    <dt className="font-semibold text-slate-600 dark:text-slate-300">03. Thực chiến 60fps</dt>
                    <dd className="font-editorial-serif text-sm font-extrabold text-teal-900 dark:text-teal-200">4 Game 3D RPG</dd>
                  </div>
                  <div className="flex items-center justify-between py-2.5">
                    <dt className="font-semibold text-slate-600 dark:text-slate-300">04. Vinh danh lớp học</dt>
                    <dd className="font-editorial-serif text-sm font-extrabold text-teal-900 dark:text-teal-200">Xếp hạng 3 cấp</dd>
                  </div>
                </dl>

                {/* Primary & Secondary CTAs */}
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={onGoStudent}
                    className="btn-teal-primary inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl px-5 text-sm font-extrabold"
                  >
                    {isAuthenticated ? 'Tiếp tục học ngay' : 'Đăng nhập Học sinh'}
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={scrollToShowcase}
                    className="btn-teal-glass inline-flex h-11 items-center justify-center gap-1.5 rounded-xl px-4 text-xs font-extrabold"
                  >
                    Khám phá
                  </button>
                </div>
              </div>

              {/* Personalized Student Bar when logged in */}
              {homeSummary?.authenticated && homeSummary.student && studentLevel && (
                <div className="teal-glass-card flex flex-wrap items-center justify-between gap-3 rounded-xl px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-teal-700 text-white">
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
            </TealReveal>

            {/* Right Column (60% -> 7 cols): Khung Kính Mờ Teal (.teal-glass-panel) */}
            <TealReveal delay={0.08} className="lg:col-span-7">
              <div className="teal-glass-panel rounded-2xl p-4 sm:p-6">
                {/* 2 Quick Switch Tabs */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-teal-500/20 pb-3.5 dark:border-teal-400/20">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-teal-600 dark:bg-teal-400" />
                    <span className="text-xs font-extrabold uppercase tracking-wider text-teal-900 dark:text-teal-200">
                      {currentChallenge.gradeLabel} • {currentChallenge.topic}
                    </span>
                  </div>
                  <div className="inline-flex gap-1 rounded-lg border border-teal-500/20 bg-white/75 p-1 dark:border-teal-400/20 dark:bg-slate-900/75">
                    <button
                      type="button"
                      onClick={() => setHeroDemoTab('quiz')}
                      className={cn(
                        'rounded-md px-3 py-1.5 text-xs font-extrabold transition-colors',
                        heroDemoTab === 'quiz'
                          ? 'bg-gradient-to-r from-[#0F766E] via-[#0D9488] to-[#0891B2] text-white shadow-xs'
                          : 'text-slate-700 hover:bg-teal-500/10 dark:text-teal-100 dark:hover:bg-teal-900/40'
                      )}
                    >
                      Giải nhanh KaTeX
                    </button>
                    <button
                      type="button"
                      onClick={() => setHeroDemoTab('flashcard')}
                      className={cn(
                        'rounded-md px-3 py-1.5 text-xs font-extrabold transition-colors',
                        heroDemoTab === 'flashcard'
                          ? 'bg-gradient-to-r from-[#0F766E] via-[#0D9488] to-[#0891B2] text-white shadow-xs'
                          : 'text-slate-700 hover:bg-teal-500/10 dark:text-teal-100 dark:hover:bg-teal-900/40'
                      )}
                    >
                      Thẻ Lật 3D &amp; Học Viện
                    </button>
                  </div>
                </div>

                <div className="mt-4">
                  <AnimatePresence mode="wait">
                    {heroDemoTab === 'quiz' ? (
                      <motion.div
                        key={`hero-quiz-${challengeGrade}`}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-4"
                      >
                        {/* Grade mini pills */}
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-stone-600 dark:text-stone-400">
                            Chọn nhanh khối lớp:
                          </span>
                          <div className="flex flex-wrap gap-1">
                            {MINI_CHALLENGES.map((item) => {
                              const active = challengeGrade === item.id;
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
                                    'rounded-md px-2.5 py-1 text-[11px] font-extrabold transition-colors',
                                    active
                                      ? 'bg-slate-900 text-white dark:bg-stone-100 dark:text-slate-900'
                                      : 'border border-stone-300 bg-white text-stone-700 hover:border-stone-500 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200'
                                  )}
                                >
                                  {item.gradeLabel}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div className="grid items-start gap-4 md:grid-cols-12">
                          <div className="space-y-3 md:col-span-7">
                            <div className="rounded-xl border border-stone-200 bg-[#FAF8F5] p-3.5 dark:border-stone-800 dark:bg-stone-900/70">
                              <p className="text-sm font-semibold leading-relaxed text-foreground dark:text-white sm:text-base">
                                <RichMathText text={currentChallenge.prompt} />
                              </p>
                            </div>

                            <div className="grid gap-2">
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
                                      'flex items-center gap-2.5 rounded-xl border-[1.5px] px-3 py-2.5 text-left text-xs font-semibold transition-all sm:text-sm',
                                      showRight
                                        ? 'border-emerald-600 bg-emerald-50 text-emerald-950 dark:border-emerald-400 dark:bg-emerald-950/75 dark:text-emerald-100'
                                        : showWrong
                                          ? 'border-rose-600 bg-rose-50 text-rose-950 dark:border-rose-400 dark:bg-rose-950/75 dark:text-rose-100'
                                          : 'border-stone-200 bg-white text-foreground hover:border-[#9F1239] dark:border-stone-700 dark:bg-stone-900 dark:text-white'
                                    )}
                                  >
                                    <span
                                      className={cn(
                                        'flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-extrabold',
                                        showRight
                                          ? 'bg-emerald-600 text-white'
                                          : showWrong
                                            ? 'bg-rose-600 text-white'
                                            : 'bg-stone-100 text-stone-900 dark:bg-stone-800 dark:text-white'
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
                          </div>

                          {/* Crisp Editorial Book Illustration inside right frame */}
                          <div className="space-y-2.5 md:col-span-5">
                            <div className="overflow-hidden rounded-xl border border-stone-300 bg-[#FAF8F5] p-1.5 dark:border-stone-700 dark:bg-stone-900">
                              <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-stone-100 dark:bg-stone-800">
                                <img
                                  src="/images/home-hero-editorial.jpg"
                                  alt="Minh họa sách biên tập Học viện Toán Thầy Tùng"
                                  width={1200}
                                  height={675}
                                  loading="eager"
                                  decoding="async"
                                  className="h-full w-full object-cover"
                                />
                              </div>
                              <div className="mt-1.5 flex items-center justify-between px-1 text-[10px] font-bold text-stone-700 dark:text-stone-300">
                                <span>Ấn phẩm Toán Thầy Tùng</span>
                                <span className="text-[#9F1239] dark:text-rose-400">100% Miễn phí</span>
                              </div>
                            </div>
                            <p className="text-[11px] leading-relaxed text-stone-600 dark:text-stone-400">
                              Chấm đáp án ngay, giải thích từng bước chuẩn THCS và đồng bộ tiến độ học tập.
                            </p>
                          </div>
                        </div>

                        {pickedOption && (
                          <div
                            className={cn(
                              'rounded-xl border-[1.5px] p-3.5 text-xs leading-relaxed sm:text-sm',
                              isCorrect
                                ? 'border-emerald-600 bg-emerald-50 text-emerald-950 dark:border-emerald-500 dark:bg-emerald-950/60 dark:text-emerald-100'
                                : 'border-amber-600 bg-amber-50 text-amber-950 dark:border-amber-500 dark:bg-amber-950/60 dark:text-amber-100'
                            )}
                          >
                            <div className="font-bold">
                              {isCorrect ? 'Chính xác! Rất vững kiến thức.' : 'Chưa đúng rồi, xem gợi ý bên dưới nhé:'}
                            </div>
                            <div className="mt-1">
                              <RichMathText text={currentChallenge.explanation} />
                            </div>
                          </div>
                        )}
                      </motion.div>
                    ) : (
                      <motion.div
                        key="hero-flashcard"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-4"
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
                            <div className="backface-hidden absolute inset-0 flex flex-col items-center justify-center rounded-xl border border-stone-700 bg-slate-900 p-6 text-center text-white shadow-sm">
                              <span className="text-xs font-semibold text-stone-300">Chạm để lật xem đáp án</span>
                              <div className="mt-3 text-lg font-bold">
                                <RichMathText text={currentChallenge.flashcardFront} />
                              </div>
                            </div>
                            <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col items-center justify-center rounded-xl border border-emerald-600 bg-emerald-50 p-6 text-center text-emerald-950 shadow-sm dark:bg-emerald-950/95 dark:text-emerald-100">
                              <span className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                                Đáp án chuẩn SGK
                              </span>
                              <div className="mt-3 text-lg font-bold">
                                <RichMathText text={currentChallenge.flashcardBack} />
                              </div>
                            </div>
                          </div>
                        </button>

                        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-stone-200 bg-[#FAF8F5] px-4 py-3 text-xs dark:border-stone-800 dark:bg-stone-900">
                          <span className="font-semibold text-stone-700 dark:text-stone-300">
                            Học viện Toán 3D • Video 60fps • 459+ Thẻ lý thuyết
                          </span>
                          <button
                            type="button"
                            onClick={onGoStudent}
                            className="font-extrabold text-[#9F1239] hover:underline dark:text-rose-400"
                          >
                            Mở phòng học →
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </TealReveal>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* BAND 2: 3 KHÔNG GIAN HỌC TẬP TRỰC QUAN (.teal-band-glass)             */}
      {/* ===================================================================== */}
      <section
        id="showcase-gallery"
        className="teal-band-glass w-full scroll-mt-20 border-y border-teal-500/20 py-14 dark:border-teal-400/20 sm:py-16"
      >
        <div className="mx-auto max-w-[1280px] space-y-9 px-4 sm:px-6">
          <TealReveal className="mx-auto max-w-2xl text-center">
            <p className="inline-flex items-center gap-1.5 rounded-full border border-teal-500/25 bg-white/80 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-widest text-teal-800 backdrop-blur-md dark:border-teal-400/25 dark:bg-slate-900/80 dark:text-teal-200">
              <Sparkles className="h-3.5 w-3.5" /> 3 Không gian Học tập Trực quan
            </p>
            <h2 className="font-editorial-serif mt-3 text-3xl font-extrabold text-foreground dark:text-white sm:text-4xl">
              Trực quan hóa mọi kiến thức Toán học.
            </h2>
            <p className="mt-2 text-sm text-slate-700 dark:text-slate-300 sm:text-base">
              Mỗi không gian được thiết kế chuyên biệt để học sinh vừa hiểu sâu bản chất, vừa hào hứng rèn luyện mỗi ngày.
            </p>
          </TealReveal>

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
                <TealReveal key={card.num} delay={index * 0.06}>
                  <TealGlassCard className="group flex h-full flex-col overflow-hidden p-0">
                    {/* Framed Illustration with Paper Margin & Caption Bar */}
                    <div className="border-b border-teal-500/15 bg-white/70 p-2.5 dark:border-teal-400/15 dark:bg-slate-900/70">
                      <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-teal-500/20 bg-slate-100 dark:border-teal-400/20 dark:bg-slate-800">
                        <img
                          src={card.image}
                          alt={card.imageAlt}
                          width={1200}
                          height={675}
                          loading="eager"
                          decoding="async"
                          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        />
                        <span className="font-editorial-serif absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-full border border-white/25 bg-slate-950/85 px-2.5 py-0.5 text-[11px] font-extrabold text-white">
                          <Icon className="h-3 w-3" /> {card.num}
                        </span>
                      </div>
                      <div className="mt-2 flex items-center justify-between gap-2 px-1 text-[11px] font-bold text-slate-700 dark:text-slate-300">
                        <span className="font-editorial-serif truncate">{card.caption}</span>
                        <span className="shrink-0 text-[10px] font-semibold text-teal-700 dark:text-teal-300">
                          {card.tag}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-4 pt-3.5">
                      {/* Card Body */}
                      <div className="flex flex-1 flex-col justify-between">
                        <div>
                          <div className="font-editorial-serif text-xs font-extrabold uppercase tracking-widest text-teal-700 dark:text-teal-300">
                            Mục {card.num}
                          </div>
                          <h3 className="font-editorial-serif mt-1 text-lg font-extrabold leading-snug text-foreground dark:text-white">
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
                            className="btn-teal-primary inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl px-4 text-xs font-extrabold"
                          >
                            {card.cta} <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </TealGlassCard>
                </TealReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* BAND 3: THẺ LẬT LÝ THUYẾT 3D & ÔN TẬP CÔNG THỨC (.teal-band-mist)     */}
      {/* ===================================================================== */}
      <section
        id="try-it-lab"
        className="teal-band-mist w-full scroll-mt-20 border-b border-teal-500/20 py-14 dark:border-teal-400/20 sm:py-16"
      >
        <TealReveal className="mx-auto max-w-[1280px] space-y-6 px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-teal-500/20 pb-4 dark:border-teal-400/20">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-teal-700 dark:text-teal-300">
                Ôn tập Công thức Trọng tâm
              </span>
              <h2 className="font-editorial-serif mt-1.5 text-2xl font-extrabold text-foreground dark:text-white sm:text-3xl">
                Thẻ Lật Lý Thuyết 3D &amp; Infographic Chuẩn SGK
              </h2>
            </div>
            {onGoForum && (
              <button
                type="button"
                onClick={onGoForum}
                className="text-xs font-extrabold text-teal-700 hover:underline dark:text-teal-300"
              >
                Hỏi đáp Diễn đàn →
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left (7 cols): Infographic công thức theo khối */}
            <div className="teal-glass-card flex flex-col justify-between rounded-2xl p-5 sm:p-6 lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-teal-700 dark:text-teal-300">
                    <ZoomIn className="h-4 w-4" /> {currentChallenge.infographicTitle}
                  </span>
                  <span className="rounded-md border border-teal-500/25 bg-white/80 px-2.5 py-0.5 text-[11px] font-bold text-teal-900 dark:border-teal-400/25 dark:bg-slate-900 dark:text-teal-200">
                    {currentChallenge.gradeLabel}
                  </span>
                </div>

                <div className="mt-4 overflow-x-auto rounded-xl border border-teal-500/20 bg-white/80 px-4 py-6 text-center text-lg font-bold text-foreground dark:border-teal-400/20 dark:bg-slate-900 dark:text-white sm:text-xl">
                  <MathFormula tex={currentChallenge.infographicFormula} />
                </div>
                <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
                  <RichMathText text={currentChallenge.infographicTip} />
                </p>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-teal-500/15 pt-3.5 text-xs text-slate-600 dark:border-teal-400/15 dark:text-slate-300">
                <span className="inline-flex items-center gap-1.5 font-bold text-foreground dark:text-white">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" /> 459+ Thẻ lý thuyết &amp; Infographic
                </span>
                <button
                  type="button"
                  onClick={onGoStudent}
                  className="font-extrabold text-teal-800 hover:underline dark:text-teal-200"
                >
                  Vào Phòng Lý thuyết →
                </button>
              </div>
            </div>

            {/* Right (5 cols): Dedicated 3D Flip Card — ALWAYS in DOM for E2E */}
            <div className="teal-glass-card flex flex-col justify-between rounded-2xl p-5 sm:p-6 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-slate-900 dark:text-teal-100">
                    Thẻ lật Lý thuyết 3D
                  </span>
                  <span className="btn-teal-primary rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider">
                    Ghi nhớ sâu
                  </span>
                </div>
                <p className="mt-2 text-xs text-slate-600 dark:text-slate-300 sm:text-sm">
                  Chạm vào tấm thẻ bên dưới để thử hiệu ứng lật 3D kiểm tra công thức chuẩn SGK.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setCardFlipped((v) => !v)}
                className="perspective-1000 group my-4 block h-44 w-full text-left"
                aria-label="Chạm để lật thử thẻ lý thuyết"
              >
                <div
                  className={cn(
                    'preserve-3d relative h-full w-full transition-transform duration-500',
                    cardFlipped ? 'rotate-y-180' : ''
                  )}
                >
                  <div className="backface-hidden absolute inset-0 flex flex-col items-center justify-center rounded-xl border border-teal-500/40 bg-[#042F2E] p-5 text-center text-white shadow-sm">
                    <span className="text-[11px] font-medium text-teal-200">Mặt trước • Chạm để lật</span>
                    <div className="mt-2.5 text-xl font-bold text-white">
                      <MathFormula tex="(A + B)^2 = \; ?" />
                    </div>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs text-teal-300">
                      <RotateCw className="h-3.5 w-3.5" /> Lật xem đáp án
                    </span>
                  </div>
                  <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col items-center justify-center rounded-xl border border-emerald-600 bg-emerald-50 p-5 text-center text-emerald-950 shadow-sm dark:border-emerald-500 dark:bg-emerald-950/95 dark:text-emerald-100">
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
            </div>
          </div>
        </TealReveal>
      </section>

      {/* ===================================================================== */}
      {/* BAND 4: LỘ TRÌNH 5 MỐC: TOÁN 6–9 & ÔN THI VÀO 10 (.teal-band-glass)   */}
      {/* ===================================================================== */}
      <section className="teal-band-glass w-full border-b border-teal-500/20 py-14 dark:border-teal-400/20 sm:py-16">
        <TealReveal className="mx-auto max-w-[1280px] space-y-6 px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-extrabold uppercase tracking-widest text-teal-700 dark:text-teal-300">
                Mục lục Chương trình SGK KNTT
              </p>
              <h2 className="font-editorial-serif text-2xl font-extrabold text-foreground dark:text-white sm:text-3xl">
                Lộ trình 5 Mốc: Toán 6 – Toán 9 &amp; Ôn thi vào 10
              </h2>
            </div>
            {onGoMathVerse && (
              <button
                type="button"
                onClick={onGoMathVerse}
                className="btn-teal-glass inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold"
              >
                <Box className="h-3.5 w-3.5" /> Khám phá Vũ trụ MathVerse 3D →
              </button>
            )}
          </div>

          {/* 5-Milestone High-Contrast Teal Selector */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {GRADE_TRACKS.map((track) => {
              const active = activeTrackId === track.id;
              const TrackIcon = track.icon;
              return (
                <button
                  key={track.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveTrackId(track.id)}
                  className={cn(
                    'flex flex-col items-start rounded-xl border-[1.5px] p-4 text-left transition-all',
                    active
                      ? 'border-transparent bg-gradient-to-r from-[#0F766E] via-[#0D9488] to-[#0891B2] font-extrabold text-white shadow-md'
                      : 'border-teal-500/20 bg-white/80 text-foreground backdrop-blur-md hover:border-teal-500/50 dark:border-teal-400/20 dark:bg-slate-900/75 dark:text-white'
                  )}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span
                      className={cn(
                        'inline-flex items-center gap-1.5 text-xs font-extrabold',
                        active ? 'text-white/95' : 'text-teal-700 dark:text-teal-300'
                      )}
                    >
                      <TrackIcon className="h-3.5 w-3.5" /> {track.gradeNum}
                    </span>
                    {active && <span className="h-2 w-2 rounded-full bg-white" />}
                  </div>
                  <div className="font-editorial-serif mt-1.5 text-base font-extrabold">{track.label}</div>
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

          {/* Active Grade Teal Glass Card */}
          <div className="teal-glass-card overflow-hidden rounded-2xl">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-teal-500/15 bg-white/60 px-5 py-3.5 dark:border-teal-400/15 dark:bg-slate-900/60 sm:px-7">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-500/25 bg-white px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-teal-800 dark:border-teal-400/25 dark:bg-slate-900 dark:text-teal-200">
                {currentTrack.formulaBadge}
              </span>
              <button
                type="button"
                onClick={onGoStudent}
                className="btn-teal-primary inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-xs font-extrabold"
              >
                Vào {currentTrack.label} <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="grid items-center gap-6 p-5 sm:p-7 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-5">
                <div>
                  <h3 className="font-editorial-serif text-xl font-extrabold text-foreground dark:text-white">
                    {currentTrack.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{currentTrack.subtitle}</p>
                </div>
                <div className="overflow-x-auto rounded-xl border border-teal-500/20 bg-white/80 px-4 py-4 text-center dark:border-teal-400/20 dark:bg-slate-900">
                  <div className="text-lg font-bold text-foreground dark:text-white sm:text-xl">
                    <MathFormula tex={currentTrack.formula} />
                  </div>
                  <p className="mt-2 text-xs text-slate-600 dark:text-slate-300">
                    <RichMathText text={currentTrack.recallNote} />
                  </p>
                </div>
              </div>

              <div className="space-y-4 lg:col-span-7">
                <div className="overflow-hidden rounded-xl border border-teal-500/20 bg-white/80 p-2.5 dark:border-teal-400/20 dark:bg-slate-900">
                  <img
                    src={`/images/grade-${currentTrack.id}-editorial.jpg`}
                    alt={`Minh họa trọng tâm ${currentTrack.label} KNTT`}
                    width={1200}
                    height={675}
                    loading="eager"
                    decoding="async"
                    className="aspect-video w-full rounded-lg object-cover"
                  />
                  <div className="flex items-center justify-between px-1 pt-2 text-[11px] font-bold text-slate-600 dark:text-slate-300">
                    <span>Minh họa trọng tâm {currentTrack.label} • KNTT</span>
                    <span className="text-teal-700 dark:text-teal-300">{currentTrack.gradeNum}</span>
                  </div>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {currentTrack.chapters.map((ch, idx) => (
                    <div
                      key={ch}
                      className="flex items-start gap-2.5 rounded-xl border border-teal-500/20 bg-white/75 p-3.5 text-xs font-medium text-foreground dark:border-teal-400/20 dark:bg-slate-900/60 dark:text-slate-100"
                    >
                      <span className="font-editorial-serif flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-teal-700 text-xs font-extrabold text-white">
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
          </div>
        </TealReveal>
      </section>

      {/* ===================================================================== */}
      {/* BAND 5: LỜI KẾT SƯ PHẠM & KHỐI CTA CUỐI TRANG (.teal-band-deep)       */}
      {/* ===================================================================== */}
      <section className="teal-band-deep w-full py-14 text-white sm:py-16">
        <TealReveal className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <div className="flex items-center gap-3.5">
                {!logoBroken ? (
                  <img
                    src={brandLogoUrl}
                    alt="Huy hiệu Toán Thầy Tùng"
                    onError={() => setLogoBroken(true)}
                    className="h-12 w-12 rounded-full object-cover ring-2 ring-teal-300/70"
                  />
                ) : (
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-teal-600 text-sm font-bold text-white">
                    TT
                  </span>
                )}
                <div>
                  <div className="font-editorial-serif text-base font-extrabold text-white">TOÁN THẦY TÙNG</div>
                  <div className="text-xs text-teal-200">Hiểu bản chất — Nhớ lâu — Thi chắc</div>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-teal-50/90">
                100% miễn phí cho học sinh lớp học Thầy Tùng — không quảng cáo, tối ưu mượt mà trên máy tính lẫn điện thoại PWA.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={onGoStudent}
                  className="btn-teal-primary inline-flex h-11 items-center gap-2 rounded-xl px-6 text-xs font-extrabold"
                >
                  {isAuthenticated ? 'Vào lớp học của em' : 'Đăng nhập Học sinh'} <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onGoAdmin}
                  className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 text-xs font-bold text-white backdrop-blur-md transition-all hover:bg-white/20"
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
                },
                {
                  num: '02',
                  title: 'Học & Chẩn đoán',
                  desc: 'Xem Video + Infographic và kiểm tra bản đồ lý thuyết 3 màu.',
                },
                {
                  num: '03',
                  title: 'Thực chiến 3D',
                  desc: 'Chinh phục 4 Game 3D RPG 60fps & Xếp hạng 3 cấp độ.',
                },
              ].map((step) => (
                <div
                  key={step.num}
                  className="rounded-xl border border-white/20 bg-white/10 p-5 backdrop-blur-md transition-colors hover:border-teal-300/70 hover:bg-white/15"
                >
                  <span className="font-editorial-serif inline-flex h-7 w-7 items-center justify-center rounded-md bg-teal-600 text-xs font-extrabold text-white">
                    {step.num}
                  </span>
                  <h3 className="font-editorial-serif mt-3 text-sm font-bold text-white">{step.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-teal-100/85">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-5 text-xs text-teal-100/85">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-300" /> Bảo mật phiên học sinh • Đúng khối lớp được cấp quyền
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MessageSquareHeart className="h-3.5 w-3.5 text-teal-300" /> Diễn đàn tự dọn sau 10 ngày • Chat 1–1 tự dọn sau 48h
            </span>
          </div>
        </TealReveal>
      </section>
    </div>
  );
}
