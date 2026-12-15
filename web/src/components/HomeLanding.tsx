import { motion } from 'motion/react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  Image as ImageIcon,
  KeyRound,
  Layers,
  MessageCircleQuestion,
  PlayCircle,
  Sparkles,
  Target,
  Video,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { MathFormula } from '@/components/MathText';

const ROADMAP_STEPS = [
  {
    step: '01',
    icon: KeyRound,
    title: 'Đăng nhập nhanh',
    desc: 'Dùng Mã học sinh (HS001...) và Mật khẩu do giáo viên cấp, không cần Gmail.',
  },
  {
    step: '02',
    icon: Layers,
    title: 'Chọn đúng lộ trình',
    desc: 'Chọn Khối lớp → Chương → Bài học → Chủ đề kiến thức cần ôn tập.',
  },
  {
    step: '03',
    icon: PlayCircle,
    title: 'Xem Video + Infographic',
    desc: 'Vừa xem video 16:9 sắc nét, vừa đối chiếu Infographic tóm tắt song song ngay bên cạnh.',
  },
  {
    step: '04',
    icon: CheckCircle2,
    title: 'Hỏi bài 1–1 cùng Thầy',
    desc: 'Chụp ảnh bài tập gửi qua bong bóng chat riêng tư, thầy phản hồi trực tiếp.',
  },
];

const PROGRAM_TRACKS = [
  {
    badge: 'Chuẩn SGK • KNTT',
    title: 'Toán THCS Lớp 6 – 7 – 8 – 9',
    desc: 'Đầy đủ hệ thống chương, bài học theo sách Kết nối tri thức kèm hơn 160 Infographic tóm tắt trực quan.',
    formula: '\\frac{a}{b} = \\frac{c}{d} \\Rightarrow ad = bc',
    icon: BookOpen,
    gradient: 'from-teal-600 to-emerald-600',
    ring: 'hover:border-teal-300 dark:hover:border-teal-700',
  },
  {
    badge: 'Chuyên sâu • Bồi dưỡng',
    title: 'Toán Nâng cao 6 – 7 – 8 – 9',
    desc: 'Hệ thống chuyên đề nâng cao chọn lọc, phát triển tư duy giải toán khó và luyện thi học sinh giỏi.',
    formula: 'a^2 + b^2 \\ge 2ab',
    icon: Award,
    gradient: 'from-amber-500 to-orange-600',
    ring: 'hover:border-amber-300 dark:hover:border-amber-700',
  },
  {
    badge: 'Mục tiêu lớp 10',
    title: 'Lớp Ôn thi vào 10',
    desc: 'Tổng ôn trọng tâm theo chuyên đề thi tuyển sinh vào lớp 10 THPT, cô đọng phương pháp giải nhanh.',
    formula: 'x_{1,2} = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}',
    icon: Target,
    gradient: 'from-rose-600 to-pink-600',
    ring: 'hover:border-rose-300 dark:hover:border-rose-700',
  },
];

export function HomeLanding({
  onGoStudent,
  onGoAdmin,
}: {
  onGoStudent: () => void;
  onGoAdmin: () => void;
}) {
  return (
    <div className="space-y-8">
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="relative overflow-hidden rounded-3xl bg-teal-950 bg-gradient-to-br from-[#06292B] via-[#0B4A4A] to-[#0F172A] p-7 text-white shadow-xl shadow-teal-950/15 sm:p-11"
      >
        <div aria-hidden="true" className="math-grid-bg pointer-events-none absolute inset-0" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-teal-400/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-amber-400/15 blur-3xl"
        />

        <div className="relative grid items-center gap-8 md:grid-cols-[1.45fr_1fr]">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-teal-400/30 bg-teal-500/15 px-3.5 py-1 text-xs font-semibold text-teal-200">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" /> HỆ THỐNG HỌC TOÁN THÔNG MINH
            </div>
            <h1 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem]">
              Học Toán bài bản.
              <br />
              <span className="bg-gradient-to-r from-teal-300 to-emerald-200 bg-clip-text text-transparent">
                Hiểu sâu từng chủ đề.
              </span>
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-teal-100/90 sm:text-base">
              Thư viện video lý thuyết kết hợp Infographic tóm tắt trực quan và bong bóng chat hỏi bài 1–1 do giáo viên
              trực tiếp biên soạn, học mượt mà trên cả máy tính lẫn điện thoại.
            </p>
            <div className="mt-5 flex flex-wrap gap-2 text-xs font-medium text-teal-100/90">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 backdrop-blur-xs">
                <Video className="h-3.5 w-3.5 text-teal-300" /> Video 16:9 sắc nét
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 backdrop-blur-xs">
                <ImageIcon className="h-3.5 w-3.5 text-amber-300" /> Infographic song song
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 backdrop-blur-xs">
                <MessageCircleQuestion className="h-3.5 w-3.5 text-emerald-300" /> Hỏi đáp 1–1 có ảnh
              </span>
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button
                size="lg"
                className="rounded-xl bg-white font-bold text-teal-950 shadow-lg shadow-black/15 hover:bg-teal-50"
                onClick={onGoStudent}
              >
                Đăng nhập Học sinh <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-xl border-teal-300/40 bg-teal-950/40 text-white hover:bg-white/15 hover:text-white"
                onClick={onGoAdmin}
              >
                <GraduationCap className="mr-2 h-4 w-4" /> Khu vực Giáo viên
              </Button>
            </div>
          </div>

          <div className="rounded-2xl border border-white/15 bg-white/10 p-6 text-center shadow-xl backdrop-blur-md">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-200">
              Kiến thức trọng tâm
            </div>
            <div className="mt-5 text-2xl font-semibold text-white sm:text-3xl">
              <MathFormula tex="\sqrt{a^2} = |a|" />
            </div>
            <div className="mt-3 text-lg text-teal-100">
              <MathFormula tex="\Delta = b^2 - 4ac" />
            </div>
            <div className="mt-3 text-base text-teal-200/95">
              <MathFormula tex="x_{1,2} = \frac{-b \pm \sqrt{\Delta}}{2a}" />
            </div>
            <div className="mt-5 border-t border-white/15 pt-3 text-xs text-teal-100/90">
              Xem video bài giảng song song Infographic tóm tắt công thức
            </div>
          </div>
        </div>
      </motion.section>

      {/* Curriculum Showcase */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">
              Chương trình học
            </span>
            <h2 className="mt-0.5 text-xl font-bold text-slate-900 dark:text-slate-100">
              Hệ thống khóa học phân tầng rõ ràng
            </h2>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="border-teal-200 text-teal-700 hover:bg-teal-50 dark:border-teal-800 dark:text-teal-300 dark:hover:bg-teal-950"
            onClick={onGoStudent}
          >
            Vào lớp học của em <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {PROGRAM_TRACKS.map((track) => {
            const Icon = track.icon;
            return (
              <Card
                key={track.title}
                onClick={onGoStudent}
                className={`group cursor-pointer overflow-hidden border-[#D9E7E4] bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg dark:border-[#173B3B] dark:bg-[#0B2223] ${track.ring}`}
              >
                <div className={`relative bg-gradient-to-br ${track.gradient} p-4 text-white`}>
                  <div className="math-grid-bg pointer-events-none absolute inset-0 opacity-60" />
                  <div className="relative flex items-center justify-between gap-2">
                    <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-semibold backdrop-blur-xs">
                      {track.badge}
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/20">
                      <Icon className="h-4 w-4" />
                    </span>
                  </div>
                  <div className="relative mt-4 text-center text-base font-medium text-white/95">
                    <MathFormula tex={track.formula} />
                  </div>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-bold text-slate-900 transition-colors group-hover:text-teal-700 dark:text-slate-100 dark:group-hover:text-teal-300">
                    {track.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {track.desc}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Key Highlights */}
      <section className="grid gap-4 sm:grid-cols-3">
        <Card className="border-[#D9E7E4] bg-white transition-all hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-md dark:border-[#173B3B] dark:bg-[#0B2223] dark:hover:border-teal-700">
          <CardContent className="flex items-start gap-3.5 p-5">
            <div className="rounded-xl bg-teal-50 p-2.5 text-teal-600 ring-1 ring-teal-100 dark:bg-teal-950 dark:text-teal-300 dark:ring-teal-800">
              <Video className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-bold text-slate-900 dark:text-slate-100">Video 16:9 mượt mà</h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                Học trực tiếp trên web, tự lưu tiến độ đã xem, có chế độ rạp chiếu tập trung tối đa.
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-[#D9E7E4] bg-white transition-all hover:-translate-y-0.5 hover:border-amber-300 hover:shadow-md dark:border-[#173B3B] dark:bg-[#0B2223] dark:hover:border-amber-700">
          <CardContent className="flex items-start gap-3.5 p-5">
            <div className="rounded-xl bg-amber-50 p-2.5 text-amber-600 ring-1 ring-amber-100 dark:bg-amber-950 dark:text-amber-300 dark:ring-amber-800">
              <ImageIcon className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-bold text-slate-900 dark:text-slate-100">Infographic tóm tắt bài học</h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                Xem song song ngay bên cạnh video, phóng to thu nhỏ sắc nét và tải về ôn tập dễ dàng.
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-[#D9E7E4] bg-white transition-all hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md dark:border-[#173B3B] dark:bg-[#0B2223] dark:hover:border-emerald-700">
          <CardContent className="flex items-start gap-3.5 p-5">
            <div className="rounded-xl bg-emerald-50 p-2.5 text-emerald-600 ring-1 ring-emerald-100 dark:bg-emerald-950 dark:text-emerald-300 dark:ring-emerald-800">
              <MessageCircleQuestion className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-bold text-slate-900 dark:text-slate-100">Hỏi đáp 1–1 &amp; Không cần Gmail</h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                Đăng nhập nhanh bằng mã học sinh (HS001...), gửi ảnh bài tập riêng cho thầy qua bong bóng chat.
              </p>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* 4-step Roadmap */}
      <section className="rounded-2xl border border-[#D9E7E4] bg-white p-6 shadow-sm dark:border-[#173B3B] dark:bg-[#0B2223] sm:p-8">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">
              Hướng dẫn sử dụng
            </span>
            <h2 className="mt-1 text-xl font-bold text-slate-900 dark:text-slate-100">
              Lộ trình tự học hiệu quả trong 4 bước
            </h2>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="border-teal-200 text-teal-700 hover:bg-teal-50 dark:border-teal-800 dark:text-teal-300 dark:hover:bg-teal-950"
            onClick={onGoStudent}
          >
            Bắt đầu học ngay <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
          </Button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ROADMAP_STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="relative rounded-xl border border-slate-100 bg-[#F6FAF9] p-4 transition-all hover:border-teal-200 hover:bg-teal-50/50 dark:border-[#173B3B] dark:bg-[#061213]/60 dark:hover:border-teal-700"
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-teal-500 to-emerald-600 text-white shadow-sm">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="font-mono text-xs font-bold text-teal-700/60 dark:text-teal-400/70">
                    BƯỚC {item.step}
                  </span>
                </div>
                <h3 className="font-bold text-slate-900 dark:text-slate-100">{item.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
