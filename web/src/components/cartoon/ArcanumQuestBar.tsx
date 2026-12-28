import { cn } from '@/lib/utils';

export interface ArcanumQuestBarProps {
  value: number;
  label?: string;
  sublabel?: string;
  tone?: 'amber' | 'cyan' | 'violet' | 'emerald';
  onDark?: boolean;
  className?: string;
}

const TONE_FILL: Record<NonNullable<ArcanumQuestBarProps['tone']>, string> = {
  amber: 'from-amber-400 via-orange-500 to-rose-500',
  cyan: 'from-cyan-400 via-sky-500 to-blue-600',
  violet: 'from-fuchsia-400 via-purple-500 to-indigo-600',
  emerald: 'from-emerald-400 via-teal-500 to-cyan-500',
};

export function ArcanumQuestBar({
  value,
  label,
  sublabel,
  tone = 'amber',
  onDark = true,
  className = '',
}: ArcanumQuestBarProps) {
  const clamped = Math.max(0, Math.min(100, Math.round(Number.isFinite(value) ? value : 0)));

  return (
    <div className={cn('w-full space-y-1.5', className)}>
      {(label || sublabel) && (
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold">
          {label && (
            <span className={onDark ? 'text-white/95' : 'text-foreground dark:text-white'}>
              {label}
            </span>
          )}
          {sublabel && (
            <span className={cn('tabular-nums', onDark ? 'text-sky-200' : 'text-muted-foreground dark:text-slate-300')}>
              {sublabel}
            </span>
          )}
        </div>
      )}

      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={clamped}
        aria-label={label || 'Tiến độ nhiệm vụ'}
        className="arcanum-progress-track relative h-3.5 w-full overflow-hidden rounded-full border-2 border-slate-800/70 bg-slate-900/75 shadow-inner dark:border-sky-400/35"
      >
        <div
          className={cn(
            'arcanum-progress-fill relative h-full rounded-full bg-gradient-to-r transition-all duration-500',
            TONE_FILL[tone]
          )}
          style={{ width: `${clamped}%` }}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/35 to-transparent"
          />
        </div>

        {/* 25% / 50% / 75% Milestone Ticks */}
        {[25, 50, 75].map((tick) => (
          <span
            key={tick}
            aria-hidden="true"
            style={{ left: `${tick}%` }}
            className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-white/30"
          />
        ))}
      </div>
    </div>
  );
}
