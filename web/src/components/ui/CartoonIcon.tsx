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

export type KawaiiCharacter =
  | 'Planet'
  | 'Backpack'
  | 'Astronaut'
  | 'Cat'
  | 'Cyborg'
  | 'SpeechBubble'
  | 'Mug'
  | 'IceCream'
  | 'Ghost'
  | 'Folder'
  | 'Browser'
  | 'Chocolate';

export type KawaiiMood = 'happy' | 'excited' | 'blissful' | 'shocked';

export interface KawaiiMascotProps {
  name?: string;
  character?: KawaiiCharacter;
  mood?: KawaiiMood;
  size?: number;
  className?: string;
}

/**
 * Renders an expressive Kawaii mascot SVG from `/icons/kawaii/` (48 character-mood combinations).
 */
export function KawaiiMascot({
  name,
  character = 'Planet',
  mood = 'happy',
  size = 56,
  className = '',
}: KawaiiMascotProps) {
  const resolvedName = name ?? `${character}-${mood}`;
  return (
    <img
      src={`/icons/kawaii/${resolvedName}.svg`}
      alt=""
      loading="eager"
      width={size}
      height={size}
      className={cn('inline-block shrink-0 select-none drop-shadow-md', className)}
    />
  );
}
