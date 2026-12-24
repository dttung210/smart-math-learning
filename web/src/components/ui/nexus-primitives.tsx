import React, { useState } from 'react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';

export type GlassZoneTone = 'default' | 'cyan' | 'emerald' | 'violet' | 'amber' | 'indigo' | 'rose';

/**
 * Apple macOS Sequoia Living Mesh Morph Backdrop
 * Smoothly morphing organic light pools (60fps GPU) behind frosted glass cards.
 */
export function AuroraFluidBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden opacity-80 select-none">
      {/* Top-Left Living Sky/Teal Morph Pool */}
      <div
        className="apple-mesh-morph absolute -left-[10%] -top-[14%] h-[620px] w-[760px] blur-[110px]"
        style={{
          background:
            'radial-gradient(ellipse at center, var(--aurora-1, rgba(14, 165, 233, 0.28)) 0%, transparent 70%)',
        }}
      />
      {/* Mid-Right Living Violet/Indigo Morph Pool */}
      <div
        className="apple-mesh-morph-reverse absolute -right-[10%] top-[18%] h-[640px] w-[740px] blur-[120px]"
        style={{
          background:
            'radial-gradient(ellipse at center, var(--aurora-2, rgba(139, 92, 246, 0.22)) 0%, transparent 72%)',
        }}
      />
      {/* Bottom-Left Living Emerald/Teal Morph Pool */}
      <div
        className="apple-mesh-morph absolute -bottom-[18%] left-[18%] h-[560px] w-[760px] blur-[120px]"
        style={{
          background:
            'radial-gradient(ellipse at center, var(--aurora-3, rgba(20, 184, 166, 0.24)) 0%, transparent 72%)',
        }}
      />
    </div>
  );
}

/**
 * MorphReveal — Smooth 60fps Scroll-Triggered Morph Entrance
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
      initial={{ opacity: 0, y: 20, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.48, delay, ease: [0.22, 1, 0.36, 1] }}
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
        'apple-mesh-morph pointer-events-none opacity-35 blur-3xl select-none',
        sizeClass,
        className
      )}
      style={{
        background: 'radial-gradient(circle, var(--aurora-stroke, #0f766e) 0%, transparent 70%)',
      }}
    />
  );
}

const ZONE_TONE_CLASS: Record<GlassZoneTone, string> = {
  default: '',
  cyan: 'zone-cyan',
  emerald: 'zone-emerald',
  violet: 'zone-violet',
  amber: 'zone-amber',
  indigo: 'zone-indigo',
  rose: 'zone-rose',
};

/**
 * MagicGlassCard — Apple VisionOS Specular Glass Card with Tinted Zone & Cursor Spotlight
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
        'nexus-glass relative overflow-hidden rounded-3xl transition-all duration-300',
        ZONE_TONE_CLASS[tone],
        featured && 'nexus-featured-card',
        hoverLift && 'vision-card-hover',
        className
      )}
    >
      {/* Top Specular Refraction Rim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/90 to-transparent dark:via-white/30"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-3xl transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(380px circle at ${spot.x}px ${spot.y}px, var(--spotlight-color, rgba(15, 118, 110, 0.14)), transparent 65%)`,
        }}
      />
      <div className="relative z-10 h-full w-full">{children}</div>
    </div>
  );
}

const BANNER_ICON_BG: Record<GlassZoneTone, string> = {
  default: 'from-teal-500 to-cyan-600 shadow-teal-500/30',
  cyan: 'from-sky-500 to-cyan-600 shadow-sky-500/30',
  emerald: 'from-emerald-500 to-teal-600 shadow-emerald-500/30',
  violet: 'from-violet-500 to-indigo-600 shadow-violet-500/30',
  amber: 'from-amber-500 to-orange-500 shadow-amber-500/30',
  indigo: 'from-indigo-500 to-blue-600 shadow-indigo-500/30',
  rose: 'from-rose-500 to-pink-600 shadow-rose-500/30',
};

const BANNER_BADGE_CLASS: Record<GlassZoneTone, string> = {
  default: 'bg-teal-600/12 text-teal-800 border-teal-500/30 dark:bg-teal-400/15 dark:text-teal-200',
  cyan: 'bg-sky-600/12 text-sky-800 border-sky-500/30 dark:bg-sky-400/15 dark:text-sky-200',
  emerald: 'bg-emerald-600/12 text-emerald-800 border-emerald-500/30 dark:bg-emerald-400/15 dark:text-emerald-200',
  violet: 'bg-violet-600/12 text-violet-800 border-violet-500/30 dark:bg-violet-400/15 dark:text-violet-200',
  amber: 'bg-amber-600/14 text-amber-900 border-amber-500/35 dark:bg-amber-400/15 dark:text-amber-200',
  indigo: 'bg-indigo-600/12 text-indigo-800 border-indigo-500/30 dark:bg-indigo-400/15 dark:text-indigo-200',
  rose: 'bg-rose-600/12 text-rose-800 border-rose-500/30 dark:bg-rose-400/15 dark:text-rose-200',
};

/**
 * VisionTabBanner — Unified Apple VisionOS Frosted Glass Header for every inner tab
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
      <LiquidMorphOrb size="md" className="absolute -right-12 -top-12 opacity-40" />
      <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-start gap-4">
          <div
            className={cn(
              'flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg ring-1 ring-white/40 sm:h-14 sm:w-14',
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
      ? '#f59e0b'
      : tone === 'cyan'
        ? '#0284c7'
        : tone === 'violet'
          ? '#7c3aed'
          : '#059669';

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
          className="text-foreground/10"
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
          ? 'nexus-glow-btn bg-primary text-primary-foreground hover:-translate-y-0.5 hover:brightness-110 active:translate-y-[2px]'
          : 'nexus-glass text-foreground hover:-translate-y-0.5 active:scale-[0.98]',
        className
      )}
    >
      {children}
    </button>
  );
}
