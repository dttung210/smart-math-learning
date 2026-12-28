import { useEffect, useRef } from 'react';
import Typed from 'typed.js';
import { cn } from '@/lib/utils';

export interface TypedMascotLineProps {
  strings: string[];
  className?: string;
}

export function TypedMascotLine({ strings, className = '' }: TypedMascotLineProps) {
  const spanRef = useRef<HTMLSpanElement | null>(null);
  const signature = strings.join('||');

  useEffect(() => {
    const el = spanRef.current;
    if (!el || strings.length === 0) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      el.textContent = strings[0] || '';
      return;
    }

    const typed = new Typed(el, {
      strings,
      typeSpeed: 34,
      backSpeed: 18,
      backDelay: 2600,
      loop: true,
      showCursor: true,
      cursorChar: '|',
    });

    return () => {
      typed.destroy();
    };
  }, [signature]);

  return (
    <span className={cn('inline-block', className)}>
      <span ref={spanRef}>{strings[0] || ''}</span>
    </span>
  );
}
