import { useEffect, useRef } from 'react';
import Zdog from 'zdog';
import { cn } from '@/lib/utils';

export interface ZdogMathEmblemProps {
  variant?: 'planet' | 'trophy';
  size?: number;
  className?: string;
}

export function ZdogMathEmblem({
  variant = 'planet',
  size = 72,
  className = '',
}: ZdogMathEmblemProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let illo: InstanceType<typeof Zdog.Illustration>;
    try {
      illo = new Zdog.Illustration({
        element: canvas,
        dragRotate: true,
        zoom: size / 80,
      });
    } catch {
      return;
    }

    if (variant === 'trophy') {
      // 3D Golden Trophy + Glowing Gem
      const base = new Zdog.Cylinder({
        addTo: illo,
        diameter: 30,
        length: 8,
        stroke: false,
        color: '#B45309',
        frontFace: '#D97706',
        backface: '#92400E',
        translate: { y: 20 },
        rotate: { x: Zdog.TAU / 4 },
      });
      new Zdog.Cylinder({
        addTo: base,
        diameter: 10,
        length: 14,
        stroke: false,
        color: '#F59E0B',
        translate: { z: 10 },
      });
      new Zdog.Cone({
        addTo: illo,
        diameter: 34,
        length: 28,
        stroke: false,
        color: '#FBBF24',
        backface: '#D97706',
        translate: { y: -14 },
        rotate: { x: Zdog.TAU / 4 },
      });
      new Zdog.Ellipse({
        addTo: illo,
        diameter: 16,
        quarters: 2,
        stroke: 4,
        color: '#FDE047',
        translate: { x: -16, y: -4 },
        rotate: { z: Zdog.TAU / 4 },
      });
      new Zdog.Ellipse({
        addTo: illo,
        diameter: 16,
        quarters: 2,
        stroke: 4,
        color: '#FDE047',
        translate: { x: 16, y: -4 },
        rotate: { z: -Zdog.TAU / 4 },
      });
      new Zdog.Shape({
        addTo: illo,
        stroke: 12,
        color: '#38BDF8',
        translate: { y: -22 },
      });
    } else {
      // 3D Candy Planet + Golden Ring + Pink Moon
      new Zdog.Shape({
        addTo: illo,
        stroke: 36,
        color: '#38BDF8',
      });
      new Zdog.Ellipse({
        addTo: illo,
        width: 62,
        height: 62,
        stroke: 6,
        color: '#FBBF24',
        rotate: { x: Zdog.TAU / 3.2, y: 0.3 },
      });
      new Zdog.Shape({
        addTo: illo,
        stroke: 11,
        color: '#F472B6',
        translate: { x: 26, y: -18, z: 12 },
      });
    }

    illo.updateRenderGraph();

    let rafId = 0;
    const animate = () => {
      if (!prefersReduced) {
        illo.rotate.y += 0.015;
      }
      illo.updateRenderGraph();
      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
    };
  }, [variant, size]);

  return (
    <canvas
      ref={canvasRef}
      width={size}
      height={size}
      aria-label={variant === 'trophy' ? 'Huy hiệu Cúp Vàng 3D' : 'Huy hiệu Hành tinh Toán 3D'}
      className={cn('inline-block shrink-0 cursor-grab active:cursor-grabbing', className)}
    />
  );
}
