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
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden select-none">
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
 * MagicGlassCard — Apple Liquid Glass Card with Tinted Zone & Subtle Cursor Spotlight
 */
export function MagicGlassCard({
  children,
  className,
  featured = false,
  tone = 'default',
}: {
  children: React.ReactNode;
  className?: string;
  featured?: boolean;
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
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-3xl transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${spot.x}px ${spot.y}px, var(--spotlight-color, rgba(15, 118, 110, 0.12)), transparent 65%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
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
        'inline-flex items-center justify-center gap-2 rounded-full font-bold transition-all duration-200 active:scale-[0.98]',
        variant === 'primary'
          ? 'nexus-glow-btn bg-primary text-primary-foreground hover:-translate-y-0.5 hover:brightness-110'
          : 'nexus-glass text-foreground hover:-translate-y-0.5',
        className
      )}
    >
      {children}
    </button>
  );
}
