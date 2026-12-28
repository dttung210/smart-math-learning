import confetti from 'canvas-confetti';

export type ConfettiVariant = 'victory' | 'shop' | 'levelup';

const CONFETTI_COLORS: Record<ConfettiVariant, string[]> = {
  victory: ['#FBBF24', '#34D399', '#38BDF8', '#F43F5E', '#E879F9'],
  shop: ['#FBBF24', '#F59E0B', '#38BDF8', '#FFFFFF'],
  levelup: ['#A855F7', '#F472B6', '#38BDF8', '#FBBF24', '#34D399'],
};

export function triggerConfettiCelebrate(variant: ConfettiVariant = 'victory'): void {
  if (typeof window === 'undefined') return;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

  const colors = CONFETTI_COLORS[variant] || CONFETTI_COLORS.victory;

  try {
    confetti({
      particleCount: 48,
      angle: 60,
      spread: 58,
      origin: { x: 0.05, y: 0.72 },
      colors,
      disableForReducedMotion: true,
    });
    confetti({
      particleCount: 48,
      angle: 120,
      spread: 58,
      origin: { x: 0.95, y: 0.72 },
      colors,
      disableForReducedMotion: true,
    });
  } catch {
    // Ignore in headless environments without canvas
  }
}
