import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { TealReveal } from '@/components/ui/TealGlassPrimitives';
import { ArcanumQuestBar } from '@/components/cartoon/ArcanumQuestBar';
import { CartoonIcon } from '@/components/ui/CartoonIcon';
import { CartoonHeroAvatar } from '@/components/avatar/CartoonHeroAvatar';
import { getDefaultWardrobeState, type StudentWardrobeState } from '@/lib/wardrobeCatalog';
import {
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Flame,
  Gem,
  Heart,
  Lock,
  Maximize2,
  Medal,
  Minimize2,
  Play,
  RefreshCw,
  RotateCcw,
  Shield,
  ShoppingBag,
  Snowflake,
  Sparkles,
  Star,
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
  GAME_LEGENDARY_ARTIFACTS,
  GAME_PETS,
  GAME_PROFILE_BANNERS,
  GAME_VIP_TITLES,
  getChapterLore,
  getGameLevelInfo,
  type GameCampaignProgress,
  type GameLeaderboardEntry,
  type GameQuestionPublic,
  type GameRewardRedemption,
  type GameStageAttempt,
  type GameStageInfo,
  type GameWallet,
} from '../lib/api';
import { RichMathText } from './MathText';
import { GameGuideModal } from './GameGuideModal';
import AnimeHero2DRig from '@/components/avatar/AnimeHero2DRig';
import AnimePet2DRig from '@/components/avatar/AnimePet2DRig';
import { getSupercarImageSrc } from '@/lib/wardrobeStudioAssets';
import { getWardrobeItem } from '@/lib/wardrobeCatalog';
import { GameBattleStage, GameVictoryCelebration, type BattleFxState } from './GameBattleStage';
import { GameCampaignPlayer, type CampaignStagePayload } from './GameCampaignPlayer';
import { GameSagaMap3D } from './GameSagaMap3D';
import {
  RPG_HEROES,
  RPG_HERO_ORDER,
  getSavedHeroClass,
  saveHeroClass,
  type RpgHeroClass,
} from './game3d/rpgHero';

type GameWalletWithRanked = GameWallet & {
  ranked_score?: number;
};

type GameLeaderboardEntryWithRanked = GameLeaderboardEntry & {
  ranked_score?: number;
  wardrobe?: Partial<StudentWardrobeState>;
};

interface GameRankedAttempt {
  chapter_id: string;
  stage_num: number;
  tier: number;
  ranked_points: number;
  passed: number;
}

const GAME_GRADE_GRADIENT: Record<number, string> = {
  6: 'bg-gradient-to-r from-sky-600 to-blue-600 text-white shadow-md shadow-sky-500/25',
  7: 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-500/25',
  8: 'bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-md shadow-amber-500/25',
  9: 'bg-gradient-to-r from-violet-600 to-pink-600 text-white shadow-md shadow-violet-500/25',
};

const GAME_GRADE_TOPBAR: Record<number, string> = {
  6: 'bg-gradient-to-r from-sky-500 to-blue-600',
  7: 'bg-gradient-to-r from-emerald-500 to-teal-600',
  8: 'bg-gradient-to-r from-amber-500 to-orange-600',
  9: 'bg-gradient-to-r from-violet-500 to-pink-600',
};

function isStageDoneForTier(stageDone: number | undefined | null, tier: 1 | 2 | 3): boolean {
  return (Number(stageDone || 0) & (1 << (tier - 1))) !== 0;
}

function getTierDoneCount(prog: GameCampaignProgress | undefined, tier: 1 | 2 | 3): number {
  if (!prog) return 0;
  return [
    isStageDoneForTier(prog.stage1_done, tier),
    isStageDoneForTier(prog.stage2_done, tier),
    isStageDoneForTier(prog.stage3_done, tier),
    isStageDoneForTier(prog.stage4_done, tier),
  ].filter(Boolean).length;
}

interface GameHubResponse {
  ok: boolean;
  todayYmd?: string;
  weeklyChapterId?: string;
  weeklyChapterTitle?: string;
  weeklyGrade?: number;
  student: { id: string; code: string; full_name: string };
  wallet: GameWalletWithRanked;
  grades: number[];
  stages: GameStageInfo[];
  myAttempts: GameStageAttempt[];
  campaignProgress?: GameCampaignProgress[];
  rankedAttempts?: GameRankedAttempt[];
  redemptions?: GameRewardRedemption[];
  leaderboard: GameLeaderboardEntryWithRanked[];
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
  mode?: string;
  bossDefeated?: boolean;
  towerFloor?: number;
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

function SparkleAvatarBox({
  emoji,
  ring,
  sparkle,
  petEmoji,
  size = 'lg',
}: {
  emoji: string;
  ring: string;
  sparkle?: boolean;
  petEmoji?: string;
  size?: 'sm' | 'md' | 'lg';
}) {
  const dim =
    size === 'lg'
      ? 'h-16 w-16 rounded-2xl text-3xl'
      : size === 'md'
        ? 'h-12 w-12 rounded-2xl text-2xl'
        : 'h-9 w-9 rounded-xl text-base';

  return (
    <div className="relative inline-flex shrink-0 items-center justify-center">
      {sparkle && (
        <>
          <motion.span
            aria-hidden="true"
            animate={{ rotate: 360, scale: [1, 1.09, 1] }}
            transition={{ rotate: { duration: 6, repeat: Infinity, ease: 'linear' }, scale: { duration: 2, repeat: Infinity } }}
            className="pointer-events-none absolute -inset-1.5 rounded-2xl bg-gradient-to-tr from-amber-300 via-fuchsia-400 to-cyan-300 opacity-75 blur-[5px]"
          />
          {[
            '-top-2 -left-2 text-amber-300',
            '-top-2 -right-2 text-cyan-300',
            '-bottom-2 -left-2 text-fuchsia-300',
            '-bottom-2 -right-2 text-yellow-200',
          ].map((pos, i) => (
            <motion.span
              key={pos}
              aria-hidden="true"
              animate={{ opacity: [0.3, 1, 0.3], scale: [0.65, 1.25, 0.65], rotate: [0, 25, 0] }}
              transition={{ duration: 1.4, delay: i * 0.32, repeat: Infinity }}
              className={`pointer-events-none absolute z-20 text-[11px] leading-none drop-shadow ${pos}`}
            >
              ✦
            </motion.span>
          ))}
        </>
      )}
      <div className={`relative z-10 flex items-center justify-center backdrop-blur ${dim} ${ring}`}>
        <span>{emoji}</span>
      </div>
      {petEmoji && (
        <motion.span
          title="Linh vật đồng hành"
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className={`absolute z-30 flex items-center justify-center rounded-full border border-white/60 bg-slate-900/90 shadow-lg ${
            size === 'lg' ? '-bottom-2 -right-2 h-7 w-7 text-sm' : '-bottom-1.5 -right-1.5 h-5 w-5 text-[11px]'
          }`}
        >
          {petEmoji}
        </motion.span>
      )}
    </div>
  );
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

export function GameView({
  onGoStudent,
  wardrobe,
  onOpenWardrobe,
  onBattleModeChange,
}: {
  onGoStudent: () => void;
  wardrobe?: StudentWardrobeState;
  diamonds?: number;
  onOpenWardrobe?: () => void;
  onBattleModeChange?: (inBattle: boolean) => void;
}) {
  const activeWardrobe = wardrobe ?? getDefaultWardrobeState();
  const [loading, setLoading] = useState(true);
  const [authRequired, setAuthRequired] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [hub, setHub] = useState<GameHubResponse | null>(null);
  const [selectedGrade, setSelectedGrade] = useState<number>(6);
  const [lbGradeFilter, setLbGradeFilter] = useState<number>(0); // 0 = Toàn trường
  const [lbMetric, setLbMetric] = useState<'ranked' | 'xp' | 'blitz' | 'tower'>('ranked');
  const [subTab, setSubTab] = useState<'map' | 'leaderboard' | 'shop'>('map');
  const [rewardsDrawerOpen, setRewardsDrawerOpen] = useState<boolean>(false);
  const [fullscreenGame, setFullscreenGame] = useState<boolean>(false);
  const [guideOpen, setGuideOpen] = useState<boolean>(false);
  const [battleFx, setBattleFx] = useState<BattleFxState>('idle');
  const [lastDamage, setLastDamage] = useState<number>(15);
  const [floatingTimeBonus, setFloatingTimeBonus] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [buyingFrame, setBuyingFrame] = useState<string | null>(null);
  const [buyingTitle, setBuyingTitle] = useState<string | null>(null);
  const [buyingPet, setBuyingPet] = useState<string | null>(null);
  const [buyingBanner, setBuyingBanner] = useState<string | null>(null);
  const [redeemingReward, setRedeemingReward] = useState<string | null>(null);
  const [claimingQuest, setClaimingQuest] = useState<string | null>(null);
  const [checkingIn, setCheckingIn] = useState<boolean>(false);
  const [checkinMsg, setCheckinMsg] = useState<string>('');
  const [selectedCampaignChapterId, setSelectedCampaignChapterId] = useState<string>('');
  const [selectedTier, setSelectedTier] = useState<1 | 2 | 3>(1);
  const [selectedHeroClass, setSelectedHeroClass] = useState<RpgHeroClass>(() => getSavedHeroClass());
  const [activeCampaignPayload, setActiveCampaignPayload] = useState<CampaignStagePayload | null>(null);

  function handleSelectHeroClass(cls: RpgHeroClass) {
    setSelectedHeroClass(cls);
    saveHeroClass(cls);
    playGameTone('tick', soundEnabled);
  }

  // Full Web Game Engine state (4 modes: Arena Stage, Speed Blitz, Survival Tower, Boss Battle)
  const [activeStage, setActiveStage] = useState<GameStageInfo | null>(null);

  useEffect(() => {
    onBattleModeChange?.(Boolean(activeCampaignPayload || activeStage));
    return () => {
      onBattleModeChange?.(false);
    };
  }, [activeCampaignPayload, activeStage, onBattleModeChange]);
  const [activeMode, setActiveMode] = useState<'arena' | 'practice' | 'blitz' | 'tower' | 'boss'>('arena');
  const [questions, setQuestions] = useState<GameQuestionPublic[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [pickedAnswers, setPickedAnswers] = useState<Record<string, 'A' | 'B' | 'C' | 'D'>>({});
  const [maxCombo, setMaxCombo] = useState(0);
  const [liveCombo, setLiveCombo] = useState(0);
  const [blitzSecondsLeft, setBlitzSecondsLeft] = useState(180);
  const [towerHearts, setTowerHearts] = useState(3);
  const [bossHp, setBossHp] = useState(100);
  const [instantBusy, setInstantBusy] = useState(false);
  const [instantFeedback, setInstantFeedback] = useState<{
    qId: string;
    isCorrect: boolean;
    correctOpt: string;
    explanation: string;
  } | null>(null);
  const [eliminatedMap, setEliminatedMap] = useState<Record<string, string[]>>({});
  const [lifelineBusy, setLifelineBusy] = useState(false);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [roundResult, setRoundResult] = useState<GameSubmitResponse | null>(null);
  const [loadingRound, setLoadingRound] = useState(false);

  // Chapter Ranking Modal
  const [rankModalStage, setRankModalStage] = useState<GameStageInfo | null>(null);
  const [inspectWarrior, setInspectWarrior] = useState<GameLeaderboardEntryWithRanked | null>(null);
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

  // Stopwatch + 3-minute (180s) countdown for ALL game modes
  useEffect(() => {
    if (!activeStage || roundResult || questions.length === 0) return;
    startTimestampRef.current = Date.now() - elapsedMs;
    const timer = window.setInterval(() => {
      setElapsedMs(Date.now() - startTimestampRef.current);
      setBlitzSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          void handleFinishRound();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [activeStage, activeMode, roundResult, questions.length]);

  const attemptByChapter = useMemo(() => {
    const map = new Map<string, GameStageAttempt>();
    for (const a of hub?.myAttempts || []) {
      map.set(a.chapter_id, a);
    }
    return map;
  }, [hub?.myAttempts]);

  const campaignByChapter = useMemo(() => {
    const map = new Map<string, GameCampaignProgress>();
    for (const p of hub?.campaignProgress || []) {
      map.set(p.chapter_id, p);
    }
    return map;
  }, [hub?.campaignProgress]);

  const rankedAttemptMap = useMemo(() => {
    const map = new Map<string, GameRankedAttempt>();
    for (const a of hub?.rankedAttempts || []) {
      map.set(`${a.chapter_id}::${a.stage_num}::${a.tier}`, a);
    }
    return map;
  }, [hub?.rankedAttempts]);

  const gradeStages = useMemo(() => {
    return (hub?.stages || []).filter((s) => s.grade === selectedGrade);
  }, [hub?.stages, selectedGrade]);

  const activeCampaignChapter = useMemo(() => {
    return gradeStages.find((s) => s.chapter_id === selectedCampaignChapterId) || gradeStages[0] || null;
  }, [gradeStages, selectedCampaignChapterId]);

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
      setLiveCombo(0);
      setInstantFeedback(null);
      setEliminatedMap({});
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

  async function startArcadeMode(mode: 'blitz' | 'tower' | 'boss') {
    setLoadingRound(true);
    setErrorMsg('');
    try {
      const count = mode === 'boss' ? 10 : 25;
      const res = await apiRequest<GameRoundResponse>(
        `/api/game/round?grade=${selectedGrade}&mode=${mode}&count=${count}`
      );
      if (!res.questions || res.questions.length === 0) {
        setErrorMsg(`Khối Toán ${selectedGrade} chưa đủ câu hỏi cho chế độ này.`);
        setLoadingRound(false);
        return;
      }
      const modeTitle =
        mode === 'blitz'
          ? `⚡ Siêu Tốc 3 Phút — Toán ${selectedGrade}`
          : mode === 'tower'
            ? `🏰 Leo Tháp Sinh Tồn (3 Tim) — Toán ${selectedGrade}`
            : `🐉 Đấu Boss Toán ${selectedGrade} — Trận Chiến Sinh Tử`;
      setActiveStage({
        grade: selectedGrade,
        chapter_id: 'ALL',
        chapter_title: modeTitle,
        total_questions: res.questions.length,
        theory_count: 0,
        practice_count: res.questions.length,
      });
      setActiveMode(mode);
      setQuestions(res.questions);
      setCurrentIdx(0);
      setPickedAnswers({});
      setMaxCombo(0);
      setLiveCombo(0);
      setBlitzSecondsLeft(180);
      setTowerHearts(3);
      setBossHp(100);
      setInstantFeedback(null);
      setEliminatedMap({});
      setElapsedMs(0);
      setRoundResult(null);
      startTimestampRef.current = Date.now();
      playGameTone('tick', soundEnabled);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Không thể khởi động chế độ trò chơi');
    } finally {
      setLoadingRound(false);
    }
  }

  async function handleSelectOption(qId: string, opt: 'A' | 'B' | 'C' | 'D') {
    if (roundResult || submitting || instantBusy) return;
    if ((eliminatedMap[qId] || []).includes(opt)) return;

    const nextPicked = { ...pickedAnswers, [qId]: opt };
    setPickedAnswers(nextPicked);

    // Classic Arena/Practice: pick freely and submit at the end
    if (activeMode === 'arena' || activeMode === 'practice') {
      playGameTone('tick', soundEnabled);
      setBattleFx('clear');
      window.setTimeout(() => setBattleFx('idle'), 650);
      return;
    }

    // Real-time Arcade Modes: Blitz / Tower / Boss
    setInstantBusy(true);
    try {
      const chk = await apiRequest<{
        ok: true;
        isCorrect: boolean;
        correct_opt: string;
        explanation: string;
      }>('/api/game/practice/check', 'POST', { questionId: qId, picked: opt });

      setInstantFeedback({
        qId,
        isCorrect: chk.isCorrect,
        correctOpt: chk.correct_opt,
        explanation: chk.explanation || '',
      });

      let shouldFinishNow = false;
      if (chk.isCorrect) {
        playGameTone('correct', soundEnabled);
        const nextCombo = liveCombo + 1;
        setLiveCombo(nextCombo);
        setMaxCombo((m) => Math.max(m, nextCombo));
        if (activeMode === 'blitz' && nextCombo % 3 === 0) {
          setBlitzSecondsLeft((s) => s + 5);
          setFloatingTimeBonus(true);
          window.setTimeout(() => setFloatingTimeBonus(false), 950);
        }
        if (activeMode === 'boss') {
          const dmg = nextCombo >= 3 ? 25 : 15;
          setLastDamage(dmg);
          setBattleFx(nextCombo >= 3 ? 'hero-crit' : 'hero-attack');
          const nextHp = Math.max(0, bossHp - dmg);
          setBossHp(nextHp);
          if (nextHp === 0) shouldFinishNow = true;
          window.setTimeout(() => setBattleFx('idle'), 720);
        } else {
          setBattleFx('clear');
          window.setTimeout(() => setBattleFx('idle'), 700);
        }
      } else {
        playGameTone('wrong', soundEnabled);
        setLiveCombo(0);
        if (activeMode === 'tower' || activeMode === 'boss') {
          setBattleFx(activeMode === 'boss' ? 'boss-attack' : 'crash');
          window.setTimeout(() => setBattleFx('idle'), 820);
          const nextHearts = Math.max(0, towerHearts - 1);
          setTowerHearts(nextHearts);
          if (nextHearts === 0) shouldFinishNow = true;
        } else {
          setBattleFx('crash');
          window.setTimeout(() => setBattleFx('idle'), 820);
        }
      }

      const isLast = currentIdx >= questions.length - 1;
      window.setTimeout(() => {
        setInstantFeedback(null);
        setInstantBusy(false);
        if (shouldFinishNow || isLast) {
          void handleFinishRound(nextPicked);
        } else {
          setCurrentIdx((i) => Math.min(questions.length - 1, i + 1));
        }
      }, chk.isCorrect ? 650 : 1050);
    } catch {
      setInstantBusy(false);
    }
  }

  async function handleUseLifeline(action: 'fifty_fifty' | 'freeze' | 'heal') {
    const curQ = questions[currentIdx];
    if (!curQ || lifelineBusy || activeMode === 'arena') return;
    setLifelineBusy(true);
    setErrorMsg('');
    try {
      const res = await apiRequest<{
        ok: true;
        eliminated?: string[];
        addSeconds?: number;
        addHearts?: number;
        diamonds: number;
      }>('/api/game/lifeline', 'POST', { mode: activeMode, action, questionId: curQ.id });
      if (res.eliminated) {
        setEliminatedMap((prev) => ({ ...prev, [curQ.id]: res.eliminated || [] }));
      }
      if (res.addSeconds) {
        setBlitzSecondsLeft((s) => s + res.addSeconds!);
      }
      if (res.addHearts) {
        setTowerHearts((h) => Math.min(3, h + res.addHearts!));
      }
      setHub((prev) => (prev ? { ...prev, wallet: { ...prev.wallet, diamonds: res.diamonds } } : prev));
      playGameTone('correct', soundEnabled);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Không thể kích hoạt vật phẩm trợ giúp');
    } finally {
      setLifelineBusy(false);
    }
  }

  async function handleCheckin() {
    if (checkingIn || hub?.wallet?.checked_in_today) return;
    setCheckingIn(true);
    setErrorMsg('');
    setCheckinMsg('');
    try {
      const res = await apiRequest<{
        ok: true;
        day: number;
        diamondsEarned: number;
        xpEarned: number;
        diamonds: number;
        total_xp: number;
        checkin_streak: number;
        checked_in_today: boolean;
      }>('/api/game/checkin', 'POST', {});
      setHub((prev) =>
        prev
          ? {
              ...prev,
              wallet: {
                ...prev.wallet,
                diamonds: res.diamonds,
                total_xp: res.total_xp,
                checkin_streak: res.checkin_streak,
                checked_in_today: true,
              },
            }
          : prev
      );
      setCheckinMsg(
        `🎉 Điểm danh Ngày ${res.day} thành công! Nhận ngay +${res.diamondsEarned} 💎${res.xpEarned > 0 ? ` và +${res.xpEarned} XP` : ''}!`
      );
      playGameTone('finish', soundEnabled);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Chưa thể điểm danh lúc này.');
    } finally {
      setCheckingIn(false);
    }
  }

  async function handleClaimDailyQuest(questId: string) {
    if (claimingQuest) return;
    setClaimingQuest(questId);
    setErrorMsg('');
    try {
      const res = await apiRequest<{ ok: true; reward: number; diamonds: number; daily_claimed_today: string[] }>(
        '/api/game/daily-claim',
        'POST',
        { questId }
      );
      setHub((prev) =>
        prev
          ? {
              ...prev,
              wallet: {
                ...prev.wallet,
                diamonds: res.diamonds,
                daily_claimed_today: res.daily_claimed_today,
              },
            }
          : prev
      );
      playGameTone('finish', soundEnabled);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Chưa đủ điều kiện nhận thưởng nhiệm vụ.');
    } finally {
      setClaimingQuest(null);
    }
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

  async function handleFinishRound(overridePicked?: Record<string, 'A' | 'B' | 'C' | 'D'>) {
    if (!activeStage || submitting) return;
    setSubmitting(true);
    setErrorMsg('');
    try {
      const finalTime = Math.max(1000, Date.now() - startTimestampRef.current);
      const sourcePicked = overridePicked || pickedAnswers;
      const answeredSubset =
        activeMode === 'arena' || activeMode === 'practice'
          ? questions
          : questions.filter((q) => Boolean(sourcePicked[q.id]));
      const listToGrade = answeredSubset.length > 0 ? answeredSubset : questions.slice(0, 1);
      const answers = listToGrade.map((q) => ({
        id: q.id,
        picked: sourcePicked[q.id] || '',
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

  function getRecentQuestionIds(chapterId: string): string[] {
    try {
      const raw = window.localStorage.getItem(`sml_recent_q_${chapterId}`);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed
        .map((id) => String(id || '').trim())
        .filter(Boolean)
        .slice(-80);
    } catch {
      return [];
    }
  }

  function recordRecentQuestionIds(chapterId: string, fetchedIds: string[]) {
    const cleanFetched = Array.from(new Set(fetchedIds.map((id) => String(id || '').trim()).filter(Boolean)));
    if (cleanFetched.length === 0) return;
    try {
      const prev = getRecentQuestionIds(chapterId);
      const prevSet = new Set(prev);
      const allAlreadySeen = cleanFetched.every((id) => prevSet.has(id));
      const next = allAlreadySeen
        ? cleanFetched.slice(-80)
        : [...prev.filter((id) => !cleanFetched.includes(id)), ...cleanFetched].slice(-80);
      window.localStorage.setItem(`sml_recent_q_${chapterId}`, JSON.stringify(next));
    } catch {
      // Ignore localStorage quota / private mode errors
    }
  }

  function getRecentPatternKeys(chapterId: string): string[] {
    try {
      const raw = window.localStorage.getItem(`sml_recent_p_${chapterId}`);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed
        .map((k) => String(k || '').trim())
        .filter(Boolean)
        .slice(-40);
    } catch {
      return [];
    }
  }

  function recordRecentPatternKeys(chapterId: string, keys: Array<string | null | undefined>) {
    const cleanFetched = Array.from(new Set(keys.map((k) => String(k || '').trim()).filter(Boolean)));
    if (cleanFetched.length === 0) return;
    try {
      const prev = getRecentPatternKeys(chapterId);
      const prevSet = new Set(prev);
      const allAlreadySeen = cleanFetched.every((k) => prevSet.has(k));
      const next = allAlreadySeen
        ? cleanFetched.slice(-40)
        : [...prev.filter((k) => !cleanFetched.includes(k)), ...cleanFetched].slice(-40);
      window.localStorage.setItem(`sml_recent_p_${chapterId}`, JSON.stringify(next));
    } catch {
      // Ignore localStorage quota / private mode errors
    }
  }

  async function startCampaignStage(chapterId: string, stageNum: 1 | 2 | 3 | 4, tier: 1 | 2 | 3 = selectedTier) {
    setLoadingRound(true);
    setErrorMsg('');
    try {
      const recentIds = getRecentQuestionIds(chapterId);
      const recentPatterns = getRecentPatternKeys(chapterId);
      const excludeParam = recentIds.length > 0 ? `&excludeIds=${encodeURIComponent(recentIds.join(','))}` : '';
      const excludePatternsParam =
        recentPatterns.length > 0 ? `&excludePatterns=${encodeURIComponent(recentPatterns.join(','))}` : '';
      const res = await apiRequest<CampaignStagePayload>(
        `/api/game/campaign/stage?chapterId=${encodeURIComponent(chapterId)}&stageNum=${stageNum}&tier=${tier}${excludeParam}${excludePatternsParam}`
      );
      if (Array.isArray(res.items) && res.items.length > 0) {
        recordRecentQuestionIds(
          chapterId,
          res.items.map((item) => item.id)
        );
        recordRecentPatternKeys(
          chapterId,
          res.items.map((item) => item.pattern_key)
        );
      }
      setActiveCampaignPayload(res);
      playGameTone('tick', soundEnabled);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Chưa thể mở Ải này. Hãy hoàn thành Ải trước đó!');
    } finally {
      setLoadingRound(false);
    }
  }

  async function handleBuyOrEquipTitle(titleId: string) {
    if (buyingTitle) return;
    setBuyingTitle(titleId);
    setErrorMsg('');
    try {
      await apiRequest('/api/game/shop/title', 'POST', { titleId });
      playGameTone('correct', soundEnabled);
      await loadHub(true, lbGradeFilter);
    } catch (err) {
      playGameTone('wrong', soundEnabled);
      setErrorMsg(err instanceof Error ? err.message : 'Không thể đổi Danh hiệu VIP');
    } finally {
      setBuyingTitle(null);
    }
  }

  async function handleBuyOrEquipPet(petId: string) {
    if (buyingPet) return;
    setBuyingPet(petId);
    setErrorMsg('');
    try {
      await apiRequest('/api/game/shop/pet', 'POST', { petId });
      playGameTone('correct', soundEnabled);
      await loadHub(true, lbGradeFilter);
    } catch (err) {
      playGameTone('wrong', soundEnabled);
      setErrorMsg(err instanceof Error ? err.message : 'Không thể triệu hồi Linh vật');
    } finally {
      setBuyingPet(null);
    }
  }

  async function handleBuyOrEquipBanner(bannerId: string) {
    if (buyingBanner) return;
    setBuyingBanner(bannerId);
    setErrorMsg('');
    try {
      await apiRequest('/api/game/shop/banner', 'POST', { bannerId });
      playGameTone('correct', soundEnabled);
      await loadHub(true, lbGradeFilter);
    } catch (err) {
      playGameTone('wrong', soundEnabled);
      setErrorMsg(err instanceof Error ? err.message : 'Không thể đổi Nền Hồ Sơ Cao Cấp');
    } finally {
      setBuyingBanner(null);
    }
  }

  async function handleRedeemRealReward(rewardId: string) {
    if (redeemingReward) return;
    setRedeemingReward(rewardId);
    setErrorMsg('');
    try {
      await apiRequest('/api/game/shop/redeem', 'POST', { rewardId });
      playGameTone('finish', soundEnabled);
      await loadHub(true, lbGradeFilter);
    } catch (err) {
      playGameTone('wrong', soundEnabled);
      setErrorMsg(err instanceof Error ? err.message : 'Không đủ Kim cương để đổi Phiếu Quà');
    } finally {
      setRedeemingReward(null);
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
  const activePet = GAME_PETS.find((p) => p.id === hub?.wallet?.active_pet);
  const activeBanner =
    GAME_PROFILE_BANNERS.find((b) => b.id === hub?.wallet?.active_banner) || GAME_PROFILE_BANNERS[0];
  const ownedArtifactIds = new Set((hub?.redemptions || []).map((r) => r.reward_id));
  const myXp = hub?.wallet?.total_xp || 0;
  const myRankedScore = hub?.wallet?.ranked_score || 0;
  const myDiamonds = hub?.wallet?.diamonds ?? 0;
  const levelInfo = getGameLevelInfo(myXp);
  const activeVipTitle = GAME_VIP_TITLES.find((t) => t.id === hub?.wallet?.vip_title);
  const currentQuestion = questions[currentIdx];
  const answeredCount = Object.keys(pickedAnswers).length;

  // ==========================
  // 4-STAGE LINKED CAMPAIGN PLAYER VIEW (VƯƠNG QUỐC TOÁN HỌC v10.0)
  // ==========================
  if (activeCampaignPayload) {
    const heroFrame = GAME_AVATAR_FRAMES.find((f) => f.id === hub?.wallet?.avatar_frame) || GAME_AVATAR_FRAMES[0];
    return (
      <div
        className={
          fullscreenGame
            ? 'fixed inset-0 z-50 overflow-y-auto bg-[#E8EEF2] p-4 dark:bg-[#0B1120] sm:p-6'
            : ''
        }
      >
        <GameCampaignPlayer
          payload={activeCampaignPayload}
          heroName={hub?.student?.full_name || 'Chiến Binh'}
          heroEmoji={heroFrame.emoji}
          heroRing={heroFrame.ring}
          heroClass={selectedHeroClass}
          wardrobe={activeWardrobe}
          gradeNum={selectedGrade}
          diamonds={hub?.wallet?.diamonds || 0}
          onDiamondsChange={(nextD) =>
            setHub((prev) => (prev ? { ...prev, wallet: { ...prev.wallet, diamonds: nextD } } : prev))
          }
          onExit={() => {
            setActiveCampaignPayload(null);
            void loadHub(true, lbGradeFilter);
          }}
          onAdvanceStage={(chapId, nextNum, tier) => void startCampaignStage(chapId, nextNum, tier || selectedTier)}
          onNextStage={(nextStageNum) =>
            void startCampaignStage(
              activeCampaignPayload.chapterId,
              nextStageNum,
              activeCampaignPayload.tier || selectedTier
            )
          }
          onCompletedRefresh={() => void loadHub(true, lbGradeFilter)}
        />
      </div>
    );
  }

  // ==========================
  // FOCUSED WEB GAME ARENA VIEW (4 MODES + POWER-UPS + FULLSCREEN)
  // ==========================
  if (activeStage && questions.length > 0) {
    const modeBadgeText =
      activeMode === 'arena'
        ? '🏆 Đấu trường Lần 1 (Tính XP)'
        : activeMode === 'blitz'
          ? '⚡ Siêu tốc 60 giây'
          : activeMode === 'tower'
            ? '🏰 Leo Tháp Sinh Tồn'
            : activeMode === 'boss'
              ? '🐉 Đấu Boss Chương'
              : '🎯 Chơi lại luyện tập (0 XP)';
    return (
      <div
        className={
          fullscreenGame
            ? 'fixed inset-0 z-50 overflow-y-auto bg-[#E8EEF2] p-4 dark:bg-[#0B1120] sm:p-6'
            : ''
        }
      >
      <div className="mx-auto max-w-6xl space-y-4">
        <div className="app-surface flex flex-wrap items-center justify-between gap-3 rounded-3xl border-2 border-slate-300 px-4 py-3 dark:border-slate-600">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={exitRoundToMap}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-slate-100 px-3 py-1.5 text-xs font-extrabold text-slate-800 transition hover:bg-slate-200 dark:border-slate-600 dark:bg-[#1E293B] dark:text-slate-100"
            >
              <X className="h-4 w-4" />
              Thoát trận
            </button>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-teal-600 px-2 py-0.5 text-[11px] font-extrabold text-white">
                  Toán {activeStage.grade}
                </span>
                <span className="rounded-md bg-amber-500 px-2 py-0.5 text-[11px] font-extrabold text-slate-950">
                  {modeBadgeText}
                </span>
                {liveCombo >= 2 && (
                  <span className="inline-flex items-center gap-1 rounded-md bg-orange-500 px-2 py-0.5 text-[11px] font-extrabold text-white">
                    <Flame className="h-3 w-3" /> Combo x{liveCombo}
                  </span>
                )}
              </div>
              <h2 className="mt-0.5 text-sm font-extrabold text-slate-900 dark:text-white line-clamp-1">
                {activeStage.chapter_title}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {activeMode === 'tower' && (
              <div className="flex items-center gap-1 rounded-xl bg-rose-100 px-3 py-1.5 text-xs font-extrabold text-rose-700 dark:bg-rose-950 dark:text-rose-300">
                {[1, 2, 3].map((h) => (
                  <Heart
                    key={h}
                    className={`h-4 w-4 ${h <= towerHearts ? 'fill-rose-500 text-rose-500' : 'text-slate-400 dark:text-slate-600'}`}
                  />
                ))}
              </div>
            )}
            <div
              className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-extrabold tabular-nums ${
                blitzSecondsLeft <= 30
                  ? 'animate-pulse bg-rose-600 text-white'
                  : 'bg-primary text-primary-foreground'
              }`}
            >
              <Clock className="h-3.5 w-3.5" />
              {String(Math.floor(blitzSecondsLeft / 60)).padStart(2, '0')}:
              {String(blitzSecondsLeft % 60).padStart(2, '0')}
            </div>
            <button
              type="button"
              onClick={() => setGuideOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-2xl bg-amber-400 px-3.5 py-2.5 text-xs font-extrabold text-slate-950 shadow transition hover:bg-amber-300"
              title="Mở Sổ tay Hướng dẫn chơi"
            >
              <BookOpen className="h-4 w-4" />
              Hướng dẫn chơi
            </button>
            <button
              type="button"
              onClick={() => setFullscreenGame((f) => !f)}
              title={fullscreenGame ? 'Thu nhỏ' : 'Toàn màn hình Game'}
              className="rounded-xl border border-slate-300 p-2 text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              {fullscreenGame ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={() => setSoundEnabled((s) => !s)}
              aria-label="Bật tắt âm thanh trò chơi"
              className="rounded-xl border border-slate-300 p-2 text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-700"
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
            <div className="app-surface rounded-3xl border border-teal-200 bg-gradient-to-br from-white via-teal-50/40 to-emerald-50/60 p-5 text-center shadow-xl dark:border-teal-800/60 dark:from-slate-900 dark:via-slate-900 dark:to-teal-950/40 sm:p-6">
              <GameVictoryCelebration
                passed={activeMode === 'boss' ? Boolean(roundResult.bossDefeated) : roundResult.roundStars >= 1}
                heroName={hub?.student?.full_name || 'Chiến Binh'}
                heroEmoji={activeFrame.emoji}
                heroRing={activeFrame.ring}
                modeLabel={modeBadgeText}
                bossDefeated={Boolean(roundResult.bossDefeated)}
                stars={roundResult.roundStars}
              />
              <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                {activeMode === 'boss'
                  ? roundResult.bossDefeated
                    ? '🎉 ĐẠI THẮNG! EM ĐÃ HẠ GỤC ĐẠI BOSS! (+25 💎)'
                    : '🐉 Boss vẫn còn trụ lại — Hãy về Luyện Công tích 💎 rồi tái đấu!'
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
                    Chế độ Chơi lại luyện tập:{' '}
                    <strong>{roundResult.xpEarned > 0 ? `+${roundResult.xpEarned} XP Ôn tập` : '0 XP'}</strong>{' '}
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
          /* 2-COLUMN ACTIVE GAMEPLAY: LEFT QUESTION + RIGHT 2D OBSTACLE STAGE */
          <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_370px] lg:items-start">
            <div className="min-w-0 space-y-4">
              {/* POWER-UPS BAR (Arcade & Practice Only — Locked in Official Arena Lần 1) */}
              {activeMode !== 'arena' && (
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border-2 border-amber-400/70 bg-amber-50 px-4 py-2.5 dark:border-amber-500/60 dark:bg-[#1E293B]">
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-amber-900 dark:text-amber-300">
                    <Gem className="h-4 w-4 text-cyan-500" /> Vật phẩm (Đang có {hub?.wallet?.diamonds || 0} 💎):
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      disabled={lifelineBusy}
                      onClick={() => void handleUseLifeline('fifty_fifty')}
                      className="inline-flex items-center gap-1 rounded-xl bg-indigo-600 px-3 py-1.5 text-xs font-extrabold text-white hover:bg-indigo-500 disabled:opacity-50"
                    >
                      <Shield className="h-3.5 w-3.5" /> 50/50 (-15💎)
                    </button>
                    {activeMode === 'blitz' && (
                      <button
                        type="button"
                        disabled={lifelineBusy}
                        onClick={() => void handleUseLifeline('freeze')}
                        className="inline-flex items-center gap-1 rounded-xl bg-sky-600 px-3 py-1.5 text-xs font-extrabold text-white hover:bg-sky-500 disabled:opacity-50"
                      >
                        <Snowflake className="h-3.5 w-3.5" /> +15 giây (-15💎)
                      </button>
                    )}
                    {(activeMode === 'tower' || activeMode === 'boss') && towerHearts < 3 && (
                      <button
                        type="button"
                        disabled={lifelineBusy}
                        onClick={() => void handleUseLifeline('heal')}
                        className="inline-flex items-center gap-1 rounded-xl bg-rose-600 px-3 py-1.5 text-xs font-extrabold text-white hover:bg-rose-500 disabled:opacity-50"
                      >
                        <Heart className="h-3.5 w-3.5" /> Hồi 1 Tim (-20💎)
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* ACTIVE QUESTION CARD */}
              {currentQuestion && (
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

              <div className="mb-5 rounded-2xl border-2 border-slate-200 bg-slate-50 p-5 text-base font-bold leading-relaxed text-slate-950 dark:border-slate-600 dark:bg-[#0F172A] dark:text-white sm:text-lg">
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

              {instantFeedback && instantFeedback.qId === currentQuestion.id && (
                <div
                  className={`mb-4 rounded-2xl border-2 px-4 py-3 text-xs font-bold ${
                    instantFeedback.isCorrect
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/70 dark:text-emerald-200'
                      : 'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/70 dark:text-rose-200'
                  }`}
                >
                  <div>
                    {instantFeedback.isCorrect
                      ? '🎉 Chính xác! Tiếp tục giữ vững chuỗi Combo!'
                      : `❌ Chưa đúng! Đáp án chuẩn là ${instantFeedback.correctOpt}.`}
                  </div>
                  {instantFeedback.explanation && (
                    <div className="mt-1 font-medium">
                      <RichMathText text={instantFeedback.explanation} />
                    </div>
                  )}
                </div>
              )}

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
                  const isEliminated = (eliminatedMap[currentQuestion.id] || []).includes(optKey);
                  return (
                    <button
                      key={optKey}
                      type="button"
                      disabled={isEliminated || instantBusy}
                      onClick={() => void handleSelectOption(currentQuestion.id, optKey)}
                      className={`group flex items-center gap-3.5 rounded-2xl border-2 px-4 py-4 text-left transition-all active:scale-[0.99] ${
                        isEliminated
                          ? 'cursor-not-allowed border-dashed border-slate-300 bg-slate-100/50 opacity-35 line-through dark:border-slate-700 dark:bg-slate-900/40'
                          : isSelected
                            ? 'border-teal-600 bg-teal-50 text-teal-950 shadow-md dark:border-teal-400 dark:bg-teal-900/50 dark:text-white'
                            : 'border-slate-300 bg-white text-slate-900 hover:border-teal-500 hover:bg-teal-50/40 dark:border-slate-600 dark:bg-[#1E293B] dark:text-slate-50 dark:hover:border-teal-400'
                      }`}
                    >
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold transition ${
                          isSelected
                            ? 'bg-teal-600 text-white shadow-sm'
                            : 'bg-slate-200 text-slate-800 group-hover:bg-teal-600 group-hover:text-white dark:bg-slate-700 dark:text-slate-100'
                        }`}
                      >
                        {optKey}
                      </span>
                      <div className="min-w-0 flex-1 text-sm font-semibold sm:text-base">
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
              )}
            </div>

            {/* RIGHT COLUMN: STICKY 2D OBSTACLE & BATTLE STAGE */}
            <div className="order-first lg:order-last lg:sticky lg:top-24">
              <GameBattleStage
                mode={activeMode}
                grade={activeStage.grade}
                heroName={hub?.student?.full_name || 'Chiến Binh'}
                heroEmoji={activeFrame.emoji}
                heroRing={activeFrame.ring}
                bossHp={bossHp}
                hearts={towerHearts}
                liveCombo={liveCombo}
                currentIdx={currentIdx}
                totalQuestions={questions.length}
                battleFx={battleFx}
                lastDamage={lastDamage}
                floatingTimeBonus={floatingTimeBonus}
              />
            </div>
          </div>
        )}
      </div>
      </div>
    );
  }

  // ==========================
  // MAIN WEB GAME PORTAL LOBBY (4 MODES + DAILY QUESTS + 3 LEADERBOARDS + BADGES)
  // ==========================
  const todayClaimed = hub?.wallet?.daily_claimed_today || [];
  const dailyQuests = [
    {
      id: 'daily_play',
      title: 'Khởi động hôm nay',
      desc: 'Hoàn thành ít nhất 1 trận bất kỳ trong ngày',
      reward: 20,
      done: Boolean(hub?.todayYmd && hub?.wallet?.last_play_date === hub.todayYmd),
    },
    {
      id: 'daily_combo',
      title: 'Chuỗi đúng x3',
      desc: 'Đạt chuỗi 3 câu đúng liên tiếp trong 1 ván',
      reward: 30,
      done: Number(hub?.wallet?.best_combo || 0) >= 3,
    },
    {
      id: 'daily_boss',
      title: 'Kẻ Diệt Boss',
      desc: 'Đánh bại ít nhất 1 Boss Chương Toán học',
      reward: 50,
      done: Number(hub?.wallet?.bosses_defeated || 0) >= 1,
    },
  ];

  const sortedLeaderboard = [...(hub?.leaderboard || [])]
    .sort((a, b) => {
      if (lbMetric === 'ranked') {
        const diff = (b.ranked_score || 0) - (a.ranked_score || 0);
        if (diff !== 0) return diff;
        return (b.total_xp || 0) - (a.total_xp || 0);
      }
      if (lbMetric === 'blitz') return (b.best_blitz_score || 0) - (a.best_blitz_score || 0);
      if (lbMetric === 'tower') return (b.best_tower_floor || 0) - (a.best_tower_floor || 0);
      return (b.total_xp || 0) - (a.total_xp || 0);
    })
    .map((item, idx) => ({ ...item, rank: idx + 1 }));

  const topThree = sortedLeaderboard.slice(0, 3);
  const restLeaderboard = sortedLeaderboard.slice(3);
  const claimableRewardsCount =
    (!hub?.wallet?.checked_in_today ? 1 : 0) +
    dailyQuests.filter((q) => q.done && !todayClaimed.includes(q.id)).length;

  return (
    <div
      className={
        fullscreenGame
          ? 'fixed inset-0 z-50 overflow-y-auto bg-[#E8EEF2] p-4 dark:bg-[#0B1120] sm:p-6'
          : ''
      }
    >
    <div className="mx-auto max-w-7xl space-y-5 overflow-x-clip">
      {/* TEAL DEEP GLASS TOP COMMAND HUD */}
      <TealReveal>
      <div
        className={`toon-quest-hero teal-band-deep relative overflow-hidden p-4 text-white sm:p-5 ${
          activeBanner.id !== 'default' ? activeBanner.bgClass : ''
        }`}
      >
        <div aria-hidden="true" className="math-grid-bg pointer-events-none absolute inset-0 opacity-30" />
        {activeBanner.sparkle && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            {[14, 38, 64, 88].map((leftPct, i) => (
              <motion.span
                key={leftPct}
                animate={{ opacity: [0.15, 0.9, 0.15], y: [0, -8, 0], scale: [0.7, 1.2, 0.7] }}
                transition={{ duration: 2.2, delay: i * 0.45, repeat: Infinity }}
                style={{ left: `${leftPct}%`, top: `${18 + (i % 2) * 38}%` }}
                className="absolute text-xs text-amber-200 drop-shadow"
              >
                ✦
              </motion.span>
            ))}
          </div>
        )}

        <div className="relative flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
          {/* LEFT: Sparkling Student Avatar + Name + Level Badge + Compact XP Bar */}
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenWardrobe?.()}
              title="Mở Cửa Hàng Thời Trang & Vũ Khí 💎"
              className="shrink-0 rounded-2xl border border-white/20 bg-slate-950/50 p-1 transition hover:border-amber-300/60 hover:scale-105"
            >
              <CartoonHeroAvatar
                gender={activeWardrobe.gender ?? 'boy'}
                hatId={activeWardrobe.hatId}
                outfitId={activeWardrobe.outfitId}
                weaponId={activeWardrobe.weaponId}
                auraId={activeWardrobe.auraId}
                size={56}
              />
            </button>
            <SparkleAvatarBox
              emoji={activeFrame.emoji}
              ring={activeFrame.ring}
              sparkle={activeFrame.sparkle}
              petEmoji={activePet?.emoji}
              size="md"
            />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-1.5">
                <h1 className="truncate font-display text-sm font-black tracking-tight text-white sm:text-base">
                  {hub?.student?.full_name || hub?.student?.code}
                </h1>
                <span className="shrink-0 rounded-md bg-amber-400 px-2 py-0.5 text-[10px] font-black text-slate-950 shadow-xs">
                  LV. {levelInfo.level}
                </span>
                {activeVipTitle && (
                  <span className={`hidden shrink-0 rounded-full px-2 py-0.5 text-[10px] font-extrabold sm:inline-block ${activeVipTitle.badgeClass}`}>
                    {activeVipTitle.name}
                  </span>
                )}
                {ownedArtifactIds.size > 0 && (
                  <span className="hidden items-center gap-0.5 rounded-full bg-white/15 px-2 py-0.5 text-[11px] font-extrabold text-amber-200 sm:inline-flex">
                    {GAME_LEGENDARY_ARTIFACTS.filter((a) => ownedArtifactIds.has(a.id)).map((a) => (
                      <span key={a.id} title={a.name}>
                        {a.emoji}
                      </span>
                    ))}
                  </span>
                )}
              </div>
              <p className="mt-1 truncate text-[11px] font-medium text-sky-100/90">
                Vượt 3 Pháo Đài Tiền Tuyến để mở cổng Ngai Vàng Đấu Trùm Cuối!
              </p>
              <div className="mt-2 max-w-md">
                <ArcanumQuestBar
                  value={levelInfo.isMaxLevel ? 100 : levelInfo.pct}
                  label={levelInfo.isMaxLevel ? 'MAX LV.100 👑' : `Cấp ${levelInfo.level}`}
                  sublabel={levelInfo.isMaxLevel ? 'Đỉnh cao' : `${levelInfo.xpInLevel}/${levelInfo.xpPerLevel} XP`}
                  tone="amber"
                />
              </div>
            </div>
          </div>

          {/* RIGHT: 3 Crisp Metric Pills + Utility Controls */}
          <div className="flex min-w-0 flex-wrap items-center gap-2 xl:justify-end">
            <div className="flex flex-wrap items-center gap-1.5">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/60 bg-slate-950/85 px-3 py-1.5 text-xs font-black text-white">
                <span className="text-amber-300">🏆 Điểm BXH</span>
                <span className="tabular-nums text-amber-200">{myRankedScore.toLocaleString('vi-VN')}</span>
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/50 bg-slate-950/85 px-3 py-1.5 text-xs font-black text-white">
                <span className="text-sky-300">⚡ XP</span>
                <span className="tabular-nums text-sky-100">{myXp.toLocaleString('vi-VN')}</span>
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/50 bg-slate-950/85 px-3 py-1.5 text-xs font-black text-white">
                <span className="text-violet-300">💎 Kim cương</span>
                <span className="tabular-nums text-violet-100">{myDiamonds.toLocaleString('vi-VN')}</span>
              </div>
              {onOpenWardrobe && (
                <button
                  type="button"
                  onClick={onOpenWardrobe}
                  className="inline-flex items-center gap-1 rounded-full border border-amber-400/60 bg-gradient-to-r from-amber-400 to-orange-500 px-3 py-1.5 text-[11px] font-black text-slate-950 shadow-sm transition hover:brightness-105"
                >
                  Cửa Hàng Thời Trang &amp; Vũ Khí 💎
                </button>
              )}
            </div>

            {/* Compact Utility Controls */}
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setGuideOpen(true)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-amber-400 text-slate-950 shadow-xs transition hover:bg-amber-300"
                title="Mở Sổ tay Hướng dẫn chơi"
                aria-label="Mở Sổ tay Hướng dẫn chơi"
              >
                <BookOpen className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setFullscreenGame((f) => !f)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-white/15 text-white transition hover:bg-white/25"
                title={fullscreenGame ? 'Thu nhỏ' : 'Toàn màn hình'}
                aria-label="Chuyển chế độ toàn màn hình"
              >
                {fullscreenGame ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
              </button>
              <button
                type="button"
                onClick={() => setSoundEnabled((s) => !s)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-white/15 text-white transition hover:bg-white/25"
                title={soundEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}
                aria-label="Bật tắt âm thanh"
              >
                {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
              </button>
              <button
                type="button"
                onClick={() => void loadHub(true, lbGradeFilter)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-white/15 text-white transition hover:bg-white/25"
                title="Làm mới dữ liệu"
                aria-label="Làm mới dữ liệu"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              </button>
            </div>

            <div className="hidden md:block w-48 lg:w-56 shrink-0 rounded-xl overflow-hidden border border-white/20 bg-[#FAF8F5] p-1 shadow-md">
              <img
                src="/images/home-arena-editorial.jpg"
                alt="Minh họa Đấu trường 4 Game Toán Thầy Tùng"
                width={1200}
                height={675}
                loading="lazy"
                decoding="async"
                className="aspect-video w-full rounded-lg object-cover"
              />
            </div>
          </div>
        </div>
      </div>
      </TealReveal>

      {/* UNIFIED ACTION RIBBON: SUB-TAB & 4-GRADE NAVIGATION BAR */}
      <div className="toon-tool-group unified-action-ribbon flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSubTab('map')}
            className={`inline-flex items-center gap-1.5 transition ${
              subTab === 'map'
                ? 'ribbon-filter-pill ribbon-filter-pill-active'
                : 'ribbon-filter-pill'
            }`}
          >
            <CartoonIcon name="crossed-swords" size={18} />
            <span>Chiến dịch 4 Chặng</span>
          </button>
          <button
            type="button"
            onClick={() => setSubTab('leaderboard')}
            className={`inline-flex items-center gap-1.5 transition ${
              subTab === 'leaderboard'
                ? 'ribbon-filter-pill ribbon-filter-pill-active'
                : 'ribbon-filter-pill'
            }`}
          >
            <CartoonIcon name="trophy" size={18} />
            <span>Bảng Xếp Hạng</span>
          </button>
          <button
            type="button"
            onClick={() => setSubTab('shop')}
            className={`inline-flex items-center gap-1.5 transition ${
              subTab === 'shop'
                ? 'ribbon-filter-pill ribbon-filter-pill-active'
                : 'ribbon-filter-pill'
            }`}
          >
            <CartoonIcon name="gem-stone" size={18} />
            <span>Đổi Khung Avatar</span>
          </button>
        </div>

        {(hub?.grades || []).length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
              <CartoonIcon name="video-game" size={16} />
              Khối lớp:
            </span>
            {(hub?.grades || []).map((g) => {
              const activeGrade = g === selectedGrade;
              return (
                <button
                  key={`top-grade-${g}`}
                  type="button"
                  onClick={() => {
                    setSelectedGrade(g);
                    setSelectedCampaignChapterId('');
                    setSelectedTier(1);
                  }}
                  className={`transition ${
                    activeGrade
                      ? 'ribbon-filter-pill ribbon-filter-pill-active'
                      : 'ribbon-filter-pill'
                  }`}
                >
                  Toán {g}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {errorMsg && (
        <div className="rounded-2xl border border-rose-300 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-300">
          {errorMsg}
        </div>
      )}

      {/* TAB 1: SMART 2-COLUMN COMMAND ARENA (v67.0) */}
      {subTab === 'map' && (
        <div className="royal-zone-advanced space-y-5 rounded-3xl p-4 sm:p-5">
          {/* UNIFIED 4-STAGE LINKED CAMPAIGN MAP */}
          {activeCampaignChapter && (() => {
            const prog = campaignByChapter.get(activeCampaignChapter.chapter_id);
            const tierUnlocked = (prog?.tier_unlocked || 1) as 1 | 2 | 3;
            const effectiveTier = (selectedTier > tierUnlocked ? 1 : selectedTier) as 1 | 2 | 3;
            const s1 = isStageDoneForTier(prog?.stage1_done, effectiveTier);
            const s2 = isStageDoneForTier(prog?.stage2_done, effectiveTier);
            const s3 = isStageDoneForTier(prog?.stage3_done, effectiveTier);
            const s4 = isStageDoneForTier(prog?.stage4_done, effectiveTier);
            const completedCount = [s1, s2, s3, s4].filter(Boolean).length;
            const crownEarned = Boolean(prog?.crown_earned);
            const getTierRankedStats = (tier: 1 | 2 | 3) => {
              let rankedCount = 0;
              let tierRankedPts = 0;
              for (const sNum of [1, 2, 3, 4] as const) {
                const ra = rankedAttemptMap.get(`${activeCampaignChapter.chapter_id}::${sNum}::${tier}`);
                if (ra) {
                  rankedCount += 1;
                  tierRankedPts += Number(ra.ranked_points || 0);
                }
              }
              return { rankedCount, tierRankedPts };
            };
            let secretQuestsDone: string[] = [];
            try {
              if (prog?.secret_quests_done) secretQuestsDone = JSON.parse(prog.secret_quests_done) as string[];
            } catch {
              secretQuestsDone = [];
            }
            const lore = getChapterLore(activeCampaignChapter.grade, activeCampaignChapter.chapter_title);

            const secretQuests = [
              { id: 'combo_4', title: 'Đạt chuỗi Combo x4', reward: 15, done: secretQuestsDone.includes('combo_4') },
              { id: 'full_hearts', title: 'Giữ nguyên 3 Tim ở Ải 3/4', reward: 15, done: secretQuestsDone.includes('full_hearts') },
              { id: 'speed_runner', title: 'Vượt Ải 2 dưới 90 giây', reward: 15, done: secretQuestsDone.includes('speed_runner') },
            ];

            const tierRewards =
              effectiveTier === 3
                ? {
                    s1: '+75 XP • +25 💎',
                    s2: '+100 XP • +35 💎',
                    s3: '+125 XP • +50 💎',
                    s4: '+250 XP • +100 💎 • 👑',
                  }
                : effectiveTier === 2
                  ? {
                      s1: '+45 XP • +15 💎',
                      s2: '+60 XP • +22 💎',
                      s3: '+75 XP • +30 💎',
                      s4: '+150 XP • +60 💎',
                    }
                  : {
                      s1: '+30 XP • +10 💎',
                      s2: '+40 XP • +15 💎',
                      s3: '+50 XP • +20 💎',
                      s4: '+100 XP • +40 💎 • 🏅',
                    };

            const campaignStages = [
              {
                num: 1 as const,
                name: 'Ải 1 • 🌉 Cầu Pha Lê Tri Thức',
                desc: '8 cặp ghép thẻ (2 đợt) + 8 câu Đúng/Sai (3 phút) — Khai thông Cầu Pha Lê Tri Thức',
                reward: tierRewards.s1,
                done: s1,
                unlocked: true,
                headerClass: 'bg-teal-700',
                borderClass: 'border-teal-500',
                btnClass: 'bg-teal-600 text-white hover:bg-teal-500',
              },
              {
                num: 2 as const,
                name: 'Ải 2 • ⚡ Hành Lang Chớp Nhoáng',
                desc: '18 câu trộn Trắc nghiệm + Đúng/Sai trong 3 phút (Combo +5s) — Bứt tốc Hành Lang Chớp Nhoáng',
                reward: tierRewards.s2,
                done: s2,
                unlocked: s1,
                headerClass: 'bg-amber-600',
                borderClass: 'border-amber-500',
                btnClass: 'bg-amber-500 text-slate-950 hover:bg-amber-400',
              },
              {
                num: 3 as const,
                name: 'Ải 3 • 🗼 Tháp Ánh Sáng Thử Thách',
                desc: 'Leo 10 tầng Tháp Ánh Sáng trong 3 phút với 3–4 tim → Đoạt Chìa khóa Trùm Cuối',
                reward: tierRewards.s3,
                done: s3,
                unlocked: s2,
                headerClass: 'bg-sky-700',
                borderClass: 'border-sky-500',
                btnClass: 'bg-sky-600 text-white hover:bg-sky-500',
              },
              {
                num: 4 as const,
                name: 'Ải 4 • ⚔️ Đấu Trường Trùm Cuối',
                desc: '12 câu Sân khấu 3D tổng hợp 3 dạng (3 phút) — Hạ gục Trùm Cuối Chương!',
                reward: tierRewards.s4,
                done: s4,
                unlocked: s3,
                headerClass: 'bg-rose-700',
                borderClass: 'border-rose-500',
                btnClass: 'bg-rose-600 text-white hover:bg-rose-500',
              },
            ];

            return (
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
                {/* LEFT STICKY COLUMN: EDITORIAL CHAPTER RAIL + COLLAPSIBLE REWARDS DRAWER + WEEKLY TOURNAMENT */}
                <aside className="min-w-0 space-y-4 lg:sticky lg:top-20 lg:col-span-4 xl:col-span-3">
                  {/* 1. TEAL GLASS CHAPTER SELECTOR RAIL */}
                  <div className="teal-glass-card overflow-hidden rounded-2xl">
                    <div aria-hidden="true" className={`h-1.5 w-full ${GAME_GRADE_TOPBAR[selectedGrade] || 'bg-gradient-to-r from-sky-500 to-blue-600'}`} />
                    <div className="p-4">
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <div className="min-w-0 flex-1">
                        <div className="text-[10px] font-black uppercase tracking-wider text-[#9F1239] dark:text-rose-400">
                          Chiến Dịch Toán {selectedGrade}
                        </div>
                        <h3 className="font-display truncate text-sm font-extrabold tracking-tight text-foreground dark:text-white">
                          Chọn Chương ({gradeStages.length})
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => setGuideOpen(true)}
                        className="btn-vibrant-amber inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-black"
                      >
                        <BookOpen className="h-3 w-3" /> Luật 4 Ải
                      </button>
                    </div>

                    <div className="grid max-h-[260px] grid-cols-1 gap-2 overflow-y-auto pr-1 sm:grid-cols-2 lg:max-h-[380px] lg:grid-cols-1">
                      {gradeStages.map((st, idx) => {
                        const p = campaignByChapter.get(st.chapter_id);
                        const cnt = [p?.stage1_done, p?.stage2_done, p?.stage3_done, p?.stage4_done].filter(Boolean).length;
                        const active = st.chapter_id === activeCampaignChapter.chapter_id;
                        return (
                          <button
                            key={st.chapter_id}
                            type="button"
                            onClick={() => {
                              setSelectedCampaignChapterId(st.chapter_id);
                              setSelectedTier(1);
                            }}
                            className={`flex min-w-0 w-full items-center gap-2.5 rounded-xl border p-2.5 text-left transition-all ${
                              active
                                ? `border-transparent ${GAME_GRADE_GRADIENT[selectedGrade] || 'bg-gradient-to-r from-sky-600 to-blue-600 text-white shadow-md'}`
                                : 'border-slate-200 bg-slate-50/70 text-foreground hover:border-primary/60 hover:bg-white dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-200 dark:hover:bg-slate-800'
                            }`}
                          >
                            <span
                              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-display text-[11px] font-black ${
                                active
                                  ? 'bg-white/25 text-white'
                                  : cnt === 4
                                    ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                                    : 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200'
                              }`}
                            >
                              {cnt === 4 ? '🏅' : String(idx + 1).padStart(2, '0')}
                            </span>
                            <div className="min-w-0 flex-1">
                              <div className="truncate text-xs font-extrabold">{st.chapter_title}</div>
                              <div className="mt-1 flex items-center gap-1.5">
                                <div className={`h-1.5 flex-1 overflow-hidden rounded-full ${active ? 'bg-white/25' : 'bg-slate-200 dark:bg-slate-700'}`}>
                                  <div
                                    className={`h-full rounded-full transition-all ${
                                      active ? 'bg-white' : 'bg-gradient-to-r from-emerald-500 to-teal-500'
                                    }`}
                                    style={{ width: `${(cnt / 4) * 100}%` }}
                                  />
                                </div>
                                <span
                                  className={`shrink-0 text-[10px] font-extrabold tabular-nums ${
                                    active ? 'text-white/95' : 'text-muted-foreground'
                                  }`}
                                >
                                  {cnt}/4 {p?.crown_earned ? '👑' : ''}
                                </span>
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                    </div>
                  </div>

                  {/* 2. COLLAPSIBLE 7-DAY CHECK-IN & DAILY QUESTS DRAWER (.teal-glass-card) */}
                  <div className="teal-glass-card overflow-hidden rounded-2xl">
                    <div aria-hidden="true" className="h-1.5 w-full bg-gradient-to-r from-amber-500 to-orange-500" />
                    <button
                      type="button"
                      onClick={() => setRewardsDrawerOpen((open) => !open)}
                      aria-expanded={rewardsDrawerOpen}
                      className="flex w-full items-center justify-between gap-2 px-4 py-3.5 text-left transition hover:bg-amber-50/50 dark:hover:bg-slate-800/60"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="truncate text-xs font-black text-foreground dark:text-white">
                            🎁 Điểm danh 7 ngày &amp; Nhiệm vụ hôm nay
                          </span>
                        </div>
                        <div className="mt-0.5 text-[11px] font-semibold text-muted-foreground">
                          Chuỗi {hub?.wallet?.checkin_streak || 0}/7 ngày &bull;{' '}
                          {dailyQuests.filter((q) => todayClaimed.includes(q.id)).length}/{dailyQuests.length} nhiệm vụ
                        </div>
                      </div>
                      <div className="flex shrink-0 items-center gap-1.5">
                        {claimableRewardsCount > 0 && (
                          <span className="relative inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-2 py-0.5 text-[10px] font-black text-white">
                            <span className="h-1.5 w-1.5 animate-ping rounded-full bg-white" />
                            {claimableRewardsCount}
                          </span>
                        )}
                        <ChevronDown
                          className={`h-4 w-4 text-amber-600 transition-transform duration-200 dark:text-amber-400 ${
                            rewardsDrawerOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </div>
                    </button>

                    {rewardsDrawerOpen && (
                      <div className="space-y-4 border-t border-slate-200 p-4 dark:border-slate-700">
                        {/* 7-Day Check-In */}
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] font-black uppercase tracking-wide text-amber-700 dark:text-amber-300">
                              Rương Điểm Danh 7 Ngày
                            </span>
                            <button
                              type="button"
                              disabled={checkingIn || Boolean(hub?.wallet?.checked_in_today)}
                              onClick={() => void handleCheckin()}
                              className={`shrink-0 rounded-xl px-3 py-1 text-[11px] font-black transition ${
                                hub?.wallet?.checked_in_today
                                  ? 'cursor-not-allowed bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                                  : 'btn-vibrant-amber'
                              }`}
                            >
                              {hub?.wallet?.checked_in_today
                                ? '✅ Đã nhận'
                                : checkingIn
                                  ? 'Đang nhận...'
                                  : 'Điểm danh +💎'}
                            </button>
                          </div>
                          {checkinMsg && (
                            <div className="rounded-xl bg-emerald-500/15 px-3 py-1.5 text-[11px] font-bold text-emerald-800 dark:text-emerald-200">
                              {checkinMsg}
                            </div>
                          )}
                          <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-7 lg:grid-cols-4">
                            {[5, 10, 15, 20, 25, 30, 60].map((dia, i) => {
                              const dayNum = i + 1;
                              const streak = hub?.wallet?.checkin_streak || 0;
                              const done = dayNum <= streak;
                              return (
                                <div
                                  key={dayNum}
                                  className={`flex flex-col items-center justify-center rounded-xl border px-1 py-1.5 text-center ${
                                    done
                                      ? 'border-emerald-500/50 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200'
                                      : dayNum === 7
                                        ? 'border-amber-400 bg-amber-50 text-amber-900 dark:bg-amber-950/50 dark:text-amber-200'
                                        : 'border-slate-200 bg-slate-50 text-foreground dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                                  }`}
                                >
                                  <span className="text-[9px] font-bold opacity-80">N{dayNum}</span>
                                  <span className="text-xs font-black">{dayNum === 7 ? '👑' : done ? '✅' : '💎'}</span>
                                  <span className="text-[10px] font-extrabold">+{dia}</span>
                                </div>
                              );
                            })}
                          </div>
                        </div>

                        {/* Daily Quests */}
                        <div className="space-y-2 border-t border-slate-200 pt-3 dark:border-slate-700">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] font-black uppercase tracking-wide text-primary">
                              Nhiệm vụ hôm nay
                            </span>
                            <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-extrabold text-amber-900 dark:bg-amber-950/70 dark:text-amber-200">
                              <Flame className="h-3 w-3" /> {hub?.wallet?.daily_streak || 0} ngày
                            </span>
                          </div>
                          <div className="space-y-2">
                            {dailyQuests.map((q) => {
                              const claimed = todayClaimed.includes(q.id);
                              return (
                                <div
                                  key={q.id}
                                  className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-800/70"
                                >
                                  <div className="min-w-0 flex-1">
                                    <div className="truncate text-[11px] font-extrabold text-foreground dark:text-white">{q.title}</div>
                                    <div className="truncate text-[10px] font-medium text-muted-foreground">{q.desc}</div>
                                  </div>
                                  <button
                                    type="button"
                                    disabled={claimed || !q.done || claimingQuest === q.id}
                                    onClick={() => void handleClaimDailyQuest(q.id)}
                                    className={`shrink-0 rounded-lg px-2.5 py-1 text-[10px] font-black transition ${
                                      claimed
                                        ? 'bg-emerald-600 text-white'
                                        : q.done
                                          ? 'editorial-btn-primary'
                                          : 'bg-slate-200 text-slate-500 dark:bg-slate-700 dark:text-slate-400'
                                    }`}
                                  >
                                    {claimed ? '✓ Xong' : `+${q.reward}💎`}
                                  </button>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* 3. COMPACT WEEKLY TOURNAMENT 1.5x BADGE */}
                  {hub?.weeklyChapterId && hub?.weeklyChapterTitle && (
                    <div className="rounded-2xl border border-slate-700/80 bg-slate-900 p-4 text-white shadow-md dark:bg-slate-950">
                      <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-wider text-amber-300">
                        <span>🏆 Giải Đấu Tuần</span>
                        <span className="rounded-full bg-amber-400 px-2 py-0.5 text-[9px] font-black text-slate-950">
                          x1.5 💎
                        </span>
                      </div>
                      <div className="mt-1.5 text-xs font-extrabold leading-snug text-white">
                        Toán {hub.weeklyGrade} — {hub.weeklyChapterTitle}
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedGrade(hub.weeklyGrade || 9);
                          setSelectedCampaignChapterId(hub.weeklyChapterId || '');
                        }}
                        className="mt-3 inline-flex w-full items-center justify-center rounded-xl bg-amber-400 px-3 py-2 text-xs font-black text-slate-950 shadow transition hover:bg-amber-300"
                      >
                        Vào Giải Đấu Tuần →
                      </button>
                    </div>
                  )}
                </aside>

                {/* RIGHT MAIN COMMAND ARENA */}
                <div className="min-w-0 space-y-5 lg:col-span-8 xl:col-span-9">
                  {/* Chapter Arena Header + 3 Neon Tier Cards */}
                  <div className="overflow-hidden rounded-[1.75rem] border border-cyan-400/35 bg-gradient-to-br from-[#072430] via-[#0F2C4D] to-[#2B1136] text-white shadow-[0_22px_52px_-18px_rgba(15,23,42,0.7)]">
                    <div className="relative p-4 sm:p-5">
                      <div aria-hidden="true" className="math-grid-bg pointer-events-none absolute inset-0 opacity-40" />
                      <div className="relative space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-full bg-amber-400 px-3 py-0.5 text-[10px] font-black uppercase tracking-wider text-slate-950">
                              {lore.realm} • 4 Ải Liên Hoàn
                            </span>
                            <span className="rounded-full bg-white/15 px-3 py-0.5 text-[11px] font-extrabold text-cyan-200">
                              Tiến độ: {completedCount}/4 Ải {s4 ? '🏅' : ''} {crownEarned ? '👑' : ''}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => void openChapterRanking(activeCampaignChapter)}
                            className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-slate-950/60 px-3 py-1 text-[11px] font-extrabold text-amber-200 transition hover:border-amber-300/60 hover:bg-slate-900"
                          >
                            <Award className="h-3.5 w-3.5 text-amber-400" />
                            BXH Chương
                          </button>
                        </div>

                        <div>
                          <h2 className="font-display text-lg font-black leading-snug text-white sm:text-xl">
                            {activeCampaignChapter.chapter_title}
                          </h2>
                          <p className="mt-1 text-xs font-semibold text-amber-200/95">
                            {lore.bossEmoji} Trùm Cuối: <strong>{lore.bossName}</strong> — “{lore.taunt}”
                          </p>
                        </div>

                        {/* 3 Gaming Arena Neon Tier Cards */}
                        <div className="grid grid-cols-1 gap-3.5 pt-0.5 sm:grid-cols-3">
                          {[
                            {
                              t: 1 as const,
                              icon: '🌱',
                              title: 'Tân Binh',
                              subtitle: 'Câu Dễ • Mở sẵn',
                              multiplier: 'Điểm BXH x1',
                              unlocked: true,
                              hint: 'Đã mở sẵn',
                              idleBorder:
                                'border-emerald-400/55 hover:border-emerald-300 hover:shadow-[0_0_24px_-4px_rgba(16,185,129,0.65)]',
                              activeRing:
                                'border-emerald-300 ring-2 ring-emerald-400/80 shadow-[0_0_30px_-4px_rgba(16,185,129,0.75)]',
                              iconBox: 'bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/50',
                              barGradient: 'from-emerald-400 via-teal-300 to-cyan-400',
                              multPill: 'border-emerald-400/50 bg-emerald-500/20 text-emerald-200',
                              activePill: 'bg-emerald-400 text-slate-950',
                            },
                            {
                              t: 2 as const,
                              icon: '⚡',
                              title: 'Cao Thủ',
                              subtitle: 'Câu Trung bình • Hạ Boss Tân Binh',
                              multiplier: 'Điểm BXH x1.5',
                              unlocked: tierUnlocked >= 2,
                              hint: 'Hạ Boss Ải 4 Tân Binh để mở',
                              idleBorder:
                                'border-amber-400/55 hover:border-amber-300 hover:shadow-[0_0_24px_-4px_rgba(245,158,11,0.65)]',
                              activeRing:
                                'border-amber-300 ring-2 ring-amber-400/80 shadow-[0_0_30px_-4px_rgba(245,158,11,0.75)]',
                              iconBox: 'bg-amber-500/20 text-amber-300 ring-1 ring-amber-400/50',
                              barGradient: 'from-amber-400 via-orange-400 to-yellow-300',
                              multPill: 'border-amber-400/50 bg-amber-500/20 text-amber-200',
                              activePill: 'bg-amber-400 text-slate-950',
                            },
                            {
                              t: 3 as const,
                              icon: '🔥',
                              title: 'Huyền Thoại',
                              subtitle: 'Câu Khó • Hạ Boss Cao Thủ',
                              multiplier: 'Điểm BXH x2.5 + 👑',
                              unlocked: tierUnlocked >= 3,
                              hint: 'Hạ Boss Ải 4 Cao Thủ để mở',
                              idleBorder:
                                'border-fuchsia-400/55 hover:border-fuchsia-300 hover:shadow-[0_0_24px_-4px_rgba(217,70,239,0.65)]',
                              activeRing:
                                'border-fuchsia-300 ring-2 ring-fuchsia-400/80 shadow-[0_0_30px_-4px_rgba(217,70,239,0.8)]',
                              iconBox: 'bg-fuchsia-500/20 text-fuchsia-300 ring-1 ring-fuchsia-400/50',
                              barGradient: 'from-fuchsia-400 via-violet-400 to-pink-400',
                              multPill: 'border-fuchsia-400/50 bg-fuchsia-500/20 text-fuchsia-200',
                              activePill: 'bg-fuchsia-400 text-slate-950',
                            },
                          ].map((item) => {
                            const isActive = item.unlocked && effectiveTier === item.t;
                            const doneCount = getTierDoneCount(prog, item.t);
                            const { rankedCount, tierRankedPts } = getTierRankedStats(item.t);
                            return (
                              <button
                                key={item.t}
                                type="button"
                                disabled={!item.unlocked}
                                title={item.unlocked ? `Chọn ${item.title}` : item.hint}
                                onClick={() => setSelectedTier(item.t)}
                                className={`flex min-w-0 flex-col justify-between gap-3 rounded-2xl border-2 bg-slate-950/90 p-4 text-left transition-all duration-200 ${
                                  !item.unlocked
                                    ? 'cursor-not-allowed border-violet-400/55 text-slate-200 shadow-[0_0_18px_-6px_rgba(139,92,246,0.55)]'
                                    : isActive
                                      ? `${item.activeRing} text-white`
                                      : `${item.idleBorder} text-white hover:-translate-y-0.5`
                                }`}
                              >
                                <div className="space-y-2">
                                  <div className="flex items-start justify-between gap-2">
                                    <div className="flex min-w-0 items-center gap-2">
                                      <span
                                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-base ${
                                          !item.unlocked
                                            ? 'bg-violet-500/20 text-violet-200 ring-1 ring-violet-400/50'
                                            : item.iconBox
                                        }`}
                                      >
                                        {item.icon}
                                      </span>
                                      <span className="truncate font-display text-sm font-black leading-tight text-white">
                                        {item.title}
                                      </span>
                                    </div>
                                    {!item.unlocked ? (
                                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-violet-400/60 bg-violet-500/25 px-2 py-0.5 text-[10px] font-black text-violet-100">
                                        <Lock className="h-2.5 w-2.5 text-amber-300" />
                                        Khóa
                                      </span>
                                    ) : isActive ? (
                                      <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${item.activePill}`}>
                                        Đang chọn
                                      </span>
                                    ) : (
                                      <span className="shrink-0 rounded-full border border-white/25 bg-white/10 px-2 py-0.5 text-[10px] font-bold text-slate-100">
                                        Đã mở
                                      </span>
                                    )}
                                  </div>

                                  <p className={`text-[11px] font-semibold leading-snug ${!item.unlocked ? 'text-slate-300' : 'text-slate-200'}`}>
                                    {item.subtitle}
                                  </p>

                                  {/* Per-tier neon progress bar */}
                                  <div className="space-y-1">
                                    <div className="flex items-center justify-between text-[10px] font-extrabold">
                                      <span className="text-slate-300">Tiến độ bậc</span>
                                      <span className="tabular-nums text-white">{doneCount}/4 Ải</span>
                                    </div>
                                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800 ring-1 ring-white/10">
                                      <div
                                        className={`h-full rounded-full bg-gradient-to-r transition-all duration-300 ${item.barGradient}`}
                                        style={{ width: `${(doneCount / 4) * 100}%` }}
                                      />
                                    </div>
                                  </div>
                                </div>

                                <div className="space-y-1.5 pt-0.5">
                                  <div className="flex flex-wrap items-center gap-1.5">
                                    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-black ${item.multPill}`}>
                                      {item.multiplier}
                                    </span>
                                    {rankedCount < 4 && tierRankedPts > 0 && (
                                      <span className="inline-flex items-center rounded-full border border-amber-400/50 bg-amber-500/20 px-2 py-0.5 text-[10px] font-black text-amber-200">
                                        +{tierRankedPts} điểm BXH
                                      </span>
                                    )}
                                  </div>

                                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                                    {rankedCount >= 4 ? (
                                      <span className="inline-flex items-center rounded-full border border-emerald-400/60 bg-emerald-500/20 px-2.5 py-0.5 text-[10px] font-black text-emerald-200">
                                        🏆 Đã chốt BXH • +{tierRankedPts} đ
                                      </span>
                                    ) : (
                                      <span className="inline-flex items-center rounded-full border border-cyan-400/55 bg-cyan-500/15 px-2.5 py-0.5 text-[10px] font-extrabold text-cyan-200">
                                        🎯 Còn {4 - rankedCount}/4 lượt BXH
                                      </span>
                                    )}
                                  </div>

                                  {!item.unlocked && (
                                    <div className="inline-flex items-center gap-1 text-[10px] font-semibold text-amber-200">
                                      <Lock className="h-2.5 w-2.5 shrink-0 text-amber-300" />
                                      <span>{item.hint}</span>
                                    </div>
                                  )}
                                </div>
                              </button>
                            );
                          })}
                        </div>

                        {/* Secret Quests Chips */}
                        <div className="flex flex-wrap items-center gap-1.5 border-t border-white/15 pt-3">
                          {secretQuests.map((sq) => (
                            <span
                              key={sq.id}
                              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold ${
                                sq.done
                                  ? 'bg-emerald-400/25 text-emerald-200 ring-1 ring-emerald-400/40'
                                  : 'bg-black/25 text-white/85 ring-1 ring-white/15'
                              }`}
                            >
                              {sq.done ? '✅' : '🎁'} {sq.title} (+{sq.reward}💎)
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* COMPACT SINGLE-ROW 3-HERO RPG CLASS STRIP (DIRECTLY ABOVE 3D SAGA MAP) */}
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {RPG_HERO_ORDER.map((cls) => {
                      const hero = RPG_HEROES[cls];
                      const isSelected = selectedHeroClass === cls;
                      const portraitSrc =
                        cls === 'mage'
                          ? '/images/game3d/hero-mage-3d.jpg'
                          : cls === 'ranger'
                            ? '/images/game3d/hero-ranger-3d.jpg'
                            : '/images/game3d/hero-knight-3d.jpg';
                      return (
                        <button
                          key={cls}
                          type="button"
                          onClick={() => handleSelectHeroClass(cls)}
                          aria-pressed={isSelected}
                          className={`group flex min-w-0 items-center gap-3 rounded-2xl border bg-gradient-to-r px-3 py-2.5 text-left text-white transition-all duration-200 hover:-translate-y-0.5 ${hero.accentGradient} ${
                            isSelected
                              ? `${hero.activeBorderClass} bg-slate-950/90`
                              : 'border-white/15 bg-slate-950/80 opacity-85 hover:border-white/35 hover:opacity-100'
                          }`}
                        >
                          <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-slate-950/80 ring-2 ring-white/25 shadow-md">
                            <img
                              src={portraitSrc}
                              alt={hero.shortName}
                              loading="eager"
                              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                            />
                            <span
                              aria-hidden="true"
                              className="absolute bottom-0.5 right-0.5 flex h-5 w-5 items-center justify-center rounded-md bg-slate-950/85 text-[11px] ring-1 ring-white/25"
                            >
                              {hero.icon}
                            </span>
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-1.5">
                              <span className="truncate font-display text-xs font-black text-white sm:text-sm">
                                {hero.shortName}
                              </span>
                              {isSelected && (
                                <span className="shrink-0 rounded-full bg-white/20 px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-white">
                                  Active
                                </span>
                              )}
                            </div>
                            <p className="mt-0.5 truncate text-[11px] font-semibold text-slate-200">
                              {hero.passiveShort}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* INTERACTIVE 3D CAMPAIGN SAGA WORLD MAP */}
                  <GameSagaMap3D
                    chapterTitle={activeCampaignChapter.chapter_title}
                    tier={effectiveTier}
                    heroClass={selectedHeroClass}
                    bossName={lore.bossName}
                    stages={campaignStages.map((st) => ({
                      stageNum: st.num,
                      title: st.name,
                      done: st.done,
                      unlocked: st.unlocked,
                    }))}
                    onSelectStage={(stageNum) => {
                      if (!loadingRound) {
                        void startCampaignStage(activeCampaignChapter.chapter_id, stageNum, effectiveTier);
                      }
                    }}
                  />

                  {/* CRISP 2x2 GRID OF 4 UNIFIED RPG STAGE CARDS */}
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {campaignStages.map((st) => {
                      const stageRanked = rankedAttemptMap.get(
                        `${activeCampaignChapter.chapter_id}::${st.num}::${effectiveTier}`
                      );
                      const stageAccent =
                        st.num === 1
                          ? 'border-teal-400/50 hover:border-teal-300 hover:shadow-[0_0_26px_-6px_rgba(45,212,191,0.55)]'
                          : st.num === 2
                            ? 'border-amber-400/50 hover:border-amber-300 hover:shadow-[0_0_26px_-6px_rgba(251,191,36,0.55)]'
                            : st.num === 3
                              ? 'border-sky-400/50 hover:border-sky-300 hover:shadow-[0_0_26px_-6px_rgba(56,189,248,0.55)]'
                              : 'border-rose-400/55 hover:border-rose-300 hover:shadow-[0_0_28px_-6px_rgba(251,113,133,0.6)]';

                      return (
                        <div
                          key={st.num}
                          className={`relative flex min-w-0 flex-col justify-between gap-4 rounded-[1.5rem] border bg-slate-950/92 p-4 text-white transition-all duration-200 sm:p-5 ${
                            st.unlocked ? stageAccent : 'border-white/15 opacity-75'
                          }`}
                        >
                          <div className="space-y-3">
                            {/* Stage Node + Status Pill */}
                            <div className="flex items-start justify-between gap-2.5">
                              <div className="flex min-w-0 items-center gap-2.5">
                                <div
                                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border font-display text-sm font-black shadow-md ${
                                    st.done
                                      ? 'border-emerald-300 bg-emerald-500 text-white'
                                      : st.unlocked
                                        ? 'border-amber-200 bg-gradient-to-br from-amber-400 to-orange-500 text-slate-950'
                                        : 'border-white/15 bg-slate-800 text-slate-400'
                                  }`}
                                >
                                  {st.done ? '✓' : st.num === 4 ? '👑' : st.num}
                                </div>
                                <h3 className="font-display text-sm font-black leading-snug text-white sm:text-[15px]">
                                  {st.name}
                                </h3>
                              </div>
                              <span
                                className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-black uppercase text-white ${
                                  st.unlocked ? st.headerClass : 'bg-slate-700 text-slate-200'
                                }`}
                              >
                                {st.done ? '✅ Đã vượt' : st.unlocked ? '🔓 Mở' : '🔒 Khóa'}
                              </span>
                            </div>

                            <p className="text-xs leading-relaxed text-slate-300">
                              {st.desc}
                            </p>

                            {/* Ranked Status + Hero Badge + Reward Pills */}
                            <div className="flex flex-wrap items-center gap-1.5">
                              {stageRanked ? (
                                <span className="inline-flex items-center rounded-full border border-emerald-400/60 bg-emerald-500/20 px-2.5 py-0.5 text-[10px] font-extrabold text-emerald-200">
                                  ✓ Đã chốt +{stageRanked.ranked_points} điểm BXH • Ôn tập
                                </span>
                              ) : (
                                <span className="inline-flex items-center rounded-full border border-cyan-400/70 bg-cyan-500/15 px-2.5 py-0.5 text-[10px] font-extrabold text-cyan-200 shadow-[0_0_12px_-3px_rgba(34,211,238,0.5)]">
                                  🎯 Còn 1 lượt tính điểm BXH
                                </span>
                              )}
                              <span
                                className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-extrabold ${RPG_HEROES[selectedHeroClass].badgeClass}`}
                              >
                                {RPG_HEROES[selectedHeroClass].icon} {RPG_HEROES[selectedHeroClass].shortName}
                              </span>
                              <span className="rounded-full border border-amber-400/45 bg-amber-500/15 px-2.5 py-0.5 text-[10px] font-extrabold text-amber-200">
                                {st.reward}
                              </span>
                            </div>
                          </div>

                          {/* Tactile 3D Vào Ải Button */}
                          <button
                            type="button"
                            disabled={!st.unlocked || loadingRound}
                            onClick={() => void startCampaignStage(activeCampaignChapter.chapter_id, st.num, effectiveTier)}
                            className={`inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl px-4 text-xs font-black transition-all duration-150 ${
                              st.unlocked
                                ? `${st.btnClass} shadow-[0_4px_0_rgba(0,0,0,0.45)] hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-none`
                                : 'cursor-not-allowed border border-white/10 bg-slate-800 text-slate-400'
                            }`}
                          >
                            {!st.unlocked ? (
                              <>
                                <Lock className="h-3.5 w-3.5" /> Qua Ải {st.num - 1} để mở
                              </>
                            ) : st.done ? (
                              <>
                                <RotateCcw className="h-3.5 w-3.5" /> Chơi lại • Vào Ải {st.num}
                              </>
                            ) : (
                              <>
                                <Play className="h-3.5 w-3.5" /> Vào Ải {st.num} ngay
                              </>
                            )}
                          </button>
                        </div>
                      );
                    })}
                  </div>

                  {/* COMPACT QUICK CHAPTER CHALLENGE BAR */}
                  {(() => {
                    const quickAttempt = attemptByChapter.get(activeCampaignChapter.chapter_id);
                    return (
                      <div className="teal-glass-card overflow-hidden rounded-2xl">
                        <div aria-hidden="true" className="h-1.5 w-full bg-gradient-to-r from-emerald-500 to-teal-500" />
                        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5">
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-full bg-emerald-700 px-2.5 py-0.5 text-[10px] font-black uppercase text-white">
                              ⚡ Thử thách nhanh Chương
                            </span>
                            <span className="font-display truncate text-xs font-extrabold tracking-tight text-foreground dark:text-white">
                              {activeCampaignChapter.chapter_title}
                            </span>
                          </div>
                          {quickAttempt ? (
                            <p className="mt-1 text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                              ✓ Đã chốt Lần 1: <strong>{quickAttempt.score}/100đ</strong> (+{quickAttempt.xp_earned} XP) &bull; Thứ tự #{quickAttempt.join_order}
                            </p>
                          ) : (
                            <p className="mt-1 text-[11px] text-muted-foreground">
                              Làm nhanh bộ câu hỏi trọng tâm chương để chốt điểm XP Lần 1 &amp; Thứ tự hoàn thành.
                            </p>
                          )}
                        </div>
                        {!quickAttempt ? (
                          <button
                            type="button"
                            disabled={loadingRound}
                            onClick={() => void startStageRound(activeCampaignChapter)}
                            className="btn-teal-primary inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold disabled:opacity-50"
                          >
                            <Trophy className="h-3.5 w-3.5" />
                            Chinh phục ngay • Tính XP
                          </button>
                        ) : (
                          <button
                            type="button"
                            disabled={loadingRound}
                            onClick={() => void startStageRound(activeCampaignChapter)}
                            className="btn-teal-glass inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold disabled:opacity-50"
                          >
                            <RotateCcw className="h-3.5 w-3.5" />
                            Chơi lại luyện tập (0 XP)
                          </button>
                        )}
                        </div>
                      </div>
                    );
                  })()}
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* TAB 2: VIBRANT LEADERBOARD & NAVY PODIUM */}
      {subTab === 'leaderboard' && (
        <div className="space-y-6">
          <div className="teal-glass-card flex flex-wrap items-center justify-between gap-3 rounded-2xl px-4 py-3.5">
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: 'ranked', label: '🏆 Top Điểm BXH', activeCls: 'bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-md shadow-amber-500/25' },
                  { id: 'xp', label: '⚡ Top Tổng XP', activeCls: 'bg-gradient-to-r from-sky-600 to-blue-600 text-white shadow-md shadow-sky-500/25' },
                  { id: 'blitz', label: '🔥 Top Siêu tốc 60s', activeCls: 'bg-gradient-to-r from-rose-500 to-orange-500 text-white shadow-md shadow-rose-500/25' },
                  { id: 'tower', label: '🏰 Top Leo Tháp', activeCls: 'bg-gradient-to-r from-violet-600 to-pink-600 text-white shadow-md shadow-violet-500/25' },
                ] as const
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setLbMetric(m.id)}
                  className={`rounded-xl px-3.5 py-1.5 text-xs transition ${
                    lbMetric === m.id
                      ? `${m.activeCls} font-bold`
                      : 'bg-slate-100 font-semibold text-slate-700 hover:bg-slate-200/80 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {[0, 6, 7, 8, 9].map((g) => {
                const activeCls =
                  g === 0
                    ? 'bg-gradient-to-r from-sky-600 to-indigo-600 text-white shadow-md'
                    : GAME_GRADE_GRADIENT[g] || 'bg-gradient-to-r from-sky-600 to-blue-600 text-white shadow-md';
                return (
                  <button
                    key={g}
                    type="button"
                    onClick={() => {
                      setLbGradeFilter(g);
                      void loadHub(true, g);
                    }}
                    className={`rounded-xl px-3 py-1.5 text-xs transition ${
                      lbGradeFilter === g
                        ? `${activeCls} font-bold`
                        : 'bg-slate-100 font-semibold text-slate-700 hover:bg-slate-200/80 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    {g === 0 ? 'Toàn trường' : `Khối Toán ${g}`}
                  </button>
                );
              })}
            </div>
          </div>

          {/* GAMING ARENA NEON TOP 1–2–3 PODIUM */}
          {topThree.length > 0 && (
            <div className="relative overflow-hidden rounded-[2rem] border-2 border-cyan-400/45 bg-gradient-to-b from-slate-950 via-[#0a132c] to-slate-950 p-5 text-white shadow-[0_24px_60px_-16px_rgba(6,182,212,0.45)] sm:p-7">
              <div aria-hidden="true" className="math-grid-bg pointer-events-none absolute inset-0 opacity-35" />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 left-1/2 h-56 w-80 -translate-x-1/2 rounded-full bg-amber-400/20 blur-3xl"
              />
              <div className="relative">
                <div className="mb-7 text-center">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/60 bg-amber-500/20 px-3.5 py-1 text-[11px] font-black uppercase tracking-wider text-amber-200 shadow-[0_0_16px_-4px_rgba(251,191,36,0.7)]">
                    👑 Bục Vinh Quang Đấu Trường Neon
                  </span>
                  <h2 className="font-display mt-2 text-xl font-black text-white sm:text-2xl">
                    Top 1–2–3 Xuất Sắc Nhất {lbGradeFilter === 0 ? 'Toàn Trường' : `Toán ${lbGradeFilter}`}
                  </h2>
                </div>

                <div className="grid grid-cols-1 items-end gap-4 sm:grid-cols-3 sm:gap-5">
                  {[
                    { user: topThree[1], slot: 2 as const, orderClass: 'order-2 sm:order-1' },
                    { user: topThree[0], slot: 1 as const, orderClass: 'order-1 sm:order-2' },
                    { user: topThree[2], slot: 3 as const, orderClass: 'order-3 sm:order-3' },
                  ].map(({ user: podiumUser, slot, orderClass }) => {
                    if (!podiumUser) return <div key={slot} className={`hidden sm:block ${orderClass}`} />;
                    const frame =
                      GAME_AVATAR_FRAMES.find((f) => f.id === podiumUser.avatar_frame) || GAME_AVATAR_FRAMES[0];
                    const pLevel = getGameLevelInfo(podiumUser.total_xp);
                    const pVip = GAME_VIP_TITLES.find((t) => t.id === podiumUser.vip_title);
                    const isFirst = slot === 1;
                    const isSecond = slot === 2;
                    const rankedVal = podiumUser.ranked_score || 0;

                    const cardStyle = isFirst
                      ? 'border-amber-300 bg-gradient-to-b from-amber-500/20 via-slate-900/95 to-slate-950 shadow-[0_0_38px_-4px_rgba(251,191,36,0.65)] sm:-mt-6 sm:pb-9'
                      : isSecond
                        ? 'border-cyan-300/80 bg-gradient-to-b from-cyan-500/15 via-slate-900/95 to-slate-950 shadow-[0_0_28px_-6px_rgba(34,211,238,0.55)] sm:pb-6'
                        : 'border-orange-400/80 bg-gradient-to-b from-orange-500/15 via-slate-900/95 to-slate-950 shadow-[0_0_28px_-6px_rgba(251,146,60,0.55)] sm:pb-5';

                    const rankPillStyle = isFirst
                      ? 'bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400 text-slate-950 shadow-[0_0_18px_-2px_rgba(251,191,36,0.85)]'
                      : isSecond
                        ? 'bg-gradient-to-r from-cyan-300 to-sky-300 text-slate-950 shadow-[0_0_14px_-2px_rgba(34,211,238,0.75)]'
                        : 'bg-gradient-to-r from-orange-400 to-amber-400 text-slate-950 shadow-[0_0_14px_-2px_rgba(251,146,60,0.75)]';

                    const scoreTextStyle = isFirst
                      ? 'border-amber-300/70 bg-amber-400/20 text-amber-200 shadow-[0_0_16px_-4px_rgba(251,191,36,0.7)]'
                      : isSecond
                        ? 'border-cyan-300/70 bg-cyan-400/15 text-cyan-200'
                        : 'border-orange-400/70 bg-orange-400/15 text-orange-200';

                    return (
                      <div
                        key={podiumUser.user_id}
                        className={`relative flex flex-col items-center rounded-[1.75rem] border-2 p-5 text-center transition-transform duration-200 hover:-translate-y-1 ${cardStyle} ${orderClass}`}
                      >
                        {isFirst && (
                          <div className="mb-1 text-2xl drop-shadow-[0_0_10px_rgba(251,191,36,0.95)]" aria-hidden="true">
                            👑
                          </div>
                        )}
                        <span className={`mb-3 inline-flex items-center gap-1 rounded-full px-3 py-0.5 text-[11px] font-black uppercase tracking-wider ${rankPillStyle}`}>
                          {isFirst ? '🥇 Hạng 1' : isSecond ? '🥈 Hạng 2' : '🥉 Hạng 3'}
                        </span>

                        <div className="flex items-end justify-center gap-2">
                          <div
                            className={`relative flex h-28 w-28 items-end justify-center overflow-hidden rounded-2xl border-2 bg-[#0B1020]/90 p-1 shadow-xl ${frame.ring}`}
                          >
                            <AnimeHero2DRig
                              wardrobe={podiumUser.wardrobe}
                              action="idle"
                              compact
                              className="h-24 w-20"
                            />
                            {!getSupercarImageSrc(podiumUser.wardrobe?.supercarId) &&
                              podiumUser.wardrobe?.petId &&
                              podiumUser.wardrobe.petId !== 'pet_none' && (
                                <div className="absolute bottom-1 right-1 h-9 w-9">
                                  <AnimePet2DRig petId={podiumUser.wardrobe.petId} className="h-full w-full" />
                                </div>
                              )}
                          </div>
                          {getSupercarImageSrc(podiumUser.wardrobe?.supercarId) && (
                            <div
                              title={getWardrobeItem(podiumUser.wardrobe?.supercarId || '')?.name || 'Siêu Xe 2D Anime'}
                              className="flex h-16 w-28 items-center justify-center rounded-2xl border-2 border-amber-400/75 bg-slate-950/90 p-1.5 shadow-[0_0_20px_rgba(251,191,36,0.45)]"
                            >
                              <img
                                src={getSupercarImageSrc(podiumUser.wardrobe?.supercarId)!}
                                alt="Siêu Xe 2D Anime"
                                className="max-h-full w-full object-contain"
                                loading="lazy"
                              />
                            </div>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => setInspectWarrior(podiumUser)}
                          className="font-display mt-3 max-w-full truncate text-sm font-black text-white underline decoration-cyan-400/50 underline-offset-2 hover:text-amber-300 sm:text-base"
                        >
                          {podiumUser.full_name}
                        </button>
                        <div className="mt-0.5 flex flex-wrap items-center justify-center gap-1.5 text-[11px] font-bold text-slate-300">
                          <span className="font-mono">{podiumUser.code}</span>
                          <span className="rounded bg-amber-400 px-1.5 py-0.5 text-[10px] font-black text-slate-950">
                            LV.{pLevel.level}
                          </span>
                        </div>
                        {pVip && (
                          <span className={`mt-1.5 inline-block rounded-full px-2.5 py-0.5 text-[10px] font-extrabold ${pVip.badgeClass}`}>
                            {pVip.name}
                          </span>
                        )}

                        {/* Bold Neon Tổng Điểm BXH */}
                        <div className={`mt-3 w-full rounded-2xl border px-3 py-2 ${scoreTextStyle}`}>
                          <div className="text-[10px] font-bold uppercase tracking-wider opacity-90">
                            Tổng Điểm BXH
                          </div>
                          <div className="font-display text-lg font-black tabular-nums">
                            🏆 {rankedVal.toLocaleString('vi-VN')} đ
                          </div>
                        </div>

                        <div className="mt-2.5 flex flex-wrap items-center justify-center gap-1.5 text-[11px] font-bold text-slate-200">
                          <span className="rounded-full bg-white/10 px-2.5 py-0.5 tabular-nums">
                            ⚡ {podiumUser.total_xp.toLocaleString('vi-VN')} XP
                          </span>
                          <span className="rounded-full bg-white/10 px-2.5 py-0.5 tabular-nums">
                            ⭐ {podiumUser.total_stars}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* RANK 4+ TEAL GLASS TABLE */}
          <div className="teal-glass-card rounded-2xl p-5">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-display text-base font-extrabold tracking-tight text-foreground dark:text-white">
                  Bảng Xếp Hạng Chiến Binh (Hạng 4+)
                </h3>
                <p className="text-xs text-muted-foreground">
                  Lượt 1 mỗi Ải theo từng bậc tính Điểm BXH chính thức; các lượt ôn tập cộng XP cày Level 1–100. Bấm vào tên bạn để xem Thẻ Chiến Binh.
                </p>
              </div>
              <span className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs font-extrabold text-foreground dark:border-slate-700 dark:bg-slate-800 dark:text-white">
                Tổng {sortedLeaderboard.length} chiến binh
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-black uppercase text-muted-foreground dark:border-slate-700">
                    <th className="py-3 pr-3">Hạng</th>
                    <th className="py-3 pr-3">Chiến binh</th>
                    <th className="py-3 pr-3">Danh hiệu</th>
                    <th className="py-3 pr-3 text-right">Điểm BXH</th>
                    <th className="py-3 pr-3 text-right">Tổng Sao ⭐</th>
                    <th className="py-3 text-right">
                      {lbMetric === 'blitz'
                        ? 'Kỷ lục 60s'
                        : lbMetric === 'tower'
                          ? 'Tầng cao nhất'
                          : 'Tổng XP'}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {sortedLeaderboard.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-8 text-center text-muted-foreground">
                        Chưa có học sinh nào hoàn thành chặng Đấu trường ở mục này. Hãy là người tiên phong!
                      </td>
                    </tr>
                  ) : restLeaderboard.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-6 text-center text-xs font-semibold text-muted-foreground">
                        Tất cả chiến binh hiện tại đang tỏa sáng trên Bục Vinh Quang Top 1–2–3 ở phía trên!
                      </td>
                    </tr>
                  ) : (
                    restLeaderboard.map((row) => {
                      const frame = GAME_AVATAR_FRAMES.find((f) => f.id === row.avatar_frame) || GAME_AVATAR_FRAMES[0];
                      const rowLevel = getGameLevelInfo(row.total_xp);
                      const isMe = row.isMe || row.user_id === hub?.student?.id;
                      return (
                        <tr
                          key={row.user_id}
                          className={
                            isMe
                              ? 'bg-primary/10 font-semibold'
                              : 'transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50'
                          }
                        >
                          <td className="py-3 pr-3 font-black tabular-nums text-primary">
                            #{row.rank}
                          </td>
                          <td className="py-3 pr-3">
                            <div className="flex items-center gap-2.5">
                              <div
                                className={`relative flex h-12 w-12 shrink-0 items-end justify-center overflow-hidden rounded-xl border-2 bg-[#0B1020]/90 ${frame.ring}`}
                              >
                                <AnimeHero2DRig
                                  wardrobe={row.wardrobe}
                                  action="idle"
                                  compact
                                  className="h-11 w-10"
                                />
                              </div>
                              {getSupercarImageSrc(row.wardrobe?.supercarId) && (
                                <div
                                  title={getWardrobeItem(row.wardrobe?.supercarId || '')?.name || 'Siêu Xe 2D Anime'}
                                  className="flex h-11 w-20 shrink-0 items-center justify-center rounded-xl border border-amber-400/70 bg-slate-950/90 px-1 shadow-sm"
                                >
                                  <img
                                    src={getSupercarImageSrc(row.wardrobe?.supercarId)!}
                                    alt="Siêu Xe 2D Anime"
                                    className="max-h-9 w-full object-contain"
                                    loading="lazy"
                                  />
                                </div>
                              )}
                              <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-1.5 font-bold text-foreground dark:text-white">
                                  <button
                                    type="button"
                                    onClick={() => setInspectWarrior(row)}
                                    className="text-left underline decoration-primary/40 underline-offset-2 hover:text-primary"
                                    title="Bấm xem Thẻ Chiến Binh & Tủ Bảo Vật"
                                  >
                                    {row.full_name}
                                  </button>
                                  <span className="rounded bg-amber-400 px-1.5 py-0.5 text-[10px] font-black text-slate-950">
                                    LV.{rowLevel.level}
                                  </span>
                                  {isMe && (
                                    <span className="rounded bg-primary px-1.5 py-0.5 text-[10px] font-black text-primary-foreground">
                                      Bạn
                                    </span>
                                  )}
                                </div>
                                <div className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
                                  <span className="font-mono">{row.code}</span>
                                  {row.vip_title && GAME_VIP_TITLES.find((t) => t.id === row.vip_title) && (
                                    <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${GAME_VIP_TITLES.find((t) => t.id === row.vip_title)!.badgeClass}`}>
                                      {GAME_VIP_TITLES.find((t) => t.id === row.vip_title)!.name}
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="py-3 pr-3">
                            <span className={`inline-block rounded-full bg-gradient-to-r px-2.5 py-0.5 text-[11px] font-bold text-white ${rowLevel.badgeGradient}`}>
                              {rowLevel.title}
                            </span>
                          </td>
                          <td className="py-3 pr-3 text-right font-black tabular-nums text-amber-600 dark:text-amber-300">
                            🏆 {(row.ranked_score || 0).toLocaleString('vi-VN')}
                          </td>
                          <td className="py-3 pr-3 text-right font-bold tabular-nums text-amber-600 dark:text-amber-400">
                            {row.total_stars} ⭐
                          </td>
                          <td className="py-3 text-right font-extrabold tabular-nums text-primary">
                            {lbMetric === 'blitz'
                              ? `${row.best_blitz_score || 0} điểm`
                              : lbMetric === 'tower'
                                ? `Tầng ${row.best_tower_floor || 0}`
                                : `${row.total_xp.toLocaleString('vi-VN')} XP`}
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

      {/* TAB 3: KHO BÁU ĐỔI THƯỞNG (VIBRANT RPG RARITY STUDIO) */}
      {subTab === 'shop' && (
        <div className="space-y-6">
          {/* 3.1. 12 KHUNG AVATAR */}
          <div className="teal-glass-card overflow-hidden rounded-2xl">
            <div aria-hidden="true" className="h-1.5 w-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-500" />
            <div className="p-5 sm:p-6">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
              <div className="min-w-0 flex-1">
                <h2 className="font-display text-lg font-extrabold tracking-tight text-foreground dark:text-white">
                  Kho Báu Đổi Khung Avatar (12 Khung • Từ 1.000 💎 Phát Hào Quang Lấp Lánh ✨)
                </h2>
                <p className="text-xs font-medium text-muted-foreground">
                  Mọi khung Avatar từ <strong>1.000 💎 đến 2.500 💎</strong> đều phát hiệu ứng hào quang &amp; ngôi sao lấp lánh xoay quanh khung trên toàn hệ thống!
                </p>
              </div>
              <div className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-violet-300 bg-violet-50 px-4 py-2 text-sm font-extrabold text-violet-900 dark:border-violet-700 dark:bg-violet-950/50 dark:text-violet-200">
                <Gem className="h-4 w-4 text-violet-600 dark:text-violet-300" /> Đang có: {myDiamonds} Kim cương • 🏅 {hub?.wallet?.chapter_medals || 0} Huy chương
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {GAME_AVATAR_FRAMES.map((frame) => {
                const unlocked = (hub?.wallet?.unlocked_frames || ['default']).includes(frame.id);
                const equipped = hub?.wallet?.avatar_frame === frame.id;
                const canAfford = myDiamonds >= frame.cost;
                const rarityLabel =
                  frame.cost >= 1000 ? '✨ TRUYỀN THUYẾT' : frame.cost >= 300 ? '💎 HIẾM' : 'CƠ BẢN';
                const rarityClass =
                  frame.cost >= 1000
                    ? 'bg-gradient-to-r from-amber-400 to-fuchsia-500 text-white shadow-sm'
                    : frame.cost >= 300
                      ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white'
                      : 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200';
                const frameBorder = equipped
                  ? 'border-emerald-500 bg-emerald-50/50 dark:border-emerald-400 dark:bg-emerald-950/30'
                  : frame.cost >= 1000
                    ? 'border-amber-300 bg-white dark:border-amber-700/80 dark:bg-slate-800/70'
                    : frame.cost >= 300
                      ? 'border-sky-300 bg-white dark:border-sky-700/80 dark:bg-slate-800/70'
                      : 'border-slate-200 bg-slate-50/70 dark:border-slate-700 dark:bg-slate-800/60';
                return (
                  <div
                    key={frame.id}
                    className={`relative flex flex-col justify-between rounded-2xl border-[1.5px] p-4 transition hover:-translate-y-0.5 ${frameBorder}`}
                  >
                    <div className="flex items-center justify-between gap-2 pb-2">
                      <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-black ${rarityClass}`}>
                        {rarityLabel}
                      </span>
                      <span className="text-xs font-extrabold text-violet-700 dark:text-violet-300">
                        {frame.cost === 0 ? 'Miễn phí' : `${frame.cost.toLocaleString('vi-VN')} 💎`}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 pt-1">
                      <SparkleAvatarBox emoji={frame.emoji} ring={frame.ring} sparkle={frame.sparkle} size="md" />
                      <div className="min-w-0">
                        <h3 className="truncate font-display text-sm font-extrabold text-foreground dark:text-white">{frame.name}</h3>
                        <p className="mt-0.5 text-[11px] font-medium text-muted-foreground">
                          {frame.sparkle ? 'Hào quang lấp lánh toàn web' : 'Khung hiển thị BXH & Hồ sơ'}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      disabled={equipped || buyingFrame === frame.id || (!unlocked && !canAfford)}
                      onClick={() => void handleEquipOrBuyFrame(frame.id)}
                      className={`mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-extrabold transition ${
                        equipped
                          ? 'bg-emerald-600 text-white'
                          : unlocked || canAfford
                            ? frame.cost >= 1000
                              ? 'btn-vibrant-amber'
                              : 'btn-vibrant-violet'
                            : 'bg-slate-200 text-slate-500 dark:bg-slate-700 dark:text-slate-400'
                      }`}
                    >
                      {equipped ? '✓ Đang dùng' : unlocked ? 'Trang bị ngay' : canAfford ? `Mở khóa (${frame.cost} 💎)` : `Cần thêm ${(frame.cost - myDiamonds).toLocaleString('vi-VN')} 💎`}
                    </button>
                  </div>
                );
              })}
            </div>
            </div>
          </div>

          {/* 3.2. LINH VẬT ĐỒNG HÀNH (PET COMPANION) */}
          <div className="teal-glass-card overflow-hidden rounded-2xl">
            <div aria-hidden="true" className="h-1.5 w-full bg-gradient-to-r from-sky-500 to-cyan-500" />
            <div className="p-5">
            <h3 className="font-display text-base font-extrabold tracking-tight text-foreground dark:text-white">
              🐾 Linh Vật Đồng Hành (Bay lơ lửng cạnh Khung Avatar của em!)
            </h3>
            <div className="mt-3.5 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
              {GAME_PETS.map((pet) => {
                const unlocked = (hub?.wallet?.unlocked_pets || []).includes(pet.id);
                const equipped = hub?.wallet?.active_pet === pet.id;
                const canAfford = myDiamonds >= pet.cost;
                return (
                  <div
                    key={pet.id}
                    className={`flex flex-col justify-between rounded-2xl border-[1.5px] p-4 ${
                      equipped
                        ? 'border-emerald-500 bg-emerald-50/50 dark:border-emerald-400 dark:bg-emerald-950/30'
                        : 'border-sky-200 bg-slate-50/70 dark:border-sky-800/70 dark:bg-slate-800/60'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-3">
                        <motion.span
                          animate={{ y: [0, -5, 0] }}
                          transition={{ duration: 1.8, repeat: Infinity }}
                          className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 text-2xl shadow-sm ring-2 ring-sky-400/70"
                        >
                          {pet.emoji}
                        </motion.span>
                        <div>
                          <div className="text-sm font-extrabold text-foreground dark:text-white">{pet.name}</div>
                          <div className="text-xs font-extrabold text-sky-600 dark:text-sky-400">
                            {pet.cost.toLocaleString('vi-VN')} 💎
                          </div>
                        </div>
                      </div>
                      <p className="mt-2 text-xs font-medium text-muted-foreground">{pet.desc}</p>
                    </div>
                    <button
                      type="button"
                      disabled={equipped || buyingPet === pet.id || (!unlocked && !canAfford)}
                      onClick={() => void handleBuyOrEquipPet(pet.id)}
                      className={`mt-3 w-full rounded-xl py-2 text-xs font-extrabold transition ${
                        equipped
                          ? 'bg-emerald-600 text-white'
                          : unlocked || canAfford
                            ? 'btn-vibrant-sky'
                            : 'bg-slate-200 text-slate-500 dark:bg-slate-700 dark:text-slate-400'
                      }`}
                    >
                      {equipped ? '✓ Đang đồng hành' : unlocked ? 'Chọn đồng hành' : `Triệu hồi (${pet.cost.toLocaleString('vi-VN')} 💎)`}
                    </button>
                  </div>
                );
              })}
            </div>
            </div>
          </div>

          {/* 3.3. 6 DANH HIỆU VIP GẮN TRÊN BẢNG VÀNG */}
          <div className="teal-glass-card overflow-hidden rounded-2xl">
            <div aria-hidden="true" className="h-1.5 w-full bg-gradient-to-r from-amber-500 to-orange-500" />
            <div className="p-5">
            <h3 className="font-display text-base font-extrabold tracking-tight text-foreground dark:text-white">
              👑 Danh Hiệu VIP Phát Sáng (6 Danh Hiệu • Hiển thị cạnh tên trên Bảng Vàng)
            </h3>
            <div className="mt-3.5 grid gap-3.5 md:grid-cols-3">
              {GAME_VIP_TITLES.map((t) => {
                const unlocked = (hub?.wallet?.unlocked_titles || []).includes(t.id);
                const equipped = hub?.wallet?.vip_title === t.id;
                const canAfford = myDiamonds >= t.cost;
                return (
                  <div
                    key={t.id}
                    className="flex flex-col justify-between rounded-2xl border border-amber-200 bg-slate-50/70 p-4 dark:border-amber-800/70 dark:bg-slate-800/60"
                  >
                    <div>
                      <span className={`inline-block rounded-full px-3 py-1 text-xs font-extrabold ${t.badgeClass}`}>
                        {t.name}
                      </span>
                      <div className="mt-2 text-xs font-bold text-amber-700 dark:text-amber-300">
                        Giá: {t.cost.toLocaleString('vi-VN')} 💎
                      </div>
                    </div>
                    <button
                      type="button"
                      disabled={equipped || buyingTitle === t.id || (!unlocked && !canAfford)}
                      onClick={() => void handleBuyOrEquipTitle(t.id)}
                      className={`mt-3 w-full rounded-xl py-2 text-xs font-extrabold transition ${
                        equipped
                          ? 'bg-emerald-600 text-white'
                          : unlocked || canAfford
                            ? 'btn-vibrant-amber'
                            : 'bg-slate-200 text-slate-500 dark:bg-slate-700 dark:text-slate-400'
                      }`}
                    >
                      {equipped ? '✓ Đang gắn danh hiệu' : unlocked ? 'Gắn danh hiệu' : `Mở khóa (${t.cost.toLocaleString('vi-VN')} 💎)`}
                    </button>
                  </div>
                );
              })}
            </div>
            </div>
          </div>

          {/* 3.4. GIAO DIỆN NỀN HỒ SƠ CAO CẤP (800 – 3.000 💎) */}
          <div className="teal-glass-card overflow-hidden rounded-2xl">
            <div aria-hidden="true" className="h-1.5 w-full bg-gradient-to-r from-cyan-500 to-indigo-600" />
            <div className="p-5">
            <h3 className="font-display text-base font-extrabold tracking-tight text-foreground dark:text-white">
              🎨 Giao Diện Nền Hồ Sơ Cao Cấp (0 – 3.000 💎 • Thay đổi trực tiếp Banner Hồ sơ của em!)
            </h3>
            <p className="mt-0.5 text-xs font-medium text-muted-foreground">
              Các nền từ <strong>1.200 💎 trở lên</strong> có hiệu ứng hào quang &amp; sao lấp lánh chạy trực tiếp trên thanh Hồ sơ!
            </p>
            <div className="mt-3.5 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {GAME_PROFILE_BANNERS.map((bn) => {
                const unlocked = (hub?.wallet?.unlocked_banners || ['default']).includes(bn.id);
                const equipped = (hub?.wallet?.active_banner || 'default') === bn.id;
                const canAfford = myDiamonds >= bn.cost;
                return (
                  <div
                    key={bn.id}
                    className={`flex flex-col justify-between overflow-hidden rounded-2xl border ${
                      equipped
                        ? 'border-emerald-500 ring-2 ring-emerald-500/30'
                        : 'border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    <div className={`relative p-4 text-white ${bn.bgClass}`}>
                      {bn.sparkle && (
                        <span className="absolute right-2.5 top-2.5 rounded-full bg-amber-400 px-2 py-0.5 text-[10px] font-black text-slate-950">
                          ✨ LẤP LÁNH
                        </span>
                      )}
                      <div className="pr-16 text-sm font-extrabold">{bn.name}</div>
                      <p className="mt-1 text-[11px] font-medium text-white/85">{bn.desc}</p>
                      <div className="mt-2 inline-block rounded-lg bg-black/35 px-2.5 py-0.5 text-xs font-extrabold text-sky-200">
                        {bn.cost === 0 ? 'Miễn phí' : `${bn.cost.toLocaleString('vi-VN')} 💎`}
                      </div>
                    </div>
                    <div className="bg-white p-3 dark:bg-slate-900">
                      <button
                        type="button"
                        disabled={equipped || buyingBanner === bn.id || (!unlocked && !canAfford)}
                        onClick={() => void handleBuyOrEquipBanner(bn.id)}
                        className={`w-full rounded-xl py-2 text-xs font-extrabold transition ${
                          equipped
                            ? 'bg-emerald-600 text-white'
                            : unlocked || canAfford
                              ? 'btn-vibrant-cosmic'
                              : 'bg-slate-200 text-slate-500 dark:bg-slate-700 dark:text-slate-400'
                        }`}
                      >
                        {equipped
                          ? '✓ Đang dùng nền này'
                          : unlocked
                            ? 'Áp dụng nền ngay'
                            : canAfford
                              ? `Mở khóa (${bn.cost.toLocaleString('vi-VN')} 💎)`
                              : `Cần thêm ${(bn.cost - myDiamonds).toLocaleString('vi-VN')} 💎`}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
            </div>
          </div>

          {/* 3.5. TỦ BẢO VẬT HUYỀN THOẠI TOÁN HỌC (1.000 – 3.500 💎) */}
          <div className="teal-glass-card overflow-hidden rounded-2xl">
            <div aria-hidden="true" className="h-1.5 w-full bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500" />
            <div className="p-5">
            <h3 className="font-display text-base font-extrabold tracking-tight text-foreground dark:text-white">
              🏆 Tủ Bảo Vật Huyền Thoại Toán Học (1.000 – 3.500 💎 • Biểu Tượng Đỉnh Cao Vinh Quang)
            </h3>
            <p className="mt-0.5 text-xs font-medium text-muted-foreground">
              Sở hữu vĩnh viễn các Bảo Vật tối thượng, cấp Mã Chứng Nhận riêng và trưng bày phát sáng trực tiếp trên Hồ sơ của em!
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {GAME_LEGENDARY_ARTIFACTS.map((art) => {
                const owned = ownedArtifactIds.has(art.id);
                const canAfford = myDiamonds >= art.cost;
                return (
                  <div
                    key={art.id}
                    className={`relative flex flex-col justify-between overflow-hidden rounded-2xl border-2 p-4 shadow-md ${art.cardClass}`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <motion.div
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                        className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-3xl shadow-inner ring-1 ring-white/25"
                      >
                        {art.emoji}
                      </motion.div>
                      <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-black tracking-wide ${art.badgeClass}`}>
                        ✨ {art.tier}
                      </span>
                    </div>

                    <div className="mt-3">
                      <div className="text-sm font-extrabold text-white">{art.name}</div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-200/90">{art.desc}</p>
                      <div className="mt-2 text-xs font-extrabold text-sky-300">
                        Giá chế tác: {art.cost.toLocaleString('vi-VN')} 💎
                      </div>
                    </div>

                    <button
                      type="button"
                      disabled={owned || !canAfford || redeemingReward === art.id}
                      onClick={() => void handleRedeemRealReward(art.id)}
                      className={`mt-4 w-full rounded-xl py-2.5 text-xs font-extrabold transition ${
                        owned
                          ? 'bg-emerald-500 text-slate-950'
                          : canAfford
                            ? 'btn-vibrant-amber'
                            : 'bg-white/10 text-slate-300'
                      }`}
                    >
                      {owned
                        ? '✓ Đã sở hữu trong Tủ Bảo Vật'
                        : canAfford
                          ? `Chế tác ngay (${art.cost.toLocaleString('vi-VN')} 💎)`
                          : `Cần thêm ${(art.cost - myDiamonds).toLocaleString('vi-VN')} 💎`}
                    </button>
                  </div>
                );
              })}
            </div>

            {(hub?.redemptions || []).length > 0 && (
              <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50/50 p-3.5 dark:border-amber-800/70 dark:bg-slate-800/60">
                <div className="mb-2 text-xs font-extrabold text-foreground dark:text-amber-200">
                  🏆 Bảo Vật Huyền Thoại em đã sở hữu ({(hub?.redemptions || []).length}):
                </div>
                <div className="flex flex-wrap gap-2">
                  {(hub?.redemptions || []).map((rd) => (
                    <span
                      key={rd.id}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-foreground dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                    >
                      <span>{rd.reward_name}</span>
                      <code className="rounded bg-amber-400 px-1.5 py-0.5 font-mono text-[11px] font-black text-slate-950">
                        {rd.voucher_code}
                      </code>
                    </span>
                  ))}
                </div>
              </div>
            )}
            </div>
          </div>
          {/* 3.6. PHÒNG TRUYỀN THỐNG HUY HIỆU */}
          <div className="teal-glass-card overflow-hidden rounded-2xl">
            <div aria-hidden="true" className="h-1.5 w-full bg-gradient-to-r from-emerald-500 to-teal-500" />
            <div className="p-5">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-extrabold tracking-tight text-foreground dark:text-white">
                  🏅 Phòng Truyền Thống Huy Hiệu ({(hub?.wallet?.unlocked_badges || []).length}/{GAME_BADGES.length})
                </h2>
                <p className="text-xs font-medium text-muted-foreground">
                  Chinh phục các chế độ chơi, chuỗi ngày và đánh bại Boss để mở khóa toàn bộ bộ sưu tập!
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {GAME_BADGES.map((badge) => {
                const unlocked = (hub?.wallet?.unlocked_badges || []).includes(badge.id);
                return (
                  <div
                    key={badge.id}
                    className={`flex items-start gap-3.5 rounded-2xl border p-4 transition ${
                      unlocked
                        ? 'border-emerald-500 bg-emerald-50/60 dark:border-emerald-400 dark:bg-emerald-950/40'
                        : 'border-slate-200 bg-slate-50/70 opacity-75 dark:border-slate-700 dark:bg-slate-800/60'
                    }`}
                  >
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-2xl shadow-xs ${
                        unlocked ? 'bg-white dark:bg-slate-900' : 'bg-slate-200 grayscale dark:bg-slate-800'
                      }`}
                    >
                      {badge.emoji}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <h3 className="text-sm font-extrabold text-foreground dark:text-white">{badge.name}</h3>
                        {unlocked && (
                          <span className="rounded-full bg-emerald-600 px-2 py-0.5 text-[10px] font-extrabold text-white">
                            Đã mở
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-xs font-medium text-muted-foreground">{badge.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
            </div>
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
      {/* PUBLIC WARRIOR PROFILE CARD MODAL */}
      {inspectWarrior && (() => {
        const wFrame = GAME_AVATAR_FRAMES.find((f) => f.id === inspectWarrior.avatar_frame) || GAME_AVATAR_FRAMES[0];
        const wPet = GAME_PETS.find((p) => p.id === inspectWarrior.active_pet);
        const wBanner = GAME_PROFILE_BANNERS.find((b) => b.id === inspectWarrior.active_banner) || GAME_PROFILE_BANNERS[0];
        const wLevel = getGameLevelInfo(inspectWarrior.total_xp);
        const wVip = GAME_VIP_TITLES.find((t) => t.id === inspectWarrior.vip_title);
        const wArts = GAME_LEGENDARY_ARTIFACTS.filter((a) => (inspectWarrior.owned_artifacts || []).includes(a.id));
        return (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm">
            <div className="w-full max-w-md overflow-hidden rounded-3xl border-2 border-amber-400/80 bg-white shadow-2xl dark:bg-[#162033]">
              <div className={`relative p-5 text-white ${wBanner.bgClass}`}>
                <button
                  type="button"
                  onClick={() => setInspectWarrior(null)}
                  className="absolute right-3 top-3 rounded-xl bg-black/30 p-1.5 text-white hover:bg-black/50"
                >
                  <X className="h-4 w-4" />
                </button>
                <div className="flex items-center gap-4">
                  <SparkleAvatarBox
                    emoji={wFrame.emoji}
                    ring={wFrame.ring}
                    sparkle={wFrame.sparkle}
                    petEmoji={wPet?.emoji}
                    size="lg"
                  />
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-lg font-extrabold">{inspectWarrior.full_name}</span>
                      <span className="rounded bg-amber-400 px-2 py-0.5 text-xs font-black text-slate-950">
                        LV.{wLevel.level}
                      </span>
                    </div>
                    <div className="mt-1 text-xs font-semibold text-white/85">
                      {inspectWarrior.code} • Hạng #{inspectWarrior.rank}
                    </div>
                    {wVip && (
                      <span className={`mt-1.5 inline-block rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${wVip.badgeClass}`}>
                        {wVip.name}
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <div className="space-y-3 p-5 text-xs">
                <div className="grid grid-cols-2 gap-2 text-center sm:grid-cols-4">
                  <div className="rounded-2xl bg-slate-100 p-2.5 dark:bg-[#1E293B]">
                    <div className="font-bold text-slate-500">Điểm BXH</div>
                    <div className="mt-0.5 text-sm font-black text-amber-500">🏆 {(inspectWarrior.ranked_score || 0).toLocaleString('vi-VN')}</div>
                  </div>
                  <div className="rounded-2xl bg-slate-100 p-2.5 dark:bg-[#1E293B]">
                    <div className="font-bold text-slate-500">Tổng XP</div>
                    <div className="mt-0.5 text-sm font-black text-amber-600">{inspectWarrior.total_xp}</div>
                  </div>
                  <div className="rounded-2xl bg-slate-100 p-2.5 dark:bg-[#1E293B]">
                    <div className="font-bold text-slate-500">Huy chương</div>
                    <div className="mt-0.5 text-sm font-black text-rose-500">{inspectWarrior.chapter_medals || 0} 🏅</div>
                  </div>
                  <div className="rounded-2xl bg-slate-100 p-2.5 dark:bg-[#1E293B]">
                    <div className="font-bold text-slate-500">Hạ Boss</div>
                    <div className="mt-0.5 text-sm font-black text-teal-600">{inspectWarrior.bosses_defeated || 0} 🐉</div>
                  </div>
                </div>
                <div className="rounded-2xl border border-amber-300/60 bg-amber-50/70 p-3 dark:border-amber-500/40 dark:bg-[#1E293B]">
                  <div className="mb-2 font-extrabold text-slate-900 dark:text-amber-300">
                    🏆 Tủ Bảo Vật Huyền Thoại ({wArts.length}/5):
                  </div>
                  {wArts.length === 0 ? (
                    <div className="text-slate-500 dark:text-slate-400">Chưa chế tác bảo vật huyền thoại nào.</div>
                  ) : (
                    <div className="flex flex-wrap gap-1.5">
                      {wArts.map((a) => (
                        <span key={a.id} className="inline-flex items-center gap-1 rounded-xl bg-slate-900 px-2.5 py-1 text-[11px] font-bold text-amber-200">
                          {a.emoji} {a.name}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* GAME GUIDE CODEX MODAL */}
      <GameGuideModal open={guideOpen} onClose={() => setGuideOpen(false)} />
    </div>
    </div>
  );
}
