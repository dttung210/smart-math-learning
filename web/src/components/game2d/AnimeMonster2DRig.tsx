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
@keyframes bossGolemSlam {
  0% { transform: translate(0px, 0px) scale(1); }
  25% { transform: translate(-24px, -42px) scale(1.08) rotate(-5deg); }
  45% { transform: translate(-52px, 8px) scale(1.12, 0.92) rotate(-8deg); }
  72% { transform: translate(-42px, 0px) scale(1.04); }
  100% { transform: translate(0px, 0px) scale(1); }
}
@keyframes bossSamuraiDash {
  0% { transform: translate(0px, 0px) skewX(0deg); }
  22% { transform: translate(16px, 0px) skewX(8deg); }
  48% { transform: translate(-86px, -10px) skewX(-14deg) scale(1.08); }
  75% { transform: translate(-64px, 0px) skewX(-6deg); }
  100% { transform: translate(0px, 0px) skewX(0deg); }
}
@keyframes bossWarlockLevitate {
  0% { transform: translate(0px, 0px) scale(1); filter: brightness(1); }
  35% { transform: translate(-22px, -36px) scale(1.1); filter: brightness(1.45) drop-shadow(0 0 18px #c084fc); }
  70% { transform: translate(-34px, -28px) scale(1.08); filter: brightness(1.3); }
  100% { transform: translate(0px, 0px) scale(1); filter: brightness(1); }
}
@keyframes bossDragonRoar {
  0% { transform: translate(0px, 0px) scale(1) rotate(0deg); }
  28% { transform: translate(18px, -22px) scale(1.1) rotate(8deg); }
  52% { transform: translate(-58px, -8px) scale(1.16) rotate(-7deg); filter: brightness(1.35) drop-shadow(0 0 22px #f97316); }
  78% { transform: translate(-44px, -6px) scale(1.1); }
  100% { transform: translate(0px, 0px) scale(1) rotate(0deg); filter: brightness(1); }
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

  const attackAnimByStage: Record<1 | 2 | 3 | 4, string> = {
    1: 'bossGolemSlam 1.25s cubic-bezier(0.22, 1, 0.36, 1)',
    2: 'bossSamuraiDash 1.2s cubic-bezier(0.22, 1, 0.36, 1)',
    3: 'bossWarlockLevitate 1.3s ease-in-out',
    4: 'bossDragonRoar 1.35s cubic-bezier(0.22, 1, 0.36, 1)',
  };

  const rootAnim =
    state === 'attack'
      ? attackAnimByStage[stageNum]
      : state === 'hurt'
        ? 'monsterHurtShake 0.65s ease-in-out'
        : state === 'defeated'
          ? 'monsterDefeated 0.75s ease-out forwards'
          : 'monsterHover 2.4s ease-in-out infinite';

  return (
    <div className={cn('game-live-motion relative inline-flex select-none items-center justify-center', className)}>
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
