import React, { useState } from 'react';
import { cn } from '@/lib/utils';

export type GlassZoneTone = 'default' | 'cyan' | 'emerald' | 'violet' | 'amber' | 'indigo' | 'rose';

/**
 * NEXUS Atmospheric Polychromatic Aurora Background
 * Inspired by React Bits Aurora & Magic UI (MIT License)
 * 3-color GPU-accelerated aurora ribbons for both Dark Obsidian & Light Frost modes.
 */
export function AuroraFluidBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden select-none">
      {/* Subtle coordinate dot/grid veil */}
      <div className="nexus-grid-veil absolute inset-0 opacity-65 dark:opacity-100" />

      {/* Top-Right Flowing Aurora Ribbon 1 */}
      <div
        className="aurora-drift-slow absolute -right-[10%] -top-[16%] h-[640px] w-[780px] rounded-full opacity-55 blur-[105px] dark:opacity-65"
        style={{
          background:
            'radial-gradient(ellipse at 60% 40%, var(--aurora-1, rgba(34, 211, 238, 0.5)) 0%, var(--aurora-2, rgba(168, 85, 247, 0.28)) 48%, transparent 74%)',
        }}
      />

      {/* Mid-Center Polychromatic Accent Ribbon 3 */}
      <div
        className="aurora-drift-slow absolute left-[28%] top-[28%] h-[480px] w-[620px] rounded-full opacity-35 blur-[125px] dark:opacity-45"
        style={{
          background:
            'radial-gradient(ellipse at 50% 50%, var(--aurora-3, rgba(244, 63, 94, 0.34)) 0%, var(--aurora-2, rgba(168, 85, 247, 0.22)) 52%, transparent 76%)',
        }}
      />

      {/* Bottom-Left Flowing Fluid Silk Wave 2 */}
      <div
        className="aurora-drift-reverse absolute -bottom-[20%] -left-[12%] h-[600px] w-[800px] rounded-full opacity-50 blur-[115px] dark:opacity-60"
        style={{
          background:
            'radial-gradient(ellipse at 35% 60%, var(--aurora-2, rgba(168, 85, 247, 0.42)) 0%, var(--aurora-1, rgba(34, 211, 238, 0.24)) 52%, transparent 76%)',
        }}
      />

      {/* Crisp SVG silk contour lines for atmospheric fluid depth */}
      <svg
        className="absolute right-0 top-0 h-[520px] w-[640px] opacity-35 dark:opacity-55"
        viewBox="0 0 640 520"
        fill="none"
      >
        <defs>
          <linearGradient id="nexusWaveTop" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--aurora-stroke, #22d3ee)" stopOpacity="0" />
            <stop offset="45%" stopColor="var(--aurora-stroke, #22d3ee)" stopOpacity="0.75" />
            <stop offset="75%" stopColor="var(--aurora-stroke-2, #c084fc)" stopOpacity="0.72" />
            <stop offset="100%" stopColor="var(--aurora-stroke-3, #fb7185)" stopOpacity="0" />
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
        className="absolute bottom-0 left-0 h-[420px] w-[580px] opacity-30 dark:opacity-50"
        viewBox="0 0 580 420"
        fill="none"
      >
        <defs>
          <linearGradient id="nexusWaveBottom" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--aurora-stroke-3, #fb7185)" stopOpacity="0" />
            <stop offset="45%" stopColor="var(--aurora-stroke-2, #c084fc)" stopOpacity="0.72" />
            <stop offset="80%" stopColor="var(--aurora-stroke, #22d3ee)" stopOpacity="0.65" />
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
 * MagicGlassCard
 * Inspired by Magic UI MagicCard + BorderBeam (MIT License)
 * Bold 2px frosted glass card with color-coded top accent bar, cursor spotlight & optional Neon BorderBeam.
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
        featured ? 'nexus-featured-card' : 'hover:brightness-[1.02]',
        className
      )}
    >
      {/* Animated Polychromatic Border Beam for featured center card */}
      {featured && <div aria-hidden="true" className="nexus-border-beam pointer-events-none" />}

      {/* Interactive cursor spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-3xl transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${spot.x}px ${spot.y}px, var(--spotlight-color, rgba(192, 132, 252, 0.22)), transparent 65%)`,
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
          : 'nexus-glass text-foreground hover:-translate-y-0.5 hover:border-primary',
        className
      )}
    >
      {children}
    </button>
  );
}
