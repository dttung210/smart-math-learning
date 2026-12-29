import { useId } from 'react';
import { cn } from '@/lib/utils';

export interface AnimePet2DRigProps {
  petId?: string;
  action?: 'idle' | 'attack' | 'victory';
  className?: string;
}

const PET_CSS = `
@keyframes petBounce {
  0%, 100% { transform: translateY(0px) scale(1); }
  50% { transform: translateY(-7px) scale(1.03); }
}
@keyframes petAttackDash {
  0% { transform: translateX(0px) scale(1); }
  45% { transform: translateX(14px) scale(1.12); }
  100% { transform: translateX(0px) scale(1); }
}
@keyframes petVictoryJump {
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  45% { transform: translateY(-14px) rotate(-6deg); }
}
@keyframes petWingFlap {
  0%, 100% { transform: rotate(0deg); }
  50% { transform: rotate(-18deg); }
}
@keyframes petTailWag {
  0%, 100% { transform: rotate(-8deg); }
  50% { transform: rotate(12deg); }
}
`;

export default function AnimePet2DRig({
  petId = 'pet_slime_math',
  action = 'idle',
  className = '',
}: AnimePet2DRigProps) {
  const uid = useId().replace(/:/g, '');
  if (!petId || petId === 'pet_none') return null;

  const anim =
    action === 'attack'
      ? 'petAttackDash 0.48s ease-out'
      : action === 'victory'
        ? 'petVictoryJump 0.65s ease-in-out infinite'
        : 'petBounce 1.9s ease-in-out infinite';

  return (
    <div className={cn('relative inline-flex select-none items-center justify-center', className)}>
      <style>{PET_CSS}</style>
      <svg
        viewBox="0 0 120 120"
        className="h-full w-full overflow-visible drop-shadow-[0_6px_12px_rgba(15,23,42,0.45)]"
      >
        <defs>
          <radialGradient id={`${uid}-slime`} cx="40%" cy="35%" r="60%">
            <stop offset="0%" stopColor="#E0F2FE" />
            <stop offset="55%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#0284C7" />
          </radialGradient>
          <linearGradient id={`${uid}-fire`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="55%" stopColor="#F97316" />
            <stop offset="100%" stopColor="#E11D48" />
          </linearGradient>
        </defs>

        <g style={{ transformOrigin: '60px 80px', animation: anim }}>
          {/* Genshin Seelie / Paimon Fairy Halo & Floating Stardust */}
          <ellipse cx="60" cy="14" rx="17" ry="4.5" fill="none" stroke="#D3BC8E" strokeWidth="2.2" />
          <circle cx="20" cy="34" r="2.2" fill="#FEF08A" opacity="0.85" />
          <circle cx="102" cy="40" r="2.5" fill="#7DD3FC" opacity="0.85" />
          <polygon points="96,18 98,22 102,23 98,25 96,29 94,25 90,23 94,22" fill="#FEF08A" opacity="0.9" />
          <path d="M40 62 C24 44, 14 54, 24 68 Z" fill="#E0F2FE" fillOpacity="0.65" stroke="#D3BC8E" strokeWidth="1.4" />
          <path d="M80 62 C96 44, 106 54, 96 68 Z" fill="#E0F2FE" fillOpacity="0.65" stroke="#D3BC8E" strokeWidth="1.4" />
          {petId === 'pet_fox_star' && (
            <g>
              <g style={{ transformOrigin: '36px 86px', animation: 'petTailWag 1.2s ease-in-out infinite' }}>
                <path d="M36 86 C12 72, 10 46, 28 48 C38 50, 44 68, 42 86 Z" fill="#F97316" stroke="#7C2D12" strokeWidth="2.2" />
                <path d="M22 50 C18 46, 26 44, 30 52 Z" fill="#FEF3C7" />
              </g>
              <ellipse cx="62" cy="84" rx="22" ry="18" fill="#FB923C" stroke="#7C2D12" strokeWidth="2.2" />
              <circle cx="64" cy="56" r="22" fill="#F97316" stroke="#7C2D12" strokeWidth="2.2" />
              <polygon points="46,42 42,18 60,36" fill="#F97316" stroke="#7C2D12" strokeWidth="2" />
              <polygon points="82,42 86,18 68,36" fill="#F97316" stroke="#7C2D12" strokeWidth="2" />
              <polygon points="64,39 66,44 71,45 67,48 68,53 64,50 60,53 61,48 57,45 62,44" fill="#FEF08A" />
              <circle cx="56" cy="57" r="3.5" fill="#0F172A" />
              <circle cx="72" cy="57" r="3.5" fill="#0F172A" />
              <circle cx="55" cy="55.5" r="1.2" fill="#FFFFFF" />
              <circle cx="71" cy="55.5" r="1.2" fill="#FFFFFF" />
              <ellipse cx="64" cy="64" rx="6" ry="3.5" fill="#FEF3C7" />
            </g>
          )}

          {petId === 'pet_owl_sage' && (
            <g>
              <g style={{ transformOrigin: '40px 66px', animation: 'petWingFlap 1.4s ease-in-out infinite' }}>
                <ellipse cx="34" cy="70" rx="10" ry="18" fill="#6D28D9" stroke="#2E1065" strokeWidth="2" />
              </g>
              <g style={{ transformOrigin: '80px 66px', animation: 'petWingFlap 1.4s ease-in-out infinite reverse' }}>
                <ellipse cx="86" cy="70" rx="10" ry="18" fill="#6D28D9" stroke="#2E1065" strokeWidth="2" />
              </g>
              <ellipse cx="60" cy="66" rx="24" ry="28" fill="#8B5CF6" stroke="#2E1065" strokeWidth="2.4" />
              <ellipse cx="60" cy="76" rx="15" ry="16" fill="#EDE9FE" />
              <circle cx="51" cy="54" r="8" fill="#FFFFFF" stroke="#FBBF24" strokeWidth="2.2" />
              <circle cx="69" cy="54" r="8" fill="#FFFFFF" stroke="#FBBF24" strokeWidth="2.2" />
              <line x1="59" y1="54" x2="61" y2="54" stroke="#FBBF24" strokeWidth="2.2" />
              <circle cx="51" cy="54" r="3.5" fill="#0F172A" />
              <circle cx="69" cy="54" r="3.5" fill="#0F172A" />
              <polygon points="57,60 63,60 60,67" fill="#F59E0B" />
            </g>
          )}

          {petId === 'pet_cat_lightning' && (
            <g>
              <g style={{ transformOrigin: '36px 84px', animation: 'petTailWag 0.9s ease-in-out infinite' }}>
                <polygon points="38,84 18,68 28,62 14,44 34,58 26,64" fill="#FACC15" stroke="#854D0E" strokeWidth="1.8" />
              </g>
              <ellipse cx="62" cy="82" rx="20" ry="18" fill="#FACC15" stroke="#854D0E" strokeWidth="2.2" />
              <circle cx="62" cy="54" r="22" fill="#FDE047" stroke="#854D0E" strokeWidth="2.2" />
              <polygon points="44,40 40,16 58,34" fill="#FACC15" stroke="#854D0E" strokeWidth="2" />
              <polygon points="80,40 84,16 66,34" fill="#FACC15" stroke="#854D0E" strokeWidth="2" />
              <circle cx="54" cy="54" r="3.8" fill="#0284C7" />
              <circle cx="70" cy="54" r="3.8" fill="#0284C7" />
              <path d="M57 62 Q62 67 67 62" fill="none" stroke="#854D0E" strokeWidth="2" strokeLinecap="round" />
            </g>
          )}

          {petId === 'pet_dragon_baby' && (
            <g>
              <g style={{ transformOrigin: '42px 62px', animation: 'petWingFlap 1.1s ease-in-out infinite' }}>
                <path d="M44 64 L16 42 L26 68 Z" fill="#FBBF24" stroke="#991B1B" strokeWidth="2" />
              </g>
              <g style={{ transformOrigin: '78px 62px', animation: 'petWingFlap 1.1s ease-in-out infinite reverse' }}>
                <path d="M76 64 L104 42 L94 68 Z" fill="#FBBF24" stroke="#991B1B" strokeWidth="2" />
              </g>
              <ellipse cx="60" cy="78" rx="22" ry="20" fill="#E11D48" stroke="#881337" strokeWidth="2.2" />
              <circle cx="60" cy="50" r="20" fill="#F43F5E" stroke="#881337" strokeWidth="2.2" />
              <polygon points="48,34 44,16 56,32" fill="#FBBF24" stroke="#92400E" strokeWidth="1.8" />
              <polygon points="72,34 76,16 64,32" fill="#FBBF24" stroke="#92400E" strokeWidth="1.8" />
              <circle cx="53" cy="50" r="3.5" fill="#FEF08A" />
              <circle cx="67" cy="50" r="3.5" fill="#FEF08A" />
              <ellipse cx="60" cy="82" rx="12" ry="12" fill="#FDE68A" />
            </g>
          )}

          {petId === 'pet_phoenix_spirit' && (
            <g>
              <g style={{ transformOrigin: '42px 60px', animation: 'petWingFlap 0.95s ease-in-out infinite' }}>
                <path d="M46 62 C24 38, 8 44, 14 66 C26 70, 36 70, 46 68 Z" fill={`url(#${uid}-fire)`} stroke="#FEF08A" strokeWidth="1.8" />
              </g>
              <g style={{ transformOrigin: '78px 60px', animation: 'petWingFlap 0.95s ease-in-out infinite reverse' }}>
                <path d="M74 62 C96 38, 112 44, 106 66 C94 70, 84 70, 74 68 Z" fill={`url(#${uid}-fire)`} stroke="#FEF08A" strokeWidth="1.8" />
              </g>
              <ellipse cx="60" cy="64" rx="18" ry="24" fill={`url(#${uid}-fire)`} stroke="#9F1239" strokeWidth="2" />
              <path d="M56 40 L60 20 L64 40 Z" fill="#FDE047" />
              <circle cx="54" cy="54" r="3" fill="#0F172A" />
              <circle cx="66" cy="54" r="3" fill="#0F172A" />
              <polygon points="57,60 63,60 60,67" fill="#FEF08A" />
            </g>
          )}

          {(petId === 'pet_slime_math' || !['pet_fox_star', 'pet_owl_sage', 'pet_cat_lightning', 'pet_dragon_baby', 'pet_phoenix_spirit'].includes(petId)) && (
            <g>
              <path
                d="M26 86 C24 52, 42 36, 60 36 C78 36, 96 52, 94 86 C94 98, 26 98, 26 86 Z"
                fill={`url(#${uid}-slime)`}
                stroke="#0369A1"
                strokeWidth="2.5"
              />
              <ellipse cx="44" cy="52" rx="7" ry="4" transform="rotate(-25 44 52)" fill="#FFFFFF" opacity="0.75" />
              <circle cx="49" cy="68" r="4" fill="#0F172A" />
              <circle cx="71" cy="68" r="4" fill="#0F172A" />
              <circle cx="48" cy="66.5" r="1.4" fill="#FFFFFF" />
              <circle cx="70" cy="66.5" r="1.4" fill="#FFFFFF" />
              <path d="M55 75 Q60 80 65 75" fill="none" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" />
              <text x="60" y="30" textAnchor="middle" fontSize="14" fontWeight="900" fill="#38BDF8">π</text>
            </g>
          )}
        </g>
      </svg>
    </div>
  );
}
