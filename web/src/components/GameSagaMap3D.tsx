import { lazy, Suspense, useMemo, useState } from 'react';
import { Crown, Lock, Sparkles, Star } from 'lucide-react';

const KnightFortressMapWebGL = lazy(() => import('./game3d/KnightFortressMapWebGL'));

export interface SagaStageNode {
  stageNum: 1 | 2 | 3 | 4;
  title: string;
  done: boolean;
  unlocked: boolean;
}

export interface GameSagaMap3DProps {
  chapterTitle: string;
  tier: 1 | 2 | 3;
  stages: SagaStageNode[];
  onSelectStage: (stageNum: 1 | 2 | 3 | 4) => void;
  heroClass?: 'knight' | 'mage' | 'ranger';
  bossName?: string;
}

type StageNum = 1 | 2 | 3 | 4;

const STAGE_PILL_LABELS: Record<StageNum, string> = {
  1: 'Ải 1: Cầu Pha Lê',
  2: 'Ải 2: Hành Lang',
  3: 'Ải 3: Tháp Ánh Sáng',
  4: 'Ải 4: Trùm Cuối',
};

const TIER_META: Record<
  1 | 2 | 3,
  {
    label: string;
    badgeClass: string;
  }
> = {
  1: {
    label: 'Cấp 1',
    badgeClass: 'bg-cyan-500/20 text-cyan-200 border-cyan-400/40',
  },
  2: {
    label: '⚡ Cấp 2',
    badgeClass: 'bg-violet-500/25 text-violet-200 border-violet-400/45',
  },
  3: {
    label: '🔥 Cấp 3',
    badgeClass: 'bg-rose-500/25 text-amber-200 border-rose-400/50',
  },
};

export function GameSagaMap3D({
  chapterTitle,
  tier,
  stages,
  onSelectStage,
  bossName = 'Trùm Cuối Chương',
}: GameSagaMap3DProps) {
  const [hoveredStage, setHoveredStage] = useState<StageNum | null>(null);

  // Normalize incoming stages to guaranteed ordered 1..4 array
  const normalizedStages = useMemo<SagaStageNode[]>(() => {
    const byNum = new Map<StageNum, SagaStageNode>();
    for (const s of stages) {
      byNum.set(s.stageNum, s);
    }
    return ([1, 2, 3, 4] as const).map((num) => {
      const found = byNum.get(num);
      return (
        found ?? {
          stageNum: num,
          title: STAGE_PILL_LABELS[num],
          done: false,
          unlocked: num === 1,
        }
      );
    });
  }, [stages]);

  // Active target stage: highest unlocked not-yet-done, or Stage 4 if all done
  const activeStageNum = useMemo<StageNum | null>(() => {
    const unlockedNotDone = normalizedStages.filter((s) => s.unlocked && !s.done);
    if (unlockedNotDone.length > 0) {
      return unlockedNotDone[unlockedNotDone.length - 1].stageNum;
    }
    if (normalizedStages.every((s) => s.done)) {
      return 4;
    }
    return null;
  }, [normalizedStages]);

  const completedCount = useMemo(
    () => normalizedStages.filter((s) => s.done).length,
    [normalizedStages],
  );

  const tierMeta = TIER_META[tier];
  const dialogueLine =
    activeStageNum === 4 || activeStageNum === null
      ? `⚔️ Hiệp Sĩ: "Đã mở cổng Ngai Vàng! Sẵn sàng đối đầu ${bossName}!"`
      : `🛡️ Hiệp Sĩ: "Vượt 3 Pháo Đài Tiền Tuyến (Ải ${activeStageNum}/3) để tiến vào Ải 4 Đấu ${bossName}!"`;

  return (
    <div className="space-y-2 rounded-2xl border border-teal-500/30 bg-slate-950/95 p-2.5 shadow-lg select-none">
      {/* Top Campaign Map Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <div className="flex min-w-0 items-center gap-2">
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-amber-400/40 bg-amber-500/15 px-2.5 py-0.5 text-[10px] sm:text-[11px] font-extrabold text-amber-200">
            ⚔️ Hiệp Sĩ Đấu Boss
          </span>
          <span className="truncate text-[11px] font-semibold text-teal-100/85">
            3 Ải liên tiếp → Ải 4 Đấu Trùm Cuối
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <span
            className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold ${tierMeta.badgeClass}`}
          >
            {tierMeta.label}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-teal-400/30 bg-slate-900/90 px-2.5 py-0.5 text-[10px] font-bold text-teal-200">
            <Sparkles className="h-3 w-3 text-teal-300" />
            3D Game Studio 60fps
          </span>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-teal-400/25 bg-slate-950">
        <Suspense
          fallback={
            <div className="flex h-[240px] sm:h-[280px] w-full items-center justify-center bg-slate-950 text-xs font-bold text-teal-200">
              Đang tải bản đồ Pháo Đài 3D Studio...
            </div>
          }
        >
          <KnightFortressMapWebGL
            stages={normalizedStages.map((s) => ({
              stageNum: s.stageNum,
              title: s.title,
              unlocked: s.unlocked,
              completed: s.done,
            }))}
            activeStageNum={activeStageNum ?? 4}
            bossName={bossName}
            chapterTitle={chapterTitle}
            onSelectStage={(s) => {
              if (s >= 1 && s <= 4) {
                onSelectStage(s as StageNum);
              }
            }}
          />
        </Suspense>

        <div
          className="flex flex-wrap items-center justify-center gap-1.5 border-t border-teal-500/20 bg-slate-950/85 px-2.5 py-2"
          role="group"
          aria-label="Chọn ải trong chiến dịch"
        >
          {normalizedStages.map((stage) => {
            const isHovered = hoveredStage === stage.stageNum;
            const isActive = activeStageNum === stage.stageNum;
            const isBoss = stage.stageNum === 4;

            let pillStyle =
              'bg-slate-950/75 text-slate-400 border-violet-500/30 opacity-75 cursor-not-allowed';

            if (stage.unlocked) {
              if (stage.done) {
                pillStyle = isHovered
                  ? 'bg-emerald-600/90 text-amber-100 border-amber-300 shadow-md shadow-emerald-500/30 scale-[1.03]'
                  : 'bg-emerald-950/80 text-emerald-200 border-emerald-400/50 hover:border-amber-300';
              } else if (isActive) {
                pillStyle = isHovered
                  ? 'bg-cyan-500/90 text-slate-950 border-cyan-200 shadow-md shadow-cyan-400/40 scale-[1.03]'
                  : 'bg-cyan-950/85 text-cyan-100 border-cyan-400/80 shadow-sm shadow-cyan-500/30';
              } else if (isBoss) {
                pillStyle = isHovered
                  ? 'bg-rose-600/90 text-amber-100 border-amber-300 shadow-md shadow-rose-500/35 scale-[1.03]'
                  : 'bg-rose-950/80 text-rose-200 border-rose-400/50';
              } else {
                pillStyle = isHovered
                  ? 'bg-sky-600/90 text-white border-cyan-300 shadow-md shadow-cyan-500/30 scale-[1.03]'
                  : 'bg-slate-900/80 text-slate-100 border-cyan-500/40';
              }
            }

            return (
              <button
                key={stage.stageNum}
                type="button"
                disabled={!stage.unlocked}
                title={
                  stage.unlocked
                    ? `${STAGE_PILL_LABELS[stage.stageNum]}: ${stage.title}`
                    : `${STAGE_PILL_LABELS[stage.stageNum]} (Chưa mở khóa)`
                }
                aria-label={`${STAGE_PILL_LABELS[stage.stageNum]} - ${stage.title}${
                  stage.done ? ' (Đã hoàn thành)' : !stage.unlocked ? ' (Đã khóa)' : ''
                }`}
                onClick={() => {
                  if (stage.unlocked) {
                    onSelectStage(stage.stageNum);
                  }
                }}
                onMouseEnter={() => setHoveredStage(stage.stageNum)}
                onMouseLeave={() =>
                  setHoveredStage((prev) => (prev === stage.stageNum ? null : prev))
                }
                onFocus={() => setHoveredStage(stage.stageNum)}
                onBlur={() =>
                  setHoveredStage((prev) => (prev === stage.stageNum ? null : prev))
                }
                className={`inline-flex items-center gap-1 rounded-full border px-2 sm:px-2.5 py-0.5 sm:py-1 text-[10px] sm:text-[11px] font-semibold backdrop-blur-md transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 ${pillStyle}`}
              >
                {!stage.unlocked ? (
                  <Lock className="w-3 h-3 shrink-0 opacity-80" />
                ) : stage.done ? (
                  <Star className="w-3 h-3 shrink-0 text-amber-300 fill-amber-300" />
                ) : isBoss ? (
                  <Crown className="w-3 h-3 shrink-0 text-amber-300" />
                ) : isActive ? (
                  <span className="w-2 h-2 rounded-full bg-cyan-300 animate-pulse shrink-0" />
                ) : null}
                <span>{STAGE_PILL_LABELS[stage.stageNum]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 1-line Knight / Boss Story Dialogue Bar (non-blocking) */}
      <div className="pointer-events-none flex items-center justify-between gap-2 rounded-xl border border-teal-500/20 bg-slate-900/90 px-3 py-1.5 text-[11px] font-semibold text-teal-100">
        <span className="truncate">{dialogueLine}</span>
        <span className="shrink-0 text-[10px] font-bold text-amber-300">
          {completedCount}/4 Ải ★
        </span>
      </div>
    </div>
  );
}

export default GameSagaMap3D;
