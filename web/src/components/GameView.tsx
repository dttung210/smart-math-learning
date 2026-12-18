import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Clock,
  Crown,
  Filter,
  Flame,
  Gem,
  Keyboard,
  Lightbulb,
  Lock,
  Medal,
  Play,
  RefreshCw,
  RotateCcw,
  Shield,
  ShoppingBag,
  Snowflake,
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
  GAME_BADGES,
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

interface InstantCheckFeedback {
  picked: 'A' | 'B' | 'C' | 'D';
  isCorrect: boolean;
  correct_opt: 'A' | 'B' | 'C' | 'D';
  explanation: string;
}

type GameMode = 'arena' | 'practice' | 'blitz' | 'theory' | 'mistakes';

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
      playNote(440, 0, 0.05, 'sine', 0.04);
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
  const [stageFilter, setStageFilter] = useState<'all' | 'todo' | 'not_3star'>('all');
  const [lbGradeFilter, setLbGradeFilter] = useState<number>(0); // 0 = Toàn trường
  const [subTab, setSubTab] = useState<'map' | 'leaderboard' | 'badges' | 'shop'>('map');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [buyingFrame, setBuyingFrame] = useState<string | null>(null);

  // Active gameplay state
  const [activeStage, setActiveStage] = useState<{ chapter_id: string; chapter_title: string; grade: number } | null>(null);
  const [activeMode, setActiveMode] = useState<GameMode>('arena');
  const [questions, setQuestions] = useState<GameQuestionPublic[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [pickedAnswers, setPickedAnswers] = useState<Record<string, 'A' | 'B' | 'C' | 'D'>>({});
  const [instantChecks, setInstantChecks] = useState<Record<string, InstantCheckFeedback>>({});
  const [liveCombo, setLiveCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [blitzLeftSec, setBlitzLeftSec] = useState(60);
  const [submitting, setSubmitting] = useState(false);
  const [roundResult, setRoundResult] = useState<GameSubmitResponse | null>(null);
  const [loadingRound, setLoadingRound] = useState(false);

  // Lifelines state (non-arena only)
  const [lifelinesUsed, setLifelinesUsed] = useState(0);
  const [eliminatedOpts, setEliminatedOpts] = useState<Record<string, string[]>>({});
  const [hintsByQ, setHintsByQ] = useState<Record<string, string>>({});
  const [lifelineBusy, setLifelineBusy] = useState(false);

  // Chapter Ranking Modal
  const [rankModalStage, setRankModalStage] = useState<GameStageInfo | null>(null);
  const [chapterRankList, setChapterRankList] = useState<ChapterRankItem[]>([]);
  const [loadingChapterRank, setLoadingChapterRank] = useState(false);

  const startTimestampRef = useRef<number>(0);
  const blitzAutoSubmittedRef = useRef<boolean>(false);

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

  // Stopwatch + Blitz countdown timer during gameplay
  useEffect(() => {
    if (!activeStage || roundResult || questions.length === 0) return;
    startTimestampRef.current = Date.now() - elapsedMs;
    const timer = window.setInterval(() => {
      setElapsedMs(Date.now() - startTimestampRef.current);
      if (activeMode === 'blitz') {
        setBlitzLeftSec((prev) => {
          if (prev <= 1) return 0;
          return prev - 1;
        });
      }
    }, 1000);
    return () => window.clearInterval(timer);
  }, [activeStage, roundResult, questions.length, activeMode]);

  // Auto-submit when Blitz timer reaches 0
  useEffect(() => {
    if (activeMode === 'blitz' && activeStage && !roundResult && blitzLeftSec === 0 && !blitzAutoSubmittedRef.current) {
      blitzAutoSubmittedRef.current = true;
      void handleFinishRound();
    }
  }, [activeMode, activeStage, roundResult, blitzLeftSec]);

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
    return gradeStages.filter((s) => {
      const att = attemptByChapter.get(s.chapter_id);
      if (stageFilter === 'todo') return !att;
      if (stageFilter === 'not_3star') return !att || att.stars < 3;
      return true;
    });
  }, [gradeStages, attemptByChapter, stageFilter]);

  const nextRecommendedStage = useMemo(() => {
    return gradeStages.find((s) => !attemptByChapter.has(s.chapter_id)) || gradeStages[0] || null;
  }, [gradeStages, attemptByChapter]);

  const hasSemesterSplit = useMemo(() => {
    const sem1 = filteredGradeStages.some((s) => getRomanChapterIndex(s.chapter_title) <= 5);
    const sem2 = filteredGradeStages.some((s) => getRomanChapterIndex(s.chapter_title) >= 6 && getRomanChapterIndex(s.chapter_title) < 999);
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

  async function launchGameRound(
    stageInfo: { chapter_id: string; chapter_title: string; grade: number },
    requestedMode: GameMode
  ) {
    setLoadingRound(true);
    setErrorMsg('');
    try {
      const params = new URLSearchParams();
      params.set('mode', requestedMode);
      params.set('chapterId', stageInfo.chapter_id);
      if (stageInfo.grade) params.set('grade', String(stageInfo.grade));
      params.set('count', requestedMode === 'blitz' ? '20' : '10');

      const res = await apiRequest<GameRoundResponse>(`/api/game/round?${params.toString()}`);
      if (!res.questions || res.questions.length === 0) {
        setErrorMsg('Chế độ này hiện chưa đủ câu hỏi để bắt đầu.');
        setLoadingRound(false);
        return;
      }

      const effectiveMode: GameMode =
        requestedMode === 'arena' && res.existingAttempt ? 'practice' : requestedMode;

      setActiveStage(stageInfo);
      setActiveMode(effectiveMode);
      setQuestions(res.questions);
      setCurrentIdx(0);
      setPickedAnswers({});
      setInstantChecks({});
      setLiveCombo(0);
      setMaxCombo(0);
      setElapsedMs(0);
      setBlitzLeftSec(60);
      setLifelinesUsed(0);
      setEliminatedOpts({});
      setHintsByQ({});
      blitzAutoSubmittedRef.current = false;
      setRoundResult(null);
      startTimestampRef.current = Date.now();
      playGameTone('tick', soundEnabled);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Không thể tạo bộ đề trò chơi');
    } finally {
      setLoadingRound(false);
    }
  }

  async function handleSelectOption(qId: string, opt: 'A' | 'B' | 'C' | 'D') {
    if (roundResult || submitting) return;
    if ((eliminatedOpts[qId] || []).includes(opt)) return;

    // Arena mode: student can switch options cleanly before final Nộp bài
    if (activeMode === 'arena') {
      setPickedAnswers((prev) => ({ ...prev, [qId]: opt }));
      playGameTone('tick', soundEnabled);
      return;
    }

    // Practice / Blitz / Theory / Mistakes: instant check on 1st click per question!
    if (instantChecks[qId]) return;
    setPickedAnswers((prev) => ({ ...prev, [qId]: opt }));
    try {
      const fb = await apiRequest<{ ok: boolean; isCorrect: boolean; correct_opt: 'A' | 'B' | 'C' | 'D'; explanation: string }>(
        '/api/game/practice/check',
        'POST',
        { questionId: qId, picked: opt, mode: activeMode }
      );
      setInstantChecks((prev) => ({
        ...prev,
        [qId]: {
          picked: opt,
          isCorrect: fb.isCorrect,
          correct_opt: fb.correct_opt,
          explanation: fb.explanation,
        },
      }));
      if (fb.isCorrect) {
        playGameTone('correct', soundEnabled);
        setLiveCombo((c) => {
          const next = c + 1;
          setMaxCombo((m) => Math.max(m, next));
          return next;
        });
      } else {
        playGameTone('wrong', soundEnabled);
        setLiveCombo(0);
      }
    } catch {
      playGameTone('tick', soundEnabled);
    }
  }

  async function handleUseLifeline(action: 'fifty_fifty' | 'hint' | 'freeze') {
    if (activeMode === 'arena' || lifelineBusy || lifelinesUsed >= 2) return;
    const curQ = questions[currentIdx];
    if (!curQ) return;
    setLifelineBusy(true);
    setErrorMsg('');
    try {
      const res = await apiRequest<{
        ok: boolean;
        eliminated?: string[];
        hint?: string;
        addSeconds?: number;
        diamonds: number;
      }>('/api/game/lifeline', 'POST', {
        mode: activeMode,
        action,
        questionId: curQ.id,
      });
      setLifelinesUsed((n) => n + 1);
      if (action === 'fifty_fifty' && res.eliminated) {
        setEliminatedOpts((prev) => ({ ...prev, [curQ.id]: res.eliminated! }));
      } else if (action === 'hint' && res.hint) {
        setHintsByQ((prev) => ({ ...prev, [curQ.id]: res.hint! }));
      } else if (action === 'freeze' && res.addSeconds) {
        setBlitzLeftSec((s) => s + (res.addSeconds || 15));
      }
      setHub((prev) => (prev ? { ...prev, wallet: { ...prev.wallet, diamonds: res.diamonds } } : prev));
      playGameTone('correct', soundEnabled);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Không dùng được trợ giúp');
    } finally {
      setLifelineBusy(false);
    }
  }

  // Keyboard shortcuts during gameplay: A/B/C/D or 1/2/3/4 + Left/Right arrows
  useEffect(() => {
    if (!activeStage || roundResult || questions.length === 0 || submitting) return;
    const curQ = questions[currentIdx];
    if (!curQ) return;
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      const k = e.key.toUpperCase();
      if (k === '1' || k === 'A') void handleSelectOption(curQ.id, 'A');
      else if (k === '2' || k === 'B') void handleSelectOption(curQ.id, 'B');
      else if (k === '3' || k === 'C') void handleSelectOption(curQ.id, 'C');
      else if (k === '4' || k === 'D') void handleSelectOption(curQ.id, 'D');
      else if (e.key === 'ArrowRight') setCurrentIdx((i) => Math.min(questions.length - 1, i + 1));
      else if (e.key === 'ArrowLeft') setCurrentIdx((i) => Math.max(0, i - 1));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeStage, roundResult, questions, currentIdx, submitting, activeMode, instantChecks, eliminatedOpts]);

  async function handleFinishRound() {
    if (!activeStage || submitting) return;
    setSubmitting(true);
    setErrorMsg('');
    try {
      const finalTime = Math.max(1000, Date.now() - startTimestampRef.current);
      // In Blitz mode, only submit questions that were answered (or all if none answered)
      const baseQs =
        activeMode === 'blitz' && Object.keys(pickedAnswers).length > 0
          ? questions.filter((q) => Boolean(pickedAnswers[q.id]))
          : questions;
      const answers = baseQs.map((q) => ({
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
      setMaxCombo((m) => Math.max(m, bestStreak));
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
    setInstantChecks({});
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
            Đăng nhập bằng tài khoản học sinh do thầy Tùng cấp để chinh phục 3 chế độ chơi (Đấu trường Lần 1, Tốc độ
            60s, Đấu trí Lý thuyết), tích lũy{' '}
            <span className="font-bold text-amber-600 dark:text-amber-400">Điểm XP</span>,{' '}
            <span className="font-bold text-cyan-600 dark:text-cyan-400">Kim cương ảo</span> và mở khóa Huy hiệu!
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
  const wrongCount = hub?.wallet?.wrong_count ?? 0;
  const bestBlitz = hub?.wallet?.best_blitz_score ?? 0;
  const unlockedBadges = hub?.wallet?.unlocked_badges || [];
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
              Chưa thi Lần 1 &bull; Sẵn sàng nhận XP &amp; Kim cương!
            </div>
          )}
        </div>

        <div className="mt-4 flex flex-col gap-2">
          {!attempt ? (
            <div className="flex gap-2">
              <button
                type="button"
                disabled={loadingRound}
                onClick={() => void launchGameRound(stage, 'arena')}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-2xl bg-gradient-to-r from-teal-600 to-emerald-600 px-3.5 py-2.5 text-xs font-extrabold text-white shadow-sm transition hover:brightness-105 disabled:opacity-50"
              >
                <Trophy className="h-3.5 w-3.5" />
                Đấu trường (Lần 1)
              </button>
              <button
                type="button"
                disabled={loadingRound}
                onClick={() => void launchGameRound(stage, 'practice')}
                className="inline-flex items-center justify-center gap-1 rounded-2xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-100 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                title="Luyện tập chấm ngay từng câu + hỗ trợ 50/50"
              >
                Tự luyện
              </button>
            </div>
          ) : (
            <button
              type="button"
              disabled={loadingRound}
              onClick={() => void launchGameRound(stage, 'practice')}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-2xl bg-teal-600 px-3.5 py-2.5 text-xs font-extrabold text-white transition hover:bg-teal-700 disabled:opacity-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Thi lại bộ đề mới (0 XP)
            </button>
          )}

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => void openChapterRanking(stage)}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-2xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50 dark:border-teal-900/50 dark:bg-[#071617] dark:text-slate-300"
            >
              <Award className="h-3.5 w-3.5 text-amber-500" />
              Bảng xếp hạng Chặng này
            </button>
            {stage.theory_count >= 3 && (
              <button
                type="button"
                disabled={loadingRound}
                onClick={() => void launchGameRound(stage, 'theory')}
                title="Chỉ đấu các câu Lý thuyết trong chặng này"
                className="inline-flex items-center justify-center gap-1 rounded-2xl border border-purple-200 bg-purple-50/70 px-3 py-2 text-xs font-bold text-purple-800 hover:bg-purple-100 dark:border-purple-800 dark:bg-purple-950/40 dark:text-purple-200"
              >
                <BookOpen className="h-3.5 w-3.5" /> Lý thuyết
              </button>
            )}
          </div>
        </div>
      </motion.div>
    );
  };

  // ==========================
  // FOCUSED GAMEPLAY ARENA VIEW
  // ==========================
  if (activeStage && questions.length > 0) {
    const modeLabel =
      activeMode === 'arena'
        ? '🏆 Đấu trường (Tính XP Lần 1)'
        : activeMode === 'blitz'
          ? '⚡ Thử thách Tốc độ 60s'
          : activeMode === 'theory'
            ? '📘 Đấu trí Lý thuyết (Chấm ngay)'
            : activeMode === 'mistakes'
              ? '🛡️ Ôn lại Câu Từng Sai'
              : '🎯 Tự luyện (Chấm ngay • 0 XP)';

    const curCheck = currentQuestion ? instantChecks[currentQuestion.id] : undefined;
    const curElim = currentQuestion ? eliminatedOpts[currentQuestion.id] || [] : [];
    const curHint = currentQuestion ? hintsByQ[currentQuestion.id] : undefined;

    return (
      <div className="mx-auto max-w-4xl space-y-4">
        {/* Top Gameplay Bar */}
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
                      : activeMode === 'blitz'
                        ? 'bg-orange-100 text-orange-800 dark:bg-orange-900/50 dark:text-orange-300'
                        : 'bg-sky-100 text-sky-800 dark:bg-sky-900/50 dark:text-sky-300'
                  }`}
                >
                  {modeLabel}
                </span>
              </div>
              <h2 className="mt-0.5 text-sm font-extrabold text-slate-900 dark:text-white line-clamp-1">
                {activeStage.chapter_title}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {activeMode !== 'arena' && liveCombo >= 2 && (
              <span className="inline-flex items-center gap-1 rounded-xl bg-orange-500 px-2.5 py-1.5 text-xs font-extrabold text-white shadow-sm animate-pulse">
                <Flame className="h-3.5 w-3.5" /> Combo x{liveCombo}
              </span>
            )}
            <span className="hidden items-center gap-1 rounded-xl bg-slate-100 px-2.5 py-1.5 text-[11px] font-semibold text-slate-500 dark:bg-slate-800 dark:text-slate-400 sm:inline-flex">
              <Keyboard className="h-3.5 w-3.5" /> Phím 1–4 / A–D
            </span>
            {activeMode === 'blitz' && !roundResult ? (
              <div
                className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-extrabold tabular-nums ${
                  blitzLeftSec <= 10
                    ? 'bg-rose-600 text-white animate-pulse'
                    : 'bg-orange-100 text-orange-800 dark:bg-orange-950/60 dark:text-orange-300'
                }`}
              >
                <Zap className="h-3.5 w-3.5" /> Còn {blitzLeftSec}s
              </div>
            ) : (
              <div className="flex items-center gap-1.5 rounded-xl bg-teal-50 px-3 py-1.5 text-xs font-extrabold tabular-nums text-teal-800 dark:bg-teal-950/60 dark:text-teal-300">
                <Clock className="h-3.5 w-3.5" />
                {Math.floor((roundResult ? roundResult.timeMs : elapsedMs) / 1000)}s
              </div>
            )}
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
                {activeMode === 'blitz'
                  ? `Hết giờ Tốc độ! Ghi được ${roundResult.roundScore} điểm!`
                  : roundResult.roundStars === 3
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
                câu &bull; Điểm:{' '}
                <strong className="text-amber-600 dark:text-amber-400">{roundResult.roundScore}</strong> &bull; Thời gian:{' '}
                <strong>{(roundResult.timeMs / 1000).toFixed(1)}s</strong>
                {maxCombo >= 2 && (
                  <span className="ml-2 inline-flex items-center gap-1 rounded-full bg-orange-100 px-2.5 py-0.5 text-xs font-bold text-orange-700 dark:bg-orange-900/50 dark:text-orange-300">
                    <Flame className="h-3.5 w-3.5" /> Combo tối đa x{maxCombo}
                  </span>
                )}
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                {roundResult.isPracticeReplay ? (
                  <>
                    <div className="rounded-2xl border border-sky-200 bg-sky-50 px-5 py-2.5 text-xs font-bold text-sky-800 dark:border-sky-800 dark:bg-sky-950/60 dark:text-sky-300">
                      Chế độ Tự luyện / Thi lại: <strong>0 XP</strong>{' '}
                      {roundResult.officialAttempt
                        ? `(Thành tích Lần 1 giữ nguyên: ${roundResult.officialAttempt.score}đ • Thứ tự #${roundResult.officialAttempt.join_order})`
                        : ''}
                    </div>
                    {roundResult.diamondsEarned > 0 && (
                      <div className="inline-flex items-center gap-2 rounded-2xl border border-cyan-200 bg-cyan-50 px-4 py-2 text-sm font-extrabold text-cyan-700 dark:border-cyan-800 dark:bg-cyan-950/50 dark:text-cyan-300">
                        <Gem className="h-4 w-4" /> Thưởng phá kỷ lục / sửa sai: +{roundResult.diamondsEarned} Kim cương
                      </div>
                    )}
                  </>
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
                  onClick={() => void launchGameRound(activeStage, activeMode === 'arena' ? 'practice' : activeMode)}
                  className="inline-flex items-center gap-2 rounded-2xl bg-teal-600 px-5 py-2.5 text-sm font-extrabold text-white shadow hover:bg-teal-700"
                >
                  <RotateCcw className="h-4 w-4" />
                  {activeMode === 'arena' ? 'Chơi bộ đề mới khác (Tự luyện)' : 'Chơi lại lượt mới'}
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
              {/* Segmented Progress Bar + Question Dots */}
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
                    const chk = instantChecks[q.id];
                    const isPicked = Boolean(pickedAnswers[q.id]);
                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => setCurrentIdx(idx)}
                        className={`h-7 min-w-[30px] rounded-xl px-2 text-xs font-extrabold transition ${
                          isCurrent
                            ? 'bg-teal-600 text-white shadow-sm ring-2 ring-teal-300 dark:ring-teal-700'
                            : chk
                              ? chk.isCorrect
                                ? 'bg-emerald-500 text-white'
                                : 'bg-rose-500 text-white'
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

              {/* Question Badges & Non-Arena Diamond Lifelines */}
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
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

                {activeMode !== 'arena' && !curCheck && (
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="mr-1 text-[11px] font-bold text-cyan-700 dark:text-cyan-300">
                      💎 {myDiamonds}
                    </span>
                    <button
                      type="button"
                      disabled={lifelineBusy || lifelinesUsed >= 2 || myDiamonds < 5 || curElim.length > 0}
                      onClick={() => void handleUseLifeline('fifty_fifty')}
                      className="inline-flex items-center gap-1 rounded-xl border border-cyan-300 bg-cyan-50 px-2.5 py-1 text-[11px] font-bold text-cyan-800 hover:bg-cyan-100 disabled:opacity-40 dark:border-cyan-800 dark:bg-cyan-950/40 dark:text-cyan-200"
                      title="Loại bỏ 2 đáp án sai (-5 Kim cương)"
                    >
                      50/50 (-5💎)
                    </button>
                    <button
                      type="button"
                      disabled={lifelineBusy || lifelinesUsed >= 2 || myDiamonds < 5 || Boolean(curHint)}
                      onClick={() => void handleUseLifeline('hint')}
                      className="inline-flex items-center gap-1 rounded-xl border border-amber-300 bg-amber-50 px-2.5 py-1 text-[11px] font-bold text-amber-800 hover:bg-amber-100 disabled:opacity-40 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200"
                      title="Xem gợi ý công thức (-5 Kim cương)"
                    >
                      <Lightbulb className="h-3 w-3" /> Gợi ý (-5💎)
                    </button>
                    {activeMode === 'blitz' && (
                      <button
                        type="button"
                        disabled={lifelineBusy || lifelinesUsed >= 2 || myDiamonds < 5}
                        onClick={() => void handleUseLifeline('freeze')}
                        className="inline-flex items-center gap-1 rounded-xl border border-sky-300 bg-sky-50 px-2.5 py-1 text-[11px] font-bold text-sky-800 hover:bg-sky-100 disabled:opacity-40 dark:border-sky-800 dark:bg-sky-950/40 dark:text-sky-200"
                        title="Cộng thêm 15 giây (-5 Kim cương)"
                      >
                        <Snowflake className="h-3 w-3" /> +15s (-5💎)
                      </button>
                    )}
                  </div>
                )}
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
                {curHint && !curCheck && (
                  <div className="mt-3 rounded-xl border border-amber-300 bg-amber-50/90 px-3 py-2 text-xs font-medium text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
                    <Lightbulb className="mr-1 inline h-3.5 w-3.5 text-amber-500" />
                    <strong>Gợi ý:</strong> <RichMathText text={curHint} className="inline" />
                  </div>
                )}
              </div>

              {/* Large Tactile Options Grid */}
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
                  const isEliminated = curElim.includes(optKey);
                  const isSelected = pickedAnswers[currentQuestion.id] === optKey;
                  const isCorrectOpt = curCheck?.correct_opt === optKey;
                  const isWrongPicked = curCheck && isSelected && !curCheck.isCorrect;

                  return (
                    <button
                      key={optKey}
                      type="button"
                      disabled={isEliminated || Boolean(curCheck)}
                      onClick={() => void handleSelectOption(currentQuestion.id, optKey)}
                      className={`group flex items-center gap-3.5 rounded-2xl border-2 px-4 py-4 text-left transition-all active:scale-[0.99] ${
                        isEliminated
                          ? 'border-slate-200 bg-slate-100/60 opacity-35 line-through dark:border-slate-800 dark:bg-slate-900'
                          : curCheck
                            ? isCorrectOpt
                              ? 'border-emerald-500 bg-emerald-50 text-emerald-950 shadow-sm dark:border-emerald-500 dark:bg-emerald-950/60 dark:text-emerald-100'
                              : isWrongPicked
                                ? 'border-rose-500 bg-rose-50 text-rose-950 dark:border-rose-500 dark:bg-rose-950/60 dark:text-rose-100'
                                : 'border-slate-200/70 bg-white opacity-70 dark:border-slate-800 dark:bg-[#081A1B]'
                            : isSelected
                              ? 'border-teal-600 bg-teal-50/90 text-teal-950 shadow-md dark:border-teal-400 dark:bg-teal-950/60 dark:text-white'
                              : 'border-slate-200/90 bg-white text-slate-800 hover:border-teal-400 hover:bg-teal-50/30 dark:border-teal-900/50 dark:bg-[#081A1B] dark:text-slate-100 dark:hover:border-teal-500'
                      }`}
                    >
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold transition ${
                          curCheck
                            ? isCorrectOpt
                              ? 'bg-emerald-600 text-white'
                              : isWrongPicked
                                ? 'bg-rose-600 text-white'
                                : 'bg-slate-100 text-slate-500 dark:bg-slate-800'
                            : isSelected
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

              {/* Instant Explanation Banner for Non-Arena Modes */}
              {curCheck && (
                <div
                  className={`mt-4 rounded-2xl border p-3.5 text-xs leading-relaxed ${
                    curCheck.isCorrect
                      ? 'border-emerald-300 bg-emerald-50/80 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200'
                      : 'border-rose-300 bg-rose-50/80 text-rose-950 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-200'
                  }`}
                >
                  <div className="font-extrabold">
                    {curCheck.isCorrect ? '✓ Chính xác! Tuyệt vời!' : `✕ Chưa đúng! Đáp án đúng là ${curCheck.correct_opt}.`}
                  </div>
                  {curCheck.explanation && (
                    <div className="mt-1">
                      <strong>Giải thích:</strong> <RichMathText text={curCheck.explanation} className="inline" />
                    </div>
                  )}
                </div>
              )}

              {/* Navigation Footer */}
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
  // MAIN GAME HUB VIEW
  // ==========================
  return (
    <div className="mx-auto max-w-6xl space-y-5">
      {/* Player HUD Banner with XP Progress Bar */}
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

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-2 rounded-2xl bg-white/12 px-3.5 py-2 backdrop-blur-md">
              <Zap className="h-4 w-4 text-amber-300" />
              <div>
                <div className="text-[10px] font-semibold uppercase text-teal-100/80">Tổng XP</div>
                <div className="text-sm font-extrabold">{myXp}</div>
              </div>
            </div>
            <div className="flex items-center gap-2 rounded-2xl bg-white/12 px-3.5 py-2 backdrop-blur-md">
              <Gem className="h-4 w-4 text-cyan-300" />
              <div>
                <div className="text-[10px] font-semibold uppercase text-teal-100/80">Kim cương</div>
                <div className="text-sm font-extrabold">{myDiamonds}</div>
              </div>
            </div>
            <div className="flex items-center gap-2 rounded-2xl bg-white/12 px-3.5 py-2 backdrop-blur-md">
              <Flame className="h-4 w-4 text-orange-300" />
              <div>
                <div className="text-[10px] font-semibold uppercase text-teal-100/80">Kỷ lục 60s</div>
                <div className="text-sm font-extrabold">{bestBlitz}đ</div>
              </div>
            </div>
            <div className="flex items-center gap-2 rounded-2xl bg-white/12 px-3.5 py-2 backdrop-blur-md">
              <Crown className="h-4 w-4 text-yellow-300" />
              <div>
                <div className="text-[10px] font-semibold uppercase text-teal-100/80">Hạng</div>
                <div className="text-sm font-extrabold">
                  {myStats.myRank ? `#${myStats.myRank}` : '--'}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSoundEnabled((s) => !s)}
              className="rounded-2xl bg-white/12 p-2.5 text-white transition hover:bg-white/20"
              title={soundEnabled ? 'Tắt âm thanh hiệu ứng' : 'Bật âm thanh hiệu ứng'}
            >
              {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </motion.div>

      {errorMsg && (
        <div className="rounded-2xl border border-rose-300 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-300">
          {errorMsg}
        </div>
      )}

      {/* Segmented Control Bar (4 Game Hub Tabs) */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="app-surface inline-flex flex-wrap rounded-2xl border border-teal-900/10 p-1.5 dark:border-teal-300/15">
          <button
            type="button"
            onClick={() => setSubTab('map')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition sm:text-sm ${
              subTab === 'map'
                ? 'bg-teal-600 text-white shadow'
                : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            <Sparkles className="h-4 w-4" />
            Bản đồ Chặng &amp; Chế độ
          </button>
          <button
            type="button"
            onClick={() => setSubTab('leaderboard')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition sm:text-sm ${
              subTab === 'leaderboard'
                ? 'bg-teal-600 text-white shadow'
                : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            <Trophy className="h-4 w-4" />
            Bảng Xếp Hạng
          </button>
          <button
            type="button"
            onClick={() => setSubTab('badges')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition sm:text-sm ${
              subTab === 'badges'
                ? 'bg-teal-600 text-white shadow'
                : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            <Medal className="h-4 w-4" />
            Huy hiệu ({unlockedBadges.length}/{GAME_BADGES.length})
          </button>
          <button
            type="button"
            onClick={() => setSubTab('shop')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition sm:text-sm ${
              subTab === 'shop'
                ? 'bg-teal-600 text-white shadow'
                : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            <ShoppingBag className="h-4 w-4" />
            Cửa hàng Avatar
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

      {/* TAB 1: GAME LAUNCHER + STAGE MAP */}
      {subTab === 'map' && (
        <div className="space-y-5">
          {/* Grade Cartridge Selector */}
          <div className="app-surface rounded-3xl border border-teal-900/10 p-4 sm:p-5 dark:border-teal-300/15">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
                  Chọn khối lớp để chinh phục (Tự do chọn lớp thầy đã mở)
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Mỗi chương chỉ tính XP &amp; thứ hạng Đấu trường ở <strong>lần thi đầu tiên</strong>; các chế độ Tốc
                  độ 60s, Đấu trí Lý thuyết &amp; Tự luyện giúp em ôn không giới hạn.
                </p>
              </div>
              <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-800 dark:bg-teal-950 dark:text-teal-300">
                Đã qua {myStats.chaptersDone} chặng &bull; {myStats.totalStars} ⭐
              </span>
            </div>

            <div className="flex flex-wrap gap-2.5">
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
                      className={`inline-flex items-center gap-2 rounded-2xl border-2 px-5 py-2.5 text-sm font-extrabold transition-all ${
                        active
                          ? 'border-teal-600 bg-teal-600 text-white shadow-md scale-[1.02]'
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

            {/* 3 GAME MODES + RECOMMENDED STAGE QUICK BAR */}
            {gradeStages.length > 0 && (
              <div className="mt-4 grid gap-3 border-t border-slate-100 pt-4 sm:grid-cols-2 lg:grid-cols-4 dark:border-teal-900/50">
                {nextRecommendedStage && (
                  <button
                    type="button"
                    disabled={loadingRound}
                    onClick={() =>
                      void launchGameRound(
                        nextRecommendedStage,
                        attemptByChapter.has(nextRecommendedStage.chapter_id) ? 'practice' : 'arena'
                      )
                    }
                    className="flex items-center gap-3 rounded-2xl bg-gradient-to-br from-teal-600 to-emerald-600 p-3.5 text-left text-white shadow-md transition hover:brightness-105"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/20">
                      <Target className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-[10px] font-bold uppercase text-teal-100">Chơi tiếp gợi ý</div>
                      <div className="truncate text-xs font-extrabold">{nextRecommendedStage.chapter_title}</div>
                    </div>
                  </button>
                )}

                <button
                  type="button"
                  disabled={loadingRound}
                  onClick={() =>
                    void launchGameRound(
                      { chapter_id: 'ALL', chapter_title: `Thử thách Tốc độ 60s — Toán ${selectedGrade}`, grade: selectedGrade },
                      'blitz'
                    )
                  }
                  className="flex items-center gap-3 rounded-2xl border border-orange-200 bg-gradient-to-br from-amber-50 to-orange-50/70 p-3.5 text-left transition hover:border-orange-400 dark:border-orange-800/70 dark:from-amber-950/30 dark:to-orange-950/30"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-500 text-white shadow-xs">
                    <Zap className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs font-extrabold text-orange-900 dark:text-orange-200">Tốc độ 60 giây</div>
                    <div className="text-[11px] text-orange-700/90 dark:text-orange-300/80">
                      Chấm ngay • Kỷ lục: {bestBlitz}đ
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  disabled={loadingRound}
                  onClick={() =>
                    void launchGameRound(
                      { chapter_id: 'ALL', chapter_title: `Đấu trí Lý thuyết — Toán ${selectedGrade}`, grade: selectedGrade },
                      'theory'
                    )
                  }
                  className="flex items-center gap-3 rounded-2xl border border-purple-200 bg-gradient-to-br from-purple-50 to-indigo-50/70 p-3.5 text-left transition hover:border-purple-400 dark:border-purple-800/70 dark:from-purple-950/30 dark:to-indigo-950/30"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-600 text-white shadow-xs">
                    <BookOpen className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs font-extrabold text-purple-950 dark:text-purple-200">Đấu trí Lý thuyết</div>
                    <div className="text-[11px] text-purple-700/90 dark:text-purple-300/80">
                      Ôn nhanh công thức Toán {selectedGrade}
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  disabled={loadingRound || wrongCount === 0}
                  onClick={() =>
                    void launchGameRound(
                      { chapter_id: 'ALL', chapter_title: 'Kho Câu Từng Làm Sai (Ôn Trúng Đích)', grade: selectedGrade },
                      'mistakes'
                    )
                  }
                  className={`flex items-center gap-3 rounded-2xl border p-3.5 text-left transition ${
                    wrongCount > 0
                      ? 'border-rose-300 bg-rose-50/80 hover:border-rose-500 dark:border-rose-800 dark:bg-rose-950/40'
                      : 'border-slate-200 bg-slate-50/70 opacity-65 dark:border-slate-800 dark:bg-slate-900'
                  }`}
                >
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white shadow-xs ${
                      wrongCount > 0 ? 'bg-rose-600' : 'bg-slate-400'
                    }`}
                  >
                    <Shield className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs font-extrabold text-slate-900 dark:text-white">
                      {wrongCount > 0 ? `Ôn ${wrongCount} câu từng sai` : 'Kho câu sai trống'}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      {wrongCount > 0 ? 'Làm đúng để xóa (+5💎)' : 'Em đang làm rất chắc!'}
                    </div>
                  </div>
                </button>
              </div>
            )}
          </div>

          {/* Stage Progress Filter Pills */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1.5 rounded-2xl bg-white/80 p-1 ring-1 ring-teal-900/10 dark:bg-[#091C1D] dark:ring-teal-300/15">
              <Filter className="ml-2 h-3.5 w-3.5 text-slate-400" />
              {(
                [
                  { id: 'all', label: `Tất cả chặng (${gradeStages.length})` },
                  { id: 'todo', label: 'Chưa thi Lần 1' },
                  { id: 'not_3star', label: 'Chưa đạt 3 ⭐' },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setStageFilter(f.id)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                    stageFilter === f.id
                      ? 'bg-teal-600 text-white'
                      : 'text-slate-600 hover:bg-teal-50 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* Stages Grouped by Semester (if multi-semester KNTT) */}
          {filteredGradeStages.length === 0 ? (
            <div className="app-surface rounded-3xl border border-dashed border-slate-200 py-10 text-center text-sm text-slate-500 dark:border-teal-900">
              Không có chặng nào phù hợp bộ lọc hiện tại!
            </div>
          ) : hasSemesterSplit ? (
            <div className="space-y-6">
              {[
                {
                  title: `Học kỳ I — Toán ${selectedGrade}`,
                  items: filteredGradeStages.filter((s) => getRomanChapterIndex(s.chapter_title) <= 5),
                },
                {
                  title: `Học kỳ II — Toán ${selectedGrade}`,
                  items: filteredGradeStages.filter((s) => getRomanChapterIndex(s.chapter_title) >= 6),
                },
              ]
                .filter((grp) => grp.items.length > 0)
                .map((grp) => (
                  <div key={grp.title} className="space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-teal-500" />
                      <h3 className="text-sm font-extrabold uppercase tracking-wide text-teal-800 dark:text-teal-300">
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
            <div className="app-surface rounded-3xl border border-teal-900/10 p-6 dark:border-teal-300/15">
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

      {/* TAB 3: ACHIEVEMENTS & BADGES */}
      {subTab === 'badges' && (
        <div className="app-surface rounded-3xl border border-teal-900/10 p-5 dark:border-teal-300/15">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                Bộ Sưu Tập Huy Hiệu Thành Tích ({unlockedBadges.length}/{GAME_BADGES.length})
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Huy hiệu tự động mở khóa khi em hoàn thành chặng Đấu trường, đạt Combo cao hoặc phá kỷ lục Tốc độ 60s.
              </p>
            </div>
            <div className="flex gap-2 text-xs font-bold">
              <span className="rounded-xl bg-orange-50 px-3 py-1.5 text-orange-700 dark:bg-orange-950/40 dark:text-orange-300">
                Combo tốt nhất: x{hub?.wallet?.best_combo ?? 0}
              </span>
              <span className="rounded-xl bg-amber-50 px-3 py-1.5 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300">
                Kỷ lục Tốc độ: {bestBlitz}đ
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {GAME_BADGES.map((b) => {
              const has = unlockedBadges.includes(b.id);
              return (
                <div
                  key={b.id}
                  className={`flex items-start gap-3.5 rounded-2xl border p-4 transition ${
                    has
                      ? 'border-amber-300 bg-gradient-to-br from-amber-50/80 to-white shadow-sm dark:border-amber-700 dark:from-amber-950/30 dark:to-[#091C1D]'
                      : 'border-slate-200 bg-[#F4F8F7]/60 opacity-65 dark:border-teal-900/40 dark:bg-[#071617]'
                  }`}
                >
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-2xl ${
                      has ? 'bg-amber-400/20 ring-2 ring-amber-400' : 'bg-slate-200 dark:bg-slate-800 grayscale'
                    }`}
                  >
                    {b.emoji}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">{b.name}</h3>
                      {has && <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">{b.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 4: VIRTUAL DIAMOND AVATAR SHOP */}
      {subTab === 'shop' && (
        <div className="app-surface rounded-3xl border border-teal-900/10 p-5 dark:border-teal-300/15">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                Cửa hàng Khung Avatar (100% Kim cương ảo)
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Kim cương kiếm được hoàn toàn miễn phí khi thi Đấu trường hoặc ôn câu sai. Có thể dùng mua Khung Avatar
                hoặc kích hoạt trợ giúp 50/50 trong Tự luyện (5 💎/lần).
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
