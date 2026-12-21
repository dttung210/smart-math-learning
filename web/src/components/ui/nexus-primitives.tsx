import React from 'react';
import { cn } from '@/lib/utils';

export type GlassZoneTone = 'default' | 'cyan' | 'emerald' | 'violet' | 'amber' | 'indigo' | 'rose';

/**
 * Serene Apple / Brilliant.org Ambient Top Glow (ultra-clean, zero visual noise)
 */
export function AuroraFluidBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden select-none">
      <div
        className="absolute left-1/2 top-[-220px] h-[520px] w-[1100px] -translate-x-1/2 rounded-full blur-[110px]"
        style={{
          background:
            'radial-gradient(ellipse at center, var(--aurora-1, rgba(15, 118, 110, 0.08)) 0%, var(--aurora-2, rgba(56, 189, 248, 0.04)) 55%, transparent 75%)',
        }}
      />
    </div>
  );
}

/**
 * Subtle decorative ambient orb (muted, non-distracting)
 */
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
        'pointer-events-none rounded-full opacity-25 blur-3xl select-none',
        sizeClass,
        className
      )}
      style={{
        background: 'radial-gradient(circle, var(--aurora-stroke, #0f766e) 0%, transparent 70%)',
      }}
    />
  );
}

/**
 * MagicGlassCard — Clean Apple / Brilliant.org Card Surface
 * Pure crisp surface, hairline 1px border, soft natural shadow, zero garish clutter.
 */
export function MagicGlassCard({
  children,
  className,
  featured = false,
}: {
  children: React.ReactNode;
  className?: string;
  featured?: boolean;
  tone?: GlassZoneTone;
}) {
  return (
    <div
      className={cn(
        'nexus-glass relative overflow-hidden rounded-3xl transition-all duration-200',
        featured ? 'nexus-featured-card ring-1 ring-primary/20' : 'hover:border-slate-300 dark:hover:border-slate-700',
        className
      )}
    >
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

/**
 * GlowPillButton — Clean Apple / Brilliant.org Pill CTA
 */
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
        'inline-flex items-center justify-center gap-2 rounded-full font-bold transition-all duration-150 active:scale-[0.98]',
        variant === 'primary'
          ? 'nexus-glow-btn bg-primary text-primary-foreground hover:brightness-110'
          : 'border border-border bg-card text-foreground hover:bg-muted',
        className
      )}
    >
      {children}
    </button>
  );
}
