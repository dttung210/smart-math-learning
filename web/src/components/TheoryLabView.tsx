import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookCheck,
  Brain,
  CheckCircle2,
  Loader2,
  Play,
  RotateCcw,
  RotateCw,
  Sparkles,
  Video,
  X,
} from 'lucide-react';
import { RichMathText } from '@/components/MathText';
import { Button } from '@/components/ui/button';
import { GlowPillButton, MagicGlassCard, VisionProgressRing, VisionTabBanner } from '@/components/ui/nexus-primitives';
import { apiRequest } from '@/lib/api';
import { cn } from '@/lib/utils';

interface TheoryChapterSummary {
  id: string;
  title: string;
  flashcardCount: number;
  theoryQCount: number;
  totalPool: number;
  videoCount: number;
  lastResult: {
    score: number;
    total: number;
    pct: number;
    passed: boolean;
    wrongCount: number;
    updatedAt: string;
  } | null;
}

interface TheoryCourseGroup {
  id: string;
  title: string;
  chapters: TheoryChapterSummary[];
}

interface TheoryQuizQuestion {
  id: string;
  prompt: string;
  image_url?: string;
  options: Array<{ key: string; text: string }>;
  correctKey: string;
  explanation: string;
  cardFront: string;
  cardBack: string;
  unitId?: string;
  unitTitle?: string;
}

interface RecommendedVideo {
  video_id: string;
  video_title: string;
  lesson_title: string;
  topic_title: string;
  unit_title?: string;
  lesson_pct?: number | null;
  wrong_in_lesson?: number;
  watched: boolean;
  reason: string;
}

interface LessonBreakdownItem {
  unit_id: string;
  unit_title: string;
  correct: number;
  total: number;
  wrong: number;
  pct: number;
  status: 'weak' | 'review' | 'mastered';
  videos: Array<{
    video_id: string;
    video_title: string;
    lesson_title: string;
    topic_title: string;
    watched: boolean;
  }>;
}

interface WrongTheoryItem {
  id: string;
  prompt: string;
  chosenKey: string;
  correctKey: string;
  explanation: string;
  cardFront: string;
  cardBack: string;
  unitId?: string;
  unitTitle?: string;
}

interface SubmitResult {
  score: number;
  total: number;
  pct: number;
  prevPct?: number | null;
  deltaPct?: number;
  improvementXp?: number;
  passed: boolean;
  lessonBreakdown?: LessonBreakdownItem[];
  wrongItems: WrongTheoryItem[];
  recommendedVideos: RecommendedVideo[];
}

const LESSON_STATUS_META: Record<
  LessonBreakdownItem['status'],
  { label: string; badgeClass: string; barClass: string; cardClass: string; pctClass: string }
> = {
  weak: {
    label: 'Hổng kiến thức — Cần học lại',
    badgeClass: 'bg-gradient-to-r from-rose-600 to-pink-600 text-white shadow-[0_0_12px_rgba(244,63,94,0.45)]',
    barClass: 'bg-gradient-to-r from-rose-500 via-pink-500 to-orange-400 shadow-[0_0_10px_rgba(244,63,94,0.6)]',
    cardClass:
      'border-2 border-rose-400/85 bg-rose-50/85 shadow-[0_0_18px_rgba(244,63,94,0.14)] dark:border-rose-500/60 dark:bg-[#190a12]/90 dark:shadow-[0_0_22px_rgba(244,63,94,0.22)] hover:border-rose-400 hover:shadow-[0_0_24px_rgba(244,63,94,0.28)] dark:hover:border-rose-400/85',
    pctClass: 'text-rose-700 dark:text-rose-300',
  },
  review: {
    label: 'Cần ôn thêm',
    badgeClass: 'bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 shadow-[0_0_12px_rgba(245,158,11,0.45)]',
    barClass: 'bg-gradient-to-r from-amber-400 via-yellow-400 to-orange-400 shadow-[0_0_10px_rgba(245,158,11,0.55)]',
    cardClass:
      'border-2 border-amber-400/85 bg-amber-50/85 shadow-[0_0_18px_rgba(245,158,11,0.14)] dark:border-amber-500/60 dark:bg-[#181206]/90 dark:shadow-[0_0_22px_rgba(245,158,11,0.22)] hover:border-amber-400 hover:shadow-[0_0_24px_rgba(245,158,11,0.28)] dark:hover:border-amber-400/85',
    pctClass: 'text-amber-800 dark:text-amber-300',
  },
  mastered: {
    label: 'Vững kiến thức',
    badgeClass: 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-[0_0_12px_rgba(16,185,129,0.45)]',
    barClass: 'bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-400 shadow-[0_0_10px_rgba(16,185,129,0.55)]',
    cardClass:
      'border-2 border-emerald-400/85 bg-emerald-50/80 shadow-[0_0_18px_rgba(16,185,129,0.14)] dark:border-emerald-500/60 dark:bg-[#061812]/90 dark:shadow-[0_0_22px_rgba(16,185,129,0.22)] hover:border-emerald-400 hover:shadow-[0_0_24px_rgba(16,185,129,0.28)] dark:hover:border-emerald-400/85',
    pctClass: 'text-emerald-700 dark:text-emerald-300',
  },
};

function resolveLessonStatus(item: LessonBreakdownItem): LessonBreakdownItem['status'] {
  if (typeof item.pct === 'number') {
    if (item.pct >= 80) return 'mastered';
    if (item.pct >= 50) return 'review';
    return 'weak';
  }
  return item.status;
}

export function TheoryLabView({
  onWatchVideo,
  onGoStudent,
}: {
  onWatchVideo: (videoId: string, context?: { lessonTitle: string; chapterTitle: string }) => void;
  onGoStudent: () => void;
}) {
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [courses, setCourses] = useState<TheoryCourseGroup[]>([]);
  const [selectedCourseId, setSelectedCourseId] = useState<string>('');
  const [quizCount, setQuizCount] = useState<20 | 25 | 30>(20);

  // Active quiz state
  const [quizLoading, setQuizLoading] = useState(false);
  const [activeChapter, setActiveChapter] = useState<{ id: string; title: string; course_title: string } | null>(null);
  const [questions, setQuestions] = useState<TheoryQuizQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<SubmitResult | null>(null);
  const [flippedMap, setFlippedMap] = useState<Record<string, boolean>>({});
  const [zoomImageUrl, setZoomImageUrl] = useState<string | null>(null);
  const [showGuideModal, setShowGuideModal] = useState(false);

  async function loadChapters() {
    setLoading(true);
    setErrorMsg('');
    try {
      const res = await apiRequest<{ ok: true; courses: TheoryCourseGroup[] }>('/api/theory-lab/chapters');
      const list = res.courses || [];
      setCourses(list);
      if (list.length > 0 && !list.some((c) => c.id === selectedCourseId)) {
        setSelectedCourseId(list[0].id);
      }
    } catch (err: any) {
      setErrorMsg(err?.message || 'Không tải được Phòng Lý Thuyết.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadChapters();
  }, []);

  // Escape closes Zoom Lightbox Modal or 4-Step Study Guide Modal
  useEffect(() => {
    if (!zoomImageUrl && !showGuideModal) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        if (zoomImageUrl) {
          setZoomImageUrl(null);
        } else if (showGuideModal) {
          setShowGuideModal(false);
        }
      }
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [zoomImageUrl, showGuideModal]);

  // Keyboard shortcuts for Focus Quiz Studio: 1-4 / A-D to answer, Left/Right arrows to navigate
  // Disabled when zoom/guide modal is open or an input/textarea/select is focused
  useEffect(() => {
    if (!activeChapter || questions.length === 0 || result || zoomImageUrl || showGuideModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target?.isContentEditable) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const safeIdx = Math.min(currentIdx, questions.length - 1);
      const q = questions[safeIdx];
      if (!q) return;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        setCurrentIdx((i) => Math.min(questions.length - 1, i + 1));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setCurrentIdx((i) => Math.max(0, i - 1));
      } else {
        const keyMap: Record<string, number> = { '1': 0, '2': 1, '3': 2, '4': 3, a: 0, b: 1, c: 2, d: 3 };
        const optIdx = keyMap[e.key.toLowerCase()];
        if (optIdx !== undefined && q.options[optIdx]) {
          e.preventDefault();
          setAnswers((prev) => ({ ...prev, [q.id]: q.options[optIdx].key }));
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeChapter, questions, currentIdx, result, zoomImageUrl, showGuideModal]);

  async function startChapterQuiz(chapterId: string) {
    setQuizLoading(true);
    setErrorMsg('');
    setResult(null);
    setAnswers({});
    setCurrentIdx(0);
    setFlippedMap({});
    setZoomImageUrl(null);
    try {
      const res = await apiRequest<{
        ok: true;
        chapter: { id: string; title: string; course_title: string };
        questions: TheoryQuizQuestion[];
      }>(`/api/theory-lab/quiz?chapterId=${encodeURIComponent(chapterId)}&count=${quizCount}`);
      setActiveChapter(res.chapter);
      setQuestions(res.questions || []);
    } catch (err: any) {
      setErrorMsg(err?.message || 'Không thể tải bài kiểm tra lý thuyết.');
    } finally {
      setQuizLoading(false);
    }
  }

  async function handleSubmitQuiz() {
    if (!activeChapter || questions.length === 0 || submitting) return;
    setSubmitting(true);
    setErrorMsg('');
    try {
      const payload = {
        chapterId: activeChapter.id,
        answers: questions.map((q) => ({
          id: q.id,
          prompt: q.prompt,
          cardFront: q.cardFront,
          cardBack: q.cardBack,
          unitId: q.unitId || '',
          unitTitle: q.unitTitle || '',
          chosenKey: answers[q.id] || '',
          correctKey: q.correctKey,
          explanation: q.explanation,
        })),
      };
      const res = await apiRequest<SubmitResult & { ok: true }>('/api/theory-lab/submit', 'POST', payload);
      setResult(res);
      void loadChapters();
    } catch (err: any) {
      setErrorMsg(err?.message || 'Không nộp được bài kiểm tra.');
    } finally {
      setSubmitting(false);
    }
  }

  const currentCourse = courses.find((c) => c.id === selectedCourseId) || courses[0] || null;
  const answeredCount = questions.filter((q) => Boolean(answers[q.id])).length;

  // =========================================================================
  // MÀN HÌNH 3: PHIẾU CHẨN ĐOÁN & ĐỀ XUẤT VIDEO HỌC LẠI
  // =========================================================================
  if (activeChapter && result) {
    return (
      <div className="mx-auto max-w-5xl space-y-6 overflow-x-clip pb-8">
        <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4">
          <button
            type="button"
            onClick={() => {
              setActiveChapter(null);
              setResult(null);
            }}
            className="nexus-glass inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold text-foreground transition hover:border-primary"
          >
            <ArrowLeft className="h-4 w-4" /> Về Bản đồ Chương Lý thuyết
          </button>
          <GlowPillButton
            variant="primary"
            onClick={() => void startChapterQuiz(activeChapter.id)}
            className="h-10 shrink-0 px-5 text-xs"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Kiểm tra lại Chương này
          </GlowPillButton>
        </div>

        {/* Summary Diagnostic Card — Gaming Arena Neon */}
        <MagicGlassCard
          tone={result.passed ? 'emerald' : 'amber'}
          className={cn(
            'bg-white/95 p-6 dark:bg-[#070b14]/90 sm:p-8',
            result.passed
              ? 'border-2 border-emerald-400/80 shadow-[0_0_26px_rgba(16,185,129,0.2)] dark:border-emerald-500/60 dark:shadow-[0_0_30px_rgba(16,185,129,0.28)]'
              : 'border-2 border-amber-400/80 shadow-[0_0_26px_rgba(245,158,11,0.2)] dark:border-amber-500/60 dark:shadow-[0_0_30px_rgba(245,158,11,0.28)]'
          )}
        >
          <div className="grid items-center gap-6 md:grid-cols-12">
            <div className="flex flex-col items-center justify-center md:col-span-4">
              <VisionProgressRing
                percent={result.pct}
                size={132}
                strokeWidth={10}
                tone={result.passed ? 'emerald' : 'amber'}
                label={`${result.pct}%`}
                sublabel={`${result.score}/${result.total} câu`}
              />
            </div>
            <div className="space-y-3 md:col-span-8">
              <span
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-extrabold',
                  result.passed
                    ? 'bg-gradient-to-r from-emerald-600 to-teal-500 text-white shadow-[0_0_14px_rgba(16,185,129,0.45)]'
                    : 'bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 shadow-[0_0_14px_rgba(245,158,11,0.45)]'
                )}
              >
                {result.passed ? (
                  <>
                    <CheckCircle2 className="h-4 w-4" /> Đã vững Lý thuyết Chương!
                  </>
                ) : (
                  <>
                    <AlertTriangle className="h-4 w-4" /> Phát hiện {result.wrongItems.length} lỗ hổng lý thuyết cần củng cố
                  </>
                )}
              </span>
              <h2 className="text-xl font-extrabold text-foreground sm:text-2xl">
                Chẩn đoán: {activeChapter.title}
              </h2>
              {result.prevPct !== null && result.prevPct !== undefined && (
                <div
                  className={cn(
                    'inline-flex flex-wrap items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-extrabold',
                    (result.deltaPct || 0) > 0
                      ? 'bg-emerald-500/15 text-emerald-800 ring-1 ring-emerald-500/35 dark:text-emerald-200'
                      : result.deltaPct === 0
                        ? 'bg-muted text-foreground ring-1 ring-border'
                        : 'bg-amber-500/15 text-amber-800 ring-1 ring-amber-500/35 dark:text-amber-200'
                  )}
                >
                  {(result.deltaPct || 0) > 0
                    ? `Tiến bộ +${result.deltaPct}% so với lần trước (${result.prevPct}% → ${result.pct}%)${result.improvementXp ? ` • +${result.improvementXp} XP thưởng` : ''}`
                    : result.deltaPct === 0
                      ? `Giữ vững mức ${result.pct}% so với lần trước`
                      : `Lần trước: ${result.prevPct}% → Lần này: ${result.pct}% (${result.deltaPct}%)`}
                </div>
              )}
              <p className="text-sm leading-relaxed text-muted-foreground">
                {result.passed
                  ? 'Tuyệt vời! Em đã nắm chắc phần lớn định lí và công thức cốt lõi của chương. Em có thể xem nhanh bản đồ từng bài và video củng cố bên dưới hoặc chuyển sang Chinh phục Kho Game 4 Ải!'
                  : 'Hệ thống đã phân tích chính xác tỉ lệ đúng theo từng Bài học / Chuyên đề bên dưới (xếp từ Bài hổng nhất lên đầu) để em bấm xem lại đúng Video đang thiếu!'}
              </p>
            </div>
          </div>
        </MagicGlassCard>

        {/* BẢN ĐỒ THÀNH THẠO THEO TỪNG BÀI HỌC (ĐỎ / VÀNG / XANH) */}
        {result.lessonBreakdown && result.lessonBreakdown.length > 0 && (
          <MagicGlassCard
            tone="indigo"
            className="border-2 border-indigo-400/75 bg-white/95 p-5 shadow-[0_0_24px_rgba(99,102,241,0.16)] dark:border-indigo-500/55 dark:bg-[#070b14]/90 dark:shadow-[0_0_28px_rgba(99,102,241,0.24)] sm:p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 pb-4 dark:border-slate-700/80 sm:gap-4">
              <div className="min-w-0 flex-1">
                <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-50 sm:text-lg">
                  Bản Đồ Lỗ Hổng Từng Bài Học / Chuyên Đề
                </h3>
                <p className="mt-0.5 text-xs font-medium text-slate-600 dark:text-slate-300">
                  Xếp từ phần kiến thức yếu nhất lên đầu — Đỏ (&lt; 50%: Hổng kiến thức) • Vàng (50–79%: Cần ôn thêm) • Xanh (≥ 80%: Vững kiến thức)
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap items-center gap-1.5 text-[10px] font-extrabold">
                <span className="rounded-full bg-rose-600 px-2.5 py-0.5 text-white shadow-[0_0_10px_rgba(244,63,94,0.4)]">&lt; 50%</span>
                <span className="rounded-full bg-amber-500 px-2.5 py-0.5 text-slate-950 shadow-[0_0_10px_rgba(245,158,11,0.4)]">50–79%</span>
                <span className="rounded-full bg-emerald-600 px-2.5 py-0.5 text-white shadow-[0_0_10px_rgba(16,185,129,0.4)]">≥ 80%</span>
              </div>
            </div>

            <div className="mt-4 space-y-4">
              {result.lessonBreakdown.map((item) => {
                const level = resolveLessonStatus(item);
                const meta = LESSON_STATUS_META[level];
                const primaryVideo = item.videos[0] || null;
                return (
                  <div
                    key={item.unit_id}
                    className={cn(
                      'flex flex-col justify-between gap-4 rounded-2xl p-4 transition-all hover:-translate-y-0.5 sm:flex-row sm:items-center sm:p-5',
                      meta.cardClass
                    )}
                  >
                    <div className="min-w-0 flex-1 space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className={cn('rounded-full px-3 py-0.5 text-[11px] font-extrabold', meta.badgeClass)}>
                          {meta.label}
                        </span>
                        <span className={cn('text-xs font-black tabular-nums', meta.pctClass)}>
                          {item.correct}/{item.total} câu đúng • {item.pct}%
                        </span>
                      </div>
                      <h4 className="font-display text-sm font-extrabold text-slate-900 dark:text-slate-50 sm:text-base">
                        {item.unit_title}
                      </h4>
                      <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200/90 ring-1 ring-slate-300/60 dark:bg-slate-900/90 dark:ring-white/10">
                        <div
                          className={cn('h-full rounded-full transition-all duration-500', meta.barClass)}
                          style={{ width: `${Math.max(4, Math.min(100, item.pct))}%` }}
                        />
                      </div>
                    </div>

                    {primaryVideo && level !== 'mastered' && (
                      <button
                        type="button"
                        onClick={() =>
                          onWatchVideo(primaryVideo.video_id, {
                            lessonTitle: item.unit_title,
                            chapterTitle: activeChapter.title,
                          })
                        }
                        className={cn(
                          'inline-flex h-11 shrink-0 items-center justify-center gap-1.5 rounded-xl px-4 text-xs font-extrabold transition-all active:translate-y-[1px]',
                          level === 'weak'
                            ? 'bg-gradient-to-r from-rose-600 to-pink-600 text-white shadow-[0_3px_0_rgba(136,19,55,0.85),0_0_14px_rgba(244,63,94,0.35)] hover:brightness-110 active:shadow-[0_1px_0_rgba(136,19,55,0.85)]'
                            : 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-[0_3px_0_rgba(76,29,149,0.85),0_0_14px_rgba(139,92,246,0.35)] hover:brightness-110 active:shadow-[0_1px_0_rgba(76,29,149,0.85)]'
                        )}
                      >
                        <Play className="h-3.5 w-3.5 fill-current" /> Xem ngay Video bài này
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </MagicGlassCard>
        )}

        {/* ĐỀ XUẤT VIDEO HỌC LẠI LIÊN QUAN */}
        <MagicGlassCard
          tone="cyan"
          className="border-2 border-cyan-400/75 bg-white/95 p-5 shadow-[0_0_24px_rgba(6,182,212,0.16)] dark:border-cyan-500/55 dark:bg-[#070b14]/90 dark:shadow-[0_0_28px_rgba(6,182,212,0.22)] sm:p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/70 pb-3">
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-sky-600 text-white shadow-[0_0_14px_rgba(6,182,212,0.5)]">
                <Video className="h-4 w-4" />
              </span>
              <div>
                <h3 className="text-base font-extrabold text-foreground sm:text-lg">
                  Video Bài Giảng Đề Xuất Học Lại
                </h3>
                <p className="text-xs text-muted-foreground">
                  Tự động chọn từ chính chương {activeChapter.title} dựa trên các câu lý thuyết em vừa làm
                </p>
              </div>
            </div>
          </div>

          {result.recommendedVideos.length === 0 ? (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card/70 p-4 text-xs font-semibold text-muted-foreground">
              <span>Chương này hiện chưa có video xuất bản riêng. Em hãy ôn nhanh bằng thẻ lật bên dưới hoặc vào thư viện lớp học nhé!</span>
              <Button size="sm" onClick={onGoStudent} className="rounded-full">
                Mở Phòng học
              </Button>
            </div>
          ) : (
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {result.recommendedVideos.map((vid) => (
                <div
                  key={vid.video_id}
                  className="flex flex-col justify-between gap-3.5 rounded-2xl border-2 border-cyan-400/60 bg-white/95 p-5 shadow-[0_0_16px_rgba(6,182,212,0.12)] transition hover:border-cyan-400 hover:shadow-[0_0_22px_rgba(6,182,212,0.25)] dark:border-cyan-500/50 dark:bg-[#0b1324]/90"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-extrabold">
                      <span className="rounded-full bg-cyan-600 px-2 py-0.5 text-white">
                        {vid.unit_title || vid.lesson_title}
                      </span>
                      {typeof vid.lesson_pct === 'number' && (
                        <span
                          className={cn(
                            'rounded-full px-2 py-0.5',
                            vid.lesson_pct < 50
                              ? 'bg-rose-500/20 text-rose-700 dark:text-rose-300'
                              : vid.lesson_pct < 80
                                ? 'bg-amber-500/20 text-amber-800 dark:text-amber-300'
                                : 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                          )}
                        >
                          Đạt {vid.lesson_pct}%
                        </span>
                      )}
                      {!vid.watched && (
                        <span className="rounded-full bg-rose-500/20 px-2 py-0.5 text-rose-700 dark:text-rose-300">
                          Chưa xem
                        </span>
                      )}
                    </div>
                    <h4 className="text-sm font-extrabold text-foreground">{vid.video_title}</h4>
                    <p className="text-[11px] font-semibold text-muted-foreground">💡 {vid.reason}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onWatchVideo(vid.video_id, {
                        lessonTitle: vid.unit_title || vid.lesson_title,
                        chapterTitle: activeChapter.title,
                      })
                    }
                    className="nexus-glow-btn inline-flex h-10 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-600 to-sky-600 px-4 text-xs font-extrabold text-white shadow-[0_3px_0_rgba(14,116,144,0.85),0_0_14px_rgba(6,182,212,0.35)] transition hover:brightness-110 active:translate-y-[1px] active:shadow-[0_1px_0_rgba(14,116,144,0.85)]"
                  >
                    <Play className="h-3.5 w-3.5 fill-white" /> Xem ngay bài giảng này
                  </button>
                </div>
              ))}
            </div>
          )}
        </MagicGlassCard>

        {/* THẺ LẬT 3D ÔN NGAY CÁC CÂU LÝ THUYẾT VỪA LÀM SAI */}
        {result.wrongItems.length > 0 && (
          <MagicGlassCard
            tone="violet"
            className="border-2 border-violet-400/75 bg-white/95 p-5 shadow-[0_0_24px_rgba(139,92,246,0.16)] dark:border-violet-500/55 dark:bg-[#070b14]/90 dark:shadow-[0_0_28px_rgba(139,92,246,0.24)] sm:p-6"
          >
            <div className="mb-4 flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white shadow-[0_0_14px_rgba(139,92,246,0.5)]">
                <RotateCw className="h-4 w-4" />
              </span>
              <div>
                <h3 className="text-base font-extrabold text-foreground sm:text-lg">
                  Thẻ Lật 3D — Ôn Ngay {result.wrongItems.length} Kiến Thức Vừa Nhầm
                </h3>
                <p className="text-xs text-muted-foreground">
                  Chạm từng thẻ để lật xem công thức / định lí chuẩn SGK trước khi làm lại
                </p>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {result.wrongItems.map((wi, idx) => {
                const flipped = Boolean(flippedMap[wi.id || String(idx)]);
                const keyId = wi.id || String(idx);
                return (
                  <button
                    key={keyId}
                    type="button"
                    onClick={() => setFlippedMap((prev) => ({ ...prev, [keyId]: !prev[keyId] }))}
                    className="perspective-1000 block min-h-[155px] w-full text-left"
                  >
                    <div
                      className={cn(
                        'preserve-3d relative h-full min-h-[155px] w-full transition-transform duration-500',
                        flipped ? 'rotate-y-180' : ''
                      )}
                    >
                      <div className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-2xl border-2 border-violet-400/75 bg-white/95 p-4 shadow-[0_0_16px_rgba(139,92,246,0.16)] dark:border-violet-500/60 dark:bg-[#0d1324]/95">
                        <span className="text-[10px] font-extrabold uppercase text-violet-600 dark:text-violet-300">
                          Câu nhầm #{idx + 1} • Chạm để lật xem chuẩn SGK
                        </span>
                        <div className="my-2 text-sm font-bold text-foreground">
                          <RichMathText text={wi.cardFront} />
                        </div>
                        <span className="text-[11px] font-semibold text-rose-600 dark:text-rose-300">
                          Em đã chọn: {wi.chosenKey} • Đáp án đúng: {wi.correctKey}
                        </span>
                      </div>
                      <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-2xl border-2 border-emerald-400 bg-emerald-50 p-4 text-emerald-950 shadow-[0_0_18px_rgba(16,185,129,0.28)] dark:border-emerald-400/80 dark:bg-[#062016]/95 dark:text-emerald-100">
                        <span className="text-[10px] font-extrabold uppercase text-emerald-700 dark:text-emerald-300">
                          Kiến thức chuẩn SGK
                        </span>
                        <div className="my-2 text-sm font-extrabold">
                          <RichMathText text={wi.cardBack || wi.explanation} />
                        </div>
                        <span className="text-[11px] font-semibold opacity-80">Chạm lần nữa để úp lại</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </MagicGlassCard>
        )}
      </div>
    );
  }

  // =========================================================================
  // MÀN HÌNH 2: PHÒNG THI TẬP TRUNG (FOCUS QUIZ STUDIO — 4-TIER QUESTION CARD)
  // =========================================================================
  if (activeChapter && questions.length > 0) {
    const safeIdx = Math.min(currentIdx, questions.length - 1);
    const activeQ = questions[safeIdx];
    const activeImageUrl = activeQ.image_url?.trim() || '';
    const progressPct = Math.round((answeredCount / questions.length) * 100);

    return (
      <div className="mx-auto max-w-6xl space-y-6 overflow-x-clip pb-8">
        {/* Top Focus Bar — Gaming Arena Neon Command Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border-2 border-violet-400/75 bg-white/95 px-4 py-3.5 shadow-[0_0_22px_rgba(139,92,246,0.16)] backdrop-blur-md dark:border-violet-500/60 dark:bg-[#070b14]/90 dark:shadow-[0_0_26px_rgba(139,92,246,0.26)] sm:gap-4 sm:px-5">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setActiveChapter(null);
                setQuestions([]);
                setCurrentIdx(0);
                setZoomImageUrl(null);
              }}
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border-2 border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-extrabold text-slate-800 transition hover:border-violet-500 hover:text-violet-700 dark:border-violet-500/40 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-violet-400"
            >
              <ArrowLeft className="h-4 w-4" /> Đổi Chương
            </button>
            <div className="min-w-0 flex-1">
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-violet-700 dark:text-violet-300">
                {activeChapter.course_title} • Gaming Arena Neon
              </div>
              <h2 className="truncate font-display text-sm font-extrabold text-slate-900 dark:text-slate-50 sm:text-base">
                {activeChapter.title}
              </h2>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <div className="hidden w-36 sm:block">
              <div className="mb-1 flex justify-between text-[10px] font-extrabold text-slate-600 dark:text-slate-300">
                <span>Tiến độ</span>
                <span className="tabular-nums text-violet-700 dark:text-violet-300">{progressPct}%</span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200 ring-1 ring-violet-500/20 dark:bg-slate-900">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-400 shadow-[0_0_10px_rgba(139,92,246,0.65)] transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
            <span className="rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 px-3.5 py-1.5 text-xs font-extrabold text-white shadow-[0_0_14px_rgba(139,92,246,0.45)] tabular-nums">
              Đã chọn {answeredCount}/{questions.length}
            </span>
          </div>
        </div>

        {/* 2-Column Focus Quiz Workspace */}
        <div className="grid items-start gap-5 lg:grid-cols-12">
          {/* LEFT STAGE (8/12): SYNCHRONIZED 4-TIER QUESTION CARD */}
          <div className="space-y-4 lg:col-span-8">
            <MagicGlassCard
              tone="violet"
              featured
              className="border-2 border-violet-400/80 bg-white/95 p-5 shadow-[0_0_26px_rgba(139,92,246,0.18)] dark:border-violet-500/60 dark:bg-[#070b14]/92 dark:shadow-[0_0_32px_rgba(139,92,246,0.28)] sm:p-7"
            >
              <div className="space-y-5">
              {/* TIER 1 (Header): Question index pill, lesson/topic badge, progress bar */}
              <div className="space-y-3 border-b border-slate-200/85 pb-4 dark:border-violet-500/25">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 px-3.5 py-1 text-xs font-extrabold text-white shadow-[0_0_12px_rgba(139,92,246,0.45)] tabular-nums">
                      Câu {safeIdx + 1}/{questions.length}
                    </span>
                    <span className="inline-flex max-w-full items-center truncate rounded-full border border-indigo-300/80 bg-indigo-50 px-3 py-1 text-[11px] font-extrabold text-indigo-800 dark:border-indigo-400/45 dark:bg-indigo-950/70 dark:text-indigo-200">
                      {activeQ.unitTitle || activeChapter.title}
                    </span>
                  </div>
                  <span
                    className={cn(
                      'text-xs font-bold',
                      answers[activeQ.id]
                        ? 'text-emerald-700 dark:text-emerald-300'
                        : 'text-slate-600 dark:text-slate-300'
                    )}
                  >
                    {answers[activeQ.id] ? `✓ Đã chọn ${answers[activeQ.id]}` : 'Chọn 1 đáp án đúng nhất'}
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200/90 ring-1 ring-violet-500/20 dark:bg-slate-900">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-400 shadow-[0_0_12px_rgba(139,92,246,0.65)] transition-all duration-300"
                    style={{ width: `${Math.max(4, Math.round(((safeIdx + 1) / questions.length) * 100))}%` }}
                  />
                </div>
              </div>

              {/* TIER 2 (Stem): Large readable KaTeX stem */}
              <div className="overflow-x-auto rounded-2xl border-2 border-slate-200/90 bg-slate-50/95 p-4 text-lg font-semibold leading-relaxed text-slate-900 shadow-inner dark:border-violet-500/30 dark:bg-[#0c1324]/90 dark:text-slate-50 sm:p-5 sm:text-xl">
                <RichMathText text={activeQ.prompt} />
              </div>

              {/* TIER 3 (Centered Image/SVG — STRICTLY BELOW STEM & ABOVE OPTIONS, PAPER-WHITE FRAME) */}
              {activeImageUrl && (
                <div className="rounded-2xl border-2 border-slate-200 bg-white p-3.5 shadow-sm dark:border-slate-300 dark:bg-slate-50">
                  <img
                    src={activeImageUrl}
                    alt="Hình minh họa câu hỏi lý thuyết"
                    onClick={() => setZoomImageUrl(activeImageUrl)}
                    className="mx-auto max-h-[220px] w-auto cursor-zoom-in select-none object-contain sm:max-h-[240px]"
                  />
                  <div className="mt-2.5 flex justify-end">
                    <button
                      type="button"
                      onClick={() => setZoomImageUrl(activeImageUrl)}
                      className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-slate-100 px-3 py-1 text-xs font-extrabold text-slate-800 transition hover:bg-slate-200"
                    >
                      🔍 Phóng to hình
                    </button>
                  </div>
                </div>
              )}

              {/* TIER 4 (2×2 Answer Cards + Keyboard Shortcuts) */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {activeQ.options.map((opt, optIndex) => {
                  const picked = answers[activeQ.id] === opt.key;
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, [activeQ.id]: opt.key }))}
                      className={cn(
                        'group relative flex items-center gap-3 rounded-2xl border-2 p-4 text-left text-sm font-bold transition-all active:translate-y-[1px]',
                        picked
                          ? 'border-violet-500 bg-violet-50/95 text-slate-900 shadow-[0_0_20px_rgba(139,92,246,0.28)] ring-2 ring-violet-400/50 dark:border-violet-400 dark:bg-violet-950/65 dark:text-slate-50 dark:shadow-[0_0_24px_rgba(139,92,246,0.4)]'
                          : 'border-slate-200/90 bg-white text-slate-900 hover:-translate-y-0.5 hover:border-violet-400 hover:shadow-[0_0_16px_rgba(139,92,246,0.2)] dark:border-slate-700/80 dark:bg-[#0d1426]/90 dark:text-slate-100 dark:hover:border-violet-400/85 dark:hover:shadow-[0_0_18px_rgba(139,92,246,0.28)]'
                      )}
                    >
                      <span
                        className={cn(
                          'flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-black transition-all',
                          picked
                            ? 'bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white shadow-[0_0_12px_rgba(139,92,246,0.55)]'
                            : 'bg-slate-100 text-slate-800 group-hover:bg-violet-100 group-hover:text-violet-800 dark:bg-slate-800 dark:text-slate-100 dark:group-hover:bg-violet-900/70 dark:group-hover:text-violet-200'
                        )}
                      >
                        {opt.key}
                      </span>
                      <span className="min-w-0 flex-1 leading-snug">
                        <RichMathText text={opt.text} />
                      </span>
                      <span
                        aria-hidden="true"
                        className="hidden h-5 min-w-[20px] shrink-0 items-center justify-center rounded-md border border-slate-200 bg-slate-50 px-1.5 text-[10px] font-extrabold text-slate-400 sm:inline-flex dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400"
                      >
                        {optIndex + 1}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Prev / Next Navigation + Keyboard Hint */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/85 pt-5 dark:border-violet-500/25">
                <button
                  type="button"
                  disabled={safeIdx === 0}
                  onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                  className="inline-flex h-11 items-center gap-1.5 rounded-full border-2 border-slate-200 bg-white px-5 text-xs font-extrabold text-slate-800 transition hover:border-violet-500 hover:text-violet-700 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-violet-400"
                >
                  <ArrowLeft className="h-4 w-4" /> Câu trước
                </button>
                <span className="hidden text-[11px] font-semibold text-slate-500 dark:text-slate-400 sm:inline">
                  Phím tắt: <strong>1–4</strong> / <strong>A–D</strong> chọn đáp án • <strong>← / →</strong> chuyển câu
                </span>
                <button
                  type="button"
                  disabled={safeIdx >= questions.length - 1}
                  onClick={() => setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))}
                  className="inline-flex h-11 items-center gap-1.5 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 px-6 text-xs font-extrabold text-white shadow-[0_3px_0_rgba(76,29,149,0.85),0_0_14px_rgba(139,92,246,0.35)] transition hover:brightness-110 active:translate-y-[1px] active:shadow-[0_1px_0_rgba(76,29,149,0.85)] disabled:opacity-40"
                >
                  Câu tiếp theo <ArrowRight className="h-4 w-4" />
                </button>
              </div>
              </div>
            </MagicGlassCard>
          </div>

          {/* RIGHT STICKY PANEL (4/12): 1-30 QUESTION NAVIGATOR GRID + SUBMIT */}
          <aside className="space-y-4 lg:sticky lg:top-24 lg:col-span-4">
            <MagicGlassCard
              tone="indigo"
              className="border-2 border-indigo-400/70 bg-white/95 p-5 shadow-[0_0_22px_rgba(99,102,241,0.16)] dark:border-indigo-500/55 dark:bg-[#070b14]/90 dark:shadow-[0_0_26px_rgba(99,102,241,0.24)]"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                  Bảng Câu Hỏi (1–{questions.length})
                </span>
                <span className="text-[11px] font-extrabold text-slate-600 dark:text-slate-300 tabular-nums">
                  {answeredCount}/{questions.length} đã làm
                </span>
              </div>

              <div className="mt-4 grid grid-cols-5 gap-2">
                {questions.map((q, idx) => {
                  const isCurrent = idx === safeIdx;
                  const isAnswered = Boolean(answers[q.id]);
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setCurrentIdx(idx)}
                      className={cn(
                        'flex h-10 items-center justify-center rounded-xl text-xs font-extrabold transition-all',
                        isCurrent
                          ? 'bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white shadow-[0_0_14px_rgba(139,92,246,0.55)] ring-2 ring-violet-400/70'
                          : isAnswered
                            ? 'border-2 border-emerald-400/80 bg-emerald-500/15 text-emerald-800 shadow-[0_0_10px_rgba(16,185,129,0.2)] dark:border-emerald-400/60 dark:bg-emerald-950/50 dark:text-emerald-200'
                            : 'border border-slate-200 bg-white text-slate-600 hover:border-violet-400 hover:text-slate-900 dark:border-slate-700/80 dark:bg-[#0d1426]/85 dark:text-slate-300 dark:hover:border-violet-400 dark:hover:text-white'
                      )}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3 text-[10px] font-bold text-slate-600 dark:text-slate-300">
                <span className="inline-flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded-full bg-violet-600" /> Đang xem
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" /> Đã chọn
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-600" /> Chưa làm
                </span>
              </div>

              <div className="mt-5 space-y-2.5 border-t border-slate-200/80 pt-4 dark:border-slate-700/80">
                {answeredCount < questions.length && (
                  <button
                    type="button"
                    onClick={() => {
                      const nextUnanswered = questions.findIndex((q, i) => i > safeIdx && !answers[q.id]);
                      const firstUnanswered = questions.findIndex((q) => !answers[q.id]);
                      const target = nextUnanswered >= 0 ? nextUnanswered : firstUnanswered;
                      if (target >= 0) setCurrentIdx(target);
                    }}
                    className="flex h-10 w-full items-center justify-center gap-1.5 rounded-full border-2 border-slate-200 bg-white text-xs font-extrabold text-slate-800 transition hover:border-violet-500 hover:text-violet-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  >
                    Chuyển sang câu chưa làm ({questions.length - answeredCount}) →
                  </button>
                )}
                <GlowPillButton
                  variant="primary"
                  disabled={submitting || answeredCount === 0}
                  onClick={() => void handleSubmitQuiz()}
                  className="h-12 w-full px-5 text-xs sm:text-sm"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Đang chấm &amp; tìm Video...
                    </>
                  ) : (
                    <>
                      <BookCheck className="h-4 w-4" /> Nộp bài &amp; Chẩn đoán Lỗ hổng ({answeredCount}/{questions.length})
                    </>
                  )}
                </GlowPillButton>
              </div>
            </MagicGlassCard>
          </aside>
        </div>

        {/* ZOOM LIGHTBOX MODAL */}
        {zoomImageUrl && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Phóng to hình minh họa"
            onClick={() => setZoomImageUrl(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[90vh] w-full max-w-4xl flex-col rounded-3xl bg-white p-4 shadow-2xl sm:p-6"
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="text-sm font-extrabold text-slate-900">
                  🔍 Hình minh họa câu hỏi lý thuyết
                </span>
                <button
                  type="button"
                  onClick={() => setZoomImageUrl(null)}
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-slate-100 px-3 py-1.5 text-xs font-extrabold text-slate-800 hover:bg-slate-200"
                >
                  <X className="h-4 w-4" /> Đóng
                </button>
              </div>
              <div className="flex flex-1 items-center justify-center overflow-auto rounded-2xl border border-slate-200 bg-white p-3">
                <img
                  src={zoomImageUrl}
                  alt="Hình minh họa phóng to"
                  className="mx-auto max-h-[72vh] w-auto select-none object-contain"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // MÀN HÌNH 1: BẢN ĐỒ CHƯƠNG PHÒNG LÝ THUYẾT
  // =========================================================================
  return (
    <div className="mx-auto max-w-6xl space-y-6 overflow-x-clip pb-8">
      <VisionTabBanner
        tone="violet"
        badge="Phòng Lý Thuyết • Chẩn Đoán & Đề Xuất Video Học Lại"
        title="Kiểm Tra Lý Thuyết Tổng Hợp Theo Chương"
        description={
          <>
            Làm nhanh bài kiểm tra thuần lý thuyết của từng chương → Hệ thống tự phát hiện chính xác mảng kiến thức em còn hổng, tạo{' '}
            <strong className="text-foreground">Thẻ lật 3D ôn câu sai</strong> và đề xuất ngay{' '}
            <strong className="text-foreground">Video bài giảng liên quan</strong> để em học lại!
          </>
        }
        icon={<Brain className="h-6 w-6 sm:h-7 sm:w-7" />}
        rightSlot={
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => setShowGuideModal(true)}
              className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-2xl border-2 border-cyan-500/85 bg-gradient-to-r from-cyan-50 via-sky-50 to-indigo-50 px-4 text-xs font-extrabold text-slate-900 shadow-[0_3px_0_rgba(14,116,144,0.35),0_0_16px_rgba(6,182,212,0.22)] transition-all hover:-translate-y-0.5 hover:border-cyan-500 hover:shadow-[0_4px_0_rgba(14,116,144,0.4),0_0_22px_rgba(6,182,212,0.34)] active:translate-y-[1px] dark:border-cyan-400/80 dark:bg-gradient-to-r dark:from-cyan-500/20 dark:via-indigo-500/25 dark:to-violet-500/25 dark:text-cyan-50 dark:shadow-[0_3px_0_rgba(8,145,178,0.55),0_0_18px_rgba(34,211,238,0.3)] dark:hover:border-cyan-300 dark:hover:shadow-[0_4px_0_rgba(8,145,178,0.65),0_0_26px_rgba(34,211,238,0.45)] sm:text-sm"
            >
              <span aria-hidden="true">📖</span>
              <span>Hướng dẫn học tập</span>
            </button>
            <div className="nexus-glass flex items-center gap-3 rounded-2xl px-4 py-2.5">
              <div className="text-right">
                <div className="text-[10px] font-extrabold uppercase tracking-wider text-muted-foreground">
                  Mức chẩn đoán
                </div>
                <div className="font-display text-sm font-extrabold text-violet-700 dark:text-violet-300">
                  {quizCount} câu / chương
                </div>
              </div>
              <Sparkles className="h-5 w-5 text-violet-600 dark:text-violet-300" />
            </div>
          </div>
        }
      />

      {errorMsg && (
        <div className="rounded-2xl border-2 border-rose-500/60 bg-rose-500/15 p-4 text-sm font-bold text-rose-700 dark:text-rose-200">
          {errorMsg}
        </div>
      )}

      {loading ? (
        <div className="flex items-center justify-center py-16 text-sm font-bold text-muted-foreground">
          <Loader2 className="mr-2 h-5 w-5 animate-spin text-primary" /> Đang tải bản đồ Chương lý thuyết...
        </div>
      ) : courses.length === 0 ? (
        <MagicGlassCard tone="amber" className="p-8 text-center">
          <Sparkles className="mx-auto h-10 w-10 text-amber-500" />
          <h2 className="mt-3 text-lg font-extrabold text-foreground">Chưa có Chương lý thuyết nào được mở</h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Em vui lòng liên hệ Thầy Tùng để được phân quyền khóa học hoặc kiểm tra lại tài khoản nhé.
          </p>
        </MagicGlassCard>
      ) : (() => {
        const courseChapters = currentCourse?.chapters || [];
        const passedChapters = courseChapters.filter((ch) => ch.lastResult?.passed).length;
        const attemptedChapters = courseChapters.filter((ch) => Boolean(ch.lastResult)).length;
        const masteryPct = courseChapters.length > 0 ? Math.round((passedChapters / courseChapters.length) * 100) : 0;

        return (
          <div className="grid items-start gap-6 lg:grid-cols-12">
            {/* LEFT STICKY CONTROL COLUMN (4/12) — Cyber-Violet Mastery Command Banner */}
            <aside className="space-y-5 lg:sticky lg:top-24 lg:col-span-4">
              {/* Cyber-Violet Mastery Command Banner */}
              <MagicGlassCard
                tone="violet"
                className="border-2 border-violet-500/60 bg-white/95 p-5 shadow-[0_0_24px_rgba(139,92,246,0.2)] dark:bg-[#070b14]/90 dark:shadow-[0_0_28px_rgba(139,92,246,0.28)] sm:p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-wider text-violet-700 dark:text-violet-300">
                    <span className="h-2 w-2 rounded-full bg-violet-500 shadow-[0_0_8px_rgba(139,92,246,0.9)]" />
                    Mức Độ Thành Thạo Lý Thuyết
                  </div>
                  <span className="rounded-full border border-violet-400/50 bg-violet-500/10 px-2.5 py-0.5 text-[10px] font-black tabular-nums text-violet-700 dark:bg-violet-500/20 dark:text-violet-200">
                    {masteryPct}%
                  </span>
                </div>
                <div className="mt-4 flex items-center gap-4">
                  <VisionProgressRing
                    percent={masteryPct}
                    size={84}
                    strokeWidth={7}
                    tone={masteryPct >= 70 ? 'emerald' : 'violet'}
                    label={`${masteryPct}%`}
                    sublabel={`${passedChapters}/${courseChapters.length} vững`}
                  />
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="font-display text-sm font-extrabold text-slate-900 dark:text-slate-50">
                      {currentCourse?.title || 'Chọn khối lớp'}
                    </div>
                    <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
                      Đã kiểm tra{' '}
                      <strong className="font-black text-slate-900 dark:text-white">
                        {attemptedChapters}/{courseChapters.length}
                      </strong>{' '}
                      chương.
                    </p>
                  </div>
                </div>
                {/* Luminous Gradient Energy Progress Bar */}
                <div className="mt-4 space-y-1.5 border-t border-slate-200/80 pt-3.5 dark:border-violet-500/25">
                  <div className="flex items-center justify-between text-[10px] font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                    <span>Năng lượng Chinh phục</span>
                    <span className="tabular-nums text-violet-700 dark:text-violet-300">
                      {passedChapters}/{courseChapters.length} chương vững
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200/90 ring-1 ring-violet-500/25 dark:bg-slate-900/90">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-400 shadow-[0_0_12px_rgba(139,92,246,0.7)] transition-all duration-500"
                      style={{ width: `${Math.max(4, masteryPct)}%` }}
                    />
                  </div>
                </div>
              </MagicGlassCard>

              {/* Vertical Course Rail & Quiz Count Pills */}
              <MagicGlassCard className="border-2 border-indigo-400/60 bg-white/95 p-5 shadow-[0_0_20px_rgba(99,102,241,0.14)] dark:border-indigo-500/50 dark:bg-[#070b14]/90 dark:shadow-[0_0_24px_rgba(99,102,241,0.22)]">
                <div className="mb-2.5 text-[11px] font-extrabold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                  Chọn Khối Lớp
                </div>
                <div className="space-y-2">
                  {courses.map((cr) => {
                    const active = currentCourse?.id === cr.id;
                    const doneCnt = cr.chapters.filter((ch) => ch.lastResult?.passed).length;
                    return (
                      <button
                        key={cr.id}
                        type="button"
                        onClick={() => setSelectedCourseId(cr.id)}
                        className={cn(
                          'flex w-full items-center justify-between rounded-2xl border-2 px-3.5 py-2.5 text-left text-xs font-extrabold transition-all active:translate-y-[1px]',
                          active
                            ? 'border-violet-400 bg-gradient-to-r from-violet-600 via-indigo-600 to-fuchsia-600 text-white shadow-[0_3px_0_rgba(76,29,149,0.85),0_0_16px_rgba(139,92,246,0.38)]'
                            : 'border-slate-200/90 bg-white text-slate-800 hover:-translate-y-0.5 hover:border-violet-400 hover:shadow-[0_0_12px_rgba(139,92,246,0.18)] dark:border-slate-700/80 dark:bg-[#0d1426]/90 dark:text-slate-100 dark:hover:border-violet-400/80'
                        )}
                      >
                        <span className="truncate">{cr.title}</span>
                        <span
                          className={cn(
                            'ml-2 shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-black tabular-nums',
                            active
                              ? 'bg-white/20 text-white'
                              : 'bg-violet-100 text-violet-800 dark:bg-violet-950/80 dark:text-violet-200'
                          )}
                        >
                          {doneCnt}/{cr.chapters.length}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Quiz Size Selector */}
                <div className="mt-4 border-t border-slate-200/80 pt-4 dark:border-indigo-500/25">
                  <div className="mb-2 text-[11px] font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                    Số câu mỗi lần chẩn đoán
                  </div>
                  <div className="grid grid-cols-3 gap-1.5 rounded-2xl border border-slate-200/90 bg-slate-100/90 p-1 dark:border-indigo-500/30 dark:bg-[#0d1426]/90">
                    {([20, 25, 30] as const).map((cnt) => (
                      <button
                        key={cnt}
                        type="button"
                        onClick={() => setQuizCount(cnt)}
                        className={cn(
                          'rounded-xl py-2 text-xs font-extrabold transition-all',
                          quizCount === cnt
                            ? 'bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-[0_0_12px_rgba(139,92,246,0.5)]'
                            : 'text-slate-700 hover:text-violet-700 dark:text-slate-300 dark:hover:text-white'
                        )}
                      >
                        {cnt} câu
                      </button>
                    ))}
                  </div>
                </div>
              </MagicGlassCard>
            </aside>

            {/* RIGHT CONQUEST ROADMAP CHAPTER MILESTONES (8/12) */}
            <div className="min-w-0 space-y-4 lg:col-span-8">
              {courseChapters.map((ch, idx) => {
                const pct = ch.lastResult ? ch.lastResult.pct : 0;
                const chapterLevel: 'mastered' | 'review' | 'weak' | 'new' = ch.lastResult
                  ? pct >= 80 || ch.lastResult.passed
                    ? 'mastered'
                    : pct >= 50
                      ? 'review'
                      : 'weak'
                  : 'new';
                const statusTone =
                  chapterLevel === 'mastered'
                    ? 'emerald'
                    : chapterLevel === 'review' || chapterLevel === 'weak'
                      ? 'amber'
                      : 'violet';
                const cardBorderClass =
                  chapterLevel === 'mastered'
                    ? 'border-2 border-emerald-400/80 bg-white/95 shadow-[0_0_20px_rgba(16,185,129,0.16)] dark:border-emerald-400/65 dark:bg-[#070b14]/90 dark:shadow-[0_0_24px_rgba(16,185,129,0.22)] hover:border-emerald-400 hover:shadow-[0_0_28px_rgba(16,185,129,0.3)]'
                    : chapterLevel === 'review'
                      ? 'border-2 border-amber-400/80 bg-white/95 shadow-[0_0_20px_rgba(245,158,11,0.16)] dark:border-amber-400/65 dark:bg-[#070b14]/90 dark:shadow-[0_0_24px_rgba(245,158,11,0.22)] hover:border-amber-400 hover:shadow-[0_0_28px_rgba(245,158,11,0.3)]'
                      : chapterLevel === 'weak'
                        ? 'border-2 border-rose-400/80 bg-white/95 shadow-[0_0_20px_rgba(244,63,94,0.16)] dark:border-rose-400/65 dark:bg-[#070b14]/90 dark:shadow-[0_0_24px_rgba(244,63,94,0.22)] hover:border-rose-400 hover:shadow-[0_0_28px_rgba(244,63,94,0.3)]'
                        : 'border-2 border-violet-400/75 bg-white/95 shadow-[0_0_20px_rgba(139,92,246,0.15)] dark:border-violet-500/60 dark:bg-[#070b14]/90 dark:shadow-[0_0_24px_rgba(139,92,246,0.22)] hover:border-violet-400 hover:shadow-[0_0_28px_rgba(139,92,246,0.32)]';

                return (
                  <MagicGlassCard
                    key={ch.id}
                    tone={statusTone}
                    hoverLift
                    className={cn(
                      'p-5 transition-all duration-200 hover:-translate-y-0.5 sm:p-6',
                      cardBorderClass
                    )}
                  >
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-5">
                      <div className="flex min-w-0 flex-1 items-start gap-3.5">
                        <div
                          className={cn(
                            'flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl font-display text-sm font-black tracking-wide',
                            chapterLevel === 'mastered'
                              ? 'bg-gradient-to-br from-emerald-500 to-teal-500 text-white ring-2 ring-emerald-300/60 shadow-[0_0_16px_rgba(16,185,129,0.55)]'
                              : chapterLevel === 'review'
                                ? 'bg-gradient-to-br from-amber-400 to-orange-500 text-slate-950 ring-2 ring-amber-300/70 shadow-[0_0_16px_rgba(245,158,11,0.5)]'
                                : chapterLevel === 'weak'
                                  ? 'bg-gradient-to-br from-rose-500 to-pink-600 text-white ring-2 ring-rose-300/60 shadow-[0_0_16px_rgba(244,63,94,0.55)]'
                                  : 'bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white ring-2 ring-violet-400/60 shadow-[0_0_16px_rgba(139,92,246,0.55)]'
                          )}
                        >
                          {String(idx + 1).padStart(2, '0')}
                        </div>
                        <div className="min-w-0 flex-1 space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={cn(
                                'rounded-full px-2.5 py-0.5 text-[10px] font-extrabold',
                                chapterLevel === 'mastered'
                                  ? 'bg-gradient-to-r from-emerald-600 to-teal-500 text-white shadow-[0_0_10px_rgba(16,185,129,0.4)]'
                                  : chapterLevel === 'review'
                                    ? 'bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 shadow-[0_0_10px_rgba(245,158,11,0.4)]'
                                    : chapterLevel === 'weak'
                                      ? 'bg-gradient-to-r from-rose-600 to-pink-600 text-white shadow-[0_0_10px_rgba(244,63,94,0.4)]'
                                      : 'border border-violet-400/60 bg-violet-100/90 text-violet-800 dark:border-violet-400/50 dark:bg-violet-950/75 dark:text-violet-200'
                              )}
                            >
                              {chapterLevel === 'mastered'
                                ? `✓ Vững kiến thức • ${pct}%`
                                : chapterLevel === 'review'
                                  ? `⚠ Cần ôn thêm • ${pct}%`
                                  : chapterLevel === 'weak'
                                    ? `✗ Hổng kiến thức • ${pct}%`
                                    : 'Chưa kiểm tra'}
                            </span>
                            <span className="text-[11px] font-bold text-slate-600 dark:text-slate-300">
                              {ch.totalPool} câu lý thuyết • {ch.videoCount} video
                            </span>
                          </div>
                          <h3 className="font-display text-base font-extrabold leading-snug break-words text-slate-900 dark:text-slate-50">
                            {ch.title}
                          </h3>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center justify-between gap-3 border-t border-slate-200/80 pt-3 dark:border-slate-700/80 sm:justify-end sm:border-t-0 sm:pt-0">
                        {ch.lastResult && (
                          <VisionProgressRing
                            percent={pct}
                            size={50}
                            strokeWidth={5}
                            tone={chapterLevel === 'mastered' ? 'emerald' : 'amber'}
                            label={`${pct}%`}
                          />
                        )}
                        <button
                          type="button"
                          disabled={quizLoading}
                          onClick={() => void startChapterQuiz(ch.id)}
                          className={cn(
                            'inline-flex h-10 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-5 text-xs font-extrabold text-white transition-all hover:brightness-110 active:translate-y-[1px] disabled:opacity-50',
                            chapterLevel === 'mastered'
                              ? 'bg-gradient-to-r from-emerald-600 to-teal-600 shadow-[0_3px_0_rgba(6,78,59,0.85),0_0_16px_rgba(16,185,129,0.35)] active:shadow-[0_1px_0_rgba(6,78,59,0.85)]'
                              : chapterLevel === 'review'
                                ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 shadow-[0_3px_0_rgba(146,64,14,0.85),0_0_16px_rgba(245,158,11,0.35)] active:shadow-[0_1px_0_rgba(146,64,14,0.85)]'
                                : 'bg-gradient-to-r from-violet-600 via-indigo-600 to-fuchsia-600 shadow-[0_3px_0_rgba(76,29,149,0.85),0_0_18px_rgba(139,92,246,0.4)] active:shadow-[0_1px_0_rgba(76,29,149,0.85)]'
                          )}
                        >
                          {quizLoading ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            <>
                              {ch.lastResult ? 'Kiểm tra lại Chương' : 'Kiểm tra Lý thuyết ngay'}{' '}
                              <ArrowRight className="h-3.5 w-3.5" />
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </MagicGlassCard>
                );
              })}
            </div>
          </div>
        );
      })()}

      {/* 4-STEP STUDY GUIDE MODAL — GAMING ARENA NEON */}
      {showGuideModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="theory-guide-modal-title"
          onClick={() => setShowGuideModal(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border-2 border-violet-500/75 bg-white text-slate-900 shadow-[0_0_40px_rgba(139,92,246,0.28)] dark:border-cyan-400/65 dark:bg-[#070b14] dark:text-slate-100 dark:shadow-[0_0_48px_rgba(34,211,238,0.26)]"
          >
            {/* Top Neon Accent Strip */}
            <div
              aria-hidden="true"
              className="h-1.5 w-full shrink-0 bg-gradient-to-r from-cyan-400 via-violet-500 to-fuchsia-500"
            />

            {/* Modal Header */}
            <div className="flex items-start justify-between gap-3 border-b border-slate-200/85 px-5 py-4 dark:border-slate-800/90 sm:px-6 sm:py-5">
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/40 bg-cyan-500/10 px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-cyan-800 dark:border-cyan-400/45 dark:bg-cyan-500/15 dark:text-cyan-200">
                  <Sparkles className="h-3 w-3" /> Phòng Lý Thuyết • Lộ Trình 4 Bước
                </span>
                <h2
                  id="theory-guide-modal-title"
                  className="font-display text-lg font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-xl"
                >
                  📖 Hướng dẫn học tập Phòng Lý Thuyết
                </h2>
              </div>
              <button
                type="button"
                aria-label="Đóng hướng dẫn"
                onClick={() => setShowGuideModal(false)}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-300/90 bg-slate-100 text-slate-700 transition hover:border-rose-400 hover:bg-rose-50 hover:text-rose-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-rose-400/80 dark:hover:bg-rose-950/60 dark:hover:text-rose-200"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Modal Body: 4 Steps */}
            <div className="space-y-3.5 overflow-y-auto px-5 py-4 sm:px-6 sm:py-5">
              {/* Bước 1 */}
              <div className="rounded-2xl border-2 border-cyan-400/55 bg-cyan-50/60 p-4 dark:border-cyan-500/45 dark:bg-cyan-950/25">
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 font-display text-xs font-black text-white shadow-[0_0_12px_rgba(6,182,212,0.45)]">
                    01
                  </div>
                  <div className="min-w-0 space-y-1">
                    <h3 className="text-sm font-extrabold text-slate-900 dark:text-cyan-100">
                      Bước 1 — Chọn Lớp &amp; Chương
                    </h3>
                    <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                      Chọn đúng khối lớp (<strong className="text-slate-900 dark:text-white">Toán 6–9 KNTT</strong> hoặc{' '}
                      <strong className="text-slate-900 dark:text-white">Ôn thi vào 10</strong>) và số câu chẩn đoán (
                      <code className="rounded bg-cyan-500/15 px-1.5 py-0.5 font-bold text-cyan-900 dark:text-cyan-200">
                        20 / 25 / 30 câu
                      </code>
                      ).
                    </p>
                  </div>
                </div>
              </div>

              {/* Bước 2 */}
              <div className="rounded-2xl border-2 border-violet-400/55 bg-violet-50/60 p-4 dark:border-violet-500/45 dark:bg-violet-950/25">
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-fuchsia-600 font-display text-xs font-black text-white shadow-[0_0_12px_rgba(139,92,246,0.45)]">
                    02
                  </div>
                  <div className="min-w-0 space-y-1">
                    <h3 className="text-sm font-extrabold text-slate-900 dark:text-violet-100">
                      Bước 2 — Làm bài Chẩn đoán Lý thuyết
                    </h3>
                    <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                      Đọc đề KaTeX, bấm{' '}
                      <span className="inline-flex items-center rounded-md border border-violet-400/50 bg-white/90 px-1.5 py-0.5 font-bold text-violet-800 dark:bg-slate-900 dark:text-violet-200">
                        🔍 Phóng to hình
                      </span>{' '}
                      nếu câu có hình SVG, chọn đáp án bằng chuột hoặc phím tắt{' '}
                      <kbd className="rounded border border-slate-300 bg-white px-1.5 py-0.5 font-mono text-[11px] font-bold text-slate-800 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100">
                        1–4
                      </kbd>{' '}
                      /{' '}
                      <kbd className="rounded border border-slate-300 bg-white px-1.5 py-0.5 font-mono text-[11px] font-bold text-slate-800 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100">
                        A–D
                      </kbd>
                      .
                    </p>
                  </div>
                </div>
              </div>

              {/* Bước 3 */}
              <div className="rounded-2xl border-2 border-amber-400/55 bg-amber-50/60 p-4 dark:border-amber-500/45 dark:bg-amber-950/20">
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 font-display text-xs font-black text-slate-950 shadow-[0_0_12px_rgba(245,158,11,0.45)]">
                    03
                  </div>
                  <div className="min-w-0 space-y-2">
                    <h3 className="text-sm font-extrabold text-slate-900 dark:text-amber-100">
                      Bước 3 — Đọc bản đồ 3 màu từng bài học
                    </h3>
                    <div className="flex flex-wrap gap-2 text-xs">
                      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/40 bg-emerald-500/15 px-2.5 py-1 font-bold text-emerald-900 dark:text-emerald-200">
                        🟢 <strong>Vững kiến thức</strong> (≥ 80%)
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/45 bg-amber-500/15 px-2.5 py-1 font-bold text-amber-900 dark:text-amber-200">
                        🟡 <strong>Cần ôn thêm</strong> (50–79%)
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full border border-rose-500/40 bg-rose-500/15 px-2.5 py-1 font-bold text-rose-900 dark:text-rose-200">
                        🔴 <strong>Hổng kiến thức</strong> (&lt; 50%)
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bước 4 */}
              <div className="rounded-2xl border-2 border-emerald-400/55 bg-emerald-50/60 p-4 dark:border-emerald-500/45 dark:bg-emerald-950/25">
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 font-display text-xs font-black text-white shadow-[0_0_12px_rgba(16,185,129,0.45)]">
                    04
                  </div>
                  <div className="min-w-0 space-y-1">
                    <h3 className="text-sm font-extrabold text-slate-900 dark:text-emerald-100">
                      Bước 4 — Vá lỗ hổng bằng Video &amp; Thẻ lật 3D
                    </h3>
                    <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                      Bấm{' '}
                      <strong className="rounded-md bg-emerald-600/15 px-1.5 py-0.5 text-emerald-900 dark:text-emerald-200">
                        ▶ Xem ngay Video bài này
                      </strong>{' '}
                      ở các bài đỏ/vàng (hệ thống tự động ghi nhận khi xem hết video!), ôn công thức nhanh bằng{' '}
                      <strong className="text-slate-900 dark:text-white">Thẻ lật 3D</strong>, rồi kiểm tra lại để nhận thưởng{' '}
                      <strong className="rounded-md bg-amber-500/20 px-1.5 py-0.5 text-amber-900 dark:text-amber-200">
                        +15 XP tiến bộ
                      </strong>
                      !
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/85 bg-slate-50/85 px-5 py-3.5 dark:border-slate-800/90 dark:bg-[#0b1120]/90 sm:px-6">
              <span className="hidden text-[11px] font-semibold text-slate-500 dark:text-slate-400 sm:inline">
                Mẹo: Nhấn <kbd className="rounded border border-slate-300 px-1 py-0.5 font-mono text-[10px] dark:border-slate-700">Esc</kbd> hoặc bấm ra ngoài để đóng
              </span>
              <button
                type="button"
                onClick={() => setShowGuideModal(false)}
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-500 px-6 text-xs font-extrabold text-white shadow-[0_3px_0_rgba(49,46,129,0.85),0_0_20px_rgba(99,102,241,0.4)] transition hover:brightness-110 active:translate-y-[1px] active:shadow-[0_1px_0_rgba(49,46,129,0.85)] sm:w-auto sm:text-sm"
              >
                <CheckCircle2 className="h-4 w-4" /> Đã hiểu, bắt đầu học ngay!
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
