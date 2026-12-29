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
  0%, 100% { transform: translateY(0px) scaleY(1) rotate(0deg); }
  25% { transform: translateY(-3px) scaleY(1.016) rotate(-0.8deg); }
  50% { transform: translateY(-6px) scaleY(1.024) rotate(0deg); }
  75% { transform: translateY(-3px) scaleY(1.012) rotate(0.8deg); }
}
@keyframes animeAuraPulse {
  0%, 100% { opacity: 0.72; transform: scale(0.97); }
  50% { opacity: 1; transform: scale(1.04); }
}
@keyframes animeRunBob {
  0%, 100% { transform: translateY(0px) rotate(-3deg) scaleX(1); }
  25% { transform: translateY(-6px) rotate(3deg) scaleX(1.015); }
  50% { transform: translateY(0px) rotate(4deg) scaleX(1); }
  75% { transform: translateY(-6px) rotate(-2deg) scaleX(0.985); }
}
@keyframes animeSparkFloat {
  0% { transform: translateY(18px) scale(0.7); opacity: 0; }
  35% { opacity: 1; }
  100% { transform: translateY(-44px) scale(1.1); opacity: 0; }
}
@keyframes animeBoltFlash {
  0%, 100% { opacity: 0.25; }
  20%, 45% { opacity: 1; }
  65% { opacity: 0.35; }
  80% { opacity: 0.95; }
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
  0%, 100% { transform: rotate(-5deg); }
  50% { transform: rotate(5deg); }
}
@keyframes animeWeaponSwing {
  0% { transform: rotate(-65deg); }
  45% { transform: rotate(85deg); }
  100% { transform: rotate(-8deg); }
}
@keyframes animeSlashArc {
  0% { opacity: 0; transform: scale(0.7) rotate(-25deg); }
  35% { opacity: 0.95; transform: scale(1.08) rotate(8deg); }
  100% { opacity: 0; transform: scale(1.22) rotate(24deg); }
}
@keyframes animeWingFlapL {
  0%, 100% { transform: rotate(0deg) scaleX(1); }
  50% { transform: rotate(-12deg) scaleX(0.88); }
}
@keyframes animeWingFlapR {
  0%, 100% { transform: rotate(0deg) scaleX(1); }
  50% { transform: rotate(12deg) scaleX(0.88); }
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

interface CharacterVisualStyle {
  hairColor: string;
  hairHighlight: string;
  eyeColor: string;
  visionColor: string;
  hairVariant: 'spiky' | 'swept' | 'parted' | 'crown' | 'twin' | 'ponytail' | 'wave' | 'regal';
}

const OUTFIT_CHARACTER_STYLES: Record<string, CharacterVisualStyle> = {
  // 8 Boy Designs (Genshin Traveler / Knight / Mage / Archon styles)
  outfit_boy_uniform: { hairColor: '#B45309', hairHighlight: '#FDE68A', eyeColor: '#D97706', visionColor: '#38BDF8', hairVariant: 'spiky' },
  outfit_boy_neon_jacket: { hairColor: '#0F766E', hairHighlight: '#5EEAD4', eyeColor: '#06B6D4', visionColor: '#10B981', hairVariant: 'swept' },
  outfit_boy_soccer_math: { hairColor: '#1E293B', hairHighlight: '#64748B', eyeColor: '#10B981', visionColor: '#10B981', hairVariant: 'spiky' },
  outfit_boy_silver_armor: { hairColor: '#CBD5E1', hairHighlight: '#FFFFFF', eyeColor: '#38BDF8', visionColor: '#38BDF8', hairVariant: 'parted' },
  outfit_boy_night_mage: { hairColor: '#312E81', hairHighlight: '#818CF8', eyeColor: '#A855F7', visionColor: '#A855F7', hairVariant: 'swept' },
  outfit_boy_thunder_warrior: { hairColor: '#CA8A04', hairHighlight: '#FEF08A', eyeColor: '#F59E0B', visionColor: '#FACC15', hairVariant: 'spiky' },
  outfit_boy_galaxy_prince: { hairColor: '#4C1D95', hairHighlight: '#C084FC', eyeColor: '#FBBF24', visionColor: '#A855F7', hairVariant: 'crown' },
  outfit_boy_fire_dragon: { hairColor: '#991B1B', hairHighlight: '#FB7185', eyeColor: '#F97316', visionColor: '#F43F5E', hairVariant: 'crown' },
  // 8 Girl Designs
  outfit_girl_uniform: { hairColor: '#D97706', hairHighlight: '#FEF08A', eyeColor: '#F59E0B', visionColor: '#38BDF8', hairVariant: 'twin' },
  outfit_girl_morning_star: { hairColor: '#B45309', hairHighlight: '#FDE047', eyeColor: '#F43F5E', visionColor: '#FBBF24', hairVariant: 'ponytail' },
  outfit_girl_sporty: { hairColor: '#0F766E', hairHighlight: '#5EEAD4', eyeColor: '#14B8A6', visionColor: '#10B981', hairVariant: 'ponytail' },
  outfit_girl_ruby_warrior: { hairColor: '#9F1239', hairHighlight: '#FDA4AF', eyeColor: '#E11D48', visionColor: '#F43F5E', hairVariant: 'wave' },
  outfit_girl_moon_mage: { hairColor: '#4338CA', hairHighlight: '#C7D2FE', eyeColor: '#8B5CF6', visionColor: '#A855F7', hairVariant: 'wave' },
  outfit_girl_jade_mermaid: { hairColor: '#047857', hairHighlight: '#67E8F9', eyeColor: '#10B981', visionColor: '#38BDF8', hairVariant: 'wave' },
  outfit_girl_starlight_princess: { hairColor: '#7E22CE', hairHighlight: '#FDE047', eyeColor: '#A855F7', visionColor: '#C084FC', hairVariant: 'regal' },
  outfit_girl_phoenix_queen: { hairColor: '#C2410C', hairHighlight: '#FDE047', eyeColor: '#EA580C', visionColor: '#F97316', hairVariant: 'regal' },
};

function renderWings(wingId: string, uid: string) {
  if (!wingId || wingId === 'wing_none') return null;

  if (wingId === 'wing_celestia_angel') {
    return (
      <g>
        <g style={{ transformOrigin: '114px 132px', animation: 'animeWingFlapL 1.55s ease-in-out infinite' }}>
          {/* Outer Primary Plumes */}
          <path
            d="M114 134 C82 78, 22 46, 4 86 C20 104, 38 112, 16 132 C42 142, 62 138, 36 160 C64 166, 94 152, 114 142 Z"
            fill="#F8FAFC"
            stroke="#D3BC8E"
            strokeWidth="2.4"
          />
          {/* Mid Celestial Gold Feathers */}
          <path
            d="M108 136 C80 96, 36 78, 22 100 C44 114, 60 120, 46 136 C70 144, 92 142, 108 138 Z"
            fill="#E0F2FE"
            stroke="#BAE6FD"
            strokeWidth="1.8"
          />
          <path d="M96 134 C72 108, 42 96, 20 106" stroke="#D3BC8E" strokeWidth="2.2" fill="none" />
          <path d="M98 142 C72 132, 48 130, 32 142" stroke="#93C5FD" strokeWidth="1.8" fill="none" />
        </g>
        <g style={{ transformOrigin: '146px 132px', animation: 'animeWingFlapR 1.55s ease-in-out infinite' }}>
          <path
            d="M146 134 C178 78, 238 46, 256 86 C240 104, 222 112, 244 132 C218 142, 198 138, 224 160 C196 166, 166 152, 146 142 Z"
            fill="#F8FAFC"
            stroke="#D3BC8E"
            strokeWidth="2.4"
          />
          <path
            d="M152 136 C180 96, 224 78, 238 100 C216 114, 200 120, 214 136 C190 144, 168 142, 152 138 Z"
            fill="#E0F2FE"
            stroke="#BAE6FD"
            strokeWidth="1.8"
          />
          <path d="M164 134 C188 108, 218 96, 240 106" stroke="#D3BC8E" strokeWidth="2.2" fill="none" />
          <path d="M162 142 C188 132, 212 130, 228 142" stroke="#93C5FD" strokeWidth="1.8" fill="none" />
        </g>
      </g>
    );
  }

  if (wingId === 'wing_starlight_butterfly') {
    return (
      <g>
        <g style={{ transformOrigin: '116px 134px', animation: 'animeWingFlapL 1.35s ease-in-out infinite' }}>
          <path
            d="M116 134 C72 64, 10 66, 16 116 C24 142, 66 144, 110 140 Z"
            fill="#F472B6"
            fillOpacity="0.82"
            stroke="#FDE68A"
            strokeWidth="2.4"
          />
          <path
            d="M104 132 C74 88, 34 88, 34 116 C40 128, 70 132, 100 134 Z"
            fill="#FDF2F8"
            fillOpacity="0.45"
          />
          <circle cx="52" cy="108" r="8" fill="#67E8F9" fillOpacity="0.85" stroke="#FFFFFF" strokeWidth="1.6" />
          <path
            d="M112 142 C66 144, 28 170, 44 198 C64 210, 96 180, 114 152 Z"
            fill="#38BDF8"
            fillOpacity="0.84"
            stroke="#E0F2FE"
            strokeWidth="2.2"
          />
          <circle cx="64" cy="176" r="5.5" fill="#FEF08A" />
        </g>
        <g style={{ transformOrigin: '144px 134px', animation: 'animeWingFlapR 1.35s ease-in-out infinite' }}>
          <path
            d="M144 134 C188 64, 250 66, 244 116 C236 142, 194 144, 150 140 Z"
            fill="#F472B6"
            fillOpacity="0.82"
            stroke="#FDE68A"
            strokeWidth="2.4"
          />
          <path
            d="M156 132 C186 88, 226 88, 226 116 C220 128, 190 132, 160 134 Z"
            fill="#FDF2F8"
            fillOpacity="0.45"
          />
          <circle cx="208" cy="108" r="8" fill="#67E8F9" fillOpacity="0.85" stroke="#FFFFFF" strokeWidth="1.6" />
          <path
            d="M148 142 C194 144, 232 170, 216 198 C196 210, 164 180, 146 152 Z"
            fill="#38BDF8"
            fillOpacity="0.84"
            stroke="#E0F2FE"
            strokeWidth="2.2"
          />
          <circle cx="196" cy="176" r="5.5" fill="#FEF08A" />
        </g>
      </g>
    );
  }

  if (wingId === 'wing_phoenix_flame') {
    return (
      <g>
        <g style={{ transformOrigin: '114px 134px', animation: 'animeWingFlapL 1.1s ease-in-out infinite' }}>
          <path
            d="M114 136 C78 74, 12 48, 4 94 C30 106, 14 132, 26 154 C52 152, 38 176, 62 186 C86 172, 102 156, 114 144 Z"
            fill={`url(#${uid}-fire)`}
            stroke="#FEF08A"
            strokeWidth="2.4"
          />
          <path
            d="M106 138 C80 100, 42 86, 26 106 C48 118, 60 128, 48 148 C72 150, 92 146, 106 140 Z"
            fill="#FDE047"
            fillOpacity="0.72"
          />
          <circle cx="26" cy="76" r="3.5" fill="#FEF08A" />
          <circle cx="46" cy="186" r="3" fill="#F97316" />
        </g>
        <g style={{ transformOrigin: '146px 134px', animation: 'animeWingFlapR 1.1s ease-in-out infinite' }}>
          <path
            d="M146 136 C182 74, 248 48, 256 94 C230 106, 246 132, 234 154 C208 152, 222 176, 198 186 C174 172, 158 156, 146 144 Z"
            fill={`url(#${uid}-fire)`}
            stroke="#FEF08A"
            strokeWidth="2.4"
          />
          <path
            d="M154 138 C180 100, 218 86, 234 106 C212 118, 200 128, 212 148 C188 150, 168 146, 154 140 Z"
            fill="#FDE047"
            fillOpacity="0.72"
          />
          <circle cx="234" cy="76" r="3.5" fill="#FEF08A" />
          <circle cx="214" cy="186" r="3" fill="#F97316" />
        </g>
      </g>
    );
  }

  if (wingId === 'wing_frost_crystal') {
    return (
      <g>
        <g style={{ transformOrigin: '114px 134px', animation: 'animeWingFlapL 1.45s ease-in-out infinite' }}>
          <polygon points="114,134 22,74 44,122 14,142 64,158 114,144" fill="#38BDF8" fillOpacity="0.82" stroke="#E0F2FE" strokeWidth="2.4" />
          <polygon points="106,136 46,96 58,126 36,144 76,152" fill="#BAE6FD" fillOpacity="0.88" stroke="#FFFFFF" strokeWidth="1.6" />
          <circle cx="38" cy="100" r="4" fill="#FFFFFF" />
        </g>
        <g style={{ transformOrigin: '146px 134px', animation: 'animeWingFlapR 1.45s ease-in-out infinite' }}>
          <polygon points="146,134 238,74 216,122 246,142 196,158 146,144" fill="#38BDF8" fillOpacity="0.82" stroke="#E0F2FE" strokeWidth="2.4" />
          <polygon points="154,136 214,96 202,126 224,144 184,152" fill="#BAE6FD" fillOpacity="0.88" stroke="#FFFFFF" strokeWidth="1.6" />
          <circle cx="222" cy="100" r="4" fill="#FFFFFF" />
        </g>
      </g>
    );
  }

  if (wingId === 'wing_electro_thunder') {
    return (
      <g>
        <g style={{ transformOrigin: '114px 134px', animation: 'animeWingFlapL 1.15s ease-in-out infinite' }}>
          <path d="M114 134 L18 68 L48 112 L10 138 L52 152 L28 184 L114 146 Z" fill="#7C3AED" fillOpacity="0.86" stroke="#FACC15" strokeWidth="2.4" />
          <polyline points="104,136 62,108 72,126 32,128" fill="none" stroke="#FEF08A" strokeWidth="2.8" strokeLinecap="round" style={{ animation: 'animeBoltFlash 1.1s infinite' }} />
        </g>
        <g style={{ transformOrigin: '146px 134px', animation: 'animeWingFlapR 1.15s ease-in-out infinite' }}>
          <path d="M146 134 L242 68 L212 112 L250 138 L208 152 L232 184 L146 146 Z" fill="#7C3AED" fillOpacity="0.86" stroke="#FACC15" strokeWidth="2.4" />
          <polyline points="156,136 198,108 188,126 228,128" fill="none" stroke="#FEF08A" strokeWidth="2.8" strokeLinecap="round" style={{ animation: 'animeBoltFlash 1.1s infinite' }} />
        </g>
      </g>
    );
  }

  if (wingId === 'wing_galaxy_nebula') {
    return (
      <g>
        <g style={{ transformOrigin: '114px 134px', animation: 'animeWingFlapL 1.6s ease-in-out infinite' }}>
          <path d="M114 134 C72 62, 10 56, 8 106 C26 128, 12 154, 42 182 C72 186, 98 162, 114 146 Z" fill="#4F46E5" fillOpacity="0.88" stroke="#F472B6" strokeWidth="2.4" />
          <path d="M106 136 C74 92, 34 86, 26 116 C42 136, 72 152, 106 142 Z" fill="#A855F7" fillOpacity="0.72" />
          <circle cx="44" cy="104" r="3.5" fill="#FEF08A" />
          <circle cx="62" cy="138" r="2.8" fill="#67E8F9" />
          <circle cx="38" cy="156" r="3" fill="#FBCFE8" />
        </g>
        <g style={{ transformOrigin: '146px 134px', animation: 'animeWingFlapR 1.6s ease-in-out infinite' }}>
          <path d="M146 134 C188 62, 250 56, 252 106 C234 128, 248 154, 218 182 C188 186, 162 162, 146 146 Z" fill="#4F46E5" fillOpacity="0.88" stroke="#F472B6" strokeWidth="2.4" />
          <path d="M154 136 C186 92, 226 86, 234 116 C218 136, 188 152, 154 142 Z" fill="#A855F7" fillOpacity="0.72" />
          <circle cx="216" cy="104" r="3.5" fill="#FEF08A" />
          <circle cx="198" cy="138" r="2.8" fill="#67E8F9" />
          <circle cx="222" cy="156" r="3" fill="#FBCFE8" />
        </g>
      </g>
    );
  }

  if (wingId === 'wing_sakura_blossom') {
    return (
      <g>
        <g style={{ transformOrigin: '114px 134px', animation: 'animeWingFlapL 1.5s ease-in-out infinite' }}>
          <path d="M114 134 C76 72, 16 62, 10 108 C30 124, 24 152, 52 174 C80 176, 100 156, 114 144 Z" fill="#F472B6" fillOpacity="0.86" stroke="#FDF2F8" strokeWidth="2.4" />
          <ellipse cx="52" cy="108" rx="16" ry="9" transform="rotate(-24 52 108)" fill="#FBCFE8" />
          <ellipse cx="74" cy="144" rx="14" ry="8" transform="rotate(18 74 144)" fill="#FCE7F3" />
        </g>
        <g style={{ transformOrigin: '146px 134px', animation: 'animeWingFlapR 1.5s ease-in-out infinite' }}>
          <path d="M146 134 C184 72, 244 62, 250 108 C230 124, 236 152, 208 174 C180 176, 160 156, 146 144 Z" fill="#F472B6" fillOpacity="0.86" stroke="#FDF2F8" strokeWidth="2.4" />
          <ellipse cx="208" cy="108" rx="16" ry="9" transform="rotate(24 208 108)" fill="#FBCFE8" />
          <ellipse cx="186" cy="144" rx="14" ry="8" transform="rotate(-18 186 144)" fill="#FCE7F3" />
        </g>
      </g>
    );
  }

  if (wingId === 'wing_emerald_seraph') {
    return (
      <g>
        <g style={{ transformOrigin: '114px 134px', animation: 'animeWingFlapL 1.4s ease-in-out infinite' }}>
          <path d="M114 134 C78 68, 16 50, 6 94 C28 110, 14 138, 36 164 C68 172, 96 156, 114 144 Z" fill="#10B981" fillOpacity="0.88" stroke="#FDE047" strokeWidth="2.4" />
          <path d="M104 136 C74 98, 36 86, 26 112 C48 124, 72 142, 104 140 Z" fill="#A7F3D0" fillOpacity="0.72" />
        </g>
        <g style={{ transformOrigin: '146px 134px', animation: 'animeWingFlapR 1.4s ease-in-out infinite' }}>
          <path d="M146 134 C182 68, 244 50, 254 94 C232 110, 246 138, 224 164 C192 172, 164 156, 146 144 Z" fill="#10B981" fillOpacity="0.88" stroke="#FDE047" strokeWidth="2.4" />
          <path d="M156 136 C186 98, 224 86, 234 112 C212 124, 188 142, 156 140 Z" fill="#A7F3D0" fillOpacity="0.72" />
        </g>
      </g>
    );
  }

  if (wingId === 'wing_dragon_lord') {
    return (
      <g>
        <g style={{ transformOrigin: '114px 134px', animation: 'animeWingFlapL 1.25s ease-in-out infinite' }}>
          <path d="M114 134 L12 58 L38 112 L8 148 L52 162 L32 192 L82 166 L114 148 Z" fill="#B91C1C" fillOpacity="0.92" stroke="#FACC15" strokeWidth="2.8" />
          <line x1="110" y1="136" x2="26" y2="74" stroke="#FDE047" strokeWidth="2.4" />
          <line x1="108" y1="142" x2="26" y2="146" stroke="#FDE047" strokeWidth="2" />
        </g>
        <g style={{ transformOrigin: '146px 134px', animation: 'animeWingFlapR 1.25s ease-in-out infinite' }}>
          <path d="M146 134 L248 58 L222 112 L252 148 L208 162 L228 192 L178 166 L146 148 Z" fill="#B91C1C" fillOpacity="0.92" stroke="#FACC15" strokeWidth="2.8" />
          <line x1="150" y1="136" x2="234" y2="74" stroke="#FDE047" strokeWidth="2.4" />
          <line x1="152" y1="142" x2="234" y2="146" stroke="#FDE047" strokeWidth="2" />
        </g>
      </g>
    );
  }

  if (wingId === 'wing_eclipse_shadow') {
    return (
      <g>
        <g style={{ transformOrigin: '114px 134px', animation: 'animeWingFlapL 1.3s ease-in-out infinite' }}>
          <path d="M114 134 C72 60, 14 48, 6 98 C28 116, 10 148, 36 184 C68 184, 96 162, 114 146 Z" fill="#1E1B4B" fillOpacity="0.94" stroke="#F43F5E" strokeWidth="2.6" />
          <path d="M104 136 C74 96, 36 84, 24 114 C46 130, 74 148, 104 142 Z" fill="#7C3AED" fillOpacity="0.58" />
          <circle cx="38" cy="112" r="5" fill="#F43F5E" />
        </g>
        <g style={{ transformOrigin: '146px 134px', animation: 'animeWingFlapR 1.3s ease-in-out infinite' }}>
          <path d="M146 134 C188 60, 246 48, 254 98 C232 116, 250 148, 224 184 C192 184, 164 162, 146 146 Z" fill="#1E1B4B" fillOpacity="0.94" stroke="#F43F5E" strokeWidth="2.6" />
          <path d="M156 136 C186 96, 224 84, 236 114 C214 130, 186 148, 156 142 Z" fill="#7C3AED" fillOpacity="0.58" />
          <circle cx="222" cy="112" r="5" fill="#F43F5E" />
        </g>
      </g>
    );
  }

  return null;
}

function renderBackAura(auraId: string, uid: string, vfxColor: string) {
  if (!auraId || auraId === 'aura_none') return null;

  if (auraId === 'aura_sakura_petals') {
    return (
      <g>
        <g style={{ transformOrigin: '130px 158px', animation: 'animeAuraPulse 2.8s ease-in-out infinite' }}>
          <circle cx="130" cy="158" r="102" fill="none" stroke="#F472B6" strokeWidth="2.2" strokeDasharray="8 8" opacity="0.72" />
          <circle cx="130" cy="158" r="84" fill="none" stroke="#FBCFE8" strokeWidth="1.4" opacity="0.55" />
        </g>
        <g style={{ transformOrigin: '130px 158px', animation: 'animeOrbitSpin 9s linear infinite' }}>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, idx) => (
            <g key={deg} transform={`rotate(${deg} 130 158)`}>
              <ellipse
                cx="130"
                cy={idx % 2 === 0 ? 52 : 66}
                rx={idx % 2 === 0 ? 11 : 8}
                ry={idx % 2 === 0 ? 6 : 4.5}
                transform={`rotate(${idx * 18} 130 ${idx % 2 === 0 ? 52 : 66})`}
                fill={idx % 2 === 0 ? '#F472B6' : '#FBCFE8'}
                stroke="#FDF2F8"
                strokeWidth="1.2"
              />
            </g>
          ))}
        </g>
      </g>
    );
  }

  if (auraId === 'aura_frost_crystal') {
    return (
      <g>
        <g style={{ transformOrigin: '130px 158px', animation: 'animeOrbitSpin 11s linear infinite' }}>
          <circle cx="130" cy="158" r="102" fill="none" stroke="#38BDF8" strokeWidth="2.4" strokeDasharray="12 6" opacity="0.82" />
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <g key={deg} transform={`rotate(${deg} 130 158)`}>
              <polygon points="130,44 139,60 130,76 121,60" fill="#BAE6FD" stroke="#E0F2FE" strokeWidth="1.8" />
              <line x1="130" y1="48" x2="130" y2="72" stroke="#0284C7" strokeWidth="1.4" />
            </g>
          ))}
        </g>
        <g style={{ transformOrigin: '130px 158px', animation: 'animeOrbitSpin 16s linear infinite reverse' }}>
          <polygon
            points="130,68 208,113 208,203 130,248 52,203 52,113"
            fill="none"
            stroke="#67E8F9"
            strokeWidth="1.8"
            opacity="0.65"
          />
        </g>
      </g>
    );
  }

  if (auraId === 'aura_electro_storm') {
    return (
      <g>
        <g style={{ transformOrigin: '130px 158px', animation: 'animeOrbitSpin 4.8s linear infinite' }}>
          <circle cx="130" cy="158" r="100" fill="none" stroke="#C084FC" strokeWidth="3" strokeDasharray="18 8" opacity="0.9" />
          <polyline points="38,88 54,108 42,118 62,140" fill="none" stroke="#FDE047" strokeWidth="3.2" strokeLinecap="round" />
          <polyline points="222,88 206,108 218,118 198,140" fill="none" stroke="#E879F9" strokeWidth="3.2" strokeLinecap="round" />
          <polyline points="118,48 134,64 124,72 142,88" fill="none" stroke="#FACC15" strokeWidth="2.8" strokeLinecap="round" />
        </g>
        <g style={{ transformOrigin: '130px 158px', animation: 'animeOrbitSpin 7.5s linear infinite reverse' }}>
          <ellipse cx="130" cy="158" rx="108" ry="52" transform="rotate(-22 130 158)" fill="none" stroke="#A855F7" strokeWidth="2.2" opacity="0.8" />
        </g>
        <ellipse cx="130" cy="284" rx="86" ry="15" fill="none" stroke="#FACC15" strokeWidth="2.4" opacity="0.8" />
      </g>
    );
  }

  if (auraId === 'aura_fire_dragon') {
    return (
      <g>
        <g style={{ transformOrigin: '130px 158px', animation: 'animeOrbitSpin 6.5s linear infinite' }}>
          <circle cx="130" cy="158" r="102" fill="none" stroke={`url(#${uid}-fire)`} strokeWidth="3.4" strokeDasharray="22 10" opacity="0.9" />
          {[0, 90, 180, 270].map((deg) => (
            <g key={deg} transform={`rotate(${deg} 130 158)`}>
              <path
                d="M130 44 C140 54, 140 66, 130 72 C120 66, 120 54, 130 44 Z"
                fill={`url(#${uid}-fire)`}
                stroke="#FEF08A"
                strokeWidth="1.6"
              />
            </g>
          ))}
        </g>
        <g style={{ transformOrigin: '130px 158px', animation: 'animeOrbitSpin 9s linear infinite reverse' }}>
          <circle cx="130" cy="158" r="82" fill="none" stroke="#FDE047" strokeWidth="1.8" strokeDasharray="6 10" opacity="0.72" />
        </g>
        <ellipse cx="130" cy="284" rx="88" ry="16" fill="none" stroke="#F97316" strokeWidth="2.8" opacity="0.85" />
      </g>
    );
  }

  if (auraId === 'aura_celestia_runes') {
    return (
      <g>
        <g style={{ transformOrigin: '130px 158px', animation: 'animeOrbitSpin 10s linear infinite' }}>
          <circle cx="130" cy="158" r="106" fill="none" stroke="#D3BC8E" strokeWidth="2.6" strokeDasharray="14 6" opacity="0.92" />
          <polygon points="130,52 222,210 38,210" fill="none" stroke="#FEF08A" strokeWidth="1.8" opacity="0.75" />
          <polygon points="130,264 222,106 38,106" fill="none" stroke="#D3BC8E" strokeWidth="1.8" opacity="0.75" />
        </g>
        <g style={{ transformOrigin: '130px 158px', animation: 'animeOrbitSpin 7s linear infinite reverse' }}>
          <circle cx="130" cy="158" r="82" fill="none" stroke="#FBBF24" strokeWidth="2" strokeDasharray="4 8" opacity="0.85" />
          {[0, 90, 180, 270].map((deg) => (
            <polygon
              key={deg}
              transform={`rotate(${deg} 130 158)`}
              points="130,68 134,76 142,78 135,83 137,91 130,86 123,91 125,83 118,78 126,76"
              fill="#FEF08A"
            />
          ))}
        </g>
        <g style={{ animation: 'animeSparkFloat 2.4s ease-out infinite' }}>
          <circle cx="64" cy="230" r="4" fill="#FEF08A" />
          <circle cx="196" cy="220" r="3.5" fill="#FBBF24" />
        </g>
      </g>
    );
  }

  if (auraId === 'aura_galaxy_halo') {
    return (
      <g>
        <g style={{ transformOrigin: '130px 158px', animation: 'animeOrbitSpin 9s linear infinite' }}>
          <circle cx="130" cy="158" r="104" fill="none" stroke="#C084FC" strokeWidth="3.2" strokeDasharray="16 8" opacity="0.88" />
          <circle cx="130" cy="54" r="7" fill="#FDE047" stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx="130" cy="262" r="6" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx="26" cy="158" r="5" fill="#F472B6" />
          <circle cx="234" cy="158" r="5" fill="#34D399" />
        </g>
        <g style={{ transformOrigin: '130px 158px', animation: 'animeOrbitSpin 6.5s linear infinite reverse' }}>
          <ellipse cx="130" cy="158" rx="112" ry="50" transform="rotate(-24 130 158)" fill="none" stroke="#D3BC8E" strokeWidth="2.5" opacity="0.9" />
          <ellipse cx="130" cy="158" rx="112" ry="50" transform="rotate(24 130 158)" fill="none" stroke="#38BDF8" strokeWidth="1.8" opacity="0.75" />
        </g>
      </g>
    );
  }

  // Fallback for legacy aura ids
  return (
    <g style={{ transformOrigin: '130px 158px', animation: 'animeOrbitSpin 10s linear infinite' }}>
      <circle cx="130" cy="158" r="90" fill="none" stroke={vfxColor} strokeWidth="2.8" strokeDasharray="12 8" opacity="0.82" />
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
  let stroke = '#D3BC8E';
  if (outfitId === 'outfit_boy_night_mage' || outfitId === 'outfit_girl_moon_mage') {
    fill = '#312E81';
    stroke = '#A855F7';
  } else if (outfitId === 'outfit_boy_thunder_warrior') {
    fill = '#1E293B';
    stroke = '#FACC15';
  } else if (outfitId === 'outfit_boy_galaxy_prince' || outfitId === 'outfit_girl_starlight_princess') {
    fill = '#5B21B6';
    stroke = '#D3BC8E';
  } else if (outfitId === 'outfit_boy_fire_dragon' || outfitId === 'outfit_girl_phoenix_queen') {
    fill = '#9F1239';
    stroke = '#F97316';
  }

  return (
    <g style={{ transformOrigin: '130px 124px', animation: 'animeCapeWave 2.4s ease-in-out infinite' }}>
      {/* Genshin Swallowtail Split Cape */}
      <path
        d="M104 124 L76 246 L112 224 L130 240 L148 224 L184 246 L156 124 Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="2.4"
      />
    </g>
  );
}

function renderOutfitTorso(outfitId: string, isGirl: boolean, visionColor: string) {
  const visionEmblem = (
    <g transform="translate(152, 174)">
      <circle cx="0" cy="0" r="8" fill="#D3BC8E" stroke="#78350F" strokeWidth="1.5" />
      <polygon points="0,-5 5,0 0,5 -5,0" fill={visionColor} stroke="#FFFFFF" strokeWidth="1" />
    </g>
  );

  switch (outfitId) {
    case 'outfit_boy_neon_jacket':
      return (
        <g>
          <path d="M108 118 L152 118 L156 184 L104 184 Z" fill="#0F172A" stroke="#1E293B" strokeWidth="2.4" />
          <path d="M110 118 L120 132 L140 132 L150 118" fill="none" stroke="#22D3EE" strokeWidth="3" />
          <line x1="130" y1="132" x2="130" y2="184" stroke="#06B6D4" strokeWidth="2.8" />
          {visionEmblem}
        </g>
      );
    case 'outfit_boy_soccer_math':
      return (
        <g>
          <path d="M108 118 L152 118 L154 184 L106 184 Z" fill="#10B981" stroke="#065F46" strokeWidth="2.4" />
          <rect x="116" y="118" width="7" height="66" fill="#FBBF24" />
          <rect x="137" y="118" width="7" height="66" fill="#FBBF24" />
          <text x="130" y="156" textAnchor="middle" fontSize="14" fontWeight="900" fill="#FFFFFF">10</text>
          {visionEmblem}
        </g>
      );
    case 'outfit_boy_silver_armor':
      return (
        <g>
          <path d="M106 118 L154 118 L152 184 L108 184 Z" fill="#E2E8F0" stroke="#334155" strokeWidth="2.4" />
          <path d="M110 124 L130 154 L150 124 Z" fill="#38BDF8" stroke="#D3BC8E" strokeWidth="2" />
          <ellipse cx="104" cy="124" rx="13" ry="8" fill="#94A3B8" stroke="#D3BC8E" strokeWidth="2.2" />
          <ellipse cx="156" cy="124" rx="13" ry="8" fill="#94A3B8" stroke="#D3BC8E" strokeWidth="2.2" />
          <rect x="106" y="174" width="48" height="8" rx="3" fill="#0284C7" stroke="#D3BC8E" strokeWidth="1.5" />
          {visionEmblem}
        </g>
      );
    case 'outfit_boy_night_mage':
      return (
        <g>
          <path d="M106 118 L154 118 L162 198 L98 198 Z" fill="#312E81" stroke="#D3BC8E" strokeWidth="2.2" />
          <path d="M120 120 L130 148 L140 120" fill="none" stroke="#D3BC8E" strokeWidth="2.4" />
          <circle cx="130" cy="154" r="7" fill="#A855F7" stroke="#FDE047" strokeWidth="2" />
          {visionEmblem}
        </g>
      );
    case 'outfit_boy_thunder_warrior':
      return (
        <g>
          <path d="M106 118 L154 118 L152 184 L108 184 Z" fill="#1E293B" stroke="#0F172A" strokeWidth="2.4" />
          <polygon points="94,126 110,112 116,130" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" />
          <polygon points="166,126 150,112 144,130" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" />
          <polygon points="132,130 122,148 131,148 127,166 140,144 131,144" fill="#FDE047" />
          <rect x="106" y="174" width="48" height="9" rx="3" fill="#EAB308" />
          {visionEmblem}
        </g>
      );
    case 'outfit_boy_galaxy_prince':
      return (
        <g>
          <path d="M106 118 L154 118 L160 202 L100 202 Z" fill="#5B21B6" stroke="#D3BC8E" strokeWidth="2.4" />
          <path d="M114 118 L130 160 L146 118" fill="#7C3AED" stroke="#D3BC8E" strokeWidth="2" />
          <ellipse cx="104" cy="124" rx="13" ry="7.5" fill="#F59E0B" stroke="#FEF08A" strokeWidth="2" />
          <ellipse cx="156" cy="124" rx="13" ry="7.5" fill="#F59E0B" stroke="#FEF08A" strokeWidth="2" />
          <circle cx="118" cy="168" r="2.5" fill="#FEF08A" />
          <circle cx="142" cy="162" r="2.5" fill="#38BDF8" />
          {visionEmblem}
        </g>
      );
    case 'outfit_boy_fire_dragon':
      return (
        <g>
          <path d="M104 118 L156 118 L154 186 L106 186 Z" fill="#BE123C" stroke="#4C0519" strokeWidth="2.4" />
          <path d="M112 124 L130 152 L148 124" fill="#F59E0B" stroke="#78350F" strokeWidth="2" />
          <polygon points="90,122 108,112 114,132" fill="#F59E0B" stroke="#991B1B" strokeWidth="2" />
          <polygon points="170,122 152,112 146,132" fill="#F59E0B" stroke="#991B1B" strokeWidth="2" />
          <circle cx="130" cy="150" r="6.5" fill="#FEF08A" stroke="#EA580C" strokeWidth="2" />
          {visionEmblem}
        </g>
      );
    case 'outfit_girl_morning_star':
      return (
        <g>
          <path d="M110 118 L150 118 L148 162 L112 162 Z" fill="#F472B6" stroke="#9D174D" strokeWidth="2.2" />
          <path d="M110 162 L150 162 L166 206 L94 206 Z" fill="#FB7185" stroke="#D3BC8E" strokeWidth="2.2" />
          <circle cx="130" cy="140" r="5" fill="#FDE047" />
          {visionEmblem}
        </g>
      );
    case 'outfit_girl_sporty':
      return (
        <g>
          <path d="M110 118 L150 118 L148 162 L112 162 Z" fill="#14B8A6" stroke="#115E59" strokeWidth="2.2" />
          <path d="M110 162 L150 162 L160 198 L100 198 Z" fill="#FB7185" stroke="#881337" strokeWidth="2.2" />
          <path d="M102 192 L158 192" stroke="#FFFFFF" strokeWidth="2.5" />
          {visionEmblem}
        </g>
      );
    case 'outfit_girl_ruby_warrior':
      return (
        <g>
          <path d="M108 118 L152 118 L150 164 L110 164 Z" fill="#E11D48" stroke="#4C0519" strokeWidth="2.4" />
          <ellipse cx="106" cy="124" rx="10" ry="6.5" fill="#FDA4AF" stroke="#D3BC8E" strokeWidth="2" />
          <ellipse cx="154" cy="124" rx="10" ry="6.5" fill="#FDA4AF" stroke="#D3BC8E" strokeWidth="2" />
          <path d="M108 164 L152 164 L170 212 L90 212 Z" fill="#BE123C" stroke="#D3BC8E" strokeWidth="2.2" />
          {visionEmblem}
        </g>
      );
    case 'outfit_girl_moon_mage':
      return (
        <g>
          <path d="M108 118 L152 118 L150 164 L110 164 Z" fill="#6D28D9" stroke="#2E1065" strokeWidth="2.2" />
          <path d="M108 164 L152 164 L172 214 L88 214 Z" fill="#7C3AED" stroke="#D3BC8E" strokeWidth="2.2" />
          <circle cx="130" cy="140" r="6" fill="#E0E7FF" />
          {visionEmblem}
        </g>
      );
    case 'outfit_girl_jade_mermaid':
      return (
        <g>
          <path d="M108 118 L152 118 L150 162 L110 162 Z" fill="#10B981" stroke="#064E3B" strokeWidth="2.2" />
          <path d="M108 162 L152 162 L172 214 L88 214 Z" fill="#059669" stroke="#67E8F9" strokeWidth="2.2" />
          <path d="M98 192 Q130 204 162 192" fill="none" stroke="#67E8F9" strokeWidth="2.5" />
          {visionEmblem}
        </g>
      );
    case 'outfit_girl_starlight_princess':
      return (
        <g>
          <path d="M108 118 L152 118 L150 160 L110 160 Z" fill="#9333EA" stroke="#D3BC8E" strokeWidth="2.2" />
          <path d="M108 160 L152 160 L176 218 L84 218 Z" fill="#A855F7" stroke="#D3BC8E" strokeWidth="2.4" />
          <path d="M92 196 Q130 208 168 196" fill="none" stroke="#FBBF24" strokeWidth="3" />
          <circle cx="130" cy="140" r="5" fill="#FBBF24" />
          {visionEmblem}
        </g>
      );
    case 'outfit_girl_phoenix_queen':
      return (
        <g>
          <path d="M108 118 L152 118 L150 162 L110 162 Z" fill="#EA580C" stroke="#7C2D12" strokeWidth="2.2" />
          <path d="M108 162 L152 162 L174 218 L86 218 Z" fill="#F43F5E" stroke="#FDE047" strokeWidth="2.4" />
          <polygon points="130,132 136,142 130,152 124,142" fill="#FDE047" stroke="#991B1B" strokeWidth="1.5" />
          {visionEmblem}
        </g>
      );
    case 'outfit_girl_uniform':
    case 'outfit_boy_uniform':
    default:
      if (isGirl) {
        return (
          <g>
            {/* Modest Novice Traveler Girl Tunic */}
            <path d="M110 118 L150 118 L148 162 L112 162 Z" fill="#F8FAFC" stroke="#334155" strokeWidth="2.2" />
            <path d="M118 118 L130 132 L142 118" fill="none" stroke="#D3BC8E" strokeWidth="2.4" />
            <path d="M110 162 L150 162 L160 198 L100 198 Z" fill="#334155" stroke="#0F172A" strokeWidth="2.2" />
            <rect x="110" y="159" width="40" height="5" fill="#D3BC8E" />
          </g>
        );
      }
      return (
        <g>
          {/* Modest Novice Traveler Boy Tunic */}
          <path d="M108 118 L152 118 L150 184 L110 184 Z" fill="#F8FAFC" stroke="#334155" strokeWidth="2.2" />
          <path d="M118 118 L130 132 L142 118" fill="none" stroke="#D3BC8E" strokeWidth="2.4" />
          <rect x="109" y="172" width="42" height="7" rx="2" fill="#334155" />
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
          <rect x="94" y="48" width="72" height="11" rx="4" fill="#0EA5E9" stroke="#0369A1" strokeWidth="2.2" />
          <polygon points="130,49 134,53.5 130,58 126,53.5" fill="#FBBF24" />
        </g>
      );
    case 'hat_boy_cap':
      return (
        <g>
          <path d="M94 54 C94 24, 166 24, 166 54 Z" fill="#10B981" stroke="#065F46" strokeWidth="2.2" />
          <path d="M92 54 L182 56 Q184 62 156 60 L92 57 Z" fill="#059669" stroke="#065F46" strokeWidth="1.8" />
          <text x="130" y="46" textAnchor="middle" fontSize="14" fontWeight="900" fill="#FFFFFF">π</text>
        </g>
      );
    case 'hat_boy_knight_helm':
      return (
        <g>
          <path d="M92 58 C92 22, 168 22, 168 58 Z" fill="#94A3B8" stroke="#334155" strokeWidth="2.2" />
          <path d="M124 24 C118 8, 142 6, 152 22 C146 28, 136 30, 126 28 Z" fill="#38BDF8" stroke="#0284C7" strokeWidth="1.8" />
          <rect x="90" y="51" width="80" height="8" rx="3" fill="#CBD5E1" stroke="#D3BC8E" strokeWidth="1.8" />
        </g>
      );
    case 'hat_boy_wizard':
      return (
        <g>
          <ellipse cx="130" cy="50" rx="54" ry="10" fill="#4F46E5" stroke="#D3BC8E" strokeWidth="2.2" />
          <path d="M100 48 L124 2 L158 48 Z" fill="#4338CA" stroke="#1E1B4B" strokeWidth="2.2" />
          <path d="M105 38 L149 38" stroke="#FBBF24" strokeWidth="4" />
          <polygon points="126,16 129,22 135,23 130,27 131,33 126,29 121,33 122,27 117,23 123,22" fill="#FDE047" />
        </g>
      );
    case 'hat_boy_prince_crown':
      return (
        <g>
          <path
            d="M98 50 L94 22 L112 36 L122 14 L130 32 L138 14 L148 36 L166 22 L162 50 Z"
            fill="#F59E0B"
            stroke="#92400E"
            strokeWidth="2.2"
          />
          <circle cx="130" cy="39" r="5" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="1.4" />
        </g>
      );
    case 'hat_boy_dragon_helm':
      return (
        <g>
          <path d="M94 56 C94 24, 166 24, 166 56 Z" fill="#E11D48" stroke="#881337" strokeWidth="2.2" />
          <path d="M102 38 C82 22, 80 4, 92 0 C94 14, 104 24, 114 32 Z" fill="#FBBF24" stroke="#92400E" strokeWidth="1.8" />
          <path d="M158 38 C178 22, 180 4, 168 0 C166 14, 156 24, 146 32 Z" fill="#FBBF24" stroke="#92400E" strokeWidth="1.8" />
          <polygon points="130,30 136,41 130,50 124,41" fill="#FEF08A" />
        </g>
      );
    case 'hat_girl_ribbon':
      return (
        <g>
          <path d="M130 36 L100 18 L96 44 Z" fill="#EC4899" stroke="#831843" strokeWidth="2.2" />
          <path d="M130 36 L160 18 L164 44 Z" fill="#EC4899" stroke="#831843" strokeWidth="2.2" />
          <circle cx="130" cy="34" r="7.5" fill="#FDE047" stroke="#831843" strokeWidth="1.8" />
        </g>
      );
    case 'hat_girl_cat_ears':
      return (
        <g>
          <path d="M96 48 C104 30, 156 30, 164 48" fill="none" stroke="#F472B6" strokeWidth="5" />
          <polygon points="96,42 90,12 118,32" fill="#F472B6" stroke="#831843" strokeWidth="2.2" />
          <polygon points="99,37 96,20 112,32" fill="#FCE7F3" />
          <polygon points="164,42 170,12 142,32" fill="#F472B6" stroke="#831843" strokeWidth="2.2" />
          <polygon points="161,37 164,20 148,32" fill="#FCE7F3" />
        </g>
      );
    case 'hat_girl_beret':
      return (
        <g>
          <ellipse cx="132" cy="36" rx="44" ry="16" transform="rotate(-8 132 36)" fill="#A855F7" stroke="#581C87" strokeWidth="2.2" />
          <polygon points="152,28 155,34 161,35 156,39 157,45 152,41 147,45 148,39 143,35 149,34" fill="#FBBF24" />
        </g>
      );
    case 'hat_girl_moon_tiara':
      return (
        <g>
          <path d="M98 48 Q130 28 162 48" fill="none" stroke="#E0E7FF" strokeWidth="4" />
          <path d="M124 20 A10 10 0 1 0 136 34 A7.5 7.5 0 1 1 124 20 Z" fill="#FDE047" stroke="#8B5CF6" strokeWidth="1.8" />
        </g>
      );
    case 'hat_girl_princess_crown':
      return (
        <g>
          <path
            d="M100 46 L96 22 L114 34 L130 12 L146 34 L164 22 L160 46 Z"
            fill="#FBBF24"
            stroke="#92400E"
            strokeWidth="2.2"
          />
          <polygon points="130,28 135,35 130,42 125,35" fill="#EC4899" stroke="#FFFFFF" strokeWidth="1.4" />
        </g>
      );
    case 'hat_girl_phoenix_crest':
      return (
        <g>
          <path d="M102 46 Q130 28 158 46" fill="none" stroke="#F97316" strokeWidth="5" />
          <path d="M130 36 C116 14, 124 0, 134 -2 C137 14, 142 24, 135 36 Z" fill="#FDE047" stroke="#EA580C" strokeWidth="1.8" />
          <path d="M123 38 C106 20, 102 6, 110 4 C117 16, 123 26, 126 38 Z" fill="#F43F5E" stroke="#9F1239" strokeWidth="1.4" />
          <path d="M137 38 C154 20, 158 6, 150 4 C143 16, 137 26, 134 38 Z" fill="#F43F5E" stroke="#9F1239" strokeWidth="1.4" />
        </g>
      );
    default:
      return null;
  }
}

function renderShield(shieldId: string) {
  if (!shieldId || shieldId === 'shield_none') return null;

  switch (shieldId) {
    case 'shield_wood_round':
      return (
        <g>
          <circle cx="84" cy="164" r="20" fill="#B45309" stroke="#FDE68A" strokeWidth="3.2" />
          <circle cx="84" cy="164" r="7" fill="#FBBF24" stroke="#78350F" strokeWidth="2" />
        </g>
      );
    case 'shield_crystal_kite':
      return (
        <g>
          <polygon points="66,144 102,144 98,174 84,192 70,174" fill="#0EA5E9" stroke="#BAE6FD" strokeWidth="2.8" />
          <polygon points="84,152 92,166 84,180 76,166" fill="#E0F2FE" />
        </g>
      );
    case 'shield_moon_silver':
      return (
        <g>
          <circle cx="84" cy="164" r="21" fill="#4C1D95" stroke="#E0E7FF" strokeWidth="3.2" />
          <path d="M78 152 A12 12 0 1 0 92 174 A9 9 0 1 1 78 152 Z" fill="#FDE047" />
        </g>
      );
    case 'shield_thunder_aegis':
      return (
        <g>
          <polygon points="64,142 104,142 100,176 84,196 68,176" fill="#1E293B" stroke="#FACC15" strokeWidth="3.2" />
          <polygon points="86,150 76,166 85,166 81,184 94,164 85,164" fill="#FEF08A" />
        </g>
      );
    case 'shield_dragon_ruby':
      return (
        <g>
          <polygon points="62,140 84,132 106,140 100,178 84,198 68,178" fill="#BE123C" stroke="#D3BC8E" strokeWidth="3.2" />
          <polygon points="84,150 94,164 84,180 74,164" fill="#FDE047" stroke="#9F1239" strokeWidth="2" />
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
          <path d="M170 108 Q210 154 170 200" fill="none" stroke="#10B981" strokeWidth="6" strokeLinecap="round" />
          <line x1="170" y1="108" x2="170" y2="200" stroke="#A7F3D0" strokeWidth="2" />
          <line x1="162" y1="154" x2="216" y2="154" stroke="#047857" strokeWidth="3" />
          <polygon points="212,148 224,154 212,160" fill="#A7F3D0" />
        </g>
      );
    case 'weapon_rose_bow':
      return (
        <g>
          <path d="M170 104 Q214 154 170 204" fill="none" stroke="#F43F5E" strokeWidth="6.5" strokeLinecap="round" />
          <line x1="170" y1="104" x2="170" y2="204" stroke="#FDE047" strokeWidth="2" />
          <line x1="160" y1="154" x2="220" y2="154" stroke="#FBBF24" strokeWidth="3.5" />
          <polygon points="214,146 228,154 214,162" fill="#FB7185" stroke="#FEF08A" strokeWidth="1.5" />
        </g>
      );
    case 'weapon_magic_wand':
      return (
        <g>
          <line x1="170" y1="184" x2="196" y2="108" stroke="#A855F7" strokeWidth="5.5" strokeLinecap="round" />
          <polygon points="198,88 203,100 215,101 205,109 208,121 198,114 188,121 191,109 181,101 193,100" fill="#FDE047" stroke="#F59E0B" strokeWidth="1.8" />
        </g>
      );
    case 'weapon_octa_staff':
      return (
        <g>
          <line x1="168" y1="212" x2="198" y2="98" stroke="#7C3AED" strokeWidth="6" strokeLinecap="round" />
          <circle cx="200" cy="88" r="14" fill="none" stroke="#D3BC8E" strokeWidth="2.5" />
          <polygon points="200,72 210,88 200,104 190,88" fill="#C084FC" stroke="#FEF08A" strokeWidth="2" />
        </g>
      );
    case 'weapon_butterfly_fan':
      return (
        <g>
          <path d="M174 162 L156 112 A48 48 0 0 1 218 138 Z" fill="#EC4899" stroke="#67E8F9" strokeWidth="2.5" />
          <path d="M174 162 L194 122" stroke="#FCE7F3" strokeWidth="2" />
          <path d="M174 162 L174 116" stroke="#FCE7F3" strokeWidth="2" />
        </g>
      );
    case 'weapon_thunder_hammer':
      return (
        <g>
          <line x1="168" y1="196" x2="196" y2="112" stroke="#78350F" strokeWidth="6.5" strokeLinecap="round" />
          <rect x="178" y="92" width="42" height="26" rx="5" transform="rotate(18 199 105)" fill="#F59E0B" stroke="#FEF08A" strokeWidth="2.5" />
          <polygon points="198,96 192,105 199,105 195,115 206,103 199,103" fill="#FEF08A" />
        </g>
      );
    case 'weapon_crystal_greatsword':
      return (
        <g>
          <line x1="168" y1="184" x2="176" y2="160" stroke="#0284C7" strokeWidth="6" />
          <rect x="162" y="156" width="28" height="6" rx="3" transform="rotate(18 176 159)" fill="#E0F2FE" />
          <polygon points="176,156 202,76 212,86 188,160" fill="#38BDF8" stroke="#E0F2FE" strokeWidth="2.5" />
        </g>
      );
    case 'weapon_dragon_spear':
      return (
        <g>
          <line x1="158" y1="228" x2="210" y2="76" stroke="#7C2D12" strokeWidth="6" strokeLinecap="round" />
          <polygon points="204,82 220,46 218,88" fill="#F97316" stroke="#FEF08A" strokeWidth="2" />
          <circle cx="206" cy="84" r="6" fill="#FDE047" />
        </g>
      );
    case 'weapon_sakura_katana':
      return (
        <g>
          <line x1="168" y1="184" x2="176" y2="160" stroke="#9D174D" strokeWidth="5.5" />
          <circle cx="176" cy="159" r="6" fill="#FDE047" stroke="#9D174D" strokeWidth="1.5" />
          <path d="M174 156 Q196 110 212 76 L216 86 Q200 122 182 160 Z" fill="#FBCFE8" stroke="#F472B6" strokeWidth="2.2" />
        </g>
      );
    case 'weapon_frost_blade':
      return (
        <g>
          <line x1="168" y1="184" x2="176" y2="160" stroke="#0369A1" strokeWidth="6" />
          <polygon points="162,156 190,162 176,152" fill="#BAE6FD" />
          <polygon points="174,156 204,70 214,80 186,160" fill="#7DD3FC" stroke="#E0F2FE" strokeWidth="2.5" />
        </g>
      );
    case 'weapon_shadow_katana':
      return (
        <g>
          <line x1="168" y1="184" x2="176" y2="160" stroke="#1E1B4B" strokeWidth="5.5" />
          <rect x="164" y="156" width="24" height="5" rx="2" transform="rotate(18 176 158)" fill="#C084FC" />
          <path d="M174 156 Q198 106 216 70 L220 80 Q202 118 182 160 Z" fill="#3B0764" stroke="#A855F7" strokeWidth="2.4" />
        </g>
      );
    case 'weapon_phoenix_greatsword':
      return (
        <g>
          <line x1="168" y1="186" x2="176" y2="160" stroke="#991B1B" strokeWidth="6.5" />
          <polygon points="158,152 194,164 176,148" fill="#FDE047" stroke="#EA580C" strokeWidth="1.8" />
          <polygon points="174,156 208,60 220,72 188,160" fill="#F97316" stroke="#FEF08A" strokeWidth="2.5" />
          <line x1="181" y1="150" x2="208" y2="74" stroke="#FEF08A" strokeWidth="3" />
        </g>
      );
    case 'weapon_light_blade':
      return (
        <g>
          <line x1="168" y1="184" x2="176" y2="160" stroke="#F59E0B" strokeWidth="6" />
          <polygon points="162,156 190,162 176,152" fill="#38BDF8" />
          <polygon points="174,156 206,66 216,76 186,160" fill="#FACC15" stroke="#FEF9C3" strokeWidth="2.5" />
          <line x1="180" y1="152" x2="206" y2="80" stroke="#38BDF8" strokeWidth="2.5" />
        </g>
      );
    case 'weapon_wood_sword':
    default:
      return (
        <g>
          <line x1="168" y1="182" x2="176" y2="160" stroke="#78350F" strokeWidth="5.5" />
          <rect x="164" y="156" width="24" height="5" rx="2.5" transform="rotate(18 176 158)" fill="#FDE68A" />
          <polygon points="174,156 196,96 204,104 184,160" fill="#B45309" stroke="#FDE68A" strokeWidth="2" />
        </g>
      );
  }
}

interface GenshinSpriteConfig {
  src: string;
  hasBuiltInWeapon?: boolean;
  headOffsetY?: number;
}

function resolveGenshinSprite(outfitId: string, isGirl: boolean): GenshinSpriteConfig {
  if (isGirl) {
    switch (outfitId) {
      case 'outfit_girl_sporty':
        return { src: '/anime/genshin/girl-gunner.webp', hasBuiltInWeapon: true };
      case 'outfit_girl_morning_star':
        return { src: '/anime/genshin/girl-sakura.webp', hasBuiltInWeapon: true };
      case 'outfit_girl_frost_staff':
        return { src: '/anime/genshin/girl-frost-staff.webp', hasBuiltInWeapon: true };
      case 'outfit_girl_dendro_bow':
        return { src: '/anime/genshin/girl-dendro-bow.webp', hasBuiltInWeapon: true };
      case 'outfit_girl_electro_katana':
        return { src: '/anime/genshin/girl-electro-katana.webp', hasBuiltInWeapon: true };
      case 'outfit_girl_geo_spear':
        return { src: '/anime/genshin/girl-geo-spear.webp', hasBuiltInWeapon: true };
      case 'outfit_girl_royal_sniper':
        return { src: '/anime/genshin/girl-royal-sniper.webp', hasBuiltInWeapon: true };
      case 'outfit_girl_celestia_dual':
        return { src: '/anime/genshin/girl-celestia-dual.webp', hasBuiltInWeapon: true };
      case 'outfit_girl_jade_mermaid':
        return { src: '/anime/genshin/girl-hydro.webp', hasBuiltInWeapon: true };
      case 'outfit_girl_moon_mage':
        return { src: '/anime/genshin/girl-moon.webp', hasBuiltInWeapon: true };
      case 'outfit_girl_starlight_princess':
        return { src: '/anime/genshin/girl-knight.webp', hasBuiltInWeapon: true };
      case 'outfit_girl_ruby_warrior':
        return { src: '/anime/genshin/girl-celestia.webp', hasBuiltInWeapon: true };
      case 'outfit_girl_storm_valkyrie':
        return { src: '/anime/genshin/girl-valkyrie.webp', hasBuiltInWeapon: true };
      case 'outfit_girl_phoenix_queen':
        return { src: '/anime/genshin/girl-phoenix.webp', hasBuiltInWeapon: true };
      case 'outfit_girl_mythic_phoenix':
        return { src: '/heroes/mythic_girl_phoenix.png', hasBuiltInWeapon: true };
      case 'outfit_girl_mythic_quantum':
        return { src: '/heroes/mythic_girl_quantum.png', hasBuiltInWeapon: true };
      case 'outfit_girl_mythic_moon':
        return { src: '/heroes/mythic_girl_moon.png', hasBuiltInWeapon: true };
      case 'outfit_girl_mythic_seraphim':
        return { src: '/heroes/mythic_girl_seraphim.png', hasBuiltInWeapon: true };
      case 'outfit_girl_mythic_cosmos':
        return { src: '/heroes/mythic_girl_cosmos.png', hasBuiltInWeapon: true };
      case 'outfit_girl_uniform':
      default:
        return { src: '/anime/genshin/girl-novice.webp', hasBuiltInWeapon: true };
    }
  }
  switch (outfitId) {
    case 'outfit_boy_neon_jacket':
      return { src: '/anime/genshin/boy-gunner.webp', hasBuiltInWeapon: true };
    case 'outfit_boy_soccer_math':
      return { src: '/anime/genshin/boy-anemo.webp', hasBuiltInWeapon: true };
    case 'outfit_boy_geo_spear':
      return { src: '/anime/genshin/boy-geo-spear.webp', hasBuiltInWeapon: true };
    case 'outfit_boy_dendro_bow':
      return { src: '/anime/genshin/boy-dendro-bow.webp', hasBuiltInWeapon: true };
    case 'outfit_boy_shadow_dual':
      return { src: '/anime/genshin/boy-shadow-dual.webp', hasBuiltInWeapon: true };
    case 'outfit_boy_frost_staff':
      return { src: '/anime/genshin/boy-frost-staff.webp', hasBuiltInWeapon: true };
    case 'outfit_boy_royal_cannon':
      return { src: '/anime/genshin/boy-royal-cannon.webp', hasBuiltInWeapon: true };
    case 'outfit_boy_abyss_sword':
      return { src: '/anime/genshin/boy-abyss-sword.webp', hasBuiltInWeapon: true };
    case 'outfit_boy_silver_armor':
    case 'outfit_boy_night_mage':
      return { src: '/anime/genshin/boy-knight.webp', hasBuiltInWeapon: true };
    case 'outfit_boy_thunder_warrior':
    case 'outfit_boy_galaxy_prince':
      return { src: '/anime/genshin/boy-thunder.webp', hasBuiltInWeapon: true };
    case 'outfit_boy_fire_dragon':
      return { src: '/anime/genshin/boy-dragon.webp', hasBuiltInWeapon: true };
    case 'outfit_boy_mythic_dragon':
      return { src: '/heroes/mythic_boy_dragon.png', hasBuiltInWeapon: true };
    case 'outfit_boy_mythic_quantum':
      return { src: '/heroes/mythic_boy_quantum.png', hasBuiltInWeapon: true };
    case 'outfit_boy_mythic_thunder':
      return { src: '/heroes/mythic_boy_thunder.png', hasBuiltInWeapon: true };
    case 'outfit_boy_mythic_ocean':
      return { src: '/heroes/mythic_boy_ocean.png', hasBuiltInWeapon: true };
    case 'outfit_boy_mythic_cosmos':
      return { src: '/heroes/mythic_boy_cosmos.png', hasBuiltInWeapon: true };
    case 'outfit_boy_uniform':
    default:
      return { src: '/anime/genshin/boy-novice.webp', hasBuiltInWeapon: true };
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
  const wingId = wardrobe?.wingId || 'wing_none';
  const auraId = wardrobe?.auraId || 'aura_none';
  const isGirl = gender === 'girl' || outfitId.includes('girl');

  const vfxColor = resolveHeroAuraColor(wardrobe);
  const outfitItem = getWardrobeItem(outfitId);
  const accentColor = outfitItem?.accent || '#D3BC8E';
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
          : 'animeIdleBob 2.4s ease-in-out infinite';

  const isAttacking = action === 'attack' || action === 'ultimate';
  const eyeColor = charStyle.eyeColor;
  // Keep legacy helpers referenced for typecheck cleanliness
  void accentColor;
  void renderCape;
  void renderOutfitTorso;
  void renderHat;
  void renderShield;
  void renderWeapon;

  return (
    <div
      className={cn(
        'game-live-motion relative inline-flex select-none items-center justify-center',
        compact ? 'h-full w-full' : 'h-full w-full max-w-[280px]',
        className
      )}
    >
      <style>{RIG_CSS}</style>
      <svg
        viewBox="0 0 260 320"
        className="h-full w-full overflow-visible drop-shadow-[0_12px_20px_rgba(15,23,42,0.5)]"
        style={{
          transform: facing === 'left' ? 'scaleX(-1)' : undefined,
        }}
      >
        <defs>
          <filter id={`${uid}-glow`} x="-35%" y="-35%" width="170%" height="170%">
            <feGaussianBlur stdDeviation="3.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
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
            <ellipse cx="130" cy="296" rx="82" ry="16" fill={`url(#${uid}-pedestal)`} />
            <ellipse
              cx="130"
              cy="296"
              rx="68"
              ry="12"
              fill="#0E1528"
              fillOpacity="0.78"
              stroke="#D3BC8E"
              strokeWidth="2.2"
            />
          </g>
        )}

        <g style={{ transformOrigin: '130px 282px', animation: bodyAnim }}>
          {/* 1. Ambient Surrounding Aura Layer with Soft Luminous Glow (STRICTLY OFF when aura_none!) */}
          <g filter={`url(#${uid}-glow)`}>{renderBackAura(auraId, uid, vfxColor)}</g>

          {/* 2. Dedicated Multi-Layered Animated Wings Layer (wingId) */}
          {renderWings(wingId, uid)}

          {/* 3. High-Res Illustrated Genshin Impact Character Sprite (ZERO detached overlays, ZERO hue-rotate!) */}
          {(() => {
            const sprite = resolveGenshinSprite(outfitId, isGirl);
            const hurtFilter =
              action === 'hurt'
                ? 'brightness(1.25) sepia(0.55) hue-rotate(-38deg) saturate(2.5)'
                : undefined;
            return (
              <image
                href={sprite.src}
                x="22"
                y="20"
                width="216"
                height="276"
                preserveAspectRatio="xMidYMax meet"
                style={{
                  filter: hurtFilter,
                  transition: 'filter 0.2s ease',
                }}
              />
            );
          })()}

          {/* 4. Elemental Slash / Energy Burst Arc VFX on Attack/Ultimate */}
          {isAttacking && (
            <path
              d="M164 62 Q244 134 176 218"
              fill="none"
              stroke={vfxColor}
              strokeWidth={action === 'ultimate' ? 12 : 8}
              strokeLinecap="round"
              style={{ transformOrigin: '156px 140px', animation: 'animeSlashArc 0.48s ease-out forwards' }}
            />
          )}
        </g>
      </svg>
    </div>
  );
}
