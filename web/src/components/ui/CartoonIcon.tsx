import { cn } from '@/lib/utils';

export interface CartoonIconProps {
  name: string;
  size?: number;
  className?: string;
}

/**
 * Renders a vibrant 3D Fluent Emoji SVG icon from `/icons/cartoon/`.
 */
export function CartoonIcon({ name, size = 20, className = '' }: CartoonIconProps) {
  return (
    <img
      src={`/icons/cartoon/${name}.svg`}
      alt=""
      loading="eager"
      width={size}
      height={size}
      className={cn('inline-block shrink-0 select-none', className)}
    />
  );
}

export interface KawaiiMascotProps {
  name: string;
  size?: number;
  className?: string;
}

/**
 * Renders an expressive Kawaii mascot SVG from `/icons/kawaii/`.
 */
export function KawaiiMascot({ name, size = 56, className = '' }: KawaiiMascotProps) {
  return (
    <img
      src={`/icons/kawaii/${name}.svg`}
      alt=""
      loading="eager"
      width={size}
      height={size}
      className={cn('inline-block shrink-0 select-none drop-shadow-md', className)}
    />
  );
}
