import React, { useState } from 'react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';

export type GlassZoneTone = 'default' | 'cyan' | 'emerald' | 'violet' | 'amber' | 'indigo' | 'rose';

/**
 * Subtle Editorial Ambient Backdrop (disciplined low-noise depth)
 */
export function AuroraFluidBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden opacity-45 select-none dark:opacity-55">
      <div
        className="apple-mesh-morph absolute -left-[10%] -top-[14%] h-[560px] w-[680px] blur-[120px]"
        style={{
          background:
            'radial-gradient(ellipse at center, var(--aurora-1, rgba(2, 132, 199, 0.12)) 0%, transparent 70%)',
        }}
      />
      <div
        className="apple-mesh-morph-reverse absolute -right-[10%] top-[20%] h-[560px] w-[660px] blur-[130px]"
        style={{
          background:
            'radial-gradient(ellipse at center, var(--aurora-2, rgba(15, 23, 42, 0.08)) 0%, transparent 72%)',
        }}
      />
    </div>
  );
}

/**
 * MorphReveal — Smooth 60fps Scroll-Triggered Entrance
 */
export function MorphReveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18, scale: 0.99 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.42, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function LiquidMorphOrb({
  size = 'md',
  className,
}: {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}) {
  const sizeClass =
    size === 'sm' ? 'h-24 w-24' : size === 'lg' ? 'h-56 w-56' : 'h-40 w-40';
  return (
    <div
      aria-hidden="true"
      className={cn(
        'apple-mesh-morph pointer-events-none opacity-25 blur-3xl select-none',
        sizeClass,
        className
      )}
      style={{
        background: 'radial-gradient(circle, var(--aurora-stroke, #0284c7) 0%, transparent 70%)',
      }}
    />
  );
}

/**
 * Crisp Editorial Contrast Studio Top-Accent Rim per Tone
 * Keeps the card surface pure solid white (#FFFFFF) / dark navy (#162032)
 * instead of washed-out translucent pastel tint.
 */
const EDITORIAL_TONE_ACCENT: Record<GlassZoneTone, string> = {
  default: '',
  cyan: 'border-t-[3px] border-t-sky-600 dark:border-t-sky-400',
  emerald: 'border-t-[3px] border-t-teal-700 dark:border-t-teal-400',
  violet: 'border-t-[3px] border-t-violet-700 dark:border-t-violet-400',
  amber: 'border-t-[3px] border-t-amber-600 dark:border-t-amber-400',
  indigo: 'border-t-[3px] border-t-blue-700 dark:border-t-blue-400',
  rose: 'border-t-[3px] border-t-rose-600 dark:border-t-rose-400',
};

/**
 * MagicGlassCard — Upgraded to Editorial Contrast Studio Solid Surface Card
 * Preserves all exported props and `w-full` inner wrapper.
 */
export function MagicGlassCard({
  children,
  className,
  featured = false,
  hoverLift = false,
  tone = 'default',
}: {
  children: React.ReactNode;
  className?: string;
  featured?: boolean;
  hoverLift?: boolean;
  tone?: GlassZoneTone;
}) {
  const [spot, setSpot] = useState<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpot({ x: e.clientX - rect.left, y: e.clientY - rect.top, active: true });
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpot((prev) => ({ ...prev, active: false }))}
      className={cn(
        'relative overflow-hidden rounded-[1.25rem] border-[1.5px] border-slate-300/90 bg-white shadow-[0_10px_28px_-12px_rgba(15,23,42,0.14),0_2px_6px_-1px_rgba(15,23,42,0.06)] transition-all duration-200 dark:border-slate-700 dark:bg-[#162032] dark:shadow-[0_14px_34px_-12px_rgba(0,0,0,0.65)]',
        EDITORIAL_TONE_ACCENT[tone],
        featured && 'nexus-featured-card',
        hoverLift && 'vision-card-hover hover:border-slate-400/90 dark:hover:border-slate-500',
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-[1.25rem] transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${spot.x}px ${spot.y}px, var(--spotlight-color, rgba(2, 132, 199, 0.07)), transparent 65%)`,
        }}
      />
      <div className="relative z-10 h-full w-full">{children}</div>
    </div>
  );
}

const BANNER_ICON_BG: Record<GlassZoneTone, string> = {
  default: 'bg-sky-600 text-white shadow-sky-600/25 dark:bg-sky-500 dark:text-slate-950',
  cyan: 'bg-sky-600 text-white shadow-sky-600/25 dark:bg-sky-500 dark:text-slate-950',
  emerald: 'bg-teal-700 text-white shadow-teal-700/25 dark:bg-teal-400 dark:text-slate-950',
  violet: 'bg-violet-700 text-white shadow-violet-700/25 dark:bg-violet-400 dark:text-slate-950',
  amber: 'bg-amber-600 text-white shadow-amber-600/25 dark:bg-amber-400 dark:text-slate-950',
  indigo: 'bg-blue-700 text-white shadow-blue-700/25 dark:bg-blue-400 dark:text-slate-950',
  rose: 'bg-rose-600 text-white shadow-rose-600/25 dark:bg-rose-400 dark:text-slate-950',
};

const BANNER_BADGE_CLASS: Record<GlassZoneTone, string> = {
  default: 'bg-sky-50 text-sky-900 border-sky-200 dark:bg-sky-950/70 dark:text-sky-200 dark:border-sky-800/80',
  cyan: 'bg-sky-50 text-sky-900 border-sky-200 dark:bg-sky-950/70 dark:text-sky-200 dark:border-sky-800/80',
  emerald: 'bg-teal-50 text-teal-900 border-teal-200 dark:bg-teal-950/70 dark:text-teal-200 dark:border-teal-800/80',
  violet: 'bg-violet-50 text-violet-900 border-violet-200 dark:bg-violet-950/70 dark:text-violet-200 dark:border-violet-800/80',
  amber: 'bg-amber-50 text-amber-950 border-amber-300 dark:bg-amber-950/70 dark:text-amber-200 dark:border-amber-800/80',
  indigo: 'bg-blue-50 text-blue-900 border-blue-200 dark:bg-blue-950/70 dark:text-blue-200 dark:border-blue-800/80',
  rose: 'bg-rose-50 text-rose-900 border-rose-200 dark:bg-rose-950/70 dark:text-rose-200 dark:border-rose-800/80',
};

/**
 * VisionTabBanner — Unified Editorial Contrast Studio Header for inner tabs
 */
export function VisionTabBanner({
  tone = 'cyan',
  badge,
  title,
  description,
  icon,
  rightSlot,
  className,
}: {
  tone?: GlassZoneTone;
  badge: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  icon: React.ReactNode;
  rightSlot?: React.ReactNode;
  className?: string;
}) {
  return (
    <MagicGlassCard tone={tone} featured className={cn('p-5 sm:p-7', className)}>
      <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-start gap-4">
          <div
            className={cn(
              'flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl shadow-md sm:h-14 sm:w-14',
              BANNER_ICON_BG[tone]
            )}
          >
            {icon}
          </div>
          <div className="min-w-0 space-y-1.5">
            <span
              className={cn(
                'inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wider',
                BANNER_BADGE_CLASS[tone]
              )}
            >
              {badge}
            </span>
            <h1 className="font-display text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
              {title}
            </h1>
            {description && (
              <p className="max-w-2xl text-xs leading-relaxed text-muted-foreground sm:text-sm">
                {description}
              </p>
            )}
          </div>
        </div>
        {rightSlot && (
          <div className="flex flex-wrap items-center gap-3 lg:shrink-0 lg:justify-end">
            {rightSlot}
          </div>
        )}
      </div>
    </MagicGlassCard>
  );
}

/**
 * VisionProgressRing — Animated SVG Progress Ring for Theory Lab & Student Progress
 */
export function VisionProgressRing({
  percent,
  size = 96,
  strokeWidth = 8,
  tone = 'emerald',
  label,
  sublabel,
}: {
  percent: number;
  size?: number;
  strokeWidth?: number;
  tone?: 'emerald' | 'amber' | 'cyan' | 'violet';
  label?: string;
  sublabel?: string;
}) {
  const clamped = Math.max(0, Math.min(100, Math.round(percent)));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;

  const strokeColor =
    tone === 'amber'
      ? '#d97706'
      : tone === 'cyan'
        ? '#0284c7'
        : tone === 'violet'
          ? '#6d28d9'
          : '#0f766e';

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-foreground/12"
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={strokeColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="font-display text-lg font-extrabold leading-none text-foreground sm:text-xl">
          {label ?? `${clamped}%`}
        </span>
        {sublabel && (
          <span className="mt-0.5 text-[10px] font-bold text-muted-foreground">{sublabel}</span>
        )}
      </div>
    </div>
  );
}

export function GlowPillButton({
  children,
  className,
  variant = 'primary',
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'glass';
}) {
  return (
    <button
      type="button"
      {...props}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-full font-bold transition-all duration-150',
        variant === 'primary'
          ? 'editorial-btn-primary'
          : 'border-[1.5px] border-slate-300 bg-white text-foreground shadow-sm hover:-translate-y-0.5 hover:bg-slate-50 active:scale-[0.98] dark:border-slate-700 dark:bg-[#162032] dark:hover:bg-slate-800',
        className
      )}
    >
      {children}
    </button>
  );
}
