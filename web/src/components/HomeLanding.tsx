import { motion } from 'motion/react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  KeyRound,
  Layers,
  PlayCircle,
  ShieldCheck,
  Sparkles,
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
    title: 'Xem video lý thuyết',
    desc: 'Trình phát 16:9 sắc nét, có chế độ rạp chiếu tập trung tối đa.',
  },
  {
    step: '04',
    icon: CheckCircle2,
    title: 'Theo dõi tiến độ',
    desc: 'Tự đánh dấu bài đã xem và tiếp tục ngay tại video đang học dở.',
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
        className="relative overflow-hidden rounded-2xl bg-teal-950 bg-gradient-to-br from-teal-950 via-teal-900 to-slate-900 p-7 text-white shadow-xl shadow-teal-950/15 sm:p-12"
      >
        <div aria-hidden="true" className="math-grid-bg pointer-events-none absolute inset-0" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-teal-400/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-amber-400/10 blur-3xl"
        />

        <div className="relative grid items-center gap-8 md:grid-cols-[1.45fr_1fr]">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-teal-400/30 bg-teal-500/15 px-3.5 py-1 text-xs font-semibold text-teal-200">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" /> THƯ VIỆN VIDEO LÝ THUYẾT TOÁN HỌC
            </div>
            <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[2.65rem]">
              Học Toán bài bản.
              <br />
              <span className="text-teal-300">Theo từng chủ đề kiến thức.</span>
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-teal-100/90 sm:text-base">
              Hệ thống video lý thuyết do giáo viên trực tiếp biên soạn theo cấu trúc Khối lớp → Chương → Bài học → Chủ
              đề, giúp học sinh xem lại bài giảng mọi lúc trên máy tính và điện thoại.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button
                size="lg"
                className="bg-white font-semibold text-teal-950 shadow-md hover:bg-teal-50"
                onClick={onGoStudent}
              >
                Đăng nhập Học sinh <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-teal-300/40 bg-teal-950/40 text-white hover:bg-white/10 hover:text-white"
                onClick={onGoAdmin}
              >
                <GraduationCap className="mr-2 h-4 w-4" /> Khu vực Giáo viên
              </Button>
            </div>
          </div>

          <div className="rounded-2xl border border-white/15 bg-white/10 p-6 text-center shadow-lg backdrop-blur-md">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-amber-200">
              Kiến thức trọng tâm
            </div>
            <div className="mt-5 text-2xl font-semibold text-white sm:text-3xl">
              <MathFormula tex="\sqrt{a^2} = |a|" />
            </div>
            <div className="mt-3 text-lg text-teal-100">
              <MathFormula tex="\Delta = b^2 - 4ac" />
            </div>
            <div className="mt-3 text-base text-teal-200/90">
              <MathFormula tex="x_{1,2} = \frac{-b \pm \sqrt{\Delta}}{2a}" />
            </div>
            <div className="mt-5 border-t border-white/10 pt-3 text-xs text-teal-200/90">
              Mỗi chủ đề gồm nhiều video minh họa trực quan, dễ hiểu
            </div>
          </div>
        </div>
      </motion.section>

      <section className="grid gap-4 sm:grid-cols-3">
        <Card className="border-slate-200/90 transition-all hover:-translate-y-0.5 hover:border-teal-200 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-teal-800">
          <CardContent className="flex items-start gap-3.5 p-5">
            <div className="rounded-xl bg-teal-50 p-2.5 text-teal-600 ring-1 ring-teal-100 dark:bg-teal-950 dark:text-teal-300 dark:ring-teal-800">
              <BookOpen className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-bold text-slate-900 dark:text-slate-100">Theo đúng lộ trình lớp</h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                Học sinh chỉ xem các khóa học được giáo viên phân quyền, sắp xếp mạch lạc từng chương, từng bài.
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-200/90 transition-all hover:-translate-y-0.5 hover:border-teal-200 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-teal-800">
          <CardContent className="flex items-start gap-3.5 p-5">
            <div className="rounded-xl bg-emerald-50 p-2.5 text-emerald-600 ring-1 ring-emerald-100 dark:bg-emerald-950 dark:text-emerald-300 dark:ring-emerald-800">
              <Video className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-bold text-slate-900 dark:text-slate-100">Video 16:9 mượt mà</h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                Lưu trữ an toàn trên Google Drive, hỗ trợ chế độ rạp chiếu và xem tốt trên mọi thiết bị di động.
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-200/90 transition-all hover:-translate-y-0.5 hover:border-teal-200 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-teal-800">
          <CardContent className="flex items-start gap-3.5 p-5">
            <div className="rounded-xl bg-amber-50 p-2.5 text-amber-600 ring-1 ring-amber-100 dark:bg-amber-950 dark:text-amber-300 dark:ring-amber-800">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-bold text-slate-900 dark:text-slate-100">Không cần Gmail học sinh</h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                Đăng nhập nhanh bằng Mã học sinh (HS001...) và mật khẩu do giáo viên trực tiếp cấp phát.
              </p>
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="rounded-2xl border border-teal-100 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-teal-600 dark:text-teal-400">Hướng dẫn sử dụng</span>
            <h2 className="mt-1 text-xl font-bold text-slate-900 dark:text-slate-100">Lộ trình tự học hiệu quả trong 4 bước</h2>
          </div>
          <Button variant="outline" size="sm" className="border-teal-200 text-teal-700 hover:bg-teal-50 dark:border-teal-800 dark:text-teal-300 dark:hover:bg-teal-950" onClick={onGoStudent}>
            Bắt đầu học ngay <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
          </Button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ROADMAP_STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="relative rounded-xl border border-slate-100 bg-slate-50/70 p-4 transition-colors hover:border-teal-200 hover:bg-teal-50/40 dark:border-slate-800 dark:bg-slate-950/60 dark:hover:border-teal-800"
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-600 text-white shadow-sm">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="font-mono text-xs font-bold text-teal-700/60 dark:text-teal-400/70">BƯỚC {item.step}</span>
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
