import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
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
  Lock,
  MessageSquareHeart,
  Play,
  RotateCw,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Trophy,
  Users,
  Zap,
  ZoomIn,
} from 'lucide-react';
import brandLogoUrl from '@/assets/brand-logo.jpg';
import mathverseHeroUrl from '@/assets/mathverse-hero.jpg';
import mathverseParkUrl from '@/assets/mathverse-park.jpg';
import mathverseGalleryUrl from '@/assets/mathverse-gallery.jpg';
import visualClassroomUrl from '@/assets/visual-classroom.jpg';
import visualGameArenaUrl from '@/assets/visual-game-arena.jpg';
import visualCurriculumUrl from '@/assets/visual-curriculum.jpg';
import visualCommunityUrl from '@/assets/visual-community.jpg';
import { Button } from '@/components/ui/button';
import { GlowPillButton, LiquidMorphOrb, MagicGlassCard } from '@/components/ui/nexus-primitives';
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
  accentPill: string;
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
    accentPill: 'bg-sky-500/15 text-sky-700 border-sky-400/40 dark:text-sky-300',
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
    accentPill: 'bg-emerald-500/15 text-emerald-700 border-emerald-400/40 dark:text-emerald-300',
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
    accentPill: 'bg-cyan-500/15 text-cyan-700 border-cyan-400/40 dark:text-cyan-300',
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
    accentPill: 'bg-amber-500/15 text-amber-700 border-amber-400/40 dark:text-amber-300',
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
    accentPill: 'bg-indigo-500/15 text-indigo-700 border-indigo-400/40 dark:text-indigo-300',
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
    accentPill: 'bg-rose-500/15 text-rose-700 border-rose-400/40 dark:text-rose-300',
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
  role?: 'student' | 'admin' | null;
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
    <div className="space-y-12 pb-6 sm:space-y-16">
      {/* THÔNG BÁO GHIM CỦA THẦY TÙNG */}
      {announcements.length > 0 && (
        <div className="space-y-2">
          {announcements.map((ann) => (
            <div
              key={ann.id}
              className="nexus-glass flex items-center gap-2.5 rounded-2xl px-4 py-2.5 text-xs font-bold text-foreground sm:text-sm"
            >
              <span className="rounded-full bg-primary px-2.5 py-0.5 text-[10px] font-black text-primary-foreground">
                THÔNG BÁO
              </span>
              <span className="min-w-0 flex-1">{ann.content}</span>
            </div>
          ))}
        </div>
      )}

      {/* ===================================================================== */}
      {/* TẦNG 1: NEXUS ATMOSPHERIC HERO (2 CỘT MỞ TRÊN NỀN SÓNG CỰC QUANG)     */}
      {/* ===================================================================== */}
      <section className="relative pt-2 sm:pt-6">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Cột Trái (6/12): Editorial Headline 2 sắc & Glowing Pill CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="min-w-0 space-y-6 lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/35 bg-card/75 py-1.5 pl-1.5 pr-4 text-[11px] font-extrabold uppercase tracking-wider text-primary shadow-xs backdrop-blur-md">
              {!logoBroken ? (
                <img
                  src={brandLogoUrl}
                  alt="Logo Toán Thầy Tùng"
                  onError={() => setLogoBroken(true)}
                  className="h-6 w-6 rounded-full bg-[#FCF9EC] object-cover ring-1 ring-primary/50"
                />
              ) : (
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-[10px] font-black text-primary-foreground">
                  TT
                </span>
              )}
              <span>✦ HỌC VIỆN TOÁN THẦY TÙNG • SGK KNTT</span>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl font-extrabold leading-[1.06] tracking-tight text-foreground sm:text-5xl lg:text-[3.5rem]">
                Hiểu bản chất Toán,
                <br />
                <span className="bg-gradient-to-r from-cyan-600 via-teal-500 to-sky-600 bg-clip-text text-transparent dark:from-cyan-300 dark:via-teal-200 dark:to-sky-300">
                  bứt phá mọi kỳ thi.
                </span>
              </h1>
              <p className="max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                Không gian học Toán trực quan thế hệ mới: kết hợp{' '}
                <strong className="text-foreground">Video 16:9 + Infographic</strong>,{' '}
                <strong className="text-foreground">Thẻ lật 3D</strong>,{' '}
                <strong className="text-foreground">Đấu trường Game 4 Ải</strong> và{' '}
                <strong className="text-foreground">Vũ Trụ 3D MathVerse</strong> dành riêng cho lớp học Thầy Tùng.
              </p>
            </div>

            {/* Glowing Pill CTAs giống mẫu NEXUS */}
            <div className="flex flex-wrap items-center gap-3">
              <GlowPillButton
                variant="primary"
                onClick={onGoStudent}
                className="h-12 px-6 text-sm"
              >
                {isAuthenticated ? 'Tiếp tục học ngay' : 'Đăng nhập Học sinh'}{' '}
                <ArrowRight className="h-4 w-4" />
              </GlowPillButton>

              {isAuthenticated ? (
                <GlowPillButton
                  variant="glass"
                  onClick={onGoGame || onGoStudent}
                  className="h-12 px-5 text-sm"
                >
                  <Gamepad2 className="h-4 w-4 text-primary" /> Đấu trường Trò chơi
                </GlowPillButton>
              ) : (
                <GlowPillButton
                  variant="glass"
                  onClick={onGoAdmin}
                  className="h-12 px-5 text-sm"
                >
                  <GraduationCap className="h-4 w-4 text-primary" /> Khu vực Giáo viên
                </GlowPillButton>
              )}
            </div>

            {/* Trust & Live Metrics Strip giống dòng Trusted by... trong ảnh NEXUS */}
            <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-muted-foreground">
              <div className="flex -space-x-2">
                {['6', '7', '8', '9'].map((g) => (
                  <span
                    key={g}
                    className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-background bg-gradient-to-br from-cyan-500 to-teal-600 text-[10px] font-black text-white shadow-xs"
                  >
                    L{g}
                  </span>
                ))}
              </div>
              <span className="font-semibold">
                <strong className="text-foreground">6 Khối lớp</strong> • 2.496+ Câu hỏi chuẩn SGK • Miễn phí 100%
              </span>
            </div>

            {/* Thẻ Cá nhân hóa khi Học sinh đã đăng nhập */}
            {homeSummary?.authenticated && homeSummary.student && studentLevel && (
              <MagicGlassCard className="p-3.5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/15 text-primary">
                      <Crown className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="text-xs font-extrabold text-foreground">
                        Chào mừng trở lại, {homeSummary.student.fullName}
                      </div>
                      <div className="text-[11px] font-semibold text-muted-foreground">
                        Cấp {studentLevel.level} • {studentLevel.title}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-extrabold">
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2.5 py-1 text-amber-700 dark:text-amber-300">
                      <Zap className="h-3.5 w-3.5" /> {homeSummary.wallet?.totalXp || 0} XP
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-cyan-500/15 px-2.5 py-1 text-cyan-700 dark:text-cyan-300">
                      <Gem className="h-3.5 w-3.5" /> {homeSummary.wallet?.diamonds || 0} 💎
                    </span>
                  </div>
                </div>
              </MagicGlassCard>
            )}
          </motion.div>

          {/* Cột Phải (6/12): NEXUS Floating Glass Workspace Window + Liquid Morph Orb */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="relative min-w-0 lg:col-span-6"
          >
            {/* Khối cầu Liquid Morph 3D lơ lửng phía sau lớp kính mờ */}
            <LiquidMorphOrb size="lg" className="absolute -left-10 -top-10 -z-10" />
            <LiquidMorphOrb size="sm" className="absolute -bottom-8 right-6 -z-10" />

            {/* Vệ tinh nổi trên phải giống thẻ Sarah/Kealen trong ảnh NEXUS */}
            <div className="nexus-glass pointer-events-none absolute -right-2 -top-4 z-20 hidden items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-extrabold text-primary sm:inline-flex">
              <Sparkles className="h-3.5 w-3.5" /> KaTeX Chuẩn SGK
            </div>

            <MagicGlassCard featured className="p-4 sm:p-5">
              {/* macOS / NEXUS Window Header */}
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-border/70 pb-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/90" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/90" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
                  <span className="ml-1.5 text-xs font-extrabold tracking-tight text-foreground">
                    Phòng Học Thử Tương Tác
                  </span>
                </div>
                <div className="flex items-center gap-1 rounded-full border border-border/70 bg-muted/60 p-0.5">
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
                        'rounded-full px-2.5 py-1 text-[11px] font-extrabold transition',
                        challengeGrade === item.id
                          ? 'bg-primary text-primary-foreground shadow-xs'
                          : 'text-muted-foreground hover:text-foreground'
                      )}
                    >
                      {item.gradeLabel}
                    </button>
                  ))}
                </div>
              </div>

              {/* 3 chế độ học thử: Giải nhanh / Infographic / Thẻ lật */}
              <div className="mb-3.5 grid grid-cols-3 gap-1.5 rounded-2xl border border-border/70 bg-muted/50 p-1">
                {[
                  { id: 'quiz' as const, label: '⚡ Giải nhanh' },
                  { id: 'infographic' as const, label: '📐 Infographic' },
                  { id: 'flashcard' as const, label: '🃏 Thẻ lật 3D' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setHeroDemoTab(tab.id)}
                    className={cn(
                      'rounded-xl py-1.5 text-xs font-extrabold transition',
                      heroDemoTab === tab.id
                        ? 'bg-card text-primary shadow-xs ring-1 ring-primary/30'
                        : 'text-muted-foreground hover:text-foreground'
                    )}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Tab 1: Giải nhanh */}
              {heroDemoTab === 'quiz' && (
                <div className="space-y-3">
                  <div className="rounded-2xl border border-border/70 bg-muted/45 p-3.5">
                    <div className="mb-1 flex items-center justify-between text-[11px] font-bold text-primary">
                      <span>{currentChallenge.topic}</span>
                      <span className="rounded-full bg-primary/15 px-2 py-0.5 text-[10px] font-extrabold">
                        +10 XP
                      </span>
                    </div>
                    <p className="text-sm font-bold leading-relaxed text-foreground">
                      <RichMathText text={currentChallenge.prompt} />
                    </p>
                  </div>

                  <div className="grid gap-2 sm:grid-cols-2">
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
                            'flex items-center gap-2.5 rounded-2xl border px-3 py-2.5 text-left text-xs font-bold transition',
                            showRight
                              ? 'border-emerald-500 bg-emerald-500/15 text-emerald-800 dark:text-emerald-200'
                              : showWrong
                                ? 'border-rose-500 bg-rose-500/15 text-rose-800 dark:text-rose-200'
                                : 'border-border/80 bg-card/70 text-foreground hover:border-primary/60 hover:bg-muted/60'
                          )}
                        >
                          <span
                            className={cn(
                              'flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-[11px] font-black',
                              showRight
                                ? 'bg-emerald-500 text-white'
                                : showWrong
                                  ? 'bg-rose-500 text-white'
                                  : 'bg-primary/15 text-primary'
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

                  {pickedOption && (
                    <div
                      className={cn(
                        'rounded-2xl border p-3 text-xs leading-relaxed',
                        isCorrect
                          ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-900 dark:text-emerald-200'
                          : 'border-amber-500/50 bg-amber-500/10 text-amber-900 dark:text-amber-200'
                      )}
                    >
                      <div className="font-extrabold">
                        {isCorrect ? 'Chính xác! Rất vững kiến thức.' : 'Chưa đúng rồi, xem gợi ý bên dưới nhé:'}
                      </div>
                      <div className="mt-1">
                        <RichMathText text={currentChallenge.explanation} />
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Tab 2: Infographic */}
              {heroDemoTab === 'infographic' && (
                <div className="space-y-3 rounded-2xl border border-primary/30 bg-muted/45 p-4 text-center">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-primary/15 px-3 py-1 text-[11px] font-extrabold text-primary">
                    <ZoomIn className="h-3.5 w-3.5" /> {currentChallenge.infographicTitle}
                  </div>
                  <div className="rounded-2xl border border-border/80 bg-card/90 px-4 py-5 text-lg font-extrabold text-foreground">
                    <MathFormula tex={currentChallenge.infographicFormula} />
                  </div>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    <RichMathText text={currentChallenge.infographicTip} />
                  </p>
                </div>
              )}

              {/* Tab 3: Flashcard */}
              {heroDemoTab === 'flashcard' && (
                <button
                  type="button"
                  onClick={() => setHeroCardFlipped((v) => !v)}
                  className="perspective-1000 block h-44 w-full text-left"
                >
                  <div
                    className={cn(
                      'preserve-3d relative h-full w-full transition-transform duration-500',
                      heroCardFlipped ? 'rotate-y-180' : ''
                    )}
                  >
                    <div className="backface-hidden absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-primary/35 bg-gradient-to-br from-[#072631] to-[#04141c] p-5 text-center text-white">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-cyan-300">
                        Chạm để lật xem đáp án
                      </span>
                      <div className="mt-3 text-base font-extrabold">
                        <RichMathText text={currentChallenge.flashcardFront} />
                      </div>
                    </div>
                    <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-emerald-400/50 bg-emerald-950/90 p-5 text-center text-emerald-100">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-300">
                        Đáp án chuẩn SGK
                      </span>
                      <div className="mt-3 text-base font-extrabold">
                        <RichMathText text={currentChallenge.flashcardBack} />
                      </div>
                    </div>
                  </div>
                </button>
              )}
            </MagicGlassCard>
          </motion.div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* TẦNG 2: CAPABILITIES // 01 — LƯỚI BENTO 5 Ô KÍNH MỜ CHUẨN ẢNH NEXUS  */}
      {/* ===================================================================== */}
      <section className="space-y-6">
        <div className="space-y-1.5">
          <div className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-primary">
            TÍNH NĂNG CỐT LÕI // 01
          </div>
          <h2 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
            Thiết kế cho hành trình học Toán mượt mà
          </h2>
          <p className="max-w-2xl text-sm text-muted-foreground">
            Hệ sinh thái học tập đồng bộ từ lý thuyết trực quan đến luyện game 4 ải, tham quan bảo tàng 3D và hỏi đáp cùng Thầy Tùng.
          </p>
        </div>

        {/* Lưới Bento 3 cột (Trái 2 ô • Giữa 1 ô tâm điểm phát sáng đứng cao • Phải 2 ô) giống 100% ảnh NEXUS */}
        <div className="grid gap-4 lg:grid-cols-12 lg:items-stretch">
          {/* CỘT TRÁI (4/12): 2 Ô xếp dọc */}
          <div className="flex flex-col gap-4 lg:col-span-4">
            {/* Bento 1: Phòng học Video 16:9 + Infographic */}
            <MagicGlassCard tone="cyan" className="flex-1 p-5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-extrabold text-foreground">Phòng học Video + Infographic</h3>
                <span className="rounded-full bg-primary/15 px-2.5 py-0.5 text-[10px] font-extrabold text-primary">
                  2 trong 1
                </span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                Xem bài giảng 16:9 song song sơ đồ công thức phóng to 200%, tích +10 XP &amp; +5 💎 mỗi bài.
              </p>
              <div className="mt-3 overflow-hidden rounded-2xl border border-border/80 bg-slate-950">
                <img
                  src={visualClassroomUrl}
                  alt="Phòng học Video 16:9 và Infographic Toán học 3D"
                  className="aspect-[16/8] w-full object-cover transition duration-500 hover:scale-[1.03]"
                />
              </div>
              <div className="mt-2.5 flex items-center justify-between rounded-xl border border-primary/30 bg-muted/45 px-3 py-2 text-xs font-extrabold text-foreground">
                <span className="text-[10px] uppercase text-primary">Infographic trực quan</span>
                <MathFormula tex="\sqrt{A^2}=|A|" />
              </div>
            </MagicGlassCard>

            {/* Bento 2: Lộ trình nối mạch tự động (giống Automated Pipelines trong NEXUS) */}
            <MagicGlassCard tone="emerald" className="p-5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-extrabold text-foreground">Chu trình Nắm Chắc Kiến Thức</h3>
                <span className="text-[10px] font-extrabold text-emerald-600 dark:text-emerald-300">Tự động</span>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                4 bước khép kín giúp nhớ sâu công thức trước khi làm bài kiểm tra.
              </p>
              <div className="relative mt-4 rounded-2xl border border-border/70 bg-muted/45 p-3">
                <svg className="pointer-events-none absolute inset-x-6 top-1/2 h-4 w-[calc(100%-3rem)] -translate-y-1/2" viewBox="0 0 240 16" fill="none">
                  <path
                    d="M 0 8 L 240 8"
                    stroke="var(--aurora-stroke, #22d3ee)"
                    strokeWidth="2"
                    className="nexus-beam-dash"
                  />
                </svg>
                <div className="relative grid grid-cols-4 gap-1.5 text-center">
                  {[
                    { icon: Play, label: 'Video' },
                    { icon: RotateCw, label: 'Thẻ lật' },
                    { icon: Gamepad2, label: '4 Ải' },
                    { icon: Trophy, label: 'Điểm 9+' },
                  ].map((node) => {
                    const NIcon = node.icon;
                    return (
                      <div
                        key={node.label}
                        className="flex flex-col items-center gap-1 rounded-xl border border-primary/30 bg-card/90 px-1 py-2 shadow-2xs"
                      >
                        <NIcon className="h-3.5 w-3.5 text-primary" />
                        <span className="text-[10px] font-extrabold text-foreground">{node.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </MagicGlassCard>
          </div>

          {/* CỘT GIỮA (4/12): Ô TÂM ĐIỂM PHÁT SÁNG VIỀN NEON (giống Quantum AI Engine trong NEXUS) */}
          <MagicGlassCard featured className="flex flex-col justify-between p-5 lg:col-span-4">
            <LiquidMorphOrb size="md" className="absolute -right-12 top-16 -z-10 opacity-50" />
            <div>
              <div className="flex items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-primary">
                    TÂM ĐIỂM 3D &amp; ĐẤU TRƯỜNG
                  </span>
                  <h3 className="mt-0.5 text-lg font-extrabold text-foreground">
                    MathVerse 3D &amp; Kho Game 4 Ải
                  </h3>
                </div>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-primary/20 text-primary ring-1 ring-primary/40">
                  <Box className="h-5 w-5" />
                </span>
              </div>

              {/* Khung trình chiếu tự động 3 ảnh MathVerse 3D có hào quang phát sáng trung tâm */}
              <div className="relative mt-4 overflow-hidden rounded-2xl border-2 border-cyan-400/50 bg-slate-950 shadow-[0_0_40px_-10px_rgba(34,211,238,0.45)]">
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={HOME_MV_SLIDES[mvSlide].src}
                      src={HOME_MV_SLIDES[mvSlide].src}
                      alt={HOME_MV_SLIDES[mvSlide].alt}
                      initial={{ opacity: 0, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.5 }}
                      className="h-full w-full object-cover"
                    />
                  </AnimatePresence>
                </div>
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-slate-950/95 via-slate-950/50 to-transparent p-3">
                  <span className="rounded-full bg-cyan-500/25 px-2.5 py-0.5 text-[10px] font-extrabold text-cyan-200 ring-1 ring-cyan-400/40">
                    {HOME_MV_SLIDES[mvSlide].tag}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {HOME_MV_SLIDES.map((s, idx) => (
                      <button
                        key={s.tag}
                        type="button"
                        onClick={() => setMvSlide(idx)}
                        aria-label={`Chuyển ảnh ${idx + 1}`}
                        className={cn(
                          'h-2 rounded-full transition-all',
                          idx === mvSlide ? 'w-5 bg-cyan-400' : 'w-2 bg-white/45 hover:bg-white/75'
                        )}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <p className="mt-3.5 text-xs leading-relaxed text-muted-foreground">
                Vừa dạo chơi Bảo tàng Ngôi Sao 3D trực quan, vừa chinh phục{' '}
                <strong className="text-foreground">3 cấp độ Tân Binh → Cao Thủ → Huyền Thoại</strong> để săn Vương miện và Khung Avatar lấp lánh!
              </p>
            </div>

            <div className="mt-5 space-y-2">
              {isAuthenticated ? (
                <>
                  <a
                    href="https://dttung210.github.io/tungmathverse/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="nexus-glow-btn flex h-11 w-full items-center justify-center gap-2 rounded-full bg-primary px-4 text-xs font-extrabold text-primary-foreground transition hover:brightness-110"
                  >
                    🚀 Mở Vũ Trụ 3D MathVerse <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <div className="grid grid-cols-2 gap-2">
                    {onGoMathVerse && (
                      <Button
                        size="sm"
                        variant="outline"
                        className="h-9 rounded-full border-border bg-card/70 text-[11px] font-extrabold"
                        onClick={onGoMathVerse}
                      >
                        Xem Review 3D
                      </Button>
                    )}
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-9 rounded-full border-border bg-card/70 text-[11px] font-extrabold"
                      onClick={onGoGame || onGoStudent}
                    >
                      Mở Kho Game
                    </Button>
                  </div>
                </>
              ) : (
                <GlowPillButton
                  variant="primary"
                  onClick={onGoStudent}
                  className="h-11 w-full px-4 text-xs"
                >
                  <Lock className="h-3.5 w-3.5" /> Đăng nhập Học sinh để mở MathVerse 3D
                </GlowPillButton>
              )}
            </div>
          </MagicGlassCard>

          {/* CỘT PHẢI (4/12): 2 Ô xếp dọc */}
          <div className="flex flex-col gap-4 lg:col-span-4">
            {/* Bento 4: Biểu đồ Tiến độ & XP + Ảnh 3D Cúp & Kim Cương */}
            <MagicGlassCard tone="amber" className="flex-1 p-5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-extrabold text-foreground">Tiến Độ &amp; Cày XP 100 Cấp</h3>
                <TrendingUp className="h-4 w-4 text-primary" />
              </div>
              <div className="mt-3 overflow-hidden rounded-2xl border border-border/80 bg-slate-950">
                <img
                  src={visualGameArenaUrl}
                  alt="Đấu trường Toán học 4 Ải — Cúp Vàng, Vương Miện và Kim Cương"
                  className="aspect-[16/8] w-full object-cover transition duration-500 hover:scale-[1.03]"
                />
              </div>
              <div className="mt-3 flex items-center justify-between gap-2">
                <div>
                  <div className="text-xl font-black tracking-tight text-primary">
                    {homeSummary?.authenticated && homeSummary.wallet
                      ? `${homeSummary.wallet.totalXp} XP`
                      : '+2.496 Câu'}
                  </div>
                  <div className="text-[11px] font-semibold text-muted-foreground">
                    {homeSummary?.authenticated ? 'Điểm kinh nghiệm tích lũy' : '3 cấp độ chuẩn SGK KNTT'}
                  </div>
                </div>
                <div className="flex flex-wrap justify-end gap-1 text-[10px] font-bold text-muted-foreground">
                  <span className="rounded-full bg-muted/80 px-2 py-0.5">Điểm danh 7 ngày</span>
                  <span className="rounded-full bg-muted/80 px-2 py-0.5">Khung Avatar</span>
                </div>
              </div>
            </MagicGlassCard>

            {/* Bento 5: Hệ sinh thái 6 Khối & Diễn đàn (giống Unified Ecosystem trong NEXUS) */}
            <MagicGlassCard tone="indigo" className="p-5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-extrabold text-foreground">Hệ Sinh Thái &amp; Diễn Đàn</h3>
                <button
                  type="button"
                  onClick={onGoForum || onGoStudent}
                  className="inline-flex items-center gap-1 text-[11px] font-extrabold text-primary hover:underline"
                >
                  <Users className="h-3.5 w-3.5" /> Mở Diễn đàn
                </button>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                Hỏi bài ẩn danh, dán ảnh bài tập `Ctrl+V` và nhận lời giải ghim từ Thầy Tùng.
              </p>
              <div className="mt-3 overflow-hidden rounded-2xl border border-border/80 bg-slate-950">
                <img
                  src={visualCommunityUrl}
                  alt="Cộng đồng học sinh và Diễn đàn hỏi đáp Toán học 3D"
                  className="aspect-[16/7] w-full object-cover transition duration-500 hover:scale-[1.03]"
                />
              </div>
              <div className="mt-3 flex items-center justify-between rounded-xl border border-border/70 bg-card/80 px-3 py-2 text-[11px] text-muted-foreground">
                <span className="inline-flex items-center gap-1.5 font-bold text-foreground">
                  <EyeOff className="h-3.5 w-3.5 text-primary" /> Đăng ẩn danh an toàn
                </span>
                <span className="font-semibold text-amber-600 dark:text-amber-300">Tự dọn 10 ngày</span>
              </div>
            </MagicGlassCard>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* TẦNG 3: LỘ TRÌNH 6 KHỐI LỚP & THẺ LẬT 3D TƯƠNG TÁC                    */}
      {/* ===================================================================== */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-primary">
              CHƯƠNG TRÌNH HỌC // 02
            </div>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
              Lộ trình 6 Khối lớp chuẩn SGK KNTT
            </h2>
          </div>

          {/* Track Selector Pills */}
          <div className="flex flex-wrap gap-1.5">
            {CURRICULUM_TRACKS.map((track) => (
              <button
                key={track.id}
                type="button"
                onClick={() => setActiveTrackId(track.id)}
                className={cn(
                  'rounded-full border px-3.5 py-1.5 text-xs font-extrabold transition',
                  activeTrackId === track.id
                    ? 'border-primary bg-primary text-primary-foreground shadow-xs'
                    : 'border-border bg-card/70 text-muted-foreground hover:border-primary/50 hover:text-foreground'
                )}
              >
                {track.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-12">
          {/* Chi tiết chương trình khối lớp đang chọn */}
          <MagicGlassCard tone="violet" className="p-5 sm:p-6 lg:col-span-7">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <span className={cn('inline-flex rounded-full border px-2.5 py-0.5 text-[10px] font-extrabold', currentTrack.accentPill)}>
                  {currentTrack.formulaBadge}
                </span>
                <h3 className="mt-2 text-lg font-extrabold text-foreground sm:text-xl">{currentTrack.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  {currentTrack.subtitle}
                </p>
              </div>
              <Button
                size="sm"
                className="rounded-full bg-primary px-4 text-xs font-extrabold text-primary-foreground hover:brightness-110"
                onClick={onGoStudent}
              >
                Vào lớp ngay <ArrowRight className="ml-1 h-3.5 w-3.5" />
              </Button>
            </div>

            <div className="mt-4 grid items-center gap-3 sm:grid-cols-12">
              <div className="overflow-hidden rounded-2xl border border-border/80 bg-slate-950 sm:col-span-5">
                <img
                  src={visualCurriculumUrl}
                  alt="Lộ trình 6 khối lớp Toán THCS và Ôn thi vào 10"
                  className="aspect-[16/10] w-full object-cover transition duration-500 hover:scale-[1.03]"
                />
              </div>
              <div className="rounded-2xl border border-primary/30 bg-card/85 px-4 py-3.5 text-center sm:col-span-7">
                <div className="text-lg font-extrabold text-foreground">
                  <MathFormula tex={currentTrack.formula} />
                </div>
                <p className="mt-1.5 text-xs text-muted-foreground">
                  <RichMathText text={currentTrack.recallNote} />
                </p>
              </div>
            </div>

            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {currentTrack.chapters.map((ch, idx) => (
                <div
                  key={ch}
                  className="flex items-start gap-2.5 rounded-2xl border border-border/70 bg-card/65 p-3 text-xs font-semibold text-foreground"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-primary/15 text-[10px] font-black text-primary">
                    {idx + 1}
                  </span>
                  <span className="leading-snug">
                    <RichMathText text={ch} />
                  </span>
                </div>
              ))}
            </div>
          </MagicGlassCard>

          {/* Thẻ lật Lý thuyết 3D tương tác */}
          <MagicGlassCard tone="emerald" className="flex flex-col justify-between p-5 sm:p-6 lg:col-span-5">
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-primary">
                Ôn trí nhớ 4 chế độ
              </span>
              <h3 className="mt-1 text-lg font-extrabold text-foreground">Thẻ lật Lý thuyết 3D &amp; Nối ô</h3>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                Chạm vào tấm thẻ bên dưới để thử hiệu ứng lật 3D kiểm tra trí nhớ công thức chuẩn SGK ngay!
              </p>
            </div>

            <button
              type="button"
              onClick={() => setCardFlipped((v) => !v)}
              className="perspective-1000 group mt-4 block h-40 w-full text-left"
              aria-label="Chạm để lật thử thẻ lý thuyết"
            >
              <div
                className={cn(
                  'preserve-3d relative h-full w-full transition-transform duration-500',
                  cardFlipped ? 'rotate-y-180' : ''
                )}
              >
                <div className="backface-hidden absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-cyan-400/35 bg-gradient-to-br from-[#082d38] to-[#04141d] p-4 text-center text-white shadow-lg">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-300">
                    Mặt trước • Chạm để lật
                  </span>
                  <div className="mt-2 text-lg font-extrabold text-amber-200">
                    <MathFormula tex="(A + B)^2 = \; ?" />
                  </div>
                  <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-cyan-200/80">
                    <RotateCw className="h-3 w-3" /> Lật xem đáp án
                  </span>
                </div>
                <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-emerald-400/50 bg-emerald-50 p-4 text-center text-emerald-950 shadow-lg dark:bg-emerald-950/90 dark:text-emerald-100">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                    Đáp án chuẩn SGK
                  </span>
                  <div className="mt-2 text-lg font-extrabold text-emerald-800 dark:text-emerald-200">
                    <MathFormula tex="A^2 + 2AB + B^2" />
                  </div>
                  <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700/80 dark:text-emerald-300">
                    Chạm lần nữa để lật lại
                  </span>
                </div>
              </div>
            </button>

            <div className="mt-4 flex items-center justify-between text-[11px] font-semibold text-muted-foreground">
              <span className="inline-flex items-center gap-1">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" /> 450+ Thẻ lý thuyết Toán 6–9
              </span>
              <span className="text-primary">4 Chế độ chơi</span>
            </div>
          </MagicGlassCard>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* TẦNG 4: GÓC THẦY TÙNG & QUY TRÌNH 3 BƯỚC BẮT ĐẦU                      */}
      {/* ===================================================================== */}
      <MagicGlassCard tone="rose" className="p-6 sm:p-8 lg:p-10">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div className="flex items-center gap-3.5">
              {!logoBroken ? (
                <img
                  src={brandLogoUrl}
                  alt="Huy hiệu Toán Thầy Tùng"
                  onError={() => setLogoBroken(true)}
                  className="h-14 w-14 rounded-full bg-[#FCF9EC] object-cover shadow-lg ring-2 ring-primary/50"
                />
              ) : (
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-lg font-black text-primary-foreground">
                  TT
                </span>
              )}
              <div>
                <div className="text-lg font-extrabold tracking-tight text-foreground">TOÁN THẦY TÙNG</div>
                <div className="text-xs font-semibold text-primary">Hiểu bản chất — Nhớ lâu — Thi chắc</div>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Hệ thống học liệu riêng tư, không quảng cáo, tối ưu mượt mà cả Chế độ Tối &amp; Chế độ Sáng trên máy tính lẫn điện thoại PWA.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <GlowPillButton variant="primary" onClick={onGoStudent} className="h-11 px-5 text-xs">
                Vào lớp học của em <ArrowRight className="h-4 w-4" />
              </GlowPillButton>
              <GlowPillButton variant="glass" onClick={onGoAdmin} className="h-11 px-4 text-xs">
                <GraduationCap className="h-4 w-4 text-primary" /> Khu vực Giáo viên
              </GlowPillButton>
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
                title: 'Đấu trường & 3D',
                desc: 'Cày XP lên cấp 1–100, tham quan MathVerse 3D và hỏi bài trên Diễn đàn.',
              },
            ].map((step) => (
              <div key={step.num} className="rounded-2xl border border-border/80 bg-muted/50 p-4">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-primary text-xs font-extrabold text-primary-foreground">
                  {step.num}
                </span>
                <h3 className="mt-3 text-sm font-extrabold text-foreground">{step.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-4 text-[11px] text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" /> Bảo mật phiên học sinh • Chỉ mở đúng khối lớp được cấp quyền
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MessageSquareHeart className="h-3.5 w-3.5 text-primary" /> Diễn đàn tự dọn sau 10 ngày • Chat 1–1 tự dọn sau 48h
          </span>
        </div>
      </MagicGlassCard>
    </div>
  );
}
