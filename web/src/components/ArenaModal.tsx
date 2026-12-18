import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  Check,
  CheckCircle2,
  Clock,
  Crown,
  Flame,
  Info,
  Loader2,
  Medal,
  Play,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import {
  apiRequest,
  ArenaAttempt,
  ArenaChapterEntry,
  ArenaChapterInfo,
  ArenaOverallEntry,
  ChapterFlashcard,
  getArenaRank,
} from '@/lib/api';
import { formatTimeMs } from '@/components/FlashcardMatchModal';
import { RichMathText } from '@/components/MathText';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

interface ArenaQuestion {
  kind: 'mcq' | 'tf';
  prompt: string;
  options?: string[]; // for MCQ
  shownB?: string; // for TF
  correctAnswer: string;
  isTrue?: boolean; // for TF
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildChapterAssessment(chapterCards: ChapterFlashcard[]): ArenaQuestion[] {
  if (chapterCards.length === 0) return [];
  const shuffled = shuffle(chapterCards);
  const count = Math.min(10, Math.max(shuffled.length, Math.min(10, shuffled.length)));
  const questions: ArenaQuestion[] = [];

  for (let i = 0; i < count; i++) {
    const card = shuffled[i % shuffled.length];
    const canMcq = chapterCards.length >= 3;
    if (canMcq && i % 2 === 0) {
      const distractors = shuffle(
        chapterCards.filter((c) => c.id !== card.id && c.card_b !== card.card_b).map((c) => c.card_b)
      ).slice(0, 3);
      const options = shuffle([card.card_b, ...distractors]);
      questions.push({
        kind: 'mcq',
        prompt: card.card_a,
        options,
        correctAnswer: card.card_b,
      });
    } else {
      const makeTrue = i % 4 === 1 || chapterCards.length < 2;
      if (makeTrue) {
        questions.push({
          kind: 'tf',
          prompt: card.card_a,
          shownB: card.card_b,
          correctAnswer: card.card_b,
          isTrue: true,
        });
      } else {
        const others = chapterCards.filter((o) => o.id !== card.id && o.card_b !== card.card_b);
        const decoy = others[Math.floor(Math.random() * others.length)] || card;
        questions.push({
          kind: 'tf',
          prompt: card.card_a,
          shownB: decoy.card_b,
          correctAnswer: card.card_b,
          isTrue: decoy.card_b === card.card_b,
        });
      }
    }
  }
  return questions;
}

export function ArenaModal({
  open,
  onOpenChange,
  initialChapterId,
  allFlashcards,
}: {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  initialChapterId?: string;
  allFlashcards: ChapterFlashcard[];
}) {
  const [tab, setTab] = useState<'exam' | 'overall' | 'chapter_rank'>('exam');
  const [loading, setLoading] = useState(false);
  const [availableChapters, setAvailableChapters] = useState<ArenaChapterInfo[]>([]);
  const [selectedChapterId, setSelectedChapterId] = useState('');
  const [myAttempts, setMyAttempts] = useState<ArenaAttempt[]>([]);
  const [overallLeaderboard, setOverallLeaderboard] = useState<ArenaOverallEntry[]>([]);
  const [chapterLeaderboard, setChapterLeaderboard] = useState<ArenaChapterEntry[]>([]);

  // Active Assessment state
  const [phase, setPhase] = useState<'ready' | 'playing' | 'submitting' | 'result'>('ready');
  const [questions, setQuestions] = useState<ArenaQuestion[]>([]);
  const [qIdx, setQIdx] = useState(0);
  const [answers, setAnswers] = useState<Array<{ q: ArenaQuestion; picked: string; ok: boolean }>>([]);
  const [elapsedMs, setElapsedMs] = useState(0);
  const startRef = useRef<number | null>(null);
  const [submitRes, setSubmitRes] = useState<{
    isPracticeReplay: boolean;
    practiceScore: number;
    practiceCorrect: number;
    practiceTotal: number;
    practiceTimeMs: number;
    officialAttempt: ArenaAttempt;
  } | null>(null);

  const loadArenaData = useCallback(
    async (chId?: string) => {
      setLoading(true);
      try {
        const qs = chId ? `?chapterId=${encodeURIComponent(chId)}` : '';
        const res = await apiRequest<{
          ok: true;
          availableChapters: ArenaChapterInfo[];
          selectedChapterId: string;
          myAttempts: ArenaAttempt[];
          overallLeaderboard: ArenaOverallEntry[];
          chapterLeaderboard: ArenaChapterEntry[];
        }>(`/api/student/arena${qs}`, 'GET');
        setAvailableChapters(res.availableChapters || []);
        setMyAttempts(res.myAttempts || []);
        setOverallLeaderboard(res.overallLeaderboard || []);
        setChapterLeaderboard(res.chapterLeaderboard || []);
        if (chId) {
          setSelectedChapterId(chId);
        } else if (initialChapterId && (res.availableChapters || []).some((c) => c.id === initialChapterId)) {
          setSelectedChapterId(initialChapterId);
        } else if (!selectedChapterId && res.selectedChapterId) {
          setSelectedChapterId(res.selectedChapterId);
        }
      } catch {}
      setLoading(false);
    },
    [initialChapterId, selectedChapterId]
  );

  useEffect(() => {
    if (open) {
      setPhase('ready');
      setSubmitRes(null);
      setTab(initialChapterId ? 'exam' : 'overall');
      const target = initialChapterId || selectedChapterId || '';
      loadArenaData(target || undefined);
    }
  }, [open, initialChapterId]);

  // Reload chapter leaderboard when user switches chapter in chapter_rank tab
  async function handleSelectChapter(nextId: string) {
    setSelectedChapterId(nextId);
    setPhase('ready');
    setSubmitRes(null);
    await loadArenaData(nextId);
  }

  useEffect(() => {
    if (phase !== 'playing') return;
    const id = window.setInterval(() => {
      if (startRef.current !== null) setElapsedMs(Math.round(performance.now() - startRef.current));
    }, 100);
    return () => window.clearInterval(id);
  }, [phase]);

  const myOverallEntry = useMemo(
    () => overallLeaderboard.find((r) => r.isMe) || null,
    [overallLeaderboard]
  );
  const myTotalXp = myOverallEntry?.total_xp ?? myAttempts.reduce((s, a) => s + (a.xp_earned || 0), 0);
  const myRankInfo = getArenaRank(myTotalXp);

  const selectedChapterObj = availableChapters.find((c) => c.id === selectedChapterId) || null;
  const officialAttemptForSelected = myAttempts.find((a) => a.chapter_id === selectedChapterId) || null;
  const chapterFlashcards = useMemo(
    () => allFlashcards.filter((fc) => fc.chapter_id === selectedChapterId),
    [allFlashcards, selectedChapterId]
  );

  function startAssessment() {
    const qs = buildChapterAssessment(chapterFlashcards);
    if (qs.length === 0) return;
    setQuestions(qs);
    setQIdx(0);
    setAnswers([]);
    setElapsedMs(0);
    setSubmitRes(null);
    startRef.current = performance.now();
    setPhase('playing');
  }

  async function handlePickAnswer(picked: string, isOk: boolean) {
    if (phase !== 'playing') return;
    const curQ = questions[qIdx];
    const nextAnswers = [...answers, { q: curQ, picked, ok: isOk }];
    setAnswers(nextAnswers);

    if (qIdx + 1 < questions.length) {
      setQIdx(qIdx + 1);
      return;
    }

    // Completed all questions! Submit to backend
    const finalMs =
      startRef.current !== null ? Math.max(1000, Math.round(performance.now() - startRef.current)) : Math.max(1000, elapsedMs);
    setElapsedMs(finalMs);
    setPhase('submitting');
    const correctCount = nextAnswers.filter((a) => a.ok).length;
    try {
      const res = await apiRequest<{
        ok: true;
        isPracticeReplay: boolean;
        practiceScore: number;
        practiceCorrect: number;
        practiceTotal: number;
        practiceTimeMs: number;
        officialAttempt: ArenaAttempt;
      }>('/api/student/arena/submit', 'POST', {
        chapterId: selectedChapterId,
        correctCount,
        totalCount: questions.length,
        timeMs: finalMs,
      });
      setSubmitRes(res);
      setPhase('result');
      await loadArenaData(selectedChapterId);
    } catch {
      setPhase('result');
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="flex max-h-[94vh] w-[96vw] max-w-5xl flex-col overflow-hidden border-[#D9E7E4] bg-[#F6FAF9] p-4 dark:border-[#173B3B] dark:bg-[#071617] sm:max-w-5xl sm:p-6">
        <DialogHeader className="shrink-0">
          <DialogTitle className="flex flex-wrap items-center justify-between gap-2 pr-7 text-base sm:text-lg">
            <span className="flex items-center gap-2 text-teal-900 dark:text-teal-200">
              <Crown className="h-5 w-5 text-amber-500" />
              <span>Đấu trường Lý thuyết • Điểm XP &amp; Bảng Xếp Hạng</span>
            </span>
          </DialogTitle>
        </DialogHeader>

        {/* Student Rank Profile Bar */}
        <div className="shrink-0 rounded-2xl border border-[#D9E7E4] bg-white p-3.5 shadow-xs dark:border-[#173B3B] dark:bg-[#0B2223]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 text-xl shadow-xs">
                {myRankInfo.icon}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge className={cn('text-xs font-bold', myRankInfo.color)}>{myRankInfo.title}</Badge>
                  {myOverallEntry && (
                    <Badge className="bg-teal-600 text-xs font-bold text-white hover:bg-teal-600">
                      Hạng #{myOverallEntry.rank} / {overallLeaderboard.length}
                    </Badge>
                  )}
                </div>
                <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-slate-600 dark:text-slate-300">
                  <span className="font-bold text-teal-700 dark:text-teal-300">
                    Tổng tích lũy: {myTotalXp} XP
                  </span>
                  <span>&bull;</span>
                  <span>
                    Đã chốt điểm: <b>{myAttempts.length}</b> / {availableChapters.length} Chương
                  </span>
                </div>
              </div>
            </div>

            {myRankInfo.nextTitle && myRankInfo.nextMin !== null && (
              <div className="min-w-[200px] flex-1 max-w-xs">
                <div className="mb-1 flex items-center justify-between text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  <span>Tiến tới: {myRankInfo.nextTitle}</span>
                  <span>
                    {myTotalXp}/{myRankInfo.nextMin} XP
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-amber-400 to-teal-500 transition-all"
                    style={{ width: `${myRankInfo.progressPct}%` }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 3 Navigation Tabs */}
        <div className="no-scrollbar flex shrink-0 items-center gap-1.5 overflow-x-auto rounded-2xl border border-[#D9E7E4] bg-white p-1.5 dark:border-[#173B3B] dark:bg-[#0B2223]">
          {(
            [
              { id: 'exam', label: 'Bài Tổng hợp Chương (Tính XP)', icon: Sparkles },
              { id: 'overall', label: 'Bảng Xếp Hạng Tổng (XP)', icon: Trophy },
              { id: 'chapter_rank', label: 'Xếp hạng từng Chương', icon: Medal },
            ] as const
          ).map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={cn(
                  'inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-all sm:text-sm',
                  tab === t.id
                    ? 'bg-teal-600 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-teal-50 hover:text-teal-800 dark:text-slate-300 dark:hover:bg-teal-950/60'
                )}
              >
                <Icon className="h-4 w-4" />
                {t.label}
              </button>
            );
          })}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto pr-0.5">
          {loading && phase === 'ready' && availableChapters.length === 0 ? (
            <div className="flex items-center justify-center py-14 text-sm text-slate-500">
              <Loader2 className="mr-2 h-5 w-5 animate-spin text-teal-600" /> Đang tải dữ liệu Đấu trường...
            </div>
          ) : null}

          {/* TAB 1: OFFICIAL 1ST-ATTEMPT-ONLY CHAPTER ASSESSMENT */}
          {tab === 'exam' && (
            <div className="space-y-4">
              {phase === 'ready' && (
                <>
                  <div className="rounded-2xl border border-[#D9E7E4] bg-white p-4 dark:border-[#173B3B] dark:bg-[#0B2223]">
                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Chọn Chương tham gia đánh giá lý thuyết
                    </label>
                    <select
                      className="w-full rounded-xl border border-[#D9E7E4] bg-[#F6FAF9] px-3 py-2.5 text-sm font-semibold text-slate-900 focus:border-teal-500 dark:border-[#173B3B] dark:bg-[#061213] dark:text-slate-100"
                      value={selectedChapterId}
                      onChange={(e) => handleSelectChapter(e.target.value)}
                    >
                      {availableChapters.map((ch) => {
                        const done = myAttempts.find((a) => a.chapter_id === ch.id);
                        return (
                          <option key={ch.id} value={ch.id}>
                            {ch.course_title} — {ch.title} {done ? `(✓ Đã chốt ${done.score}đ / +${done.xp_earned} XP)` : '(Chưa thi tính điểm)'}
                          </option>
                        );
                      })}
                    </select>
                  </div>

                  {selectedChapterObj && (
                    <div
                      className={cn(
                        'rounded-2xl border p-5 shadow-xs',
                        officialAttemptForSelected
                          ? 'border-teal-200 bg-teal-50/50 dark:border-teal-800 dark:bg-teal-950/30'
                          : 'border-amber-300 bg-gradient-to-br from-amber-50/80 via-white to-teal-50/50 dark:border-amber-700/70 dark:from-amber-950/30 dark:via-[#0B2223] dark:to-teal-950/20'
                      )}
                    >
                      {officialAttemptForSelected ? (
                        <div className="space-y-3">
                          <div className="flex flex-wrap items-center gap-2">
                            <Badge className="bg-emerald-600 text-white hover:bg-emerald-600">
                              <CheckCircle2 className="mr-1 h-3.5 w-3.5" /> Đã hoàn thành Lần 1 (Tính điểm chính thức)
                            </Badge>
                            <Badge variant="secondary">Thứ tự tham gia: #{officialAttemptForSelected.join_order}</Badge>
                          </div>
                          <div className="text-sm text-slate-700 dark:text-slate-200">
                            Điểm chính thức của em ở <b>{selectedChapterObj.title}</b> là{' '}
                            <b className="text-teal-700 dark:text-teal-300">
                              {officialAttemptForSelected.score}/100 điểm ({officialAttemptForSelected.correct_count}/{officialAttemptForSelected.total_count} câu)
                            </b>{' '}
                            trong thời gian <b>{formatTimeMs(officialAttemptForSelected.time_ms)}</b> &rarr; Đã cộng{' '}
                            <b className="text-amber-600 dark:text-amber-400">+{officialAttemptForSelected.xp_earned} XP</b>.
                          </div>
                          <div className="flex items-start gap-2 rounded-xl border border-teal-200/80 bg-white/80 p-3 text-xs text-slate-600 dark:border-teal-800 dark:bg-[#071314] dark:text-slate-300">
                            <Info className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                            <span>
                              Theo quy định, mỗi Chương chỉ có <b>1 bài đánh giá tính điểm lần đầu duy nhất</b>. Em vẫn có thể bấm nút bên dưới để <b>thi lại ôn tập cho nhớ</b>, nhưng điểm XP và thứ hạng của Chương này sẽ giữ nguyên như lần đầu.
                            </span>
                          </div>
                          <Button
                            size="lg"
                            className="bg-teal-600 font-bold text-white hover:bg-teal-700"
                            onClick={startAssessment}
                          >
                            <RotateCcw className="mr-2 h-4 w-4" /> Thi lại để ôn tập (0 XP)
                          </Button>
                        </div>
                      ) : (
                        <div className="space-y-3">
                          <div className="flex flex-wrap items-center gap-2">
                            <Badge className="bg-amber-500 text-white hover:bg-amber-500">
                              <Flame className="mr-1 h-3.5 w-3.5" /> Lần thi tính điểm DUY NHẤT
                            </Badge>
                            <Badge variant="secondary">Gồm {Math.min(10, chapterFlashcards.length)} câu tổng hợp Lý thuyết</Badge>
                          </div>
                          <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
                            {selectedChapterObj.course_title} &rsaquo; {selectedChapterObj.title}
                          </h3>
                          <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-white/90 p-3 text-xs text-amber-950 dark:border-amber-800 dark:bg-[#071314] dark:text-amber-100">
                            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                            <span>
                              <b>Lưu ý quan trọng:</b> Chỉ <b>lần làm đầu tiên</b> mới được tính điểm XP (tối đa 120 XP gồm điểm đúng + thưởng tốc độ) và chốt lên <b>Bảng Xếp Hạng</b>! Hãy chắc chắn em đã xem hết video và ôn kỹ lý thuyết trước khi bấm Bắt đầu.
                            </span>
                          </div>
                          <Button
                            size="lg"
                            className="bg-gradient-to-r from-teal-600 to-emerald-600 font-bold text-white shadow-md hover:from-teal-700 hover:to-emerald-700"
                            disabled={chapterFlashcards.length === 0}
                            onClick={startAssessment}
                          >
                            <Play className="mr-2 h-4 w-4" /> Bắt đầu làm Bài Tổng Hợp Tính Điểm
                          </Button>
                        </div>
                      )}
                    </div>
                  )}
                </>
              )}

              {phase === 'playing' && questions[qIdx] && (
                <div className="mx-auto max-w-3xl space-y-4 rounded-2xl border border-[#D9E7E4] bg-white p-5 shadow-sm dark:border-[#173B3B] dark:bg-[#0B2223]">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                    <span className="text-teal-700 dark:text-teal-300">
                      Câu {qIdx + 1} / {questions.length}
                      {officialAttemptForSelected ? ' (Thi lại ôn tập — 0 XP)' : ' (Đang tính điểm chính thức)'}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 tabular-nums text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                      <Clock className="h-3.5 w-3.5 text-teal-600" /> {formatTimeMs(elapsedMs)}
                    </span>
                  </div>

                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-full bg-gradient-to-r from-teal-500 to-emerald-500 transition-all"
                      style={{ width: `${((qIdx + 1) / questions.length) * 100}%` }}
                    />
                  </div>

                  <div className="rounded-2xl border border-[#D9E7E4] bg-[#F6FAF9] p-5 text-center dark:border-[#173B3B] dark:bg-[#061213]">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {questions[qIdx].kind === 'mcq'
                        ? 'Chọn công thức / nội dung đúng tương ứng với:'
                        : 'Phát biểu dưới đây ĐÚNG hay SAI?'}
                    </div>
                    <div className="mt-3 text-base font-bold text-slate-900 dark:text-slate-100 sm:text-lg">
                      <RichMathText text={questions[qIdx].prompt} />
                    </div>
                    {questions[qIdx].kind === 'tf' && (
                      <>
                        <div className="my-2 text-xs font-bold text-teal-600">&hArr; tương ứng là:</div>
                        <div className="text-base font-extrabold text-teal-700 dark:text-teal-300 sm:text-lg">
                          <RichMathText text={questions[qIdx].shownB || ''} />
                        </div>
                      </>
                    )}
                  </div>

                  {questions[qIdx].kind === 'mcq' ? (
                    <div className="grid gap-3 sm:grid-cols-2">
                      {(questions[qIdx].options || []).map((opt, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handlePickAnswer(opt, opt === questions[qIdx].correctAnswer)}
                          className="flex min-h-[72px] items-center gap-3 rounded-2xl border-2 border-[#D9E7E4] bg-white p-3.5 text-left text-sm font-semibold text-slate-800 transition-all hover:-translate-y-0.5 hover:border-teal-500 hover:bg-teal-50/40 dark:border-[#173B3B] dark:bg-[#071617] dark:text-slate-100 dark:hover:border-teal-400"
                        >
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-teal-100 text-xs font-bold text-teal-800 dark:bg-teal-900 dark:text-teal-200">
                            {String.fromCharCode(65 + idx)}
                          </span>
                          <span className="flex-1 leading-snug">
                            <RichMathText text={opt} />
                          </span>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-3">
                      <Button
                        size="lg"
                        className="h-14 rounded-2xl bg-emerald-600 text-base font-bold text-white hover:bg-emerald-700"
                        onClick={() => handlePickAnswer('Đúng', !!questions[qIdx].isTrue)}
                      >
                        <Check className="mr-2 h-5 w-5" /> ĐÚNG
                      </Button>
                      <Button
                        size="lg"
                        className="h-14 rounded-2xl bg-rose-600 text-base font-bold text-white hover:bg-rose-700"
                        onClick={() => handlePickAnswer('Sai', !questions[qIdx].isTrue)}
                      >
                        <XCircle className="mr-2 h-5 w-5" /> SAI
                      </Button>
                    </div>
                  )}
                </div>
              )}

              {phase === 'submitting' && (
                <div className="flex items-center justify-center py-14 text-sm font-semibold text-teal-700">
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Đang chấm điểm và cập nhật Bảng Xếp Hạng...
                </div>
              )}

              {phase === 'result' && submitRes && (
                <div className="space-y-4">
                  <div
                    className={cn(
                      'rounded-2xl border p-6 text-center shadow-sm',
                      submitRes.isPracticeReplay
                        ? 'border-teal-200 bg-white dark:border-teal-800 dark:bg-[#0B2223]'
                        : 'border-amber-300 bg-gradient-to-br from-amber-50 via-white to-emerald-50 dark:border-amber-700 dark:from-amber-950/30 dark:via-[#0B2223] dark:to-emerald-950/30'
                    )}
                  >
                    <div className="mx-auto mb-2 flex h-14 w-14 items-center justify-center rounded-full bg-amber-100 text-amber-600 dark:bg-amber-950 dark:text-amber-300">
                      <Award className="h-8 w-8" />
                    </div>
                    {submitRes.isPracticeReplay ? (
                      <>
                        <Badge variant="secondary" className="mb-1">
                          Chế độ Thi lại ôn tập (Không tính thêm XP)
                        </Badge>
                        <h3 className="text-xl font-extrabold text-slate-900 dark:text-slate-100">
                          Kết quả ôn tập: {submitRes.practiceScore}/100 điểm
                        </h3>
                        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                          Điểm chính thức lần đầu của em vẫn là{' '}
                          <b>{submitRes.officialAttempt.score}/100 điểm (+{submitRes.officialAttempt.xp_earned} XP)</b>.
                        </p>
                      </>
                    ) : (
                      <>
                        <Badge className="mb-1 bg-emerald-600 text-white hover:bg-emerald-600">
                          Đã chốt điểm chính thức Lần 1!
                        </Badge>
                        <h3 className="text-xl font-extrabold text-slate-900 dark:text-slate-100">
                          Đạt {submitRes.officialAttempt.score}/100 điểm &bull;{' '}
                          <span className="text-amber-600 dark:text-amber-400">
                            +{submitRes.officialAttempt.xp_earned} XP
                          </span>
                        </h3>
                        <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                          Đúng {submitRes.practiceCorrect}/{submitRes.practiceTotal} câu trong{' '}
                          {formatTimeMs(submitRes.practiceTimeMs)} &bull; Thứ tự tham gia Chương: <b>#{submitRes.officialAttempt.join_order}</b>
                        </p>
                      </>
                    )}

                    <div className="mt-4 flex flex-wrap justify-center gap-2">
                      <Button className="bg-teal-600 text-white hover:bg-teal-700" onClick={() => setTab('overall')}>
                        <Trophy className="mr-1.5 h-4 w-4" /> Xem Bảng Xếp Hạng của em
                      </Button>
                      <Button variant="outline" onClick={startAssessment}>
                        <RotateCcw className="mr-1.5 h-4 w-4" /> Giải lại bài Chương này
                      </Button>
                      <Button variant="outline" onClick={() => setPhase('ready')}>
                        Chọn Chương khác
                      </Button>
                    </div>
                  </div>

                  {/* Detailed review of wrong/all questions */}
                  <div className="space-y-2">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Kiến thức cần ghi nhớ sau bài thi
                    </div>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {answers.map((a, i) => (
                        <div
                          key={i}
                          className={cn(
                            'rounded-xl border p-3 text-xs',
                            a.ok
                              ? 'border-emerald-200 bg-emerald-50/40 dark:border-emerald-900 dark:bg-emerald-950/20'
                              : 'border-rose-200 bg-rose-50/60 dark:border-rose-900 dark:bg-rose-950/30'
                          )}
                        >
                          <div className="flex items-center justify-between font-bold">
                            <span>
                              Câu {i + 1}: {a.ok ? 'Đúng ✓' : 'Cần nhớ lại ✗'}
                            </span>
                          </div>
                          <div className="mt-1 font-semibold text-slate-800 dark:text-slate-100">
                            <RichMathText text={a.q.prompt} />
                          </div>
                          <div className="mt-1 text-teal-700 dark:text-teal-300">
                            Chuẩn: <b><RichMathText text={a.q.correctAnswer} /></b>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: OVERALL XP LEADERBOARD */}
          {tab === 'overall' && (
            <div className="space-y-3">
              <div className="rounded-xl border border-[#D9E7E4] bg-white px-4 py-2.5 text-xs text-slate-600 dark:border-[#173B3B] dark:bg-[#0B2223] dark:text-slate-300">
                Xếp hạng theo <b>Tổng XP tích lũy giảm dần</b> (cộng từ lần đầu tiên làm mỗi Chương). Nếu bằng điểm, bạn nào hoàn thành sớm hơn sẽ xếp trên!
              </div>
              <div className="overflow-hidden rounded-2xl border border-[#D9E7E4] bg-white shadow-xs dark:border-[#173B3B] dark:bg-[#0B2223]">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="border-b border-[#D9E7E4] bg-[#F6FAF9] text-[11px] uppercase text-slate-500 dark:border-[#173B3B] dark:bg-[#061213] dark:text-slate-400">
                      <tr>
                        <th className="px-3.5 py-2.5">Hạng</th>
                        <th className="px-3.5 py-2.5">Học sinh</th>
                        <th className="px-3.5 py-2.5">Danh hiệu</th>
                        <th className="px-3.5 py-2.5">Số Chương</th>
                        <th className="px-3.5 py-2.5 text-right">Tổng XP</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-[#173B3B]">
                      {overallLeaderboard.map((row) => {
                        const rInfo = getArenaRank(row.total_xp);
                        return (
                          <tr
                            key={row.user_id}
                            className={cn(
                              row.isMe
                                ? 'bg-teal-50/90 font-semibold dark:bg-teal-950/50'
                                : 'hover:bg-slate-50/70 dark:hover:bg-slate-800/30'
                            )}
                          >
                            <td className="px-3.5 py-2.5 font-extrabold tabular-nums">
                              {row.rank === 1 ? '🥇 1' : row.rank === 2 ? '🥈 2' : row.rank === 3 ? '🥉 3' : `#${row.rank}`}
                            </td>
                            <td className="px-3.5 py-2.5">
                              <div className="flex items-center gap-1.5">
                                <span className="text-slate-900 dark:text-slate-100">{row.full_name}</span>
                                <span className="font-mono text-[11px] text-slate-400">{row.code}</span>
                                {row.isMe && (
                                  <Badge className="bg-teal-600 text-[10px] text-white hover:bg-teal-600">Em</Badge>
                                )}
                              </div>
                            </td>
                            <td className="px-3.5 py-2.5">
                              <span className={cn('inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-bold', rInfo.color)}>
                                {rInfo.icon} {rInfo.title}
                              </span>
                            </td>
                            <td className="px-3.5 py-2.5 tabular-nums text-slate-600 dark:text-slate-300">
                              {row.chapters_done} chương
                            </td>
                            <td className="px-3.5 py-2.5 text-right font-extrabold tabular-nums text-amber-600 dark:text-amber-400">
                              {row.total_xp} XP
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: PER-CHAPTER OFFICIAL LEADERBOARD */}
          {tab === 'chapter_rank' && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#D9E7E4] bg-white p-3 dark:border-[#173B3B] dark:bg-[#0B2223]">
                <select
                  className="flex-1 rounded-lg border border-[#D9E7E4] bg-[#F6FAF9] px-3 py-2 text-xs font-semibold sm:text-sm dark:border-[#173B3B] dark:bg-[#061213]"
                  value={selectedChapterId}
                  onChange={(e) => handleSelectChapter(e.target.value)}
                >
                  {availableChapters.map((ch) => (
                    <option key={ch.id} value={ch.id}>
                      {ch.course_title} — {ch.title}
                    </option>
                  ))}
                </select>
                <Button size="sm" className="bg-teal-600 text-xs text-white hover:bg-teal-700" onClick={() => setTab('exam')}>
                  Làm bài Chương này
                </Button>
              </div>

              <div className="overflow-hidden rounded-2xl border border-[#D9E7E4] bg-white shadow-xs dark:border-[#173B3B] dark:bg-[#0B2223]">
                {chapterLeaderboard.length === 0 ? (
                  <div className="py-10 text-center text-sm text-slate-500">
                    Chưa có học sinh nào hoàn thành bài tính điểm của Chương này. Hãy là người tham gia #1!
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs sm:text-sm">
                      <thead className="border-b border-[#D9E7E4] bg-[#F6FAF9] text-[11px] uppercase text-slate-500 dark:border-[#173B3B] dark:bg-[#061213] dark:text-slate-400">
                        <tr>
                          <th className="px-3.5 py-2.5">Hạng</th>
                          <th className="px-3.5 py-2.5">Thứ tự tham gia</th>
                          <th className="px-3.5 py-2.5">Học sinh</th>
                          <th className="px-3.5 py-2.5">Điểm Lần 1</th>
                          <th className="px-3.5 py-2.5">Thời gian</th>
                          <th className="px-3.5 py-2.5 text-right">+XP</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-[#173B3B]">
                        {chapterLeaderboard.map((row) => (
                          <tr
                            key={row.user_id}
                            className={cn(
                              row.isMe
                                ? 'bg-teal-50/90 font-semibold dark:bg-teal-950/50'
                                : 'hover:bg-slate-50/70 dark:hover:bg-slate-800/30'
                            )}
                          >
                            <td className="px-3.5 py-2.5 font-extrabold">
                              {row.rank === 1 ? '🥇 1' : row.rank === 2 ? '🥈 2' : row.rank === 3 ? '🥉 3' : `#${row.rank}`}
                            </td>
                            <td className="px-3.5 py-2.5 font-mono text-xs text-slate-500">
                              Lần #{row.join_order}
                            </td>
                            <td className="px-3.5 py-2.5">
                              {row.full_name} <span className="font-mono text-[11px] text-slate-400">({row.code})</span>
                              {row.isMe && <Badge className="ml-1.5 bg-teal-600 text-[10px] text-white">Em</Badge>}
                            </td>
                            <td className="px-3.5 py-2.5 font-bold tabular-nums text-teal-700 dark:text-teal-300">
                              {row.score}/100 ({row.correct_count}/{row.total_count})
                            </td>
                            <td className="px-3.5 py-2.5 tabular-nums text-slate-600 dark:text-slate-300">
                              {formatTimeMs(row.time_ms)}
                            </td>
                            <td className="px-3.5 py-2.5 text-right font-bold tabular-nums text-amber-600 dark:text-amber-400">
                              +{row.xp_earned} XP
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
