import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Flame,
  Gem,
  Heart,
  Medal,
  Shield,
  Snowflake,
  Sparkles,
  Swords,
  X,
  Zap,
} from 'lucide-react';
import { apiRequest } from '../lib/api';
import { RichMathText } from './MathText';
import { GameVictoryCelebration } from './GameBattleStage';
import { GameStage3DCanvas } from './GameStage3DCanvas';
import type { StudentWardrobeState } from '@/lib/wardrobeCatalog';
import type { Stage3DAction } from './game3d/types';
import {
  RPG_HEROES,
  getSavedHeroClass,
  getStageRpgDialogue,
  type RpgHeroClass,
} from './game3d/rpgHero';

export interface CampaignPair {
  id: string;
  card_a: string;
  card_b: string;
}

export interface CampaignMixedItem {
  id: string;
  kind: 'mcq' | 'tf';
  grade: number;
  chapter_id: string;
  chapter_title: string;
  question_type: string;
  difficulty: string;
  stem: string;
  opt_a?: string;
  opt_b?: string;
  opt_c?: string;
  opt_d?: string;
  shown_statement?: string;
  is_true_statement?: boolean;
  correct_answer_text?: string;
  explanation?: string;
  image_url?: string | null;
  pattern_key?: string | null;
}

export interface CampaignStagePayload {
  ok: boolean;
  stageNum: 1 | 2 | 3 | 4;
  stageTitle?: string;
  tier?: 1 | 2 | 3;
  timeLimitSec?: number;
  grade: number;
  chapterId: string;
  chapterTitle: string;
  pairs?: CampaignPair[];
  items: CampaignMixedItem[];
}

interface CampaignCompleteRes {
  ok: boolean;
  passed: boolean;
  alreadyDone: boolean;
  stageNum: number;
  tier?: number;
  tierUnlocked?: number;
  xpEarned: number;
  diamondsEarned: number;
  isWeeklyBonus?: boolean;
  prevLevel?: number;
  newLevel?: number;
  leveledUp?: boolean;
  earnedNewMedal: boolean;
  earnedCrown?: boolean;
  stars?: number;
  newlyCompletedQuests?: { id: string; name?: string; title?: string; reward: number }[];
  totalMedals: number;
  unlockedNextStage: number | null;
  rankedPointsEarned?: number;
  isFirstRankedAttempt?: boolean;
  totalRankedScore?: number;
}

interface GameCampaignPlayerProps {
  payload: CampaignStagePayload;
  heroName: string;
  heroEmoji: string;
  heroRing: string;
  heroClass?: RpgHeroClass;
  wardrobe?: StudentWardrobeState | null;
  gradeNum?: number;
  diamonds: number;
  onDiamondsChange: (next: number) => void;
  onExit: () => void;
  onAdvanceStage: (chapterId: string, nextStageNum: 1 | 2 | 3 | 4, tier?: 1 | 2 | 3) => void;
  onNextStage?: (nextStageNum: 1 | 2 | 3 | 4) => void;
  onCompletedRefresh: () => void;
}

const STAGE_TITLES: Record<number, { title: string; badge: string; tone: string }> = {
  1: { title: 'Ải 1 • 🌉 Cầu Pha Lê Tri Thức (3 Phút)', badge: '8 cặp thẻ (2 đợt) + 8 Đúng/Sai', tone: 'bg-teal-600' },
  2: { title: 'Ải 2 • ⚡ Hành Lang Chớp Nhoáng (3 Phút)', badge: '18 câu trộn • Combo +5s', tone: 'bg-amber-600' },
  3: { title: 'Ải 3 • 🗼 Tháp Ánh Sáng Thử Thách (3 Phút)', badge: '10 Tầng tăng độ khó', tone: 'bg-sky-600' },
  4: { title: 'Ải 4 • ⚔️ Đấu Trường Trùm Cuối (3 Phút)', badge: '12 câu Sân khấu 3D Trùm Cuối', tone: 'bg-rose-600' },
};

const BOSS_NAMES_BY_GRADE: Record<number, string> = {
  6: 'Rồng Số Học (Toán 6)',
  7: 'Thiết Giáp Tỉ Lệ (Toán 7)',
  8: 'Phù Thủy Đa Thức (Toán 8)',
  9: 'Chúa Tể Viète (Toán 9)',
};

function getDifficultyMeta(difficulty?: string): { label: string; className: string } {
  const norm = String(difficulty || '')
    .trim()
    .toLowerCase();
  if (['easy', 'de', 'dễ', 'nhan_biet', 'nhận biết', 'nb', '1'].includes(norm)) {
    return {
      label: 'Dễ',
      className:
        'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-500/60 dark:bg-emerald-950/60 dark:text-emerald-200',
    };
  }
  if (['hard', 'kho', 'khó', 'van_dung', 'vận dụng', 'vd', 'vdc', '3'].includes(norm)) {
    return {
      label: 'Khó',
      className:
        'border-rose-300 bg-gradient-to-r from-rose-50 to-violet-50 text-rose-800 dark:border-rose-500/60 dark:from-rose-950/60 dark:to-violet-950/60 dark:text-rose-200',
    };
  }
  return {
    label: 'Trung bình',
    className:
      'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-500/60 dark:bg-amber-950/60 dark:text-amber-200',
  };
}

export function GameCampaignPlayer({
  payload,
  heroName,
  heroEmoji,
  heroRing,
  heroClass,
  wardrobe,
  gradeNum,
  diamonds,
  onDiamondsChange,
  onExit,
  onAdvanceStage,
  onNextStage,
  onCompletedRefresh,
}: GameCampaignPlayerProps) {
  const stageNum = payload.stageNum;
  const stageMeta = STAGE_TITLES[stageNum];
  const activeHeroClass: RpgHeroClass = heroClass ?? getSavedHeroClass();
  const heroConfig = RPG_HEROES[activeHeroClass];
  const maxHearts = activeHeroClass === 'knight' ? 4 : 3;
  const initialSeconds = (payload.timeLimitSec || 180) + (activeHeroClass === 'ranger' ? 20 : 0);
  const initialShields = activeHeroClass === 'knight' ? 2 : 1;

  // Stage 1 Matching Phase State
  const pairs = payload.pairs || [];
  const [phase, setPhase] = useState<'match' | 'quiz'>(stageNum === 1 && pairs.length > 0 ? 'match' : 'quiz');
  const [matchWave, setMatchWave] = useState(0);
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matchedPairIds, setMatchedPairIds] = useState<string[]>([]);
  const [wrongMatchFlash, setWrongMatchFlash] = useState(false);
  const [matchScore, setMatchScore] = useState(0);
  const [matchMistakes, setMatchMistakes] = useState(0);
  const [matchDeltaBadge, setMatchDeltaBadge] = useState<{
    id: number;
    type: 'gain' | 'penalty' | 'shield';
    text: string;
  } | null>(null);
  const matchBadgeTimerRef = useRef<number | null>(null);

  const waveSize = 4;
  const totalWaves = Math.max(1, Math.ceil(pairs.length / waveSize));
  const wavePairs = useMemo(
    () => pairs.slice(matchWave * waveSize, (matchWave + 1) * waveSize),
    [pairs, matchWave]
  );

  const shuffledRight = useMemo(() => {
    const arr = wavePairs.map((p) => ({ id: p.id, text: p.card_b }));
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }, [payload.chapterId, payload.stageNum, matchWave, wavePairs.length]);

  // Quiz & Combat State
  const items = payload.items || [];
  const [idx, setIdx] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [liveCombo, setLiveCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);
  const [hearts, setHearts] = useState(maxHearts);
  const [bossHp, setBossHp] = useState(100);
  const [shieldCharges, setShieldCharges] = useState(initialShields);
  const [dialogueDismissed, setDialogueDismissed] = useState(false);
  const [freezeCharges, setFreezeCharges] = useState(0);
  const [doubleCharges, setDoubleCharges] = useState(0);
  const [freezeSecondsLeft, setFreezeSecondsLeft] = useState(0);
  const [doubleDmgActive, setDoubleDmgActive] = useState(false);
  const [skillToast, setSkillToast] = useState<string | null>(null);
  const skillCycleIdxRef = useRef(0);
  const skillToastTimerRef = useRef<number | null>(null);
  const [stage3dEvent, setStage3dEvent] = useState<Stage3DAction>('idle');
  const [stage3dEventSeq, setStage3dEventSeq] = useState(0);
  const [stage3dDeltaText, setStage3dDeltaText] = useState<string | undefined>(undefined);
  const [eliminatedMap, setEliminatedMap] = useState<Record<string, string[]>>({});
  const [pickedAnswer, setPickedAnswer] = useState<string | null>(null);
  const [correctAnswerKey, setCorrectAnswerKey] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string; explanation?: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [lifelineBusy, setLifelineBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [result, setResult] = useState<CampaignCompleteRes | null>(null);
  const [zoomImageUrl, setZoomImageUrl] = useState<string | null>(null);

  const startedAtRef = useRef(Date.now());
  const finishedRef = useRef(false);
  const handleAnswerRef = useRef<(answerVal: string) => Promise<void>>(async () => {});

  // Reset cleanly when payload changes (advancing to next stage!)
  useEffect(() => {
    setPhase(payload.stageNum === 1 && (payload.pairs || []).length > 0 ? 'match' : 'quiz');
    setMatchWave(0);
    setSelectedLeft(null);
    setMatchedPairIds([]);
    setWrongMatchFlash(false);
    setMatchScore(0);
    setMatchMistakes(0);
    setMatchDeltaBadge(null);
    if (matchBadgeTimerRef.current !== null) {
      window.clearTimeout(matchBadgeTimerRef.current);
      matchBadgeTimerRef.current = null;
    }
    setIdx(0);
    setCorrectCount(0);
    setLiveCombo(0);
    setMaxCombo(0);
    setSecondsLeft((payload.timeLimitSec || 180) + (activeHeroClass === 'ranger' ? 20 : 0));
    setHearts(activeHeroClass === 'knight' ? 4 : 3);
    setBossHp(100);
    setShieldCharges(activeHeroClass === 'knight' ? 2 : 1);
    setDialogueDismissed(false);
    setFreezeCharges(0);
    setDoubleCharges(0);
    setFreezeSecondsLeft(0);
    setDoubleDmgActive(false);
    skillCycleIdxRef.current = 0;
    setSkillToast(null);
    if (skillToastTimerRef.current !== null) {
      window.clearTimeout(skillToastTimerRef.current);
      skillToastTimerRef.current = null;
    }
    setStage3dEvent('idle');
    setStage3dEventSeq(0);
    setStage3dDeltaText(undefined);
    setEliminatedMap({});
    setPickedAnswer(null);
    setCorrectAnswerKey(null);
    setFeedback(null);
    setBusy(false);
    setErrorMsg('');
    setResult(null);
    setZoomImageUrl(null);
    startedAtRef.current = Date.now();
    finishedRef.current = false;
  }, [payload, payload.chapterId, payload.stageNum, activeHeroClass]);

  useEffect(() => {
    setZoomImageUrl(null);
    setPickedAnswer(null);
    setCorrectAnswerKey(null);
  }, [idx, phase, payload, result]);

  useEffect(() => {
    if (!zoomImageUrl) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomImageUrl(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomImageUrl]);

  useEffect(() => {
    return () => {
      if (matchBadgeTimerRef.current !== null) {
        window.clearTimeout(matchBadgeTimerRef.current);
      }
      if (skillToastTimerRef.current !== null) {
        window.clearTimeout(skillToastTimerRef.current);
      }
    };
  }, []);

  const isTimerFrozen = freezeSecondsLeft > 0;

  // Countdown 3 phút (180s) cho TẤT CẢ 4 Ải (tạm dừng khi Đóng băng 15s đang bật)
  useEffect(() => {
    if (result) return;
    if (isTimerFrozen) {
      const ft = window.setInterval(() => {
        setFreezeSecondsLeft((f) => Math.max(0, f - 1));
      }, 1000);
      return () => window.clearInterval(ft);
    }
    const t = window.setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          window.clearInterval(t);
          void finishStage(correctCount, items.length, maxCombo, true, bossHp, hearts);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => window.clearInterval(t);
  }, [stageNum, result, phase, isTimerFrozen, correctCount, items.length, maxCombo, bossHp, hearts]);

  async function finishStage(
    finalCorrect: number,
    total: number,
    bestCombo: number,
    timeUp = false,
    finalBossHp = bossHp,
    finalHearts = hearts
  ) {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setBusy(true);
    try {
      let passed = false;
      if (finalHearts <= 0) {
        passed = false;
      } else if (stageNum === 1) {
        passed = finalCorrect >= Math.ceil(total * 0.5);
      } else if (stageNum === 2) {
        passed = finalCorrect >= Math.min(8, total);
      } else if (stageNum === 3) {
        passed = finalCorrect >= Math.min(6, total);
      } else if (stageNum === 4) {
        passed = finalBossHp <= 0 || finalCorrect >= Math.ceil(total * 0.6);
      }
      if (timeUp && stageNum === 2) {
        passed = finalHearts > 0 && finalCorrect >= Math.min(8, total);
      }

      const res = await apiRequest<CampaignCompleteRes>('/api/game/campaign/complete', 'POST', {
        chapterId: payload.chapterId,
        grade: payload.grade,
        stageNum,
        tier: payload.tier || 1,
        heartsLeft: finalHearts,
        passed,
        correctCount: finalCorrect,
        totalCount: total,
        timeMs: Math.max(1000, Date.now() - startedAtRef.current),
        maxCombo: bestCombo,
      });
      setResult(res);
      onCompletedRefresh();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Lỗi lưu kết quả Ải');
      finishedRef.current = false;
    } finally {
      setBusy(false);
    }
  }

  function triggerStage3DEvent(action: Stage3DAction, deltaText?: string) {
    setStage3dEvent(action);
    setStage3dDeltaText(deltaText);
    setStage3dEventSeq((seq) => seq + 1);
  }

  function showSkillToast(msg: string) {
    if (skillToastTimerRef.current !== null) {
      window.clearTimeout(skillToastTimerRef.current);
    }
    setSkillToast(msg);
    skillToastTimerRef.current = window.setTimeout(() => {
      setSkillToast(null);
      skillToastTimerRef.current = null;
    }, 2500);
  }

  function awardComboSkillIfDue(nextCombo: number) {
    const comboStep = activeHeroClass === 'mage' ? 2 : 3;
    if (nextCombo <= 0 || nextCombo % comboStep !== 0) return;
    const slot = skillCycleIdxRef.current % 3;
    skillCycleIdxRef.current += 1;
    if (slot === 0) {
      setFreezeCharges((c) => c + 1);
      showSkillToast(`Combo x${nextCombo}! Nạp +1 ❄️ Đóng băng 15s`);
    } else if (slot === 1) {
      setDoubleCharges((c) => c + 1);
      showSkillToast(`Combo x${nextCombo}! Nạp +1 ⚡ x2 Điểm/Sát thương`);
    } else {
      setShieldCharges((c) => c + 1);
      showSkillToast(`Combo x${nextCombo}! Nạp +1 🛡️ Khiên Bảo Vệ`);
    }
  }

  function activateFreezeSkill() {
    if (result || freezeCharges <= 0 || freezeSecondsLeft > 0) return;
    setFreezeCharges((c) => Math.max(0, c - 1));
    setFreezeSecondsLeft(15);
    showSkillToast('❄️ Đóng băng 15s đang kích hoạt — Đồng hồ tạm dừng!');
    triggerStage3DEvent('correct', '❄️ Đóng băng 15s');
  }

  function activateDoubleSkill() {
    if (result || doubleCharges <= 0 || doubleDmgActive) return;
    setDoubleCharges((c) => Math.max(0, c - 1));
    setDoubleDmgActive(true);
    showSkillToast('⚡ Kích hoạt x2 Điểm/Sát thương cho lượt đúng tiếp theo!');
    triggerStage3DEvent('correct', '⚡ x2 BẬT!');
  }

  function showMatchDelta(type: 'gain' | 'penalty' | 'shield', text: string) {
    if (matchBadgeTimerRef.current !== null) {
      window.clearTimeout(matchBadgeTimerRef.current);
    }
    setMatchDeltaBadge({ id: Date.now() + Math.random(), type, text });
    matchBadgeTimerRef.current = window.setTimeout(() => {
      setMatchDeltaBadge(null);
      matchBadgeTimerRef.current = null;
    }, 950);
  }

  function handleMatchPickRight(rightId: string) {
    if (!selectedLeft || matchedPairIds.includes(rightId) || busy || result || finishedRef.current) return;
    if (selectedLeft === rightId) {
      const baseGained = 20 + Math.min(liveCombo, 5) * 5;
      const rangerBoosted =
        activeHeroClass === 'ranger' && liveCombo >= 1 ? Math.round(baseGained * 1.5) : baseGained;
      const usedDouble = doubleDmgActive;
      const gained = usedDouble ? rangerBoosted * 2 : rangerBoosted;
      if (usedDouble) setDoubleDmgActive(false);
      const nextCombo = liveCombo + 1;
      const nextMatched = [...matchedPairIds, rightId];
      setLiveCombo(nextCombo);
      setMaxCombo((prev) => Math.max(prev, nextCombo));
      setMatchScore((prev) => prev + gained);
      const deltaLabel = usedDouble
        ? `⚡ +${gained} điểm (x2)`
        : activeHeroClass === 'ranger' && liveCombo >= 1
          ? `🏹 +${gained} điểm (+50%)`
          : `+${gained} điểm`;
      showMatchDelta('gain', deltaLabel);
      setMatchedPairIds(nextMatched);
      setSelectedLeft(null);
      triggerStage3DEvent('correct', usedDouble ? `⚡ +${gained} (x2)` : deltaLabel);
      awardComboSkillIfDue(nextCombo);
      if (nextMatched.length >= pairs.length) {
        window.setTimeout(() => setPhase('quiz'), 750);
      } else if (wavePairs.every((wp) => nextMatched.includes(wp.id))) {
        window.setTimeout(() => setMatchWave((w) => w + 1), 650);
      }
    } else if (shieldCharges > 0) {
      setShieldCharges((c) => Math.max(0, c - 1));
      setSelectedLeft(null);
      showMatchDelta('shield', '🛡️ Đỡ lỗi!');
      triggerStage3DEvent('wrong', '🛡️ Đỡ lỗi!');
      showSkillToast(`🛡️ Khiên Bảo Vệ đỡ lỗi nối cặp — Giữ nguyên Combo x${liveCombo} & bảo vệ Tim!`);
    } else {
      const nextHearts = Math.max(0, hearts - 1);
      setHearts(nextHearts);
      setMatchScore((prev) => Math.max(0, prev - 10));
      setMatchMistakes((prev) => prev + 1);
      setLiveCombo(0);
      setWrongMatchFlash(true);
      showMatchDelta('penalty', nextHearts === 0 ? '💔 Hết 3 mạng!' : '-10 điểm • -1 ❤️');
      setSelectedLeft(null);
      triggerStage3DEvent(
        nextHearts === 0 ? 'defeat' : 'wrong',
        nextHearts === 0 ? 'Hết 3 mạng!' : '-1 ❤️ • -10đ'
      );
      if (nextHearts === 0) {
        void finishStage(correctCount, items.length, maxCombo, false, bossHp, 0);
        return;
      }
      window.setTimeout(() => {
        setWrongMatchFlash(false);
      }, 650);
    }
  }

  async function handleAnswerItem(answerVal: string) {
    const cur = items[idx];
    if (!cur || busy || result) return;
    setBusy(true);
    setErrorMsg('');
    setPickedAnswer(answerVal);

    let isCorrect = false;
    let explanation = cur.explanation || '';
    let correctLabel = cur.correct_answer_text || '';
    let resolvedCorrectKey: string | null = null;

    try {
      if (cur.kind === 'tf') {
        const pickedTrue = answerVal === 'TRUE';
        isCorrect = pickedTrue === Boolean(cur.is_true_statement);
        correctLabel = cur.is_true_statement ? 'ĐÚNG' : 'SAI';
        resolvedCorrectKey = cur.is_true_statement ? 'TRUE' : 'FALSE';
      } else {
        const chk = await apiRequest<{ ok: true; isCorrect: boolean; correct_opt: string; explanation: string }>(
          '/api/game/practice/check',
          'POST',
          { questionId: cur.id, picked: answerVal }
        );
        isCorrect = chk.isCorrect;
        correctLabel = chk.correct_opt;
        resolvedCorrectKey = String(chk.correct_opt || '').trim().toUpperCase();
        explanation = chk.explanation || '';
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Lỗi kiểm tra đáp án');
      setPickedAnswer(null);
      setCorrectAnswerKey(null);
      setBusy(false);
      return;
    }

    setCorrectAnswerKey(resolvedCorrectKey);

    const shieldBlocksQuizMistake = !isCorrect && shieldCharges > 0;
    const nextCorrect = isCorrect ? correctCount + 1 : correctCount;
    const nextCombo = isCorrect
      ? liveCombo + 1
      : shieldBlocksQuizMistake && (stageNum === 1 || stageNum === 2)
        ? liveCombo
        : 0;
    const nextMaxCombo = Math.max(maxCombo, nextCombo);
    setCorrectCount(nextCorrect);
    setLiveCombo(nextCombo);
    setMaxCombo(nextMaxCombo);

    let shouldFinishNow = false;
    let nextHearts = hearts;
    let nextBossHp = bossHp;

    if (isCorrect) {
      const usedDouble = doubleDmgActive;
      if (usedDouble) setDoubleDmgActive(false);

      if (stageNum === 2) {
        const comboBonusSec = nextCombo % 3 === 0 ? (activeHeroClass === 'ranger' ? 8 : 5) : 0;
        const doubleBonusSec = usedDouble ? 5 : 0;
        const totalBonusSec = comboBonusSec + doubleBonusSec;
        if (totalBonusSec > 0) {
          setSecondsLeft((s) => s + totalBonusSec);
          triggerStage3DEvent('correct', usedDouble ? `+${totalBonusSec}s ⚡ x2` : `+${totalBonusSec}s ⚡`);
        } else {
          triggerStage3DEvent('correct', nextCombo >= 3 ? `Combo x${nextCombo}` : 'Chính xác!');
        }
        if (usedDouble) {
          showSkillToast('⚡ x2 Hành Lang Chớp Nhoáng kích hoạt! +5 giây thưởng!');
        }
      } else if (stageNum === 4) {
        const baseDmg = nextCombo >= 3 ? 25 : 15;
        const rawDmg = usedDouble ? baseDmg * 2 : baseDmg;
        const dmg = activeHeroClass === 'mage' ? Math.round(rawDmg * 1.2) : rawDmg;
        nextBossHp = Math.max(0, bossHp - dmg);
        setBossHp(nextBossHp);
        if (nextBossHp === 0) shouldFinishNow = true;
        triggerStage3DEvent(
          nextBossHp === 0 ? 'victory' : 'correct',
          usedDouble
            ? `⚡ x2 -${dmg} HP`
            : activeHeroClass === 'mage'
              ? `🧙 -${dmg} HP`
              : dmg >= 25
                ? `CRIT -${dmg} HP`
                : `-${dmg} HP`
        );
      } else if (stageNum === 3) {
        if (usedDouble) {
          showSkillToast(`⚡ x2 Tháp Ánh Sáng! Siêu Combo x${nextCombo} (+5s)!`);
          setSecondsLeft((s) => s + 5);
          triggerStage3DEvent('correct', `⚡ x2 Combo x${nextCombo}!`);
        } else {
          triggerStage3DEvent('correct', nextCombo >= 3 ? `Combo x${nextCombo}` : 'Chính xác!');
        }
      } else {
        if (usedDouble) {
          setSecondsLeft((s) => s + 5);
          showSkillToast('⚡ x2 Cầu Pha Lê Tri Thức! +5 giây thưởng!');
          triggerStage3DEvent('correct', '⚡ x2 +5s!');
        } else {
          triggerStage3DEvent('correct', nextCombo >= 3 ? `Combo x${nextCombo}` : 'Chính xác!');
        }
      }
      awardComboSkillIfDue(nextCombo);
      setFeedback({
        ok: true,
        msg: usedDouble ? '⚡ Chính xác (x2 Tăng Cường)! Tiếp tục phát huy!' : 'Chính xác! Tiếp tục phát huy!',
        explanation,
      });
    } else {
      if (shieldCharges > 0) {
        setShieldCharges((c) => Math.max(0, c - 1));
        triggerStage3DEvent('wrong', '🛡️ Đỡ đòn');
        if (stageNum === 1 || stageNum === 2) {
          showSkillToast(`🛡️ Khiên Bảo Vệ đã đỡ đòn giúp em — Giữ nguyên Combo x${liveCombo}!`);
        }
        setFeedback({
          ok: false,
          msg: `🛡️ Khiên Bảo Vệ đã đỡ đòn giúp em! (Đáp án đúng: ${correctLabel})`,
          explanation,
        });
      } else {
        nextHearts = Math.max(0, hearts - 1);
        setHearts(nextHearts);
        if (nextHearts === 0) shouldFinishNow = true;
        triggerStage3DEvent(
          nextHearts === 0 ? 'defeat' : 'wrong',
          nextHearts === 0 ? 'Hết 3 mạng!' : '-1 ❤️'
        );
        setFeedback({
          ok: false,
          msg:
            nextHearts === 0
              ? `💔 Hết 3 mạng! Đáp án chuẩn là ${correctLabel}.`
              : `Chưa đúng (-1 ❤️)! Đáp án chuẩn là ${correctLabel}.`,
          explanation,
        });
      }
    }

    const isLast = idx >= items.length - 1;
    window.setTimeout(() => {
      setFeedback(null);
      setPickedAnswer(null);
      setCorrectAnswerKey(null);
      if (shouldFinishNow || isLast) {
        void finishStage(nextCorrect, items.length, nextMaxCombo, false, nextBossHp, nextHearts);
      } else {
        setIdx((i) => i + 1);
        setBusy(false);
      }
    }, isCorrect ? 680 : 1150);
  }

  handleAnswerRef.current = handleAnswerItem;

  useEffect(() => {
    if (zoomImageUrl || busy || result || phase !== 'quiz' || feedback) return;
    const cur = items[idx];
    if (!cur) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      const key = e.key.toLowerCase();
      if (cur.kind === 'tf') {
        if (key === 't' || key === '1') {
          e.preventDefault();
          void handleAnswerRef.current('TRUE');
        } else if (key === 'f' || key === '2') {
          e.preventDefault();
          void handleAnswerRef.current('FALSE');
        }
        return;
      }

      const mcqMap: Record<string, 'A' | 'B' | 'C' | 'D'> = {
        '1': 'A',
        a: 'A',
        '2': 'B',
        b: 'B',
        '3': 'C',
        c: 'C',
        '4': 'D',
        d: 'D',
      };
      const opt = mcqMap[key];
      if (!opt) return;
      if ((eliminatedMap[cur.id] || []).includes(opt)) return;
      e.preventDefault();
      void handleAnswerRef.current(opt);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomImageUrl, busy, result, phase, feedback, items, idx, eliminatedMap]);

  async function usePowerUp(action: 'fifty_fifty' | 'freeze' | 'heal' | 'shield' | 'double_dmg') {
    const cur = items[idx];
    if (!cur || lifelineBusy) return;
    setLifelineBusy(true);
    setErrorMsg('');
    try {
      const res = await apiRequest<{
        ok: true;
        eliminated?: string[];
        addSeconds?: number;
        addHearts?: number;
        shieldCharges?: number;
        dmgMultiplier?: number;
        diamonds: number;
      }>('/api/game/lifeline', 'POST', { mode: 'campaign', action, questionId: cur.id });
      if (res.eliminated) setEliminatedMap((p) => ({ ...p, [cur.id]: res.eliminated! }));
      if (res.addSeconds) setSecondsLeft((s) => s + res.addSeconds!);
      if (res.addHearts) setHearts((h) => Math.min(maxHearts, h + res.addHearts!));
      if (res.shieldCharges) setShieldCharges((c) => c + res.shieldCharges!);
      if (res.dmgMultiplier) setDoubleDmgActive(true);
      onDiamondsChange(res.diamonds);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Không đủ Kim cương hoặc không thể dùng vật phẩm.');
    } finally {
      setLifelineBusy(false);
    }
  }

  const curItem = items[idx];
  const stage3dTotalSteps =
    stageNum === 1 && pairs.length > 0
      ? Math.max(1, pairs.length + items.length)
      : Math.max(1, items.length);
  const stage3dCurrentStep =
    stageNum === 1 && pairs.length > 0
      ? phase === 'match'
        ? matchedPairIds.length
        : pairs.length + idx
      : stageNum === 3
        ? correctCount
        : idx;
  const stage3dProgress =
    stageNum === 4
      ? Math.max(0, Math.min(1, (100 - bossHp) / 100))
      : Math.max(0, Math.min(1, stage3dCurrentStep / stage3dTotalSteps));
  const bossName = BOSS_NAMES_BY_GRADE[payload.grade] || `Boss Chương (Toán ${payload.grade})`;
  const stageDialogue = useMemo(
    () => getStageRpgDialogue(stageNum, payload.chapterTitle, bossName, activeHeroClass),
    [stageNum, payload.chapterTitle, bossName, activeHeroClass]
  );

  const resultStars = useMemo(() => {
    if (!result) return undefined;
    if (!result.passed) return 0;
    const ratio = items.length > 0 ? correctCount / items.length : 1;
    let stars =
      typeof result.stars === 'number'
        ? result.stars
        : ratio >= 0.85
          ? 3
          : ratio >= 0.65
            ? 2
            : 1;
    if (stageNum === 1 && matchMistakes >= 7) {
      stars = Math.min(stars, 1);
    } else if (stageNum === 1 && matchMistakes >= 4) {
      stars = Math.min(stars, 2);
    }
    return stars;
  }, [result, items.length, correctCount, stageNum, matchMistakes]);

  return (
    <div className="mx-auto max-w-6xl space-y-4">
      {/* Top Bar */}
      <div className="app-surface flex flex-wrap items-center justify-between gap-3 rounded-3xl border-2 border-slate-300 px-4 py-3 dark:border-slate-600">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onExit}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-slate-100 px-3 py-1.5 text-xs font-extrabold text-slate-800 hover:bg-slate-200 dark:border-slate-600 dark:bg-[#1E293B] dark:text-slate-100"
          >
            <X className="h-4 w-4" /> Về Bản đồ 4 Ải
          </button>
          <div>
            <div className="flex flex-wrap items-center gap-1.5">
              <span className={`rounded-md px-2.5 py-0.5 text-[11px] font-extrabold text-white ${stageMeta.tone}`}>
                {stageMeta.title}
              </span>
              <span className="rounded-md bg-slate-200 px-2 py-0.5 text-[11px] font-bold text-slate-800 dark:bg-slate-700 dark:text-slate-200">
                {stageMeta.badge}
              </span>
              {(payload.tier || 1) > 1 && (
                <span className="rounded-md bg-amber-400 px-2 py-0.5 text-[11px] font-black text-slate-950">
                  {payload.tier === 3 ? '🔥 Cấp 3: Huyền Thoại' : '⚡ Cấp 2: Cao Thủ'}
                </span>
              )}
            </div>
            <div className="mt-0.5 text-xs font-bold text-slate-600 dark:text-slate-300 line-clamp-1">
              Toán {payload.grade} &bull; {payload.chapterTitle}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span
            data-testid="campaign-hearts-hud"
            aria-label={`Số mạng còn lại: ${hearts}/${maxHearts}`}
            title={`Còn ${hearts}/${maxHearts} mạng — Sai 1 câu mất 1 tim, hết mạng là thua ngay!`}
            className={`inline-flex items-center gap-1 rounded-xl border-2 px-3 py-1.5 text-xs font-extrabold tabular-nums transition-colors ${
              hearts <= 1
                ? 'animate-pulse border-rose-500 bg-rose-600 text-white shadow-[0_0_12px_rgba(244,63,94,0.55)]'
                : 'border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-500/70 dark:bg-rose-950/70 dark:text-rose-200'
            }`}
          >
            <span className="tracking-tight" aria-hidden="true">
              {Array.from({ length: maxHearts }, (_, i) => (i < hearts ? '❤️' : '🖤')).join(' ')}
            </span>
            <span className="ml-0.5 font-black">
              {hearts}/{maxHearts}
            </span>
          </span>
          {freezeSecondsLeft > 0 && (
            <span className="inline-flex items-center gap-1 rounded-xl border border-cyan-300 bg-cyan-500/20 px-2.5 py-1.5 text-xs font-black text-cyan-800 shadow-sm dark:border-cyan-400/70 dark:bg-cyan-950/80 dark:text-cyan-200">
              <Snowflake className="h-3.5 w-3.5 animate-spin" /> ❄️ Đóng băng {freezeSecondsLeft}s
            </span>
          )}
          <span
            className={`inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-extrabold tabular-nums ${
              freezeSecondsLeft > 0
                ? 'border-2 border-cyan-400 bg-sky-100 text-sky-900 shadow-[0_0_12px_rgba(34,211,238,0.45)] dark:bg-sky-950 dark:text-cyan-200'
                : secondsLeft <= 30
                  ? 'animate-pulse bg-rose-600 text-white'
                  : 'bg-amber-400 text-slate-950'
            }`}
          >
            <Clock className="h-3.5 w-3.5" /> {String(Math.floor(secondsLeft / 60)).padStart(2, '0')}:{String(secondsLeft % 60).padStart(2, '0')}
          </span>
          <span className="inline-flex items-center gap-1 rounded-xl bg-cyan-600 px-3 py-1.5 text-xs font-extrabold text-white">
            <Gem className="h-3.5 w-3.5" /> {diamonds} 💎
          </span>
        </div>
      </div>

      {/* Compact RPG Story Dialogue Banner (Non-blocking & Dismissible) */}
      <AnimatePresence>
        {!result && !dialogueDismissed && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className={`relative overflow-hidden rounded-2xl border border-cyan-400/35 bg-gradient-to-r from-slate-950 via-[#101c3d] to-slate-950 px-4 py-3 text-white shadow-md`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 flex-1 space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/40 bg-amber-500/20 px-2.5 py-0.5 font-extrabold text-amber-200">
                    <span>{stageDialogue.speakerIcon}</span>
                    <span>{stageDialogue.speaker}</span>
                  </span>
                  <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-bold ${heroConfig.badgeClass}`}>
                    {heroConfig.icon} {heroConfig.shortName} • {heroConfig.passiveShort}
                  </span>
                </div>
                <p className="text-xs font-semibold leading-snug text-slate-200 sm:text-[13px]">
                  “{stageDialogue.quote}”
                </p>
                <p className="flex items-start gap-1.5 text-xs font-bold leading-snug text-cyan-200">
                  <span className="shrink-0">{heroConfig.icon}</span>
                  <span>
                    <span className="text-cyan-300">{heroConfig.shortName}:</span> “{stageDialogue.heroReply}”
                  </span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDialogueDismissed(true)}
                aria-label="Đóng hội thoại cốt truyện"
                title="Đóng hội thoại"
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-slate-200 transition hover:bg-white/20 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tactical 3-Skill Combo Bar (Active across all 4 stages) */}
      {!result && (
        <div className="app-surface flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border-2 border-slate-300/90 px-3.5 py-2.5 shadow-sm dark:border-slate-700">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-2.5 py-1 text-[11px] font-black uppercase tracking-wide text-amber-300 dark:bg-slate-800">
              <Sparkles className="h-3.5 w-3.5" /> Kỹ năng Chiến thuật
            </span>
            <span className="text-[11px] font-bold text-slate-600 dark:text-slate-300">
              {activeHeroClass === 'mage'
                ? 'Combo x2 tự nạp thêm lượt! (🧙 Pháp Sư)'
                : 'Combo x3 tự nạp thêm lượt!'}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Skill 1: Shield */}
            <button
              type="button"
              disabled={shieldCharges <= 0}
              onClick={() =>
                showSkillToast(
                  `🛡️ Khiên Bảo Vệ đang sẵn sàng (x${shieldCharges}) — Tự động đỡ lỗi tiếp theo!`
                )
              }
              className={`inline-flex items-center gap-1.5 rounded-xl border-2 px-3 py-1.5 text-xs font-extrabold transition-all ${
                shieldCharges > 0
                  ? 'border-indigo-400 bg-indigo-600 text-white shadow-[0_0_14px_rgba(99,102,241,0.5)] ring-2 ring-indigo-300/60 hover:bg-indigo-500'
                  : 'cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-500'
              }`}
            >
              <Shield className="h-3.5 w-3.5" />
              <span>🛡️ Khiên</span>
              <span className="rounded-md bg-black/20 px-1.5 py-0.5 text-[10px] font-black">
                x{shieldCharges}
              </span>
            </button>

            {/* Skill 2: Freeze 15s */}
            <button
              type="button"
              disabled={freezeCharges <= 0 || freezeSecondsLeft > 0}
              onClick={activateFreezeSkill}
              className={`inline-flex items-center gap-1.5 rounded-xl border-2 px-3 py-1.5 text-xs font-extrabold transition-all ${
                freezeSecondsLeft > 0
                  ? 'border-cyan-300 bg-cyan-500 text-slate-950 shadow-[0_0_16px_rgba(34,211,238,0.65)] ring-2 ring-cyan-200'
                  : freezeCharges > 0
                    ? 'border-sky-400 bg-sky-600 text-white shadow-[0_0_12px_rgba(14,165,233,0.45)] hover:bg-sky-500'
                    : 'cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-500'
              }`}
            >
              <Snowflake className="h-3.5 w-3.5" />
              <span>
                {freezeSecondsLeft > 0 ? `❄️ Đang đóng băng (${freezeSecondsLeft}s)` : '❄️ Đóng băng 15s'}
              </span>
              <span className="rounded-md bg-black/20 px-1.5 py-0.5 text-[10px] font-black">
                x{freezeCharges}
              </span>
            </button>

            {/* Skill 3: x2 Boost */}
            <button
              type="button"
              disabled={doubleCharges <= 0 || doubleDmgActive}
              onClick={activateDoubleSkill}
              className={`inline-flex items-center gap-1.5 rounded-xl border-2 px-3 py-1.5 text-xs font-extrabold transition-all ${
                doubleDmgActive
                  ? 'animate-pulse border-amber-300 bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-[0_0_16px_rgba(245,158,11,0.65)] ring-2 ring-amber-300'
                  : doubleCharges > 0
                    ? 'border-amber-400 bg-amber-500 text-slate-950 shadow-[0_0_12px_rgba(245,158,11,0.45)] hover:bg-amber-400'
                    : 'cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-500'
              }`}
            >
              <Zap className="h-3.5 w-3.5" />
              <span>{doubleDmgActive ? '⚡ x2 ĐANG BẬT' : '⚡ x2'}</span>
              <span className="rounded-md bg-black/20 px-1.5 py-0.5 text-[10px] font-black">
                x{doubleCharges}
              </span>
            </button>
          </div>
        </div>
      )}

      {/* Skill Recharge / Activation Toast */}
      <AnimatePresence>
        {skillToast && !result && (
          <motion.div
            key={skillToast}
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className="flex items-center justify-center gap-2 rounded-2xl border-2 border-cyan-400/80 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 px-4 py-2 text-center text-xs font-black text-cyan-100 shadow-lg sm:text-sm"
          >
            <Sparkles className="h-4 w-4 shrink-0 text-amber-300" />
            <span>{skillToast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {errorMsg && (
        <div className="rounded-2xl border-2 border-rose-400 bg-rose-50 px-4 py-2.5 text-xs font-bold text-rose-800 dark:bg-rose-950/60 dark:text-rose-200">
          {errorMsg}
        </div>
      )}

      {/* RESULT SCREEN */}
      {result ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="app-surface rounded-3xl border-2 border-teal-500 p-5 text-center shadow-xl dark:border-teal-400 sm:p-6"
        >
          <GameVictoryCelebration
            passed={result.passed}
            heroName={heroName}
            heroEmoji={heroEmoji}
            heroRing={heroRing}
            modeLabel={stageMeta.title}
            stageNum={stageNum}
            bossDefeated={result.passed && stageNum === 4}
            stars={resultStars}
            earnedMedal={result.earnedNewMedal}
            unlockedNextStage={result.unlockedNextStage}
          />
          <h2 className="text-2xl font-extrabold text-slate-950 dark:text-white">
            {result.passed
              ? stageNum === 4
                ? 'ĐẠI THẮNG! EM ĐÃ HẠ GỤC BOSS & HOÀN TẤT 100% CHƯƠNG!'
                : `XUẤT SẮC! ĐÃ VƯỢT QUA ẢI ${stageNum}!`
              : `Chưa qua Ải ${stageNum} — Thử lại ngay nhé!`}
          </h2>
          <p className="mt-1.5 text-sm font-semibold text-slate-600 dark:text-slate-300">
            Trả lời đúng <strong className="text-teal-700 dark:text-teal-300">{correctCount}/{items.length}</strong> câu
            {maxCombo >= 2 ? ` • Chuỗi Combo x${maxCombo}` : ''}
            {!result.passed && hearts <= 0 ? ' • 💔 Đã hết mạng!' : ''}
          </p>
          {stageNum === 1 && (
            <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-xs font-extrabold">
              <span className="inline-flex items-center gap-1 rounded-xl border border-teal-400/70 bg-teal-50 px-3 py-1.5 text-teal-800 dark:border-teal-500/50 dark:bg-teal-950/60 dark:text-teal-200">
                Điểm nối bảng: {matchScore}
              </span>
              <span
                className={`inline-flex items-center gap-1 rounded-xl border px-3 py-1.5 ${
                  matchMistakes > 0
                    ? 'border-rose-400 bg-rose-50 text-rose-700 dark:border-rose-500/60 dark:bg-rose-950/60 dark:text-rose-200'
                    : 'border-emerald-400/70 bg-emerald-50 text-emerald-700 dark:border-emerald-500/50 dark:bg-emerald-950/60 dark:text-emerald-200'
                }`}
              >
                Nối sai: {matchMistakes}
                {matchMistakes >= 7
                  ? ' (Tối đa 1⭐)'
                  : matchMistakes >= 4
                    ? ' (Tối đa 2⭐)'
                    : ''}
              </span>
            </div>
          )}

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
            {result.leveledUp && result.newLevel && (
              <motion.span
                initial={{ scale: 0.7, y: 8 }}
                animate={{ scale: [1, 1.1, 1], y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-1.5 rounded-2xl bg-gradient-to-r from-amber-400 via-yellow-300 to-emerald-400 px-4 py-2 text-sm font-black text-slate-950 shadow-lg"
              >
                🎉 LÊN CẤP LV. {result.newLevel}!
              </motion.span>
            )}
            {result.xpEarned > 0 && (
              <span className="inline-flex items-center gap-1 rounded-2xl bg-amber-400 px-4 py-2 text-sm font-extrabold text-slate-950">
                <Zap className="h-4 w-4" /> +{result.xpEarned} XP
              </span>
            )}
            {result.diamondsEarned > 0 && (
              <span className="inline-flex items-center gap-1 rounded-2xl bg-cyan-500 px-4 py-2 text-sm font-extrabold text-slate-950">
                <Gem className="h-4 w-4" /> +{result.diamondsEarned} 💎 {result.isWeeklyBonus ? '(x1.5 Tuần!)' : ''}
              </span>
            )}
            {result.earnedNewMedal && (
              <span className="inline-flex items-center gap-1 rounded-2xl bg-gradient-to-r from-amber-500 to-rose-500 px-4 py-2 text-sm font-extrabold text-white shadow">
                <Medal className="h-4 w-4" /> +1 Huy Chương Vàng Chương!
              </span>
            )}
            {result.earnedCrown && (
              <span className="inline-flex items-center gap-1 rounded-2xl bg-gradient-to-r from-purple-600 to-amber-500 px-4 py-2 text-sm font-extrabold text-white shadow">
                👑 Vương Miện Huyền Thoại Chương!
              </span>
            )}
            {(result.newlyCompletedQuests || []).map((q) => (
              <span
                key={q.id}
                className="inline-flex items-center gap-1 rounded-2xl bg-indigo-600 px-3.5 py-2 text-xs font-extrabold text-white shadow"
              >
                🎁 Nhiệm vụ ẩn: {q.name || q.title} (+{q.reward} 💎)
              </span>
            ))}
            {result.passed && result.alreadyDone && (
              <span className="rounded-2xl bg-slate-200 px-4 py-2 text-xs font-bold text-slate-700 dark:bg-slate-700 dark:text-slate-200">
                Chế độ Ôn tập lại (+10 XP cày Level • Điểm Lần 1 giữ nguyên)
              </span>
            )}
          </div>

          {/* GAMING ARENA NEON RANKED SCORE BANNER */}
          {result.isFirstRankedAttempt ? (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.35 }}
              className="mx-auto mt-4 max-w-2xl overflow-hidden rounded-2xl border-2 border-amber-400/90 bg-gradient-to-r from-slate-950 via-[#0d2238] to-slate-950 px-4 py-3.5 text-left shadow-[0_0_28px_rgba(34,211,238,0.35),0_0_18px_rgba(251,191,36,0.3)] ring-1 ring-cyan-400/50 sm:px-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] font-black uppercase tracking-wider text-cyan-300">
                    Đấu Trường Xếp Hạng • Ghi nhận điểm chính thức
                  </div>
                  <div className="mt-1 bg-gradient-to-r from-amber-300 via-yellow-200 to-cyan-300 bg-clip-text text-base font-black text-transparent sm:text-lg">
                    🏆 +{result.rankedPointsEarned || 0} Điểm Xếp Hạng (Lượt thi chính thức duy nhất)
                  </div>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-cyan-400/70 bg-cyan-500/15 px-3.5 py-2 text-xs font-black text-cyan-200 shadow-[0_0_14px_rgba(34,211,238,0.3)] sm:text-sm">
                  Tổng BXH: {result.totalRankedScore || 0} điểm
                </span>
              </div>
            </motion.div>
          ) : result.isFirstRankedAttempt === false ? (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="mx-auto mt-4 max-w-2xl rounded-2xl border border-cyan-500/45 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 px-4 py-3 text-center shadow-[0_0_18px_rgba(6,182,212,0.18)] sm:px-5"
            >
              <div className="text-xs font-extrabold text-cyan-200 sm:text-sm">
                📘 Chế độ Ôn tập — Đã chốt điểm BXH ở lần thi đầu (+10 XP)
              </div>
            </motion.div>
          ) : null}

          {/* TIER UNLOCK CELEBRATION BANNER (Boss Stage 4 cleared on Tier 1 or Tier 2) */}
          {(() => {
            const tier = result.tier ?? payload.tier ?? 1;
            if (!(result.passed && stageNum === 4 && (tier === 1 || tier === 2))) return null;
            return (
              <motion.div
                initial={{ opacity: 0, scale: 0.94, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.08 }}
                className="mx-auto mt-4 max-w-2xl overflow-hidden rounded-2xl border-2 border-fuchsia-400/90 bg-gradient-to-r from-indigo-950 via-fuchsia-950 to-amber-950/90 px-4 py-4 text-center shadow-[0_0_32px_rgba(232,121,249,0.4),0_0_20px_rgba(251,191,36,0.3)] ring-2 ring-amber-300/50 sm:px-6"
              >
                <div className="text-base font-black tracking-wide text-amber-200 drop-shadow sm:text-lg">
                  {`⚡ ĐÃ MỞ KHÓA CẤP ĐỘ ${tier === 1 ? 'CAO THỦ (Điểm BXH x1.5)' : 'HUYỀN THOẠI (Điểm BXH x2.5 + 👑)'}!`}
                </div>
                <p className="mt-1.5 text-xs font-bold text-fuchsia-100/95 sm:text-sm">
                  Quay lại Bản đồ 4 Ải ngay để chọn cấp độ mới và chinh phục hệ số điểm BXH siêu khủng!
                </p>
              </motion.div>
            );
          })()}

          {/* 4-STAGE CONNECTED SAGA PROGRESS BAR */}
          <div className="mx-auto mt-5 max-w-2xl rounded-2xl border border-slate-200/80 bg-slate-900/5 px-3 py-4 dark:border-slate-700/80 dark:bg-slate-950/50 sm:px-5">
            <div className="mb-3 flex items-center justify-between gap-2 text-[11px] font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-300">
              <span>Hành trình 4 Ải Liên Hoàn</span>
              <span className="text-teal-700 dark:text-teal-300">
                {result.passed ? `${stageNum}/4 Ải đã chinh phục` : `Đang ở Ải ${stageNum}/4`}
              </span>
            </div>
            <div className="relative grid grid-cols-4 gap-1.5 sm:gap-2">
              {[
                { num: 1 as const, short: 'Ải 1', label: '🌉 Cầu Pha Lê' },
                { num: 2 as const, short: 'Ải 2', label: '⚡ Hành Lang' },
                { num: 3 as const, short: 'Ải 3', label: '🗼 Tháp Ánh Sáng' },
                { num: 4 as const, short: 'Ải 4', label: '⚔️ Trùm Cuối' },
              ].map((step, stepIdx) => {
                const isConquered = result.passed ? step.num <= stageNum : step.num < stageNum;
                const isNewlyUnlocked = result.passed && stageNum < 4 && step.num === stageNum + 1;
                const isCurrentRetry = !result.passed && step.num === stageNum;
                const connectorLit = result.passed ? step.num <= stageNum : step.num < stageNum;

                return (
                  <div key={step.num} className="relative flex flex-col items-center text-center">
                    {stepIdx > 0 && (
                      <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute right-1/2 top-4 h-1 w-full -translate-y-1/2 rounded-full transition-colors ${
                          connectorLit
                            ? 'bg-gradient-to-r from-emerald-400 to-teal-400 shadow-[0_0_10px_rgba(45,212,191,0.6)]'
                            : isNewlyUnlocked
                              ? 'bg-gradient-to-r from-teal-400 to-amber-400'
                              : 'bg-slate-300 dark:bg-slate-700'
                        }`}
                      />
                    )}
                    <div
                      className={`relative z-10 flex h-8 w-8 items-center justify-center rounded-full border-2 text-xs font-black transition-all sm:h-9 sm:w-9 ${
                        isConquered
                          ? 'border-emerald-300 bg-gradient-to-br from-emerald-500 to-teal-500 text-white shadow-md shadow-emerald-500/35'
                          : isNewlyUnlocked
                            ? 'animate-pulse border-amber-300 bg-gradient-to-br from-amber-400 to-orange-500 text-slate-950 shadow-lg shadow-amber-500/45 ring-4 ring-amber-400/30'
                            : isCurrentRetry
                              ? 'border-rose-400 bg-rose-500/20 text-rose-700 dark:text-rose-200'
                              : 'border-slate-300 bg-slate-200/80 text-slate-500 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-400'
                      }`}
                    >
                      {isConquered ? '✓' : step.num === 4 ? '👑' : step.num}
                    </div>
                    <div className="mt-1.5 text-[11px] font-black leading-tight text-slate-900 dark:text-slate-100">
                      {step.short}
                    </div>
                    <div className="text-[10px] font-semibold leading-tight text-slate-600 dark:text-slate-400">
                      {step.label}
                    </div>
                    {isNewlyUnlocked && (
                      <span className="mt-1 rounded-full bg-amber-400/25 px-1.5 py-0.5 text-[9px] font-black text-amber-800 ring-1 ring-amber-400/60 dark:text-amber-200">
                        Mở mới!
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {result.passed && stageNum < 4 && onNextStage ? (
              <button
                type="button"
                onClick={() => onNextStage((stageNum + 1) as 1 | 2 | 3 | 4)}
                className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-teal-500 via-emerald-500 to-cyan-500 px-6 py-3 text-sm font-black text-slate-950 shadow-[0_12px_28px_-8px_rgba(20,184,166,0.65)] ring-2 ring-teal-300/60 transition hover:scale-[1.02] hover:brightness-110 active:scale-[0.99]"
              >
                🚀 Tiếp tục sang Ải {stageNum + 1} ngay →
              </button>
            ) : result.passed && result.unlockedNextStage ? (
              <button
                type="button"
                onClick={() => onAdvanceStage(payload.chapterId, result.unlockedNextStage as 1 | 2 | 3 | 4, payload.tier || 1)}
                className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-teal-600 to-emerald-600 px-6 py-3 text-sm font-extrabold text-white shadow-lg hover:brightness-110"
              >
                Tiến thẳng sang Ải {result.unlockedNextStage} <ArrowRight className="h-4 w-4" />
              </button>
            ) : null}
            {!result.passed && (
              <button
                type="button"
                onClick={() => onAdvanceStage(payload.chapterId, stageNum, payload.tier || 1)}
                className="inline-flex items-center gap-2 rounded-2xl bg-amber-500 px-6 py-3 text-sm font-extrabold text-slate-950 hover:bg-amber-400"
              >
                Thử lại Ải {stageNum}
              </button>
            )}
            <button
              type="button"
              onClick={onExit}
              className="rounded-2xl border-2 border-slate-300 bg-white px-5 py-3 text-sm font-extrabold text-slate-800 hover:bg-slate-100 dark:border-slate-600 dark:bg-[#1E293B] dark:text-slate-100"
            >
              Về Bản đồ 4 Ải
            </button>
          </div>
        </motion.div>
      ) : (
        /* FULL-WIDTH CINEMATIC BATTLE LAYOUT: STAGE ON TOP + LARGE QUESTION/MATCH BELOW */
        <div className="w-full space-y-5">
          {/* TẦNG 1: FULL-WIDTH 3D BATTLE STAGE */}
          <div className="w-full">
            <GameStage3DCanvas
              stageNum={stageNum}
              progress={stage3dProgress}
              currentStep={stage3dCurrentStep}
              totalSteps={stage3dTotalSteps}
              combo={liveCombo}
              hearts={hearts}
              maxHearts={maxHearts}
              bossHpPct={bossHp}
              bossName={bossName}
              lastEvent={stage3dEvent}
              eventSeq={stage3dEventSeq}
              lastDeltaText={stage3dDeltaText}
              tier={payload.tier || 1}
              shieldActive={shieldCharges > 0}
              freezeActive={freezeSecondsLeft > 0}
              doubleActive={doubleDmgActive}
              heroClass={activeHeroClass}
              wardrobe={wardrobe}
              gradeNum={gradeNum ?? payload.grade ?? 6}
              studentName={heroName}
            />
          </div>

          {/* TẦNG 2 & 3: TACTICAL SKILLS + LARGE QUESTION / MATCHING BOARD */}
          <div className="min-w-0 w-full space-y-5">
            {phase === 'match' ? (
              <div className="app-surface space-y-4 rounded-3xl border-2 border-teal-500/80 p-5 dark:border-teal-400/70">
                <div className="relative flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="rounded-full bg-teal-600 px-3 py-0.5 text-[11px] font-extrabold text-white">
                      Phần 1/2 • Ghép Cặp Lý Thuyết — Đợt {matchWave + 1}/{totalWaves} ({matchedPairIds.length}/{pairs.length} cặp)
                    </span>
                    <h3 className="mt-1.5 text-base font-extrabold text-slate-950 dark:text-white">
                      Chạm 1 ô bên Trái rồi chạm ô tương ứng bên Phải để anh hùng vượt Cầu Pha Lê!
                    </h3>
                  </div>
                  <div className="relative flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-xl border border-teal-400/80 bg-teal-50 px-3 py-1 text-xs font-extrabold text-teal-800 dark:border-teal-500/60 dark:bg-teal-950/60 dark:text-teal-200">
                      Điểm nối bảng: {matchScore}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-xl border px-3 py-1 text-xs font-extrabold transition-colors ${
                        matchMistakes > 0
                          ? 'border-rose-500 bg-rose-100 text-rose-700 dark:border-rose-500 dark:bg-rose-950/70 dark:text-rose-200'
                          : 'border-slate-300 bg-slate-100 text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
                      }`}
                    >
                      Nối sai: {matchMistakes}
                    </span>
                    <AnimatePresence>
                      {matchDeltaBadge && (
                        <motion.span
                          key={matchDeltaBadge.id}
                          initial={{ opacity: 0, y: 10, scale: 0.8 }}
                          animate={{ opacity: 1, y: -12, scale: 1.05 }}
                          exit={{ opacity: 0, y: -24, scale: 0.9 }}
                          transition={{ duration: 0.35 }}
                          className={`pointer-events-none absolute -top-3 right-0 z-20 rounded-xl px-2.5 py-1 text-xs font-black text-white shadow-lg ${
                            matchDeltaBadge.type === 'penalty'
                              ? 'bg-rose-600 ring-2 ring-rose-300'
                              : matchDeltaBadge.type === 'shield'
                                ? 'bg-indigo-600 ring-2 ring-cyan-300'
                                : 'bg-emerald-600 ring-2 ring-emerald-300'
                          }`}
                        >
                          {matchDeltaBadge.text}
                        </motion.span>
                      )}
                    </AnimatePresence>
                    {wrongMatchFlash && (
                      <motion.span
                        initial={{ x: -6 }}
                        animate={{ x: [0, -6, 6, -4, 4, 0] }}
                        transition={{ duration: 0.35 }}
                        className="rounded-xl bg-rose-600 px-3 py-1 text-xs font-extrabold text-white"
                      >
                        Chưa khớp — Đụng cột! 💥
                      </motion.span>
                    )}
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-3">
                    {wavePairs.map((p) => {
                      const done = matchedPairIds.includes(p.id);
                      const sel = selectedLeft === p.id;
                      return (
                        <button
                          key={p.id}
                          type="button"
                          disabled={done}
                          onClick={() => setSelectedLeft(p.id)}
                          className={`w-full rounded-2xl border-2 border-b-4 p-4 text-left text-base font-bold transition sm:text-lg ${
                            done
                              ? 'border-emerald-500 bg-emerald-50 text-emerald-800 opacity-65 dark:bg-emerald-950/50 dark:text-emerald-300'
                              : sel
                                ? 'border-amber-500 bg-amber-50 text-slate-950 ring-2 ring-amber-400 dark:bg-amber-950/50 dark:text-white'
                                : 'border-slate-300 bg-white text-slate-900 hover:border-teal-500 dark:border-slate-600 dark:bg-[#1E293B] dark:text-slate-100'
                          }`}
                        >
                          <RichMathText text={p.card_a} />
                        </button>
                      );
                    })}
                  </div>
                  <div className="space-y-3">
                    {shuffledRight.map((r) => {
                      const done = matchedPairIds.includes(r.id);
                      return (
                        <button
                          key={r.id}
                          type="button"
                          disabled={done || !selectedLeft}
                          onClick={() => handleMatchPickRight(r.id)}
                          className={`w-full rounded-2xl border-2 border-b-4 p-4 text-left text-base font-bold transition sm:text-lg ${
                            done
                              ? 'border-emerald-500 bg-emerald-50 text-emerald-800 opacity-65 dark:bg-emerald-950/50 dark:text-emerald-300'
                              : selectedLeft
                                ? 'border-sky-400 bg-sky-50/70 text-slate-900 hover:bg-sky-100 dark:border-sky-500 dark:bg-[#1E293B] dark:text-slate-100'
                                : 'border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-700 dark:bg-[#0F172A] dark:text-slate-300'
                          }`}
                        >
                          <RichMathText text={r.text} />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            ) : curItem ? (
              <div className="space-y-4">
                {/* Power-Ups Bar (Stages 2, 3, 4) */}
                {stageNum >= 2 && (
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border-2 border-amber-400/80 bg-amber-50 px-4 py-2.5 dark:border-amber-500/60 dark:bg-[#1E293B]">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold text-amber-900 dark:text-amber-300">
                      <span>Vật phẩm chiến đấu:</span>
                      {shieldCharges > 0 && (
                        <span className="rounded-lg bg-indigo-600 px-2 py-0.5 text-white">🛡️ Khiên x{shieldCharges}</span>
                      )}
                      {doubleDmgActive && (
                        <span className="rounded-lg bg-rose-600 px-2 py-0.5 text-white">⚡ Chí Mạng x2 BẬT</span>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {curItem.kind === 'mcq' && (
                        <button
                          type="button"
                          disabled={lifelineBusy}
                          onClick={() => void usePowerUp('fifty_fifty')}
                          className="inline-flex items-center gap-1 rounded-xl bg-indigo-600 px-2.5 py-1.5 text-[11px] font-extrabold text-white hover:bg-indigo-500"
                        >
                          50/50 (-15💎)
                        </button>
                      )}
                      {stageNum === 2 && (
                        <button
                          type="button"
                          disabled={lifelineBusy}
                          onClick={() => void usePowerUp('freeze')}
                          className="inline-flex items-center gap-1 rounded-xl bg-sky-600 px-2.5 py-1.5 text-[11px] font-extrabold text-white hover:bg-sky-500"
                        >
                          <Snowflake className="h-3.5 w-3.5" /> +15s (-15💎)
                        </button>
                      )}
                      {(stageNum === 3 || stageNum === 4) && (
                        <>
                          <button
                            type="button"
                            disabled={lifelineBusy}
                            onClick={() => void usePowerUp('shield')}
                            className="inline-flex items-center gap-1 rounded-xl bg-teal-600 px-2.5 py-1.5 text-[11px] font-extrabold text-white hover:bg-teal-500"
                          >
                            <Shield className="h-3.5 w-3.5" /> Khiên (-20💎)
                          </button>
                          {hearts < maxHearts && (
                            <button
                              type="button"
                              disabled={lifelineBusy}
                              onClick={() => void usePowerUp('heal')}
                              className="inline-flex items-center gap-1 rounded-xl bg-rose-600 px-2.5 py-1.5 text-[11px] font-extrabold text-white hover:bg-rose-500"
                            >
                              <Heart className="h-3.5 w-3.5" /> +1 Tim (-20💎)
                            </button>
                          )}
                        </>
                      )}
                      {stageNum === 4 && !doubleDmgActive && (
                        <button
                          type="button"
                          disabled={lifelineBusy}
                          onClick={() => void usePowerUp('double_dmg')}
                          className="inline-flex items-center gap-1 rounded-xl bg-orange-600 px-2.5 py-1.5 text-[11px] font-extrabold text-white hover:bg-orange-500"
                        >
                          <Swords className="h-3.5 w-3.5" /> Chí Mạng x2 (-25💎)
                        </button>
                      )}
                    </div>
                  </div>
                )}

                {/* 4-Tier Question Card */}
                {(() => {
                  const diffMeta = getDifficultyMeta(curItem.difficulty);
                  const quizProgressPct =
                    items.length > 0
                      ? Math.min(100, Math.round(((idx + (feedback ? 1 : 0)) / items.length) * 100))
                      : 0;
                  const tfOptions: Array<{
                    val: 'TRUE' | 'FALSE';
                    label: string;
                    shortcut: string;
                    baseClass: string;
                  }> = [
                    {
                      val: 'TRUE',
                      label: 'ĐÚNG',
                      shortcut: '1 / T',
                      baseClass:
                        'border-emerald-500/80 bg-emerald-600 text-white hover:bg-emerald-500 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0',
                    },
                    {
                      val: 'FALSE',
                      label: 'SAI',
                      shortcut: '2 / F',
                      baseClass:
                        'border-rose-500/80 bg-rose-600 text-white hover:bg-rose-500 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0',
                    },
                  ];

                  return (
                    <div className="app-surface space-y-5 rounded-2xl border-2 border-slate-300 p-6 shadow-sm dark:border-slate-600 sm:p-7">
                      {/* TIER 1: Status Header (Câu + Difficulty + Live Combo + Subtle Progress Bar) */}
                      <div className="space-y-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-600 px-3 py-1 text-white shadow-sm">
                              Câu {idx + 1}/{items.length}
                            </span>
                            <span
                              className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-extrabold ${diffMeta.className}`}
                            >
                              {diffMeta.label}
                            </span>
                            <span className="hidden sm:inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                              {curItem.kind === 'tf' ? '⚡ Đúng / Sai' : '📘 Trắc nghiệm'}
                            </span>
                          </div>
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-extrabold transition-colors ${
                              liveCombo >= 2
                                ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-sm'
                                : 'border border-slate-200 bg-slate-100 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                            }`}
                          >
                            <Flame className="h-3.5 w-3.5" /> Combo x{liveCombo}
                          </span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200/90 dark:bg-slate-700/80">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-teal-500 to-emerald-500 transition-all duration-300"
                            style={{ width: `${quizProgressPct}%` }}
                          />
                        </div>
                      </div>

                      {/* TIER 2: Question Stem */}
                      <div className="rounded-2xl border border-slate-200/90 bg-slate-50/90 p-5 text-lg font-bold leading-relaxed text-slate-900 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-50 sm:p-6 sm:text-xl">
                        <RichMathText text={curItem.stem} />
                        {curItem.kind === 'tf' && curItem.shown_statement && (
                          <div className="mt-3 rounded-xl border-2 border-amber-400 bg-amber-50 p-3.5 text-base font-extrabold text-amber-950 dark:border-amber-500/70 dark:bg-amber-950/50 dark:text-amber-200">
                            Phát biểu đề xuất: <RichMathText text={curItem.shown_statement} />
                          </div>
                        )}
                      </div>

                      {/* TIER 3: Centered SVG Diagram — STRICTLY BELOW STEM AND ABOVE OPTIONS */}
                      {curItem.image_url?.trim() && (
                        <div className="rounded-2xl border-2 border-slate-200 bg-white p-3.5 shadow-sm dark:border-slate-300 dark:bg-slate-50">
                          <img
                            src={curItem.image_url}
                            alt="Hình minh họa câu hỏi"
                            onClick={() => setZoomImageUrl(curItem.image_url || null)}
                            className="mx-auto max-h-[220px] w-auto cursor-zoom-in select-none object-contain sm:max-h-[240px]"
                          />
                          <div className="mt-2.5 flex justify-end">
                            <button
                              type="button"
                              onClick={() => setZoomImageUrl(curItem.image_url || null)}
                              className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-slate-100 px-3 py-1 text-xs font-extrabold text-slate-800 transition hover:bg-slate-200"
                            >
                              🔍 Phóng to hình
                            </button>
                          </div>
                        </div>
                      )}

                      {/* TIER 4: 2x2 Answer Grid / TF Cards + Keyboard Shortcuts + Instant Color Feedback */}
                      <div className="space-y-3">
                        {curItem.kind === 'tf' ? (
                          <div className="grid grid-cols-2 gap-3">
                            {tfOptions.map((opt) => {
                              const isCorrectOpt = Boolean(feedback) && correctAnswerKey === opt.val;
                              const isWrongPicked =
                                Boolean(feedback) && pickedAnswer === opt.val && !feedback?.ok;
                              const isDimmed = Boolean(feedback) && !isCorrectOpt && !isWrongPicked;

                              return (
                                <button
                                  key={opt.val}
                                  type="button"
                                  disabled={busy}
                                  onClick={() => void handleAnswerItem(opt.val)}
                                  className={`relative flex items-center justify-center gap-2 rounded-2xl border-2 px-4 py-4 text-base font-extrabold shadow-md transition-all disabled:cursor-default ${
                                    isCorrectOpt
                                      ? 'border-emerald-500 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-400/70 dark:border-emerald-400 dark:bg-emerald-950/70 dark:text-emerald-100'
                                      : isWrongPicked
                                        ? 'border-rose-500 bg-rose-50 text-rose-900 ring-2 ring-rose-400/70 dark:border-rose-400 dark:bg-rose-950/70 dark:text-rose-100'
                                        : isDimmed
                                          ? 'border-slate-300 bg-slate-100 text-slate-500 opacity-55 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400'
                                          : opt.baseClass
                                  }`}
                                >
                                  {isCorrectOpt ? (
                                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 text-xs font-black text-white">
                                      ✓
                                    </span>
                                  ) : isWrongPicked ? (
                                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-rose-500 text-xs font-black text-white">
                                      ✗
                                    </span>
                                  ) : opt.val === 'TRUE' ? (
                                    <CheckCircle2 className="h-5 w-5" />
                                  ) : (
                                    <X className="h-5 w-5" />
                                  )}
                                  <span>{opt.label}</span>
                                  <kbd
                                    className={`hidden sm:inline-flex items-center rounded-md border px-1.5 py-0.5 text-[10px] font-bold ${
                                      isCorrectOpt || isWrongPicked || isDimmed
                                        ? 'border-current/20 bg-black/5 opacity-70'
                                        : 'border-white/30 bg-white/15 text-white/90'
                                    }`}
                                  >
                                    {opt.shortcut}
                                  </kbd>
                                </button>
                              );
                            })}
                          </div>
                        ) : (
                          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            {(['A', 'B', 'C', 'D'] as const).map((k, optIdx) => {
                              const txt =
                                k === 'A'
                                  ? curItem.opt_a
                                  : k === 'B'
                                    ? curItem.opt_b
                                    : k === 'C'
                                      ? curItem.opt_c
                                      : curItem.opt_d;
                              const elim = (eliminatedMap[curItem.id] || []).includes(k);
                              const isCorrectOpt = Boolean(feedback) && correctAnswerKey === k;
                              const isWrongPicked =
                                Boolean(feedback) && pickedAnswer === k && !feedback?.ok;
                              const isDimmed = Boolean(feedback) && !isCorrectOpt && !isWrongPicked;
                              const badgeColor =
                                k === 'A'
                                  ? 'bg-sky-600 text-white'
                                  : k === 'B'
                                    ? 'bg-teal-600 text-white'
                                    : k === 'C'
                                      ? 'bg-amber-500 text-slate-950'
                                      : 'bg-fuchsia-600 text-white';

                              return (
                                <button
                                  key={k}
                                  type="button"
                                  disabled={busy || elim}
                                  onClick={() => void handleAnswerItem(k)}
                                  className={`group flex items-center gap-3.5 rounded-2xl border-2 border-b-4 p-4 text-left text-base font-semibold transition-all sm:p-5 sm:text-lg ${
                                    elim
                                      ? 'border-dashed border-slate-300 opacity-35 line-through dark:border-slate-700'
                                      : isCorrectOpt
                                        ? 'border-emerald-500 bg-emerald-50 text-emerald-950 shadow-md ring-2 ring-emerald-400/60 dark:border-emerald-400 dark:bg-emerald-950/60 dark:text-emerald-100'
                                        : isWrongPicked
                                          ? 'border-rose-500 bg-rose-50 text-rose-950 shadow-md ring-2 ring-rose-400/60 dark:border-rose-400 dark:bg-rose-950/60 dark:text-rose-100'
                                          : isDimmed
                                            ? 'border-slate-200 bg-slate-50/70 text-slate-500 opacity-55 dark:border-slate-700 dark:bg-slate-900/50 dark:text-slate-400'
                                            : 'border-slate-300 bg-white text-slate-900 shadow-sm hover:-translate-y-0.5 hover:border-teal-500 hover:bg-teal-50/50 hover:shadow-md active:translate-y-0 dark:border-slate-600 dark:bg-[#1E293B] dark:text-slate-50 dark:hover:border-teal-400 dark:hover:bg-slate-800'
                                  }`}
                                >
                                  <span
                                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-black shadow-xs transition-transform group-hover:scale-105 ${
                                      isCorrectOpt
                                        ? 'bg-emerald-500 text-white'
                                        : isWrongPicked
                                          ? 'bg-rose-500 text-white'
                                          : badgeColor
                                    }`}
                                  >
                                    {isCorrectOpt ? '✓' : isWrongPicked ? '✗' : k}
                                  </span>
                                  <span className="min-w-0 flex-1 leading-snug">
                                    <RichMathText text={txt || ''} />
                                  </span>
                                  {isCorrectOpt ? (
                                    <span className="shrink-0 text-base font-black text-emerald-600 dark:text-emerald-300">
                                      ✓
                                    </span>
                                  ) : isWrongPicked ? (
                                    <span className="shrink-0 text-base font-black text-rose-600 dark:text-rose-300">
                                      ✗
                                    </span>
                                  ) : (
                                    !elim && (
                                      <kbd className="hidden shrink-0 items-center justify-center rounded-md border border-slate-200 bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-500 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-400 sm:inline-flex">
                                        {optIdx + 1}
                                      </kbd>
                                    )
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        )}

                        {/* Smooth KaTeX Giải thích Card directly below the answer grid */}
                        <AnimatePresence>
                          {feedback && (
                            <motion.div
                              initial={{ opacity: 0, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -4 }}
                              transition={{ duration: 0.2 }}
                              className={`rounded-2xl border-2 px-4 py-3.5 text-sm font-bold shadow-sm ${
                                feedback.ok
                                  ? 'border-emerald-500 bg-emerald-50 text-emerald-950 dark:border-emerald-400/80 dark:bg-emerald-950/60 dark:text-emerald-100'
                                  : 'border-rose-500 bg-rose-50 text-rose-950 dark:border-rose-400/80 dark:bg-rose-950/60 dark:text-rose-100'
                              }`}
                            >
                              <div className="flex items-center gap-2">
                                <span
                                  className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-xs font-black text-white ${
                                    feedback.ok ? 'bg-emerald-500' : 'bg-rose-500'
                                  }`}
                                >
                                  {feedback.ok ? '✓' : '✗'}
                                </span>
                                <span>{feedback.msg}</span>
                              </div>
                              {feedback.explanation && (
                                <div className="mt-2 border-t border-current/15 pt-2 text-xs font-medium leading-relaxed sm:text-sm">
                                  <span className="mr-1.5 font-extrabold uppercase tracking-wide opacity-80">
                                    Giải thích:
                                  </span>
                                  <RichMathText text={feedback.explanation} />
                                </div>
                              )}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  );
                })()}
              </div>
            ) : (
              <div className="app-surface rounded-3xl p-8 text-center text-sm text-slate-500">
                <Sparkles className="mx-auto mb-2 h-6 w-6 text-teal-500" /> Đang chuẩn bị dữ liệu Ải...
              </div>
            )}
          </div>
        </div>
      )}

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
                🔍 Hình minh họa câu hỏi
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
                className="max-h-[72vh] w-auto mx-auto object-contain select-none"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
