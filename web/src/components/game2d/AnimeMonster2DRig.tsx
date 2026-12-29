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
            /* ẢI 1: Vệ Binh Đá Cổ Ngữ (Crystal Stone Golem) */
            <g>
              <circle cx="130" cy="135" r="56" fill={`url(#${uid}-core-glow)`} opacity="0.55" />
              {/* Floating Stone Shoulder Blocks */}
              <polygon points="56,92 88,76 96,112 64,122" fill="#334155" stroke="#0F172A" strokeWidth="3" />
              <polygon points="204,92 172,76 164,112 196,122" fill="#334155" stroke="#0F172A" strokeWidth="3" />
              {/* Torso */}
              <polygon points="88,88 172,88 160,186 100,186" fill="#475569" stroke="#0F172A" strokeWidth="3.5" />
              {/* Glowing Crystal Core */}
              <polygon points="130,112 148,136 130,162 112,136" fill="#38BDF8" stroke="#E0F2FE" strokeWidth="2.5" />
              {/* Head */}
              <polygon points="104,52 156,52 162,88 98,88" fill="#64748B" stroke="#0F172A" strokeWidth="3" />
              <rect x="108" y="64" width="16" height="8" rx="3" fill="#38BDF8" />
              <rect x="136" y="64" width="16" height="8" rx="3" fill="#38BDF8" />
              {/* Left Arm holding Jade Crystal Hammer */}
              <g style={{ transformOrigin: '82px 116px', animation: armAnim }}>
                <rect x="52" y="114" width="24" height="58" rx="8" fill="#475569" stroke="#0F172A" strokeWidth="3" />
                <line x1="62" y1="168" x2="26" y2="104" stroke="#0F172A" strokeWidth="7" strokeLinecap="round" />
                <polygon points="12,86 44,74 54,106 22,118" fill="#10B981" stroke="#A7F3D0" strokeWidth="2.5" />
              </g>
              {/* Right Arm */}
              <rect x="176" y="114" width="24" height="54" rx="8" fill="#475569" stroke="#0F172A" strokeWidth="3" />
              {/* Floating Legs */}
              <rect x="102" y="192" width="22" height="36" rx="6" fill="#334155" stroke="#0F172A" strokeWidth="3" />
              <rect x="136" y="192" width="22" height="36" rx="6" fill="#334155" stroke="#0F172A" strokeWidth="3" />
            </g>
          )}

          {stageNum === 2 && (
            /* ẢI 2: Chiến Binh Sét Tốc Độ (Lightning Assassin) */
            <g>
              {/* Flowing Purple Cape */}
              <path d="M116 96 L196 106 L216 208 L138 196 Z" fill="#4C1D95" stroke="#A855F7" strokeWidth="2.5" />
              {/* Body */}
              <path d="M106 96 L154 96 L148 176 L112 176 Z" fill="#1E1B4B" stroke="#0F172A" strokeWidth="3" />
              <polygon points="132,110 120,132 132,132 126,154 144,126 132,126" fill="#FACC15" stroke="#FEF08A" strokeWidth="1.5" />
              {/* Spiked Shoulder Armor */}
              <polygon points="84,106 108,88 114,112" fill="#FACC15" stroke="#854D0E" strokeWidth="2.5" />
              <polygon points="176,106 152,88 146,112" fill="#FACC15" stroke="#854D0E" strokeWidth="2.5" />
              {/* Head & Visor Mask */}
              <circle cx="130" cy="68" r="28" fill="#1E293B" stroke="#0F172A" strokeWidth="3" />
              <polygon points="104,64 152,60 148,78 106,76" fill="#0F172A" />
              <polygon points="110,67 124,69 112,73" fill="#FACC15" />
              <polygon points="134,69 148,66 144,73" fill="#FACC15" />
              {/* Dual Lightning Blades */}
              <g style={{ transformOrigin: '104px 118px', animation: armAnim }}>
                <path d="M104 118 L72 146" stroke="#1E293B" strokeWidth="10" strokeLinecap="round" />
                <polygon points="74,144 18,124 58,158" fill="#FACC15" stroke="#FEF08A" strokeWidth="2.5" />
              </g>
              <polygon points="154,132 198,162 162,152" fill="#FACC15" stroke="#FEF08A" strokeWidth="2" />
              {/* Legs */}
              <rect x="112" y="176" width="14" height="48" rx="5" fill="#0F172A" />
              <rect x="136" y="176" width="14" height="48" rx="5" fill="#0F172A" />
            </g>
          )}

          {stageNum === 3 && (
            /* ẢI 3: Pháp Sư Tháp Hắc Ám (Grand Dark Warlock) */
            <g>
              {/* Orbiting 3 Magic Orbs */}
              <g style={{ transformOrigin: '130px 128px', animation: 'warlockOrbSpin 7s linear infinite' }}>
                <circle cx="130" cy="40" r="11" fill="#A855F7" stroke="#FDE047" strokeWidth="2.5" />
                <circle cx="52" cy="170" r="11" fill="#A855F7" stroke="#FDE047" strokeWidth="2.5" />
                <circle cx="208" cy="170" r="11" fill="#A855F7" stroke="#FDE047" strokeWidth="2.5" />
              </g>
              {/* Robe */}
              <path d="M98 98 L162 98 L182 224 L78 224 Z" fill="#3B0764" stroke="#FBBF24" strokeWidth="3" />
              <path d="M116 98 L130 176 L144 98" fill="#6B21A8" stroke="#FBBF24" strokeWidth="2" />
              {/* Hooded Head */}
              <path d="M92 86 C92 38, 168 38, 168 86 L154 96 L106 96 Z" fill="#581C87" stroke="#FBBF24" strokeWidth="2.5" />
              <circle cx="130" cy="74" r="20" fill="#0F172A" />
              <circle cx="122" cy="74" r="4.5" fill="#C084FC" />
              <circle cx="138" cy="74" r="4.5" fill="#C084FC" />
              {/* Open Ancient Spellbook */}
              <g style={{ transformOrigin: '86px 136px', animation: armAnim }}>
                <polygon points="44,122 80,114 82,150 46,156" fill="#FEF3C7" stroke="#B45309" strokeWidth="2.5" />
                <polygon points="80,114 114,124 112,158 82,150" fill="#FDE68A" stroke="#B45309" strokeWidth="2.5" />
                <circle cx="78" cy="134" r="7" fill="#C084FC" />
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
