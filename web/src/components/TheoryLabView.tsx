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
  { label: string; badgeClass: string; barClass: string; cardClass: string }
> = {
  weak: {
    label: 'Hổng nặng — Cần xem lại Video',
    badgeClass: 'bg-rose-600 text-white',
    barClass: 'bg-rose-500',
    cardClass: 'border-rose-400/50 bg-rose-500/5',
  },
  review: {
    label: 'Cần củng cố thêm',
    badgeClass: 'bg-amber-500 text-slate-950',
    barClass: 'bg-amber-500',
    cardClass: 'border-amber-400/50 bg-amber-500/5',
  },
  mastered: {
    label: 'Đã vững kiến thức',
    badgeClass: 'bg-emerald-600 text-white',
    barClass: 'bg-emerald-500',
    cardClass: 'border-emerald-400/45 bg-emerald-500/5',
  },
};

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

  // Keyboard shortcuts for Focus Quiz Studio: 1-4 / A-D to answer, Left/Right arrows to navigate
  useEffect(() => {
    if (!activeChapter || questions.length === 0 || result) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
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
  }, [activeChapter, questions, currentIdx, result]);

  async function startChapterQuiz(chapterId: string) {
    setQuizLoading(true);
    setErrorMsg('');
    setResult(null);
    setAnswers({});
    setCurrentIdx(0);
    setFlippedMap({});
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
      <div className="mx-auto max-w-5xl space-y-6 pb-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              setActiveChapter(null);
              setResult(null);
            }}
            className="nexus-glass inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold text-foreground transition hover:border-primary"
          >
            <ArrowLeft className="h-4 w-4" /> Về Bản đồ Chương Lý thuyết
          </button>
          <GlowPillButton
            variant="primary"
            onClick={() => void startChapterQuiz(activeChapter.id)}
            className="h-10 px-5 text-xs"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Kiểm tra lại Chương này
          </GlowPillButton>
        </div>

        {/* Summary Diagnostic Card */}
        <MagicGlassCard tone={result.passed ? 'emerald' : 'amber'} className="p-6 sm:p-8">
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
                  'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold',
                  result.passed
                    ? 'bg-emerald-600 text-white'
                    : 'bg-amber-600 text-white'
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
          <MagicGlassCard tone="indigo" className="p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/70 pb-3">
              <div>
                <h3 className="text-base font-extrabold text-foreground sm:text-lg">
                  Bản Đồ Lỗ Hổng Từng Bài Học / Chuyên Đề
                </h3>
                <p className="text-xs text-muted-foreground">
                  Xếp từ phần kiến thức yếu nhất lên đầu — Đỏ (&lt; 50%) • Vàng (50–79%) • Xanh (≥ 80%)
                </p>
              </div>
            </div>

            <div className="mt-4 space-y-3">
              {result.lessonBreakdown.map((item) => {
                const meta = LESSON_STATUS_META[item.status];
                const primaryVideo = item.videos[0] || null;
                return (
                  <div
                    key={item.unit_id}
                    className={cn(
                      'flex flex-col justify-between gap-3 rounded-2xl border p-4 sm:flex-row sm:items-center',
                      meta.cardClass
                    )}
                  >
                    <div className="min-w-0 flex-1 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={cn('rounded-full px-2.5 py-0.5 text-[10px] font-extrabold', meta.badgeClass)}>
                          {meta.label}
                        </span>
                        <span className="text-xs font-extrabold tabular-nums text-foreground">
                          {item.correct}/{item.total} câu đúng ({item.pct}%)
                        </span>
                      </div>
                      <h4 className="font-display text-sm font-extrabold text-foreground">{item.unit_title}</h4>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-foreground/10">
                        <div
                          className={cn('h-full rounded-full transition-all duration-300', meta.barClass)}
                          style={{ width: `${Math.max(4, item.pct)}%` }}
                        />
                      </div>
                    </div>

                    {primaryVideo && item.status !== 'mastered' && (
                      <button
                        type="button"
                        onClick={() =>
                          onWatchVideo(primaryVideo.video_id, {
                            lessonTitle: item.unit_title,
                            chapterTitle: activeChapter.title,
                          })
                        }
                        className="nexus-glow-btn inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-full bg-primary px-4 text-xs font-extrabold text-primary-foreground transition hover:brightness-110"
                      >
                        <Play className="h-3.5 w-3.5 fill-current" /> Xem lại đúng Video Bài này
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </MagicGlassCard>
        )}

        {/* ĐỀ XUẤT VIDEO HỌC LẠI LIÊN QUAN */}
        <MagicGlassCard tone="cyan" className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/70 pb-3">
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-600 text-white shadow">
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
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {result.recommendedVideos.map((vid) => (
                <div
                  key={vid.video_id}
                  className="flex flex-col justify-between gap-3 rounded-2xl border-2 border-cyan-500/40 bg-card/90 p-4 shadow-sm transition hover:border-cyan-500"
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
                    className="nexus-glow-btn inline-flex h-10 w-full items-center justify-center gap-2 rounded-full bg-cyan-600 px-4 text-xs font-extrabold text-white transition hover:bg-cyan-500"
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
          <MagicGlassCard tone="violet" className="p-5 sm:p-6">
            <div className="mb-4 flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-600 text-white shadow">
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

            <div className="grid gap-3 md:grid-cols-2">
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
                      <div className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-2xl border-2 border-violet-500/50 bg-card/95 p-4 shadow-md">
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
                      <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-2xl border-2 border-emerald-500 bg-emerald-50 p-4 text-emerald-950 shadow-md dark:bg-emerald-950/90 dark:text-emerald-100">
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
  // MÀN HÌNH 2: PHÒNG THI TẬP TRUNG (FOCUS QUIZ STUDIO — TỪNG CÂU MỘT + LƯỚI 1-30)
  // =========================================================================
  if (activeChapter && questions.length > 0) {
    const safeIdx = Math.min(currentIdx, questions.length - 1);
    const activeQ = questions[safeIdx];
    const progressPct = Math.round((answeredCount / questions.length) * 100);

    return (
      <div className="mx-auto max-w-6xl space-y-5 pb-8">
        {/* Top Focus Bar */}
        <div className="nexus-glass flex flex-wrap items-center justify-between gap-3 rounded-[1.5rem] px-4 py-3 sm:px-5">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setActiveChapter(null);
                setQuestions([]);
                setCurrentIdx(0);
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/90 px-3.5 py-1.5 text-xs font-extrabold text-foreground transition hover:border-primary"
            >
              <ArrowLeft className="h-4 w-4" /> Đổi Chương
            </button>
            <div className="min-w-0">
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-primary">
                {activeChapter.course_title} • Focus Quiz Studio
              </div>
              <h2 className="truncate font-display text-sm font-extrabold text-foreground sm:text-base">
                {activeChapter.title}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden w-36 sm:block">
              <div className="mb-1 flex justify-between text-[10px] font-bold text-muted-foreground">
                <span>Tiến độ</span>
                <span>{progressPct}%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-foreground/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-violet-500 to-teal-500 transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
            <span className="rounded-full bg-primary px-3.5 py-1.5 text-xs font-extrabold text-primary-foreground shadow-sm">
              Đã chọn {answeredCount}/{questions.length}
            </span>
          </div>
        </div>

        {/* 2-Column Focus Quiz Workspace */}
        <div className="grid items-start gap-5 lg:grid-cols-12">
          {/* LEFT STAGE (8/12): SINGLE FOCUSED QUESTION */}
          <div className="space-y-4 lg:col-span-8">
            <MagicGlassCard tone="violet" featured className="p-6 sm:p-8">
              <div className="flex items-center justify-between gap-2 border-b border-border/60 pb-4">
                <span className="inline-flex items-center gap-2 rounded-full bg-violet-600 px-3.5 py-1 text-xs font-extrabold text-white shadow-sm">
                  Câu {safeIdx + 1} / {questions.length}
                </span>
                <span className="text-xs font-bold text-muted-foreground">
                  {answers[activeQ.id] ? `Đã chọn đáp án ${answers[activeQ.id]}` : 'Chạm chọn 1 đáp án đúng nhất'}
                </span>
              </div>

              <div className="my-6 font-display text-base font-bold leading-relaxed text-foreground sm:text-xl">
                <RichMathText text={activeQ.prompt} />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {activeQ.options.map((opt) => {
                  const picked = answers[activeQ.id] === opt.key;
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, [activeQ.id]: opt.key }))}
                      className={cn(
                        'flex items-center gap-3 rounded-2xl border-2 p-4 text-left text-sm font-bold transition-all',
                        picked
                          ? 'border-primary bg-primary/15 text-foreground shadow-md ring-2 ring-primary/25'
                          : 'border-border/80 bg-card/90 text-foreground hover:-translate-y-0.5 hover:border-primary/60'
                      )}
                    >
                      <span
                        className={cn(
                          'flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-xs font-black transition-colors',
                          picked ? 'bg-primary text-primary-foreground' : 'bg-muted text-foreground'
                        )}
                      >
                        {opt.key}
                      </span>
                      <span className="min-w-0 flex-1">
                        <RichMathText text={opt.text} />
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Prev / Next Navigation + Keyboard Hint */}
              <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-border/60 pt-5">
                <button
                  type="button"
                  disabled={safeIdx === 0}
                  onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                  className="nexus-glass inline-flex h-11 items-center gap-1.5 rounded-full px-5 text-xs font-extrabold text-foreground transition hover:border-primary disabled:opacity-40"
                >
                  <ArrowLeft className="h-4 w-4" /> Câu trước
                </button>
                <span className="hidden text-[11px] font-semibold text-muted-foreground sm:inline">
                  Phím tắt: <strong>1–4</strong> chọn đáp án • <strong>← / →</strong> chuyển câu
                </span>
                <button
                  type="button"
                  disabled={safeIdx >= questions.length - 1}
                  onClick={() => setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))}
                  className="nexus-glow-btn inline-flex h-11 items-center gap-1.5 rounded-full bg-primary px-6 text-xs font-extrabold text-primary-foreground transition hover:brightness-110 disabled:opacity-40"
                >
                  Câu tiếp theo <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </MagicGlassCard>
          </div>

          {/* RIGHT STICKY PANEL (4/12): 1-30 QUESTION NAVIGATOR GRID + SUBMIT */}
          <aside className="space-y-4 lg:sticky lg:top-24 lg:col-span-4">
            <MagicGlassCard tone="indigo" className="p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                  Bảng Câu Hỏi (1–{questions.length})
                </span>
                <span className="text-[11px] font-bold text-muted-foreground">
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
                          ? 'bg-violet-600 text-white shadow-md ring-2 ring-violet-400/60'
                          : isAnswered
                            ? 'bg-emerald-500/20 text-emerald-800 ring-1 ring-emerald-500/40 dark:text-emerald-200'
                            : 'bg-card/85 text-muted-foreground ring-1 ring-border/70 hover:text-foreground'
                      )}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3 text-[10px] font-bold text-muted-foreground">
                <span className="inline-flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded-full bg-violet-600" /> Đang xem
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" /> Đã chọn
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/30" /> Chưa làm
                </span>
              </div>

              <div className="mt-5 space-y-2.5 border-t border-border/60 pt-4">
                {answeredCount < questions.length && (
                  <button
                    type="button"
                    onClick={() => {
                      const nextUnanswered = questions.findIndex((q, i) => i > safeIdx && !answers[q.id]);
                      const firstUnanswered = questions.findIndex((q) => !answers[q.id]);
                      const target = nextUnanswered >= 0 ? nextUnanswered : firstUnanswered;
                      if (target >= 0) setCurrentIdx(target);
                    }}
                    className="nexus-glass flex h-10 w-full items-center justify-center gap-1.5 rounded-full text-xs font-extrabold text-foreground transition hover:border-primary hover:text-primary"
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
      </div>
    );
  }

  // =========================================================================
  // MÀN HÌNH 1: BẢN ĐỒ CHƯƠNG PHÒNG LÝ THUYẾT
  // =========================================================================
  return (
    <div className="mx-auto max-w-6xl space-y-6 pb-8">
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
            {/* LEFT STICKY CONTROL COLUMN (4/12) */}
            <aside className="space-y-4 lg:sticky lg:top-24 lg:col-span-4">
              {/* Mastery Overview Card */}
              <MagicGlassCard tone="violet" className="p-5">
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-violet-700 dark:text-violet-300">
                  Mức Độ Thành Thạo Lý Thuyết
                </div>
                <div className="mt-4 flex items-center gap-4">
                  <VisionProgressRing
                    percent={masteryPct}
                    size={82}
                    strokeWidth={7}
                    tone={masteryPct >= 70 ? 'emerald' : 'violet'}
                    label={`${masteryPct}%`}
                    sublabel={`${passedChapters}/${courseChapters.length} vững`}
                  />
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="font-display text-sm font-extrabold text-foreground">
                      {currentCourse?.title || 'Chọn khối lớp'}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Đã kiểm tra <strong>{attemptedChapters}/{courseChapters.length}</strong> chương.
                    </p>
                  </div>
                </div>
              </MagicGlassCard>

              {/* Vertical Course Rail */}
              <MagicGlassCard className="p-4">
                <div className="mb-2.5 text-[11px] font-extrabold uppercase tracking-wider text-muted-foreground">
                  Chọn Khối Lớp
                </div>
                <div className="space-y-1.5">
                  {courses.map((cr) => {
                    const active = currentCourse?.id === cr.id;
                    const doneCnt = cr.chapters.filter((ch) => ch.lastResult?.passed).length;
                    return (
                      <button
                        key={cr.id}
                        type="button"
                        onClick={() => setSelectedCourseId(cr.id)}
                        className={cn(
                          'flex w-full items-center justify-between rounded-2xl px-3.5 py-2.5 text-left text-xs font-extrabold transition-all',
                          active
                            ? 'bg-primary text-primary-foreground shadow-sm'
                            : 'bg-card/75 text-foreground ring-1 ring-border/60 hover:bg-muted'
                        )}
                      >
                        <span className="truncate">{cr.title}</span>
                        <span
                          className={cn(
                            'ml-2 shrink-0 rounded-full px-2 py-0.5 text-[10px] tabular-nums',
                            active ? 'bg-white/20 text-white' : 'bg-muted text-muted-foreground'
                          )}
                        >
                          {doneCnt}/{cr.chapters.length}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Quiz Size Selector */}
                <div className="mt-4 border-t border-border/60 pt-4">
                  <div className="mb-2 text-[11px] font-extrabold uppercase tracking-wider text-muted-foreground">
                    Số câu mỗi lần chẩn đoán
                  </div>
                  <div className="grid grid-cols-3 gap-1.5 rounded-2xl bg-muted/80 p-1">
                    {([20, 25, 30] as const).map((cnt) => (
                      <button
                        key={cnt}
                        type="button"
                        onClick={() => setQuizCount(cnt)}
                        className={cn(
                          'rounded-xl py-2 text-xs font-extrabold transition',
                          quizCount === cnt
                            ? 'bg-violet-600 text-white shadow-sm'
                            : 'text-muted-foreground hover:text-foreground'
                        )}
                      >
                        {cnt} câu
                      </button>
                    ))}
                  </div>
                </div>
              </MagicGlassCard>
            </aside>

            {/* RIGHT CHAPTER ROADMAP (8/12) */}
            <div className="space-y-3.5 lg:col-span-8">
              {courseChapters.map((ch, idx) => {
                const statusTone = ch.lastResult
                  ? ch.lastResult.passed
                    ? 'emerald'
                    : 'amber'
                  : 'default';
                const pct = ch.lastResult ? ch.lastResult.pct : 0;
                return (
                  <MagicGlassCard
                    key={ch.id}
                    tone={statusTone}
                    hoverLift
                    className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className={cn(
                          'flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl font-display text-sm font-black shadow-sm',
                          ch.lastResult
                            ? ch.lastResult.passed
                              ? 'bg-emerald-600 text-white'
                              : 'bg-amber-500 text-slate-950'
                            : 'bg-violet-600/15 text-violet-700 ring-1 ring-violet-500/30 dark:text-violet-200'
                        )}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </div>
                      <div className="min-w-0 space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={cn(
                              'rounded-full px-2.5 py-0.5 text-[10px] font-extrabold',
                              ch.lastResult
                                ? ch.lastResult.passed
                                  ? 'bg-emerald-600 text-white'
                                  : 'bg-amber-600 text-white'
                                : 'bg-violet-600/15 text-violet-800 dark:text-violet-200'
                            )}
                          >
                            {ch.lastResult
                              ? ch.lastResult.passed
                                ? `✓ Đã vững • ${ch.lastResult.pct}%`
                                : `⚠ Cần ôn lại • ${ch.lastResult.pct}%`
                              : 'Chưa kiểm tra'}
                          </span>
                          <span className="text-[11px] font-bold text-muted-foreground">
                            {ch.totalPool} câu lý thuyết • {ch.videoCount} video
                          </span>
                        </div>
                        <h3 className="font-display text-base font-extrabold leading-snug text-foreground">
                          {ch.title}
                        </h3>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center justify-between gap-3 border-t border-border/50 pt-3 sm:border-t-0 sm:pt-0">
                      {ch.lastResult && (
                        <VisionProgressRing
                          percent={pct}
                          size={50}
                          strokeWidth={5}
                          tone={ch.lastResult.passed ? 'emerald' : 'amber'}
                          label={`${pct}%`}
                        />
                      )}
                      <button
                        type="button"
                        disabled={quizLoading}
                        onClick={() => void startChapterQuiz(ch.id)}
                        className="nexus-glow-btn inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-full bg-primary px-5 text-xs font-extrabold text-primary-foreground transition hover:brightness-110"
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
                  </MagicGlassCard>
                );
              })}
            </div>
          </div>
        );
      })()}
    </div>
  );
}
