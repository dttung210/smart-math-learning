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
import { TealGlassCard, TealReveal } from '@/components/ui/TealGlassPrimitives';
import { triggerCartoonBurst } from '@/components/cartoon/CartoonBurstFx';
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
      {/* BAND 1: BENTO 3 KHỐI HOÀNG GIA ĐỎ–VÀNG ABOVE-THE-FOLD 1366×768       */}
      {/* ===================================================================== */}
      <section className="teal-band-mist w-full border-t-0 pt-5 pb-7 sm:pt-7 sm:pb-9 lg:pt-8 lg:pb-10">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          {/* THÔNG BÁO GHIM CỦA THẦY TÙNG */}
          {announcements.length > 0 && (
            <div className="mb-5 space-y-2">
              {announcements.map((ann) => (
                <div
                  key={ann.id}
                  className="teal-glass-card flex items-center gap-3 rounded-xl px-4 py-2.5 text-xs font-medium text-foreground sm:text-sm"
                >
                  <span className="btn-amber-contrast shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-bold">
                    Thông báo
                  </span>
                  <span className="min-w-0 flex-1 break-words">{ann.content}</span>
                </div>
              ))}
            </div>
          )}

          <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
            {/* Khối Lớn Trái (7 cols): Hero Teyvat Genshin Impact + Cặp Lữ Khách Nam/Nữ */}
            <TealReveal className="relative flex flex-col justify-between space-y-4 overflow-hidden rounded-3xl border-2 border-[#D3BC8E] bg-[#FFFDF7] p-6 shadow-xl dark:border-[#D3BC8E]/60 dark:bg-[#141C32] sm:p-7 lg:col-span-7">
              {/* Soft Teyvat Crystal Bridge Backdrop veiled for crisp text readability */}
              <img
                src="/images/game3d/stage1-bridge-3d.jpg"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.14] dark:opacity-[0.22]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#FFFDF7]/90 via-[#FFFDF7]/78 to-[#F4EFE2]/82 dark:from-[#0E1528]/92 dark:via-[#141C32]/82 dark:to-[#1B2642]/80"
              />

              {/* Genshin Impact Traveler Boy & Girl Showcase (Elevated Top-Right so stats below are 100% clear!) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-2 top-3 z-[5] hidden items-end gap-0 sm:flex"
              >
                <img
                  src="/anime/genshin/girl-novice.webp"
                  alt=""
                  className="h-44 w-auto object-contain drop-shadow-[0_12px_20px_rgba(15,23,42,0.34)] lg:h-52"
                />
                <img
                  src="/anime/genshin/boy-novice.webp"
                  alt=""
                  className="-ml-7 h-48 w-auto object-contain drop-shadow-[0_12px_22px_rgba(15,23,42,0.38)] lg:h-56"
                />
              </div>

              <div className="relative z-10 space-y-3.5 sm:pr-48">
                <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#D3BC8E]/80 bg-[#F4EFE2] py-1 pl-1.5 pr-3.5 text-xs font-bold tracking-wide text-[#1E2538] shadow-sm dark:border-[#D3BC8E]/50 dark:bg-[#1B2642] dark:text-[#ECE5D8]">
                  {!logoBroken ? (
                    <img
                      src={brandLogoUrl}
                      alt="Logo Toán Thầy Tùng"
                      loading="eager"
                      onError={() => setLogoBroken(true)}
                      className="h-6 w-6 shrink-0 rounded-full object-cover ring-1 ring-[#C89B3C]"
                    />
                  ) : (
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#254A8A] text-[9px] font-bold text-white">
                      TT
                    </span>
                  )}
                  <span className="truncate">✦ Học Viện Toán Teyvat • Toán THCS 6–9 &amp; Ôn thi vào 10 (KNTT)</span>
                </div>

                <h1 className="font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-[#0F172A] dark:text-[#F8FAFC] sm:text-4xl lg:text-[40px]">
                  Hiểu bản chất Toán học. Chinh phục mọi kỳ thi.
                </h1>

                <p className="max-w-xl text-sm font-medium leading-relaxed text-slate-800 dark:text-slate-200 sm:text-base">
                  Nền tảng học Toán THCS chuẩn SGK Kết nối Tri thức: Video bài giảng 60fps, Chẩn đoán Lý thuyết 3 màu và Đấu trường 4 Vùng Đất Teyvat.
                </p>

                {/* Dải 7 Nguyên Tố Teyvat đặc trưng Genshin Impact */}
                <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-black tracking-wide" aria-label="7 Nguyên Tố Teyvat">
                  {[
                    { icon: '🌪️', label: 'Phong', cls: 'border-emerald-400/60 bg-emerald-500/15 text-emerald-800 dark:text-emerald-200' },
                    { icon: '🪨', label: 'Nham', cls: 'border-amber-500/60 bg-amber-500/15 text-amber-900 dark:text-amber-200' },
                    { icon: '⚡', label: 'Lôi', cls: 'border-purple-500/60 bg-purple-500/15 text-purple-900 dark:text-purple-200' },
                    { icon: '🌿', label: 'Thảo', cls: 'border-lime-500/60 bg-lime-500/15 text-lime-900 dark:text-lime-200' },
                    { icon: '💧', label: 'Thủy', cls: 'border-sky-500/60 bg-sky-500/15 text-sky-900 dark:text-sky-200' },
                    { icon: '🔥', label: 'Hỏa', cls: 'border-rose-500/60 bg-rose-500/15 text-rose-900 dark:text-rose-200' },
                    { icon: '❄️', label: 'Băng', cls: 'border-cyan-500/60 bg-cyan-500/15 text-cyan-900 dark:text-cyan-200' },
                  ].map((el) => (
                    <span key={el.label} className={cn('inline-flex items-center gap-1 rounded-full border px-2 py-0.5', el.cls)}>
                      <span>{el.icon}</span>
                      <span>{el.label}</span>
                    </span>
                  ))}
                </div>

                {/* Hàng nút CTA đặt NGAY dưới mô tả */}
                <div className="flex flex-wrap items-center gap-3 pt-0.5">
                  <button
                    type="button"
                    data-testid="hero-primary-cta"
                    onClick={onGoStudent}
                    className="btn-amber-contrast inline-flex items-center justify-center gap-2 rounded-full border border-[#D3BC8E] px-6 py-3 text-sm font-black shadow-lg"
                  >
                    {isAuthenticated ? '✦ Vào học ngay' : '✦ Đăng nhập Học sinh'}
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={scrollToShowcase}
                    className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#D3BC8E]/70 bg-[#1B2642] px-5 py-3 text-sm font-bold text-[#ECE5D8] shadow-sm transition hover:bg-[#254A8A]"
                  >
                    Khám phá Lớp học
                  </button>
                </div>
              </div>

              {/* Dải 4 con số sắc nét 100% (z-10 nổi trên lớp nền, không bị mờ!) */}
              <div className="relative z-10 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                <div className="rounded-xl border-2 border-[#D3BC8E]/75 bg-white/95 px-3 py-2.5 shadow-sm dark:border-[#D3BC8E]/45 dark:bg-[#1B2642]/95">
                  <div className="font-display text-lg font-black text-[#0F172A] dark:text-white">4.134+</div>
                  <div className="text-xs font-extrabold text-slate-700 dark:text-amber-100">Câu SGK</div>
                </div>
                <div className="rounded-xl border-2 border-[#D3BC8E]/75 bg-white/95 px-3 py-2.5 shadow-sm dark:border-[#D3BC8E]/45 dark:bg-[#1B2642]/95">
                  <div className="font-display text-lg font-black text-[#0F172A] dark:text-white">350+</div>
                  <div className="text-xs font-extrabold text-slate-700 dark:text-amber-100">Hình SVG</div>
                </div>
                <div className="rounded-xl border-2 border-[#D3BC8E]/75 bg-white/95 px-3 py-2.5 shadow-sm dark:border-[#D3BC8E]/45 dark:bg-[#1B2642]/95">
                  <div className="font-display text-lg font-black text-[#0F172A] dark:text-white">4</div>
                  <div className="text-xs font-extrabold text-slate-700 dark:text-amber-100">Vùng Đất RPG</div>
                </div>
                <div className="rounded-xl border-2 border-[#D3BC8E]/75 bg-white/95 px-3 py-2.5 shadow-sm dark:border-[#D3BC8E]/45 dark:bg-[#1B2642]/95">
                  <div className="font-display text-lg font-black text-[#0F172A] dark:text-white">100%</div>
                  <div className="text-xs font-extrabold text-slate-700 dark:text-amber-100">Miễn phí</div>
                </div>
              </div>

              {/* Personalized Student Bar when logged in (z-10 rõ đậm 100%, chuẩn Genshin AR badge!) */}
              {homeSummary?.authenticated && homeSummary.student && studentLevel && (
                <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 rounded-xl border-2 border-[#D3BC8E]/80 bg-white/95 px-4 py-2.5 shadow-md dark:border-[#D3BC8E]/50 dark:bg-[#0E1528]/95">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-rose-600 text-white shadow">
                      <Crown className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="truncate text-sm font-black text-[#0F172A] dark:text-white">
                        ✦ Chào mừng trở lại, {homeSummary.student.fullName}
                      </div>
                      <div className="text-xs font-bold text-slate-700 dark:text-[#D3BC8E]">
                        Hạng Mạo Hiểm AR {studentLevel.level} • {studentLevel.title}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-black">
                    <span className="inline-flex items-center gap-1 rounded-full border border-amber-400 bg-amber-100 px-3 py-1 text-amber-950 dark:border-amber-500/70 dark:bg-amber-950/80 dark:text-amber-200">
                      <Zap className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" /> {homeSummary.wallet?.totalXp || 0} XP
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400 bg-emerald-100 px-3 py-1 text-emerald-950 dark:border-emerald-500/70 dark:bg-emerald-950/80 dark:text-emerald-200">
                      <Gem className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" /> {homeSummary.wallet?.diamonds || 0} 💎
                    </span>
                  </div>
                </div>
              )}
            </TealReveal>

            {/* Khối Phải (5 cols): 2 tầng nổi bật */}
            <TealReveal delay={0.06} className="flex flex-col gap-4 lg:col-span-5">
              {/* Tầng trên: Khung Đỏ Hoàng Gia viền Vàng Kim bọc ảnh */}
              <div
                className="relative overflow-hidden rounded-3xl border-2 border-amber-400/50 p-2.5 shadow-xl"
                style={{ background: 'var(--pack-hero)' }}
              >
                <div className="relative overflow-hidden rounded-2xl">
                  <img
                    src="/images/home-hero-editorial.jpg?v=181"
                    alt="Học viện Toán Thầy Tùng"
                    width={1200}
                    height={675}
                    loading="eager"
                    decoding="async"
                    className="h-[190px] w-full object-cover sm:h-[210px]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                  <div className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-2 rounded-full border border-amber-300/60 bg-slate-950/85 px-3 py-1 text-[11px] font-bold text-amber-200 shadow-md backdrop-blur-md">
                    <span className="h-2 w-2 rounded-full bg-amber-400" />
                    <span>Ấn phẩm Học viện • 100% Miễn phí</span>
                  </div>
                </div>
              </div>

              {/* Tầng dưới: 2 Ô Truy Cập Nhanh có Hình Minh Họa Genshin sắc nét */}
              <div className="grid flex-1 grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => (onGoGame || onGoStudent)()}
                  className="group relative flex min-h-[168px] flex-col justify-between overflow-hidden rounded-2xl border-2 border-[#D3BC8E]/80 bg-[#1B1228] p-4 text-left text-white shadow-lg transition hover:-translate-y-0.5 hover:brightness-110"
                >
                  <img
                    src="/images/home-rpg-arena-3d.jpg?v=181"
                    alt="Đấu trường Đối kháng 3D Teyvat"
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1020]/95 via-[#0B1020]/50 to-[#0B1020]/20" />
                  <span className="relative z-10 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#D3BC8E]/70 bg-[#0E1528]/80 text-lg shadow backdrop-blur-sm">
                    ⚔️
                  </span>
                  <div className="relative z-10 mt-3">
                    <div className="font-display text-xs font-black text-amber-200 drop-shadow sm:text-sm">
                      ⚔️ Đấu trường Đối kháng 3D
                    </div>
                    <div className="mt-0.5 text-[11px] font-bold text-slate-100/95">
                      4 Ải RPG • Săn Kim Cương 💎
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={onGoStudent}
                  className="group relative flex min-h-[168px] flex-col justify-between overflow-hidden rounded-2xl border-2 border-[#D3BC8E]/80 bg-[#0F172A] p-4 text-left text-white shadow-lg transition hover:-translate-y-0.5 hover:brightness-110"
                >
                  <img
                    src="/images/home-theory-lab-3d.jpg?v=181"
                    alt="Chẩn đoán Lý thuyết 3 màu"
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1020]/95 via-[#0B1020]/50 to-[#0B1020]/20" />
                  <span className="relative z-10 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#D3BC8E]/70 bg-[#0E1528]/80 text-lg shadow backdrop-blur-sm">
                    🧠
                  </span>
                  <div className="relative z-10 mt-3">
                    <div className="font-display text-xs font-black text-amber-200 drop-shadow sm:text-sm">
                      🧠 Chẩn đoán Lý thuyết
                    </div>
                    <div className="mt-0.5 text-[11px] font-bold text-slate-100/95">
                      Bản đồ 3 màu • Nhận +20 💎
                    </div>
                  </div>
                </button>
              </div>
            </TealReveal>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* BAND 2: PHÒNG HỌC THỬ KATEX & THẺ LẬT 3D 2 CỘT (.teal-band-glass)    */}
      {/* ===================================================================== */}
      <section
        id="try-it-lab"
        className="teal-band-glass w-full scroll-mt-20 border-y border-teal-500/20 py-10 dark:border-teal-400/20 sm:py-12"
      >
        <TealReveal className="mx-auto max-w-[1280px] space-y-6 px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-teal-700 dark:text-teal-300">
                Phòng Học Thử Tương Tác
              </span>
              <h2 className="font-display mt-1 text-2xl font-extrabold tracking-tight text-foreground dark:text-white sm:text-3xl">
                Thử sức KaTeX &amp; Thẻ Lật Lý Thuyết 3D
              </h2>
            </div>

            {/* Grade Quick Selector */}
            <div className="flex flex-wrap items-center gap-1 rounded-xl border border-teal-500/25 bg-white/80 p-1 backdrop-blur-md dark:border-teal-400/25 dark:bg-slate-900/80">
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
                      'rounded-lg px-3 py-1.5 text-xs transition-all',
                      active
                        ? 'btn-amber-contrast font-extrabold'
                        : 'font-bold text-slate-700 hover:bg-teal-500/10 dark:text-teal-100'
                    )}
                  >
                    {item.gradeLabel}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Trái (7 cols, .teal-glass-card): 3 tab chế độ + câu hỏi KaTeX + 4 đáp án */}
            <div className="teal-glass-card flex flex-col overflow-hidden rounded-2xl lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-teal-500/20 bg-white/40 px-5 py-3.5 dark:border-teal-400/20 dark:bg-slate-900/40 sm:px-6">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                  <span className="text-xs font-extrabold uppercase tracking-wider text-teal-900 dark:text-teal-200">
                    {currentChallenge.gradeLabel} • {currentChallenge.topic}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-1 rounded-xl border border-teal-500/20 bg-white/75 p-1 dark:border-teal-400/20 dark:bg-slate-900/80">
                  {[
                    { id: 'quiz' as const, label: 'Giải nhanh KaTeX' },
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
                            ? 'bg-gradient-to-r from-[#0F766E] to-[#0891B2] font-extrabold text-white shadow-sm'
                            : 'font-bold text-slate-700 hover:bg-teal-500/10 dark:text-slate-200'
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
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-4"
                    >
                      <div className="rounded-xl border border-teal-500/20 bg-white/65 p-4 dark:border-teal-400/20 dark:bg-slate-900/60">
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
                              onClick={(e) => {
                                setPickedOption(opt.key);
                                if (opt.key === currentChallenge.correctKey) {
                                  triggerCartoonBurst(e.currentTarget, 'gold');
                                }
                              }}
                              className={cn(
                                'flex items-center gap-3 rounded-xl border-[1.5px] px-4 py-3 text-left text-sm font-semibold transition-all',
                                showRight
                                  ? 'border-emerald-500 bg-emerald-50 text-emerald-950 shadow-sm dark:border-emerald-400 dark:bg-emerald-950/75 dark:text-emerald-100'
                                  : showWrong
                                    ? 'border-rose-500 bg-rose-50 text-rose-950 shadow-sm dark:border-rose-400 dark:bg-rose-950/75 dark:text-rose-100'
                                    : 'border-teal-500/20 bg-white/75 text-foreground hover:-translate-y-0.5 hover:border-teal-500 dark:border-teal-400/25 dark:bg-slate-800/70 dark:text-white'
                              )}
                            >
                              <span
                                className={cn(
                                  'flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-extrabold',
                                  showRight
                                    ? 'bg-emerald-600 text-white'
                                    : showWrong
                                      ? 'bg-rose-600 text-white'
                                      : 'bg-teal-900/10 text-teal-900 dark:bg-slate-700 dark:text-white'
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
                              ? 'border-emerald-500 bg-emerald-50 text-emerald-950 dark:border-emerald-500 dark:bg-emerald-950/60 dark:text-emerald-100'
                              : 'border-amber-500 bg-amber-50 text-amber-950 dark:border-amber-500 dark:bg-amber-950/60 dark:text-amber-100'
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
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-4 rounded-xl border border-teal-500/20 bg-white/60 p-6 text-center dark:border-teal-400/20 dark:bg-slate-900/60"
                    >
                      <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-teal-700 dark:text-teal-300">
                        <ZoomIn className="h-4 w-4" /> {currentChallenge.infographicTitle}
                      </div>
                      <div className="overflow-x-auto rounded-xl border border-teal-500/20 bg-white px-4 py-6 text-lg font-bold text-foreground dark:border-teal-400/20 dark:bg-slate-900 dark:text-white sm:text-xl">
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
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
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
                          <div className="backface-hidden absolute inset-0 flex flex-col items-center justify-center rounded-xl border border-teal-500/35 bg-[#07151B] p-6 text-center text-white shadow-md">
                            <span className="text-xs font-semibold text-teal-200">Chạm để lật xem đáp án</span>
                            <div className="mt-3 text-lg font-bold">
                              <RichMathText text={currentChallenge.flashcardFront} />
                            </div>
                          </div>
                          <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col items-center justify-center rounded-xl border border-emerald-500 bg-emerald-50 p-6 text-center text-emerald-950 shadow-md dark:border-emerald-500 dark:bg-emerald-950/95 dark:text-emerald-100">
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

            {/* Phải (5 cols, .teal-glass-panel): Thẻ Lật Lý Thuyết 3D độc lập — LUÔN trong DOM */}
            <div className="teal-glass-panel flex flex-col justify-between rounded-2xl p-5 sm:p-6 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-foreground dark:text-teal-100">
                    Thẻ lật Lý thuyết 3D
                  </span>
                  <span className="btn-amber-contrast rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider">
                    Ghi nhớ sâu
                  </span>
                </div>
                <p className="mt-2 text-xs text-slate-600 dark:text-teal-100/80 sm:text-sm">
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
                  <div className="backface-hidden absolute inset-0 flex flex-col items-center justify-center rounded-xl border border-teal-500/40 bg-[#07151B] p-5 text-center text-white shadow-sm">
                    <span className="text-[11px] font-medium text-teal-200">Mặt trước • Chạm để lật</span>
                    <div className="mt-2.5 text-xl font-bold text-white">
                      <MathFormula tex="(A + B)^2 = \; ?" />
                    </div>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs text-amber-300">
                      <RotateCw className="h-3.5 w-3.5" /> Lật xem đáp án
                    </span>
                  </div>
                  <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col items-center justify-center rounded-xl border border-emerald-500 bg-emerald-50 p-5 text-center text-emerald-950 shadow-sm dark:border-emerald-500 dark:bg-emerald-950/95 dark:text-emerald-100">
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

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-teal-500/15 pt-3.5 text-xs text-slate-600 dark:border-teal-400/15 dark:text-teal-100/80">
                <span className="inline-flex items-center gap-1.5 font-bold text-foreground dark:text-white">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" /> 459+ Thẻ lý thuyết
                </span>
                {onGoForum && (
                  <button
                    type="button"
                    onClick={onGoForum}
                    className="font-extrabold text-teal-700 hover:underline dark:text-amber-300"
                  >
                    Hỏi đáp Diễn đàn →
                  </button>
                )}
              </div>
            </div>
          </div>
        </TealReveal>
      </section>

      {/* ===================================================================== */}
      {/* BAND 3: 3 KHÔNG GIAN HỌC TẬP (.teal-band-mist)                        */}
      {/* ===================================================================== */}
      <section
        id="showcase-gallery"
        className="teal-band-mist w-full scroll-mt-20 py-10 sm:py-12"
      >
        <div className="mx-auto max-w-[1280px] space-y-8 px-4 sm:px-6">
          <TealReveal className="mx-auto max-w-2xl text-center">
            <p className="inline-flex items-center gap-1.5 rounded-full border border-teal-500/25 bg-white/80 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-widest text-teal-800 backdrop-blur-md dark:border-teal-400/25 dark:bg-slate-900/80 dark:text-teal-200">
              <Sparkles className="h-3.5 w-3.5" /> 3 Không gian Học tập Trực quan
            </p>
            <h2 className="font-display mt-3 text-2xl font-extrabold tracking-tight text-foreground dark:text-white sm:text-3xl">
              Trực quan hóa mọi kiến thức Toán học.
            </h2>
            <p className="mt-2 text-sm text-slate-700 dark:text-teal-100/80 sm:text-base">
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
                <TealReveal key={card.num} delay={index * 0.05}>
                  <TealGlassCard className="group flex h-full flex-col overflow-hidden p-0">
                    <div className="border-b border-teal-500/15 bg-white/40 p-2.5 dark:border-teal-400/15 dark:bg-slate-900/40">
                      <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-teal-500/20 bg-slate-900 dark:border-teal-400/20">
                        <img
                          src={card.image}
                          alt={card.imageAlt}
                          width={1200}
                          height={675}
                          loading="eager"
                          decoding="async"
                          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        />
                        <span className="font-display absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-full border border-white/25 bg-slate-950/85 px-2.5 py-0.5 text-[11px] font-extrabold text-white">
                          <Icon className="h-3 w-3" /> {card.num}
                        </span>
                      </div>
                      <div className="mt-2 flex items-center justify-between gap-2 px-1 text-[11px] font-bold text-slate-700 dark:text-slate-300">
                        <span className="truncate">{card.caption}</span>
                        <span className="shrink-0 text-[10px] font-semibold text-teal-700 dark:text-amber-300">
                          {card.tag}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-4 pt-3.5">
                      <div className="flex flex-1 flex-col justify-between">
                        <div>
                          <div className="text-xs font-extrabold uppercase tracking-widest text-teal-700 dark:text-teal-300">
                            Mục {card.num}
                          </div>
                          <h3 className="font-display mt-1 text-lg font-extrabold leading-snug text-foreground dark:text-white">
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
                              card.actionKey === 'game' ? 'btn-amber-contrast' : 'btn-teal-primary'
                            )}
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
      {/* BAND 4: LỘ TRÌNH 5 MỐC (LỚP 6–9 & ÔN THI 10) (.teal-band-glass)       */}
      {/* ===================================================================== */}
      <section className="teal-band-glass w-full border-y border-teal-500/20 py-10 dark:border-teal-400/20 sm:py-12">
        <TealReveal className="mx-auto max-w-[1280px] space-y-6 px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-extrabold uppercase tracking-widest text-teal-700 dark:text-teal-300">
                Mục lục Chương trình SGK KNTT
              </p>
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-foreground dark:text-white sm:text-3xl">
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

          {/* Horizontal Milestone Timeline (Desktop) */}
          <div className="relative hidden items-center justify-between px-10 pt-2 pb-1 lg:flex">
            <div
              aria-hidden="true"
              className="absolute left-16 right-16 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-gradient-to-r from-[#991B1B] via-[#D97706] to-[#F59E0B] opacity-75"
            />
            {GRADE_TRACKS.map((track, idx) => {
              const active = activeTrackId === track.id;
              return (
                <button
                  key={`timeline-${track.id}`}
                  type="button"
                  onClick={() => setActiveTrackId(track.id)}
                  className={cn(
                    'relative z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 text-xs font-black transition-all',
                    active
                      ? 'scale-110 border-amber-300 bg-gradient-to-br from-[#991B1B] to-[#D97706] text-white shadow-lg'
                      : 'border-amber-500/40 bg-white text-red-900 hover:border-amber-500 dark:bg-slate-900 dark:text-amber-200'
                  )}
                  title={track.title}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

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
                      ? 'btn-amber-contrast border-transparent font-extrabold'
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

          <div className="teal-glass-card overflow-hidden rounded-2xl">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-teal-500/15 bg-white/40 px-5 py-3.5 dark:border-teal-400/15 dark:bg-slate-900/40 sm:px-7">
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
                  <h3 className="font-display text-xl font-extrabold text-foreground dark:text-white">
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
                <div className="overflow-hidden rounded-xl border border-teal-500/20 bg-white/60 p-2.5 dark:border-teal-400/20 dark:bg-slate-900/60">
                  <img
                    src={`/images/grade-${currentTrack.id}-editorial.jpg?v=181`}
                    alt={`Minh họa trọng tâm ${currentTrack.label} KNTT`}
                    width={1200}
                    height={675}
                    loading="eager"
                    decoding="async"
                    className="aspect-video w-full rounded-lg object-cover"
                  />
                  <div className="flex items-center justify-between px-1 pt-2 text-[11px] font-bold text-slate-600 dark:text-slate-300">
                    <span>Minh họa trọng tâm {currentTrack.label} • KNTT</span>
                    <span className="text-teal-700 dark:text-amber-300">{currentTrack.gradeNum}</span>
                  </div>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {currentTrack.chapters.map((ch, idx) => (
                    <div
                      key={ch}
                      className="flex items-start gap-2.5 rounded-xl border border-teal-500/20 bg-white/75 p-3.5 text-xs font-medium text-foreground dark:border-teal-400/20 dark:bg-slate-900/60 dark:text-slate-100"
                    >
                      <span className="font-display flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-teal-700 text-xs font-extrabold text-white">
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
      {/* BAND 5: CTA CUỐI TRANG (.teal-band-deep)                              */}
      {/* ===================================================================== */}
      <section className="teal-band-deep w-full py-10 text-white sm:py-12">
        <TealReveal className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <div className="flex items-center gap-3.5">
                {!logoBroken ? (
                  <img
                    src={brandLogoUrl}
                    alt="Huy hiệu Toán Thầy Tùng"
                    loading="eager"
                    onError={() => setLogoBroken(true)}
                    className="h-12 w-12 rounded-full object-cover ring-2 ring-amber-400/70"
                  />
                ) : (
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-teal-600 text-sm font-bold text-white">
                    TT
                  </span>
                )}
                <div>
                  <div className="font-display text-base font-extrabold text-white">TOÁN THẦY TÙNG</div>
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
                  className="btn-amber-contrast inline-flex h-11 items-center gap-2 rounded-xl px-6 text-xs font-extrabold shadow-lg"
                >
                  Bắt đầu học miễn phí ngay <ArrowRight className="h-4 w-4" />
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
                  className="rounded-xl border border-white/20 bg-white/10 p-5 backdrop-blur-md transition-colors hover:border-amber-300/70 hover:bg-white/15"
                >
                  <span className="font-display inline-flex h-7 w-7 items-center justify-center rounded-md bg-amber-500 text-xs font-extrabold text-slate-950">
                    {step.num}
                  </span>
                  <h3 className="font-display mt-3 text-sm font-bold text-white">{step.title}</h3>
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
