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
import { GlowPillButton, LiquidMorphOrb, MagicGlassCard } from '@/components/ui/nexus-primitives';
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
}

interface RecommendedVideo {
  video_id: string;
  video_title: string;
  lesson_title: string;
  topic_title: string;
  watched: boolean;
  reason: string;
}

interface WrongTheoryItem {
  id: string;
  prompt: string;
  chosenKey: string;
  correctKey: string;
  explanation: string;
  cardFront: string;
  cardBack: string;
}

interface SubmitResult {
  score: number;
  total: number;
  pct: number;
  passed: boolean;
  wrongItems: WrongTheoryItem[];
  recommendedVideos: RecommendedVideo[];
}

export function TheoryLabView({
  onWatchVideo,
  onGoStudent,
}: {
  onWatchVideo: (videoId: string) => void;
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

  async function startChapterQuiz(chapterId: string) {
    setQuizLoading(true);
    setErrorMsg('');
    setResult(null);
    setAnswers({});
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
              <div
                className={cn(
                  'flex h-32 w-32 flex-col items-center justify-center rounded-full border-4 shadow-xl',
                  result.passed
                    ? 'border-emerald-500 bg-emerald-500/20 text-emerald-700 dark:text-emerald-200'
                    : 'border-amber-500 bg-amber-500/20 text-amber-800 dark:text-amber-200'
                )}
              >
                <span className="text-3xl font-black">{result.pct}%</span>
                <span className="text-xs font-extrabold">
                  {result.score}/{result.total} câu
                </span>
              </div>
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
              <p className="text-sm leading-relaxed text-muted-foreground">
                {result.passed
                  ? 'Tuyệt vời! Em đã nắm chắc phần lớn định lí và công thức cốt lõi của chương. Em có thể xem nhanh video củng cố bên dưới hoặc chuyển sang Chinh phục Kho Game 4 Ải!'
                  : 'Hệ thống đã lọc ra chính xác những ý lý thuyết em vừa nhầm và tự động đề xuất các Video bài giảng liên quan nhất bên dưới để em xem lại ngay.'}
              </p>
            </div>
          </div>
        </MagicGlassCard>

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
                        {vid.lesson_title}
                      </span>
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
                    onClick={() => onWatchVideo(vid.video_id)}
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
  // MÀN HÌNH 2: LÀM BÀI KIỂM TRA LÝ THUYẾT TỔNG HỢP
  // =========================================================================
  if (activeChapter && questions.length > 0) {
    return (
      <div className="mx-auto max-w-4xl space-y-5 pb-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              setActiveChapter(null);
              setQuestions([]);
            }}
            className="nexus-glass inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold text-foreground"
          >
            <ArrowLeft className="h-4 w-4" /> Đổi Chương khác
          </button>
          <span className="rounded-full bg-primary px-3.5 py-1.5 text-xs font-extrabold text-primary-foreground shadow">
            Đã chọn {answeredCount}/{questions.length} câu
          </span>
        </div>

        <MagicGlassCard tone="violet" className="p-5 sm:p-6">
          <div className="text-xs font-extrabold uppercase tracking-wider text-primary">
            {activeChapter.course_title} • Kiểm tra Lý thuyết Tổng hợp
          </div>
          <h2 className="mt-1 text-xl font-extrabold text-foreground sm:text-2xl">{activeChapter.title}</h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Hoàn thành toàn bộ {questions.length} câu hỏi lý thuyết bên dưới rồi bấm <strong>Nộp bài &amp; Chẩn đoán</strong> để nhận gợi ý Video ôn tập chính xác nhất!
          </p>
        </MagicGlassCard>

        <div className="space-y-4">
          {questions.map((q, idx) => (
            <MagicGlassCard key={q.id} tone={idx % 2 === 0 ? 'cyan' : 'indigo'} className="p-5">
              <div className="mb-3 flex items-start gap-2.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-primary text-xs font-black text-primary-foreground">
                  {idx + 1}
                </span>
                <div className="text-sm font-bold leading-relaxed text-foreground sm:text-base">
                  <RichMathText text={q.prompt} />
                </div>
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                {q.options.map((opt) => {
                  const picked = answers[q.id] === opt.key;
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt.key }))}
                      className={cn(
                        'flex items-center gap-2.5 rounded-2xl border-2 px-3.5 py-2.5 text-left text-xs font-bold transition sm:text-sm',
                        picked
                          ? 'border-primary bg-primary/15 text-foreground shadow-sm'
                          : 'border-border/80 bg-card/85 text-foreground hover:border-primary/60'
                      )}
                    >
                      <span
                        className={cn(
                          'flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-xs font-black',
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
            </MagicGlassCard>
          ))}
        </div>

        <div className="flex justify-center pt-2">
          <GlowPillButton
            variant="primary"
            disabled={submitting || answeredCount === 0}
            onClick={() => void handleSubmitQuiz()}
            className="h-12 px-8 text-sm"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Đang chấm &amp; tìm Video ôn lại...
              </>
            ) : (
              <>
                <BookCheck className="h-4 w-4" /> Nộp bài &amp; Chẩn đoán Lỗ hổng ({answeredCount}/{questions.length})
              </>
            )}
          </GlowPillButton>
        </div>
      </div>
    );
  }

  // =========================================================================
  // MÀN HÌNH 1: BẢN ĐỒ CHƯƠNG PHÒNG LÝ THUYẾT
  // =========================================================================
  return (
    <div className="mx-auto max-w-6xl space-y-6 pb-8">
      <section className="studio-header nexus-featured-card relative overflow-hidden rounded-[2rem] border-2 border-cyan-400/50 p-5 text-white shadow-2xl sm:p-8">
        <div aria-hidden="true" className="math-grid-bg pointer-events-none absolute inset-0 opacity-65" />
        <LiquidMorphOrb size="lg" className="absolute -right-14 -top-14 opacity-60" />

        <div className="relative flex flex-wrap items-center justify-between gap-4">
          <div className="max-w-2xl space-y-2.5">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-amber-200 backdrop-blur-sm">
              <Brain className="h-3.5 w-3.5 text-amber-300" />
              <span>Phòng Lý Thuyết • Chẩn Đoán &amp; Đề Xuất Video Học Lại</span>
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl">
              Kiểm Tra Lý Thuyết Tổng Hợp Theo Chương
            </h1>
            <p className="text-xs leading-relaxed text-white/85 sm:text-sm">
              Làm nhanh bài kiểm tra thuần lý thuyết của từng chương → Hệ thống tự phát hiện chính xác mảng kiến thức em còn hổng, tạo <strong>Thẻ lật 3D ôn câu sai</strong> và đề xuất ngay <strong>Video bài giảng liên quan</strong> để em học lại!
            </p>
          </div>
        </div>
      </section>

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
      ) : (
        <>
          {/* Bộ chọn Khối lớp + Số câu chẩn đoán (20 / 25 / 30 câu) */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5 rounded-2xl bg-muted p-1">
              {courses.map((cr) => (
                <button
                  key={cr.id}
                  type="button"
                  onClick={() => setSelectedCourseId(cr.id)}
                  className={cn(
                    'rounded-xl px-3.5 py-1.5 text-xs font-bold transition',
                    currentCourse?.id === cr.id
                      ? 'bg-card text-foreground shadow-2xs'
                      : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  {cr.title} ({cr.chapters.length} chương)
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5 rounded-2xl border border-border bg-card px-3 py-1.5 text-xs">
              <span className="font-semibold text-muted-foreground">Số câu chẩn đoán:</span>
              {([20, 25, 30] as const).map((cnt) => (
                <button
                  key={cnt}
                  type="button"
                  onClick={() => setQuizCount(cnt)}
                  className={cn(
                    'rounded-lg px-2.5 py-1 font-bold transition',
                    quizCount === cnt
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                  )}
                >
                  {cnt} câu
                </button>
              ))}
            </div>
          </div>

          {/* Danh sách Chương của khóa đang chọn */}
          {currentCourse && (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {currentCourse.chapters.map((ch) => {
                const statusTone = ch.lastResult
                  ? ch.lastResult.passed
                    ? 'emerald'
                    : 'amber'
                  : 'violet';
                return (
                  <MagicGlassCard key={ch.id} tone={statusTone} className="flex flex-col justify-between p-5">
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={cn(
                            'rounded-full px-2.5 py-0.5 text-[10px] font-extrabold',
                            ch.lastResult
                              ? ch.lastResult.passed
                                ? 'bg-emerald-600 text-white'
                                : 'bg-amber-600 text-white'
                              : 'bg-violet-600 text-white'
                          )}
                        >
                          {ch.lastResult
                            ? ch.lastResult.passed
                              ? `✓ Đã vững • ${ch.lastResult.pct}%`
                              : `⚠ Cần ôn lại • ${ch.lastResult.pct}%`
                            : 'Chưa kiểm tra'}
                        </span>
                        <span className="text-[11px] font-bold text-muted-foreground">
                          {ch.videoCount} video
                        </span>
                      </div>
                      <h3 className="text-base font-extrabold leading-snug text-foreground">{ch.title}</h3>
                      <p className="text-xs font-semibold text-muted-foreground">
                        Kho lý thuyết: <strong>{ch.totalPool}</strong> câu &amp; thẻ chuẩn SGK
                      </p>
                    </div>

                    <button
                      type="button"
                      disabled={quizLoading}
                      onClick={() => void startChapterQuiz(ch.id)}
                      className="nexus-glow-btn mt-5 inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-full bg-primary px-4 text-xs font-extrabold text-primary-foreground transition hover:brightness-110"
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
                  </MagicGlassCard>
                );
              })}
            </div>
          )}
        </>
      )}
    </div>
  );
}
