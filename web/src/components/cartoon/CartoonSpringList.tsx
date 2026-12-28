import { useEffect, useRef, type ReactNode } from 'react';
import { animate, stagger } from 'animejs';
import { cn } from '@/lib/utils';

export interface CartoonSpringListProps {
  children: ReactNode;
  staggerMs?: number;
  className?: string;
}

export function CartoonSpringList({
  children,
  staggerMs = 55,
  className = '',
}: CartoonSpringListProps) {
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = listRef.current;
    if (!el || el.children.length === 0) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const targets = Array.from(el.children) as HTMLElement[];
    const anim = animate(targets, {
      opacity: [0, 1],
      translateY: [18, 0],
      scale: [0.95, 1],
      delay: stagger(staggerMs),
      duration: 480,
      ease: 'outBack(1.6)',
    });

    return () => {
      anim.revert();
    };
  }, [staggerMs]);

  return (
    <div ref={listRef} className={cn(className)}>
      {children}
    </div>
  );
}
