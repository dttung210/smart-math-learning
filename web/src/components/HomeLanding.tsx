import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Gamepad2,
  GraduationCap,
  Image as ImageIcon,
  Layers,
  MessageCircleQuestion,
  Sparkles,
  Target,
  Users,
  Video,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { MathFormula } from '@/components/MathText';
import { cn } from '@/lib/utils';

const EXPLORER_GRADES = [
  {
    id: '6',
    label: 'Toán 6',
    badge: 'KNTT • Nền tảng THCS',
    title: 'Số tự nhiên, Phân số & Hình học phẳng',
    formula: '\\text{ƯCLN}(a,b) \\cdot \\text{BCNN}(a,b) = a \\cdot b',
    accent: 'from-sky-400 to-teal-300',
  },
  {
    id: '7',
    label: 'Toán 7',
    badge: 'KNTT • Tỉ lệ & Tam giác',
    title: 'Tỉ lệ thức, Đại lượng tỉ lệ & Tam giác bằng nhau',
    formula: '\\frac{a}{b} = \\frac{c}{d} \\Rightarrow ad = bc',
    accent: 'from-teal-300 to-emerald-300',
  },
  {
    id: '8',
    label: 'Toán 8',
    badge: 'KNTT • Hằng đẳng thức',
    title: '7 Hằng đẳng thức, Phân thức & Tam giác đồng dạng',
    formula: '(A + B)^2 = A^2 + 2AB + B^2',
    accent: 'from-emerald-300 to-cyan-300',
  },
  {
    id: '9',
    label: 'Toán 9',
    badge: 'KNTT • Căn thức & Viète',
    title: 'Căn bậc hai, Phương trình bậc hai & Đường tròn',
    formula: 'x_{1,2} = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}',
    accent: 'from-amber-300 to-yellow-200',
  },
  {
    id: '10',
    label: 'Vào 10',
    badge: 'Chuyên đề Tuyển sinh',
    title: 'Kiến thức nền vào 10 & Tổng ôn luyện đề thi',
    formula: 'a^2 + b^2 \\ge 2ab',
    accent: 'from-purple-300 to-pink-300',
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
  const activeExplorer = EXPLORER_GRADES.find((g) => g.id === activeGradeId) || EXPLORER_GRADES[3];

  const appModules = [
    {
      title: 'Phòng Học Video + Infographic',
      desc: 'Xem video 16:9 song song Infographic tóm tắt, phóng to thu nhỏ & lưu tiến độ.',
      icon: Video,
      chip: 'Học tập 2 trong 1',
      iconBg: 'bg-teal-500/15 text-teal-600 dark:text-teal-300',
      onClick: onGoStudent,
    },
    {
      title: 'Lật thẻ & Nối ô Lý thuyết',
      desc: 'Ghi nhớ nhanh công thức từng chương SGK với 4 chế độ chơi tính thời gian.',
      icon: Layers,
      chip: 'Ôn trí nhớ',
      iconBg: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300',
      onClick: onGoStudent,
    },
    {
      title: 'Đấu trường Trò chơi VioEdu',
      desc: '1.605 câu hỏi Toán 6–9 chọn lọc, tích lũy XP, Sao ⭐, Kim cương & Leo bảng vàng.',
      icon: Gamepad2,
      chip: '1.605 câu chuẩn',
      iconBg: 'bg-amber-500/15 text-amber-600 dark:text-amber-300',
      onClick: onGoGame || onGoStudent,
    },
    {
      title: 'Diễn đàn & Hỏi đáp 1–1',
      desc: 'Chụp ảnh bài tập gửi qua chat 1–1 riêng hoặc thảo luận chung cùng cả lớp.',
      icon: Users,
      chip: 'Hỗ trợ có ảnh',
      iconBg: 'bg-sky-500/15 text-sky-600 dark:text-sky-300',
      onClick: onGoForum || onGoStudent,
    },
  ];

  return (
    <div className="space-y-5">
      {/* BENTO TOP LAUNCHPAD (Fits cleanly in 1 Desktop screen!) */}
      <div className="grid gap-4 lg:grid-cols-12">
        {/* Main Hero Bento Tile (7 cols) */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br from-[#05292B] via-[#0A4A4B] to-[#0D1E26] p-6 text-white shadow-xl shadow-teal-950/15 sm:p-8 lg:col-span-7"
        >
          <div aria-hidden="true" className="math-grid-bg pointer-events-none absolute inset-0" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-teal-400/20 blur-3xl"
          />

          <div className="relative space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-teal-300/25 bg-white/10 px-3 py-1 text-[11px] font-bold tracking-wide text-teal-100 backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" /> HỆ THỐNG HỌC TOÁN THÔNG MINH • TOÁN THẦY TÙNG
            </div>

            <h1 className="text-3xl font-extrabold leading-[1.15] tracking-tight sm:text-4xl">
              Học Toán bài bản.
              <br />
              <span className="bg-gradient-to-r from-teal-300 via-emerald-200 to-cyan-200 bg-clip-text text-transparent">
                Hiểu sâu từng chủ đề.
              </span>
            </h1>

            <p className="max-w-xl text-sm leading-relaxed text-teal-100/85">
              Không gian học tập tập trung kết hợp Video 16:9, Infographic trực quan, Kho Trò chơi VioEdu 1.605 câu
              hỏi và Hỏi đáp có ảnh cùng giáo viên.
            </p>

            {/* Quick Grade Jump Chips */}
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              {[
                { label: 'Toán 6', icon: BookOpen },
                { label: 'Toán 7', icon: BookOpen },
                { label: 'Toán 8', icon: BookOpen },
                { label: 'Toán 9', icon: BookOpen },
                { label: 'Nâng cao 6–9', icon: Award },
                { label: 'Ôn thi vào 10', icon: Target },
              ].map((chip) => {
                const Icon = chip.icon;
                return (
                  <button
                    key={chip.label}
                    type="button"
                    onClick={onGoStudent}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-teal-50 transition hover:bg-white/20"
                  >
                    <Icon className="h-3 w-3 text-teal-300" />
                    {chip.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="relative mt-6 flex flex-wrap items-center gap-2.5">
            <Button
              size="lg"
              className="rounded-2xl bg-white font-extrabold text-teal-950 shadow-lg shadow-black/15 transition hover:scale-[1.02] hover:bg-teal-50"
              onClick={onGoStudent}
            >
              Đăng nhập Học sinh <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-2xl border-amber-300/40 bg-amber-400/15 font-bold text-amber-100 backdrop-blur-sm hover:bg-amber-400/25 hover:text-white"
              onClick={onGoGame || onGoStudent}
            >
              <Gamepad2 className="mr-2 h-4 w-4 text-amber-300" /> Đấu trường Trò chơi
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-2xl border-teal-300/30 bg-white/5 font-semibold text-white hover:bg-white/15 hover:text-white"
              onClick={onGoAdmin}
            >
              <GraduationCap className="mr-2 h-4 w-4" /> Khu vực Giáo viên
            </Button>
          </div>
        </motion.section>

        {/* Right Interactive Formula Explorer + Snapshot Bento Card (5 cols) */}
        <motion.aside
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.06 }}
          className="app-surface flex flex-col justify-between rounded-3xl border border-teal-900/10 p-5 dark:border-teal-300/15 lg:col-span-5"
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-teal-700 dark:text-teal-300">
                <Sparkles className="h-3.5 w-3.5 text-amber-500" /> Khám phá công thức trọng tâm
              </span>
              <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-[11px] font-bold text-teal-700 dark:bg-teal-950 dark:text-teal-300">
                Không cần Gmail
              </span>
            </div>

            {/* Interactive Grade Pill Switcher */}
            <div className="grid grid-cols-5 gap-1 rounded-2xl bg-slate-100/90 p-1 dark:bg-[#061314]">
              {EXPLORER_GRADES.map((g) => {
                const isAct = g.id === activeGradeId;
                return (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setActiveGradeId(g.id)}
                    className={cn(
                      'rounded-xl py-1.5 text-[11px] font-extrabold transition',
                      isAct
                        ? 'bg-teal-600 text-white shadow-xs'
                        : 'text-slate-600 hover:text-teal-700 dark:text-slate-400 dark:hover:text-teal-300'
                    )}
                  >
                    {g.label}
                  </button>
                );
              })}
            </div>

            {/* Interactive KaTeX Display Stage */}
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#072B2D] to-[#0D1E26] p-5 text-center text-white shadow-inner">
              <div className="math-grid-bg pointer-events-none absolute inset-0 opacity-60" />
              <div className="relative">
                <span className="inline-block rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-teal-200">
                  {activeExplorer.badge}
                </span>
                <div className={cn('mt-4 bg-gradient-to-r bg-clip-text py-1 text-xl font-bold text-transparent sm:text-2xl', activeExplorer.accent)}>
                  <MathFormula tex={activeExplorer.formula} />
                </div>
                <p className="mt-3 text-xs font-medium text-teal-100/80">{activeExplorer.title}</p>
              </div>
            </div>
          </div>

          {/* Snapshot Metrics Strip */}
          <div className="mt-4 grid grid-cols-3 gap-2 pt-1 text-center">
            <div className="rounded-2xl bg-[#F4F8F7] px-2 py-2.5 dark:bg-[#071617]">
              <div className="text-base font-extrabold text-teal-700 dark:text-teal-300">160+</div>
              <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">Infographic</div>
            </div>
            <div className="rounded-2xl bg-[#F4F8F7] px-2 py-2.5 dark:bg-[#071617]">
              <div className="text-base font-extrabold text-amber-600 dark:text-amber-400">1.605</div>
              <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">Câu Trò chơi</div>
            </div>
            <div className="rounded-2xl bg-[#F4F8F7] px-2 py-2.5 dark:bg-[#071617]">
              <div className="text-base font-extrabold text-emerald-600 dark:text-emerald-400">1–1</div>
              <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">Hỏi bài có ảnh</div>
            </div>
          </div>
        </motion.aside>
      </div>

      {/* 4 CLICKABLE APP MODULE TILES */}
      <section className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        {appModules.map((mod, idx) => {
          const Icon = mod.icon;
          return (
            <motion.button
              key={mod.title}
              type="button"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: 0.05 * idx }}
              onClick={mod.onClick}
              className="app-surface group flex flex-col justify-between rounded-3xl border border-teal-900/10 p-4.5 text-left transition-all duration-200 hover:-translate-y-1 hover:border-teal-400/60 hover:shadow-lg dark:border-teal-300/10 dark:hover:border-teal-500/50"
            >
              <div>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className={cn('flex h-11 w-11 items-center justify-center rounded-2xl transition-transform group-hover:scale-105', mod.iconBg)}>
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                    {mod.chip}
                  </span>
                </div>
                <h2 className="text-sm font-extrabold text-slate-900 transition-colors group-hover:text-teal-700 dark:text-white dark:group-hover:text-teal-300">
                  {mod.title}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {mod.desc}
                </p>
              </div>
              <div className="mt-3 flex items-center text-[11px] font-bold text-teal-600 dark:text-teal-400">
                Mở ngay <ArrowRight className="ml-1 h-3 w-3 transition-transform group-hover:translate-x-1" />
              </div>
            </motion.button>
          );
        })}
      </section>

      {/* COMPACT STUDENT FLOW BAR */}
      <section className="app-surface flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-teal-900/10 px-5 py-4 dark:border-teal-300/10">
        <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-600 dark:text-slate-300">
          <span className="inline-flex items-center gap-1.5 text-teal-700 dark:text-teal-300">
            <ImageIcon className="h-4 w-4" /> Vào học 4 bước:
          </span>
          <span>1. Đăng nhập mã HS001</span>
          <span className="text-slate-300 dark:text-slate-600">&rarr;</span>
          <span>2. Chọn lớp &amp; bài học</span>
          <span className="text-slate-300 dark:text-slate-600">&rarr;</span>
          <span>3. Xem Video + Infographic</span>
          <span className="text-slate-300 dark:text-slate-600">&rarr;</span>
          <span className="inline-flex items-center gap-1">
            <MessageCircleQuestion className="h-3.5 w-3.5 text-amber-500" /> Thi Đấu trường hoặc Hỏi thầy 1–1
          </span>
        </div>
        <Button
          variant="outline"
          size="sm"
          className="rounded-xl border-teal-300 text-xs font-bold text-teal-700 hover:bg-teal-50 dark:border-teal-800 dark:text-teal-300"
          onClick={onGoStudent}
        >
          Vào lớp học của em <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
        </Button>
      </section>
    </div>
  );
}
