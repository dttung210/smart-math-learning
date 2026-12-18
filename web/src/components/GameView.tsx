import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  Award,
  CheckCircle2,
  ChevronRight,
  Clock,
  Crown,
  Filter,
  Flame,
  Gem,
  Keyboard,
  Lock,
  Medal,
  Play,
  RefreshCw,
  RotateCcw,
  ShoppingBag,
  Sparkles,
  Star,
  Target,
  Trophy,
  Volume2,
  VolumeX,
  X,
  XCircle,
  Zap,
} from 'lucide-react';
import {
  apiRequest,
  GAME_AVATAR_FRAMES,
  type GameLeaderboardEntry,
  type GameQuestionPublic,
  type GameStageAttempt,
  type GameStageInfo,
  type GameWallet,
} from '../lib/api';
import { RichMathText } from './MathText';

interface GameHubResponse {
  ok: boolean;
  student: { id: string; code: string; full_name: string };
  wallet: GameWallet;
  grades: number[];
  stages: GameStageInfo[];
  myAttempts: GameStageAttempt[];
  leaderboard: GameLeaderboardEntry[];
}

interface GameRoundResponse {
  ok: boolean;
  questions: GameQuestionPublic[];
  existingAttempt: {
    id: string;
    score: number;
    stars: number;
    xp_earned: number;
    join_order: number;
  } | null;
}

interface GameGradedItem {
  id: string;
  stem: string;
  opt_a: string;
  opt_b: string;
  opt_c: string;
  opt_d: string;
  picked: string;
  correct_opt: string;
  isCorrect: boolean;
  explanation: string;
}

interface GameSubmitResponse {
  ok: boolean;
  isPracticeReplay: boolean;
  roundScore: number;
  roundStars: number;
  correctCount: number;
  totalCount: number;
  timeMs: number;
  xpEarned: number;
  diamondsEarned: number;
  officialAttempt: {
    score: number;
    stars: number;
    xp_earned: number;
    join_order: number;
  } | null;
  graded: GameGradedItem[];
}

interface ChapterRankItem {
  rank: number;
  join_order?: number;
  user_id: string;
  code: string;
  full_name: string;
  avatar_frame?: string;
  score: number;
  stars: number;
  time_ms: number;
  xp_earned?: number;
}

function getGameTitle(xp: number): { title: string; nextTitle: string; minXp: number; nextXp: number; badgeClass: string } {
  if (xp >= 2000) {
    return {
      title: 'Kiện tướng VioEdu',
      nextTitle: 'Đỉnh cao Tối đa',
      minXp: 2000,
      nextXp: 3000,
      badgeClass: 'bg-gradient-to-r from-amber-500 to-rose-500 text-white',
    };
  }
  if (xp >= 1000) {
    return {
      title: 'Đại kiện tướng Toán học',
      nextTitle: 'Kiện tướng VioEdu',
      minXp: 1000,
      nextXp: 2000,
      badgeClass: 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white',
    };
  }
  if (xp >= 450) {
    return {
      title: 'Thủ lĩnh Chặng đua',
      nextTitle: 'Đại kiện tướng Toán học',
      minXp: 450,
      nextXp: 1000,
      badgeClass: 'bg-gradient-to-r from-teal-500 to-emerald-600 text-white',
    };
  }
  if (xp >= 150) {
    return {
      title: 'Học giả Chăm chỉ',
      nextTitle: 'Thủ lĩnh Chặng đua',
      minXp: 150,
      nextXp: 450,
      badgeClass: 'bg-sky-600 text-white',
    };
  }
  return {
    title: 'Tân binh Toán học',
    nextTitle: 'Học giả Chăm chỉ',
    minXp: 0,
    nextXp: 150,
    badgeClass: 'bg-slate-600 text-white',
  };
}

function getRomanChapterIndex(title: string): number {
  const m = String(title || '').match(/(?:Chương|Chặng)\s+([IVX]+|\d+)/i);
  if (!m) return 999;
  const tok = m[1].toUpperCase();
  if (/^\d+$/.test(tok)) return Number(tok);
  const romans: Record<string, number> = { I: 1, V: 5, X: 10, L: 50 };
  let sum = 0;
  for (let i = 0; i < tok.length; i++) {
    const cur = romans[tok[i]] || 0;
    const nxt = romans[tok[i + 1]] || 0;
    sum += cur < nxt ? -cur : cur;
  }
  return sum || 999;
}

function playGameTone(kind: 'tick' | 'correct' | 'wrong' | 'finish', enabled: boolean) {
  if (!enabled || typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const playNote = (freq: number, startOffset: number, dur: number, type: OscillatorType = 'sine', vol = 0.08) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now + startOffset);
      gain.gain.setValueAtTime(vol, now + startOffset);
      gain.gain.exponentialRampToValueAtTime(0.001, now + startOffset + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + startOffset);
      osc.stop(now + startOffset + dur);
    };

    if (kind === 'correct') {
      playNote(523.25, 0, 0.1, 'triangle', 0.09);
      playNote(659.25, 0.08, 0.14, 'triangle', 0.1);
    } else if (kind === 'wrong') {
      playNote(220, 0, 0.16, 'sawtooth', 0.05);
    } else if (kind === 'finish') {
      playNote(523.25, 0, 0.11, 'triangle', 0.09);
      playNote(659.25, 0.09, 0.11, 'triangle', 0.09);
      playNote(783.99, 0.18, 0.13, 'triangle', 0.1);
      playNote(1046.5, 0.3, 0.26, 'triangle', 0.11);
    } else {
      playNote(440, 0, 0.04, 'sine', 0.035);
    }
    setTimeout(() => {
      void ctx.close().catch(() => {});
    }, 900);
  } catch {
    // Ignore audio context restriction errors
  }
}

export function GameView({ onGoStudent }: { onGoStudent: () => void }) {
  const [loading, setLoading] = useState(true);
  const [authRequired, setAuthRequired] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [hub, setHub] = useState<GameHubResponse | null>(null);
  const [selectedGrade, setSelectedGrade] = useState<number>(6);
  const [stageFilter, setStageFilter] = useState<'all' | 'todo'>('all');
  const [lbGradeFilter, setLbGradeFilter] = useState<number>(0); // 0 = Toàn trường
  const [subTab, setSubTab] = useState<'map' | 'leaderboard' | 'shop'>('map');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [buyingFrame, setBuyingFrame] = useState<string | null>(null);

  // Single unified game state (Kiểu 1 — Chuẩn Đấu trường)
  const [activeStage, setActiveStage] = useState<GameStageInfo | null>(null);
  const [activeMode, setActiveMode] = useState<'arena' | 'practice'>('arena');
  const [questions, setQuestions] = useState<GameQuestionPublic[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [pickedAnswers, setPickedAnswers] = useState<Record<string, 'A' | 'B' | 'C' | 'D'>>({});
  const [maxCombo, setMaxCombo] = useState(0);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [roundResult, setRoundResult] = useState<GameSubmitResponse | null>(null);
  const [loadingRound, setLoadingRound] = useState(false);

  // Chapter Ranking Modal
  const [rankModalStage, setRankModalStage] = useState<GameStageInfo | null>(null);
  const [chapterRankList, setChapterRankList] = useState<ChapterRankItem[]>([]);
  const [loadingChapterRank, setLoadingChapterRank] = useState(false);

  const startTimestampRef = useRef<number>(0);

  async function loadHub(preserveGrade = true, nextLbGrade = lbGradeFilter) {
    setLoading(true);
    setErrorMsg('');
    try {
      const qs = nextLbGrade >= 6 && nextLbGrade <= 10 ? `?lbGrade=${nextLbGrade}` : '';
      const data = await apiRequest<GameHubResponse>(`/api/game/hub${qs}`);
      setHub(data);
      setAuthRequired(false);
      if (data.grades?.length > 0) {
        if (!preserveGrade || !data.grades.includes(selectedGrade)) {
          setSelectedGrade(data.grades[0]);
        }
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Không thể tải Trò chơi Toán học';
      if (
        msg.includes('401') ||
        msg.toLowerCase().includes('đăng nhập') ||
        msg.toLowerCase().includes('phiên') ||
        msg.toLowerCase().includes('unauthorized')
      ) {
        setAuthRequired(true);
      } else {
        setErrorMsg(msg);
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadHub(false, 0);
  }, []);

  // Stopwatch during gameplay
  useEffect(() => {
    if (!activeStage || roundResult || questions.length === 0) return;
    startTimestampRef.current = Date.now() - elapsedMs;
    const timer = window.setInterval(() => {
      setElapsedMs(Date.now() - startTimestampRef.current);
    }, 500);
    return () => window.clearInterval(timer);
  }, [activeStage, roundResult, questions.length]);

  const attemptByChapter = useMemo(() => {
    const map = new Map<string, GameStageAttempt>();
    for (const a of hub?.myAttempts || []) {
      map.set(a.chapter_id, a);
    }
    return map;
  }, [hub?.myAttempts]);

  const gradeStages = useMemo(() => {
    return (hub?.stages || []).filter((s) => s.grade === selectedGrade);
  }, [hub?.stages, selectedGrade]);

  const filteredGradeStages = useMemo(() => {
    if (stageFilter === 'todo') {
      return gradeStages.filter((s) => !attemptByChapter.has(s.chapter_id));
    }
    return gradeStages;
  }, [gradeStages, attemptByChapter, stageFilter]);

  const nextRecommendedStage = useMemo(() => {
    return gradeStages.find((s) => !attemptByChapter.has(s.chapter_id)) || gradeStages[0] || null;
  }, [gradeStages, attemptByChapter]);

  const hasSemesterSplit = useMemo(() => {
    const sem1 = filteredGradeStages.some((s) => getRomanChapterIndex(s.chapter_title) <= 5);
    const sem2 = filteredGradeStages.some(
      (s) => getRomanChapterIndex(s.chapter_title) >= 6 && getRomanChapterIndex(s.chapter_title) < 999
    );
    return sem1 && sem2;
  }, [filteredGradeStages]);

  const myStats = useMemo(() => {
    const attempts = hub?.myAttempts || [];
    const totalStars = attempts.reduce((acc, a) => acc + (a.stars || 0), 0);
    const chaptersDone = attempts.length;
    const myRankRow = (hub?.leaderboard || []).find((r) => r.isMe || r.user_id === hub?.student?.id);
    return {
      totalStars,
      chaptersDone,
      myRank: myRankRow?.rank || null,
    };
  }, [hub]);

  async function startStageRound(stage: GameStageInfo) {
    setLoadingRound(true);
    setErrorMsg('');
    try {
      const res = await apiRequest<GameRoundResponse>(
        `/api/game/round?chapterId=${encodeURIComponent(stage.chapter_id)}&count=10`
      );
      if (!res.questions || res.questions.length === 0) {
        setErrorMsg('Chặng này hiện chưa đủ câu hỏi để bắt đầu.');
        setLoadingRound(false);
        return;
      }
      setActiveStage(stage);
      setActiveMode(res.existingAttempt ? 'practice' : 'arena');
      setQuestions(res.questions);
      setCurrentIdx(0);
      setPickedAnswers({});
      setMaxCombo(0);
      setElapsedMs(0);
      setRoundResult(null);
      startTimestampRef.current = Date.now();
      playGameTone('tick', soundEnabled);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Không thể tạo bộ đề trò chơi');
    } finally {
      setLoadingRound(false);
    }
  }

  function handleSelectOption(qId: string, opt: 'A' | 'B' | 'C' | 'D') {
    if (roundResult || submitting) return;
    setPickedAnswers((prev) => ({ ...prev, [qId]: opt }));
    playGameTone('tick', soundEnabled);
  }

  // Keyboard shortcuts during gameplay: 1-4 / A-D + Left/Right arrows
  useEffect(() => {
    if (!activeStage || roundResult || questions.length === 0 || submitting) return;
    const curQ = questions[currentIdx];
    if (!curQ) return;
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      const k = e.key.toUpperCase();
      if (k === '1' || k === 'A') handleSelectOption(curQ.id, 'A');
      else if (k === '2' || k === 'B') handleSelectOption(curQ.id, 'B');
      else if (k === '3' || k === 'C') handleSelectOption(curQ.id, 'C');
      else if (k === '4' || k === 'D') handleSelectOption(curQ.id, 'D');
      else if (e.key === 'ArrowRight') setCurrentIdx((i) => Math.min(questions.length - 1, i + 1));
      else if (e.key === 'ArrowLeft') setCurrentIdx((i) => Math.max(0, i - 1));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeStage, roundResult, questions, currentIdx, submitting]);

  async function handleFinishRound() {
    if (!activeStage || submitting) return;
    setSubmitting(true);
    setErrorMsg('');
    try {
      const finalTime = Math.max(1000, Date.now() - startTimestampRef.current);
      const answers = questions.map((q) => ({
        id: q.id,
        picked: pickedAnswers[q.id] || '',
      }));
      const res = await apiRequest<GameSubmitResponse>('/api/game/submit', 'POST', {
        chapterId: activeStage.chapter_id,
        mode: activeMode,
        timeMs: finalTime,
        answers,
      });
      setRoundResult(res);
      playGameTone('finish', soundEnabled);
      let curStreak = 0;
      let bestStreak = 0;
      for (const item of res.graded || []) {
        if (item.isCorrect) {
          curStreak += 1;
          if (curStreak > bestStreak) bestStreak = curStreak;
        } else {
          curStreak = 0;
        }
      }
      setMaxCombo(bestStreak);
      await loadHub(true, lbGradeFilter);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Lỗi khi nộp bài');
    } finally {
      setSubmitting(false);
    }
  }

  function exitRoundToMap() {
    setActiveStage(null);
    setQuestions([]);
    setPickedAnswers({});
    setRoundResult(null);
    setElapsedMs(0);
  }

  async function openChapterRanking(stage: GameStageInfo) {
    setRankModalStage(stage);
    setLoadingChapterRank(true);
    setChapterRankList([]);
    try {
      const res = await apiRequest<{ ok: boolean; ranking: ChapterRankItem[] }>(
        `/api/game/chapter-rank?chapterId=${encodeURIComponent(stage.chapter_id)}`
      );
      setChapterRankList(res.ranking || []);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Không tải được bảng xếp hạng chặng');
    } finally {
      setLoadingChapterRank(false);
    }
  }

  async function handleEquipOrBuyFrame(frameId: string) {
    if (buyingFrame) return;
    setBuyingFrame(frameId);
    setErrorMsg('');
    try {
      await apiRequest('/api/game/shop/equip', 'POST', { frameId });
      playGameTone('correct', soundEnabled);
      await loadHub(true, lbGradeFilter);
    } catch (err) {
      playGameTone('wrong', soundEnabled);
      setErrorMsg(err instanceof Error ? err.message : 'Không thể đổi khung Avatar');
    } finally {
      setBuyingFrame(null);
    }
  }

  if (loading && !hub && !authRequired) {
    return (
      <div className="mx-auto max-w-5xl py-20 text-center">
        <div className="inline-flex h-12 w-12 animate-spin rounded-full border-4 border-teal-500 border-t-transparent" />
        <p className="mt-4 text-sm font-semibold text-slate-600 dark:text-slate-300">
          Đang khởi động Đấu trường Trò chơi Toán học...
        </p>
      </div>
    );
  }

  if (authRequired) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-10">
        <div className="app-surface relative overflow-hidden rounded-3xl border border-teal-900/10 p-8 text-center dark:border-teal-300/15">
          <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-amber-500 via-teal-600 to-emerald-600 text-white shadow-xl">
            <Trophy className="h-10 w-10" />
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Đấu trường Trò chơi Toán học (VioEdu Style)
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Đăng nhập bằng tài khoản học sinh do thầy Tùng cấp để chinh phục các chặng đua Toán 6–9, tích lũy{' '}
            <span className="font-bold text-amber-600 dark:text-amber-400">Điểm XP</span>,{' '}
            <span className="font-bold text-cyan-600 dark:text-cyan-400">Kim cương ảo</span> và leo{' '}
            <span className="font-bold text-teal-600 dark:text-teal-400">Bục Vinh Quang</span> cùng cả lớp!
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onGoStudent}
              className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-teal-600 to-emerald-600 px-6 py-3 text-sm font-extrabold text-white shadow-lg transition hover:brightness-105"
            >
              <Play className="h-4 w-4" />
              Đăng nhập Học sinh ngay
            </button>
          </div>
        </div>
      </div>
    );
  }

  const activeFrame =
    GAME_AVATAR_FRAMES.find((f) => f.id === hub?.wallet?.avatar_frame) || GAME_AVATAR_FRAMES[0];
  const myXp = hub?.wallet?.total_xp || 0;
  const myDiamonds = hub?.wallet?.diamonds ?? 0;
  const rankMeta = getGameTitle(myXp);
  const rankPct = Math.min(
    100,
    Math.max(4, Math.round(((myXp - rankMeta.minXp) / Math.max(1, rankMeta.nextXp - rankMeta.minXp)) * 100))
  );
  const currentQuestion = questions[currentIdx];
  const answeredCount = Object.keys(pickedAnswers).length;
  const topThree = (hub?.leaderboard || []).slice(0, 3);

  const renderStageCard = (stage: GameStageInfo, idx: number) => {
    const attempt = attemptByChapter.get(stage.chapter_id);
    const earnedStars = attempt?.stars || 0;
    return (
      <motion.div
        key={stage.chapter_id}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2, delay: Math.min(idx * 0.03, 0.22) }}
        className={`app-surface relative flex flex-col justify-between overflow-hidden rounded-3xl border p-5 transition-all hover:-translate-y-1 hover:shadow-lg ${
          attempt
            ? 'border-emerald-300/80 bg-gradient-to-b from-white to-emerald-50/40 dark:border-emerald-700/60 dark:from-[#091C1D] dark:to-emerald-950/25'
            : 'border-teal-900/10 dark:border-teal-300/15'
        }`}
      >
        <div>
          <div className="mb-3 flex items-center justify-between gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold ${
                attempt
                  ? 'bg-emerald-600 text-white'
                  : 'bg-teal-100 text-teal-800 dark:bg-teal-900/60 dark:text-teal-300'
              }`}
            >
              {attempt ? '✓ ' : ''}Chặng {idx + 1}
            </span>
            <div className="flex items-center gap-0.5 rounded-full bg-slate-100/80 px-2.5 py-1 dark:bg-slate-800/80">
              {[1, 2, 3].map((st) => (
                <Star
                  key={st}
                  className={`h-4 w-4 ${
                    st <= earnedStars ? 'fill-amber-400 text-amber-400' : 'text-slate-300 dark:text-slate-700'
                  }`}
                />
              ))}
            </div>
          </div>

          <h3 className="text-base font-extrabold leading-snug text-slate-900 dark:text-white">
            {stage.chapter_title}
          </h3>

          <div className="mt-2.5 flex flex-wrap gap-1.5 text-[11px] font-bold">
            <span className="rounded-lg bg-slate-100 px-2 py-1 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
              Kho {stage.total_questions} câu
            </span>
            <span className="rounded-lg bg-purple-100 px-2 py-1 text-purple-800 dark:bg-purple-900/40 dark:text-purple-300">
              {stage.theory_count} Lý thuyết
            </span>
            <span className="rounded-lg bg-sky-100 px-2 py-1 text-sky-800 dark:bg-sky-900/40 dark:text-sky-300">
              {stage.practice_count} Trắc nghiệm
            </span>
          </div>

          {attempt ? (
            <div className="mt-3 rounded-2xl border border-emerald-200 bg-emerald-50/90 px-3 py-2 text-xs font-semibold text-emerald-800 dark:border-emerald-800/60 dark:bg-emerald-950/40 dark:text-emerald-300">
              ✓ Đã chốt Lần 1: <strong>{attempt.score}/100đ</strong> (+{attempt.xp_earned} XP) &bull; Thứ tự{' '}
              <strong>#{attempt.join_order}</strong>
            </div>
          ) : (
            <div className="mt-3 rounded-2xl border border-amber-200/80 bg-amber-50/70 px-3 py-2 text-xs font-medium text-amber-800 dark:border-amber-800/50 dark:bg-amber-950/30 dark:text-amber-300">
              Lượt 1 tính điểm XP, Sao ⭐ &amp; Kim cương!
            </div>
          )}
        </div>

        <div className="mt-4 flex flex-col gap-2">
          {!attempt ? (
            <button
              type="button"
              disabled={loadingRound}
              onClick={() => void startStageRound(stage)}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-2xl bg-gradient-to-r from-teal-600 to-emerald-600 px-4 py-2.5 text-xs font-extrabold text-white shadow-sm transition hover:brightness-105 disabled:opacity-50"
            >
              <Trophy className="h-3.5 w-3.5" />
              Chinh phục ngay • Tính XP
            </button>
          ) : (
            <button
              type="button"
              disabled={loadingRound}
              onClick={() => void startStageRound(stage)}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-2xl bg-teal-600 px-4 py-2.5 text-xs font-extrabold text-white transition hover:bg-teal-700 disabled:opacity-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Chơi lại luyện tập (0 XP)
            </button>
          )}

          <button
            type="button"
            onClick={() => void openChapterRanking(stage)}
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-2xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50 dark:border-teal-900/50 dark:bg-[#071617] dark:text-slate-300"
          >
            <Award className="h-3.5 w-3.5 text-amber-500" />
            Xếp hạng Chặng này
          </button>
        </div>
      </motion.div>
    );
  };

  // ==========================
  // FOCUSED SINGLE-GAME ARENA VIEW (Kiểu 1)
  // ==========================
  if (activeStage && questions.length > 0) {
    return (
      <div className="mx-auto max-w-4xl space-y-4">
        <div className="app-surface flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-teal-900/10 px-4 py-3 dark:border-teal-300/15">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={exitRoundToMap}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <X className="h-4 w-4" />
              Thoát chặng
            </button>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-teal-100 px-2 py-0.5 text-[11px] font-bold text-teal-800 dark:bg-teal-900/50 dark:text-teal-300">
                  Toán {activeStage.grade}
                </span>
                <span
                  className={`rounded-md px-2 py-0.5 text-[11px] font-bold ${
                    activeMode === 'arena'
                      ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300'
                      : 'bg-sky-100 text-sky-800 dark:bg-sky-900/50 dark:text-sky-300'
                  }`}
                >
                  {activeMode === 'arena' ? '🏆 Lần 1 (Tính điểm XP)' : '🎯 Chơi lại luyện tập (0 XP)'}
                </span>
              </div>
              <h2 className="mt-0.5 text-sm font-extrabold text-slate-900 dark:text-white line-clamp-1">
                {activeStage.chapter_title}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden items-center gap-1 rounded-xl bg-slate-100 px-2.5 py-1.5 text-[11px] font-semibold text-slate-500 dark:bg-slate-800 dark:text-slate-400 sm:inline-flex">
              <Keyboard className="h-3.5 w-3.5" /> Phím 1–4 / A–D
            </span>
            <div className="flex items-center gap-1.5 rounded-xl bg-teal-50 px-3 py-1.5 text-xs font-extrabold tabular-nums text-teal-800 dark:bg-teal-950/60 dark:text-teal-300">
              <Clock className="h-3.5 w-3.5" />
              {Math.floor((roundResult ? roundResult.timeMs : elapsedMs) / 1000)}s
            </div>
            <button
              type="button"
              onClick={() => setSoundEnabled((s) => !s)}
              aria-label="Bật tắt âm thanh trò chơi"
              className="rounded-xl border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {errorMsg && (
          <div className="rounded-2xl border border-rose-300 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-300">
            {errorMsg}
          </div>
        )}

        {/* RESULT VIEW */}
        {roundResult ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-5"
          >
            <div className="app-surface rounded-3xl border border-teal-200 bg-gradient-to-br from-white via-teal-50/40 to-emerald-50/60 p-6 text-center shadow-xl dark:border-teal-800/60 dark:from-slate-900 dark:via-slate-900 dark:to-teal-950/40">
              <div className="mb-3 flex items-center justify-center gap-2">
                {[1, 2, 3].map((starNum) => (
                  <Star
                    key={starNum}
                    className={`h-11 w-11 transition-transform ${
                      starNum <= roundResult.roundStars
                        ? 'fill-amber-400 text-amber-400 drop-shadow'
                        : 'text-slate-300 dark:text-slate-700'
                    }`}
                  />
                ))}
              </div>
              <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                {roundResult.roundStars === 3
                  ? 'Xuất sắc! Chinh phục đỉnh cao!'
                  : roundResult.roundStars === 2
                    ? 'Làm tốt lắm! Tiếp tục phát huy!'
                    : roundResult.roundStars === 1
                      ? 'Hoàn thành chặng đua!'
                      : 'Cần ôn kỹ lại kiến thức chặng này nhé!'}
              </h3>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
                Đúng{' '}
                <strong className="text-teal-700 dark:text-teal-300">
                  {roundResult.correctCount}/{roundResult.totalCount}
                </strong>{' '}
                câu &bull; Điểm chặng:{' '}
                <strong className="text-amber-600 dark:text-amber-400">{roundResult.roundScore}/100</strong> &bull; Thời
                gian: <strong>{(roundResult.timeMs / 1000).toFixed(1)}s</strong>
                {maxCombo >= 2 && (
                  <span className="ml-2 inline-flex items-center gap-1 rounded-full bg-orange-100 px-2.5 py-0.5 text-xs font-bold text-orange-700 dark:bg-orange-900/50 dark:text-orange-300">
                    <Flame className="h-3.5 w-3.5" /> Combo x{maxCombo}
                  </span>
                )}
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                {roundResult.isPracticeReplay ? (
                  <div className="rounded-2xl border border-sky-200 bg-sky-50 px-5 py-2.5 text-xs font-bold text-sky-800 dark:border-sky-800 dark:bg-sky-950/60 dark:text-sky-300">
                    Chế độ Chơi lại luyện tập: <strong>0 XP</strong>{' '}
                    {roundResult.officialAttempt
                      ? `(Thành tích Lần 1 giữ nguyên: ${roundResult.officialAttempt.score} điểm • Thứ tự #${roundResult.officialAttempt.join_order})`
                      : ''}
                  </div>
                ) : (
                  <>
                    <div className="inline-flex items-center gap-2 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-2 text-sm font-extrabold text-amber-700 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-300">
                      <Zap className="h-4 w-4" /> +{roundResult.xpEarned} XP
                    </div>
                    <div className="inline-flex items-center gap-2 rounded-2xl border border-cyan-200 bg-cyan-50 px-4 py-2 text-sm font-extrabold text-cyan-700 dark:border-cyan-800 dark:bg-cyan-950/50 dark:text-cyan-300">
                      <Gem className="h-4 w-4" /> +{roundResult.diamondsEarned} Kim cương
                    </div>
                    {roundResult.officialAttempt?.join_order && (
                      <div className="inline-flex items-center gap-2 rounded-2xl border border-teal-200 bg-teal-50 px-4 py-2 text-sm font-extrabold text-teal-700 dark:border-teal-800 dark:bg-teal-950/50 dark:text-teal-300">
                        <Medal className="h-4 w-4" /> Thứ tự tham gia #{roundResult.officialAttempt.join_order}
                      </div>
                    )}
                  </>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => void startStageRound(activeStage)}
                  className="inline-flex items-center gap-2 rounded-2xl bg-teal-600 px-5 py-2.5 text-sm font-extrabold text-white shadow hover:bg-teal-700"
                >
                  <RotateCcw className="h-4 w-4" />
                  Chơi lại bộ đề mới (0 XP)
                </button>
                <button
                  type="button"
                  onClick={exitRoundToMap}
                  className="inline-flex items-center gap-2 rounded-2xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  Quay lại Bản đồ Chặng
                </button>
              </div>
            </div>

            <div className="app-surface rounded-3xl border border-teal-900/10 p-5 dark:border-teal-300/15">
              <h4 className="mb-4 text-base font-extrabold text-slate-900 dark:text-white">
                Chi tiết đáp án &amp; Giải thích từng câu
              </h4>
              <div className="space-y-3.5">
                {(roundResult.graded || []).map((item, idx) => {
                  const optMap: Record<string, string> = {
                    A: item.opt_a,
                    B: item.opt_b,
                    C: item.opt_c,
                    D: item.opt_d,
                  };
                  return (
                    <div
                      key={item.id}
                      className={`rounded-2xl border p-4 ${
                        item.isCorrect
                          ? 'border-emerald-200 bg-emerald-50/40 dark:border-emerald-800/60 dark:bg-emerald-950/20'
                          : 'border-rose-200 bg-rose-50/40 dark:border-rose-800/60 dark:bg-rose-950/20'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="text-sm font-bold text-slate-900 dark:text-white">
                          <span className="mr-2 inline-flex rounded-md bg-slate-200 px-2 py-0.5 text-xs dark:bg-slate-800">
                            Câu {idx + 1}
                          </span>
                          <RichMathText text={item.stem} className="inline" />
                        </div>
                        {item.isCorrect ? (
                          <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                        ) : (
                          <XCircle className="h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" />
                        )}
                      </div>

                      <div className="mt-2.5 grid grid-cols-1 gap-2 text-xs sm:grid-cols-2">
                        <div className="rounded-xl bg-white/85 px-3 py-2 dark:bg-slate-800/80">
                          <span className="font-semibold text-slate-500 dark:text-slate-400">Em chọn: </span>
                          <strong
                            className={
                              item.isCorrect
                                ? 'text-emerald-700 dark:text-emerald-300'
                                : 'text-rose-600 dark:text-rose-400'
                            }
                          >
                            {item.picked ? `${item.picked}. ` : 'Bỏ trống'}
                            {item.picked && optMap[item.picked] ? (
                              <RichMathText text={optMap[item.picked]} className="inline" />
                            ) : null}
                          </strong>
                        </div>
                        <div className="rounded-xl bg-white/85 px-3 py-2 dark:bg-slate-800/80">
                          <span className="font-semibold text-slate-500 dark:text-slate-400">Đáp án đúng: </span>
                          <strong className="text-emerald-700 dark:text-emerald-300">
                            {item.correct_opt}. <RichMathText text={optMap[item.correct_opt] || ''} className="inline" />
                          </strong>
                        </div>
                      </div>

                      {item.explanation && (
                        <div className="mt-2.5 rounded-xl border border-slate-200/80 bg-white/95 px-3.5 py-2.5 text-xs leading-relaxed text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                          <span className="font-bold text-teal-700 dark:text-teal-300">Hướng dẫn giải: </span>
                          <RichMathText text={item.explanation} className="inline" />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        ) : (
          /* ACTIVE QUESTION CARD */
          currentQuestion && (
            <motion.div
              key={currentQuestion.id}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.16 }}
              className="app-surface rounded-3xl border border-teal-900/10 p-5 sm:p-7 dark:border-teal-300/15"
            >
              <div className="mb-5">
                <div className="mb-2 flex items-center justify-between text-xs font-extrabold text-slate-600 dark:text-slate-300">
                  <span>
                    Câu {currentIdx + 1} / {questions.length}
                  </span>
                  <span className="text-teal-700 dark:text-teal-300">
                    Đã chọn {answeredCount}/{questions.length} câu
                  </span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-teal-500 via-emerald-500 to-cyan-500 transition-all duration-300"
                    style={{ width: `${Math.round(((currentIdx + 1) / questions.length) * 100)}%` }}
                  />
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {questions.map((q, idx) => {
                    const isCurrent = idx === currentIdx;
                    const isPicked = Boolean(pickedAnswers[q.id]);
                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => setCurrentIdx(idx)}
                        className={`h-7 min-w-[30px] rounded-xl px-2 text-xs font-extrabold transition ${
                          isCurrent
                            ? 'bg-teal-600 text-white shadow-sm ring-2 ring-teal-300 dark:ring-teal-700'
                            : isPicked
                              ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-300'
                              : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                        }`}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mb-4 flex flex-wrap items-center gap-2">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-bold ${
                    currentQuestion.question_type === 'theory'
                      ? 'bg-purple-100 text-purple-800 dark:bg-purple-900/50 dark:text-purple-300'
                      : 'bg-teal-100 text-teal-800 dark:bg-teal-900/50 dark:text-teal-300'
                  }`}
                >
                  {currentQuestion.question_type === 'theory' ? '📘 Lý thuyết trọng tâm' : '⚡ Vận dụng nhanh'}
                </span>
                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  {currentQuestion.difficulty === 'hard'
                    ? 'Nâng cao'
                    : currentQuestion.difficulty === 'medium'
                      ? 'Thông hiểu'
                      : 'Cơ bản'}
                </span>
              </div>

              <div className="mb-5 rounded-2xl border border-slate-100 bg-[#F4F8F7] p-5 text-base font-semibold leading-relaxed text-slate-900 sm:text-lg dark:border-teal-900/40 dark:bg-[#061314] dark:text-white">
                <RichMathText text={currentQuestion.stem} />
                {currentQuestion.image_url && (
                  <div className="mt-3 overflow-hidden rounded-xl border border-slate-200 bg-white p-2 dark:border-slate-700">
                    <img
                      src={currentQuestion.image_url}
                      alt="Hình minh họa câu hỏi"
                      className="mx-auto max-h-60 object-contain"
                    />
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {(['A', 'B', 'C', 'D'] as const).map((optKey) => {
                  const optText =
                    optKey === 'A'
                      ? currentQuestion.opt_a
                      : optKey === 'B'
                        ? currentQuestion.opt_b
                        : optKey === 'C'
                          ? currentQuestion.opt_c
                          : currentQuestion.opt_d;
                  const isSelected = pickedAnswers[currentQuestion.id] === optKey;
                  return (
                    <button
                      key={optKey}
                      type="button"
                      onClick={() => handleSelectOption(currentQuestion.id, optKey)}
                      className={`group flex items-center gap-3.5 rounded-2xl border-2 px-4 py-4 text-left transition-all active:scale-[0.99] ${
                        isSelected
                          ? 'border-teal-600 bg-teal-50/90 text-teal-950 shadow-md dark:border-teal-400 dark:bg-teal-950/60 dark:text-white'
                          : 'border-slate-200/90 bg-white text-slate-800 hover:border-teal-400 hover:bg-teal-50/30 dark:border-teal-900/50 dark:bg-[#081A1B] dark:text-slate-100 dark:hover:border-teal-500'
                      }`}
                    >
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold transition ${
                          isSelected
                            ? 'bg-teal-600 text-white shadow-sm'
                            : 'bg-slate-100 text-slate-700 group-hover:bg-teal-100 group-hover:text-teal-800 dark:bg-slate-800 dark:text-slate-200'
                        }`}
                      >
                        {optKey}
                      </span>
                      <div className="min-w-0 flex-1 text-sm font-medium sm:text-base">
                        <RichMathText text={optText} />
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-teal-900/40">
                <button
                  type="button"
                  disabled={currentIdx === 0}
                  onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                  className="rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-bold text-slate-700 disabled:opacity-40 dark:border-slate-700 dark:text-slate-200"
                >
                  ← Câu trước
                </button>

                <div className="flex items-center gap-2">
                  {currentIdx < questions.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))}
                      className="inline-flex items-center gap-1 rounded-xl bg-slate-900 px-5 py-2.5 text-xs font-bold text-white hover:bg-slate-800 dark:bg-teal-600 dark:hover:bg-teal-500"
                    >
                      Câu tiếp theo
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  ) : null}

                  <button
                    type="button"
                    disabled={submitting}
                    onClick={() => void handleFinishRound()}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-teal-600 to-emerald-600 px-5 py-2.5 text-xs font-extrabold text-white shadow-md transition hover:brightness-105 disabled:opacity-60"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    {submitting ? 'Đang chấm điểm...' : `Nộp bài (${answeredCount}/${questions.length})`}
                  </button>
                </div>
              </div>
            </motion.div>
          )
        )}
      </div>
    );
  }

  // ==========================
  // MAIN SINGLE-GAME HUB VIEW (3 FOCUSED TABS)
  // ==========================
  return (
    <div className="mx-auto max-w-6xl space-y-5">
      {/* Compact Player HUD */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#062E30] via-[#0A4E4E] to-[#0D2129] p-5 text-white shadow-xl sm:p-6"
      >
        <div aria-hidden="true" className="math-grid-bg pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-4">
            <div
              className={`relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-3xl backdrop-blur ${activeFrame.ring}`}
            >
              <span>{activeFrame.emoji}</span>
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl font-extrabold sm:text-2xl">
                  {hub?.student?.full_name || hub?.student?.code}
                </h1>
                <span className="rounded-lg bg-white/20 px-2 py-0.5 font-mono text-xs font-bold">
                  {hub?.student?.code}
                </span>
                <span className={`rounded-full px-3 py-0.5 text-xs font-bold shadow-sm ${rankMeta.badgeClass}`}>
                  {rankMeta.title}
                </span>
              </div>
              <div className="mt-2 max-w-sm">
                <div className="mb-1 flex justify-between text-[11px] font-semibold text-teal-100/90">
                  <span>Tiến tới: {rankMeta.nextTitle}</span>
                  <span>
                    {myXp} / {rankMeta.nextXp} XP
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-white/15">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-amber-300 to-yellow-400 transition-all duration-500"
                    style={{ width: `${rankPct}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* 3 Clean Core Metrics + Sound Toggle */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-2 rounded-2xl bg-white/12 px-4 py-2.5 backdrop-blur-md">
              <Zap className="h-5 w-5 text-amber-300" />
              <div>
                <div className="text-[10px] font-semibold uppercase text-teal-100/80">Tổng XP</div>
                <div className="text-base font-extrabold">{myXp}</div>
              </div>
            </div>
            <div className="flex items-center gap-2 rounded-2xl bg-white/12 px-4 py-2.5 backdrop-blur-md">
              <Star className="h-5 w-5 fill-amber-300 text-amber-300" />
              <div>
                <div className="text-[10px] font-semibold uppercase text-teal-100/80">Tổng Sao</div>
                <div className="text-base font-extrabold">{myStats.totalStars}</div>
              </div>
            </div>
            <div className="flex items-center gap-2 rounded-2xl bg-white/12 px-4 py-2.5 backdrop-blur-md">
              <Gem className="h-5 w-5 text-cyan-300" />
              <div>
                <div className="text-[10px] font-semibold uppercase text-teal-100/80">Kim cương • Hạng</div>
                <div className="text-base font-extrabold">
                  {myDiamonds} &bull; {myStats.myRank ? `#${myStats.myRank}` : '--'}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSoundEnabled((s) => !s)}
              className="rounded-2xl bg-white/12 p-3 text-white transition hover:bg-white/20"
              title={soundEnabled ? 'Tắt âm thanh hiệu ứng' : 'Bật âm thanh hiệu ứng'}
            >
              {soundEnabled ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </motion.div>

      {errorMsg && (
        <div className="rounded-2xl border border-rose-300 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-300">
          {errorMsg}
        </div>
      )}

      {/* 3 Focused Navigation Tabs — 3 Màu Chủ Đạo Rõ Rệt */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex flex-wrap rounded-2xl border-2 border-amber-200/80 bg-white/95 p-1.5 shadow-xs dark:border-amber-800/50 dark:bg-[#0B1B1F]">
          <button
            type="button"
            onClick={() => setSubTab('map')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-extrabold transition sm:text-sm ${
              subTab === 'map'
                ? 'bg-teal-600 text-white shadow'
                : 'text-slate-600 hover:bg-teal-50 hover:text-teal-700 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            <Sparkles className="h-4 w-4" />
            Bản đồ Chặng
          </button>
          <button
            type="button"
            onClick={() => setSubTab('leaderboard')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-extrabold transition sm:text-sm ${
              subTab === 'leaderboard'
                ? 'bg-amber-500 text-white shadow'
                : 'text-slate-600 hover:bg-amber-50 hover:text-amber-700 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            <Trophy className="h-4 w-4" />
            Bảng Xếp Hạng
          </button>
          <button
            type="button"
            onClick={() => setSubTab('shop')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-extrabold transition sm:text-sm ${
              subTab === 'shop'
                ? 'bg-violet-600 text-white shadow'
                : 'text-slate-600 hover:bg-violet-50 hover:text-violet-700 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            <ShoppingBag className="h-4 w-4" />
            Đổi Khung Avatar
          </button>
        </div>

        <button
          type="button"
          onClick={() => void loadHub(true, lbGradeFilter)}
          className="app-surface inline-flex items-center gap-1.5 rounded-2xl border border-teal-900/10 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-teal-50 dark:border-teal-300/15 dark:text-slate-200"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
          Làm mới
        </button>
      </div>

      {/* TAB 1: STAGE MAP */}
      {subTab === 'map' && (
        <div className="space-y-5">
          {/* Grade Selector + 1-Click Next Stage CTA — Dải Vàng Cam Đậm Nét */}
          <div className="rounded-3xl border-2 border-amber-300/80 border-t-4 border-t-amber-500 bg-gradient-to-r from-[#FFF9EB] via-white to-[#EAF8F7] p-4 shadow-sm dark:border-amber-800/60 dark:border-t-amber-400 dark:from-[#1A150A] dark:via-[#0B191C] dark:to-[#081D1F] sm:p-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
                  Chọn khối lớp để chinh phục (Toán 6 – 7 – 8 – 9)
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Mỗi chặng thi 10 câu kết hợp Lý thuyết &amp; Trắc nghiệm. Chỉ tính điểm XP &amp; Xếp hạng ở{' '}
                  <strong>lần thi đầu tiên</strong>; các lần sau tự do chơi lại (0 XP) với bộ câu mới.
                </p>
              </div>
              {nextRecommendedStage && (
                <button
                  type="button"
                  disabled={loadingRound}
                  onClick={() => void startStageRound(nextRecommendedStage)}
                  className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-amber-500 to-teal-600 px-4 py-2 text-xs font-extrabold text-white shadow-md transition hover:brightness-105"
                >
                  <Target className="h-4 w-4" />
                  Chơi tiếp chặng kế
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                {(hub?.grades || []).length === 0 ? (
                  <div className="text-sm text-slate-500 dark:text-slate-400">
                    Thầy chưa xuất bản chặng trò chơi nào. Em quay lại sau nhé!
                  </div>
                ) : (
                  (hub?.grades || []).map((g) => {
                    const active = g === selectedGrade;
                    const countInGrade = (hub?.stages || []).filter((s) => s.grade === g).length;
                    return (
                      <button
                        key={g}
                        type="button"
                        onClick={() => setSelectedGrade(g)}
                        className={`inline-flex items-center gap-2 rounded-2xl border-2 px-5 py-2 text-sm font-extrabold transition-all ${
                          active
                            ? 'border-teal-600 bg-teal-600 text-white shadow-md'
                            : 'border-slate-200 bg-[#F4F8F7] text-slate-700 hover:border-teal-400 dark:border-teal-900/50 dark:bg-[#071617] dark:text-slate-200'
                        }`}
                      >
                        <span>Toán {g}</span>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[11px] ${
                            active ? 'bg-white/20 text-white' : 'bg-white text-slate-700 dark:bg-slate-800 dark:text-slate-200'
                          }`}
                        >
                          {countInGrade} chặng
                        </span>
                      </button>
                    );
                  })
                )}
              </div>

              <div className="inline-flex items-center gap-1 rounded-2xl bg-[#F4F8F7] p-1 dark:bg-[#071617]">
                <Filter className="ml-2 h-3.5 w-3.5 text-slate-400" />
                <button
                  type="button"
                  onClick={() => setStageFilter('all')}
                  className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                    stageFilter === 'all' ? 'bg-teal-600 text-white' : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  Tất cả ({gradeStages.length})
                </button>
                <button
                  type="button"
                  onClick={() => setStageFilter('todo')}
                  className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                    stageFilter === 'todo' ? 'bg-teal-600 text-white' : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  Chưa thi
                </button>
              </div>
            </div>
          </div>

          {/* Stages Grouped Cleanly by Semester */}
          {filteredGradeStages.length === 0 ? (
            <div className="app-surface rounded-3xl border border-dashed border-slate-200 py-10 text-center text-sm text-slate-500 dark:border-teal-900">
              Em đã hoàn thành hết tất cả các chặng Lần 1 ở lớp này!
            </div>
          ) : hasSemesterSplit ? (
            <div className="space-y-6">
              {[
                {
                  title: `Học kỳ I — Toán ${selectedGrade}`,
                  items: filteredGradeStages.filter((s) => getRomanChapterIndex(s.chapter_title) <= 5),
                  zoneClass:
                    'rounded-3xl border-2 border-sky-300/80 bg-[#EBF5FF] p-4 shadow-xs dark:border-sky-800/60 dark:bg-[#081826] sm:p-5',
                  dotClass: 'bg-sky-600',
                  headingClass: 'text-sky-900 dark:text-sky-300',
                },
                {
                  title: `Học kỳ II — Toán ${selectedGrade}`,
                  items: filteredGradeStages.filter((s) => getRomanChapterIndex(s.chapter_title) >= 6),
                  zoneClass:
                    'rounded-3xl border-2 border-violet-300/80 bg-[#F3EEFF] p-4 shadow-xs dark:border-violet-800/60 dark:bg-[#140E26] sm:p-5',
                  dotClass: 'bg-violet-600',
                  headingClass: 'text-violet-900 dark:text-violet-300',
                },
              ]
                .filter((grp) => grp.items.length > 0)
                .map((grp) => (
                  <div key={grp.title} className={`space-y-4 ${grp.zoneClass}`}>
                    <div className="flex items-center gap-2">
                      <span className={`h-3 w-3 rounded-full ${grp.dotClass}`} />
                      <h3 className={`text-sm font-extrabold uppercase tracking-wide ${grp.headingClass}`}>
                        {grp.title} ({grp.items.length} chặng)
                      </h3>
                    </div>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                      {grp.items.map((st) => renderStageCard(st, gradeStages.indexOf(st)))}
                    </div>
                  </div>
                ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredGradeStages.map((st) => renderStageCard(st, gradeStages.indexOf(st)))}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: GRADE-FILTERED PODIUM + LEADERBOARD */}
      {subTab === 'leaderboard' && (
        <div className="space-y-4">
          <div className="app-surface flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-teal-900/10 px-5 py-3.5 dark:border-teal-300/15">
            <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
              Lọc Xếp hạng theo Khối lớp:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {[0, 6, 7, 8, 9].map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => {
                    setLbGradeFilter(g);
                    void loadHub(true, g);
                  }}
                  className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition ${
                    lbGradeFilter === g
                      ? 'bg-teal-600 text-white shadow-xs'
                      : 'bg-[#F4F8F7] text-slate-600 hover:bg-teal-50 dark:bg-[#071617] dark:text-slate-300'
                  }`}
                >
                  {g === 0 ? 'Toàn trường (Tổng XP)' : `Khối Toán ${g}`}
                </button>
              ))}
            </div>
          </div>

          {topThree.length > 0 && (
            <div className="rounded-3xl border-2 border-amber-300/90 border-t-4 border-t-amber-500 bg-gradient-to-b from-[#FEF6DF] via-[#FFFDF7] to-white p-6 shadow-sm dark:border-amber-700/60 dark:border-t-amber-400 dark:from-[#1E1709] dark:via-[#121619] dark:to-[#0A1619]">
              <h2 className="mb-5 text-center text-lg font-extrabold text-slate-900 dark:text-white">
                Bục Vinh Quang {lbGradeFilter === 0 ? 'Toàn Trường' : `Toán ${lbGradeFilter}`}
              </h2>
              <div className="grid items-end gap-3 sm:grid-cols-3">
                {[topThree[1], topThree[0], topThree[2]].map((podiumUser, pIdx) => {
                  if (!podiumUser) return <div key={pIdx} className="hidden sm:block" />;
                  const frame = GAME_AVATAR_FRAMES.find((f) => f.id === podiumUser.avatar_frame) || GAME_AVATAR_FRAMES[0];
                  const isFirst = podiumUser.rank === 1;
                  return (
                    <div
                      key={podiumUser.user_id}
                      className={`flex flex-col items-center rounded-3xl border p-4 text-center ${
                        isFirst
                          ? 'border-amber-300 bg-gradient-to-b from-amber-50 to-white shadow-lg sm:pb-8 dark:border-amber-700 dark:from-amber-950/40 dark:to-[#091C1D]'
                          : 'border-slate-200 bg-slate-50/70 dark:border-teal-900/50 dark:bg-[#071617]'
                      }`}
                    >
                      <div className="mb-2 text-2xl">{podiumUser.rank === 1 ? '🥇' : podiumUser.rank === 2 ? '🥈' : '🥉'}</div>
                      <div className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-2xl shadow dark:bg-slate-900 ${frame.ring}`}>
                        {frame.emoji}
                      </div>
                      <div className="mt-2 font-extrabold text-slate-900 dark:text-white">{podiumUser.full_name}</div>
                      <div className="font-mono text-xs text-slate-500">{podiumUser.code}</div>
                      <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-teal-600 px-3 py-1 text-xs font-extrabold text-white">
                        {podiumUser.total_xp} XP &bull; {podiumUser.total_stars} ⭐
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div className="app-surface rounded-3xl border border-teal-900/10 p-5 dark:border-teal-300/15">
            <div className="mb-4">
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                Bảng Xếp Hạng Chi Tiết (Lần 1)
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Chỉ tính XP từ lần thi đầu tiên ở mỗi chặng (không tính điểm thi lại).
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-bold uppercase text-slate-500 dark:border-slate-800 dark:text-slate-400">
                    <th className="py-3 pr-3">Hạng</th>
                    <th className="py-3 pr-3">Học sinh</th>
                    <th className="py-3 pr-3">Danh hiệu</th>
                    <th className="py-3 pr-3 text-right">Chặng xong</th>
                    <th className="py-3 pr-3 text-right">Tổng Sao ⭐</th>
                    <th className="py-3 text-right">Tổng XP</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {(hub?.leaderboard || []).length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-8 text-center text-slate-500">
                        Chưa có học sinh nào hoàn thành chặng Đấu trường ở mục này. Hãy là người tiên phong!
                      </td>
                    </tr>
                  ) : (
                    (hub?.leaderboard || []).map((row) => {
                      const frame = GAME_AVATAR_FRAMES.find((f) => f.id === row.avatar_frame) || GAME_AVATAR_FRAMES[0];
                      const rowRank = getGameTitle(row.total_xp);
                      return (
                        <tr
                          key={row.user_id}
                          className={
                            row.isMe || row.user_id === hub?.student?.id
                              ? 'bg-teal-50/80 font-semibold dark:bg-teal-950/40'
                              : ''
                          }
                        >
                          <td className="py-3 pr-3 font-extrabold">
                            {row.rank === 1 ? '🥇 #1' : row.rank === 2 ? '🥈 #2' : row.rank === 3 ? '🥉 #3' : `#${row.rank}`}
                          </td>
                          <td className="py-3 pr-3">
                            <div className="flex items-center gap-2.5">
                              <span
                                className={`inline-flex h-8 w-8 items-center justify-center rounded-xl bg-slate-100 text-base dark:bg-slate-800 ${frame.ring}`}
                              >
                                {frame.emoji}
                              </span>
                              <div>
                                <div className="font-bold text-slate-900 dark:text-white">
                                  {row.full_name}
                                  {(row.isMe || row.user_id === hub?.student?.id) && (
                                    <span className="ml-1.5 rounded bg-teal-600 px-1.5 py-0.5 text-[10px] text-white">
                                      Bạn
                                    </span>
                                  )}
                                </div>
                                <div className="text-xs text-slate-500">{row.code}</div>
                              </div>
                            </div>
                          </td>
                          <td className="py-3 pr-3">
                            <span className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold ${rowRank.badgeClass}`}>
                              {rowRank.title}
                            </span>
                          </td>
                          <td className="py-3 pr-3 text-right font-bold">{row.chapters_done}</td>
                          <td className="py-3 pr-3 text-right font-bold text-amber-600 dark:text-amber-400">
                            {row.total_stars} ⭐
                          </td>
                          <td className="py-3 text-right font-extrabold text-teal-700 dark:text-teal-300">
                            {row.total_xp} XP
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: VIRTUAL DIAMOND AVATAR SHOP */}
      {subTab === 'shop' && (
        <div className="app-surface rounded-3xl border border-teal-900/10 p-5 dark:border-teal-300/15">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                Đổi Khung Avatar (100% Kim cương ảo)
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Kim cương kiếm được hoàn toàn miễn phí khi em thi Lần 1 ở các chặng. Không nạp tiền thật.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 rounded-2xl border border-cyan-200 bg-cyan-50 px-4 py-2 text-sm font-extrabold text-cyan-800 dark:border-cyan-800 dark:bg-cyan-950/50 dark:text-cyan-300">
              <Gem className="h-4 w-4" /> Đang có: {myDiamonds} Kim cương
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {GAME_AVATAR_FRAMES.map((frame) => {
              const unlocked = (hub?.wallet?.unlocked_frames || ['default']).includes(frame.id);
              const equipped = hub?.wallet?.avatar_frame === frame.id;
              const canAfford = myDiamonds >= frame.cost;
              return (
                <div
                  key={frame.id}
                  className={`flex flex-col justify-between rounded-2xl border p-4 ${
                    equipped
                      ? 'border-teal-500 bg-teal-50/50 dark:border-teal-500 dark:bg-teal-950/30'
                      : 'border-slate-200 bg-[#F4F8F7]/80 dark:border-teal-900/50 dark:bg-[#071617]'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-2xl shadow-sm dark:bg-slate-900 ${frame.ring}`}
                    >
                      {frame.emoji}
                    </div>
                    <div>
                      <h3 className="font-extrabold text-slate-900 dark:text-white">{frame.name}</h3>
                      <p className="mt-0.5 text-xs font-bold text-cyan-700 dark:text-cyan-300">
                        {frame.cost === 0 ? 'Miễn phí mặc định' : `${frame.cost} 💎 Kim cương`}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    disabled={equipped || buyingFrame === frame.id || (!unlocked && !canAfford)}
                    onClick={() => void handleEquipOrBuyFrame(frame.id)}
                    className={`mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold transition ${
                      equipped
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300'
                        : unlocked
                          ? 'bg-teal-600 text-white hover:bg-teal-700'
                          : canAfford
                            ? 'bg-cyan-600 text-white hover:bg-cyan-700'
                            : 'bg-slate-200 text-slate-500 dark:bg-slate-800 dark:text-slate-500'
                    }`}
                  >
                    {equipped ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" /> Đang trang bị
                      </>
                    ) : unlocked ? (
                      'Trang bị ngay'
                    ) : canAfford ? (
                      `Mở khóa (${frame.cost} 💎)`
                    ) : (
                      <>
                        <Lock className="h-3.5 w-3.5" /> Cần thêm {frame.cost - myDiamonds} 💎
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* CHAPTER RANKING MODAL */}
      {rankModalStage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
          <div className="max-h-[85vh] w-full max-w-xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-slate-800">
              <div>
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                  Xếp hạng Chặng (Lần 1)
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Toán {rankModalStage.grade} &bull; {rankModalStage.chapter_title}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setRankModalStage(null)}
                className="rounded-xl p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="max-h-[65vh] overflow-y-auto p-5">
              {loadingChapterRank ? (
                <div className="py-8 text-center text-sm text-slate-500">Đang tải bảng xếp hạng...</div>
              ) : chapterRankList.length === 0 ? (
                <div className="py-8 text-center text-sm text-slate-500">
                  Chưa có học sinh nào thi Lần 1 ở chặng này.
                </div>
              ) : (
                <div className="space-y-2.5">
                  {chapterRankList.map((r) => (
                    <div
                      key={r.user_id}
                      className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm dark:border-slate-800 dark:bg-slate-800/60"
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-7 text-center font-extrabold text-teal-700 dark:text-teal-300">
                          #{r.rank}
                        </span>
                        <div>
                          <div className="font-bold text-slate-900 dark:text-white">{r.full_name}</div>
                          <div className="text-xs text-slate-500">
                            {r.code} {r.join_order ? `• Thứ tự tham gia #${r.join_order}` : ''}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-extrabold text-amber-600 dark:text-amber-400">
                          {r.score}/100đ &bull; {r.stars} ⭐
                        </div>
                        <div className="text-xs text-slate-500">{(r.time_ms / 1000).toFixed(1)}s</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
