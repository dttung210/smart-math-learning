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
  ExternalLink,
  Gamepad2,
  Gem,
  GraduationCap,
  Layers,
  Lock,
  MessageSquareHeart,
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
import mathverseParkUrl from '@/assets/mathverse-park.jpg';
import mathverseGalleryUrl from '@/assets/mathverse-gallery.jpg';
import visualClassroomUrl from '@/assets/visual-classroom-3d.jpg';
import visualGameArenaUrl from '@/assets/visual-game-arena-3d.jpg';
import { Button } from '@/components/ui/button';
import { GlowPillButton, MagicGlassCard, MorphReveal } from '@/components/ui/nexus-primitives';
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
    formulaBadge: 'TUYỂN SINH LỚP 10',
    formula: 'a + b \\ge 2\\sqrt{ab} \\quad (a, b \\ge 0)',
    recallNote: 'Bất đẳng thức AM–GM (Cô-si) là chìa khóa cho câu điểm $9$–$10$ đề tuyển sinh vào $10$.',
    chapters: [
      'Nhóm 1 — Kiến thức vào 10 cơ bản: Rút gọn, Hàm số, Giải bài toán lập PT',
      'Nhóm 2 — Các chủ đề Ôn thi vào 10: Viète chứa tham số & Hình học tổng hợp',
      'Phòng Lý Thuyết chẩn đoán 20–30 câu & đề xuất Video học lại tức thì',
      'Chủ đề luyện đề cập nhật liên tục sát cấu trúc Sở GD&ĐT',
    ],
    icon: Target,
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
  const [mvSlide, setMvSlide] = useState(0);
  const [announcements, setAnnouncements] = useState<Array<{ id: string; content: string; tone: string }>>([]);
  const [homeSummary, setHomeSummary] = useState<HomeSummary | null>(null);

  const HOME_MV_SLIDES = [
    { src: mathverseHeroUrl, alt: 'Bảo tàng Toán học 3D Tùng MathVerse', tag: 'Bảo Tàng Ngôi Sao 3D' },
    { src: mathverseParkUrl, alt: 'Công viên 3D Vòng Đu Quay & Kéo Co Tri Thức', tag: 'Công Viên & Kéo Co Tri Thức' },
    { src: mathverseGalleryUrl, alt: 'Phòng Trưng Bày 3D GPS Giao 3 Mặt Cầu & Bayes', tag: 'Phòng Trưng Bày 63 Bài 3D' },
  ];

  useEffect(() => {
    const t = window.setInterval(() => {
      setMvSlide((prev) => (prev + 1) % 3);
    }, 3800);
    return () => window.clearInterval(t);
  }, []);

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
  const currentTrack = CURRICULUM_TRACKS.find((t) => t.id === activeTrackId) || CURRICULUM_TRACKS[3];
  const isCorrect = pickedOption === currentChallenge.correctKey;
  const studentLevel =
    homeSummary?.authenticated && homeSummary.student
      ? getGameLevelInfo(homeSummary.wallet?.totalXp || 0)
      : null;

  return (
    <div className="mx-auto max-w-[1180px] space-y-20 overflow-x-clip pb-12 sm:space-y-28">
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
      {/* MÀN HÌNH 1: GAMING ARENA NEON HERO & CYBER HUD BAR                    */}
      {/* ===================================================================== */}
      <section className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] border-2 border-cyan-500/40 bg-white/85 px-4 py-8 text-center shadow-[0_20px_50px_-24px_rgba(6,182,212,0.28)] backdrop-blur-xl dark:border-cyan-400/50 dark:bg-[#070b14]/90 dark:shadow-[0_0_40px_rgba(34,211,238,0.16)] sm:px-8 sm:py-12">
        {/* Cyber-Grid Background Layer */}
        <div
          aria-hidden="true"
          className="studio-grid-light pointer-events-none absolute inset-0 opacity-75 dark:opacity-100"
        />
        {/* Top Luminous Neon Beam */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-500 to-transparent dark:via-cyan-400"
        />
        <CyberCorners color="cyan" />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 mx-auto max-w-4xl space-y-6"
        >
          {/* Neon Cyber Hero Badge */}
          <div className="mx-auto inline-flex max-w-full items-center gap-2.5 rounded-full border-2 border-cyan-500/45 bg-white/95 py-1.5 pl-2 pr-4 text-xs font-extrabold tracking-wide text-slate-900 shadow-[0_6px_20px_-8px_rgba(6,182,212,0.4)] dark:border-cyan-400/60 dark:bg-[#0b1324]/95 dark:text-cyan-100 dark:shadow-[0_0_20px_rgba(34,211,238,0.28)]">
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
            <span className="truncate">Học viện Toán Thầy Tùng • Gaming Arena Neon 3D</span>
          </div>

          <h1 className="font-display text-4xl font-extrabold leading-[1.06] text-foreground sm:text-6xl lg:text-[4.15rem]">
            Hiểu bản chất Toán học.
            <br />
            <span className="text-cyan-700 dark:text-cyan-300 dark:drop-shadow-[0_0_18px_rgba(34,211,238,0.45)]">
              Chinh phục mọi kỳ thi.
            </span>
          </h1>

          <p className="mx-auto max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
            Đấu trường học Toán THCS &amp; Ôn thi vào 10 chuẩn SGK KNTT: hội tụ{' '}
            <strong className="font-bold text-foreground">4.134+ câu hỏi chuẩn SGK</strong>,{' '}
            <strong className="font-bold text-foreground">350+ hình vẽ SVG sắc nét</strong>,{' '}
            <strong className="font-bold text-foreground">4 Game 3D RPG 60fps</strong> cùng hệ thống{' '}
            <strong className="font-bold text-foreground">Xếp hạng 3 Cấp độ</strong> và Vũ trụ MathVerse 3D.
          </p>

          {/* 3D Neon Tactile CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
            <button
              type="button"
              onClick={onGoStudent}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl border border-cyan-400/50 bg-gradient-to-r from-cyan-600 via-teal-600 to-emerald-600 px-8 text-sm font-extrabold text-white shadow-[0_4px_0_#0f766e,0_10px_24px_-4px_rgba(8,145,178,0.45)] transition-all hover:-translate-y-0.5 hover:brightness-110 active:translate-y-[2px] active:shadow-[0_2px_0_#0f766e] dark:border-cyan-300/70 dark:from-cyan-400 dark:via-teal-400 dark:to-emerald-400 dark:text-slate-950 dark:shadow-[0_4px_0_#0e7490,0_0_24px_rgba(34,211,238,0.5)] dark:active:shadow-[0_2px_0_#0e7490]"
            >
              {isAuthenticated ? 'Tiếp tục học ngay' : 'Đăng nhập Học sinh'}
              <ArrowRight className="h-4 w-4" />
            </button>

            {isAuthenticated ? (
              <button
                type="button"
                onClick={onGoGame || onGoStudent}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl border-2 border-amber-500/70 bg-amber-50/90 px-6 text-sm font-extrabold text-amber-950 shadow-[0_4px_0_rgba(217,119,6,0.45),0_8px_20px_-6px_rgba(245,158,11,0.3)] transition-all hover:-translate-y-0.5 hover:bg-amber-100/90 active:translate-y-[2px] active:shadow-[0_2px_0_rgba(217,119,6,0.45)] dark:border-amber-400/80 dark:bg-[#1a1308]/90 dark:text-amber-200 dark:shadow-[0_4px_0_rgba(245,158,11,0.55),0_0_20px_rgba(251,191,36,0.28)] dark:hover:bg-[#241a0a]"
              >
                <Gamepad2 className="h-4 w-4 text-amber-600 dark:text-amber-400" /> Đấu trường Game 3D
              </button>
            ) : (
              <button
                type="button"
                onClick={onGoAdmin}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl border-2 border-violet-500/65 bg-white/95 px-6 text-sm font-extrabold text-violet-900 shadow-[0_4px_0_rgba(124,58,237,0.38),0_8px_20px_-6px_rgba(139,92,246,0.25)] transition-all hover:-translate-y-0.5 hover:bg-violet-50/90 active:translate-y-[2px] active:shadow-[0_2px_0_rgba(124,58,237,0.38)] dark:border-violet-400/75 dark:bg-[#0d1024]/90 dark:text-violet-200 dark:shadow-[0_4px_0_rgba(139,92,246,0.55),0_0_20px_rgba(139,92,246,0.28)] dark:hover:bg-[#151836]"
              >
                <GraduationCap className="h-4 w-4 text-violet-600 dark:text-violet-400" /> Khu vực Giáo viên
              </button>
            )}
          </div>

          {/* 4-Metric Cyber HUD Bar */}
          <div className="mx-auto grid max-w-4xl grid-cols-2 gap-3 pt-5 sm:grid-cols-4 sm:gap-4">
            <div className="group relative overflow-hidden rounded-2xl border-2 border-cyan-500/45 bg-white/95 px-3.5 py-4 text-left shadow-[0_8px_22px_-12px_rgba(6,182,212,0.35)] transition-all hover:-translate-y-0.5 hover:border-cyan-500 dark:border-cyan-400/55 dark:bg-[#070b14]/90 dark:shadow-[0_0_20px_rgba(34,211,238,0.16)] dark:hover:border-cyan-300">
              <div className="mb-1.5 inline-flex items-center gap-1.5 rounded-md border border-cyan-300/80 bg-cyan-50 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-cyan-900 dark:border-cyan-400/50 dark:bg-cyan-950/75 dark:text-cyan-300">
                <BookOpen className="h-3 w-3" /> HUD 01
              </div>
              <div className="font-display text-xl font-extrabold text-cyan-700 dark:text-cyan-300 sm:text-2xl">
                4.134+
              </div>
              <div className="mt-0.5 text-[11px] font-bold leading-snug text-slate-700 dark:text-slate-200">
                Câu hỏi SGK
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl border-2 border-violet-500/45 bg-white/95 px-3.5 py-4 text-left shadow-[0_8px_22px_-12px_rgba(139,92,246,0.35)] transition-all hover:-translate-y-0.5 hover:border-violet-500 dark:border-violet-500/60 dark:bg-[#070b14]/90 dark:shadow-[0_0_20px_rgba(139,92,246,0.18)] dark:hover:border-violet-400">
              <div className="mb-1.5 inline-flex items-center gap-1.5 rounded-md border border-violet-300/80 bg-violet-50 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-violet-900 dark:border-violet-400/50 dark:bg-violet-950/75 dark:text-violet-300">
                <Sparkles className="h-3 w-3" /> HUD 02
              </div>
              <div className="font-display text-xl font-extrabold text-violet-700 dark:text-violet-300 sm:text-2xl">
                350+
              </div>
              <div className="mt-0.5 text-[11px] font-bold leading-snug text-slate-700 dark:text-slate-200">
                Hình SVG
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl border-2 border-amber-500/45 bg-white/95 px-3.5 py-4 text-left shadow-[0_8px_22px_-12px_rgba(245,158,11,0.35)] transition-all hover:-translate-y-0.5 hover:border-amber-500 dark:border-amber-400/55 dark:bg-[#070b14]/90 dark:shadow-[0_0_20px_rgba(251,191,36,0.16)] dark:hover:border-amber-300">
              <div className="mb-1.5 inline-flex items-center gap-1.5 rounded-md border border-amber-300/80 bg-amber-50 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-amber-950 dark:border-amber-400/50 dark:bg-amber-950/75 dark:text-amber-300">
                <Gamepad2 className="h-3 w-3" /> HUD 03
              </div>
              <div className="font-display text-xl font-extrabold text-amber-700 dark:text-amber-300 sm:text-2xl">
                4 Game 3D
              </div>
              <div className="mt-0.5 text-[11px] font-bold leading-snug text-slate-700 dark:text-slate-200">
                4 Game 3D RPG
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl border-2 border-emerald-500/45 bg-white/95 px-3.5 py-4 text-left shadow-[0_8px_22px_-12px_rgba(16,185,129,0.35)] transition-all hover:-translate-y-0.5 hover:border-emerald-500 dark:border-emerald-400/55 dark:bg-[#070b14]/90 dark:shadow-[0_0_20px_rgba(52,211,153,0.16)] dark:hover:border-emerald-300">
              <div className="mb-1.5 inline-flex items-center gap-1.5 rounded-md border border-emerald-300/80 bg-emerald-50 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-emerald-950 dark:border-emerald-400/50 dark:bg-emerald-950/75 dark:text-emerald-300">
                <Trophy className="h-3 w-3" /> HUD 04
              </div>
              <div className="font-display text-xl font-extrabold text-emerald-700 dark:text-emerald-300 sm:text-2xl">
                3 Cấp độ
              </div>
              <div className="mt-0.5 text-[11px] font-bold leading-snug text-slate-700 dark:text-slate-200">
                Xếp hạng 3 Cấp độ
              </div>
            </div>
          </div>

          {/* Personalized Student Bar when logged in */}
          {homeSummary?.authenticated && homeSummary.student && studentLevel && (
            <div className="mx-auto flex max-w-lg flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-cyan-500/40 bg-white/95 px-5 py-3 text-left shadow-md dark:border-cyan-400/50 dark:bg-[#070b14]/90 dark:shadow-[0_0_20px_rgba(34,211,238,0.18)]">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-700 dark:text-cyan-300">
                  <Crown className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <div className="truncate text-xs font-bold text-foreground">
                    Chào mừng trở lại, {homeSummary.student.fullName}
                  </div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-300">
                    Cấp {studentLevel.level} • {studentLevel.title}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs font-bold">
                <span className="inline-flex items-center gap-1 rounded-full border border-amber-300/80 bg-amber-50 px-2.5 py-1 text-amber-950 dark:border-amber-500/60 dark:bg-amber-950/70 dark:text-amber-200">
                  <Zap className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" /> {homeSummary.wallet?.totalXp || 0} XP
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-300/80 bg-emerald-50 px-2.5 py-1 text-emerald-950 dark:border-emerald-500/60 dark:bg-emerald-950/70 dark:text-emerald-200">
                  <Gem className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" /> {homeSummary.wallet?.diamonds || 0}
                </span>
              </div>
            </div>
          )}
        </motion.div>
      </section>

      {/* ===================================================================== */}
      {/* MÀN HÌNH 2: SÂN KHẤU HỌC THỬ TƯƠNG TÁC (SPRING LAYOUTID MORPH)        */}
      {/* ===================================================================== */}
      <MorphReveal>
        <section className="mx-auto max-w-4xl">
          <MagicGlassCard tone="cyan" featured className="border border-slate-200/90 p-5 dark:border-slate-700/80 sm:p-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200/90 pb-4 dark:border-slate-700/80">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-100/90 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-sky-900 dark:border-sky-700/70 dark:bg-sky-950/70 dark:text-sky-200">
                  Trải nghiệm tương tác
                </span>
                <h2 className="font-display mt-1.5 text-xl font-extrabold text-foreground sm:text-2xl">
                  Học thử 1 chạm theo đúng khối lớp
                </h2>
              </div>

              {/* Morphing Grade Selector */}
              <div className="flex flex-wrap items-center gap-1 rounded-full border border-slate-200/90 bg-background/75 p-1 dark:border-slate-700/80">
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

            {/* Morphing Mode Tabs */}
            <div className="mb-6 grid grid-cols-3 gap-1.5 rounded-2xl border border-slate-200/90 bg-background/70 p-1.5 dark:border-slate-700/80">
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
                  <div className="rounded-2xl border border-slate-200/90 bg-card/95 p-5 dark:border-slate-700/80">
                    <div className="mb-1.5 text-xs font-bold text-sky-700 dark:text-sky-300">{currentChallenge.topic}</div>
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
                                : 'border-slate-200/90 bg-card/95 text-foreground hover:-translate-y-0.5 hover:border-sky-500/70 hover:shadow-lg dark:border-slate-700/80 dark:hover:border-sky-400/70'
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
        </section>
      </MorphReveal>

      {/* ===================================================================== */}
      {/* MÀN HÌNH 3: 4 KHU VỰC ĐẤU TRƯỜNG NEON ARENA (CYBER-COLORED ZONES)     */}
      {/* ===================================================================== */}
      <section className="space-y-8">
        <MorphReveal className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/35 bg-cyan-50/90 px-3 py-1 text-[11px] font-extrabold uppercase tracking-widest text-cyan-900 dark:border-cyan-400/50 dark:bg-cyan-950/60 dark:text-cyan-300">
            <Sparkles className="h-3.5 w-3.5" /> Hệ sinh thái 4 Khu vực Gaming Arena Neon
          </p>
          <h2 className="font-display mt-3 text-3xl font-extrabold text-foreground sm:text-4xl">
            Học sâu từ lý thuyết đến thực chiến 3D.
          </h2>
        </MorphReveal>

        {/* Zone 01: Lớp học Cyber — Neon Cyan-400 */}
        <MorphReveal>
          <div className="relative overflow-hidden rounded-3xl border-2 border-cyan-500/55 bg-gradient-to-br from-white/95 via-cyan-50/40 to-white/95 p-5 shadow-[0_14px_38px_-14px_rgba(6,182,212,0.28)] backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:border-cyan-500 dark:border-cyan-400/80 dark:from-[#070b14]/95 dark:via-[#081d2b]/92 dark:to-[#070b14]/95 dark:shadow-[0_0_28px_rgba(34,211,238,0.22)] sm:p-8 lg:p-10">
            <CyberCorners color="cyan" />
            <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
              <div className="group relative overflow-hidden rounded-2xl border-2 border-cyan-500/40 bg-white/95 p-1.5 shadow-lg dark:border-cyan-400/50 dark:bg-[#070b14]/90 dark:shadow-[0_0_24px_rgba(34,211,238,0.2)] lg:col-span-6">
                <div className="relative overflow-hidden rounded-xl">
                  <img
                    src={visualClassroomUrl}
                    alt="Phòng học Video 16:9 và Infographic Toán học 3D Studio"
                    className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-cyan-400/70 bg-white/95 px-3 py-1 text-[11px] font-extrabold text-cyan-950 shadow-md dark:border-cyan-400/80 dark:bg-[#070b14]/90 dark:text-cyan-200">
                    <span className="h-2 w-2 rounded-full bg-cyan-500 dark:bg-cyan-400" />
                    Video 16:9 • Infographic 200%
                  </div>
                </div>
              </div>
              <div className="space-y-4 lg:col-span-6 lg:pl-4">
                <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-cyan-400/70 bg-cyan-100/90 px-3 py-1 text-xs font-extrabold text-cyan-950 dark:border-cyan-400/70 dark:bg-cyan-950/80 dark:text-cyan-200 dark:shadow-[0_0_16px_rgba(34,211,238,0.25)]">
                  <BookOpen className="h-3.5 w-3.5" /> 01 Lớp học Cyber
                </span>
                <h3 className="font-display text-2xl font-extrabold text-foreground sm:text-3xl">
                  Video bài giảng 16:9 song song Infographic công thức
                </h3>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                  Học sinh không cần chuyển qua lại nhiều tab: vừa nghe thầy giảng trực quan cho 6 khối lớp THCS &amp; Ôn thi vào 10, vừa phóng to sơ đồ tóm tắt ngay bên cạnh, hệ thống tự động lưu tiến độ và cộng điểm thưởng XP.
                </p>
                <ul className="space-y-2 rounded-2xl border border-cyan-500/25 bg-white/85 p-4 text-sm font-medium text-foreground dark:border-cyan-400/30 dark:bg-[#070b14]/90 dark:shadow-[0_0_24px_rgba(34,211,238,0.1)]">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-cyan-600 dark:text-cyan-400" /> Đồng bộ tiến độ mượt mà giữa máy tính &amp; điện thoại PWA
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-cyan-600 dark:text-cyan-400" /> Phóng to Infographic 200% xem rõ từng ký hiệu hình học
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-cyan-600 dark:text-cyan-400" /> Tự động cộng +10 XP &amp; +5 💎 khi hoàn thành mỗi video
                  </li>
                </ul>
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={onGoStudent}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-600 to-teal-600 px-6 text-xs font-extrabold text-white shadow-[0_4px_0_#0e7490,0_8px_20px_-6px_rgba(6,182,212,0.45)] transition-all hover:-translate-y-0.5 hover:brightness-110 active:translate-y-[2px] active:shadow-[0_2px_0_#0e7490] dark:from-cyan-400 dark:to-teal-400 dark:text-slate-950 dark:shadow-[0_4px_0_#0e7490,0_0_20px_rgba(34,211,238,0.45)]"
                  >
                    Vào lớp học ngay <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </MorphReveal>

        {/* Zone 02: Phòng Lý thuyết Chẩn đoán — Neon Violet-500 */}
        <MorphReveal>
          <div className="relative overflow-hidden rounded-3xl border-2 border-violet-500/55 bg-gradient-to-br from-white/95 via-violet-50/40 to-white/95 p-5 shadow-[0_14px_38px_-14px_rgba(139,92,246,0.28)] backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:border-violet-500 dark:border-violet-500/85 dark:from-[#070b14]/95 dark:via-[#150d2b]/92 dark:to-[#070b14]/95 dark:shadow-[0_0_28px_rgba(139,92,246,0.24)] sm:p-8 lg:p-10">
            <CyberCorners color="violet" />
            <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
              <div className="order-2 space-y-4 lg:order-1 lg:col-span-6 lg:pr-4">
                <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-violet-400/70 bg-violet-100/90 px-3 py-1 text-xs font-extrabold text-violet-950 dark:border-violet-400/70 dark:bg-violet-950/80 dark:text-violet-200 dark:shadow-[0_0_16px_rgba(139,92,246,0.28)]">
                  <Brain className="h-3.5 w-3.5" /> 02 Phòng Lý thuyết Chẩn đoán
                </span>
                <h3 className="font-display text-2xl font-extrabold text-foreground sm:text-3xl">
                  Chẩn đoán 20–30 câu &amp; 350+ Hình vẽ SVG sắc nét
                </h3>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                  Kho <strong className="text-foreground">4.134+ câu hỏi chuẩn SGK KNTT</strong> kèm{' '}
                  <strong className="text-foreground">350+ hình vẽ SVG vector sắc nét</strong> giúp kiểm tra lý thuyết tổng hợp từng chương — tự động phát hiện lỗ hổng và đề xuất ngay Video học lại chỉ với 1 chạm.
                </p>
                <ul className="space-y-2 text-sm font-medium text-foreground">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-violet-600 dark:text-violet-400" /> Focus Quiz 20 / 25 / 30 câu + Thẻ lật 3D câu làm sai
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-violet-600 dark:text-violet-400" /> 350+ hình vẽ hình học, đồ thị &amp; bảng biến thiên SVG siêu nét
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-violet-600 dark:text-violet-400" /> Đề xuất đúng Video bài giảng cần xem lại chỉ với 1 chạm
                  </li>
                </ul>
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={onGoStudent}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 px-6 text-xs font-extrabold text-white shadow-[0_4px_0_#5b21b6,0_8px_20px_-6px_rgba(139,92,246,0.45)] transition-all hover:-translate-y-0.5 hover:brightness-110 active:translate-y-[2px] active:shadow-[0_2px_0_#5b21b6] dark:from-violet-400 dark:to-indigo-400 dark:text-slate-950 dark:shadow-[0_4px_0_#5b21b6,0_0_20px_rgba(139,92,246,0.48)]"
                  >
                    Kiểm tra Lý thuyết ngay <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="order-1 lg:order-2 lg:col-span-6">
                <div className="rounded-2xl border-2 border-violet-400/50 bg-white/95 p-5 shadow-lg dark:border-violet-500/60 dark:bg-[#070b14]/90 dark:shadow-[0_0_24px_rgba(139,92,246,0.24)] sm:p-6">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-300 bg-violet-50 px-3 py-1 text-[11px] font-extrabold text-violet-900 dark:border-violet-500/60 dark:bg-violet-950/80 dark:text-violet-200">
                      <span className="h-2 w-2 rounded-full bg-violet-500 dark:bg-violet-400" /> Chẩn đoán thông minh KNTT
                    </span>
                    <span className="text-[11px] font-bold text-indigo-700 dark:text-indigo-300">
                      Toán 6–9 &amp; Vào 10
                    </span>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-violet-200/90 bg-violet-50/50 p-4 transition-all hover:-translate-y-0.5 hover:border-violet-400 dark:border-violet-500/35 dark:bg-[#0d1324]/95">
                      <div className="font-display text-2xl font-extrabold text-violet-700 dark:text-violet-300">4.134+</div>
                      <div className="mt-0.5 text-xs font-bold text-foreground">Câu hỏi chuẩn SGK KNTT</div>
                      <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-300">Phân loại theo từng chương, bài và mức độ tư duy.</p>
                    </div>
                    <div className="rounded-xl border border-indigo-200/90 bg-indigo-50/50 p-4 transition-all hover:-translate-y-0.5 hover:border-indigo-400 dark:border-indigo-500/35 dark:bg-[#0d1324]/95">
                      <div className="font-display text-2xl font-extrabold text-indigo-700 dark:text-indigo-300">350+</div>
                      <div className="mt-0.5 text-xs font-bold text-foreground">Hình vẽ SVG sắc nét</div>
                      <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-300">Hiển thị chuẩn xác trên mọi màn hình Light &amp; Dark.</p>
                    </div>
                    <div className="rounded-xl border border-violet-200/90 bg-white/95 p-4 transition-all hover:-translate-y-0.5 hover:border-violet-400 dark:border-violet-500/35 dark:bg-[#0d1324]/95 sm:col-span-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <div className="text-xs font-extrabold text-foreground">Đề xuất Video học lại tự động</div>
                          <p className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-300">
                            Phát hiện ngay phần lý thuyết hổng sau bài kiểm tra 20–30 câu &amp; mở Video ôn lại tức thì.
                          </p>
                        </div>
                        <span className="rounded-full border border-violet-300 bg-violet-100/90 px-2.5 py-1 text-[11px] font-extrabold text-violet-900 dark:border-violet-500/60 dark:bg-violet-950/80 dark:text-violet-200">
                          459+ Thẻ 3D
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </MorphReveal>

        {/* Zone 03: Đấu trường 4 Game 3D RPG — Neon Amber-400 */}
        <MorphReveal>
          <div className="relative overflow-hidden rounded-3xl border-2 border-amber-500/60 bg-gradient-to-br from-white/95 via-amber-50/45 to-white/95 p-5 shadow-[0_14px_38px_-14px_rgba(245,158,11,0.28)] backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:border-amber-500 dark:border-amber-400/80 dark:from-[#070b14]/95 dark:via-[#211607]/92 dark:to-[#070b14]/95 dark:shadow-[0_0_28px_rgba(251,191,36,0.22)] sm:p-8 lg:p-10">
            <CyberCorners color="amber" />
            <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
              <div className="group relative overflow-hidden rounded-2xl border-2 border-amber-500/45 bg-white/95 p-1.5 shadow-lg dark:border-amber-400/55 dark:bg-[#070b14]/90 dark:shadow-[0_0_24px_rgba(251,191,36,0.22)] lg:col-span-6">
                <div className="relative overflow-hidden rounded-xl">
                  <img
                    src={visualGameArenaUrl}
                    alt="Đấu Trường 4 Game 3D 60fps liên hoàn với Bản đồ 3D và 3 Kỹ năng Combo"
                    className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-amber-400/80 bg-white/95 px-3 py-1 text-[11px] font-extrabold text-amber-950 shadow-md dark:border-amber-400/80 dark:bg-[#070b14]/90 dark:text-amber-200">
                    <span className="h-2 w-2 rounded-full bg-amber-500 dark:bg-amber-400" />
                    4 Game 3D RPG • 3 Kỹ năng Combo
                  </div>
                </div>
              </div>
              <div className="space-y-4 lg:col-span-6 lg:pl-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-amber-400/80 bg-amber-100/90 px-3 py-1 text-xs font-extrabold text-amber-950 dark:border-amber-400/75 dark:bg-amber-950/80 dark:text-amber-200 dark:shadow-[0_0_16px_rgba(251,191,36,0.28)]">
                    <Gamepad2 className="h-3.5 w-3.5" /> 03 Đấu trường 4 Game 3D RPG
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-300 bg-emerald-100/90 px-2.5 py-1 text-[11px] font-extrabold text-emerald-950 dark:border-emerald-400/60 dark:bg-emerald-950/80 dark:text-emerald-200">
                    60fps mượt mà
                  </span>
                </div>
                <h3 className="font-display text-2xl font-extrabold text-foreground sm:text-3xl">
                  4 Game 3D 60fps liên hoàn cùng Bản đồ 3D &amp; 3 Kỹ năng Combo
                </h3>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                  Biến giờ ôn Toán thành hành trình chinh phục đầy kịch tính trên <strong className="text-foreground">Bản đồ 3D</strong>: vượt qua 4 chặng Game 3D liên hoàn (Cầu Tri Thức, Đua Xe Tốc Độ, Tháp Năng Lượng, Đấu Boss) và kích hoạt <strong className="text-foreground">3 Kỹ năng Combo</strong> bùng nổ điểm XP!
                </p>
                <ul className="space-y-2 rounded-2xl border border-amber-500/25 bg-white/85 p-4 text-sm font-medium text-foreground dark:border-amber-400/30 dark:bg-[#070b14]/90 dark:shadow-[0_0_24px_rgba(251,191,36,0.1)]">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" /> 4 Game 3D 60fps liên hoàn trực tiếp trên trình duyệt, không cần cài đặt
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" /> Bản đồ 3D trực quan &amp; 3 Kỹ năng Combo tạo chuỗi điểm liên tiếp
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" /> Leo hạng Tân Binh → Cao Thủ → Huyền Thoại, đổi khung Avatar &amp; Linh vật
                  </li>
                </ul>
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={onGoGame || onGoStudent}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-600 px-6 text-xs font-extrabold text-white shadow-[0_4px_0_#b45309,0_8px_20px_-6px_rgba(245,158,11,0.48)] transition-all hover:-translate-y-0.5 hover:brightness-110 active:translate-y-[2px] active:shadow-[0_2px_0_#b45309] dark:from-amber-400 dark:to-orange-400 dark:text-slate-950 dark:shadow-[0_4px_0_#b45309,0_0_20px_rgba(251,191,36,0.48)]"
                  >
                    Vào Đấu trường Game 3D <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </MorphReveal>

        {/* Zone 04: Vũ trụ MathVerse 3D — Neon Emerald-400 (giữ nguyên 3 ảnh thật!) */}
        <MorphReveal>
          <div className="relative overflow-hidden rounded-3xl border-2 border-emerald-500/60 bg-gradient-to-br from-white/95 via-emerald-50/45 to-white/95 p-5 shadow-[0_14px_38px_-14px_rgba(16,185,129,0.28)] backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:border-emerald-500 dark:border-emerald-400/80 dark:from-[#070b14]/95 dark:via-[#061f18]/92 dark:to-[#070b14]/95 dark:shadow-[0_0_28px_rgba(52,211,153,0.22)] sm:p-8 lg:p-10">
            <CyberCorners color="emerald" />
            <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
              <div className="order-2 space-y-4 lg:order-1 lg:col-span-6 lg:pr-4">
                <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-emerald-400/75 bg-emerald-100/90 px-3 py-1 text-xs font-extrabold text-emerald-950 dark:border-emerald-400/75 dark:bg-emerald-950/80 dark:text-emerald-200 dark:shadow-[0_0_16px_rgba(52,211,153,0.25)]">
                  <Box className="h-3.5 w-3.5" /> 04 Vũ trụ MathVerse 3D
                </span>
                <h3 className="font-display text-2xl font-extrabold text-foreground sm:text-3xl">
                  Tham quan Vũ Trụ Toán Học 3D — Tùng MathVerse
                </h3>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                  Bước thẳng vào Bảo tàng Ngôi Sao 3D sống động, điều khiển nhân vật đi dạo tự do qua <strong className="text-foreground">35 Kỳ Quan 3D</strong>, <strong className="text-foreground">5 Sa Bàn Tương Tác</strong>, <strong className="text-foreground">63 Bài học trực quan</strong> và Công viên Kéo Co Tri Thức!
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  {isAuthenticated ? (
                    <>
                      <a
                        href="https://dttung210.github.io/tungmathverse/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-11 items-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 px-6 text-xs font-extrabold text-white shadow-[0_4px_0_#047857,0_8px_20px_-6px_rgba(16,185,129,0.45)] transition-all hover:-translate-y-0.5 hover:brightness-110 active:translate-y-[2px] active:shadow-[0_2px_0_#047857] dark:from-emerald-400 dark:to-teal-400 dark:text-slate-950 dark:shadow-[0_4px_0_#047857,0_0_20px_rgba(52,211,153,0.45)]"
                      >
                        Mở Vũ Trụ 3D ngay <ExternalLink className="h-4 w-4" />
                      </a>
                      {onGoMathVerse && (
                        <GlowPillButton variant="glass" onClick={onGoMathVerse} className="h-11 border border-emerald-400/50 px-5 text-xs dark:border-emerald-400/50">
                          Xem bài Review 3D
                        </GlowPillButton>
                      )}
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={onGoStudent}
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 px-6 text-xs font-extrabold text-white shadow-[0_4px_0_#047857,0_8px_20px_-6px_rgba(16,185,129,0.45)] transition-all hover:-translate-y-0.5 hover:brightness-110 active:translate-y-[2px] active:shadow-[0_2px_0_#047857] dark:from-emerald-400 dark:to-teal-400 dark:text-slate-950 dark:shadow-[0_4px_0_#047857,0_0_20px_rgba(52,211,153,0.45)]"
                    >
                      <Lock className="h-3.5 w-3.5" /> Đăng nhập Học sinh để mở 3D
                    </button>
                  )}
                </div>
              </div>

              <div className="relative order-1 overflow-hidden rounded-2xl border-2 border-emerald-500/45 bg-slate-950 p-1.5 shadow-xl dark:border-emerald-400/60 dark:bg-[#070b14]/90 dark:shadow-[0_0_24px_rgba(52,211,153,0.22)] lg:order-2 lg:col-span-6">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={HOME_MV_SLIDES[mvSlide].src}
                      src={HOME_MV_SLIDES[mvSlide].src}
                      alt={HOME_MV_SLIDES[mvSlide].alt}
                      initial={{ opacity: 0, scale: 1.03 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.45 }}
                      className="h-full w-full object-cover"
                    />
                  </AnimatePresence>
                  <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-slate-950/90 to-transparent px-4 py-3">
                    <span className="text-xs font-bold text-white">{HOME_MV_SLIDES[mvSlide].tag}</span>
                    <div className="flex items-center gap-1.5">
                      {HOME_MV_SLIDES.map((s, idx) => (
                        <button
                          key={s.tag}
                          type="button"
                          onClick={() => setMvSlide(idx)}
                          aria-label={`Chuyển ảnh ${idx + 1}`}
                          className={cn(
                            'h-2 rounded-full transition-all',
                            idx === mvSlide ? 'w-5 bg-emerald-400' : 'w-2 bg-white/45'
                          )}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </MorphReveal>
      </section>

      {/* ===================================================================== */}
      {/* MÀN HÌNH 4: LỘ TRÌNH 6 KHỐI LỚP KNTT & THẺ LẬT 3D                     */}
      {/* ===================================================================== */}
      <MorphReveal>
        <section className="section-band space-y-6 rounded-[2rem] border border-slate-200/90 p-5 dark:border-slate-700/80 sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-xs font-bold uppercase tracking-widest text-primary">Chương trình chuẩn</p>
              <h2 className="font-display text-2xl font-extrabold text-foreground sm:text-3xl">
                Lộ trình 6 Khối lớp THCS &amp; Ôn thi vào 10
              </h2>
            </div>

            <div className="flex flex-wrap gap-1 rounded-2xl border border-slate-200/90 bg-background/80 p-1 dark:border-slate-700/80">
              {CURRICULUM_TRACKS.map((track) => {
                const active = activeTrackId === track.id;
                return (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => setActiveTrackId(track.id)}
                    className={cn(
                      'relative rounded-xl px-3 py-1.5 text-xs font-bold transition-colors sm:px-3.5',
                      active ? 'text-primary-foreground' : 'text-slate-600 hover:text-foreground dark:text-slate-300'
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="curriculumTrackPill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-xl bg-primary shadow-xs"
                      />
                    )}
                    {track.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            <MagicGlassCard tone="indigo" className="border border-slate-200/90 p-5 dark:border-slate-700/80 sm:p-8 lg:col-span-7">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <span className="inline-flex rounded-full border border-indigo-200 bg-indigo-100/90 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-indigo-900 dark:border-indigo-700/70 dark:bg-indigo-950/70 dark:text-indigo-200">
                    {currentTrack.formulaBadge}
                  </span>
                  <h3 className="font-display mt-2 text-xl font-bold text-foreground">{currentTrack.title}</h3>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{currentTrack.subtitle}</p>
                </div>
                <Button size="sm" className="rounded-full px-4 text-xs font-bold" onClick={onGoStudent}>
                  Vào lớp <ArrowRight className="ml-1 h-3.5 w-3.5" />
                </Button>
              </div>

              <div className="my-6 overflow-x-auto rounded-2xl border border-slate-200/90 bg-card/95 px-4 py-5 text-center dark:border-slate-700/80">
                <div className="text-lg font-bold text-foreground sm:text-xl">
                  <MathFormula tex={currentTrack.formula} />
                </div>
                <p className="mt-2 text-xs text-slate-600 dark:text-slate-300">
                  <RichMathText text={currentTrack.recallNote} />
                </p>
              </div>

              <div className="grid gap-2.5 sm:grid-cols-2">
                {currentTrack.chapters.map((ch, idx) => (
                  <div
                    key={ch}
                    className="flex items-start gap-2.5 rounded-2xl border border-slate-200/90 bg-card/90 p-3 text-xs font-medium text-foreground transition-all hover:-translate-y-0.5 hover:shadow-lg dark:border-slate-700/80"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-indigo-100 text-[11px] font-bold text-indigo-800 dark:bg-indigo-950/80 dark:text-indigo-200">
                      {idx + 1}
                    </span>
                    <span className="min-w-0 leading-snug">
                      <RichMathText text={ch} />
                    </span>
                  </div>
                ))}
              </div>
            </MagicGlassCard>

            <MagicGlassCard tone="emerald" className="border border-slate-200/90 p-5 dark:border-slate-700/80 sm:p-8 lg:col-span-5">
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
      {/* KHỐI KẾT CUỐI: GÓC THẦY TÙNG — NỀN TỐI OBSIDIAN TƯƠNG PHẢN SANG TRỌNG */}
      {/* ===================================================================== */}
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
                100% miễn phí cho học sinh lớp học Thầy Tùng — không quảng cáo, không xao nhãng, tối ưu mượt mà trên máy tính lẫn điện thoại PWA.
              </p>
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={onGoStudent}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-6 text-xs font-extrabold text-slate-950 shadow transition-all hover:-translate-y-0.5 hover:bg-slate-100 hover:shadow-lg"
                >
                  Vào lớp học của em <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onGoAdmin}
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 text-xs font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-white/20"
                >
                  Khu vực Giáo viên
                </button>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
              {[
                { num: '01', title: 'Nhận mã HS', desc: 'Đăng nhập bằng mã học sinh (HS001...) do thầy cấp.' },
                { num: '02', title: 'Học & Chẩn đoán', desc: 'Xem Video + Infographic và làm bài chẩn đoán lý thuyết 20–30 câu.' },
                { num: '03', title: 'Thực chiến 3D', desc: 'Chinh phục 4 Game 3D 60fps liên hoàn, Bản đồ 3D & MathVerse 3D.' },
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
