import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookCheck,
  BookOpen,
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
import { VisionProgressRing } from '@/components/ui/nexus-primitives';
import { TealReveal } from '@/components/ui/TealGlassPrimitives';
import { apiRequest } from '@/lib/api';
import { cn } from '@/lib/utils';
import { CartoonIcon } from '@/components/ui/CartoonIcon';
import { triggerCartoonBurst } from '@/components/cartoon/CartoonBurstFx';
import { ArcanumQuestBar } from '@/components/cartoon/ArcanumQuestBar';
import { triggerConfettiCelebrate } from '@/components/cartoon/ConfettiCelebrate';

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
    label: 'Hổng < 50% — Cần học lại',
    badgeClass: 'bg-gradient-to-r from-rose-600 to-orange-500 text-white shadow-sm',
    barClass: 'bg-gradient-to-r from-rose-500 to-orange-500',
    cardClass:
      'border border-rose-200 border-l-4 border-l-rose-600 bg-white dark:border-rose-800/70 dark:border-l-rose-500 dark:bg-slate-900',
    pctClass: 'text-rose-700 dark:text-rose-300',
  },
  review: {
    label: 'Cần ôn (50–79%)',
    badgeClass: 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-sm',
    barClass: 'bg-gradient-to-r from-amber-500 to-orange-500',
    cardClass:
      'border border-amber-200 border-l-4 border-l-amber-500 bg-white dark:border-amber-800/70 dark:border-l-amber-400 dark:bg-slate-900',
    pctClass: 'text-amber-800 dark:text-amber-300',
  },
  mastered: {
    label: 'Đạt ≥ 80% — Vững kiến thức',
    badgeClass: 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-sm',
    barClass: 'bg-gradient-to-r from-emerald-500 to-teal-500',
    cardClass:
      'border border-emerald-200 border-l-4 border-l-emerald-600 bg-white dark:border-emerald-800/70 dark:border-l-emerald-500 dark:bg-slate-900',
    pctClass: 'text-emerald-700 dark:text-emerald-300',
  },
};

interface CourseVibrantPalette {
  activeClass: string;
  barClass: string;
  borderClass: string;
  btnClass: string;
  ringTone: 'emerald' | 'amber' | 'cyan' | 'violet';
}

function getCourseVibrantPalette(title?: string): CourseVibrantPalette {
  const t = (title || '').toLowerCase();
  if (t.includes('10') || t.includes('vào 10')) {
    return {
      activeClass: 'bg-gradient-to-r from-rose-600 to-orange-500 text-white shadow-md shadow-rose-500/25',
      barClass: 'bg-gradient-to-r from-rose-500 to-orange-500',
      borderClass: 'border-rose-300 dark:border-rose-700/80',
      btnClass: 'btn-vibrant-rose',
      ringTone: 'amber',
    };
  }
  if (t.includes('6')) {
    return {
      activeClass: 'bg-gradient-to-r from-sky-600 to-blue-600 text-white shadow-md shadow-sky-500/25',
      barClass: 'bg-gradient-to-r from-sky-500 to-blue-600',
      borderClass: 'border-sky-300 dark:border-sky-700/80',
      btnClass: 'btn-vibrant-sky',
      ringTone: 'cyan',
    };
  }
  if (t.includes('7')) {
    return {
      activeClass: 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-500/25',
      barClass: 'bg-gradient-to-r from-emerald-500 to-teal-600',
      borderClass: 'border-emerald-300 dark:border-emerald-700/80',
      btnClass: 'btn-vibrant-emerald',
      ringTone: 'emerald',
    };
  }
  if (t.includes('8')) {
    return {
      activeClass: 'bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-md shadow-amber-500/25',
      barClass: 'bg-gradient-to-r from-amber-500 to-orange-600',
      borderClass: 'border-amber-300 dark:border-amber-700/80',
      btnClass: 'btn-vibrant-amber',
      ringTone: 'amber',
    };
  }
  return {
    activeClass: 'bg-gradient-to-r from-violet-600 to-pink-600 text-white shadow-md shadow-violet-500/25',
    barClass: 'bg-gradient-to-r from-violet-500 to-pink-600',
    borderClass: 'border-violet-300 dark:border-violet-700/80',
    btnClass: 'btn-vibrant-violet',
    ringTone: 'violet',
  };
}

function resolveLessonStatus(item: LessonBreakdownItem): LessonBreakdownItem['status'] {
  if (typeof item.pct === 'number') {
    if (item.pct >= 80) return 'mastered';
    if (item.pct >= 50) return 'review';
    return 'weak';
  }
  return item.status;
}

export interface SavedTheoryDiagnosticSession {
  selectedCourseId: string;
  activeChapter: { id: string; title: string; course_title: string };
  result: SubmitResult;
  flippedMap: Record<string, boolean>;
  lastOpenedVideoId?: string;
}

export function TheoryLabView({
  onWatchVideo,
  onGoStudent,
  savedSession = null,
  onSaveSession,
  sessionWatchedVideoIds = [],
  onClearSessionWatched,
}: {
  onWatchVideo: (videoId: string, context?: { lessonTitle: string; chapterTitle: string }) => void;
  onGoStudent: () => void;
  savedSession?: SavedTheoryDiagnosticSession | null;
  onSaveSession?: (session: SavedTheoryDiagnosticSession | null) => void;
  sessionWatchedVideoIds?: string[];
  onClearSessionWatched?: () => void;
}) {
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [courses, setCourses] = useState<TheoryCourseGroup[]>([]);
  const [selectedCourseId, setSelectedCourseId] = useState<string>(savedSession?.selectedCourseId || '');
  const [quizCount, setQuizCount] = useState<20 | 25 | 30>(20);

  // Active quiz state (auto-restored from parent state when returning from watching a remediation video)
  const [quizLoading, setQuizLoading] = useState(false);
  const [activeChapter, setActiveChapter] = useState<{ id: string; title: string; course_title: string } | null>(
    savedSession?.activeChapter || null
  );
  const [questions, setQuestions] = useState<TheoryQuizQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<SubmitResult | null>(savedSession?.result || null);
  const [flippedMap, setFlippedMap] = useState<Record<string, boolean>>(savedSession?.flippedMap || {});
  const [lastOpenedVideoId, setLastOpenedVideoId] = useState<string>(savedSession?.lastOpenedVideoId || '');
  const [zoomImageUrl, setZoomImageUrl] = useState<string | null>(null);
  const [showGuideModal, setShowGuideModal] = useState(false);
  const [studyMode, setStudyMode] = useState<'flashcard' | 'mindmap' | 'diagnostic'>('diagnostic');

  // Persist active diagnostic result in parent App state across tab switches
  useEffect(() => {
    if (!onSaveSession) return;
    if (activeChapter && result) {
      onSaveSession({
        selectedCourseId,
        activeChapter,
        result,
        flippedMap,
        lastOpenedVideoId,
      });
    }
  }, [selectedCourseId, activeChapter, result, flippedMap, lastOpenedVideoId, onSaveSession]);

  // When returning from StudentPortal after watching a video, scroll smoothly to the recommended video list
  useEffect(() => {
    if (!savedSession?.lastOpenedVideoId || !activeChapter || !result) return;
    const timer = window.setTimeout(() => {
      const el = document.getElementById('theory-remediation-videos');
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 150);
    return () => window.clearTimeout(timer);
  }, []);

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
    onSaveSession?.(null);
    onClearSessionWatched?.();
    setLastOpenedVideoId('');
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
      if (res.passed || res.pct >= 80) {
        triggerCartoonBurst(null, 'victory');
        triggerConfettiCelebrate('victory');
      }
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
  // MÀN HÌNH 3: PHIẾU CHẨN ĐOÁN 3 MÀU & ĐỀ XUẤT VIDEO HỌC LẠI
  // =========================================================================
  if (activeChapter && result) {
    const isVideoWatchedInSession = (vidId: string, apiWatched?: boolean) =>
      Boolean(apiWatched) || sessionWatchedVideoIds.includes(vidId);
    const nextUnwatchedVideoId =
      result.recommendedVideos.find((v) => !isVideoWatchedInSession(v.video_id, v.watched))?.video_id || null;

    const handleOpenDiagnosticVideo = (videoId: string, context: { lessonTitle: string; chapterTitle: string }) => {
      setLastOpenedVideoId(videoId);
      onSaveSession?.({
        selectedCourseId,
        activeChapter,
        result,
        flippedMap,
        lastOpenedVideoId: videoId,
      });
      onWatchVideo(videoId, context);
    };

    return (
      <div className="mx-auto max-w-5xl space-y-6 overflow-x-clip pb-8">
        <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4">
          <button
            type="button"
            onClick={() => {
              onSaveSession?.(null);
              onClearSessionWatched?.();
              setLastOpenedVideoId('');
              setActiveChapter(null);
              setResult(null);
            }}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-extrabold text-slate-800 shadow-sm transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
          >
            <ArrowLeft className="h-4 w-4" /> Về Bản đồ Chương Lý thuyết
          </button>
          <button
            type="button"
            onClick={() => void startChapterQuiz(activeChapter.id)}
            className="btn-teal-primary inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-xl px-5 text-xs font-extrabold"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Kiểm tra lại Chương này
          </button>
        </div>

        {/* Summary Diagnostic Card — Clean 1px Card */}
          <div
            className={cn(
              'teal-glass-card border-t-4 p-6 sm:p-8',
              result.passed ? 'border-t-emerald-600 dark:border-t-emerald-500' : 'border-t-amber-500 dark:border-t-amber-400'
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
                  result.passed ? 'bg-emerald-600 text-white' : 'bg-amber-500 text-slate-950'
                )}
              >
                {result.passed ? (
                  <>
                    <CheckCircle2 className="h-4 w-4" /> Đạt ≥ 80% — Đã vững Lý thuyết Chương!
                  </>
                ) : (
                  <>
                    <AlertTriangle className="h-4 w-4" /> Phát hiện {result.wrongItems.length} lỗ hổng lý thuyết cần củng cố
                  </>
                )}
              </span>
              <h2 className="font-display text-xl font-extrabold text-slate-900 dark:text-white sm:text-2xl">
                Chẩn đoán: {activeChapter.title}
              </h2>
              {result.prevPct !== null && result.prevPct !== undefined && (
                <div
                  className={cn(
                    'inline-flex flex-wrap items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-extrabold',
                    (result.deltaPct || 0) > 0
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-200'
                      : result.deltaPct === 0
                        ? 'border-slate-300 bg-slate-100 text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                        : 'border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-200'
                  )}
                >
                  {(result.deltaPct || 0) > 0
                    ? `Tiến bộ +${result.deltaPct}% so với lần trước (${result.prevPct}% → ${result.pct}%)${result.improvementXp ? ` • +${result.improvementXp} XP thưởng` : ''}`
                    : result.deltaPct === 0
                      ? `Giữ vững mức ${result.pct}% so với lần trước`
                      : `Lần trước: ${result.prevPct}% → Lần này: ${result.pct}% (${result.deltaPct}%)`}
                </div>
              )}
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {result.passed
                  ? 'Tuyệt vời! Em đã nắm chắc phần lớn định lí và công thức cốt lõi của chương. Em có thể xem nhanh bản đồ từng bài và video củng cố bên dưới hoặc chuyển sang Chinh phục Kho Game 4 Ải!'
                  : 'Hệ thống đã phân tích chính xác tỉ lệ đúng theo từng Bài học / Chuyên đề bên dưới (xếp từ Bài hổng nhất lên đầu) để em bấm xem lại đúng Video đang thiếu!'}
              </p>
            </div>
          </div>
          </div>

        {/* BẢN ĐỒ THÀNH THẠO THEO TỪNG BÀI HỌC (ĐỎ / VÀNG / XANH) */}
        {result.lessonBreakdown && result.lessonBreakdown.length > 0 && (
          <div className="teal-glass-card p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-700 sm:gap-4">
              <div className="min-w-0 flex-1">
                <h3 className="font-display text-base font-extrabold text-slate-900 dark:text-white sm:text-lg">
                  Bản Đồ Lỗ Hổng 3 Màu Theo Từng Bài Học
                </h3>
                <p className="mt-0.5 text-xs font-medium text-slate-600 dark:text-slate-300">
                  Xếp từ phần kiến thức yếu nhất lên đầu — Đỏ (&lt; 50%: Hổng) • Vàng (50–79%: Cần ôn) • Xanh (≥ 80%: Đạt)
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap items-center gap-1.5 text-[11px] font-extrabold">
                <span className="rounded-full bg-rose-600 px-2.5 py-0.5 text-white">&lt; 50% Hổng</span>
                <span className="rounded-full bg-amber-500 px-2.5 py-0.5 text-slate-950">50–79% Cần ôn</span>
                <span className="rounded-full bg-emerald-600 px-2.5 py-0.5 text-white">≥ 80% Đạt</span>
              </div>
            </div>

            <div className="mt-4 space-y-3.5">
              {result.lessonBreakdown.map((item) => {
                const level = resolveLessonStatus(item);
                const meta = LESSON_STATUS_META[level];
                const primaryVideo = item.videos[0] || null;
                return (
                  <div
                    key={item.unit_id}
                    className={cn(
                      'flex flex-col justify-between gap-4 rounded-xl p-4 shadow-sm transition-all sm:flex-row sm:items-center sm:p-5',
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
                      <h4 className="font-display text-sm font-extrabold text-slate-900 dark:text-white sm:text-base">
                        {item.unit_title}
                      </h4>
                      <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                        <div
                          className={cn('h-full rounded-full transition-all duration-500', meta.barClass)}
                          style={{ width: `${Math.max(4, Math.min(100, item.pct))}%` }}
                        />
                      </div>
                    </div>

                    {primaryVideo && level !== 'mastered' && (() => {
                      const alreadyWatched = isVideoWatchedInSession(primaryVideo.video_id, primaryVideo.watched);
                      return (
                        <button
                          type="button"
                          onClick={() =>
                            handleOpenDiagnosticVideo(primaryVideo.video_id, {
                              lessonTitle: item.unit_title,
                              chapterTitle: activeChapter.title,
                            })
                          }
                          className={cn(
                            'inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-xl px-4 text-xs font-extrabold',
                            alreadyWatched
                              ? 'btn-vibrant-emerald'
                              : level === 'weak'
                                ? 'btn-vibrant-rose'
                                : 'btn-vibrant-amber'
                          )}
                        >
                          {alreadyWatched ? (
                            <>
                              <CheckCircle2 className="h-3.5 w-3.5" /> Đã xem xong • Xem lại
                            </>
                          ) : (
                            <>
                              <Play className="h-3.5 w-3.5 fill-current" /> Xem ngay Video bài này
                            </>
                          )}
                        </button>
                      );
                    })()}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ĐỀ XUẤT VIDEO HỌC LẠI LIÊN QUAN */}
        <div id="theory-remediation-videos" className="teal-glass-card scroll-mt-24 p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3.5 dark:border-slate-700">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-white dark:bg-primary dark:text-slate-950">
                <Video className="h-4 w-4" />
              </span>
              <div>
                <h3 className="font-display text-base font-extrabold text-slate-900 dark:text-white sm:text-lg">
                  Video Bài Giảng Đề Xuất Học Lại
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  Tự động chọn từ chính chương {activeChapter.title} • Đánh dấu tự động sau khi xem xong để xem tiếp video kế
                </p>
              </div>
            </div>
            {result.recommendedVideos.length > 0 && (
              <span className="rounded-full bg-violet-100 px-3 py-1 text-[11px] font-extrabold text-violet-900 dark:bg-violet-950/70 dark:text-violet-200">
                Đã xem {result.recommendedVideos.filter((v) => isVideoWatchedInSession(v.video_id, v.watched)).length}/{result.recommendedVideos.length} video
              </span>
            )}
          </div>

          {result.recommendedVideos.length === 0 ? (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs font-semibold text-slate-600 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300">
              <span>Chương này hiện chưa có video xuất bản riêng. Em hãy ôn nhanh bằng thẻ lật bên dưới hoặc vào thư viện lớp học nhé!</span>
              <Button size="sm" onClick={onGoStudent} className="rounded-xl">
                Mở Phòng học
              </Button>
            </div>
          ) : (
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {result.recommendedVideos.map((vid) => {
                const watchedDone = isVideoWatchedInSession(vid.video_id, vid.watched);
                const isNextUp = !watchedDone && vid.video_id === nextUnwatchedVideoId;
                return (
                  <div
                    key={vid.video_id}
                    className={cn(
                      'flex flex-col justify-between gap-3.5 rounded-xl border p-4 transition',
                      watchedDone
                        ? 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-700/80 dark:bg-emerald-950/30'
                        : isNextUp
                          ? 'border-2 border-violet-500 bg-violet-50/70 shadow-md dark:border-violet-400 dark:bg-violet-950/35'
                          : 'border-slate-200 bg-slate-50/70 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-800/60 dark:hover:border-slate-500'
                    )}
                  >
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-extrabold">
                        <span className="rounded-full bg-slate-900 px-2.5 py-0.5 text-white dark:bg-slate-700 dark:text-slate-100">
                          {vid.unit_title || vid.lesson_title}
                        </span>
                        {typeof vid.lesson_pct === 'number' && (
                          <span
                            className={cn(
                              'rounded-full px-2 py-0.5',
                              vid.lesson_pct < 50
                                ? 'bg-rose-100 text-rose-800 dark:bg-rose-950/70 dark:text-rose-200'
                                : vid.lesson_pct < 80
                                  ? 'bg-amber-100 text-amber-900 dark:bg-amber-950/70 dark:text-amber-200'
                                  : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-200'
                            )}
                          >
                            Đạt {vid.lesson_pct}%
                          </span>
                        )}
                        {watchedDone ? (
                          <span className="rounded-full bg-emerald-600 px-2.5 py-0.5 text-white">
                            ✓ Đã xem xong
                          </span>
                        ) : isNextUp ? (
                          <span className="rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 px-2.5 py-0.5 text-white">
                            ▶ Video tiếp theo cần xem
                          </span>
                        ) : (
                          <span className="rounded-full bg-rose-100 px-2 py-0.5 text-rose-800 dark:bg-rose-950/70 dark:text-rose-200">
                            Chưa xem
                          </span>
                        )}
                      </div>
                      <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">{vid.video_title}</h4>
                      <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">💡 {vid.reason}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        handleOpenDiagnosticVideo(vid.video_id, {
                          lessonTitle: vid.unit_title || vid.lesson_title,
                          chapterTitle: activeChapter.title,
                        })
                      }
                      className={cn(
                        'inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl px-4 text-xs font-extrabold',
                        watchedDone ? 'btn-vibrant-emerald' : isNextUp ? 'btn-vibrant-violet' : 'btn-vibrant-sky'
                      )}
                    >
                      {watchedDone ? (
                        <>
                          <CheckCircle2 className="h-3.5 w-3.5" /> Đã xem • Xem lại bài giảng
                        </>
                      ) : isNextUp ? (
                        <>
                          <Play className="h-3.5 w-3.5 fill-current" /> Xem ngay bài giảng này (Tiếp theo)
                        </>
                      ) : (
                        <>
                          <Play className="h-3.5 w-3.5 fill-current" /> Xem ngay bài giảng này
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* THẺ LẬT 3D ÔN NGAY CÁC CÂU LÝ THUYẾT VỪA LÀM SAI */}
        {result.wrongItems.length > 0 && (
          <div className="teal-glass-card p-5 sm:p-6">
            <div className="mb-4 flex items-center gap-3 border-b border-slate-200 pb-3.5 dark:border-slate-700">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-white dark:bg-primary dark:text-slate-950">
                <RotateCw className="h-4 w-4" />
              </span>
              <div>
                <h3 className="font-display text-base font-extrabold text-slate-900 dark:text-white sm:text-lg">
                  Thẻ Lật 3D — Ôn Ngay {result.wrongItems.length} Kiến Thức Vừa Nhầm
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300">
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
                    className="perspective-1000 block min-h-[160px] w-full text-left"
                  >
                    <div
                      className={cn(
                        'preserve-3d relative h-full min-h-[160px] w-full transition-transform duration-500',
                        flipped ? 'rotate-y-180' : ''
                      )}
                    >
                      <div className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-2xl border-[1.5px] border-slate-300 bg-slate-50 p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800/80">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                          Câu nhầm #{idx + 1} • Chạm để lật xem chuẩn SGK
                        </span>
                        <div className="my-2 text-sm font-bold text-slate-900 dark:text-white">
                          <RichMathText text={wi.cardFront} />
                        </div>
                        <span className="text-[11px] font-bold text-rose-700 dark:text-rose-300">
                          Em đã chọn: {wi.chosenKey || 'Chưa chọn'} • Đáp án đúng: {wi.correctKey}
                        </span>
                      </div>
                      <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-2xl border-2 border-emerald-600 bg-emerald-50 p-4 text-emerald-950 shadow-sm dark:border-emerald-500 dark:bg-emerald-950/85 dark:text-emerald-100">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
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
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // MÀN HÌNH 2: PHÒNG THI TẬP TRUNG (FOCUS QUIZ STUDIO — EDITORIAL CONTRAST)
  // =========================================================================
  if (activeChapter && questions.length > 0) {
    const safeIdx = Math.min(currentIdx, questions.length - 1);
    const activeQ = questions[safeIdx];
    const activeImageUrl = activeQ.image_url?.trim() || '';
    const progressPct = Math.round((answeredCount / questions.length) * 100);

    return (
      <div className="mx-auto max-w-6xl space-y-6 overflow-x-clip pb-8">
        {/* Top Focus Bar — Teal Glassmorphism */}
        <div className="teal-glass-card flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:gap-4 sm:px-5">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setActiveChapter(null);
                setQuestions([]);
                setCurrentIdx(0);
                setZoomImageUrl(null);
              }}
              className="btn-teal-glass inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl px-3.5 py-1.5 text-xs font-extrabold"
            >
              <ArrowLeft className="h-4 w-4" /> Đổi Chương
            </button>
            <div className="min-w-0 flex-1">
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-teal-700 dark:text-teal-300">
                {activeChapter.course_title} • Chẩn đoán Lý thuyết
              </div>
              <h2 className="font-display truncate text-sm font-extrabold text-slate-900 dark:text-white sm:text-base">
                {activeChapter.title}
              </h2>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <div className="hidden w-36 sm:block">
              <div className="mb-1 flex justify-between text-[10px] font-extrabold text-slate-600 dark:text-slate-300">
                <span>Tiến độ</span>
                <span className="tabular-nums text-slate-900 dark:text-white">{progressPct}%</span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#0F766E] via-[#0D9488] to-[#0891B2] transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
            <span className="rounded-xl bg-gradient-to-r from-[#0F766E] via-[#0D9488] to-[#0891B2] px-3.5 py-1.5 text-xs font-extrabold text-white shadow-sm tabular-nums">
              Đã chọn {answeredCount}/{questions.length}
            </span>
          </div>
        </div>

        {/* 2-Column Focus Quiz Workspace */}
        <div className="grid items-start gap-5 lg:grid-cols-12">
          {/* LEFT STAGE (8/12): 4-TIER QUESTION CARD */}
          <div className="space-y-4 lg:col-span-8">
            <div className="teal-glass-card p-5 sm:p-7">
              <div className="space-y-5">
                {/* TIER 1 (Header): Question index pill, lesson/topic badge, progress bar */}
                <div className="space-y-3 border-b border-slate-200 pb-4 dark:border-slate-700">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-3.5 py-1 text-xs font-extrabold text-white shadow-sm tabular-nums">
                        Câu {safeIdx + 1}/{questions.length}
                      </span>
                      <span className="inline-flex max-w-full items-center truncate rounded-full border border-violet-200 bg-violet-50 px-3 py-1 text-[11px] font-bold text-violet-900 dark:border-violet-800 dark:bg-violet-950/60 dark:text-violet-200">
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
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#0F766E] via-[#0D9488] to-[#0891B2] transition-all duration-300"
                      style={{ width: `${Math.max(4, Math.round(((safeIdx + 1) / questions.length) * 100))}%` }}
                    />
                  </div>
                </div>

                {/* TIER 2 (Stem): Large readable KaTeX stem */}
                <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-slate-50 p-4 text-lg font-semibold leading-relaxed text-slate-900 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-50 sm:p-5 sm:text-xl">
                  <RichMathText text={activeQ.prompt} />
                </div>

                {/* TIER 3 (Centered Image/SVG — PAPER-WHITE FRAME) */}
                {activeImageUrl && (
                  <div className="rounded-2xl border border-slate-300 bg-white p-3.5 shadow-sm">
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
                            ? 'border-slate-900 bg-slate-100 text-slate-950 shadow-sm dark:border-primary dark:bg-primary/15 dark:text-white'
                            : 'border-slate-200 bg-white text-slate-900 hover:border-slate-400 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-slate-500 dark:hover:bg-slate-800/80'
                        )}
                      >
                        <span
                          className={cn(
                            'flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-black transition-all',
                            picked
                              ? 'bg-slate-900 text-white dark:bg-primary dark:text-slate-950'
                              : 'bg-slate-100 text-slate-800 group-hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-100 dark:group-hover:bg-slate-700'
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
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 dark:border-slate-700">
                  <button
                    type="button"
                    disabled={safeIdx === 0}
                    onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                    className="inline-flex h-11 items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-5 text-xs font-extrabold text-slate-800 transition hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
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
                    className="btn-teal-primary inline-flex h-11 items-center gap-1.5 rounded-xl px-6 text-xs font-extrabold disabled:opacity-40"
                  >
                    Câu tiếp theo <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT STICKY PANEL (4/12): 1-30 QUESTION NAVIGATOR GRID + SUBMIT */}
          <aside className="space-y-4 lg:sticky lg:top-24 lg:col-span-4">
            <div className="teal-glass-card p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase tracking-wider text-slate-900 dark:text-white">
                  Bảng Câu Hỏi (1–{questions.length})
                </span>
                <span className="text-[11px] font-extrabold text-slate-600 tabular-nums dark:text-slate-300">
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
                          ? 'bg-gradient-to-r from-[#0F766E] via-[#0D9488] to-[#0891B2] text-white shadow-sm'
                          : isAnswered
                            ? 'border border-emerald-500 bg-emerald-50 text-emerald-900 dark:border-emerald-500/70 dark:bg-emerald-950/60 dark:text-emerald-200'
                            : 'border border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-400 hover:text-slate-950 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-slate-500 dark:hover:text-white'
                      )}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3 text-[10px] font-bold text-slate-600 dark:text-slate-300">
                <span className="inline-flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-900 dark:bg-primary" /> Đang xem
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" /> Đã chọn
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-600" /> Chưa làm
                </span>
              </div>

              <div className="mt-5 space-y-2.5 border-t border-slate-200 pt-4 dark:border-slate-700">
                {answeredCount < questions.length && (
                  <button
                    type="button"
                    onClick={() => {
                      const nextUnanswered = questions.findIndex((q, i) => i > safeIdx && !answers[q.id]);
                      const firstUnanswered = questions.findIndex((q) => !answers[q.id]);
                      const target = nextUnanswered >= 0 ? nextUnanswered : firstUnanswered;
                      if (target >= 0) setCurrentIdx(target);
                    }}
                    className="flex h-10 w-full items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-slate-50 text-xs font-extrabold text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
                  >
                    Chuyển sang câu chưa làm ({questions.length - answeredCount}) →
                  </button>
                )}
                <button
                  type="button"
                  disabled={submitting || answeredCount === 0}
                  onClick={() => void handleSubmitQuiz()}
                  className="btn-vibrant-emerald inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl px-5 text-xs font-extrabold disabled:opacity-50 sm:text-sm"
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
                </button>
              </div>
            </div>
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
              className="flex max-h-[90vh] w-full max-w-4xl flex-col rounded-2xl bg-white p-4 shadow-2xl sm:p-6"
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
              <div className="flex flex-1 items-center justify-center overflow-auto rounded-xl border border-slate-200 bg-white p-3">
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
  // MÀN HÌNH 1: BẢN ĐỒ CHƯƠNG PHÒNG LÝ THUYẾT (EDITORIAL BOOK V3)
  // =========================================================================
  const courseChapters = currentCourse?.chapters || [];
  const passedChapters = courseChapters.filter((ch) => ch.lastResult?.passed).length;
  const reviewChapters = courseChapters.filter(
    (ch) => ch.lastResult && !ch.lastResult.passed && ch.lastResult.pct >= 50
  ).length;
  const weakChapters = courseChapters.filter(
    (ch) => ch.lastResult && !ch.lastResult.passed && ch.lastResult.pct < 50
  ).length;
  const attemptedChapters = courseChapters.filter((ch) => Boolean(ch.lastResult)).length;
  const masteryPct = courseChapters.length > 0 ? Math.round((passedChapters / courseChapters.length) * 100) : 0;
  const currentPalette = getCourseVibrantPalette(currentCourse?.title);
  const getGradeColorClass = (title?: string, active = false) => {
    const t = (title || '').toLowerCase();
    if (t.includes('6')) {
      return active
        ? 'border-[#0284C7] bg-[#0284C7] text-white shadow-md'
        : 'border-sky-300 bg-sky-50 text-sky-900 hover:bg-sky-100 dark:border-sky-700 dark:bg-sky-950/60 dark:text-sky-200';
    }
    if (t.includes('7')) {
      return active
        ? 'border-[#059669] bg-[#059669] text-white shadow-md'
        : 'border-emerald-300 bg-emerald-50 text-emerald-900 hover:bg-emerald-100 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-200';
    }
    if (t.includes('8')) {
      return active
        ? 'border-[#7C3AED] bg-[#7C3AED] text-white shadow-md'
        : 'border-violet-300 bg-violet-50 text-violet-900 hover:bg-violet-100 dark:border-violet-700 dark:bg-violet-950/60 dark:text-violet-200';
    }
    return active
      ? 'border-[#E11D48] bg-[#E11D48] text-white shadow-md'
      : 'border-rose-300 bg-rose-50 text-rose-900 hover:bg-rose-100 dark:border-rose-700 dark:bg-rose-950/60 dark:text-rose-200';
  };
  const bannerImageSrc = (() => {
    const t = (currentCourse?.title || '').toLowerCase();
    if (t.includes('6')) return '/images/grade-6-editorial.jpg';
    if (t.includes('7')) return '/images/grade-7-editorial.jpg';
    if (t.includes('8')) return '/images/grade-8-editorial.jpg';
    if (t.includes('9') || t.includes('10') || t.includes('vào 10')) return '/images/grade-9-editorial.jpg';
    return '/images/home-theory-editorial.jpg';
  })();

  return (
    <div className="mx-auto max-w-6xl space-y-6 overflow-x-clip pb-8">
      {/* 1. BANNER TIÊU ĐỀ PHÒNG LÝ THUYẾT — .toon-quest-hero */}
      <TealReveal>
        <section className="teal-band-deep toon-quest-hero p-5 text-white shadow-lg sm:p-7">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10 backdrop-blur-sm">
                <CartoonIcon name="brain" size={34} />
              </div>
              <div className="min-w-0 flex-1 space-y-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-400/30 bg-teal-400/15 px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-teal-100">
                  Phòng Lý Thuyết Hoạt Hình • Chẩn Đoán &amp; Đề Xuất Video
                </span>
                <h1 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  Kiểm Tra Lý Thuyết Tổng Hợp Theo Chương
                </h1>
                <p className="max-w-2xl text-xs leading-relaxed text-teal-50/90 sm:text-sm">
                  Quét nhanh 3 màu Đèn Giao Thông từng chương để vá lỗ hổng kiến thức bằng Thẻ lật 3D và Video bài giảng!
                </p>
                {/* 3 Traffic-Light Mastery Stats */}
                <div className="flex flex-wrap items-center gap-2 pt-0.5 text-[11px] font-extrabold">
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/50 bg-emerald-500/20 px-2.5 py-0.5 text-emerald-200">
                    🟢 Vững: {passedChapters}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/50 bg-amber-500/20 px-2.5 py-0.5 text-amber-200">
                    🟡 Cần ôn: {reviewChapters}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-rose-400/50 bg-rose-500/20 px-2.5 py-0.5 text-rose-200">
                    🔴 Hổng: {weakChapters}
                  </span>
                </div>
                <div className="max-w-md pt-1">
                  <ArcanumQuestBar
                    value={masteryPct}
                    label="Tiến độ vững lý thuyết"
                    sublabel={`${passedChapters}/${courseChapters.length} chương`}
                    tone="amber"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 lg:shrink-0 lg:justify-end">
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowGuideModal(true)}
                  className="btn-teal-primary inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl px-4 text-xs font-extrabold sm:text-sm"
                >
                  <BookOpen className="h-4 w-4" />
                  <span>Hướng dẫn học tập 4 bước</span>
                </button>
                <div className="flex items-center gap-2.5 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 backdrop-blur-xs">
                  <div className="text-right">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-teal-100/80">
                      Mức chẩn đoán
                    </div>
                    <div className="font-display text-sm font-extrabold text-white tabular-nums">
                      {quizCount} câu / chương
                    </div>
                  </div>
                  <Sparkles className="h-4 w-4 text-amber-300" />
                </div>
              </div>
              <div className="hidden w-52 shrink-0 overflow-hidden rounded-xl border border-white/20 bg-white/95 p-1 shadow-md md:block lg:w-60">
                <img
                  src={bannerImageSrc}
                  alt={`Minh họa ${currentCourse?.title || 'Phòng Lý thuyết'}`}
                  width={1200}
                  height={675}
                  loading="eager"
                  decoding="async"
                  className="aspect-video w-full rounded-lg object-cover"
                />
              </div>
            </div>
          </div>
        </section>
      </TealReveal>

      {errorMsg && (
        <div className="rounded-2xl border border-rose-400 bg-rose-50 p-4 text-sm font-bold text-rose-800 dark:border-rose-700 dark:bg-rose-950/60 dark:text-rose-200">
          {errorMsg}
        </div>
      )}

      {loading ? (
        <div className="flex items-center justify-center py-16 text-sm font-bold text-slate-600 dark:text-slate-300">
          <Loader2 className="mr-2 h-5 w-5 animate-spin text-teal-600 dark:text-teal-400" /> Đang tải bản đồ Chương lý thuyết...
        </div>
      ) : courses.length === 0 ? (
        <div className="teal-glass-card p-8 text-center">
          <Sparkles className="mx-auto h-10 w-10 text-amber-500" />
          <h2 className="font-display mt-3 text-lg font-extrabold text-slate-900 dark:text-white">
            Chưa có Chương lý thuyết nào được mở
          </h2>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
            Em vui lòng liên hệ Thầy Tùng để được phân quyền khóa học hoặc kiểm tra lại tài khoản nhé.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {/* 2. BỘ CHỌN 5 KHỐI LỚP & SỐ CÂU (.toon-tool-group 1 tầng thoáng sạch) */}
          <div className="toon-tool-group space-y-3 p-3.5 sm:p-4">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap items-center gap-2">
                {courses.map((cr) => {
                  const active = currentCourse?.id === cr.id;
                  const doneCnt = cr.chapters.filter((ch) => ch.lastResult?.passed).length;
                  return (
                    <button
                      key={cr.id}
                      type="button"
                      onClick={() => setSelectedCourseId(cr.id)}
                      className={cn(
                        'inline-flex items-center gap-2 rounded-xl border-2 border-b-4 px-3.5 py-2 text-xs font-extrabold transition-all active:translate-y-0.5 sm:text-sm',
                        getGradeColorClass(cr.title, active)
                      )}
                    >
                      <CartoonIcon name="open-book" size={18} />
                      <span className="truncate">{cr.title}</span>
                      <span
                        className={cn(
                          'rounded-full px-2 py-0.5 text-[10px] font-black tabular-nums',
                          active
                            ? 'bg-white/25 text-white'
                            : 'bg-white/80 text-slate-900 dark:bg-slate-800 dark:text-slate-100'
                        )}
                      >
                        {doneCnt}/{cr.chapters.length}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  <CartoonIcon name="brain" size={16} />
                  Số câu:
                </span>
                {([20, 25, 30] as const).map((cnt) => (
                  <button
                    key={cnt}
                    type="button"
                    onClick={() => setQuizCount(cnt)}
                    className={cn(
                      'transition-all',
                      quizCount === cnt
                        ? 'ribbon-filter-pill ribbon-filter-pill-active'
                        : 'ribbon-filter-pill'
                    )}
                  >
                    {cnt} câu
                  </button>
                ))}
              </div>
            </div>

            {/* 3 Raised 3D Mode Tabs */}
            <div className="flex flex-wrap items-center gap-2 border-t border-slate-200/70 pt-3 dark:border-slate-700/60">
              <button
                type="button"
                onClick={() => setStudyMode('flashcard')}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-xl border-b-4 px-3.5 py-2 text-xs font-extrabold transition active:translate-y-0.5',
                  studyMode === 'flashcard'
                    ? 'border-amber-700 bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-md'
                    : 'border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-200'
                )}
              >
                🃏 Thẻ Lật 3D
              </button>
              <button
                type="button"
                onClick={() => setStudyMode('mindmap')}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-xl border-b-4 px-3.5 py-2 text-xs font-extrabold transition active:translate-y-0.5',
                  studyMode === 'mindmap'
                    ? 'border-emerald-700 bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-md'
                    : 'border-emerald-300 bg-emerald-50 text-emerald-900 hover:bg-emerald-100 dark:border-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-200'
                )}
              >
                🗺️ Sơ Đồ Tư Duy
              </button>
              <button
                type="button"
                onClick={() => setStudyMode('diagnostic')}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-xl border-b-4 px-3.5 py-2 text-xs font-extrabold transition active:translate-y-0.5',
                  studyMode === 'diagnostic'
                    ? 'border-rose-700 bg-gradient-to-r from-rose-500 to-red-600 text-white shadow-md'
                    : 'border-rose-300 bg-rose-50 text-rose-900 hover:bg-rose-100 dark:border-rose-700 dark:bg-rose-950/50 dark:text-rose-200'
                )}
              >
                🩺 Chẩn Đoán 3 Màu
              </button>
            </div>

            {/* Compact Mastery Summary Strip */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-teal-200/60 pt-3 dark:border-teal-800/50">
              <div className="flex items-center gap-3">
                <VisionProgressRing
                  percent={masteryPct}
                  size={48}
                  strokeWidth={5}
                  tone={masteryPct >= 80 ? 'emerald' : currentPalette.ringTone}
                  label={`${masteryPct}%`}
                />
                <div className="min-w-0">
                  <div className="font-display text-base font-extrabold text-slate-900 dark:text-white">
                    {currentCourse?.title || 'Chọn khối lớp'}
                  </div>
                  <div className="text-xs font-medium text-slate-600 dark:text-slate-300">
                    Đã kiểm tra <strong className="text-slate-900 dark:text-white">{attemptedChapters}/{courseChapters.length}</strong> chương • Vững kiến thức{' '}
                    <strong className="text-emerald-700 dark:text-emerald-300">{passedChapters}/{courseChapters.length}</strong> chương
                  </div>
                </div>
              </div>
              <div className="w-full sm:w-56">
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                  <div
                    className={cn('h-full rounded-full transition-all duration-500', currentPalette.barClass)}
                    style={{ width: `${Math.max(masteryPct > 0 ? 6 : 0, masteryPct)}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* 3. LƯỚI 2 CỘT THẺ CHƯƠNG — PHÂN VÙNG HOÀNG GIA (.royal-zone-basic) */}
          <div className="royal-zone-basic rounded-3xl p-4 sm:p-5">
          <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">
            {courseChapters.map((ch, idx) => {
              const pct = ch.lastResult ? ch.lastResult.pct : 0;
              const chapterLevel: 'mastered' | 'review' | 'weak' | 'new' = ch.lastResult
                ? pct >= 80 || ch.lastResult.passed
                  ? 'mastered'
                  : pct >= 50
                    ? 'review'
                    : 'weak'
                : 'new';

              const chapterBarClass =
                chapterLevel === 'mastered'
                  ? 'bg-emerald-600'
                  : chapterLevel === 'review'
                    ? 'bg-amber-500'
                    : chapterLevel === 'weak'
                      ? 'bg-rose-600'
                      : 'bg-gradient-to-r from-[#0F766E] to-[#0891B2]';

              const chapterLeftBorder =
                chapterLevel === 'mastered'
                  ? 'border-l-[6px] border-l-emerald-500'
                  : chapterLevel === 'review'
                    ? 'border-l-[6px] border-l-amber-500'
                    : chapterLevel === 'weak'
                      ? 'border-l-[6px] border-l-rose-500'
                      : 'border-l-[6px] border-l-sky-500';
              const chapterIcon =
                chapterLevel === 'mastered'
                  ? 'trophy'
                  : chapterLevel === 'review'
                    ? 'light-bulb'
                    : chapterLevel === 'weak'
                      ? 'fire'
                      : 'books';

              return (
                <div
                  key={ch.id}
                  className={cn(
                    'teal-glass-card flex flex-col justify-between overflow-hidden',
                    chapterLeftBorder
                  )}
                >
                  <div className={cn('h-1.5 w-full shrink-0', chapterBarClass)} />
                  <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                    {/* TẦNG TRÊN: Icon hoạt hình 3D + Số thứ tự chương + Badge trạng thái + Số câu & Video */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <CartoonIcon name={chapterIcon} size={22} />
                        <span className="font-display text-xl font-extrabold leading-none text-teal-700 dark:text-teal-300">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span
                          className={cn(
                            'inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-extrabold',
                            chapterLevel === 'mastered'
                              ? 'bg-emerald-600 text-white'
                              : chapterLevel === 'review'
                                ? 'bg-amber-500 text-slate-950'
                                : chapterLevel === 'weak'
                                  ? 'bg-rose-600 text-white'
                                  : 'border border-teal-300/70 bg-teal-50/80 text-teal-900 dark:border-teal-700 dark:bg-teal-950/60 dark:text-teal-200'
                          )}
                        >
                          {chapterLevel === 'mastered'
                            ? `✓ Đạt ${pct ?? 100}%`
                            : chapterLevel === 'review'
                              ? `⚠ Cần ôn ${pct ?? 60}%`
                              : chapterLevel === 'weak'
                                ? (typeof pct === 'number' ? `✗ Hổng ${pct}%` : 'Chưa kiểm tra')
                                : 'Chưa kiểm tra'}
                        </span>
                      </div>
                      <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                        {ch.totalPool} câu • {ch.videoCount} video
                      </span>
                    </div>

                    {/* TẦNG GIỮA: Tên chương sắc nét + Tiến độ 3 màu nếu đã làm */}
                    <div className="space-y-2.5">
                      <h3 className="font-display text-base font-extrabold leading-snug break-words text-slate-900 dark:text-white sm:text-lg">
                        {ch.title}
                      </h3>
                      {ch.lastResult ? (
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-300">
                            <span>
                              Kết quả gần nhất: <strong className="text-slate-900 dark:text-white">{ch.lastResult.score}/{ch.lastResult.total}</strong> câu đúng
                            </span>
                            <span
                              className={cn(
                                'font-black tabular-nums',
                                chapterLevel === 'mastered'
                                  ? 'text-emerald-700 dark:text-emerald-300'
                                  : chapterLevel === 'review'
                                    ? 'text-amber-700 dark:text-amber-300'
                                    : 'text-rose-700 dark:text-rose-300'
                              )}
                            >
                              {pct}%
                            </span>
                          </div>
                          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                            <div
                              className={cn('h-full rounded-full transition-all duration-500', chapterBarClass)}
                              style={{ width: `${Math.max(4, Math.min(100, pct))}%` }}
                            />
                          </div>
                        </div>
                      ) : (
                        <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                          Chẩn đoán nhanh kiến thức cốt lõi của chương và nhận bản đồ lỗ hổng 3 màu kèm video ôn tập.
                        </p>
                      )}
                    </div>

                    {/* TẦNG DƯỚI: Nút CTA chính .btn-teal-primary */}
                    <div className="flex items-center justify-end border-t border-teal-200/50 pt-3.5 dark:border-teal-800/40">
                      <button
                        type="button"
                        disabled={quizLoading}
                        onClick={() => void startChapterQuiz(ch.id)}
                        className="btn-teal-primary inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-xl px-5 text-xs font-extrabold disabled:opacity-50 sm:w-auto"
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
                </div>
              );
            })}
          </div>
          </div>
        </div>
      )}

      {/* 4-STEP STUDY GUIDE MODAL — TEAL GLASSMORPHISM */}
      {showGuideModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="theory-guide-modal-title"
          onClick={() => setShowGuideModal(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-teal-300/70 bg-white text-slate-900 shadow-2xl dark:border-teal-800 dark:bg-[#0C1F26] dark:text-slate-100"
          >
            {/* Modal Header (Deep Teal) */}
            <div className="teal-band-deep flex items-start justify-between gap-3 px-5 py-4 sm:px-6 sm:py-5">
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-400/30 bg-teal-400/15 px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-teal-100">
                  <Sparkles className="h-3 w-3 text-amber-300" /> Phòng Lý Thuyết • Lộ Trình 4 Bước
                </span>
                <h2
                  id="theory-guide-modal-title"
                  className="font-display text-lg font-extrabold tracking-tight text-white sm:text-xl"
                >
                  📖 Hướng dẫn học tập Phòng Lý Thuyết
                </h2>
              </div>
              <button
                type="button"
                aria-label="Đóng hướng dẫn"
                onClick={() => setShowGuideModal(false)}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/25 bg-white/10 text-white transition hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Modal Body: 4 Steps */}
            <div className="space-y-3 overflow-y-auto px-5 py-4 sm:px-6 sm:py-5">
              {/* Bước 1 */}
              <div className="rounded-xl border border-sky-200 bg-slate-50 p-4 dark:border-sky-800/70 dark:bg-slate-800/70">
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-r from-sky-600 to-blue-600 font-display text-xs font-black text-white shadow-sm">
                    01
                  </div>
                  <div className="min-w-0 space-y-1">
                    <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                      Bước 1 — Chọn Lớp &amp; Chương
                    </h3>
                    <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                      Chọn đúng khối lớp (<strong className="text-slate-900 dark:text-white">Toán 6–9 KNTT</strong> hoặc{' '}
                      <strong className="text-slate-900 dark:text-white">Ôn thi vào 10</strong>) và số câu chẩn đoán (
                      <code className="rounded bg-slate-200 px-1.5 py-0.5 font-bold text-slate-900 dark:bg-slate-700 dark:text-slate-100">
                        20 / 25 / 30 câu
                      </code>
                      ).
                    </p>
                  </div>
                </div>
              </div>

              {/* Bước 2 */}
              <div className="rounded-xl border border-violet-200 bg-slate-50 p-4 dark:border-violet-800/70 dark:bg-slate-800/70">
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-r from-violet-600 to-fuchsia-600 font-display text-xs font-black text-white shadow-sm">
                    02
                  </div>
                  <div className="min-w-0 space-y-1">
                    <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                      Bước 2 — Làm bài Chẩn đoán Lý thuyết
                    </h3>
                    <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                      Đọc đề KaTeX, bấm{' '}
                      <span className="inline-flex items-center rounded-md border border-slate-300 bg-white px-1.5 py-0.5 font-bold text-slate-800 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200">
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
              <div className="rounded-xl border border-amber-200 bg-slate-50 p-4 dark:border-amber-800/70 dark:bg-slate-800/70">
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-r from-amber-500 to-orange-500 font-display text-xs font-black text-white shadow-sm">
                    03
                  </div>
                  <div className="min-w-0 space-y-2">
                    <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                      Bước 3 — Đọc bản đồ 3 màu từng bài học
                    </h3>
                    <div className="flex flex-wrap gap-2 text-xs">
                      <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 px-2.5 py-1 font-bold text-white">
                        Đạt ≥ 80%
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-2.5 py-1 font-bold text-white">
                        Cần ôn 50–79%
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-rose-600 to-orange-500 px-2.5 py-1 font-bold text-white">
                        Hổng &lt; 50%
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bước 4 */}
              <div className="rounded-xl border border-emerald-200 bg-slate-50 p-4 dark:border-emerald-800/70 dark:bg-slate-800/70">
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-r from-emerald-600 to-teal-600 font-display text-xs font-black text-white shadow-sm">
                    04
                  </div>
                  <div className="min-w-0 space-y-1">
                    <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                      Bước 4 — Vá lỗ hổng bằng Video &amp; Thẻ lật 3D
                    </h3>
                    <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                      Bấm{' '}
                      <strong className="rounded-md bg-slate-200 px-1.5 py-0.5 text-slate-900 dark:bg-slate-700 dark:text-white">
                        ▶ Xem ngay Video bài này
                      </strong>{' '}
                      ở các bài đỏ/vàng (hệ thống tự động ghi nhận khi xem hết video!), ôn công thức nhanh bằng{' '}
                      <strong className="text-slate-900 dark:text-white">Thẻ lật 3D</strong>, rồi kiểm tra lại để nhận thưởng{' '}
                      <strong className="rounded-md bg-amber-100 px-1.5 py-0.5 text-amber-900 dark:bg-amber-950/70 dark:text-amber-200">
                        +15 XP tiến bộ
                      </strong>
                      !
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 px-5 py-3.5 dark:border-slate-700 dark:bg-slate-950 sm:px-6">
              <span className="hidden text-[11px] font-semibold text-slate-500 dark:text-slate-400 sm:inline">
                Mẹo: Nhấn <kbd className="rounded border border-slate-300 px-1 py-0.5 font-mono text-[10px] dark:border-slate-700">Esc</kbd> hoặc bấm ra ngoài để đóng
              </span>
              <button
                type="button"
                onClick={() => setShowGuideModal(false)}
                className="btn-vibrant-violet inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl px-6 text-xs font-extrabold sm:w-auto sm:text-sm"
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
