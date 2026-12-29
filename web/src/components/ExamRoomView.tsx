import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Camera,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileText,
  Loader2,
  RefreshCw,
  Send,
  Trash2,
  Trophy,
  X,
} from 'lucide-react';
import { apiRequest, compressImageToDataUrl } from '@/lib/api';
import { RichMathText } from '@/components/MathText';
import { CartoonIcon } from '@/components/ui/CartoonIcon';
import { cn } from '@/lib/utils';

export interface ExamCourseOption {
  id: string;
  title: string;
  sort_order?: number;
}

export interface ExamSummary {
  id: string;
  title: string;
  grade: number | string;
  courseId?: string;
  course_id?: string;
  courseTitle?: string;
  duration_min?: number;
  durationMinutes?: number;
  duration_minutes?: number;
  open_at?: string | null;
  close_at?: string | null;
  mcq_max_score?: number;
  essay_max_score?: number;
  totalMcqPoints?: number;
  total_mcq_points?: number;
  totalEssayPoints?: number;
  total_essay_points?: number;
  status: string;
  examMode?: 'self_practice' | 'teacher_graded';
  exam_mode?: 'self_practice' | 'teacher_graded';
  examCategory?: 'chapter' | 'semester' | 'general';
  exam_category?: 'chapter' | 'semester' | 'general';
  chapterLabel?: string;
  chapter_label?: string;
  hasExamFile?: boolean;
  examFileName?: string | null;
  examFileMime?: string | null;
  hasAnswerFile?: boolean;
  answerFileName?: string | null;
  answerFileMime?: string | null;
  window_status?: 'open' | 'upcoming' | 'closed';
  mcq_count?: number;
  mcqCount?: number;
  essay_count?: number;
  essayCount?: number;
  my_submitted?: boolean;
}

export interface ExamQuestionPublic {
  id: string;
  type: 'mcq' | 'essay';
  prompt: string;
  options?: string[];
  points?: number;
}

export interface ReviewQuestion extends ExamQuestionPublic {
  correctIndex?: number;
  explanation?: string;
  rubric?: string;
}

export interface ExamDetail extends ExamSummary {
  questions: ExamQuestionPublic[];
}

export interface ExamSubmission {
  id: string;
  exam_id: string;
  status?: string;
  mcq_score: number;
  essay_score: number | null;
  total_score: number | null;
  teacher_feedback?: string | null;
  ai_suggested_score?: number | null;
  ai_feedback?: string | null;
  essay_images?: string[];
  expires_at?: string | null;
  diamonds_awarded?: number;
  submitted_at?: string;
  graded_at?: string | null;
}

export function ExamRoomView() {
  const [exams, setExams] = useState<ExamSummary[]>([]);
  const [courses, setCourses] = useState<ExamCourseOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [roomMode, setRoomMode] = useState<'self_practice' | 'teacher_graded'>('self_practice');
  const [practiceCategory, setPracticeCategory] = useState<'chapter' | 'semester'>('chapter');
  const [selectedCourseId, setSelectedCourseId] = useState<string>('');
  const [selectedChapterExamId, setSelectedChapterExamId] = useState<string>('');

  // Active exam state
  const [activeExam, setActiveExam] = useState<ExamDetail | null>(null);
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, number>>({});
  const [essayText, setEssayText] = useState('');
  const [essayImages, setEssayImages] = useState<string[]>([]);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [startingId, setStartingId] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Result state
  const [submission, setSubmission] = useState<ExamSubmission | null>(null);
  const [resultExamTitle, setResultExamTitle] = useState('');
  const [resultExamId, setResultExamId] = useState('');
  const [resultMcqAnswers, setResultMcqAnswers] = useState<Record<string, number>>({});
  const [resultExamMeta, setResultExamMeta] = useState<{
    examMode?: 'self_practice' | 'teacher_graded';
    hasAnswerFile?: boolean;
    answerFileName?: string | null;
    answerFileMime?: string | null;
    reviewQuestions?: ReviewQuestion[];
    answerKeyText?: string;
  } | null>(null);
  const [refreshingResult, setRefreshingResult] = useState(false);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'wrong_mcq' | 'essay'>('all');

  const startTsRef = useRef<number>(0);
  const autoSubmittedRef = useRef<boolean>(false);

  const effectiveCourses = useMemo<ExamCourseOption[]>(() => {
    if (courses.length > 0) return courses;
    return [
      { id: 'CRS_KNTT_6', title: 'Toán 6 – KNTT' },
      { id: 'CRS_KNTT_7', title: 'Toán 7 – KNTT' },
      { id: 'CRS_KNTT_8', title: 'Toán 8 – KNTT' },
      { id: 'CRS_KNTT_9', title: 'Toán 9 – KNTT' },
    ];
  }, [courses]);

  useEffect(() => {
    if (!selectedCourseId && effectiveCourses.length > 0) {
      setSelectedCourseId(effectiveCourses[0].id);
    }
  }, [selectedCourseId, effectiveCourses]);

  const loadExams = useCallback(async () => {
    setLoading(true);
    setErrorMsg('');
    try {
      const res = await apiRequest<{ ok: true; exams: ExamSummary[]; courses?: ExamCourseOption[] }>(
        '/api/exams',
        'GET'
      );
      setExams(res.exams || []);
      if (Array.isArray(res.courses) && res.courses.length > 0) {
        setCourses(res.courses);
        setSelectedCourseId((prev) => prev || res.courses![0].id);
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Không tải được danh sách đề thi.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadExams();
  }, [loadExams]);

  const handleSubmitExam = useCallback(async () => {
    if (!activeExam || submitting) return;
    setSubmitting(true);
    setErrorMsg('');
    try {
      const elapsedSec = Math.max(1, Math.round((Date.now() - startTsRef.current) / 1000));
      const res = await apiRequest<{
        ok: true;
        submission?: ExamSubmission;
        submissionId?: number | string | null;
        mcqScore?: number;
        diamondsEarned?: number;
        imageExpiresAt?: string | null;
        examMode?: 'self_practice' | 'teacher_graded';
        reviewQuestions?: ReviewQuestion[];
        answerKeyText?: string;
        hasAnswerFile?: boolean;
        answerFileName?: string;
        answerFileMime?: string;
      }>(
        `/api/exams/${encodeURIComponent(activeExam.id)}/submit`,
        'POST',
        {
          mcqAnswers,
          answers: mcqAnswers,
          essayText,
          essayImages,
          elapsedSec,
        }
      );
      const normalizedSub: ExamSubmission = res.submission || {
        id: String(res.submissionId || Date.now()),
        exam_id: String(activeExam.id),
        status: (res.examMode || activeExam.examMode || activeExam.exam_mode) === 'self_practice' ? 'graded' : 'submitted',
        mcq_score: Number(res.mcqScore ?? 0),
        essay_score: null,
        total_score: Number(res.mcqScore ?? 0),
        essay_images: essayImages,
        expires_at: res.imageExpiresAt || null,
        diamonds_awarded: Number(res.diamondsEarned || 0),
      };
      setSubmission(normalizedSub);
      setResultExamTitle(activeExam.title);
      setResultExamId(activeExam.id);
      setResultMcqAnswers(mcqAnswers);
      setResultExamMeta({
        examMode: res.examMode || activeExam.examMode || activeExam.exam_mode,
        hasAnswerFile: res.hasAnswerFile ?? activeExam.hasAnswerFile,
        answerFileName: res.answerFileName || activeExam.answerFileName,
        answerFileMime: res.answerFileMime || activeExam.answerFileMime,
        reviewQuestions: res.reviewQuestions,
        answerKeyText: res.answerKeyText,
      });
      setActiveExam(null);
      void loadExams();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Nộp bài thi thất bại.');
    } finally {
      setSubmitting(false);
    }
  }, [activeExam, submitting, mcqAnswers, essayText, essayImages, loadExams]);

  // Azota countdown timer (only enforces auto-submit in teacher_graded mode)
  useEffect(() => {
    if (!activeExam) return;
    const isSelfPractice = (activeExam.examMode || activeExam.exam_mode) === 'self_practice';
    if (isSelfPractice) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          if (!autoSubmittedRef.current) {
            autoSubmittedRef.current = true;
            void handleSubmitExam();
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [activeExam, handleSubmitExam]);

  async function handleStartExam(examId: string) {
    setStartingId(examId);
    setErrorMsg('');
    try {
      const res = await apiRequest<{ ok: true; exam: ExamDetail }>(
        `/api/exams/${encodeURIComponent(examId)}`,
        'GET'
      );
      setActiveExam(res.exam);
      setMcqAnswers({});
      setEssayText('');
      setEssayImages([]);
      setSubmission(null);
      const mins = res.exam.durationMinutes ?? res.exam.duration_minutes ?? res.exam.duration_min ?? 45;
      setSecondsLeft(Math.max(60, mins * 60));
      startTsRef.current = Date.now();
      autoSubmittedRef.current = false;
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Không thể mở đề thi.');
    } finally {
      setStartingId(null);
    }
  }

  async function handleViewMySubmission(exam: ExamSummary) {
    setStartingId(exam.id);
    setErrorMsg('');
    try {
      const res = await apiRequest<{
        ok: true;
        submission: ExamSubmission | null;
        examMode?: 'self_practice' | 'teacher_graded';
        mcqAnswers?: Record<string, number>;
        reviewQuestions?: ReviewQuestion[];
        answerKeyText?: string;
        hasAnswerFile?: boolean;
        answerFileName?: string;
        answerFileMime?: string;
      }>(
        `/api/exams/${encodeURIComponent(exam.id)}/my-submission`,
        'GET'
      );
      if (!res.submission) {
        setErrorMsg('Em chưa có bài nộp cho đề thi này.');
      } else {
        setSubmission(res.submission);
        setResultExamTitle(exam.title);
        setResultExamId(exam.id);
        setResultMcqAnswers(res.mcqAnswers || {});
        setResultExamMeta({
          examMode: res.examMode || exam.examMode || exam.exam_mode,
          hasAnswerFile: res.hasAnswerFile ?? exam.hasAnswerFile,
          answerFileName: res.answerFileName || exam.answerFileName,
          answerFileMime: res.answerFileMime || exam.answerFileMime,
          reviewQuestions: res.reviewQuestions || [],
          answerKeyText: res.answerKeyText || '',
        });
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Không thể tải kết quả.');
    } finally {
      setStartingId(null);
    }
  }

  async function handleRefreshSubmission() {
    if (!resultExamId) return;
    setRefreshingResult(true);
    try {
      const res = await apiRequest<{ ok: true; submission: ExamSubmission | null }>(
        `/api/exams/${encodeURIComponent(resultExamId)}/my-submission`,
        'GET'
      );
      if (res.submission) setSubmission(res.submission);
    } catch {}
    finally {
      setRefreshingResult(false);
    }
  }

  async function handleEssayUpload(files: FileList | null) {
    if (!files || files.length === 0) return;
    const remaining = Math.max(0, 4 - essayImages.length);
    const slice = Array.from(files).slice(0, remaining);
    const nextImgs: string[] = [];
    for (const file of slice) {
      try {
        const compressed = await compressImageToDataUrl(file, 1100, 0.72);
        nextImgs.push(compressed);
      } catch (err) {
        setErrorMsg(err instanceof Error ? err.message : 'Không thể nén ảnh bài làm.');
      }
    }
    if (nextImgs.length > 0) {
      setEssayImages((prev) => [...prev, ...nextImgs].slice(0, 4));
    }
  }

  const selfPracticeCount = useMemo(
    () => exams.filter((e) => (e.examMode || e.exam_mode) === 'self_practice').length,
    [exams]
  );
  const chapterExamCount = useMemo(
    () =>
      exams.filter(
        (e) =>
          (e.examMode || e.exam_mode) === 'self_practice' &&
          (e.examCategory || e.exam_category) === 'chapter'
      ).length,
    [exams]
  );
  const semesterExamCount = useMemo(
    () =>
      exams.filter(
        (e) =>
          (e.examMode || e.exam_mode) === 'self_practice' &&
          (e.examCategory || e.exam_category) === 'semester'
      ).length,
    [exams]
  );
  const teacherGradedCount = useMemo(
    () => exams.filter((e) => (e.examMode || e.exam_mode) !== 'self_practice').length,
    [exams]
  );

  const modeAndCatExams = useMemo(() => {
    return exams.filter((e) => {
      const mode = (e.examMode || e.exam_mode) === 'self_practice' ? 'self_practice' : 'teacher_graded';
      if (mode !== roomMode) return false;
      if (roomMode === 'self_practice') {
        const cat = e.examCategory || e.exam_category || 'general';
        if (practiceCategory === 'chapter') return cat === 'chapter' || cat === 'general';
        return cat === 'semester';
      }
      return true;
    });
  }, [exams, roomMode, practiceCategory]);

  const matchesCourse = useCallback((e: ExamSummary, cid: string) => {
    if (!cid || cid === 'all') return true;
    const eCid = e.courseId || e.course_id || '';
    if (eCid) return eCid === cid;
    const gNum = Number(String(e.grade).replace(/\D+/g, ''));
    return cid === `CRS_KNTT_${gNum}`;
  }, []);

  const courseExams = useMemo(() => {
    if (!selectedCourseId || selectedCourseId === 'all') return modeAndCatExams;
    return modeAndCatExams.filter((e) => matchesCourse(e, selectedCourseId));
  }, [modeAndCatExams, selectedCourseId, matchesCourse]);

  // Auto-select first chapter exam when switching class or mode so ONLY 1 chapter exam shows at a time!
  useEffect(() => {
    if (roomMode === 'self_practice' && practiceCategory === 'chapter') {
      if (courseExams.length > 0 && !courseExams.some((e) => e.id === selectedChapterExamId)) {
        setSelectedChapterExamId(courseExams[0].id);
      }
    }
  }, [roomMode, practiceCategory, courseExams, selectedChapterExamId]);

  const filteredExams = useMemo(() => {
    if (roomMode === 'self_practice' && practiceCategory === 'chapter' && selectedChapterExamId) {
      return courseExams.filter((e) => e.id === selectedChapterExamId);
    }
    return courseExams;
  }, [roomMode, practiceCategory, courseExams, selectedChapterExamId]);

  // 1. TAKING EXAM VIEW (AZOTA 2-COLUMN LAYOUT)
  if (activeExam) {
    const isSelfPractice = (activeExam.examMode || activeExam.exam_mode) === 'self_practice';
    const mcqList = (activeExam.questions || []).filter((q) => q.type === 'mcq');
    const essayList = (activeExam.questions || []).filter((q) => q.type === 'essay');
    const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
    const ss = String(secondsLeft % 60).padStart(2, '0');
    const gradeLabel = String(activeExam.grade).startsWith('Toán')
      ? activeExam.grade
      : `Toán ${activeExam.grade}`;

    return (
      <div className="mx-auto max-w-6xl space-y-5 pb-10">
        <div className="toon-quest-hero flex flex-wrap items-center justify-between gap-3 p-4 text-white sm:p-5">
          <div className="min-w-0">
            <div className="text-[11px] font-extrabold uppercase tracking-wider text-amber-300">
              {isSelfPractice ? '📖 Chế độ Tự Luyện' : '🧑‍🏫 Phòng Thi Kiểu Azota'} • {gradeLabel}
            </div>
            <h1 className="font-display truncate text-lg font-extrabold text-white sm:text-xl">
              {activeExam.title}
            </h1>
          </div>
          <button
            type="button"
            onClick={() => {
              if (window.confirm('Thoát phòng thi sẽ không lưu bài đang làm. Em chắc chắn muốn thoát?')) {
                setActiveExam(null);
              }
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-bold text-white hover:bg-white/20"
          >
            <X className="h-4 w-4" /> Thoát phòng thi
          </button>
        </div>

        {errorMsg && (
          <div className="rounded-xl border border-rose-400 bg-rose-50 px-4 py-2.5 text-xs font-bold text-rose-800">
            {errorMsg}
          </div>
        )}

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* Left Column: Embedded Exam File + MCQ + Essay Upload */}
          <div className="space-y-5 lg:col-span-8">
            {activeExam.hasExamFile && (
              <div className="teal-glass-card space-y-3 p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2.5 dark:border-slate-700">
                  <h2 className="font-display text-base font-extrabold text-foreground">
                    📄 Tài liệu Đề Thi {activeExam.examFileName ? `(${activeExam.examFileName})` : ''}
                  </h2>
                  <a
                    href={`/api/exams/${encodeURIComponent(activeExam.id)}/exam-file`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-primary/40 bg-primary/10 px-3 py-1.5 text-xs font-extrabold text-primary hover:bg-primary/20"
                  >
                    <ExternalLink className="h-3.5 w-3.5" /> 🔍 Mở rộng / Tải Đề Thi
                  </a>
                </div>
                {activeExam.examFileMime?.startsWith('image/') ? (
                  <img
                    src={`/api/exams/${encodeURIComponent(activeExam.id)}/exam-file`}
                    alt="Tài liệu Đề Thi"
                    className="max-h-[540px] w-full rounded-xl border object-contain bg-white"
                  />
                ) : (
                  <iframe
                    src={`/api/exams/${encodeURIComponent(activeExam.id)}/exam-file`}
                    title="Tài liệu Đề Thi"
                    className="h-[460px] w-full rounded-xl border bg-white"
                  />
                )}
              </div>
            )}
            {mcqList.length > 0 && (
              <div id="exam-section-mcq" className="teal-glass-card space-y-5 p-5 sm:p-6">
                <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-700">
                  <h2 className="font-display text-base font-extrabold text-foreground">
                    Phần I. Trắc nghiệm ({mcqList.length} câu • {(activeExam as unknown as Record<string, unknown>).totalMcqPoints as number ?? (activeExam as unknown as Record<string, unknown>).total_mcq_points as number ?? activeExam.mcq_max_score ?? 6} điểm)
                  </h2>
                </div>

                <div className="space-y-5">
                  {mcqList.map((q, idx) => {
                    const picked = mcqAnswers[q.id];
                    return (
                      <div
                        key={q.id}
                        id={`exam-q-${q.id}`}
                        className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-700 dark:bg-slate-900/60"
                      >
                        <div className="mb-3 flex items-start gap-2.5">
                          <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary text-xs font-black text-primary-foreground">
                            {idx + 1}
                          </span>
                          <div className="min-w-0 flex-1 text-sm font-bold leading-relaxed text-foreground sm:text-base">
                            <RichMathText text={q.prompt} />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                          {(q.options || []).map((optText, optIdx) => {
                            const letter = ['A', 'B', 'C', 'D'][optIdx] || String(optIdx + 1);
                            const isPicked = picked === optIdx;
                            return (
                              <button
                                key={optIdx}
                                type="button"
                                onClick={() => setMcqAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                                className={cn(
                                  'flex items-center gap-2.5 rounded-xl border-2 px-3.5 py-2.5 text-left text-sm font-semibold transition',
                                  isPicked
                                    ? 'border-emerald-600 bg-emerald-50 text-emerald-950 shadow-sm dark:border-emerald-400 dark:bg-emerald-950/60 dark:text-emerald-100'
                                    : 'border-slate-200 bg-white text-foreground hover:border-primary/60 dark:border-slate-700 dark:bg-slate-800/80'
                                )}
                              >
                                <span
                                  className={cn(
                                    'flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-black',
                                    isPicked
                                      ? 'bg-emerald-600 text-white'
                                      : 'bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-200'
                                  )}
                                >
                                  {letter}
                                </span>
                                <span className="min-w-0 flex-1">
                                  <RichMathText text={optText} />
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Essay Section */}
            <div id="exam-section-essay" className="teal-glass-card space-y-4 p-5 sm:p-6">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-700">
                <h2 className="font-display text-base font-extrabold text-foreground">
                  Phần II. Tự luận ({essayList.length} câu • {(activeExam as unknown as Record<string, unknown>).totalEssayPoints as number ?? (activeExam as unknown as Record<string, unknown>).total_essay_points as number ?? activeExam.essay_max_score ?? 4} điểm)
                </h2>
              </div>

              {essayList.map((eq, idx) => (
                <div
                  key={eq.id}
                  className="rounded-xl border border-amber-300/60 bg-amber-50/70 p-4 text-sm font-bold text-slate-900 dark:border-amber-500/40 dark:bg-amber-950/30 dark:text-amber-100"
                >
                  <div className="mb-1 text-xs font-black uppercase text-amber-700 dark:text-amber-300">
                    Bài Tự luận {idx + 1} {eq.points ? `(${eq.points}đ)` : ''}
                  </div>
                  <div className="whitespace-pre-line leading-relaxed">
                    <RichMathText text={eq.prompt} />
                  </div>
                </div>
              ))}

              <div className="space-y-3">
                <label className="block text-xs font-extrabold uppercase tracking-wider text-muted-foreground">
                  {isSelfPractice
                    ? 'Chụp / Tải ảnh bài làm Tự luận (tự động lưu 10 ngày rồi tự xóa — Nộp bài xong mới nhận +40 💎 & mở Đáp án chi tiết)'
                    : 'Ghi chú lời giải (tùy chọn) & Chụp / Tải ảnh bài làm giấy (tối đa 4 ảnh — Nộp bài nhận +60 💎)'}
                </label>
                <textarea
                  rows={3}
                  value={essayText}
                  onChange={(e) => setEssayText(e.target.value)}
                  placeholder="Em có thể gõ tóm tắt kết quả hoặc chụp ảnh bài làm trên giấy ở bên dưới..."
                  className="w-full rounded-xl border border-slate-300 bg-white p-3 text-sm text-foreground dark:border-slate-700 dark:bg-slate-900"
                />

                <div className="flex flex-wrap items-center gap-3">
                  <label className="btn-amber-contrast inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-extrabold">
                    <Camera className="h-4 w-4" />
                    <span>📷 Chụp / Chọn ảnh bài làm Tự luận ({essayImages.length}/4)</span>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      disabled={essayImages.length >= 4}
                      onChange={(e) => {
                        void handleEssayUpload(e.target.files);
                        e.target.value = '';
                      }}
                      className="hidden"
                    />
                  </label>
                </div>

                {essayImages.length > 0 && (
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {essayImages.map((src, i) => (
                      <div
                        key={i}
                        className="relative overflow-hidden rounded-xl border border-slate-300 bg-white p-1 dark:border-slate-700 dark:bg-slate-900"
                      >
                        <img
                          src={src}
                          alt={`Ảnh bài làm ${i + 1}`}
                          className="h-28 w-full rounded-lg object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => setEssayImages((prev) => prev.filter((_, idx) => idx !== i))}
                          aria-label="Xóa ảnh"
                          className="absolute right-2 top-2 rounded-full bg-rose-600 p-1 text-white shadow hover:bg-rose-500"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Sticky Column: Mode Timer / Status + Answer Sheet + Submit */}
          <aside className="space-y-4 lg:sticky lg:top-20 lg:col-span-4">
            <div className="teal-glass-card space-y-4 p-5">
              {isSelfPractice ? (
                <div className="rounded-2xl border border-emerald-400/50 bg-emerald-950/90 p-4 text-center text-white">
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-300">
                    📖 Chế độ Tự Luyện
                  </div>
                  <div className="mt-1 text-sm font-black text-white">
                    Tự do thời gian • Mở Đáp Án ngay khi xong
                  </div>
                </div>
              ) : (
                <div className="rounded-2xl bg-slate-950 p-4 text-center text-white">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                    Thời gian còn lại
                  </div>
                  <div
                    className={cn(
                      'mt-1 font-mono text-3xl font-black tabular-nums',
                      secondsLeft <= 60 ? 'animate-pulse text-rose-400' : 'text-white'
                    )}
                  >
                    {mm}:{ss}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() =>
                    document.getElementById('exam-section-mcq')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  }
                  className="rounded-xl border border-primary/30 bg-primary/10 px-2.5 py-2 text-[11px] font-extrabold text-primary hover:bg-primary/20"
                >
                  📋 Phần I ({mcqList.length} TN)
                </button>
                <button
                  type="button"
                  onClick={() =>
                    document.getElementById('exam-section-essay')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  }
                  className="rounded-xl border border-amber-500/40 bg-amber-500/15 px-2.5 py-2 text-[11px] font-extrabold text-amber-800 hover:bg-amber-500/25 dark:text-amber-300"
                >
                  ✍️ Phần II ({essayList.length} TL)
                </button>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between text-xs font-extrabold text-foreground">
                  <span>Phiếu trả lời Trắc nghiệm</span>
                  <span className="text-primary">
                    {Object.keys(mcqAnswers).length}/{mcqList.length}
                  </span>
                </div>
                <div className="grid max-h-56 grid-cols-5 gap-1.5 overflow-y-auto pr-1">
                  {mcqList.map((q, idx) => {
                    const answered = mcqAnswers[q.id] !== undefined;
                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() =>
                          document.getElementById(`exam-q-${q.id}`)?.scrollIntoView({
                            behavior: 'smooth',
                            block: 'center',
                          })
                        }
                        className={cn(
                          'flex h-9 items-center justify-center rounded-lg border text-xs font-black transition',
                          answered
                            ? 'border-emerald-600 bg-emerald-600 text-white'
                            : 'border-slate-300 bg-slate-50 text-slate-700 hover:border-primary dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                        )}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                disabled={submitting}
                onClick={() => {
                  if (isSelfPractice || window.confirm('Xác nhận nộp bài thi ngay?')) {
                    void handleSubmitExam();
                  }
                }}
                className="btn-amber-contrast flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-black shadow-md disabled:opacity-60"
              >
                {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                <span>{isSelfPractice ? '✅ Hoàn thành & Xem Đáp Án' : '🚀 Nộp Bài Thi'}</span>
              </button>
            </div>
          </aside>
        </div>
      </div>
    );
  }

  // 2. RESULT VIEW
  if (submission) {
    return (
      <div className="mx-auto max-w-3xl space-y-5 pb-10">
        <div className="toon-quest-hero p-6 text-white">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                Kết quả bài thi
              </div>
              <h1 className="font-display mt-1 text-2xl font-extrabold text-white">
                {resultExamTitle}
              </h1>
            </div>
            <Trophy className="h-10 w-10 text-amber-300" />
          </div>
        </div>

        <div className="teal-glass-card space-y-5 p-6">
          {Number(submission.diamonds_awarded || 0) > 0 && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border-2 border-amber-400/80 bg-gradient-to-r from-amber-500/20 via-yellow-400/20 to-emerald-500/20 px-4 py-3">
              <div className="text-sm font-black text-amber-900 dark:text-amber-200">
                🎉 Chúc mừng! Em vừa nhận thưởng hoàn thành bài thi:
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-500 px-3.5 py-1 text-sm font-black text-slate-950 shadow">
                +{submission.diamonds_awarded} 💎 &amp; +25 XP
              </span>
            </div>
          )}

          {resultExamMeta?.examMode === 'self_practice' &&
            Array.isArray(submission.essay_images) &&
            submission.essay_images.length > 0 && (
              <div className="rounded-xl border border-sky-400/50 bg-sky-50/80 px-4 py-2.5 text-xs font-bold text-sky-900 dark:bg-sky-950/40 dark:text-sky-200">
                🕒 Ảnh bài làm Tự luận ({submission.essay_images.length} ảnh) đã được lưu tạm trong 10 ngày và sẽ tự động xóa sau 10 ngày để tiết kiệm bộ nhớ.
              </div>
            )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-emerald-300 bg-emerald-50 p-4 text-center dark:border-emerald-700 dark:bg-emerald-950/50">
              <div className="text-xs font-bold text-emerald-800 dark:text-emerald-200">
                Điểm Trắc nghiệm
              </div>
              <div className="font-display mt-1 text-2xl font-black text-emerald-700 dark:text-emerald-300">
                {submission.mcq_score} đ
              </div>
            </div>
            <div className="rounded-2xl border border-amber-300 bg-amber-50 p-4 text-center dark:border-amber-700 dark:bg-amber-950/50">
              <div className="text-xs font-bold text-amber-800 dark:text-amber-200">
                Điểm Tự luận
              </div>
              <div className="font-display mt-1 text-2xl font-black text-amber-700 dark:text-amber-300">
                {submission.essay_score !== null && submission.essay_score !== undefined
                  ? `${submission.essay_score} đ`
                  : 'Chờ Thầy chấm'}
              </div>
            </div>
            <div className="rounded-2xl border border-sky-300 bg-sky-50 p-4 text-center dark:border-sky-700 dark:bg-sky-950/50">
              <div className="text-xs font-bold text-sky-800 dark:text-sky-200">Tổng điểm</div>
              <div className="font-display mt-1 text-2xl font-black text-sky-700 dark:text-sky-300">
                {submission.total_score !== null && submission.total_score !== undefined
                  ? `${submission.total_score} đ`
                  : `${submission.mcq_score} + TL`}
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm dark:border-slate-700 dark:bg-slate-900/60">
            <div className="font-extrabold text-foreground">Nhận xét từ Thầy Tùng:</div>
            <p className="mt-1 text-muted-foreground">
              {submission.teacher_feedback ||
                (resultExamMeta?.examMode === 'self_practice'
                  ? 'Em đã hoàn thành bài Tự Luyện! Đáp án chi tiết từng câu đã được mở khóa ngay bên dưới.'
                  : 'Ảnh bài làm Tự luận đã được gửi thẳng về bảng chấm bài của Thầy. Bấm kiểm tra lại sau khi Thầy chấm xong nhé!')}
            </p>
          </div>

          {resultExamMeta?.examMode === 'self_practice' &&
            Array.isArray(resultExamMeta.reviewQuestions) &&
            resultExamMeta.reviewQuestions.length > 0 && (() => {
              const letters = ['A', 'B', 'C', 'D'];
              const mcqRevs = resultExamMeta.reviewQuestions.filter((q) => q.type === 'mcq');
              const essayRevs = resultExamMeta.reviewQuestions.filter((q) => q.type === 'essay');
              const wrongCount = mcqRevs.filter((q) => resultMcqAnswers[q.id] !== q.correctIndex).length;
              const visibleRevs = resultExamMeta.reviewQuestions.filter((q) => {
                if (reviewFilter === 'wrong_mcq') return q.type === 'mcq' && resultMcqAnswers[q.id] !== q.correctIndex;
                if (reviewFilter === 'essay') return q.type === 'essay';
                return true;
              });
              return (
                <div className="space-y-4 rounded-2xl border-2 border-emerald-500/50 bg-emerald-50/60 p-4 dark:bg-emerald-950/25">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="font-display text-base font-black text-emerald-800 dark:text-emerald-200">
                      📖 Đáp Án Chuẩn &amp; Lời Giải Chi Tiết ({mcqRevs.length} TN • {essayRevs.length} TL)
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        { id: 'all' as const, label: `📋 Tất cả (${resultExamMeta.reviewQuestions.length})` },
                        { id: 'wrong_mcq' as const, label: `❌ Câu TN sai (${wrongCount})` },
                        { id: 'essay' as const, label: `✍️ Tự luận (${essayRevs.length})` },
                      ].map((f) => (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() => setReviewFilter(f.id)}
                          className={cn(
                            'rounded-lg border px-2.5 py-1 text-[11px] font-extrabold transition',
                            reviewFilter === f.id
                              ? 'border-emerald-700 bg-emerald-700 text-white'
                              : 'border-emerald-300 bg-white text-emerald-900 hover:bg-emerald-100 dark:border-emerald-700 dark:bg-slate-900 dark:text-emerald-200'
                          )}
                        >
                          {f.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Quick MCQ Answer Grid (1.A | 2.B | ...) */}
                  {mcqRevs.length > 0 && (
                    <div className="rounded-xl border border-emerald-300/70 bg-white/95 p-3 dark:border-emerald-800 dark:bg-slate-900/90">
                      <div className="mb-2 text-[11px] font-black uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                        Bảng Tra Cứu Nhanh Đáp Án Trắc Nghiệm (Bấm vào câu để xem lời giải)
                      </div>
                      <div className="grid grid-cols-5 gap-1.5 sm:grid-cols-10">
                        {mcqRevs.map((rq, idx) => {
                          const picked = resultMcqAnswers[rq.id];
                          const isRight = picked === rq.correctIndex;
                          const correctLtr = letters[rq.correctIndex ?? 0] || '?';
                          return (
                            <button
                              key={rq.id}
                              type="button"
                              onClick={() => {
                                setReviewFilter('all');
                                window.setTimeout(() => {
                                  document.getElementById(`rev-q-${rq.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                                }, 40);
                              }}
                              className={cn(
                                'rounded-lg border px-1.5 py-1 text-center text-[11px] font-black transition hover:brightness-95',
                                isRight
                                  ? 'border-emerald-500 bg-emerald-100 text-emerald-900 dark:bg-emerald-950/70 dark:text-emerald-200'
                                  : 'border-rose-400 bg-rose-100 text-rose-900 dark:bg-rose-950/70 dark:text-rose-200'
                              )}
                            >
                              {idx + 1}.{correctLtr}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  <div className="space-y-3">
                    {visibleRevs.map((rq) => {
                      const origIdx = resultExamMeta.reviewQuestions!.findIndex((x) => x.id === rq.id);
                      const picked = resultMcqAnswers[rq.id];
                      const isMcq = rq.type === 'mcq';
                      const isRight = isMcq && picked === rq.correctIndex;
                      return (
                        <div
                          key={rq.id}
                          id={`rev-q-${rq.id}`}
                          className="space-y-2 rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-700 dark:bg-slate-900"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-xs font-black text-primary">
                              Câu {origIdx + 1} ({isMcq ? 'Trắc nghiệm' : 'Tự luận'} • {rq.points ?? 1}đ)
                            </span>
                            {isMcq && (
                              <span
                                className={cn(
                                  'rounded-full px-2.5 py-0.5 text-[11px] font-black',
                                  isRight
                                    ? 'bg-emerald-100 text-emerald-800'
                                    : 'bg-rose-100 text-rose-800'
                                )}
                              >
                                {isRight ? '✓ Đúng' : `✕ Đáp án đúng: ${letters[rq.correctIndex ?? 0] || '?'}`}
                              </span>
                            )}
                          </div>
                          <div className="whitespace-pre-line text-sm font-bold leading-relaxed text-foreground">
                            <RichMathText text={rq.prompt} />
                          </div>
                          {isMcq && Array.isArray(rq.options) && (
                            <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                              {rq.options.map((opt, oi) => {
                                const isCorrectOpt = oi === rq.correctIndex;
                                const isPickedOpt = oi === picked;
                                return (
                                  <div
                                    key={oi}
                                    className={cn(
                                      'rounded-lg border px-2.5 py-1.5 text-xs font-semibold',
                                      isCorrectOpt
                                        ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-100'
                                        : isPickedOpt
                                          ? 'border-rose-400 bg-rose-50 text-rose-900 dark:bg-rose-950/60 dark:text-rose-100'
                                          : 'border-slate-200 text-muted-foreground dark:border-slate-700'
                                    )}
                                  >
                                    <strong className="mr-1.5">{letters[oi]}.</strong>
                                    <RichMathText text={opt} />
                                  </div>
                                );
                              })}
                            </div>
                          )}
                          {(rq.explanation || rq.rubric) && (
                            <div className="whitespace-pre-line rounded-lg border border-amber-300/60 bg-amber-50/70 p-3 text-xs leading-relaxed text-slate-900 dark:bg-amber-950/30 dark:text-amber-100">
                              <strong className="mb-1 block text-amber-800 dark:text-amber-300">Lời giải chi tiết:</strong>
                              <RichMathText text={rq.explanation || rq.rubric || ''} />
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                  {resultExamMeta.answerKeyText && (
                    <div className="rounded-xl border border-emerald-400/50 bg-white p-3 text-xs dark:bg-slate-900">
                      <div className="font-extrabold text-foreground">Bảng Tổng Hợp Đáp Án:</div>
                      <div className="mt-1 whitespace-pre-wrap font-mono text-[11px] leading-relaxed text-muted-foreground">
                        <RichMathText text={resultExamMeta.answerKeyText} />
                      </div>
                    </div>
                  )}
                </div>
              );
            })()}

          {/* Azota Teacher-Graded Mode: Show submitted essay images sent directly to Teacher */}
          {resultExamMeta?.examMode !== 'self_practice' && (
            <div className="space-y-3 rounded-2xl border-2 border-sky-400/60 bg-sky-50/70 p-4 dark:bg-sky-950/30">
              <div className="font-display text-sm font-black text-sky-900 dark:text-sky-200">
                🧑‍🏫 Chế Độ Phòng Thi Azota — Bài Tự Luận Đã Gửi Trực Tiếp Cho Thầy Tùng
              </div>
              <p className="text-xs font-medium text-sky-800 dark:text-sky-200/90">
                Điểm Trắc nghiệm của em đã được chấm tự động ngay trên web. Toàn bộ ảnh bài làm Tự luận đã chuyển thẳng vào bảng chấm bài của Giáo viên (được lưu an toàn để Thầy chấm tay hoặc quét ảnh AI).
              </p>
              {Array.isArray(submission.essay_images) && submission.essay_images.length > 0 && (
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {submission.essay_images.map((src, i) => (
                    <img
                      key={i}
                      src={src}
                      alt={`Ảnh bài làm đã nộp ${i + 1}`}
                      className="h-28 w-full rounded-xl border border-sky-300 bg-white object-cover"
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          {resultExamMeta?.hasAnswerFile &&
            (resultExamMeta.examMode === 'self_practice' ||
              submission.status === 'graded' ||
              (submission.essay_score !== null && submission.essay_score !== undefined)) && (
              <div className="space-y-3 rounded-2xl border-2 border-emerald-400/60 bg-emerald-50/70 p-4 dark:bg-emerald-950/35">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="font-display text-sm font-black text-emerald-800 dark:text-emerald-200">
                    🎉 Đáp Án &amp; Lời Giải Chi Tiết Đã Mở Khóa
                  </div>
                  <a
                    href={`/api/exams/${encodeURIComponent(resultExamId)}/answer-file?submissionId=${encodeURIComponent(submission.id)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-extrabold text-white hover:bg-emerald-500"
                  >
                    <ExternalLink className="h-3.5 w-3.5" /> Mở / Tải File Đáp Án
                  </a>
                </div>
                {resultExamMeta.answerFileMime?.startsWith('image/') ? (
                  <img
                    src={`/api/exams/${encodeURIComponent(resultExamId)}/answer-file?submissionId=${encodeURIComponent(submission.id)}`}
                    alt="Đáp án chi tiết"
                    className="max-h-[480px] w-full rounded-xl border bg-white object-contain"
                  />
                ) : (
                  <iframe
                    src={`/api/exams/${encodeURIComponent(resultExamId)}/answer-file?submissionId=${encodeURIComponent(submission.id)}`}
                    title="Đáp án chi tiết"
                    className="h-[420px] w-full rounded-xl border bg-white"
                  />
                )}
              </div>
            )}

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={refreshingResult}
              onClick={() => void handleRefreshSubmission()}
              className="btn-teal-primary inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-extrabold"
            >
              <RefreshCw className={cn('h-4 w-4', refreshingResult && 'animate-spin')} />
              Cập nhật điểm Tự luận
            </button>
            <button
              type="button"
              onClick={() => setSubmission(null)}
              className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-extrabold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            >
              ← Về Sảnh Phòng Luyện Thi
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 3. EXAM HALL VIEW
  return (
    <div className="mx-auto max-w-6xl space-y-6 pb-10">
      <div className="toon-quest-hero p-5 text-white sm:p-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10">
              <CartoonIcon name="books" size={32} />
            </div>
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/40 bg-amber-400/20 px-3 py-0.5 text-[11px] font-extrabold text-amber-200">
                Phòng Thi Chuẩn Azota • Tự Động Chấm Trắc Nghiệm + Chụp Ảnh Tự Luận
              </span>
              <h1 className="font-display mt-1.5 text-2xl font-extrabold text-white sm:text-3xl">
                Phòng Luyện Thi Tổng Hợp
              </h1>
              <p className="mt-1 text-xs text-sky-100/90 sm:text-sm">
                Làm đề thi có đồng hồ đếm ngược, phiếu trả lời trực quan và nộp ảnh bài tự luận trực tiếp cho Thầy chấm.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => void loadExams()}
            className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-4 text-xs font-extrabold text-white hover:bg-white/20"
          >
            <RefreshCw className={cn('h-4 w-4', loading && 'animate-spin')} /> Làm mới
          </button>
        </div>
      </div>

      {/* 2 Prominent Mode Selector Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <button
          type="button"
          onClick={() => setRoomMode('self_practice')}
          className={cn(
            'teal-glass-card flex flex-col items-start gap-2 rounded-2xl border-2 p-5 text-left transition',
            roomMode === 'self_practice'
              ? 'border-emerald-600 ring-2 ring-emerald-500/30'
              : 'border-slate-200/80 opacity-85 hover:opacity-100'
          )}
        >
          <div className="flex w-full items-center justify-between gap-2">
            <span className="font-display text-base font-black text-foreground">
              📖 Chế Độ Tự Luyện
            </span>
            <span className="rounded-full bg-emerald-600 px-2.5 py-0.5 text-xs font-black text-white">
              {selfPracticeCount} đề
            </span>
          </div>
          <p className="text-xs leading-relaxed text-muted-foreground">
            Tự làm đề không áp lực, làm xong xem ngay Đề, Đáp Án từng câu &amp; Lời giải chi tiết của Thầy.
          </p>
        </button>

        <button
          type="button"
          onClick={() => setRoomMode('teacher_graded')}
          className={cn(
            'teal-glass-card flex flex-col items-start gap-2 rounded-2xl border-2 p-5 text-left transition',
            roomMode === 'teacher_graded'
              ? 'border-primary ring-2 ring-primary/30'
              : 'border-slate-200/80 opacity-85 hover:opacity-100'
          )}
        >
          <div className="flex w-full items-center justify-between gap-2">
            <span className="font-display text-base font-black text-foreground">
              🧑‍🏫 Phòng Thi Kiểu Azota
            </span>
            <span className="rounded-full bg-primary px-2.5 py-0.5 text-xs font-black text-primary-foreground">
              {teacherGradedCount} đề
            </span>
          </div>
          <p className="text-xs leading-relaxed text-muted-foreground">
            Tính giờ đếm ngược chuẩn thi thật, phiếu trả lời, chụp/upload ảnh bài làm Tự luận gửi Giáo viên &amp; AI chấm.
          </p>
        </button>
      </div>

      {/* Step 2 & Step 3: Clean 3-Step Selector (Class -> Type -> Exact Chapter) — NEVER dumps all 56 exams! */}
      <div className="toon-tool-group space-y-3 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-[11px] font-extrabold uppercase tracking-wider text-muted-foreground">
            Bước 1: Chọn Lớp học
          </div>
          {roomMode === 'self_practice' && (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setPracticeCategory('chapter')}
                className={
                  practiceCategory === 'chapter'
                    ? 'ribbon-filter-pill ribbon-filter-pill-active'
                    : 'ribbon-filter-pill'
                }
              >
                📘 Theo Chương ({chapterExamCount})
              </button>
              <button
                type="button"
                onClick={() => setPracticeCategory('semester')}
                className={
                  practiceCategory === 'semester'
                    ? 'ribbon-filter-pill ribbon-filter-pill-active'
                    : 'ribbon-filter-pill'
                }
              >
                🏆 Ôn Thi Học Kì ({semesterExamCount})
              </button>
            </div>
          )}
        </div>

        {/* Single-Class Selector Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {effectiveCourses.map((cr) => {
            const countForCourse = modeAndCatExams.filter((e) => matchesCourse(e, cr.id)).length;
            const active = selectedCourseId === cr.id;
            return (
              <button
                key={cr.id}
                type="button"
                onClick={() => setSelectedCourseId(cr.id)}
                className={active ? 'ribbon-filter-pill ribbon-filter-pill-active' : 'ribbon-filter-pill'}
              >
                {cr.title} ({countForCourse})
              </button>
            );
          })}
        </div>

        {/* Step 3 (Chapter Mode): Pick 1 exact Chapter -> displays ONLY that Chapter's exam! */}
        {roomMode === 'self_practice' && practiceCategory === 'chapter' && courseExams.length > 0 && (
          <div className="space-y-2 border-t border-slate-200/70 pt-3 dark:border-slate-700/60">
            <div className="text-[11px] font-extrabold uppercase tracking-wider text-muted-foreground">
              Bước 2: Chọn Chương cụ thể (bấm Chương nào chỉ hiện đúng đề Chương đó)
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              {courseExams.map((ex, idx) => {
                const shortLabel =
                  ex.chapterLabel ||
                  ex.chapter_label ||
                  (ex.title.match(/Chương\s+[IVX0-9]+/i)?.[0] ?? `Đề ${idx + 1}`);
                const active = selectedChapterExamId === ex.id;
                return (
                  <button
                    key={ex.id}
                    type="button"
                    onClick={() => setSelectedChapterExamId(ex.id)}
                    className={cn(
                      'rounded-lg border px-3 py-1.5 text-xs font-extrabold transition',
                      active
                        ? 'border-emerald-600 bg-emerald-600 text-white shadow-sm'
                        : 'border-slate-300 bg-white text-slate-800 hover:border-emerald-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                    )}
                  >
                    {shortLabel}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {errorMsg && (
        <div className="rounded-xl border border-rose-400 bg-rose-50 px-4 py-3 text-sm font-bold text-rose-800">
          {errorMsg}
        </div>
      )}

      {loading ? (
        <div className="flex items-center justify-center py-14 text-sm font-bold text-muted-foreground">
          <Loader2 className="mr-2 h-5 w-5 animate-spin text-primary" /> Đang tải danh sách đề thi...
        </div>
      ) : filteredExams.length === 0 ? (
        <div className="teal-glass-card p-10 text-center text-sm font-bold text-muted-foreground">
          Chưa có đề thi nào được mở trong khối lớp này.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredExams.map((exam) => {
            const isClosed = exam.window_status === 'closed';
            const isUpcoming = exam.window_status === 'upcoming';
            const gradeLabel =
              exam.courseTitle ||
              courses.find((cr) => cr.id === (exam.courseId || exam.course_id))?.title ||
              (String(exam.grade).startsWith('Toán') ? exam.grade : `Toán ${exam.grade}`);
            const durationVal = exam.durationMinutes ?? exam.duration_minutes ?? exam.duration_min ?? 45;
            const mcqVal = exam.mcqCount ?? exam.mcq_count ?? 0;
            const essayVal = exam.essayCount ?? exam.essay_count ?? 0;
            const isSelfMode = (exam.examMode || exam.exam_mode) === 'self_practice';
            const cat = exam.examCategory || exam.exam_category || 'general';
            const chLabel = exam.chapterLabel || exam.chapter_label || '';
            return (
              <div key={exam.id} className="teal-glass-card flex flex-col justify-between p-5">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-extrabold text-primary">
                      {gradeLabel}
                    </span>
                    <span
                      className={cn(
                        'rounded-full px-2.5 py-0.5 text-[11px] font-extrabold',
                        isClosed
                          ? 'bg-slate-200 text-slate-700'
                          : isUpcoming
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-emerald-100 text-emerald-800'
                      )}
                    >
                      {isClosed ? 'Đã đóng' : isUpcoming ? 'Sắp mở' : 'Đang mở'}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-extrabold text-foreground">{exam.title}</h3>

                  <div className="flex flex-wrap gap-2 text-xs font-semibold text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" /> ⏱️ {durationVal} phút
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <FileText className="h-3.5 w-3.5" /> {mcqVal} TN • {essayVal} TL
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {cat === 'chapter' && (
                      <span className="rounded-lg bg-indigo-500/15 px-2 py-0.5 text-[11px] font-extrabold text-indigo-700 dark:text-indigo-300">
                        📘 Thường xuyên theo Chương
                      </span>
                    )}
                    {cat === 'semester' && (
                      <span className="rounded-lg bg-amber-500/20 px-2 py-0.5 text-[11px] font-extrabold text-amber-800 dark:text-amber-300">
                        🏆 Ôn thi Học kì {chLabel ? `• ${chLabel}` : ''}
                      </span>
                    )}
                    <span
                      className={cn(
                        'rounded-lg px-2 py-0.5 text-[11px] font-extrabold',
                        isSelfMode
                          ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                          : 'bg-sky-500/15 text-sky-700 dark:text-sky-300'
                      )}
                    >
                      {isSelfMode
                        ? '📖 Tự luyện có Đáp án'
                        : '🧑‍🏫 Thi tính giờ • Nộp ảnh Thầy chấm'}
                    </span>
                    {exam.hasExamFile && (
                      <span className="rounded-lg bg-slate-200/80 px-2 py-0.5 text-[11px] font-bold text-slate-800 dark:bg-slate-800 dark:text-slate-200">
                        📄 Có File Đề
                      </span>
                    )}
                    {exam.hasAnswerFile && (
                      <span className="rounded-lg bg-amber-500/15 px-2 py-0.5 text-[11px] font-bold text-amber-800 dark:text-amber-300">
                        ✅ Có File Đáp Án
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-200/70 pt-4 dark:border-slate-700/60">
                  <button
                    type="button"
                    disabled={startingId === exam.id || isClosed || isUpcoming}
                    onClick={() => void handleStartExam(exam.id)}
                    className="btn-amber-contrast flex-1 rounded-xl px-4 py-2.5 text-xs font-black disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {startingId === exam.id ? 'Đang mở...' : '📝 Bắt đầu làm bài'}
                  </button>
                  {exam.my_submitted && (
                    <button
                      type="button"
                      onClick={() => void handleViewMySubmission(exam)}
                      className="inline-flex items-center gap-1 rounded-xl border border-emerald-500/50 bg-emerald-50 px-3 py-2 text-xs font-extrabold text-emerald-800 hover:bg-emerald-100"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" /> Kết quả
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
