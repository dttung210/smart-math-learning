import { useEffect, useRef, useState } from 'react';
import { Award, CheckCircle2, Clock, RotateCcw, Sparkles, Trophy, Zap } from 'lucide-react';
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
  const [tiles, setTiles] = useState<CardTile[]>([]);
  const [flippedUids, setFlippedUids] = useState<string[]>([]);
  const [mismatchUids, setMismatchUids] = useState<string[]>([]);
  const [matchedPairIds, setMatchedPairIds] = useState<Set<string>>(new Set());
  const [flips, setFlips] = useState(0);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);
  const [isNewRecord, setIsNewRecord] = useState(false);

  const startTimeRef = useRef<number | null>(null);
  const lockRef = useRef(false);
  const timerTimeoutRef = useRef<number | null>(null);

  const activePairs = pairs.slice(0, 8);

  function initDeck() {
    if (timerTimeoutRef.current) {
      window.clearTimeout(timerTimeoutRef.current);
      timerTimeoutRef.current = null;
    }
    lockRef.current = false;
    startTimeRef.current = null;
    const deck: CardTile[] = [];
    for (const p of activePairs) {
      deck.push({ uid: `${p.id}_A`, pairId: p.id, side: 'A', text: p.card_a });
      deck.push({ uid: `${p.id}_B`, pairId: p.id, side: 'B', text: p.card_b });
    }
    setTiles(shuffle(deck));
    setFlippedUids([]);
    setMismatchUids([]);
    setMatchedPairIds(new Set());
    setFlips(0);
    setElapsedMs(0);
    setRunning(false);
    setFinished(false);
    setIsNewRecord(false);
  }

  useEffect(() => {
    if (open && chapterId) {
      initDeck();
    }
    return () => {
      if (timerTimeoutRef.current) window.clearTimeout(timerTimeoutRef.current);
    };
  }, [open, chapterId, pairs.length]);

  useEffect(() => {
    if (!running || finished) return;
    const id = window.setInterval(() => {
      if (startTimeRef.current !== null) {
        setElapsedMs(Math.round(performance.now() - startTimeRef.current));
      }
    }, 100);
    return () => window.clearInterval(id);
  }, [running, finished]);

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

  function handleCardClick(tile: CardTile) {
    if (finished || lockRef.current) return;
    if (matchedPairIds.has(tile.pairId)) return;
    if (flippedUids.includes(tile.uid)) return;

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
        // Match!
        const nextMatched = new Set(matchedPairIds);
        nextMatched.add(tile.pairId);
        setMatchedPairIds(nextMatched);
        setFlippedUids([]);

        if (nextMatched.size === activePairs.length && activePairs.length > 0) {
          const finalMs = startTimeRef.current !== null ? Math.max(500, Math.round(performance.now() - startTimeRef.current)) : elapsedMs;
          setElapsedMs(finalMs);
          setRunning(false);
          setFinished(true);
          saveScore(finalMs, nextFlips);
        }
      } else {
        // Mismatch: show both briefly then flip back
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

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="flex max-h-[92vh] w-[96vw] max-w-4xl flex-col overflow-hidden p-4 sm:p-5">
        <DialogHeader className="shrink-0">
          <DialogTitle className="flex flex-wrap items-center justify-between gap-2 pr-7 text-base sm:text-lg">
            <span className="flex items-center gap-2 text-teal-800 dark:text-teal-200">
              <Sparkles className="h-5 w-5 text-amber-500" />
              <span>Ghép thẻ Lý thuyết — {chapterTitle}</span>
            </span>
          </DialogTitle>
        </DialogHeader>

        {/* Top Stats Bar */}
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 rounded-xl border border-[#D9E7E4] bg-[#F6FAF9] px-3.5 py-2.5 text-xs dark:border-[#173B3B] dark:bg-[#061213]">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 font-bold tabular-nums text-teal-700 dark:text-teal-300">
              <Clock className="h-4 w-4 text-teal-600" />
              Thời gian: <span className="text-sm">{formatTimeMs(elapsedMs)}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 font-semibold tabular-nums text-slate-700 dark:text-slate-300">
              <Zap className="h-4 w-4 text-amber-500" />
              Đã ghép: {matchedPairIds.size}/{activePairs.length} cặp
            </span>
            <span className="font-medium tabular-nums text-slate-500">Lượt lật: {flips}</span>
          </div>

          <div className="flex items-center gap-2">
            {bestScore && (
              <Badge className="bg-amber-100 text-[11px] font-semibold text-amber-800 hover:bg-amber-100 dark:bg-amber-950 dark:text-amber-200">
                <Trophy className="mr-1 h-3 w-3" /> Kỷ lục: {formatTimeMs(bestScore.best_time_ms)}
              </Badge>
            )}
            <Button variant="outline" size="sm" className="h-7 text-xs" onClick={initDeck}>
              <RotateCcw className="mr-1 h-3 w-3" /> Chơi lại
            </Button>
          </div>
        </div>

        {/* Main Board or Victory Screen */}
        <div className="flex-1 overflow-y-auto pt-1">
          {!finished ? (
            <>
              <p className="mb-2.5 text-center text-xs text-slate-500 dark:text-slate-400">
                Lật 2 thẻ cùng nội dung lý thuyết (<b>Khái niệm / Vế trái</b> khớp với <b>Công thức / Định lí</b>) trong thời gian nhanh nhất!
              </p>
              <div
                className={cn(
                  'grid gap-2.5 sm:gap-3',
                  activePairs.length <= 6 ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4' : 'grid-cols-2 sm:grid-cols-4'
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
                        'relative flex min-h-[96px] flex-col items-center justify-center rounded-xl border-2 p-2.5 text-center transition-all duration-200 sm:min-h-[112px]',
                        isMatched
                          ? 'border-emerald-400 bg-emerald-50/90 text-emerald-950 shadow-xs dark:border-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-100'
                          : isMismatch
                            ? 'border-rose-400 bg-rose-50 text-rose-900 shadow-sm dark:border-rose-700 dark:bg-rose-950/50 dark:text-rose-100'
                            : isFlipped
                              ? 'border-teal-500 bg-white text-slate-900 shadow-md dark:border-teal-400 dark:bg-[#0B2223] dark:text-slate-100'
                              : 'border-teal-200/80 bg-gradient-to-br from-teal-600 to-emerald-700 text-white shadow-sm hover:-translate-y-0.5 hover:shadow-md active:scale-95 dark:border-teal-800'
                      )}
                    >
                      {showFace ? (
                        <>
                          <span
                            className={cn(
                              'mb-1 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider',
                              tile.side === 'A'
                                ? 'bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-200'
                                : 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200'
                            )}
                          >
                            {tile.side === 'A' ? 'Đề / Gợi ý' : 'Công thức / Đáp'}
                          </span>
                          <div className="text-xs font-semibold leading-snug sm:text-sm">
                            <RichMathText text={tile.text} />
                          </div>
                          {isMatched && (
                            <CheckCircle2 className="absolute right-1.5 top-1.5 h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                          )}
                        </>
                      ) : (
                        <div className="flex flex-col items-center gap-1 opacity-95">
                          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20 font-mono text-xs font-bold">
                            {idx + 1}
                          </span>
                          <span className="text-[11px] font-medium text-teal-50">Chạm để lật</span>
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </>
          ) : (
            <div className="space-y-4 py-2">
              <div className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-teal-50 p-5 text-center shadow-sm dark:border-emerald-800 dark:from-emerald-950/50 dark:via-[#0B2223] dark:to-teal-950/40">
                <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 text-amber-600 ring-4 ring-amber-50 dark:bg-amber-950 dark:text-amber-300">
                  <Award className="h-7 w-7" />
                </div>
                <h3 className="text-lg font-extrabold text-emerald-900 dark:text-emerald-200">
                  Hoàn thành xuất sắc!
                </h3>
                {isNewRecord && (
                  <div className="mt-1 inline-flex items-center gap-1 rounded-full bg-amber-500 px-3 py-0.5 text-xs font-bold text-white shadow-xs">
                    <Trophy className="h-3.5 w-3.5" /> Kỷ lục mới nhanh nhất!
                  </div>
                )}
                <div className="mt-3 flex flex-wrap items-center justify-center gap-4 text-sm">
                  <div className="rounded-xl bg-white px-4 py-2 shadow-xs ring-1 ring-emerald-200 dark:bg-[#071314] dark:ring-emerald-800">
                    <div className="text-[11px] text-slate-500">Thời gian hoàn thành</div>
                    <div className="text-lg font-extrabold tabular-nums text-teal-700 dark:text-teal-300">
                      {formatTimeMs(elapsedMs)}
                    </div>
                  </div>
                  <div className="rounded-xl bg-white px-4 py-2 shadow-xs ring-1 ring-emerald-200 dark:bg-[#071314] dark:ring-emerald-800">
                    <div className="text-[11px] text-slate-500">Tổng số lượt lật</div>
                    <div className="text-lg font-extrabold tabular-nums text-slate-800 dark:text-slate-100">
                      {flips} lượt
                    </div>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  <Button className="bg-teal-600 text-white hover:bg-teal-700" onClick={initDeck}>
                    <RotateCcw className="mr-1.5 h-4 w-4" /> Chơi lại để phá kỷ lục
                  </Button>
                  <Button variant="outline" onClick={() => onOpenChange(false)}>
                    Quay lại bài học
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Tổng hợp nhanh {activePairs.length} kiến thức vừa ghép
                </div>
                <div className="grid gap-2 sm:grid-cols-2">
                  {activePairs.map((p) => (
                    <div
                      key={p.id}
                      className="flex items-center justify-between gap-2 rounded-xl border border-[#D9E7E4] bg-white p-2.5 text-xs dark:border-[#173B3B] dark:bg-[#071314]"
                    >
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        <RichMathText text={p.card_a} />
                      </span>
                      <span className="shrink-0 text-teal-600">&harr;</span>
                      <span className="font-bold text-teal-700 dark:text-teal-300">
                        <RichMathText text={p.card_b} />
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
