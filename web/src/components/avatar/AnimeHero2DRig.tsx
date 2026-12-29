import { useId } from 'react';
import { getWardrobeItem, type StudentWardrobeState } from '@/lib/wardrobeCatalog';
import { resolveHeroAuraColor } from '@/lib/wardrobeStudioAssets';
import { cn } from '@/lib/utils';

export type AnimeHeroAction =
  | 'idle'
  | 'run'
  | 'attack'
  | 'ultimate'
  | 'hurt'
  | 'victory'
  | 'greet';

export interface AnimeHero2DRigProps {
  wardrobe?: Partial<StudentWardrobeState> | null;
  action?: AnimeHeroAction;
  facing?: 'right' | 'left';
  className?: string;
  showPedestal?: boolean;
  compact?: boolean;
}

const RIG_CSS = `
@keyframes animeIdleBob {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-4px); }
}
@keyframes animeRunBob {
  0%, 100% { transform: translateY(0px) rotate(3deg); }
  50% { transform: translateY(-7px) rotate(6deg); }
}
@keyframes animeVictoryHop {
  0%, 100% { transform: translateY(0px) scale(1); }
  45% { transform: translateY(-12px) scale(1.03); }
}
@keyframes animeHurtShake {
  0%, 100% { transform: translateX(0px) rotate(0deg); }
  25% { transform: translateX(-7px) rotate(-6deg); }
  75% { transform: translateX(6px) rotate(4deg); }
}
@keyframes animeLegRunL {
  0%, 100% { transform: rotate(-28deg); }
  50% { transform: rotate(28deg); }
}
@keyframes animeLegRunR {
  0%, 100% { transform: rotate(28deg); }
  50% { transform: rotate(-28deg); }
}
@keyframes animeWeaponIdle {
  0%, 100% { transform: rotate(-6deg); }
  50% { transform: rotate(5deg); }
}
@keyframes animeWeaponSwing {
  0% { transform: rotate(-65deg); }
  45% { transform: rotate(85deg); }
  100% { transform: rotate(-8deg); }
}
@keyframes animeSlashArc {
  0% { opacity: 0; transform: scale(0.7) rotate(-25deg); }
  35% { opacity: 0.95; transform: scale(1.06) rotate(8deg); }
  100% { opacity: 0; transform: scale(1.18) rotate(24deg); }
}
@keyframes animeWingFlapL {
  0%, 100% { transform: rotate(0deg) scaleX(1); }
  50% { transform: rotate(-14deg) scaleX(0.86); }
}
@keyframes animeWingFlapR {
  0%, 100% { transform: rotate(0deg) scaleX(1); }
  50% { transform: rotate(14deg) scaleX(0.86); }
}
@keyframes animeOrbitSpin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
@keyframes animeCapeWave {
  0%, 100% { transform: skewX(0deg) scaleY(1); }
  50% { transform: skewX(-4deg) scaleY(1.03); }
}
@keyframes animeEyeBlink {
  0%, 92%, 100% { transform: scaleY(1); }
  96% { transform: scaleY(0.1); }
}
`;

function renderBackAura(auraId: string, uid: string, vfxColor: string) {
  if (!auraId || auraId === 'aura_none') return null;

  if (auraId === 'aura_angel_wings') {
    return (
      <g>
        <g style={{ transformOrigin: '104px 128px', animation: 'animeWingFlapL 1.5s ease-in-out infinite' }}>
          <path
            d="M104 128 C74 96, 30 78, 16 104 C28 118, 44 122, 26 136 C46 144, 62 142, 46 156 C68 158, 90 148, 104 138 Z"
            fill="#F8FAFC"
            stroke="#38BDF8"
            strokeWidth="2.5"
          />
          <path d="M92 126 C68 106, 42 98, 28 108" stroke="#BAE6FD" strokeWidth="2.5" fill="none" />
        </g>
        <g style={{ transformOrigin: '136px 128px', animation: 'animeWingFlapR 1.5s ease-in-out infinite' }}>
          <path
            d="M136 128 C166 96, 210 78, 224 104 C212 118, 196 122, 214 136 C194 144, 178 142, 194 156 C172 158, 150 148, 136 138 Z"
            fill="#F8FAFC"
            stroke="#38BDF8"
            strokeWidth="2.5"
          />
          <path d="M148 126 C172 106, 198 98, 212 108" stroke="#BAE6FD" strokeWidth="2.5" fill="none" />
        </g>
      </g>
    );
  }

  if (auraId === 'aura_butterfly_wings') {
    return (
      <g>
        <g style={{ transformOrigin: '106px 128px', animation: 'animeWingFlapL 1.3s ease-in-out infinite' }}>
          <path
            d="M106 128 C72 80, 20 82, 26 118 C32 134, 66 136, 98 134 Z"
            fill="#F472B6"
            fillOpacity="0.82"
            stroke="#FCE7F3"
            strokeWidth="2.5"
          />
          <path
            d="M104 134 C66 136, 36 154, 48 176 C64 186, 88 164, 106 142 Z"
            fill="#67E8F9"
            fillOpacity="0.82"
            stroke="#E0F2FE"
            strokeWidth="2"
          />
          <circle cx="52" cy="112" r="7" fill="#FEF08A" opacity="0.85" />
        </g>
        <g style={{ transformOrigin: '134px 128px', animation: 'animeWingFlapR 1.3s ease-in-out infinite' }}>
          <path
            d="M134 128 C168 80, 220 82, 214 118 C208 134, 174 136, 142 134 Z"
            fill="#F472B6"
            fillOpacity="0.82"
            stroke="#FCE7F3"
            strokeWidth="2.5"
          />
          <path
            d="M136 134 C174 136, 204 154, 192 176 C176 186, 152 164, 134 142 Z"
            fill="#67E8F9"
            fillOpacity="0.82"
            stroke="#E0F2FE"
            strokeWidth="2"
          />
          <circle cx="188" cy="112" r="7" fill="#FEF08A" opacity="0.85" />
        </g>
      </g>
    );
  }

  if (auraId === 'aura_phoenix_flame') {
    return (
      <g>
        <g style={{ transformOrigin: '106px 132px', animation: 'animeWingFlapL 1.1s ease-in-out infinite' }}>
          <path
            d="M106 132 C76 90, 22 72, 16 106 C38 114, 24 134, 34 150 C54 148, 44 168, 62 172 C82 164, 96 150, 106 140 Z"
            fill={`url(#${uid}-fire)`}
            stroke="#FEF08A"
            strokeWidth="2"
          />
        </g>
        <g style={{ transformOrigin: '134px 132px', animation: 'animeWingFlapR 1.1s ease-in-out infinite' }}>
          <path
            d="M134 132 C164 90, 218 72, 224 106 C202 114, 216 134, 206 150 C186 148, 196 168, 178 172 C158 164, 144 150, 134 140 Z"
            fill={`url(#${uid}-fire)`}
            stroke="#FEF08A"
            strokeWidth="2"
          />
        </g>
      </g>
    );
  }

  if (auraId === 'aura_frost_ice') {
    return (
      <g style={{ transformOrigin: '120px 132px', animation: 'animeOrbitSpin 9s linear infinite' }}>
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <g key={deg} transform={`rotate(${deg} 120 132)`}>
            <polygon
              points="120,38 128,54 120,66 112,54"
              fill="#67E8F9"
              stroke="#E0F2FE"
              strokeWidth="2"
              opacity="0.9"
            />
          </g>
        ))}
      </g>
    );
  }

  if (auraId === 'aura_galaxy_halo') {
    return (
      <g>
        <g style={{ transformOrigin: '120px 130px', animation: 'animeOrbitSpin 10s linear infinite' }}>
          <circle
            cx="120"
            cy="130"
            r="84"
            fill="none"
            stroke="#C084FC"
            strokeWidth="3.5"
            strokeDasharray="16 8"
            opacity="0.85"
          />
          <circle cx="120" cy="46" r="6" fill="#FDE047" />
          <circle cx="120" cy="214" r="6" fill="#38BDF8" />
        </g>
        <g style={{ transformOrigin: '120px 130px', animation: 'animeOrbitSpin 7s linear infinite reverse' }}>
          <ellipse
            cx="120"
            cy="130"
            rx="94"
            ry="44"
            transform="rotate(-24 120 130)"
            fill="none"
            stroke="#FBBF24"
            strokeWidth="2.5"
            opacity="0.8"
          />
        </g>
      </g>
    );
  }

  // aura_star_ring default
  return (
    <g style={{ transformOrigin: '120px 132px', animation: 'animeOrbitSpin 11s linear infinite' }}>
      <circle
        cx="120"
        cy="132"
        r="76"
        fill="none"
        stroke={vfxColor}
        strokeWidth="3"
        strokeDasharray="10 8"
        opacity="0.82"
      />
      {[0, 90, 180, 270].map((deg) => (
        <polygon
          key={deg}
          transform={`rotate(${deg} 120 132)`}
          points="120,48 123,55 130,56 124,60 126,67 120,63 114,67 116,60 110,56 117,55"
          fill="#FEF08A"
          stroke="#F59E0B"
          strokeWidth="1.2"
        />
      ))}
    </g>
  );
}

function hasCapeOutfit(outfitId: string): boolean {
  return [
    'outfit_boy_silver_armor',
    'outfit_boy_night_mage',
    'outfit_boy_thunder_warrior',
    'outfit_boy_galaxy_prince',
    'outfit_boy_fire_dragon',
    'outfit_girl_moon_mage',
    'outfit_girl_starlight_princess',
    'outfit_girl_phoenix_queen',
  ].includes(outfitId);
}

function renderCape(outfitId: string) {
  if (!hasCapeOutfit(outfitId)) return null;
  let fill = '#0284C7';
  let stroke = '#BAE6FD';
  if (outfitId === 'outfit_boy_night_mage' || outfitId === 'outfit_girl_moon_mage') {
    fill = '#312E81';
    stroke = '#A855F7';
  } else if (outfitId === 'outfit_boy_thunder_warrior') {
    fill = '#1E293B';
    stroke = '#FACC15';
  } else if (outfitId === 'outfit_boy_galaxy_prince' || outfitId === 'outfit_girl_starlight_princess') {
    fill = '#5B21B6';
    stroke = '#FBBF24';
  } else if (outfitId === 'outfit_boy_fire_dragon' || outfitId === 'outfit_girl_phoenix_queen') {
    fill = '#9F1239';
    stroke = '#F97316';
  }

  return (
    <g style={{ transformOrigin: '120px 128px', animation: 'animeCapeWave 2.4s ease-in-out infinite' }}>
      <path
        d="M94 128 L70 218 Q120 230 170 218 L146 128 Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="2.5"
      />
    </g>
  );
}

function renderOutfitTorso(outfitId: string, isGirl: boolean) {
  // 8 Boy + 8 Girl distinct cel-shaded outfits
  switch (outfitId) {
    case 'outfit_boy_neon_jacket':
      return (
        <g>
          <path d="M96 126 L144 126 L148 182 L92 182 Z" fill="#0F172A" stroke="#1E293B" strokeWidth="2.5" />
          <path d="M98 122 L108 134 L132 134 L142 122" fill="none" stroke="#22D3EE" strokeWidth="3.5" />
          <line x1="120" y1="134" x2="120" y2="182" stroke="#06B6D4" strokeWidth="3" />
          <path d="M94 166 L146 166" stroke="#22D3EE" strokeWidth="3" />
        </g>
      );
    case 'outfit_boy_soccer_math':
      return (
        <g>
          <path d="M96 126 L144 126 L146 180 L94 180 Z" fill="#10B981" stroke="#065F46" strokeWidth="2.5" />
          <rect x="106" y="126" width="8" height="54" fill="#FBBF24" />
          <rect x="126" y="126" width="8" height="54" fill="#FBBF24" />
          <text x="120" y="160" textAnchor="middle" fontSize="15" fontWeight="900" fill="#FFFFFF">10</text>
        </g>
      );
    case 'outfit_boy_silver_armor':
      return (
        <g>
          <path d="M94 126 L146 126 L144 182 L96 182 Z" fill="#CBD5E1" stroke="#334155" strokeWidth="2.5" />
          <path d="M98 130 L120 154 L142 130 Z" fill="#38BDF8" stroke="#0284C7" strokeWidth="2" />
          <ellipse cx="92" cy="132" rx="14" ry="9" fill="#94A3B8" stroke="#0284C7" strokeWidth="2.5" />
          <ellipse cx="148" cy="132" rx="14" ry="9" fill="#94A3B8" stroke="#0284C7" strokeWidth="2.5" />
          <rect x="94" y="170" width="52" height="9" rx="3" fill="#0284C7" />
        </g>
      );
    case 'outfit_boy_night_mage':
      return (
        <g>
          <path d="M94 126 L146 126 L154 196 L86 196 Z" fill="#312E81" stroke="#1E1B4B" strokeWidth="2.5" />
          <path d="M110 128 L120 152 L130 128" fill="none" stroke="#FBBF24" strokeWidth="2.5" />
          <circle cx="120" cy="156" r="7" fill="#A855F7" stroke="#FDE047" strokeWidth="2" />
          <path d="M90 184 L150 184" stroke="#FBBF24" strokeWidth="2.5" strokeDasharray="6 4" />
        </g>
      );
    case 'outfit_boy_thunder_warrior':
      return (
        <g>
          <path d="M94 126 L146 126 L144 182 L96 182 Z" fill="#1E293B" stroke="#0F172A" strokeWidth="2.5" />
          <polygon points="82,134 98,120 104,138" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" />
          <polygon points="158,134 142,120 136,138" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" />
          <polygon points="122,136 112,152 121,152 117,168 130,148 121,148" fill="#FDE047" stroke="#EA580C" strokeWidth="1.5" />
          <rect x="94" y="170" width="52" height="10" rx="3" fill="#EAB308" />
        </g>
      );
    case 'outfit_boy_galaxy_prince':
      return (
        <g>
          <path d="M94 126 L146 126 L150 190 L90 190 Z" fill="#5B21B6" stroke="#2E1065" strokeWidth="2.5" />
          <path d="M104 126 L120 162 L136 126" fill="#7C3AED" stroke="#FBBF24" strokeWidth="2" />
          <ellipse cx="92" cy="130" rx="14" ry="8" fill="#F59E0B" stroke="#FEF08A" strokeWidth="2" />
          <ellipse cx="148" cy="130" rx="14" ry="8" fill="#F59E0B" stroke="#FEF08A" strokeWidth="2" />
          <circle cx="108" cy="164" r="2.5" fill="#FEF08A" />
          <circle cx="132" cy="158" r="2.5" fill="#38BDF8" />
          <circle cx="120" cy="176" r="3" fill="#FEF08A" />
        </g>
      );
    case 'outfit_boy_fire_dragon':
      return (
        <g>
          <path d="M92 126 L148 126 L146 184 L94 184 Z" fill="#BE123C" stroke="#4C0519" strokeWidth="2.5" />
          <path d="M100 132 L120 154 L140 132" fill="#F59E0B" stroke="#78350F" strokeWidth="2" />
          <polygon points="78,128 96,118 104,138" fill="#F59E0B" stroke="#991B1B" strokeWidth="2" />
          <polygon points="162,128 144,118 136,138" fill="#F59E0B" stroke="#991B1B" strokeWidth="2" />
          <circle cx="120" cy="154" r="7" fill="#FEF08A" stroke="#EA580C" strokeWidth="2.5" />
          <rect x="94" y="170" width="52" height="10" rx="3" fill="#F59E0B" />
        </g>
      );
    case 'outfit_girl_uniform':
      return (
        <g>
          <path d="M99 126 L141 126 L139 164 L101 164 Z" fill="#F8FAFC" stroke="#334155" strokeWidth="2.4" />
          <path d="M108 126 L120 138 L132 126" fill="none" stroke="#64748B" strokeWidth="2" />
          <path d="M100 164 L140 164 L148 194 L92 194 Z" fill="#334155" stroke="#0F172A" strokeWidth="2.4" />
        </g>
      );
    case 'outfit_girl_morning_star':
      return (
        <g>
          <path d="M98 126 L142 126 L140 162 L100 162 Z" fill="#F472B6" stroke="#9D174D" strokeWidth="2.5" />
          <path d="M98 162 L142 162 L158 198 L82 198 Z" fill="#FB7185" stroke="#9D174D" strokeWidth="2.5" />
          <circle cx="120" cy="144" r="5" fill="#FDE047" />
          <circle cx="104" cy="182" r="4" fill="#FEF08A" />
          <circle cx="136" cy="184" r="4" fill="#FEF08A" />
        </g>
      );
    case 'outfit_girl_sporty':
      return (
        <g>
          <path d="M98 126 L142 126 L140 162 L100 162 Z" fill="#14B8A6" stroke="#115E59" strokeWidth="2.5" />
          <rect x="108" y="132" width="24" height="24" rx="4" fill="#FFFFFF" opacity="0.9" />
          <path d="M98 162 L142 162 L152 192 L88 192 Z" fill="#FB7185" stroke="#881337" strokeWidth="2.5" />
          <path d="M90 186 L150 186" stroke="#FFFFFF" strokeWidth="2.5" />
        </g>
      );
    case 'outfit_girl_ruby_warrior':
      return (
        <g>
          <path d="M96 126 L144 126 L142 164 L98 164 Z" fill="#E11D48" stroke="#4C0519" strokeWidth="2.5" />
          <ellipse cx="94" cy="130" rx="11" ry="7" fill="#FDA4AF" stroke="#9F1239" strokeWidth="2" />
          <ellipse cx="146" cy="130" rx="11" ry="7" fill="#FDA4AF" stroke="#9F1239" strokeWidth="2" />
          <path d="M96 164 L144 164 L160 202 L80 202 Z" fill="#BE123C" stroke="#4C0519" strokeWidth="2.5" />
          <path d="M104 166 L120 198 L136 166" fill="#FDA4AF" opacity="0.7" />
        </g>
      );
    case 'outfit_girl_moon_mage':
      return (
        <g>
          <path d="M96 126 L144 126 L142 164 L98 164 Z" fill="#6D28D9" stroke="#2E1065" strokeWidth="2.5" />
          <path d="M96 164 L144 164 L162 204 L78 204 Z" fill="#7C3AED" stroke="#2E1065" strokeWidth="2.5" />
          <circle cx="120" cy="144" r="6" fill="#E0E7FF" />
          <path d="M84 196 L156 196" stroke="#E0E7FF" strokeWidth="2.5" strokeDasharray="5 4" />
        </g>
      );
    case 'outfit_girl_jade_mermaid':
      return (
        <g>
          <path d="M96 126 L144 126 L142 162 L98 162 Z" fill="#10B981" stroke="#064E3B" strokeWidth="2.5" />
          <path d="M104 128 Q120 140 136 128" fill="none" stroke="#F8FAFC" strokeWidth="3" strokeDasharray="2 4" />
          <path d="M96 162 L144 162 L162 204 L78 204 Z" fill="#059669" stroke="#064E3B" strokeWidth="2.5" />
          <path d="M88 184 Q120 196 152 184" fill="none" stroke="#67E8F9" strokeWidth="2.5" />
        </g>
      );
    case 'outfit_girl_starlight_princess':
      return (
        <g>
          <path d="M96 126 L144 126 L142 160 L98 160 Z" fill="#9333EA" stroke="#3B0764" strokeWidth="2.5" />
          <path d="M96 160 L144 160 L168 208 L72 208 Z" fill="#A855F7" stroke="#3B0764" strokeWidth="2.5" />
          <path d="M82 188 Q120 198 158 188" fill="none" stroke="#FBBF24" strokeWidth="3" />
          <circle cx="120" cy="144" r="5.5" fill="#FBBF24" />
          <circle cx="102" cy="196" r="3" fill="#FEF08A" />
          <circle cx="138" cy="196" r="3" fill="#FEF08A" />
        </g>
      );
    case 'outfit_girl_phoenix_queen':
      return (
        <g>
          <path d="M96 126 L144 126 L142 162 L98 162 Z" fill="#EA580C" stroke="#7C2D12" strokeWidth="2.5" />
          <path d="M96 162 L144 162 L166 208 L74 208 Z" fill="#F43F5E" stroke="#7C2D12" strokeWidth="2.5" />
          <polygon points="120,136 127,146 120,156 113,146" fill="#FDE047" stroke="#991B1B" strokeWidth="1.5" />
          <path d="M78 200 L100 186 L120 206 L140 186 L162 200" fill="none" stroke="#FDE047" strokeWidth="3" />
        </g>
      );
    case 'outfit_boy_uniform':
    default:
      if (isGirl) {
        return (
          <g>
            <path d="M99 126 L141 126 L139 164 L101 164 Z" fill="#F8FAFC" stroke="#334155" strokeWidth="2.4" />
            <path d="M108 126 L120 138 L132 126" fill="none" stroke="#64748B" strokeWidth="2" />
            <path d="M100 164 L140 164 L148 194 L92 194 Z" fill="#334155" stroke="#0F172A" strokeWidth="2.4" />
          </g>
        );
      }
      return (
        <g>
          <path d="M97 126 L143 126 L144 180 L96 180 Z" fill="#F8FAFC" stroke="#334155" strokeWidth="2.4" />
          <path d="M108 126 L120 139 L132 126" fill="none" stroke="#64748B" strokeWidth="2" />
          <rect x="96" y="172" width="48" height="8" rx="2" fill="#334155" />
        </g>
      );
  }
}

function renderHat(hatId: string) {
  if (!hatId || hatId === 'hat_none') return null;

  switch (hatId) {
    case 'hat_boy_headband':
      return (
        <g>
          <rect x="74" y="66" width="92" height="14" rx="5" fill="#0EA5E9" stroke="#0369A1" strokeWidth="2.5" />
          <polygon points="120,68 125,73 120,78 115,73" fill="#FBBF24" />
        </g>
      );
    case 'hat_boy_cap':
      return (
        <g>
          <path d="M74 72 C74 36, 166 36, 166 72 Z" fill="#10B981" stroke="#065F46" strokeWidth="2.5" />
          <path d="M72 72 L182 74 Q186 82 152 80 L72 76 Z" fill="#059669" stroke="#065F46" strokeWidth="2" />
          <text x="120" y="62" textAnchor="middle" fontSize="16" fontWeight="900" fill="#FFFFFF">π</text>
        </g>
      );
    case 'hat_boy_knight_helm':
      return (
        <g>
          <path d="M72 76 C72 34, 168 34, 168 76 Z" fill="#94A3B8" stroke="#334155" strokeWidth="2.5" />
          <path d="M112 36 C106 16, 134 14, 146 34 C138 42, 126 44, 114 42 Z" fill="#38BDF8" stroke="#0284C7" strokeWidth="2" />
          <rect x="70" y="68" width="100" height="10" rx="4" fill="#CBD5E1" stroke="#334155" strokeWidth="2" />
        </g>
      );
    case 'hat_boy_wizard':
      return (
        <g>
          <ellipse cx="120" cy="68" rx="64" ry="12" fill="#4F46E5" stroke="#1E1B4B" strokeWidth="2.5" />
          <path d="M84 66 L112 12 L154 66 Z" fill="#4338CA" stroke="#1E1B4B" strokeWidth="2.5" />
          <path d="M90 54 L144 54" stroke="#FBBF24" strokeWidth="5" />
          <polygon points="116,28 119,35 126,36 120,40 122,47 116,43 110,47 112,40 106,36 113,35" fill="#FDE047" />
        </g>
      );
    case 'hat_boy_prince_crown':
      return (
        <g>
          <path
            d="M80 68 L76 34 L98 50 L110 26 L120 46 L130 26 L142 50 L164 34 L160 68 Z"
            fill="#F59E0B"
            stroke="#92400E"
            strokeWidth="2.5"
          />
          <circle cx="120" cy="54" r="6" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="1.5" />
        </g>
      );
    case 'hat_boy_dragon_helm':
      return (
        <g>
          <path d="M74 74 C74 36, 166 36, 166 74 Z" fill="#E11D48" stroke="#881337" strokeWidth="2.5" />
          <path d="M84 52 C60 34, 58 14, 72 8 C74 24, 86 36, 98 44 Z" fill="#FBBF24" stroke="#92400E" strokeWidth="2" />
          <path d="M156 52 C180 34, 182 14, 168 8 C166 24, 154 36, 142 44 Z" fill="#FBBF24" stroke="#92400E" strokeWidth="2" />
          <polygon points="120,44 127,56 120,66 113,56" fill="#FEF08A" />
        </g>
      );
    case 'hat_girl_ribbon':
      return (
        <g>
          <path d="M120 50 L84 30 L80 60 Z" fill="#EC4899" stroke="#831843" strokeWidth="2.5" />
          <path d="M120 50 L156 30 L160 60 Z" fill="#EC4899" stroke="#831843" strokeWidth="2.5" />
          <circle cx="120" cy="48" r="9" fill="#FDE047" stroke="#831843" strokeWidth="2" />
        </g>
      );
    case 'hat_girl_cat_ears':
      return (
        <g>
          <path d="M78 66 C88 44, 152 44, 162 66" fill="none" stroke="#F472B6" strokeWidth="6" />
          <polygon points="78,58 72,22 104,46" fill="#F472B6" stroke="#831843" strokeWidth="2.5" />
          <polygon points="81,52 78,31 97,46" fill="#FCE7F3" />
          <polygon points="162,58 168,22 136,46" fill="#F472B6" stroke="#831843" strokeWidth="2.5" />
          <polygon points="159,52 162,31 143,46" fill="#FCE7F3" />
        </g>
      );
    case 'hat_girl_beret':
      return (
        <g>
          <ellipse cx="122" cy="52" rx="52" ry="20" transform="rotate(-8 122 52)" fill="#A855F7" stroke="#581C87" strokeWidth="2.5" />
          <polygon points="146,42 149,49 156,50 150,54 152,61 146,57 140,61 142,54 136,50 143,49" fill="#FBBF24" />
        </g>
      );
    case 'hat_girl_moon_tiara':
      return (
        <g>
          <path d="M84 66 Q120 42 156 66" fill="none" stroke="#E0E7FF" strokeWidth="5" />
          <path d="M114 34 A12 12 0 1 0 128 50 A9 9 0 1 1 114 34 Z" fill="#FDE047" stroke="#8B5CF6" strokeWidth="2" />
        </g>
      );
    case 'hat_girl_princess_crown':
      return (
        <g>
          <path
            d="M84 64 L80 34 L102 48 L120 24 L138 48 L160 34 L156 64 Z"
            fill="#FBBF24"
            stroke="#92400E"
            strokeWidth="2.5"
          />
          <polygon points="120,42 126,50 120,58 114,50" fill="#EC4899" stroke="#FFFFFF" strokeWidth="1.5" />
        </g>
      );
    case 'hat_girl_phoenix_crest':
      return (
        <g>
          <path d="M88 64 Q120 44 152 64" fill="none" stroke="#F97316" strokeWidth="6" />
          <path d="M120 52 C104 26, 114 8, 124 6 C128 24, 134 36, 126 52 Z" fill="#FDE047" stroke="#EA580C" strokeWidth="2" />
          <path d="M112 54 C92 34, 86 18, 96 14 C104 28, 112 40, 116 54 Z" fill="#F43F5E" stroke="#9F1239" strokeWidth="1.5" />
          <path d="M128 54 C148 34, 154 18, 144 14 C136 28, 128 40, 124 54 Z" fill="#F43F5E" stroke="#9F1239" strokeWidth="1.5" />
        </g>
      );
    default:
      return null;
  }
}

interface CharacterVisualStyle {
  hairColor: string;
  hairHighlight: string;
  eyeColor: string;
  hairVariant: 'spiky' | 'swept' | 'parted' | 'crown' | 'twin' | 'ponytail' | 'wave' | 'regal';
}

const OUTFIT_CHARACTER_STYLES: Record<string, CharacterVisualStyle> = {
  // 8 Boy Designs
  outfit_boy_uniform: { hairColor: '#1E293B', hairHighlight: '#475569', eyeColor: '#0284C7', hairVariant: 'spiky' },
  outfit_boy_neon_jacket: { hairColor: '#0F766E', hairHighlight: '#2DD4BF', eyeColor: '#06B6D4', hairVariant: 'swept' },
  outfit_boy_soccer_math: { hairColor: '#78350F', hairHighlight: '#D97706', eyeColor: '#10B981', hairVariant: 'spiky' },
  outfit_boy_silver_armor: { hairColor: '#CBD5E1', hairHighlight: '#F8FAFC', eyeColor: '#38BDF8', hairVariant: 'parted' },
  outfit_boy_night_mage: { hairColor: '#312E81', hairHighlight: '#818CF8', eyeColor: '#A855F7', hairVariant: 'swept' },
  outfit_boy_thunder_warrior: { hairColor: '#CA8A04', hairHighlight: '#FEF08A', eyeColor: '#F59E0B', hairVariant: 'spiky' },
  outfit_boy_galaxy_prince: { hairColor: '#4C1D95', hairHighlight: '#C084FC', eyeColor: '#FBBF24', hairVariant: 'crown' },
  outfit_boy_fire_dragon: { hairColor: '#991B1B', hairHighlight: '#FB7185', eyeColor: '#F97316', hairVariant: 'crown' },
  // 8 Girl Designs
  outfit_girl_uniform: { hairColor: '#3B0764', hairHighlight: '#A855F7', eyeColor: '#EC4899', hairVariant: 'twin' },
  outfit_girl_morning_star: { hairColor: '#D97706', hairHighlight: '#FDE047', eyeColor: '#F43F5E', hairVariant: 'ponytail' },
  outfit_girl_sporty: { hairColor: '#0F766E', hairHighlight: '#5EEAD4', eyeColor: '#14B8A6', hairVariant: 'ponytail' },
  outfit_girl_ruby_warrior: { hairColor: '#9F1239', hairHighlight: '#FDA4AF', eyeColor: '#E11D48', hairVariant: 'wave' },
  outfit_girl_moon_mage: { hairColor: '#4338CA', hairHighlight: '#C7D2FE', eyeColor: '#8B5CF6', hairVariant: 'wave' },
  outfit_girl_jade_mermaid: { hairColor: '#047857', hairHighlight: '#67E8F9', eyeColor: '#10B981', hairVariant: 'wave' },
  outfit_girl_starlight_princess: { hairColor: '#7E22CE', hairHighlight: '#FDE047', eyeColor: '#A855F7', hairVariant: 'regal' },
  outfit_girl_phoenix_queen: { hairColor: '#C2410C', hairHighlight: '#FDE047', eyeColor: '#EA580C', hairVariant: 'regal' },
};

function renderShield(shieldId: string) {
  if (!shieldId || shieldId === 'shield_none') return null;

  switch (shieldId) {
    case 'shield_wood_round':
      return (
        <g>
          <circle cx="74" cy="158" r="20" fill="#B45309" stroke="#FDE68A" strokeWidth="3.5" />
          <circle cx="74" cy="158" r="7" fill="#FBBF24" stroke="#78350F" strokeWidth="2" />
        </g>
      );
    case 'shield_crystal_kite':
      return (
        <g>
          <polygon points="56,138 92,138 88,168 74,186 60,168" fill="#0EA5E9" stroke="#BAE6FD" strokeWidth="3" />
          <polygon points="74,146 82,160 74,174 66,160" fill="#E0F2FE" />
        </g>
      );
    case 'shield_moon_silver':
      return (
        <g>
          <circle cx="74" cy="158" r="21" fill="#4C1D95" stroke="#E0E7FF" strokeWidth="3.5" />
          <path d="M68 146 A12 12 0 1 0 82 168 A9 9 0 1 1 68 146 Z" fill="#FDE047" />
        </g>
      );
    case 'shield_thunder_aegis':
      return (
        <g>
          <polygon points="54,136 94,136 90,170 74,190 58,170" fill="#1E293B" stroke="#FACC15" strokeWidth="3.5" />
          <polygon points="76,144 66,160 75,160 71,178 84,158 75,158" fill="#FEF08A" />
        </g>
      );
    case 'shield_dragon_ruby':
      return (
        <g>
          <polygon points="52,134 74,126 96,134 90,172 74,192 58,172" fill="#BE123C" stroke="#FBBF24" strokeWidth="3.5" />
          <polygon points="74,144 84,158 74,174 64,158" fill="#FDE047" stroke="#9F1239" strokeWidth="2" />
        </g>
      );
    default:
      return null;
  }
}

function renderWeapon(weaponId: string) {
  switch (weaponId) {
    case 'weapon_leaf_bow':
      return (
        <g>
          <path d="M156 106 Q192 146 156 186" fill="none" stroke="#10B981" strokeWidth="6" strokeLinecap="round" />
          <line x1="156" y1="106" x2="156" y2="186" stroke="#A7F3D0" strokeWidth="2" />
          <line x1="148" y1="146" x2="198" y2="146" stroke="#047857" strokeWidth="3" />
          <polygon points="196,140 208,146 196,152" fill="#A7F3D0" />
        </g>
      );
    case 'weapon_rose_bow':
      return (
        <g>
          <path d="M156 102 Q198 146 156 190" fill="none" stroke="#F43F5E" strokeWidth="6.5" strokeLinecap="round" />
          <line x1="156" y1="102" x2="156" y2="190" stroke="#FDE047" strokeWidth="2" />
          <line x1="146" y1="146" x2="204" y2="146" stroke="#FBBF24" strokeWidth="3.5" />
          <polygon points="200,138 214,146 200,154" fill="#FB7185" stroke="#FEF08A" strokeWidth="1.5" />
        </g>
      );
    case 'weapon_magic_wand':
      return (
        <g>
          <line x1="158" y1="176" x2="182" y2="104" stroke="#A855F7" strokeWidth="6" strokeLinecap="round" />
          <polygon points="184,84 189,96 201,97 191,105 194,117 184,110 174,117 177,105 167,97 179,96" fill="#FDE047" stroke="#F59E0B" strokeWidth="1.8" />
        </g>
      );
    case 'weapon_octa_staff':
      return (
        <g>
          <line x1="156" y1="196" x2="184" y2="96" stroke="#7C3AED" strokeWidth="6.5" strokeLinecap="round" />
          <circle cx="186" cy="86" r="14" fill="none" stroke="#FBBF24" strokeWidth="2.5" />
          <polygon points="186,70 196,86 186,102 176,86" fill="#C084FC" stroke="#FEF08A" strokeWidth="2" />
        </g>
      );
    case 'weapon_butterfly_fan':
      return (
        <g>
          <path d="M162 152 L144 106 A48 48 0 0 1 206 130 Z" fill="#EC4899" stroke="#67E8F9" strokeWidth="2.5" />
          <path d="M162 152 L182 114" stroke="#FCE7F3" strokeWidth="2" />
          <path d="M162 152 L162 108" stroke="#FCE7F3" strokeWidth="2" />
        </g>
      );
    case 'weapon_thunder_hammer':
      return (
        <g>
          <line x1="156" y1="184" x2="182" y2="108" stroke="#78350F" strokeWidth="6.5" strokeLinecap="round" />
          <rect x="164" y="88" width="42" height="26" rx="5" transform="rotate(18 185 101)" fill="#F59E0B" stroke="#FEF08A" strokeWidth="2.5" />
          <polygon points="184,92 178,101 185,101 181,111 192,99 185,99" fill="#FEF08A" />
        </g>
      );
    case 'weapon_crystal_greatsword':
      return (
        <g>
          <line x1="156" y1="176" x2="164" y2="152" stroke="#0284C7" strokeWidth="6" />
          <rect x="150" y="148" width="28" height="6" rx="3" transform="rotate(18 164 151)" fill="#E0F2FE" />
          <polygon points="164,148 188,74 198,84 176,152" fill="#38BDF8" stroke="#E0F2FE" strokeWidth="2.5" />
        </g>
      );
    case 'weapon_dragon_spear':
      return (
        <g>
          <line x1="146" y1="212" x2="194" y2="78" stroke="#7C2D12" strokeWidth="6" strokeLinecap="round" />
          <polygon points="190,82 204,50 202,88" fill="#F97316" stroke="#FEF08A" strokeWidth="2" />
          <circle cx="192" cy="84" r="6" fill="#FDE047" />
        </g>
      );
    case 'weapon_sakura_katana':
      return (
        <g>
          <line x1="156" y1="174" x2="164" y2="152" stroke="#9D174D" strokeWidth="5.5" />
          <circle cx="164" cy="151" r="6" fill="#FDE047" stroke="#9D174D" strokeWidth="1.5" />
          <path d="M162 148 Q182 106 196 74 L200 84 Q186 116 170 152 Z" fill="#FBCFE8" stroke="#F472B6" strokeWidth="2.2" />
        </g>
      );
    case 'weapon_frost_blade':
      return (
        <g>
          <line x1="156" y1="176" x2="164" y2="152" stroke="#0369A1" strokeWidth="6" />
          <polygon points="150,148 178,154 164,144" fill="#BAE6FD" />
          <polygon points="162,148 190,66 200,76 174,152" fill="#7DD3FC" stroke="#E0F2FE" strokeWidth="2.5" />
          <circle cx="178" cy="112" r="4" fill="#FFFFFF" />
        </g>
      );
    case 'weapon_shadow_katana':
      return (
        <g>
          <line x1="156" y1="174" x2="164" y2="152" stroke="#1E1B4B" strokeWidth="5.5" />
          <rect x="152" y="148" width="24" height="5" rx="2" transform="rotate(18 164 150)" fill="#C084FC" />
          <path d="M162 148 Q184 102 200 68 L204 78 Q188 114 170 152 Z" fill="#3B0764" stroke="#A855F7" strokeWidth="2.4" />
        </g>
      );
    case 'weapon_phoenix_greatsword':
      return (
        <g>
          <line x1="156" y1="178" x2="164" y2="152" stroke="#991B1B" strokeWidth="6.5" />
          <polygon points="146,144 182,156 164,140" fill="#FDE047" stroke="#EA580C" strokeWidth="1.8" />
          <polygon points="162,148 194,58 206,70 176,152" fill="#F97316" stroke="#FEF08A" strokeWidth="2.5" />
          <line x1="169" y1="142" x2="194" y2="72" stroke="#FEF08A" strokeWidth="3" />
        </g>
      );
    case 'weapon_light_blade':
      return (
        <g>
          <line x1="156" y1="176" x2="164" y2="152" stroke="#F59E0B" strokeWidth="6" />
          <polygon points="150,148 178,154 164,144" fill="#38BDF8" />
          <polygon points="162,148 192,62 202,72 174,152" fill="#FACC15" stroke="#FEF9C3" strokeWidth="2.5" />
          <line x1="168" y1="144" x2="192" y2="76" stroke="#38BDF8" strokeWidth="2.5" />
        </g>
      );
    case 'weapon_wood_sword':
    default:
      return (
        <g>
          <line x1="156" y1="174" x2="164" y2="152" stroke="#78350F" strokeWidth="5.5" />
          <rect x="152" y="148" width="24" height="5" rx="2.5" transform="rotate(18 164 150)" fill="#FDE68A" />
          <polygon points="162,148 184,90 192,98 172,152" fill="#B45309" stroke="#FDE68A" strokeWidth="2" />
        </g>
      );
  }
}

export default function AnimeHero2DRig({
  wardrobe,
  action = 'idle',
  facing = 'right',
  className = '',
  showPedestal = false,
  compact = false,
}: AnimeHero2DRigProps) {
  const uid = useId().replace(/:/g, '');
  const gender = wardrobe?.gender === 'girl' ? 'girl' : 'boy';
  const outfitId =
    wardrobe?.outfitId || (gender === 'girl' ? 'outfit_girl_uniform' : 'outfit_boy_uniform');
  const hatId = wardrobe?.hatId || 'hat_none';
  const weaponId = wardrobe?.weaponId || 'weapon_wood_sword';
  const shieldId = wardrobe?.shieldId || 'shield_none';
  const auraId = wardrobe?.auraId || 'aura_none';
  const isGirl = gender === 'girl' || outfitId.includes('girl');

  const vfxColor = resolveHeroAuraColor(wardrobe);
  const outfitItem = getWardrobeItem(outfitId);
  const accentColor = outfitItem?.accent || '#FBBF24';
  const charStyle =
    OUTFIT_CHARACTER_STYLES[outfitId] ||
    (isGirl ? OUTFIT_CHARACTER_STYLES.outfit_girl_uniform : OUTFIT_CHARACTER_STYLES.outfit_boy_uniform);

  const bodyAnim =
    action === 'run'
      ? 'animeRunBob 0.36s ease-in-out infinite'
      : action === 'victory' || action === 'greet'
        ? 'animeVictoryHop 0.65s ease-in-out infinite'
        : action === 'hurt'
          ? 'animeHurtShake 0.4s ease-in-out 2'
          : 'animeIdleBob 2.2s ease-in-out infinite';

  const weaponAnim =
    action === 'attack' || action === 'ultimate'
      ? 'animeWeaponSwing 0.48s cubic-bezier(0.22, 1, 0.36, 1) forwards'
      : 'animeWeaponIdle 2.2s ease-in-out infinite';

  const isAttacking = action === 'attack' || action === 'ultimate';
  const hairMain = charStyle.hairColor;
  const hairHighlight = charStyle.hairHighlight;
  const eyeColor = charStyle.eyeColor;

  return (
    <div
      className={cn(
        'relative inline-flex select-none items-center justify-center',
        compact ? 'h-full w-full' : 'h-full w-full max-w-[280px]',
        className
      )}
    >
      <style>{RIG_CSS}</style>
      <svg
        viewBox="0 0 240 280"
        className="h-full w-full overflow-visible drop-shadow-[0_10px_18px_rgba(15,23,42,0.45)]"
        style={{
          transform: facing === 'left' ? 'scaleX(-1)' : undefined,
        }}
      >
        <defs>
          <linearGradient id={`${uid}-fire`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FDE047" />
            <stop offset="55%" stopColor="#F97316" />
            <stop offset="100%" stopColor="#E11D48" />
          </linearGradient>
          <radialGradient id={`${uid}-pedestal`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={vfxColor} stopOpacity="0.65" />
            <stop offset="100%" stopColor={vfxColor} stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`${uid}-iris`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0F172A" />
            <stop offset="55%" stopColor={eyeColor} />
            <stop offset="100%" stopColor="#E0F2FE" />
          </linearGradient>
        </defs>

        {showPedestal && (
          <g>
            <ellipse cx="120" cy="248" rx="78" ry="18" fill={`url(#${uid}-pedestal)`} />
            <ellipse
              cx="120"
              cy="248"
              rx="66"
              ry="13"
              fill="#0F172A"
              fillOpacity="0.72"
              stroke={vfxColor}
              strokeWidth="2.5"
            />
          </g>
        )}

        <g style={{ transformOrigin: '120px 236px', animation: bodyAnim }}>
          {/* 1. Back Aura Layer */}
          {renderBackAura(auraId, uid, vfxColor)}

          {/* 2. Cape Layer */}
          {renderCape(outfitId)}

          {/* 3. Back Hair Layer (Distinct by Outfit Character Style) */}
          {charStyle.hairVariant === 'twin' ? (
            <g fill={hairMain} stroke="#0F172A" strokeWidth="2.2">
              <path d="M74 84 C54 114, 50 156, 66 184 C78 164, 80 128, 82 96 Z" />
              <path d="M166 84 C186 114, 190 156, 174 184 C162 164, 160 128, 158 96 Z" />
            </g>
          ) : charStyle.hairVariant === 'ponytail' ? (
            <path
              d="M150 74 C184 74, 194 128, 172 172 C158 148, 158 112, 146 92 Z"
              fill={hairMain}
              stroke="#0F172A"
              strokeWidth="2.2"
            />
          ) : isGirl ? (
            <path
              d="M72 86 C64 134, 62 174, 78 192 L162 192 C178 174, 176 134, 168 86 Z"
              fill={hairMain}
              stroke="#1E1B4B"
              strokeWidth="2.5"
            />
          ) : (
            <path
              d="M74 82 L66 108 L82 104 L158 104 L174 108 L166 82 Z"
              fill={hairMain}
              stroke="#0F172A"
              strokeWidth="2"
            />
          )}

          {/* 4. Legs Group */}
          <g>
            <g
              style={{
                transformOrigin: '108px 186px',
                animation: action === 'run' ? 'animeLegRunL 0.34s linear infinite' : undefined,
              }}
            >
              <rect x="100" y="184" width="14" height="42" rx="6" fill={isGirl ? '#FFFFFF' : '#1E293B'} stroke="#0F172A" strokeWidth="2.5" />
              <path d="M96 222 L116 222 L118 236 L94 236 Z" fill={accentColor} stroke="#0F172A" strokeWidth="2" />
            </g>
            <g
              style={{
                transformOrigin: '132px 186px',
                animation: action === 'run' ? 'animeLegRunR 0.34s linear infinite' : undefined,
              }}
            >
              <rect x="126" y="184" width="14" height="42" rx="6" fill={isGirl ? '#FFFFFF' : '#1E293B'} stroke="#0F172A" strokeWidth="2.5" />
              <path d="M124 222 L144 222 L146 236 L122 236 Z" fill={accentColor} stroke="#0F172A" strokeWidth="2" />
            </g>
          </g>

          {/* 5. Left Arm + Left-Hand Shield */}
          <g>
            <path
              d="M96 130 L78 164"
              stroke="#FDE68A"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <path
              d="M96 130 L78 164"
              stroke="#FFE4C4"
              strokeWidth="9"
              strokeLinecap="round"
            />
            <circle cx="77" cy="166" r="6" fill="#FFE4C4" stroke="#9A3412" strokeWidth="1.5" />
            {renderShield(shieldId)}
          </g>

          {/* 6. Torso Group (16 Distinct Outfits) */}
          {renderOutfitTorso(outfitId, isGirl)}

          {/* 7. Head Group + Anime Eyes + 12 Distinct Hats */}
          <g>
            {/* Neck */}
            <rect x="113" y="114" width="14" height="14" rx="4" fill="#FDBA74" />
            {/* Soft V-Chin Anime Face */}
            <path
              d="M80 86 C80 54, 160 54, 160 86 C160 112, 138 126, 120 128 C102 126, 80 112, 80 86 Z"
              fill="#FFEDD5"
              stroke="#9A3412"
              strokeWidth="2.1"
            />
            {/* Rosy Cheeks */}
            <ellipse cx="93" cy="102" rx="6.5" ry="3.2" fill="#FB7185" opacity="0.45" />
            <ellipse cx="147" cy="102" rx="6.5" ry="3.2" fill="#FB7185" opacity="0.45" />

            {/* Sparkling 2-Layer Anime Eyes + Curved Lashes */}
            {action === 'hurt' ? (
              <g stroke="#1E293B" strokeWidth="3" fill="none" strokeLinecap="round">
                <path d="M95 88 L106 94 L95 100" />
                <path d="M145 88 L134 94 L145 100" />
              </g>
            ) : (
              <g style={{ transformOrigin: '120px 92px', animation: 'animeEyeBlink 4.2s infinite' }}>
                {/* Curved Upper Lashes */}
                <path d="M93 84 Q103 78 113 85" fill="none" stroke="#0F172A" strokeWidth="2.8" strokeLinecap="round" />
                <path d="M127 85 Q137 78 147 84" fill="none" stroke="#0F172A" strokeWidth="2.8" strokeLinecap="round" />
                {/* Left Eye */}
                <ellipse cx="103" cy="93" rx="8" ry="10" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.4" />
                <ellipse cx="103" cy="94" rx="6.2" ry="7.6" fill={`url(#${uid}-iris)`} />
                <circle cx="100" cy="89" r="3" fill="#FFFFFF" />
                <circle cx="106" cy="97.5" r="1.5" fill="#FFFFFF" />
                {/* Right Eye */}
                <ellipse cx="137" cy="93" rx="8" ry="10" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.4" />
                <ellipse cx="137" cy="94" rx="6.2" ry="7.6" fill={`url(#${uid}-iris)`} />
                <circle cx="134" cy="89" r="3" fill="#FFFFFF" />
                <circle cx="140" cy="97.5" r="1.5" fill="#FFFFFF" />
                {/* Determined Brows on Attack */}
                {isAttacking && (
                  <g stroke="#0F172A" strokeWidth="2.6" strokeLinecap="round">
                    <line x1="94" y1="78" x2="111" y2="83" />
                    <line x1="146" y1="78" x2="129" y2="83" />
                  </g>
                )}
              </g>
            )}

            {/* Mouth */}
            {action === 'hurt' ? (
              <circle cx="120" cy="110" r="4" fill="#E11D48" />
            ) : isAttacking ? (
              <path d="M113 108 Q120 115 127 108 Z" fill="#E11D48" stroke="#881337" strokeWidth="1.5" />
            ) : (
              <path d="M113 107 Q120 114 127 107" fill="none" stroke="#9A3412" strokeWidth="2.3" strokeLinecap="round" />
            )}

            {/* Front Hair / Bangs */}
            {isGirl ? (
              <path
                d="M76 86 C76 46, 164 46, 164 86 C152 68, 140 76, 134 62 C126 78, 114 78, 106 62 C100 76, 88 68, 76 86 Z"
                fill={hairMain}
                stroke="#1E1B4B"
                strokeWidth="2.2"
              />
            ) : (
              <path
                d="M76 84 C76 46, 164 46, 164 84 L152 64 L138 78 L124 56 L110 78 L94 62 Z"
                fill={hairMain}
                stroke="#0F172A"
                strokeWidth="2.2"
              />
            )}
            <path d="M92 58 Q120 50 148 58" fill="none" stroke={hairHighlight} strokeWidth="3" strokeLinecap="round" opacity="0.65" />

            {/* 12 Distinct 2D Anime Hats */}
            {renderHat(hatId)}
          </g>

          {/* 8. Weapon Arm Group (10 Detailed Weapons + Swing Arc) */}
          <g style={{ transformOrigin: '144px 132px', animation: weaponAnim }}>
            <path d="M144 132 L158 164" stroke="#FFE4C4" strokeWidth="9" strokeLinecap="round" />
            <circle cx="159" cy="165" r="6" fill="#FFE4C4" stroke="#9A3412" strokeWidth="1.5" />
            {renderWeapon(weaponId)}
          </g>

          {/* 9. Slash Arc VFX on Attack/Ultimate */}
          {isAttacking && (
            <path
              d="M150 68 Q226 130 162 206"
              fill="none"
              stroke={vfxColor}
              strokeWidth={action === 'ultimate' ? 12 : 8}
              strokeLinecap="round"
              style={{ transformOrigin: '144px 136px', animation: 'animeSlashArc 0.48s ease-out forwards' }}
            />
          )}
        </g>
      </svg>
    </div>
  );
}
