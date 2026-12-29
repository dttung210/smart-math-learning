import { useId } from 'react';
import type { EnemyState } from '@/components/game3d/CartoonEnemySprite';
import { cn } from '@/lib/utils';

export interface AnimeMonster2DRigProps {
  stageNum: 1 | 2 | 3 | 4;
  state?: EnemyState;
  gradeNum?: number;
  className?: string;
}

const MONSTER_CSS = `
@keyframes monsterHover {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-7px); }
}
@keyframes monsterAttackLunge {
  0% { transform: translateX(0px) scale(1); }
  40% { transform: translateX(-26px) scale(1.06); }
  100% { transform: translateX(0px) scale(1); }
}
@keyframes monsterHurtShake {
  0%, 100% { transform: translateX(0px); filter: brightness(1); }
  25% { transform: translateX(12px) rotate(4deg); filter: brightness(1.8) saturate(1.8); }
  65% { transform: translateX(-6px) rotate(-2deg); filter: brightness(1.4); }
}
@keyframes monsterDefeated {
  0% { transform: translateY(0px) scale(1); opacity: 1; }
  100% { transform: translateY(28px) scale(0.75) rotate(10deg); opacity: 0.25; }
}
@keyframes monsterArmSwing {
  0% { transform: rotate(0deg); }
  40% { transform: rotate(-55deg); }
  100% { transform: rotate(0deg); }
}
@keyframes dragonWingFlap {
  0%, 100% { transform: rotate(0deg) scaleY(1); }
  50% { transform: rotate(12deg) scaleY(0.84); }
}
@keyframes dragonTailSway {
  0%, 100% { transform: rotate(-4deg); }
  50% { transform: rotate(8deg); }
}
@keyframes warlockOrbSpin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
`;

export default function AnimeMonster2DRig({
  stageNum,
  state = 'idle',
  className = '',
}: AnimeMonster2DRigProps) {
  const uid = useId().replace(/:/g, '');

  const rootAnim =
    state === 'attack'
      ? 'monsterAttackLunge 0.55s cubic-bezier(0.22, 1, 0.36, 1)'
      : state === 'hurt'
        ? 'monsterHurtShake 0.42s ease-in-out'
        : state === 'defeated'
          ? 'monsterDefeated 0.7s ease-out forwards'
          : 'monsterHover 2.3s ease-in-out infinite';

  const armAnim =
    state === 'attack' ? 'monsterArmSwing 0.5s ease-in-out' : undefined;

  return (
    <div className={cn('relative inline-flex select-none items-center justify-center', className)}>
      <style>{MONSTER_CSS}</style>
      <svg
        viewBox="0 0 260 260"
        className="h-full w-full overflow-visible drop-shadow-[0_12px_22px_rgba(15,23,42,0.55)]"
      >
        <defs>
          <linearGradient id={`${uid}-dragon-fire`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="50%" stopColor="#F97316" />
            <stop offset="100%" stopColor="#DC2626" />
          </linearGradient>
          <radialGradient id={`${uid}-core-glow`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#67E8F9" />
            <stop offset="100%" stopColor="#0284C7" stopOpacity="0" />
          </radialGradient>
        </defs>

        <g style={{ transformOrigin: '130px 140px', animation: rootAnim }}>
          {stageNum === 1 && (
            /* ẢI 1: Thủ Vệ Di Tích (Ruin Guard 2D — Bronze Ancient Armor + Glowing Orange Core) */
            <g>
              <circle cx="130" cy="135" r="58" fill={`url(#${uid}-core-glow)`} opacity="0.45" />
              {/* Heavy Bronze Pauldrons */}
              <polygon points="50,86 92,70 100,114 58,124" fill="#92400E" stroke="#451A03" strokeWidth="3" />
              <polygon points="210,86 168,70 160,114 202,124" fill="#92400E" stroke="#451A03" strokeWidth="3" />
              {/* Mechanical Torso */}
              <polygon points="84,84 176,84 162,188 98,188" fill="#B45309" stroke="#451A03" strokeWidth="3.5" />
              <polygon points="104,104 156,104 148,166 112,166" fill="#78350F" stroke="#D3BC8E" strokeWidth="2" />
              {/* Glowing Orange Ruin Cyclops Eye & Core */}
              <circle cx="130" cy="70" r="22" fill="#78350F" stroke="#451A03" strokeWidth="3" />
              <circle cx="130" cy="70" r="11" fill="#F97316" stroke="#FEF08A" strokeWidth="2.5" />
              <circle cx="130" cy="136" r="13" fill="#F97316" stroke="#FEF08A" strokeWidth="2.5" />
              {/* Heavy Mechanical Arms */}
              <g style={{ transformOrigin: '80px 116px', animation: armAnim }}>
                <rect x="48" y="114" width="26" height="68" rx="8" fill="#92400E" stroke="#451A03" strokeWidth="3" />
                <circle cx="61" cy="176" r="16" fill="#D97706" stroke="#451A03" strokeWidth="3" />
              </g>
              <rect x="186" y="114" width="26" height="64" rx="8" fill="#92400E" stroke="#451A03" strokeWidth="3" />
              {/* Pillar Legs */}
              <rect x="98" y="190" width="24" height="42" rx="6" fill="#78350F" stroke="#451A03" strokeWidth="3" />
              <rect x="138" y="190" width="24" height="42" rx="6" fill="#78350F" stroke="#451A03" strokeWidth="3" />
            </g>
          )}

          {stageNum === 2 && (
            /* ẢI 2: Lãng Khách Lôi Kiếm (Kairagi Samurai 2D — Purple-Gold Kabuto + Electro Katana) */
            <g>
              {/* Flowing Electro Scarf */}
              <path d="M116 92 L198 102 L218 202 L138 190 Z" fill="#4C1D95" stroke="#A855F7" strokeWidth="2.5" />
              {/* Samurai Armor Body */}
              <path d="M102 96 L158 96 L152 180 L108 180 Z" fill="#312E81" stroke="#D3BC8E" strokeWidth="2.8" />
              <path d="M108 118 L152 118 M108 142 L152 142" stroke="#D3BC8E" strokeWidth="2.5" />
              {/* Samurai Shoulder Plates */}
              <polygon points="82,108 108,88 114,116" fill="#5B21B6" stroke="#D3BC8E" strokeWidth="2.5" />
              <polygon points="178,108 152,88 146,116" fill="#5B21B6" stroke="#D3BC8E" strokeWidth="2.5" />
              {/* Horned Kabuto Helmet */}
              <path d="M98 76 C98 40, 162 40, 162 76 Z" fill="#1E1B4B" stroke="#D3BC8E" strokeWidth="2.5" />
              <polygon points="122,44 106,18 128,38" fill="#FACC15" stroke="#92400E" strokeWidth="1.8" />
              <polygon points="138,44 154,18 132,38" fill="#FACC15" stroke="#92400E" strokeWidth="1.8" />
              <rect x="108" y="62" width="44" height="16" rx="4" fill="#0F172A" />
              <circle cx="120" cy="70" r="3.5" fill="#C084FC" />
              <circle cx="140" cy="70" r="3.5" fill="#C084FC" />
              {/* Electro Katana */}
              <g style={{ transformOrigin: '104px 118px', animation: armAnim }}>
                <path d="M104 118 L72 148" stroke="#1E293B" strokeWidth="9" strokeLinecap="round" />
                <path d="M72 148 Q34 118 14 88 L22 82 Q44 112 78 144 Z" fill="#C084FC" stroke="#FEF08A" strokeWidth="2.2" />
              </g>
              {/* Legs */}
              <rect x="112" y="180" width="14" height="46" rx="5" fill="#1E1B4B" stroke="#0F172A" strokeWidth="2" />
              <rect x="136" y="180" width="14" height="46" rx="5" fill="#1E1B4B" stroke="#0F172A" strokeWidth="2" />
            </g>
          )}

          {stageNum === 3 && (
            /* ẢI 3: Pháp Sư Vực Sâu (Abyss Mage 2D — Fur-Collared Robe + Elemental Shield Bubble) */
            <g>
              {/* Protective Elemental Bubble */}
              <circle cx="130" cy="136" r="88" fill="#A855F7" fillOpacity="0.12" stroke="#C084FC" strokeWidth="2.5" strokeDasharray="10 6" />
              {/* Orbiting 3 Abyss Orbs */}
              <g style={{ transformOrigin: '130px 128px', animation: 'warlockOrbSpin 7s linear infinite' }}>
                <circle cx="130" cy="40" r="10" fill="#A855F7" stroke="#FDE047" strokeWidth="2.5" />
                <circle cx="54" cy="172" r="10" fill="#A855F7" stroke="#FDE047" strokeWidth="2.5" />
                <circle cx="206" cy="172" r="10" fill="#A855F7" stroke="#FDE047" strokeWidth="2.5" />
              </g>
              {/* Abyss Robe + Fluffy White Collar */}
              <path d="M98 100 L162 100 L178 220 L82 220 Z" fill="#3B0764" stroke="#D3BC8E" strokeWidth="2.8" />
              <ellipse cx="130" cy="104" rx="38" ry="14" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2.5" />
              {/* Horned Abyss Mask & Ears */}
              <polygon points="94,76 74,48 106,62" fill="#581C87" stroke="#D3BC8E" strokeWidth="2" />
              <polygon points="166,76 186,48 154,62" fill="#581C87" stroke="#D3BC8E" strokeWidth="2" />
              <circle cx="130" cy="74" r="24" fill="#F8FAFC" stroke="#4C1D95" strokeWidth="2.5" />
              <circle cx="121" cy="74" r="4.5" fill="#F59E0B" />
              <circle cx="139" cy="74" r="4.5" fill="#F59E0B" />
              {/* Abyssal Staff */}
              <g style={{ transformOrigin: '86px 136px', animation: armAnim }}>
                <line x1="76" y1="186" x2="76" y2="96" stroke="#D3BC8E" strokeWidth="5" strokeLinecap="round" />
                <circle cx="76" cy="86" r="12" fill="#7C3AED" stroke="#FEF08A" strokeWidth="2.5" />
              </g>
            </g>
          )}

          {stageNum === 4 && (
            /* ẢI 4: Hỏa Long Chúa Tể Trùm Cuối (2D Anime Fire Dragon) */
            <g>
              {/* Dragon Wings Flapping 60fps */}
              <g style={{ transformOrigin: '146px 118px', animation: 'dragonWingFlap 1.2s ease-in-out infinite' }}>
                <path
                  d="M146 118 C178 46, 240 28, 252 68 C236 86, 244 114, 224 128 C206 118, 198 134, 182 142 Z"
                  fill={`url(#${uid}-dragon-fire)`}
                  stroke="#7F1D1D"
                  strokeWidth="3"
                />
                <path
                  d="M140 120 C162 66, 204 54, 218 82"
                  fill="none"
                  stroke="#FDE047"
                  strokeWidth="3"
                />
              </g>
              {/* Swaying Spiked Tail */}
              <g style={{ transformOrigin: '168px 186px', animation: 'dragonTailSway 1.6s ease-in-out infinite' }}>
                <path
                  d="M156 184 Q212 204 242 162 Q222 224 152 202 Z"
                  fill="#991B1B"
                  stroke="#450A0A"
                  strokeWidth="3"
                />
                <polygon points="236,164 252,148 246,174" fill="#FBBF24" />
              </g>
              {/* Dragon Body */}
              <ellipse cx="142" cy="154" rx="46" ry="52" fill="#B91C1C" stroke="#450A0A" strokeWidth="3.5" />
              <ellipse cx="128" cy="160" rx="24" ry="38" fill="#F59E0B" stroke="#92400E" strokeWidth="2" />
              {/* Dragon Neck & Fierce Head */}
              <path d="M98 120 L74 74 L126 62 L144 112 Z" fill="#DC2626" stroke="#450A0A" strokeWidth="3" />
              {/* Golden Horns */}
              <polygon points="104,66 124,22 128,64" fill="#FBBF24" stroke="#78350F" strokeWidth="2.5" />
              <polygon points="124,68 148,28 144,72" fill="#F59E0B" stroke="#78350F" strokeWidth="2.5" />
              {/* Snout & Open Jaw (Wider when breathing fire!) */}
              <polygon points="48,76 92,64 98,90 54,94" fill="#DC2626" stroke="#450A0A" strokeWidth="3" />
              <polygon
                points={state === 'attack' ? '52,102 94,90 92,114 58,116' : '56,94 94,90 92,106 60,104'}
                fill="#991B1B"
                stroke="#450A0A"
                strokeWidth="2.5"
              />
              {/* Glowing Amber Eye */}
              <polygon points="84,72 98,70 94,80" fill="#FEF08A" />
              {/* Mouth Fire Core on Attack */}
              {state === 'attack' && (
                <g>
                  <circle cx="46" cy="96" r="22" fill={`url(#${uid}-dragon-fire)`} stroke="#FEF08A" strokeWidth="3" />
                  <circle cx="40" cy="96" r="11" fill="#FFFFFF" opacity="0.9" />
                </g>
              )}
              {/* Claws */}
              <path d="M98 196 L78 228 L112 228 Z" fill="#991B1B" stroke="#450A0A" strokeWidth="3" />
              <path d="M148 196 L136 228 L170 228 Z" fill="#991B1B" stroke="#450A0A" strokeWidth="3" />
            </g>
          )}

          {/* Shatter Sparks when Defeated */}
          {state === 'defeated' && (
            <g fill="#FDE047">
              <circle cx="80" cy="80" r="7" />
              <circle cx="170" cy="90" r="6" />
              <circle cx="120" cy="180" r="8" />
            </g>
          )}
        </g>
      </svg>
    </div>
  );
}
