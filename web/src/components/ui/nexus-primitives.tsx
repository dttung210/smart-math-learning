import React, { useState } from 'react';
import { cn } from '@/lib/utils';

/**
 * NEXUS Atmospheric Fluid Aurora Background
 * Inspired by React Bits Aurora & Magic UI (MIT License)
 * Ultra-light GPU-accelerated SVG/CSS aurora ribbons for both Dark Obsidian & Light Frost modes.
 */
export function AuroraFluidBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden select-none">
      {/* Subtle coordinate dot/grid veil */}
      <div className="nexus-grid-veil absolute inset-0 opacity-65 dark:opacity-100" />

      {/* Top-Right Flowing Cyan/Teal Aurora Ribbon (matching NEXUS hero wave) */}
      <div
        className="aurora-drift-slow absolute -right-[10%] -top-[16%] h-[640px] w-[780px] rounded-full opacity-55 blur-[105px] dark:opacity-65"
        style={{
          background:
            'radial-gradient(ellipse at 60% 40%, var(--aurora-1, rgba(34, 211, 238, 0.46)) 0%, var(--aurora-2, rgba(20, 184, 166, 0.22)) 48%, transparent 74%)',
        }}
      />

      {/* Bottom-Left Flowing Fluid Silk Wave */}
      <div
        className="aurora-drift-reverse absolute -bottom-[20%] -left-[12%] h-[600px] w-[800px] rounded-full opacity-50 blur-[115px] dark:opacity-60"
        style={{
          background:
            'radial-gradient(ellipse at 35% 60%, var(--aurora-2, rgba(20, 184, 166, 0.36)) 0%, var(--aurora-1, rgba(56, 189, 248, 0.2)) 52%, transparent 76%)',
        }}
      />

      {/* Crisp SVG silk contour lines for the atmospheric fluid depth */}
      <svg
        className="absolute right-0 top-0 h-[520px] w-[640px] opacity-30 dark:opacity-50"
        viewBox="0 0 640 520"
        fill="none"
      >
        <defs>
          <linearGradient id="nexusWaveTop" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--aurora-stroke, #22d3ee)" stopOpacity="0" />
            <stop offset="50%" stopColor="var(--aurora-stroke, #22d3ee)" stopOpacity="0.72" />
            <stop offset="100%" stopColor="var(--aurora-stroke-2, #2dd4bf)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M 120 420 C 260 350, 340 240, 480 180 C 560 145, 610 80, 640 10"
          stroke="url(#nexusWaveTop)"
          strokeWidth="2.5"
        />
        <path
          d="M 180 460 C 310 385, 390 270, 520 205 C 585 170, 625 110, 650 40"
          stroke="url(#nexusWaveTop)"
          strokeWidth="1.2"
          opacity="0.75"
        />
      </svg>

      <svg
        className="absolute bottom-0 left-0 h-[420px] w-[580px] opacity-25 dark:opacity-45"
        viewBox="0 0 580 420"
        fill="none"
      >
        <defs>
          <linearGradient id="nexusWaveBottom" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--aurora-stroke-2, #2dd4bf)" stopOpacity="0" />
            <stop offset="45%" stopColor="var(--aurora-stroke, #22d3ee)" stopOpacity="0.68" />
            <stop offset="100%" stopColor="var(--aurora-stroke, #22d3ee)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M -20 340 C 120 260, 220 320, 370 250 C 460 208, 520 220, 580 160"
          stroke="url(#nexusWaveBottom)"
          strokeWidth="2.2"
        />
        <path
          d="M -10 380 C 145 295, 250 355, 410 278 C 495 236, 540 245, 595 190"
          stroke="url(#nexusWaveBottom)"
          strokeWidth="1.1"
          opacity="0.7"
        />
      </svg>
    </div>
  );
}

/**
 * LiquidMorphOrb
 * Translucent 3D liquid-glass morphing blob (pure CSS GPU animation, super smooth on mobile).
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
        'liquid-morph-orb pointer-events-none select-none opacity-65 blur-[2px] dark:opacity-80',
        sizeClass,
        className
      )}
    />
  );
}

/**
 * MagicGlassCard
 * Inspired by Magic UI MagicCard + BorderBeam (MIT License)
 * Real frosted glass card with smooth cursor-following spotlight & optional Neon BorderBeam.
 */
export function MagicGlassCard({
  children,
  className,
  featured = false,
}: {
  children: React.ReactNode;
  className?: string;
  featured?: boolean;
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
        featured
          ? 'nexus-featured-card ring-1 ring-cyan-400/50 dark:ring-cyan-300/60'
          : 'hover:border-primary/50',
        className
      )}
    >
      {/* Animated Border Beam for featured center card */}
      {featured && <div aria-hidden="true" className="nexus-border-beam pointer-events-none" />}

      {/* Interactive cursor spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-3xl transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${spot.x}px ${spot.y}px, var(--spotlight-color, rgba(34, 211, 238, 0.2)), transparent 65%)`,
        }}
      />

      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

/**
 * GlowPillButton
 * NEXUS-style glowing pill CTA button with crisp high contrast in both Light & Dark modes.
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
        'inline-flex items-center justify-center gap-2 rounded-full font-extrabold transition-all duration-200 active:scale-[0.98]',
        variant === 'primary'
          ? 'nexus-glow-btn bg-primary text-primary-foreground hover:-translate-y-0.5 hover:brightness-110'
          : 'nexus-glass text-foreground hover:-translate-y-0.5 hover:border-primary/60',
        className
      )}
    >
      {children}
    </button>
  );
}
