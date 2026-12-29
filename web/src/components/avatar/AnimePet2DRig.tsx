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
    <div className={cn('game-live-motion relative inline-flex select-none items-center justify-center', className)}>
      <style>{PET_CSS}</style>
      <svg
        viewBox="0 0 120 120"
        className="h-full w-full overflow-visible drop-shadow-[0_6px_12px_rgba(15,23,42,0.45)]"
      >
        <defs>
          <filter id={`${uid}-pet-glow`} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <radialGradient id={`${uid}-slime`} cx="35%" cy="30%" r="68%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="32%" stopColor="#7DD3FC" />
            <stop offset="72%" stopColor="#0EA5E9" />
            <stop offset="100%" stopColor="#0369A1" />
          </radialGradient>
          <radialGradient id={`${uid}-pika`} cx="38%" cy="32%" r="65%">
            <stop offset="0%" stopColor="#FEF9C3" />
            <stop offset="55%" stopColor="#FACC15" />
            <stop offset="100%" stopColor="#CA8A04" />
          </radialGradient>
          <radialGradient id={`${uid}-kitsune`} cx="35%" cy="30%" r="68%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="68%" stopColor="#FFF1F2" />
            <stop offset="100%" stopColor="#FBCFE8" />
          </radialGradient>
          <linearGradient id={`${uid}-fire`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="50%" stopColor="#F97316" />
            <stop offset="100%" stopColor="#E11D48" />
          </linearGradient>
        </defs>

        {/* Ground Luminous Ring */}
        <ellipse cx="60" cy="108" rx="30" ry="6" fill="#0F172A" fillOpacity="0.32" />

        <g style={{ transformOrigin: '60px 80px', animation: anim }}>
          {/* Tiểu Hồ Ly Cửu Vĩ (Kitsune - Thay thế hoàn toàn Doraemon!) */}
          {petId === 'pet_robo_cat' && (
            <g>
              {/* Soft Sacred Sakura Aura Halo */}
              <circle cx="60" cy="60" r="46" fill="#F472B6" fillOpacity="0.12" />
              <ellipse cx="60" cy="14" rx="16" ry="4" fill="none" stroke="#FDE047" strokeWidth="2" />
              {/* Three Fluffy Animated Kitsune Tails */}
              <g style={{ transformOrigin: '40px 88px', animation: 'petTailWag 1.1s ease-in-out infinite' }}>
                <path d="M40 88 C14 78, 8 46, 26 42 C38 42, 46 66, 44 88 Z" fill="#FFF1F2" stroke="#EC4899" strokeWidth="2.2" />
                <path d="M18 48 C22 40, 30 42, 32 52 C24 54, 18 52, 18 48 Z" fill="#F472B6" />
                <path d="M36 92 C12 96, 8 72, 22 66 C32 64, 38 78, 38 92 Z" fill="#FDF2F8" stroke="#EC4899" strokeWidth="2" />
              </g>
              {/* Snow-White Body & Red Shrine Scarf + Golden Bell */}
              <ellipse cx="62" cy="84" rx="20" ry="18" fill={`url(#${uid}-kitsune)`} stroke="#BE185D" strokeWidth="2.2" />
              <path d="M46 71 Q62 80 78 71 L74 79 Q62 86 50 79 Z" fill="#E11D48" stroke="#881337" strokeWidth="1.6" />
              <circle cx="62" cy="80" r="4.8" fill="#FACC15" stroke="#92400E" strokeWidth="1.5" />
              {/* Pointed Kitsune Ears with Pink Inner Glow */}
              <polygon points="44,44 36,14 58,34" fill={`url(#${uid}-kitsune)`} stroke="#BE185D" strokeWidth="2.2" />
              <polygon points="45,38 41,22 54,34" fill="#F472B6" />
              <polygon points="80,44 88,14 66,34" fill={`url(#${uid}-kitsune)`} stroke="#BE185D" strokeWidth="2.2" />
              <polygon points="79,38 83,22 70,34" fill="#F472B6" />
              {/* Cute Fox Head with Forehead Sacred Seal */}
              <circle cx="62" cy="52" r="23" fill={`url(#${uid}-kitsune)`} stroke="#BE185D" strokeWidth="2.2" />
              <polygon points="62,34 65,40 62,46 59,40" fill="#EC4899" />
              {/* Sparkling 2-Tone Anime Eyes & Rosy Cheeks */}
              <ellipse cx="52" cy="52" rx="4.8" ry="5.8" fill="#7E22CE" />
              <ellipse cx="72" cy="52" rx="4.8" ry="5.8" fill="#7E22CE" />
              <circle cx="52" cy="54" r="2.2" fill="#F472B6" />
              <circle cx="72" cy="54" r="2.2" fill="#F472B6" />
              <circle cx="50.5" cy="49.5" r="2" fill="#FFFFFF" />
              <circle cx="70.5" cy="49.5" r="2" fill="#FFFFFF" />
              <ellipse cx="44" cy="59" rx="4.5" ry="2.6" fill="#FDA4AF" opacity="0.85" />
              <ellipse cx="80" cy="59" rx="4.5" ry="2.6" fill="#FDA4AF" opacity="0.85" />
              <path d="M57 60 Q62 65 67 60" fill="none" stroke="#9D174D" strokeWidth="2" strokeLinecap="round" />
              {/* Floating Kitsune Fox-Fire Wisps */}
              <circle cx="24" cy="30" r="3.5" fill="#F472B6" />
              <circle cx="98" cy="34" r="3.5" fill="#FDE047" />
            </g>
          )}

          {/* Chuột Điện Vàng (Pikachu-inspired) */}
          {petId === 'pet_thunder_mouse' && (
            <g>
              {/* Lightning Bolt Tail */}
              <g style={{ transformOrigin: '36px 86px', animation: 'petTailWag 0.85s ease-in-out infinite' }}>
                <polygon
                  points="40,86 24,78 30,66 10,56 26,44 38,58 32,68 46,78"
                  fill="#FACC15"
                  stroke="#854D0E"
                  strokeWidth="2.2"
                />
              </g>
              {/* Long Pointed Ears with Black Tips */}
              <path d="M46 42 L30 12 L54 32 Z" fill="#FACC15" stroke="#854D0E" strokeWidth="2.2" />
              <path d="M36 23 L30 12 L42 20 Z" fill="#1E293B" />
              <path d="M74 42 L92 14 L66 32 Z" fill="#FACC15" stroke="#854D0E" strokeWidth="2.2" />
              <path d="M84 24 L92 14 L78 21 Z" fill="#1E293B" />
              {/* Chubby Yellow Body & Head with Soft Anime Shading */}
              <ellipse cx="60" cy="84" rx="20" ry="20" fill={`url(#${uid}-pika)`} stroke="#854D0E" strokeWidth="2.2" />
              <circle cx="60" cy="52" r="24" fill={`url(#${uid}-pika)`} stroke="#854D0E" strokeWidth="2.2" />
              {/* Cute Paws */}
              <ellipse cx="47" cy="82" rx="5" ry="7" transform="rotate(-18 47 82)" fill="#FDE047" stroke="#854D0E" strokeWidth="1.8" />
              <ellipse cx="73" cy="82" rx="5" ry="7" transform="rotate(18 73 82)" fill="#FDE047" stroke="#854D0E" strokeWidth="1.8" />
              {/* Sparkling Anime Eyes & Red Electric Cheeks */}
              <circle cx="51" cy="49" r="4.5" fill="#0F172A" />
              <circle cx="69" cy="49" r="4.5" fill="#0F172A" />
              <circle cx="49.5" cy="47.2" r="1.7" fill="#FFFFFF" />
              <circle cx="67.5" cy="47.2" r="1.7" fill="#FFFFFF" />
              <circle cx="42" cy="57" r="5.5" fill="#EF4444" opacity="0.92" />
              <circle cx="78" cy="57" r="5.5" fill="#EF4444" opacity="0.92" />
              <polygon points="58,53 62,53 60,55.5" fill="#0F172A" />
              <path d="M54 58 Q57 62 60 59 Q63 62 66 58" fill="none" stroke="#854D0E" strokeWidth="2" strokeLinecap="round" />
            </g>
          )}

          {/* Rồng Lửa Nhỏ (Charmander-inspired) */}
          {petId === 'pet_flame_lizard' && (
            <g>
              {/* Burning Flame Tail */}
              <g style={{ transformOrigin: '38px 88px', animation: 'petTailWag 1.0s ease-in-out infinite' }}>
                <path d="M40 88 Q20 84 18 64" fill="none" stroke="#F97316" strokeWidth="7" strokeLinecap="round" />
                <path d="M18 66 C8 54, 14 38, 22 36 C28 48, 30 58, 20 66 Z" fill={`url(#${uid}-fire)`} stroke="#FEF08A" strokeWidth="1.5" />
                <path d="M19 62 C15 54, 18 46, 22 45 C24 52, 24 58, 19 62 Z" fill="#FEF08A" />
              </g>
              {/* Orange Body & Cream Belly */}
              <ellipse cx="62" cy="84" rx="20" ry="20" fill="#F97316" stroke="#9A3412" strokeWidth="2.2" />
              <ellipse cx="63" cy="86" rx="13" ry="14" fill="#FEF08A" />
              {/* Head */}
              <circle cx="62" cy="49" r="22" fill="#FB923C" stroke="#9A3412" strokeWidth="2.2" />
              {/* Emerald Eyes */}
              <ellipse cx="54" cy="48" rx="4.2" ry="5.5" fill="#047857" />
              <ellipse cx="70" cy="48" rx="4.2" ry="5.5" fill="#047857" />
              <circle cx="53" cy="46" r="1.7" fill="#FFFFFF" />
              <circle cx="69" cy="46" r="1.7" fill="#FFFFFF" />
              <path d="M56 58 Q62 63 68 58" fill="none" stroke="#7C2D12" strokeWidth="2.2" strokeLinecap="round" />
              {/* Little Arms */}
              <ellipse cx="44" cy="80" rx="5" ry="6" fill="#FB923C" stroke="#9A3412" strokeWidth="1.8" />
              <ellipse cx="80" cy="80" rx="5" ry="6" fill="#FB923C" stroke="#9A3412" strokeWidth="1.8" />
            </g>
          )}

          {/* Rùa Nước Pha Lê (Squirtle-inspired) */}
          {petId === 'pet_aqua_turtle' && (
            <g>
              {/* Curly Aqua Tail */}
              <g style={{ transformOrigin: '36px 86px', animation: 'petTailWag 1.1s ease-in-out infinite' }}>
                <path d="M38 88 C16 86, 12 62, 26 58 C34 56, 34 68, 26 70" fill="none" stroke="#38BDF8" strokeWidth="8" strokeLinecap="round" />
                <path d="M38 88 C16 86, 12 62, 26 58 C34 56, 34 68, 26 70" fill="none" stroke="#0369A1" strokeWidth="2" strokeLinecap="round" />
              </g>
              {/* Brown Shell Back & Cream Plastron */}
              <ellipse cx="56" cy="84" rx="22" ry="20" fill="#B45309" stroke="#78350F" strokeWidth="2.4" />
              <ellipse cx="64" cy="85" rx="16" ry="17" fill="#FEF3C7" stroke="#B45309" strokeWidth="2.2" />
              <line x1="50" y1="85" x2="78" y2="85" stroke="#D97706" strokeWidth="1.6" />
              <line x1="64" y1="70" x2="64" y2="100" stroke="#D97706" strokeWidth="1.6" />
              {/* Sky Blue Head */}
              <circle cx="62" cy="48" r="22" fill="#38BDF8" stroke="#0369A1" strokeWidth="2.2" />
              <ellipse cx="54" cy="47" rx="4.2" ry="5.5" fill="#7C2D12" />
              <ellipse cx="70" cy="47" rx="4.2" ry="5.5" fill="#7C2D12" />
              <circle cx="53" cy="45" r="1.7" fill="#FFFFFF" />
              <circle cx="69" cy="45" r="1.7" fill="#FFFFFF" />
              <path d="M54 57 Q62 63 70 57" fill="none" stroke="#0369A1" strokeWidth="2.2" strokeLinecap="round" />
              {/* Blue Arms */}
              <ellipse cx="44" cy="80" rx="5" ry="6" fill="#38BDF8" stroke="#0369A1" strokeWidth="1.8" />
              <ellipse cx="82" cy="80" rx="5" ry="6" fill="#38BDF8" stroke="#0369A1" strokeWidth="1.8" />
            </g>
          )}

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

          {(petId === 'pet_slime_math' || !['pet_robo_cat', 'pet_thunder_mouse', 'pet_flame_lizard', 'pet_aqua_turtle', 'pet_fox_star', 'pet_owl_sage', 'pet_cat_lightning', 'pet_dragon_baby', 'pet_phoenix_spirit'].includes(petId)) && (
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
