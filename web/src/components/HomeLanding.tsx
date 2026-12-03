import { motion } from 'motion/react';
import { ArrowRight, BookOpen, GraduationCap, ShieldCheck, Video } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { MathFormula } from '@/components/MathText';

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
        className="grid items-center gap-8 rounded-2xl bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 p-7 text-white shadow-lg sm:p-12 md:grid-cols-[1.45fr_1fr]"
      >
        <div>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-blue-200">
            <GraduationCap className="h-4 w-4" /> THƯ VIỆN VIDEO LÝ THUYẾT TOÁN HỌC
          </div>
          <h1 className="text-3xl font-bold leading-tight sm:text-4xl">
            Học Toán bài bản.
            <br />
            Theo từng chủ đề kiến thức.
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-blue-100 sm:text-base">
            Hệ thống video lý thuyết do giáo viên trực tiếp thiết kế theo cấu trúc Khối lớp → Chương → Bài học → Chủ đề,
            giúp học sinh xem lại bài giảng mọi lúc trên máy tính và điện thoại.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button size="lg" className="bg-white font-semibold text-slate-900 hover:bg-blue-50" onClick={onGoStudent}>
              Đăng nhập Học sinh <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
              onClick={onGoAdmin}
            >
              Khu vực Giáo viên
            </Button>
          </div>
        </div>

        <div className="rounded-xl border border-white/15 bg-white/10 p-6 text-center backdrop-blur-sm">
          <div className="text-xs font-semibold uppercase tracking-wider text-blue-200">Kiến thức trọng tâm</div>
          <div className="mt-4 text-2xl font-semibold text-white sm:text-3xl">
            <MathFormula tex="\sqrt{a^2} = |a|" />
          </div>
          <div className="mt-3 text-lg text-blue-100">
            <MathFormula tex="\Delta = b^2 - 4ac" />
          </div>
          <div className="mt-4 text-xs text-blue-200">Mỗi chủ đề gồm nhiều video minh họa trực quan</div>
        </div>
      </motion.section>

      <section className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="flex items-start gap-3 p-5">
            <div className="rounded-lg bg-blue-50 p-2.5 text-blue-600"><BookOpen className="h-5 w-5" /></div>
            <div>
              <h2 className="font-bold text-slate-900">Theo đúng lộ trình lớp</h2>
              <p className="mt-1 text-xs text-slate-500">Học sinh chỉ xem các khóa học được giáo viên phân quyền, sắp xếp mạch lạc.</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-start gap-3 p-5">
            <div className="rounded-lg bg-emerald-50 p-2.5 text-emerald-600"><Video className="h-5 w-5" /></div>
            <div>
              <h2 className="font-bold text-slate-900">Video 16:9 mượt mà</h2>
              <p className="mt-1 text-xs text-slate-500">Lưu trữ an toàn trên Google Drive, phát trực tiếp trên mọi thiết bị di động.</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-start gap-3 p-5">
            <div className="rounded-lg bg-slate-100 p-2.5 text-slate-700"><ShieldCheck className="h-5 w-5" /></div>
            <div>
              <h2 className="font-bold text-slate-900">Không cần Gmail học sinh</h2>
              <p className="mt-1 text-xs text-slate-500">Đăng nhập nhanh bằng Mã học sinh (HS001...) và mã truy cập do giáo viên cấp.</p>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
