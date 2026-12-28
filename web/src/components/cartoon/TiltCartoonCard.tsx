import { useEffect, useRef, type ReactNode } from 'react';
import VanillaTilt from 'vanilla-tilt';
import { cn } from '@/lib/utils';

export interface TiltCartoonCardProps {
  children: ReactNode;
  className?: string;
}

export function TiltCartoonCard({ children, className = '' }: TiltCartoonCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = cardRef.current as (HTMLDivElement & { vanillaTilt?: { destroy: () => void } }) | null;
    if (!el || typeof window === 'undefined') return;

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia?.('(hover: hover) and (pointer: fine)').matches;

    if (prefersReduced || !finePointer) return;

    VanillaTilt.init(el, {
      max: 5,
      speed: 400,
      glare: true,
      'max-glare': 0.12,
      scale: 1.015,
    });

    return () => {
      el.vanillaTilt?.destroy();
    };
  }, []);

  return (
    <div ref={cardRef} className={cn('will-change-transform', className)}>
      {children}
    </div>
  );
}
