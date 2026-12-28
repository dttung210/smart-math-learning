import { useEffect, useRef, type ReactNode } from 'react';
import { annotate } from 'rough-notation';
import { cn } from '@/lib/utils';

export interface RoughHighlightProps {
  children: ReactNode;
  type?: 'underline' | 'highlight' | 'box' | 'circle';
  color?: string;
  strokeWidth?: number;
  animate?: boolean;
  className?: string;
}

export function RoughHighlight({
  children,
  type = 'underline',
  color = '#F59E0B',
  strokeWidth = 2.5,
  animate = true,
  className = '',
}: RoughHighlightProps) {
  const spanRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const el = spanRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const annotation = annotate(el, {
      type,
      color,
      strokeWidth,
      padding: [2, 6],
      animate: animate && !prefersReduced,
      animationDuration: animate && !prefersReduced ? 550 : 0,
    });

    annotation.show();

    return () => {
      annotation.remove();
    };
  }, [type, color, strokeWidth, animate]);

  return (
    <span ref={spanRef} className={cn('relative inline-block', className)}>
      {children}
    </span>
  );
}
