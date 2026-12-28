import { useEffect, useRef, type ReactNode } from 'react';
import rough from 'roughjs';
import { cn } from '@/lib/utils';

export interface RoughSketchBoxProps {
  children: ReactNode;
  stroke?: string;
  fill?: string;
  strokeWidth?: number;
  roughness?: number;
  className?: string;
}

export function RoughSketchBox({
  children,
  stroke = '#38BDF8',
  fill,
  strokeWidth = 2,
  roughness = 1.4,
  className = '',
}: RoughSketchBoxProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const svg = svgRef.current;
    if (!wrap || !svg) return;

    const draw = () => {
      const rect = wrap.getBoundingClientRect();
      const w = Math.max(Math.floor(rect.width), 40);
      const h = Math.max(Math.floor(rect.height), 32);
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      svg.setAttribute('viewBox', `0 0 ${w} ${h}`);

      const rc = rough.svg(svg);
      const node = rc.rectangle(4, 4, Math.max(12, w - 8), Math.max(12, h - 8), {
        stroke,
        fill,
        strokeWidth,
        roughness,
        fillStyle: 'solid',
      });
      svg.appendChild(node);
    };

    draw();
    const ro = new ResizeObserver(() => draw());
    ro.observe(wrap);

    return () => {
      ro.disconnect();
    };
  }, [stroke, fill, strokeWidth, roughness]);

  return (
    <div ref={wrapRef} className={cn('relative p-3', className)}>
      <svg
        ref={svgRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
