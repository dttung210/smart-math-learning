import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  Award,
  Check,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  GitCompare,
  Layers,
  RotateCcw,
  Sparkles,
  Trophy,
  XCircle,
  Zap,
} from 'lucide-react';
import { apiRequest, ChapterFlashcard, FlashcardScore } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { RichMathText } from '@/components/MathText';
import { cn } from '@/lib/utils';

interface CardTile {
  uid: string;
  pairId: string;
  side: 'A' | 'B';
  text: string;
}

interface TFQuestion {
  id: string;
  promptA: string;
  shownB: string;
  correctB: string;
  isTrue: boolean;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function formatTimeMs(ms: number): string {
  const totalSec = ms / 1000;
  if (totalSec < 60) return `${totalSec.toFixed(1)}s`;
  const m = Math.floor(totalSec / 60);
  const s = (totalSec % 60).toFixed(1).padStart(4, '0');
  return `${m}p ${s}s`;
}

const LINE_COLORS = ['#0d9488', '#d97706', '#0284c7', '#059669', '#e11d48', '#7c3aed', '#ea580c', '#0891b2'];

export function FlashcardMatchModal({
  open,
  onOpenChange,
  chapterId,
  chapterTitle,
  pairs,
  bestScore,
  onScoreSaved,
}: {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  chapterId: string;
  chapterTitle: string;
  pairs: ChapterFlashcard[];
  bestScore?: FlashcardScore | null;
  onScoreSaved: (score: FlashcardScore) => void;
}) {
  const [mode, setMode] = useState<'flip' | 'connect' | 'truefalse' | 'cloze'>('flip');
  const [deckSize, setDeckSize] = useState<6 | 8>(6);
  const [roundPairs, setRoundPairs] = useState<ChapterFlashcard[]>([]);

  // Remember seen pairs in this chapter so each replay minimizes repeats
  const seenMapRef = useRef<Record<string, Set<string>>>({});

  // Common timer state for Flip & Connect
  const [elapsedMs, setElapsedMs] = useState(0);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);
  const [isNewRecord, setIsNewRecord] = useState(false);
  const startTimeRef = useRef<number | null>(null);

  // Mode 1: Flip Memory Match
  const [tiles, setTiles] = useState<CardTile[]>([]);
  const [flippedUids, setFlippedUids] = useState<string[]>([]);
  const [mismatchUids, setMismatchUids] = useState<string[]>([]);
  const [matchedPairIds, setMatchedPairIds] = useState<Set<string>>(new Set());
  const [flips, setFlips] = useState(0);
  const lockRef = useRef(false);
  const timerTimeoutRef = useRef<number | null>(null);

  // Mode 2: Speed Connect (2 columns + SVG lines)
  const [leftCol, setLeftCol] = useState<ChapterFlashcard[]>([]);
  const [rightCol, setRightCol] = useState<ChapterFlashcard[]>([]);
  const [selLeftId, setSelLeftId] = useState<string | null>(null);
  const [selRightId, setSelRightId] = useState<string | null>(null);
  const [connMatchedIds, setConnMatchedIds] = useState<string[]>([]);
  const [connWrong, setConnWrong] = useState<{ left?: string; right?: string } | null>(null);
  const [connMoves, setConnMoves] = useState(0);
  const boardRef = useRef<HTMLDivElement | null>(null);
  const leftRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const rightRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [lines, setLines] = useState<Array<{ x1: number; y1: number; x2: number; y2: number; color: string }>>([]);

  // Mode 3: True/False 10s Lightning
  const [tfDeck, setTfDeck] = useState<TFQuestion[]>([]);
  const [tfIdx, setTfIdx] = useState(0);
  const [tfPicked, setTfPicked] = useState<'true' | 'false' | 'timeout' | null>(null);
  const [tfCorrectCount, setTfCorrectCount] = useState(0);
  const [tfSecLeft, setTfSecLeft] = useState(10);

  // Mode 4: Cloze Active Recall
  const [clozeRevealedIds, setClozeRevealedIds] = useState<Set<string>>(new Set());

  const drawSmartPairs = useCallback(
    (count: number) => {
      if (pairs.length === 0) return [];
      const target = Math.min(count, pairs.length);
      if (!seenMapRef.current[chapterId]) seenMapRef.current[chapterId] = new Set();
      const seen = seenMapRef.current[chapterId];
      const unseen = pairs.filter((p) => !seen.has(p.id));
      let chosen: ChapterFlashcard[];
      if (unseen.length >= target) {
        chosen = shuffle(unseen).slice(0, target);
      } else {
        const remainder = shuffle(pairs.filter((p) => seen.has(p.id))).slice(0, target - unseen.length);
        chosen = shuffle([...unseen, ...remainder]);
        // Reset seen cycle if we've exhausted the pool
        seen.clear();
      }
      for (const p of chosen) seen.add(p.id);
      return chosen;
    },
    [chapterId, pairs]
  );

  const buildTrueFalseDeck = useCallback(
    (sourcePairs: ChapterFlashcard[]) => {
      const count = Math.min(8, sourcePairs.length);
      const sampled = shuffle(sourcePairs).slice(0, count);
      return sampled.map((p, i) => {
        const makeTrue = i % 2 === 0 || sourcePairs.length < 2;
        if (makeTrue) {
          return {
            id: p.id,
            promptA: p.card_a,
            shownB: p.card_b,
            correctB: p.card_b,
            isTrue: true,
          };
        }
        const others = sourcePairs.filter((o) => o.id !== p.id && o.card_b !== p.card_b);
        const decoy = others[Math.floor(Math.random() * others.length)] || p;
        return {
          id: p.id,
          promptA: p.card_a,
          shownB: decoy.card_b,
          correctB: p.card_b,
          isTrue: decoy.card_b === p.card_b,
        };
      });
    },
    []
  );

  const resetRound = useCallback(
    (nextMode = mode, nextSize = deckSize) => {
      if (timerTimeoutRef.current) {
        window.clearTimeout(timerTimeoutRef.current);
        timerTimeoutRef.current = null;
      }
      lockRef.current = false;
      startTimeRef.current = null;
      setElapsedMs(0);
      setRunning(false);
      setFinished(false);
      setIsNewRecord(false);

      const picked = drawSmartPairs(nextSize);
      setRoundPairs(picked);

      // Mode 1 setup
      const deck: CardTile[] = [];
      for (const p of picked) {
        deck.push({ uid: `${p.id}_A`, pairId: p.id, side: 'A', text: p.card_a });
        deck.push({ uid: `${p.id}_B`, pairId: p.id, side: 'B', text: p.card_b });
      }
      setTiles(shuffle(deck));
      setFlippedUids([]);
      setMismatchUids([]);
      setMatchedPairIds(new Set());
      setFlips(0);

      // Mode 2 setup
      setLeftCol(shuffle(picked));
      setRightCol(shuffle(picked));
      setSelLeftId(null);
      setSelRightId(null);
      setConnMatchedIds([]);
      setConnWrong(null);
      setConnMoves(0);
      setLines([]);

      // Mode 3 setup
      if (nextMode === 'truefalse') {
        setTfDeck(buildTrueFalseDeck(pairs));
        setTfIdx(0);
        setTfPicked(null);
        setTfCorrectCount(0);
        setTfSecLeft(10);
      }

      // Mode 4 setup
      if (nextMode === 'cloze') {
        setClozeRevealedIds(new Set());
      }
    },
    [buildTrueFalseDeck, deckSize, drawSmartPairs, mode, pairs]
  );

  useEffect(() => {
    if (open && chapterId) {
      resetRound(mode, deckSize);
    }
    return () => {
      if (timerTimeoutRef.current) window.clearTimeout(timerTimeoutRef.current);
    };
  }, [open, chapterId]);

  useEffect(() => {
    if (!running || finished || (mode !== 'flip' && mode !== 'connect')) return;
    const id = window.setInterval(() => {
      if (startTimeRef.current !== null) {
        setElapsedMs(Math.round(performance.now() - startTimeRef.current));
      }
    }, 100);
    return () => window.clearInterval(id);
  }, [running, finished, mode]);

  // Mode 3 countdown timer
  useEffect(() => {
    if (!open || mode !== 'truefalse' || tfPicked !== null || tfIdx >= tfDeck.length) return;
    if (tfSecLeft <= 0) {
      setTfPicked('timeout');
      return;
    }
    const t = window.setTimeout(() => setTfSecLeft((s) => s - 1), 1000);
    return () => window.clearTimeout(t);
  }, [open, mode, tfPicked, tfIdx, tfDeck.length, tfSecLeft]);

  // Compute SVG connector coordinates for Speed Connect mode
  const recomputeLines = useCallback(() => {
    if (mode !== 'connect' || !boardRef.current) {
      setLines([]);
      return;
    }
    const boardRect = boardRef.current.getBoundingClientRect();
    const nextLines: Array<{ x1: number; y1: number; x2: number; y2: number; color: string }> = [];
    connMatchedIds.forEach((pairId, idx) => {
      const lEl = leftRefs.current[pairId];
      const rEl = rightRefs.current[pairId];
      if (lEl && rEl) {
        const lr = lEl.getBoundingClientRect();
        const rr = rEl.getBoundingClientRect();
        nextLines.push({
          x1: lr.right - boardRect.left,
          y1: lr.top + lr.height / 2 - boardRect.top,
          x2: rr.left - boardRect.left,
          y2: rr.top + rr.height / 2 - boardRect.top,
          color: LINE_COLORS[idx % LINE_COLORS.length],
        });
      }
    });
    setLines(nextLines);
  }, [connMatchedIds, mode]);

  useLayoutEffect(() => {
    recomputeLines();
    window.addEventListener('resize', recomputeLines);
    return () => window.removeEventListener('resize', recomputeLines);
  }, [recomputeLines, leftCol, rightCol, open]);

  async function saveScore(finalTimeMs: number, finalFlips: number) {
    try {
      const res = await apiRequest<{ ok: true; isNewRecord: boolean; score: FlashcardScore }>(
        '/api/student/flashcards/score',
        'POST',
        { chapterId, timeMs: finalTimeMs, flips: finalFlips }
      );
      if (res.isNewRecord) setIsNewRecord(true);
      if (res.score) onScoreSaved(res.score);
    } catch {}
  }

  // Handle Flip Memory card click
  function handleCardClick(tile: CardTile) {
    if (finished || lockRef.current) return;
    if (matchedPairIds.has(tile.pairId) || flippedUids.includes(tile.uid)) return;

    if (!running) {
      startTimeRef.current = performance.now();
      setRunning(true);
    }

    if (flippedUids.length === 0) {
      setFlippedUids([tile.uid]);
      return;
    }

    if (flippedUids.length === 1) {
      const firstUid = flippedUids[0];
      const firstTile = tiles.find((t) => t.uid === firstUid);
      if (!firstTile) return;

      const nextFlips = flips + 1;
      setFlips(nextFlips);
      setFlippedUids([firstUid, tile.uid]);

      if (firstTile.pairId === tile.pairId) {
        const nextMatched = new Set(matchedPairIds);
        nextMatched.add(tile.pairId);
        setMatchedPairIds(nextMatched);
        setFlippedUids([]);

        if (nextMatched.size === roundPairs.length && roundPairs.length > 0) {
          const finalMs =
            startTimeRef.current !== null ? Math.max(500, Math.round(performance.now() - startTimeRef.current)) : elapsedMs;
          setElapsedMs(finalMs);
          setRunning(false);
          setFinished(true);
          saveScore(finalMs, nextFlips);
        }
      } else {
        lockRef.current = true;
        setMismatchUids([firstUid, tile.uid]);
        timerTimeoutRef.current = window.setTimeout(() => {
          setFlippedUids([]);
          setMismatchUids([]);
          lockRef.current = false;
        }, 850);
      }
    }
  }

  // Handle Speed Connect click (supports clicking Left->Right OR Right->Left)
  function tryConnect(lId: string | null, rId: string | null) {
    if (!lId || !rId) return;
    const nextMoves = connMoves + 1;
    setConnMoves(nextMoves);
    if (lId === rId) {
      const nextMatched = [...connMatchedIds, lId];
      setConnMatchedIds(nextMatched);
      setSelLeftId(null);
      setSelRightId(null);
      if (nextMatched.length === roundPairs.length && roundPairs.length > 0) {
        const finalMs =
          startTimeRef.current !== null ? Math.max(500, Math.round(performance.now() - startTimeRef.current)) : elapsedMs;
        setElapsedMs(finalMs);
        setRunning(false);
        setFinished(true);
        saveScore(finalMs, nextMoves);
      }
    } else {
      setConnWrong({ left: lId, right: rId });
      window.setTimeout(() => {
        setConnWrong(null);
        setSelLeftId(null);
        setSelRightId(null);
      }, 550);
    }
  }

  function handleSelectLeft(id: string) {
    if (finished || connMatchedIds.includes(id) || connWrong) return;
    if (!running) {
      startTimeRef.current = performance.now();
      setRunning(true);
    }
    if (selLeftId === id) {
      setSelLeftId(null);
      return;
    }
    setSelLeftId(id);
    if (selRightId) tryConnect(id, selRightId);
  }

  function handleSelectRight(id: string) {
    if (finished || connMatchedIds.includes(id) || connWrong) return;
    if (!running) {
      startTimeRef.current = performance.now();
      setRunning(true);
    }
    if (selRightId === id) {
      setSelRightId(null);
      return;
    }
    setSelRightId(id);
    if (selLeftId) tryConnect(selLeftId, id);
  }

  const tfDone = mode === 'truefalse' && tfIdx >= tfDeck.length && tfDeck.length > 0;
  const currentTf = mode === 'truefalse' && tfIdx < tfDeck.length ? tfDeck[tfIdx] : null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="flex max-h-[94vh] w-[96vw] max-w-5xl flex-col overflow-hidden border-[#D9E7E4] bg-[#F6FAF9] p-4 dark:border-[#173B3B] dark:bg-[#071617] sm:max-w-5xl sm:p-6">
        <DialogHeader className="shrink-0">
          <DialogTitle className="flex flex-wrap items-center justify-between gap-2 pr-7 text-base sm:text-lg">
            <span className="flex items-center gap-2 text-teal-900 dark:text-teal-200">
              <Sparkles className="h-5 w-5 text-amber-500" />
              <span>Luyện trí nhớ Lý thuyết — {chapterTitle}</span>
            </span>
            <span className="text-xs font-normal text-slate-500 dark:text-slate-400">
              Kho Chương: {pairs.length} kiến thức
            </span>
          </DialogTitle>
        </DialogHeader>

        {/* 4 Learning Game Modes Switcher */}
        <div className="no-scrollbar flex shrink-0 items-center gap-1.5 overflow-x-auto rounded-2xl border border-[#D9E7E4] bg-white p-1.5 dark:border-[#173B3B] dark:bg-[#0B2223]">
          {(
            [
              { id: 'flip', label: 'Lật thẻ Ghép cặp', icon: Layers },
              { id: 'connect', label: 'Nối ô 2 bên', icon: GitCompare },
              { id: 'truefalse', label: 'Đúng hay Sai? (10s)', icon: Zap },
              { id: 'cloze', label: 'Che mờ Tự nhẩm', icon: EyeOff },
            ] as const
          ).map((m) => {
            const Icon = m.icon;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  setMode(m.id);
                  resetRound(m.id, deckSize);
                }}
                className={cn(
                  'inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-all sm:text-sm',
                  mode === m.id
                    ? 'bg-teal-600 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-teal-50 hover:text-teal-800 dark:text-slate-300 dark:hover:bg-teal-950/60 dark:hover:text-teal-200'
                )}
              >
                <Icon className="h-4 w-4" />
                {m.label}
              </button>
            );
          })}
        </div>

        {/* Top Stats & Controls Bar for Flip & Connect */}
        {(mode === 'flip' || mode === 'connect') && (
          <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 rounded-xl border border-[#D9E7E4] bg-white px-3.5 py-2.5 text-xs dark:border-[#173B3B] dark:bg-[#0B2223]">
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <span className="inline-flex items-center gap-1.5 font-bold tabular-nums text-teal-700 dark:text-teal-300">
                <Clock className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                Thời gian: <span className="text-sm">{formatTimeMs(elapsedMs)}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 font-semibold tabular-nums text-slate-700 dark:text-slate-200">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                Đã ghép: {mode === 'flip' ? matchedPairIds.size : connMatchedIds.length}/{roundPairs.length} cặp
              </span>
              <span className="font-medium tabular-nums text-slate-500 dark:text-slate-400">
                {mode === 'flip' ? `Lượt lật: ${flips}` : `Lượt nối: ${connMoves}`}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {pairs.length >= 8 && (
                <div className="inline-flex rounded-lg bg-[#F6FAF9] p-0.5 ring-1 ring-[#D9E7E4] dark:bg-[#061213] dark:ring-[#173B3B]">
                  {([6, 8] as const).map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => {
                        setDeckSize(sz);
                        resetRound(mode, sz);
                      }}
                      className={cn(
                        'rounded-md px-2.5 py-1 text-[11px] font-bold transition-colors',
                        deckSize === sz
                          ? 'bg-teal-600 text-white'
                          : 'text-slate-600 hover:text-teal-700 dark:text-slate-300'
                      )}
                    >
                      {sz} cặp
                    </button>
                  ))}
                </div>
              )}
              {bestScore && (
                <Badge className="bg-amber-100 text-[11px] font-bold text-amber-800 hover:bg-amber-100 dark:bg-amber-950 dark:text-amber-200">
                  <Trophy className="mr-1 h-3 w-3" /> Kỷ lục: {formatTimeMs(bestScore.best_time_ms)}
                </Badge>
              )}
              <Button variant="outline" size="sm" className="h-7 text-xs font-semibold" onClick={() => resetRound(mode, deckSize)}>
                <RotateCcw className="mr-1 h-3 w-3" /> Đổi bộ thẻ mới
              </Button>
            </div>
          </div>
        )}

        {/* Main Content Body */}
        <div className="flex-1 overflow-y-auto pr-0.5">
          {/* VICTORY SCREEN FOR MODE 1 & MODE 2 */}
          {(mode === 'flip' || mode === 'connect') && finished && (
            <div className="space-y-4 py-2">
              <div className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-teal-50 p-6 text-center shadow-sm dark:border-emerald-800 dark:from-emerald-950/50 dark:via-[#0B2223] dark:to-teal-950/40">
                <div className="mx-auto mb-2 flex h-14 w-14 items-center justify-center rounded-full bg-amber-100 text-amber-600 ring-4 ring-amber-50 dark:bg-amber-950 dark:text-amber-300 dark:ring-amber-900/40">
                  <Award className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-extrabold text-emerald-900 dark:text-emerald-200">
                  Hoàn thành xuất sắc!
                </h3>
                {isNewRecord && (
                  <div className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-amber-500 px-3 py-0.5 text-xs font-bold text-white shadow-xs">
                    <Trophy className="h-3.5 w-3.5" /> Kỷ lục mới nhanh nhất!
                  </div>
                )}
                <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-sm">
                  <div className="rounded-xl bg-white px-5 py-2.5 shadow-xs ring-1 ring-emerald-200 dark:bg-[#071314] dark:ring-emerald-800">
                    <div className="text-xs text-slate-500 dark:text-slate-400">Thời gian hoàn thành</div>
                    <div className="text-xl font-extrabold tabular-nums text-teal-700 dark:text-teal-300">
                      {formatTimeMs(elapsedMs)}
                    </div>
                  </div>
                  <div className="rounded-xl bg-white px-5 py-2.5 shadow-xs ring-1 ring-emerald-200 dark:bg-[#071314] dark:ring-emerald-800">
                    <div className="text-xs text-slate-500 dark:text-slate-400">Tổng số lượt</div>
                    <div className="text-xl font-extrabold tabular-nums text-slate-800 dark:text-slate-100">
                      {mode === 'flip' ? flips : connMoves} lượt
                    </div>
                  </div>
                </div>
                <div className="mt-5 flex flex-wrap justify-center gap-2.5">
                  <Button className="bg-teal-600 font-semibold text-white hover:bg-teal-700" onClick={() => resetRound(mode, deckSize)}>
                    <RotateCcw className="mr-1.5 h-4 w-4" /> Chơi ván thẻ mới (không trùng)
                  </Button>
                  <Button variant="outline" onClick={() => onOpenChange(false)}>
                    Quay lại bài học
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Ôn lại nhanh {roundPairs.length} kiến thức vừa ghép
                </div>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {roundPairs.map((p) => (
                    <div
                      key={p.id}
                      className="flex flex-col justify-between gap-1.5 rounded-xl border border-[#D9E7E4] bg-white p-3 text-sm dark:border-[#173B3B] dark:bg-[#0B2223]"
                    >
                      <span className="font-semibold text-slate-800 dark:text-slate-100">
                        <RichMathText text={p.card_a} />
                      </span>
                      <span className="font-bold text-teal-700 dark:text-teal-300">
                        &rarr; <RichMathText text={p.card_b} />
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* MODE 1: FLIP MEMORY MATCH (BIGGER, HIGH CONTRAST, LIGHT/DARK SAFE) */}
          {mode === 'flip' && !finished && (
            <div className="space-y-3 py-1">
              <p className="text-center text-xs text-slate-500 dark:text-slate-400">
                Bấm lật 2 thẻ có cùng kiến thức lý thuyết. Lật sai thẻ sẽ úp lại sau 0,85 giây để em rèn trí nhớ!
              </p>
              <div
                className={cn(
                  'grid gap-3 sm:gap-4',
                  roundPairs.length <= 6 ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4' : 'grid-cols-2 sm:grid-cols-4'
                )}
              >
                {tiles.map((tile, idx) => {
                  const isMatched = matchedPairIds.has(tile.pairId);
                  const isFlipped = flippedUids.includes(tile.uid);
                  const isMismatch = mismatchUids.includes(tile.uid);
                  const showFace = isMatched || isFlipped;

                  return (
                    <button
                      key={tile.uid}
                      type="button"
                      disabled={isMatched || showFace}
                      onClick={() => handleCardClick(tile)}
                      className={cn(
                        'relative flex min-h-[132px] flex-col items-center justify-center rounded-2xl border-2 p-3.5 text-center transition-all duration-200 sm:min-h-[155px]',
                        isMatched
                          ? 'border-emerald-400 bg-emerald-50 text-emerald-950 shadow-sm dark:border-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-100'
                          : isMismatch
                            ? 'border-rose-400 bg-rose-50 text-rose-950 shadow-md dark:border-rose-600 dark:bg-rose-950/60 dark:text-rose-100'
                            : isFlipped
                              ? tile.side === 'A'
                                ? 'border-teal-500 bg-white text-slate-900 shadow-lg dark:border-teal-400 dark:bg-[#0D2B2C] dark:text-slate-50'
                                : 'border-amber-500 bg-amber-50/40 text-slate-900 shadow-lg dark:border-amber-400 dark:bg-[#231C0F] dark:text-slate-50'
                              : 'border-slate-300/50 bg-gradient-to-br from-[#0F766E] to-[#1E293B] text-white shadow-sm hover:-translate-y-0.5 hover:shadow-md active:scale-[0.98] dark:border-teal-800/80 dark:from-[#0D4F4B] dark:to-[#0F172A]'
                      )}
                    >
                      {showFace ? (
                        <>
                          <span
                            className={cn(
                              'mb-2 rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider',
                              tile.side === 'A'
                                ? 'bg-teal-100 text-teal-800 dark:bg-teal-900/90 dark:text-teal-200'
                                : 'bg-amber-100 text-amber-800 dark:bg-amber-900/90 dark:text-amber-200'
                            )}
                          >
                            {tile.side === 'A' ? 'Đề / Khái niệm' : 'Công thức / Đáp'}
                          </span>
                          <div className="text-sm font-semibold leading-relaxed sm:text-[15px]">
                            <RichMathText text={tile.text} />
                          </div>
                          {isMatched && (
                            <CheckCircle2 className="absolute right-2 top-2 h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                          )}
                        </>
                      ) : (
                        <div className="flex flex-col items-center gap-2">
                          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 font-mono text-base font-extrabold ring-1 ring-white/25">
                            {idx + 1}
                          </span>
                          <span className="text-xs font-semibold tracking-wide text-teal-50/90">Chạm để lật</span>
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* MODE 2: SPEED CONNECT 2 COLUMNS WITH SVG LINES */}
          {mode === 'connect' && !finished && (
            <div className="space-y-3 py-1">
              <p className="text-center text-xs text-slate-500 dark:text-slate-400">
                Chọn 1 ô ở <b>Cột Trái (Khái niệm)</b> rồi bấm nối sang ô đúng ở <b>Cột Phải (Công thức / Định lí)</b>!
              </p>
              <div ref={boardRef} className="relative grid grid-cols-2 gap-6 sm:gap-14">
                {/* SVG Connector Layer */}
                <svg
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-10 h-full w-full overflow-visible"
                >
                  {lines.map((ln, i) => (
                    <g key={i}>
                      <line
                        x1={ln.x1}
                        y1={ln.y1}
                        x2={ln.x2}
                        y2={ln.y2}
                        stroke={ln.color}
                        strokeWidth={3}
                        strokeLinecap="round"
                        opacity={0.75}
                      />
                      <circle cx={ln.x1} cy={ln.y1} r={5} fill={ln.color} />
                      <circle cx={ln.x2} cy={ln.y2} r={5} fill={ln.color} />
                    </g>
                  ))}
                </svg>

                {/* Left Column */}
                <div className="z-20 space-y-2.5">
                  <div className="text-center text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-300">
                    Khái niệm / Đề
                  </div>
                  {leftCol.map((item) => {
                    const matchedIdx = connMatchedIds.indexOf(item.id);
                    const isMatched = matchedIdx !== -1;
                    const isSelected = selLeftId === item.id;
                    const isWrong = connWrong?.left === item.id;
                    return (
                      <button
                        key={item.id}
                        ref={(el) => {
                          leftRefs.current[item.id] = el;
                        }}
                        type="button"
                        disabled={isMatched}
                        onClick={() => handleSelectLeft(item.id)}
                        className={cn(
                          'flex min-h-[76px] w-full items-center justify-between gap-2 rounded-2xl border-2 px-3.5 py-2.5 text-left text-xs font-semibold transition-all sm:min-h-[84px] sm:text-sm',
                          isMatched
                            ? 'border-emerald-400 bg-emerald-50/90 text-emerald-950 dark:border-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-100'
                            : isWrong
                              ? 'border-rose-500 bg-rose-50 text-rose-900 dark:border-rose-600 dark:bg-rose-950/60 dark:text-rose-100'
                              : isSelected
                                ? 'border-teal-500 bg-teal-50 text-slate-900 shadow-md ring-2 ring-teal-400/40 dark:border-teal-400 dark:bg-[#0E3233] dark:text-white'
                                : 'border-[#D9E7E4] bg-white text-slate-800 hover:border-teal-400 dark:border-[#173B3B] dark:bg-[#0B2223] dark:text-slate-100 dark:hover:border-teal-600'
                        )}
                      >
                        <span className="flex-1 leading-snug">
                          <RichMathText text={item.card_a} />
                        </span>
                        <span
                          className={cn(
                            'h-3 w-3 shrink-0 rounded-full',
                            isMatched ? 'bg-emerald-500' : isSelected ? 'bg-teal-500' : 'bg-slate-300 dark:bg-slate-600'
                          )}
                        />
                      </button>
                    );
                  })}
                </div>

                {/* Right Column */}
                <div className="z-20 space-y-2.5">
                  <div className="text-center text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                    Công thức / Định lí
                  </div>
                  {rightCol.map((item) => {
                    const matchedIdx = connMatchedIds.indexOf(item.id);
                    const isMatched = matchedIdx !== -1;
                    const isSelected = selRightId === item.id;
                    const isWrong = connWrong?.right === item.id;
                    return (
                      <button
                        key={item.id}
                        ref={(el) => {
                          rightRefs.current[item.id] = el;
                        }}
                        type="button"
                        disabled={isMatched}
                        onClick={() => handleSelectRight(item.id)}
                        className={cn(
                          'flex min-h-[76px] w-full items-center justify-between gap-2 rounded-2xl border-2 px-3.5 py-2.5 text-left text-xs font-bold transition-all sm:min-h-[84px] sm:text-sm',
                          isMatched
                            ? 'border-emerald-400 bg-emerald-50/90 text-emerald-950 dark:border-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-100'
                            : isWrong
                              ? 'border-rose-500 bg-rose-50 text-rose-900 dark:border-rose-600 dark:bg-rose-950/60 dark:text-rose-100'
                              : isSelected
                                ? 'border-amber-500 bg-amber-50 text-slate-900 shadow-md ring-2 ring-amber-400/40 dark:border-amber-400 dark:bg-[#2A200E] dark:text-white'
                                : 'border-[#D9E7E4] bg-white text-teal-800 hover:border-amber-400 dark:border-[#173B3B] dark:bg-[#0B2223] dark:text-teal-200 dark:hover:border-amber-600'
                        )}
                      >
                        <span
                          className={cn(
                            'h-3 w-3 shrink-0 rounded-full',
                            isMatched ? 'bg-emerald-500' : isSelected ? 'bg-amber-500' : 'bg-slate-300 dark:bg-slate-600'
                          )}
                        />
                        <span className="flex-1 leading-snug">
                          <RichMathText text={item.card_b} />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* MODE 3: TRUE / FALSE LIGHTNING CHALLENGE */}
          {mode === 'truefalse' && (
            <div className="mx-auto max-w-2xl space-y-4 py-3">
              {tfDone ? (
                <div className="rounded-2xl border border-teal-200 bg-white p-6 text-center shadow-sm dark:border-teal-800 dark:bg-[#0B2223]">
                  <Trophy className="mx-auto mb-2 h-12 w-12 text-amber-500" />
                  <h3 className="text-xl font-extrabold text-slate-900 dark:text-slate-100">
                    Kết quả Phản xạ Lý thuyết
                  </h3>
                  <p className="mt-2 text-base font-bold text-teal-700 dark:text-teal-300">
                    Em trả lời đúng {tfCorrectCount} / {tfDeck.length} phát biểu!
                  </p>
                  <Button
                    className="mt-4 bg-teal-600 text-white hover:bg-teal-700"
                    onClick={() => resetRound('truefalse', deckSize)}
                  >
                    <RotateCcw className="mr-1.5 h-4 w-4" /> Thử lượt mới (câu mới)
                  </Button>
                </div>
              ) : currentTf ? (
                <div className="space-y-4 rounded-2xl border border-[#D9E7E4] bg-white p-5 shadow-sm dark:border-[#173B3B] dark:bg-[#0B2223] sm:p-6">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-slate-500 dark:text-slate-400">
                      Câu {tfIdx + 1} / {tfDeck.length} • Đúng: {tfCorrectCount}
                    </span>
                    <span
                      className={cn(
                        'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 tabular-nums',
                        tfSecLeft <= 3
                          ? 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                          : 'bg-teal-50 text-teal-700 dark:bg-teal-950 dark:text-teal-300'
                      )}
                    >
                      <Clock className="h-3.5 w-3.5" /> {tfSecLeft}s
                    </span>
                  </div>

                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className={cn('h-full transition-all duration-500', tfSecLeft <= 3 ? 'bg-rose-500' : 'bg-teal-500')}
                      style={{ width: `${(tfSecLeft / 10) * 100}%` }}
                    />
                  </div>

                  <div className="rounded-2xl border border-[#D9E7E4] bg-[#F6FAF9] p-5 text-center dark:border-[#173B3B] dark:bg-[#061213]">
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Phát biểu sau ĐÚNG hay SAI?
                    </div>
                    <div className="mt-3 text-base font-bold text-slate-900 dark:text-slate-100 sm:text-lg">
                      <RichMathText text={currentTf.promptA} />
                    </div>
                    <div className="my-2 text-xs font-bold text-teal-600 dark:text-teal-400">&hArr; tương ứng là:</div>
                    <div className="text-base font-extrabold text-teal-800 dark:text-teal-300 sm:text-lg">
                      <RichMathText text={currentTf.shownB} />
                    </div>
                  </div>

                  {tfPicked === null ? (
                    <div className="grid grid-cols-2 gap-3">
                      <Button
                        size="lg"
                        className="h-14 rounded-2xl bg-emerald-600 text-base font-bold text-white hover:bg-emerald-700"
                        onClick={() => {
                          setTfPicked('true');
                          if (currentTf.isTrue) setTfCorrectCount((c) => c + 1);
                        }}
                      >
                        <Check className="mr-2 h-5 w-5" /> ĐÚNG
                      </Button>
                      <Button
                        size="lg"
                        className="h-14 rounded-2xl bg-rose-600 text-base font-bold text-white hover:bg-rose-700"
                        onClick={() => {
                          setTfPicked('false');
                          if (!currentTf.isTrue) setTfCorrectCount((c) => c + 1);
                        }}
                      >
                        <XCircle className="mr-2 h-5 w-5" /> SAI
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {(() => {
                        const isRight =
                          (tfPicked === 'true' && currentTf.isTrue) ||
                          (tfPicked === 'false' && !currentTf.isTrue);
                        return (
                          <div
                            className={cn(
                              'rounded-xl border p-3.5 text-sm',
                              isRight
                                ? 'border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-100'
                                : 'border-rose-300 bg-rose-50 text-rose-950 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-100'
                            )}
                          >
                            <div className="font-bold">
                              {tfPicked === 'timeout'
                                ? 'Hết 10 giây mất rồi!'
                                : isRight
                                  ? 'Chính xác! Rất tỉnh táo!'
                                  : 'Chưa đúng — Xem lại để tránh bẫy nhé:'}
                            </div>
                            <div className="mt-1">
                              Kiến thức chuẩn: <b className="text-teal-700 dark:text-teal-300"><RichMathText text={currentTf.correctB} /></b>
                            </div>
                          </div>
                        );
                      })()}
                      <Button
                        className="w-full bg-teal-600 font-semibold text-white hover:bg-teal-700"
                        onClick={() => {
                          setTfIdx((i) => i + 1);
                          setTfPicked(null);
                          setTfSecLeft(10);
                        }}
                      >
                        {tfIdx + 1 < tfDeck.length ? 'Câu tiếp theo →' : 'Xem kết quả'}
                      </Button>
                    </div>
                  )}
                </div>
              ) : null}
            </div>
          )}

          {/* MODE 4: CLOZE ACTIVE RECALL */}
          {mode === 'cloze' && (
            <div className="space-y-3 py-1">
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#D9E7E4] bg-white px-3.5 py-2.5 dark:border-[#173B3B] dark:bg-[#0B2223]">
                <span className="text-xs text-slate-600 dark:text-slate-300">
                  Tự nhẩm công thức trong đầu trước, sau đó chạm vào từng ô bên phải để kiểm tra trí nhớ!
                </span>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-7 text-xs"
                    onClick={() => setClozeRevealedIds(new Set(pairs.map((p) => p.id)))}
                  >
                    <Eye className="mr-1 h-3.5 w-3.5" /> Mở hết
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-7 text-xs"
                    onClick={() => setClozeRevealedIds(new Set())}
                  >
                    <EyeOff className="mr-1 h-3.5 w-3.5" /> Che hết
                  </Button>
                </div>
              </div>

              <div className="grid gap-2.5 sm:grid-cols-2">
                {pairs.map((p, idx) => {
                  const revealed = clozeRevealedIds.has(p.id);
                  return (
                    <div
                      key={p.id}
                      className="flex flex-col justify-between gap-2 rounded-2xl border border-[#D9E7E4] bg-white p-3.5 shadow-xs dark:border-[#173B3B] dark:bg-[#0B2223]"
                    >
                      <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                        <span className="mr-1.5 font-mono text-xs text-teal-600 dark:text-teal-400">#{idx + 1}</span>
                        <RichMathText text={p.card_a} />
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setClozeRevealedIds((prev) => {
                            const next = new Set(prev);
                            if (next.has(p.id)) next.delete(p.id);
                            else next.add(p.id);
                            return next;
                          })
                        }
                        className={cn(
                          'w-full rounded-xl border px-3 py-2 text-left text-sm font-bold transition-all',
                          revealed
                            ? 'border-emerald-300 bg-emerald-50/70 text-emerald-950 dark:border-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-100'
                            : 'border-dashed border-amber-300 bg-amber-50/60 text-amber-800 hover:bg-amber-100/70 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200'
                        )}
                      >
                        {revealed ? (
                          <RichMathText text={p.card_b} />
                        ) : (
                          <span className="flex items-center justify-center gap-1.5 text-xs font-semibold">
                            <Eye className="h-3.5 w-3.5" /> Chạm để kiểm tra đáp án trong não
                          </span>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
