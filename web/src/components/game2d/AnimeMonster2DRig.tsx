import { useId } from 'react';
import type { EnemyState } from '@/components/game3d/CartoonEnemySprite';
import { cn } from '@/lib/utils';

export interface AnimeMonster2DRigProps {
  stageNum: 1 | 2 | 3 | 4;
  state?: EnemyState;
  gradeNum?: number;
  className?: string;
}

const BOSS_SPRITES: Record<1 | 2 | 3 | 4, { src: string; aura: string; scale: number }> = {
  1: { src: '/anime/bosses/boss-golem.webp', aura: '#38BDF8', scale: 1.02 },
  2: { src: '/anime/bosses/boss-samurai.webp', aura: '#A855F7', scale: 1.04 },
  3: { src: '/anime/bosses/boss-warlock.webp', aura: '#C084FC', scale: 1.02 },
  4: { src: '/anime/bosses/boss-dragon.webp', aura: '#F97316', scale: 1.12 },
};

const MONSTER_CSS = `
@keyframes monsterHover {
  0%, 100% { transform: translateY(0px) scale(1); }
  50% { transform: translateY(-7px) scale(1.015); }
}
@keyframes monsterAttackLunge {
  0% { transform: translateX(0px) scale(1); }
  35% { transform: translateX(-42px) translateY(-10px) scale(1.09); }
  70% { transform: translateX(-28px) scale(1.05); }
  100% { transform: translateX(0px) scale(1); }
}
@keyframes monsterHurtShake {
  0%, 100% { transform: translateX(0px) rotate(0deg); filter: brightness(1); }
  20% { transform: translateX(22px) rotate(6deg); filter: brightness(2.1) sepia(0.5) hue-rotate(-30deg) saturate(2.6); }
  55% { transform: translateX(-8px) rotate(-3deg); filter: brightness(1.5); }
}
@keyframes monsterDefeated {
  0% { transform: translateY(0px) scale(1); opacity: 1; }
  100% { transform: translateY(30px) scale(0.72) rotate(12deg); opacity: 0.15; filter: grayscale(1); }
}
`;

export default function AnimeMonster2DRig({
  stageNum,
  state = 'idle',
  className = '',
}: AnimeMonster2DRigProps) {
  const uid = useId().replace(/:/g, '');
  const boss = BOSS_SPRITES[stageNum] || BOSS_SPRITES[1];

  const rootAnim =
    state === 'attack'
      ? 'monsterAttackLunge 0.62s cubic-bezier(0.22, 1, 0.36, 1)'
      : state === 'hurt'
        ? 'monsterHurtShake 0.45s ease-in-out'
        : state === 'defeated'
          ? 'monsterDefeated 0.75s ease-out forwards'
          : 'monsterHover 2.4s ease-in-out infinite';

  return (
    <div className={cn('relative inline-flex select-none items-center justify-center', className)}>
      <style>{MONSTER_CSS}</style>
      <svg
        viewBox="0 0 260 260"
        className="h-full w-full overflow-visible drop-shadow-[0_14px_24px_rgba(0,0,0,0.65)]"
      >
        <defs>
          <radialGradient id={`${uid}-boss-aura`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={boss.aura} stopOpacity="0.55" />
            <stop offset="100%" stopColor={boss.aura} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ground shadow & elemental aura ring */}
        <ellipse cx="130" cy="242" rx="84" ry="15" fill={`url(#${uid}-boss-aura)`} />
        <ellipse cx="130" cy="244" rx="64" ry="10" fill="#020617" fillOpacity="0.65" />

        <g style={{ transformOrigin: '130px 145px', animation: rootAnim }}>
          <image
            href={boss.src}
            x={130 - 122 * boss.scale}
            y={246 - 238 * boss.scale}
            width={244 * boss.scale}
            height={238 * boss.scale}
            preserveAspectRatio="xMidYMax meet"
          />
        </g>
      </svg>
    </div>
  );
}
