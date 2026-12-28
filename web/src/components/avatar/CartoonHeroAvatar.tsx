import { useId, useState } from 'react';
import { cn } from '@/lib/utils';
import { getWardrobeItem, type AvatarGender } from '@/lib/wardrobeCatalog';
import { resolveHeroAuraColor, resolveHeroStudioPortrait } from '@/lib/wardrobeStudioAssets';

export type AvatarAction = 'idle' | 'attack' | 'ultimate' | 'hurt' | 'victory';

export interface CartoonHeroAvatarProps {
  gender?: AvatarGender;
  hatId?: string;
  outfitId?: string;
  weaponId?: string;
  auraId?: string;
  action?: AvatarAction;
  size?: number;
  facing?: 'right' | 'left';
  className?: string;
}

function renderAuraLayer(auraId: string, color: string, accent: string, uid: string) {
  switch (auraId) {
    case 'aura_star_ring':
      return (
        <g className="cha-spin-slow" style={{ transformOrigin: '110px 128px' }}>
          <circle
            cx="110"
            cy="128"
            r="84"
            fill="none"
            stroke={color}
            strokeWidth="3.5"
            strokeDasharray="12 10"
            opacity="0.85"
          />
          <circle cx="110" cy="128" r="74" fill="none" stroke={accent} strokeWidth="1.5" opacity="0.55" />
          {[0, 60, 120, 180, 240, 300].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const x = 110 + Math.cos(rad) * 84;
            const y = 128 + Math.sin(rad) * 84;
            return (
              <polygon
                key={deg}
                points={`${x},${y - 7} ${x + 2.2},${y - 2.2} ${x + 7},${y} ${x + 2.2},${y + 2.2} ${x},${y + 7} ${x - 2.2},${y + 2.2} ${x - 7},${y} ${x - 2.2},${y - 2.2}`}
                fill={accent}
                stroke={color}
                strokeWidth="1"
              />
            );
          })}
        </g>
      );

    case 'aura_butterfly_wings':
      return (
        <g className="cha-wing-flap" style={{ transformOrigin: '110px 132px' }}>
          <path
            d="M104 126 C72 82, 24 88, 30 124 C34 146, 72 146, 102 138 Z"
            fill={color}
            fillOpacity="0.62"
            stroke={accent}
            strokeWidth="2.5"
          />
          <path
            d="M102 138 C68 142, 36 162, 48 186 C60 202, 88 180, 104 148 Z"
            fill={accent}
            fillOpacity="0.55"
            stroke={color}
            strokeWidth="2"
          />
          <path
            d="M116 126 C148 82, 196 88, 190 124 C186 146, 148 146, 118 138 Z"
            fill={color}
            fillOpacity="0.62"
            stroke={accent}
            strokeWidth="2.5"
          />
          <path
            d="M118 138 C152 142, 184 162, 172 186 C160 202, 132 180, 116 148 Z"
            fill={accent}
            fillOpacity="0.55"
            stroke={color}
            strokeWidth="2"
          />
          <circle cx="52" cy="118" r="6" fill="#FFFFFF" opacity="0.65" />
          <circle cx="168" cy="118" r="6" fill="#FFFFFF" opacity="0.65" />
        </g>
      );

    case 'aura_frost_ice':
      return (
        <g className="cha-spin-slow" style={{ transformOrigin: '110px 130px' }}>
          <circle cx="110" cy="130" r="82" fill={`url(#${uid}-frost)`} opacity="0.32" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <g key={deg} transform={`rotate(${deg} 110 130)`}>
              <polygon
                points="110,36 116,54 110,64 104,54"
                fill={accent}
                stroke={color}
                strokeWidth="1.5"
                opacity="0.9"
              />
            </g>
          ))}
        </g>
      );

    case 'aura_phoenix_flame':
      return (
        <g className="cha-wing-flap" style={{ transformOrigin: '110px 134px' }}>
          <path
            d="M104 134 C66 90, 20 74, 24 114 C28 136, 56 142, 74 144 C48 156, 40 176, 58 188 C74 196, 94 170, 104 150 Z"
            fill={color}
            fillOpacity="0.72"
            stroke={accent}
            strokeWidth="2.5"
          />
          <path
            d="M116 134 C154 90, 200 74, 196 114 C192 136, 164 142, 146 144 C172 156, 180 176, 162 188 C146 196, 126 170, 116 150 Z"
            fill={color}
            fillOpacity="0.72"
            stroke={accent}
            strokeWidth="2.5"
          />
          <path
            d="M102 134 C78 106, 46 102, 46 122 C46 136, 78 142, 102 142 Z"
            fill="#FDE047"
            fillOpacity="0.65"
          />
          <path
            d="M118 134 C142 106, 174 102, 174 122 C174 136, 142 142, 118 142 Z"
            fill="#FDE047"
            fillOpacity="0.65"
          />
        </g>
      );

    case 'aura_angel_wings':
      return (
        <g className="cha-wing-flap" style={{ transformOrigin: '110px 130px' }}>
          <path
            d="M102 128 C68 78, 16 74, 20 112 C22 128, 42 134, 58 134 C38 144, 34 162, 52 168 C66 172, 86 158, 102 144 Z"
            fill={color}
            stroke={accent}
            strokeWidth="2.5"
          />
          <path
            d="M118 128 C152 78, 204 74, 200 112 C198 128, 178 134, 162 134 C182 144, 186 162, 168 168 C154 172, 134 158, 118 144 Z"
            fill={color}
            stroke={accent}
            strokeWidth="2.5"
          />
          <ellipse cx="110" cy="30" rx="26" ry="6" fill="none" stroke={accent} strokeWidth="3.5" />
        </g>
      );

    case 'aura_galaxy_halo':
      return (
        <g className="cha-spin-slow" style={{ transformOrigin: '110px 128px' }}>
          <circle
            cx="110"
            cy="128"
            r="88"
            fill="none"
            stroke={color}
            strokeWidth="4"
            strokeDasharray="24 10 8 10"
            opacity="0.85"
          />
          <circle
            cx="110"
            cy="128"
            r="72"
            fill="none"
            stroke={accent}
            strokeWidth="2.5"
            strokeDasharray="14 14"
            opacity="0.8"
          />
          <circle cx="34" cy="86" r="5" fill={accent} />
          <circle cx="188" cy="168" r="5" fill="#FDE047" />
          <circle cx="176" cy="68" r="4" fill={color} />
          <circle cx="44" cy="172" r="4" fill={accent} />
        </g>
      );

    default:
      return null;
  }
}

function renderOutfitLayer(
  gender: AvatarGender,
  outfitId: string,
  color: string,
  accent: string
) {
  const isArmor =
    outfitId.includes('armor') ||
    outfitId.includes('warrior') ||
    outfitId.includes('dragon') ||
    outfitId.includes('prince') ||
    outfitId.includes('phoenix');

  if (gender === 'girl') {
    return (
      <g>
        {/* Legs & Shoes */}
        <rect x="92" y="182" width="11" height="28" rx="5" fill="#FDE2C8" stroke="#1E293B" strokeWidth="2" />
        <rect x="117" y="182" width="11" height="28" rx="5" fill="#FDE2C8" stroke="#1E293B" strokeWidth="2" />
        <path d="M87 206 Q97 202 105 208 L105 218 Q95 220 86 216 Z" fill={color} stroke="#1E293B" strokeWidth="2.2" />
        <path d="M115 208 Q123 202 133 206 L134 216 Q125 220 115 218 Z" fill={color} stroke="#1E293B" strokeWidth="2.2" />

        {/* Left Arm */}
        <path
          d="M84 128 Q68 142 74 162"
          fill="none"
          stroke={color}
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d="M84 128 Q68 142 74 162"
          fill="none"
          stroke="#1E293B"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cx="74" cy="164" r="7" fill="#FDE2C8" stroke="#1E293B" strokeWidth="2" />

        {/* Flared Skirt / Battle Dress */}
        <path
          d="M86 124 L134 124 L148 188 Q110 198 72 188 Z"
          fill={color}
          stroke="#1E293B"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Skirt Accent Trim */}
        <path
          d="M75 178 Q110 188 145 178 L148 188 Q110 198 72 188 Z"
          fill={accent}
          stroke="#1E293B"
          strokeWidth="1.8"
        />
        {/* Waist Sash / Ribbon */}
        <rect x="86" y="148" width="48" height="9" rx="4" fill={accent} stroke="#1E293B" strokeWidth="1.8" />

        {/* Collar / Chest Emblem */}
        {outfitId === 'outfit_girl_uniform' ? (
          <g>
            <polygon points="94,124 110,138 126,124" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.8" />
            <polygon points="103,132 110,137 103,142" fill="#F43F5E" stroke="#1E293B" strokeWidth="1.2" />
            <polygon points="117,132 110,137 117,142" fill="#F43F5E" stroke="#1E293B" strokeWidth="1.2" />
            <circle cx="110" cy="137" r="3" fill="#FBBF24" stroke="#1E293B" strokeWidth="1.2" />
          </g>
        ) : (
          <polygon
            points="110,128 116,136 110,144 104,136"
            fill={accent}
            stroke="#1E293B"
            strokeWidth="1.6"
          />
        )}

        {/* Shoulder Pads for Warrior / Legend Dresses */}
        {isArmor && (
          <g>
            <path d="M76 126 Q86 116 96 128 L86 136 Z" fill={accent} stroke="#1E293B" strokeWidth="2" />
            <path d="M144 126 Q134 116 124 128 L134 136 Z" fill={accent} stroke="#1E293B" strokeWidth="2" />
          </g>
        )}
      </g>
    );
  }

  // BOY OUTFIT
  return (
    <g>
      {/* Trousers & Boots */}
      <rect x="89" y="168" width="16" height="36" rx="6" fill="#1E293B" stroke="#0F172A" strokeWidth="2.2" />
      <rect x="115" y="168" width="16" height="36" rx="6" fill="#1E293B" stroke="#0F172A" strokeWidth="2.2" />
      <path d="M85 202 Q97 198 107 204 L107 217 Q96 220 84 215 Z" fill={color} stroke="#0F172A" strokeWidth="2.2" />
      <path d="M113 204 Q123 198 135 202 L136 215 Q124 220 113 217 Z" fill={color} stroke="#0F172A" strokeWidth="2.2" />

      {/* Left Arm */}
      <path d="M83 128 Q66 142 73 162" fill="none" stroke={color} strokeWidth="13" strokeLinecap="round" />
      <path d="M83 128 Q66 142 73 162" fill="none" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="73" cy="164" r="7.5" fill="#FDE2C8" stroke="#0F172A" strokeWidth="2" />

      {/* Torso / Jacket / Armor */}
      <path
        d="M84 124 L136 124 L138 172 Q110 178 82 172 Z"
        fill={color}
        stroke="#0F172A"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      {/* Belt */}
      <rect x="83" y="160" width="54" height="8" rx="3" fill="#0F172A" />
      <rect x="104" y="159" width="12" height="10" rx="2.5" fill={accent} stroke="#0F172A" strokeWidth="1.5" />

      {/* Outfit Specific Details */}
      {outfitId === 'outfit_boy_uniform' ? (
        <g>
          <polygon points="94,124 110,140 126,124" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.8" />
          <polygon points="107,136 113,136 114,154 110,158 106,154" fill="#EF4444" stroke="#0F172A" strokeWidth="1.4" />
        </g>
      ) : outfitId === 'outfit_boy_soccer_math' ? (
        <text
          x="110"
          y="150"
          textAnchor="middle"
          fill={accent}
          fontSize="16"
          fontWeight="900"
          fontFamily="sans-serif"
        >
          10
        </text>
      ) : (
        <g>
          <path d="M96 124 L110 144 L124 124" fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" />
          <polygon points="110,136 116,144 110,152 104,144" fill={accent} stroke="#0F172A" strokeWidth="1.5" />
        </g>
      )}

      {/* Shoulder Armor */}
      {isArmor && (
        <g>
          <path d="M72 128 Q84 114 96 126 L86 138 Z" fill={accent} stroke="#0F172A" strokeWidth="2.2" />
          <path d="M148 128 Q136 114 124 126 L134 138 Z" fill={accent} stroke="#0F172A" strokeWidth="2.2" />
        </g>
      )}
    </g>
  );
}

function renderHeadAndFace(gender: AvatarGender, action: AvatarAction) {
  return (
    <g>
      {/* Back Hair for Girl */}
      {gender === 'girl' && (
        <g>
          <path
            d="M66 80 Q52 118 60 156 Q72 162 82 146 Z"
            fill="#312E81"
            stroke="#1E1B4B"
            strokeWidth="2.4"
          />
          <path
            d="M154 80 Q168 118 160 156 Q148 162 138 146 Z"
            fill="#312E81"
            stroke="#1E1B4B"
            strokeWidth="2.4"
          />
        </g>
      )}

      {/* Ears */}
      <circle cx="69" cy="96" r="8" fill="#FDE2C8" stroke="#1E293B" strokeWidth="2.2" />
      <circle cx="151" cy="96" r="8" fill="#FDE2C8" stroke="#1E293B" strokeWidth="2.2" />

      {/* Head Base */}
      <rect
        x="71"
        y="52"
        width="78"
        height="72"
        rx="34"
        fill="#FDE2C8"
        stroke="#1E293B"
        strokeWidth="2.6"
      />

      {/* Rosy Cheeks */}
      <ellipse cx="85" cy="103" rx="6.5" ry="3.8" fill="#FB7185" opacity="0.45" />
      <ellipse cx="135" cy="103" rx="6.5" ry="3.8" fill="#FB7185" opacity="0.45" />

      {/* Eyes & Expressions */}
      {action === 'hurt' ? (
        <g stroke="#1E293B" strokeWidth="3" strokeLinecap="round" fill="none">
          <path d="M84 88 L95 94 L84 100" />
          <path d="M136 88 L125 94 L136 100" />
          <path d="M102 111 Q110 105 118 111" strokeWidth="2.5" />
        </g>
      ) : action === 'victory' ? (
        <g>
          <path d="M83 96 Q90 86 98 96" fill="none" stroke="#1E293B" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M122 96 Q130 86 137 96" fill="none" stroke="#1E293B" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M101 107 Q110 118 119 107 Z" fill="#FB7185" stroke="#1E293B" strokeWidth="2" />
        </g>
      ) : (
        <g>
          {/* Blinking Anime Eyes */}
          <g className="cha-blink" style={{ transformOrigin: '110px 93px' }}>
            <ellipse cx="91" cy="93" rx="7" ry="8.5" fill="#0F172A" />
            <ellipse cx="129" cy="93" rx="7" ry="8.5" fill="#0F172A" />
            <circle cx="88.5" cy="89.5" r="2.6" fill="#FFFFFF" />
            <circle cx="126.5" cy="89.5" r="2.6" fill="#FFFFFF" />
            <circle cx="93.5" cy="96" r="1.4" fill={gender === 'girl' ? '#F472B6' : '#38BDF8'} />
            <circle cx="131.5" cy="96" r="1.4" fill={gender === 'girl' ? '#F472B6' : '#38BDF8'} />
          </g>

          {/* Eyebrows */}
          {action === 'attack' || action === 'ultimate' ? (
            <g stroke="#1E293B" strokeWidth="2.8" strokeLinecap="round">
              <path d="M82 80 L98 84" />
              <path d="M138 80 L122 84" />
              <path d="M102 109 Q110 116 118 109" fill="none" strokeWidth="2.5" />
            </g>
          ) : (
            <g stroke="#1E293B" strokeWidth="2.2" strokeLinecap="round">
              <path d="M84 82 Q91 79 97 82" fill="none" />
              <path d="M123 82 Q129 79 136 82" fill="none" />
              <path d="M103 109 Q110 115 117 109" fill="none" strokeWidth="2.3" />
            </g>
          )}
        </g>
      )}

      {/* Front Hair */}
      {gender === 'boy' ? (
        <g>
          <path
            d="M68 86 Q64 46 110 42 Q156 46 152 86 Q142 66 130 74 Q118 58 106 74 Q94 60 84 74 Q74 66 68 86 Z"
            fill="#1E293B"
            stroke="#0F172A"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path d="M90 54 Q110 48 128 54" fill="none" stroke="#38BDF8" strokeWidth="2.4" strokeLinecap="round" opacity="0.7" />
        </g>
      ) : (
        <g>
          <path
            d="M66 90 Q64 44 110 42 Q156 44 154 90 Q144 68 132 76 Q118 62 110 76 Q102 62 88 76 Q76 68 66 90 Z"
            fill="#312E81"
            stroke="#1E1B4B"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path d="M88 54 Q110 48 132 54" fill="none" stroke="#F472B6" strokeWidth="2.4" strokeLinecap="round" opacity="0.75" />
        </g>
      )}
    </g>
  );
}

function renderHatLayer(hatId: string, color: string, accent: string) {
  switch (hatId) {
    case 'hat_boy_headband':
      return (
        <g>
          <rect x="69" y="61" width="82" height="12" rx="6" fill={color} stroke="#0F172A" strokeWidth="2.2" />
          <polygon points="110,63 116,67 110,71 104,67" fill={accent} stroke="#0F172A" strokeWidth="1.2" />
        </g>
      );

    case 'hat_boy_cap':
      return (
        <g>
          <path d="M70 64 Q110 34 150 64 Z" fill={color} stroke="#0F172A" strokeWidth="2.3" />
          <path d="M110 60 L166 64 Q162 72 110 68 Z" fill={color} stroke="#0F172A" strokeWidth="2.2" />
          <text x="108" y="57" textAnchor="middle" fill={accent} fontSize="13" fontWeight="900">
            π
          </text>
        </g>
      );

    case 'hat_boy_knight_helm':
      return (
        <g>
          <path d="M68 72 Q68 34 110 32 Q152 34 152 72 L140 68 Q110 56 80 68 Z" fill={color} stroke="#0F172A" strokeWidth="2.3" />
          <path d="M106 32 Q110 14 128 22 Q118 32 114 36 Z" fill={accent} stroke="#0F172A" strokeWidth="2" />
        </g>
      );

    case 'hat_boy_wizard':
      return (
        <g>
          <ellipse cx="110" cy="60" rx="52" ry="10" fill={color} stroke="#0F172A" strokeWidth="2.3" />
          <path d="M82 58 L112 12 L138 58 Z" fill={color} stroke="#0F172A" strokeWidth="2.3" strokeLinejoin="round" />
          <path d="M90 48 L130 48" stroke={accent} strokeWidth="4" />
        </g>
      );

    case 'hat_boy_prince_crown':
    case 'hat_girl_princess_crown':
      return (
        <g>
          <path
            d="M82 54 L78 28 L96 42 L110 22 L124 42 L142 28 L138 54 Z"
            fill={color}
            stroke="#0F172A"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <circle cx="110" cy="44" r="4.5" fill={accent} stroke="#0F172A" strokeWidth="1.4" />
          <circle cx="91" cy="46" r="3" fill={accent} />
          <circle cx="129" cy="46" r="3" fill={accent} />
        </g>
      );

    case 'hat_boy_dragon_helm':
      return (
        <g>
          <path d="M68 68 Q110 34 152 68 L138 64 Q110 52 82 64 Z" fill={color} stroke="#0F172A" strokeWidth="2.3" />
          <path d="M78 52 Q62 28 74 18 Q84 32 88 46 Z" fill={accent} stroke="#0F172A" strokeWidth="2" />
          <path d="M142 52 Q158 28 146 18 Q136 32 132 46 Z" fill={accent} stroke="#0F172A" strokeWidth="2" />
        </g>
      );

    case 'hat_girl_ribbon':
      return (
        <g>
          <polygon points="108,48 84,34 86,58" fill={color} stroke="#1E293B" strokeWidth="2" strokeLinejoin="round" />
          <polygon points="112,48 136,34 134,58" fill={color} stroke="#1E293B" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="110" cy="48" r="6" fill={accent} stroke="#1E293B" strokeWidth="2" />
        </g>
      );

    case 'hat_girl_cat_ears':
      return (
        <g>
          <path d="M74 58 L78 28 L98 48 Z" fill={color} stroke="#1E293B" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M146 58 L142 28 L122 48 Z" fill={color} stroke="#1E293B" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M80 52 L82 36 L93 48 Z" fill={accent} />
          <path d="M140 52 L138 36 L127 48 Z" fill={accent} />
        </g>
      );

    case 'hat_girl_beret':
      return (
        <g>
          <ellipse cx="114" cy="48" rx="42" ry="16" transform="rotate(-8 114 48)" fill={color} stroke="#1E293B" strokeWidth="2.3" />
          <polygon points="128,40 131,46 137,46 132,50 134,56 128,52 122,56 124,50 119,46 125,46" fill={accent} />
        </g>
      );

    case 'hat_girl_moon_tiara':
      return (
        <g>
          <path d="M82 54 Q110 42 138 54" fill="none" stroke={color} strokeWidth="4" strokeLinecap="round" />
          <path d="M104 34 A10 10 0 1 0 118 46 A8 8 0 1 1 104 34 Z" fill={accent} stroke="#1E293B" strokeWidth="1.5" />
        </g>
      );

    case 'hat_girl_phoenix_crest':
      return (
        <g>
          <path d="M86 52 L110 20 L134 52 Z" fill={color} stroke="#1E293B" strokeWidth="2.2" />
          <path d="M74 48 Q90 28 104 44" fill="none" stroke={accent} strokeWidth="4" strokeLinecap="round" />
          <path d="M146 48 Q130 28 116 44" fill="none" stroke={accent} strokeWidth="4" strokeLinecap="round" />
          <circle cx="110" cy="40" r="5" fill={accent} stroke="#1E293B" strokeWidth="1.4" />
        </g>
      );

    default:
      return null;
  }
}

function renderWeaponLayer(
  weaponId: string,
  color: string,
  accent: string,
  outfitColor: string
) {
  return (
    <g className="cha-weapon-arm" style={{ transformOrigin: '138px 134px' }}>
      {/* Right Arm + Hand */}
      <path d="M136 128 Q154 140 158 156" fill="none" stroke={outfitColor} strokeWidth="12" strokeLinecap="round" />
      <path d="M136 128 Q154 140 158 156" fill="none" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="158" cy="158" r="7.5" fill="#FDE2C8" stroke="#0F172A" strokeWidth="2" />

      {/* Weapon Graphic */}
      <g transform="translate(158, 154)">
        {weaponId.includes('bow') ? (
          <g>
            <path d="M-4 -42 Q26 0 -4 42" fill="none" stroke={color} strokeWidth="5.5" strokeLinecap="round" />
            <line x1="-4" y1="-40" x2="-4" y2="40" stroke={accent} strokeWidth="1.8" />
            <line x1="-10" y1="0" x2="26" y2="0" stroke={accent} strokeWidth="2.6" />
            <polygon points="26,-4 35,0 26,4" fill={accent} />
          </g>
        ) : weaponId.includes('wand') || weaponId.includes('staff') ? (
          <g>
            <line x1="0" y1="22" x2="14" y2="-48" stroke={color} strokeWidth="5.5" strokeLinecap="round" />
            <polygon
              points="14,-62 18,-51 29,-48 18,-44 14,-33 10,-44 -1,-48 10,-51"
              fill={accent}
              stroke="#0F172A"
              strokeWidth="1.6"
            />
          </g>
        ) : weaponId === 'weapon_butterfly_fan' ? (
          <g>
            <path d="M0 0 L-12 -36 Q14 -48 34 -22 Z" fill={color} stroke={accent} strokeWidth="2.4" />
            <line x1="0" y1="0" x2="12" y2="-36" stroke={accent} strokeWidth="1.5" />
          </g>
        ) : weaponId === 'weapon_thunder_hammer' ? (
          <g>
            <line x1="0" y1="18" x2="10" y2="-36" stroke="#78350F" strokeWidth="5" strokeLinecap="round" />
            <rect x="-4" y="-54" width="30" height="20" rx="4" fill={color} stroke="#0F172A" strokeWidth="2.2" />
            <polygon points="8,-50 14,-50 10,-44 15,-44 7,-36 10,-42 6,-42" fill={accent} />
          </g>
        ) : weaponId === 'weapon_dragon_spear' ? (
          <g>
            <line x1="-6" y1="30" x2="18" y2="-56" stroke="#7C2D12" strokeWidth="4.5" strokeLinecap="round" />
            <polygon points="18,-72 26,-48 18,-52 10,-48" fill={color} stroke={accent} strokeWidth="1.8" />
          </g>
        ) : (
          /* Sword / Greatsword / Light Blade */
          <g>
            <line x1="0" y1="12" x2="4" y2="-4" stroke="#475569" strokeWidth="5" strokeLinecap="round" />
            <rect x="-8" y="-8" width="24" height="6" rx="3" transform="rotate(14 4 -5)" fill={accent} stroke="#0F172A" strokeWidth="1.6" />
            <polygon
              points="4,-8 14,-66 20,-54 12,-6"
              fill={color}
              stroke="#0F172A"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <line x1="7" y1="-12" x2="14" y2="-54" stroke={accent} strokeWidth="2" strokeLinecap="round" />
          </g>
        )}
      </g>
    </g>
  );
}

/**
 * Multi-layered transparent SVG Chibi/Anime hero avatar with Boy/Girl styles,
 * equipped wardrobe items (aura, outfit, hat, weapon), and combat/idle animations.
 */
export function CartoonHeroAvatar({
  gender = 'boy',
  hatId = 'hat_none',
  outfitId,
  weaponId = 'weapon_wood_sword',
  auraId = 'aura_none',
  action = 'idle',
  size = 120,
  facing = 'right',
  className = '',
}: CartoonHeroAvatarProps) {
  const uid = useId().replace(/:/g, '');
  const [imgFailed, setImgFailed] = useState(false);
  const resolvedOutfitId =
    outfitId ?? (gender === 'girl' ? 'outfit_girl_uniform' : 'outfit_boy_uniform');

  const outfit = getWardrobeItem(resolvedOutfitId);
  const portraitSrc = resolveHeroStudioPortrait({ gender, outfitId: resolvedOutfitId });
  const glowColor = resolveHeroAuraColor({
    gender,
    outfitId: resolvedOutfitId,
    weaponId,
    auraId,
  });

  if (!imgFailed) {
    const tierRing =
      outfit?.tier === 'legend'
        ? 'ring-amber-400'
        : outfit?.tier === 'pro'
          ? 'ring-cyan-400'
          : 'ring-white/40';
    return (
      <div
        style={{
          width: size,
          height: size,
          boxShadow: `0 0 16px -3px ${glowColor}`,
          transform: facing === 'left' ? 'scaleX(-1)' : undefined,
        }}
        className={cn(
          'relative inline-flex shrink-0 select-none items-center justify-center overflow-hidden rounded-full bg-[#090E1C] ring-2',
          tierRing,
          className
        )}
        aria-label={`Nhân vật hoạt hình ${gender === 'girl' ? 'Nữ' : 'Nam'}`}
      >
        <img
          key={portraitSrc}
          src={portraitSrc}
          alt={`Nhân vật ${gender === 'girl' ? 'Nữ' : 'Nam'}`}
          loading="eager"
          decoding="async"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover object-top"
        />
      </div>
    );
  }
  const hat = getWardrobeItem(hatId);
  const weapon = getWardrobeItem(weaponId);
  const aura = getWardrobeItem(auraId);

  const outfitColor = outfit?.color ?? (gender === 'girl' ? '#EC4899' : '#0284C7');
  const outfitAccent = outfit?.accent ?? '#E2E8F0';
  const hatColor = hat?.color ?? '#94A3B8';
  const hatAccent = hat?.accent ?? '#CBD5E1';
  const weaponColor = weapon?.color ?? '#B45309';
  const weaponAccent = weapon?.accent ?? '#FDE68A';
  const auraColor = aura?.color ?? '#FBBF24';
  const auraAccent = aura?.accent ?? '#FEF08A';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 220 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn('inline-block shrink-0 select-none overflow-visible', className)}
      style={{
        transform: facing === 'left' ? 'scaleX(-1)' : undefined,
      }}
      aria-label={`Nhân vật hoạt hình ${gender === 'girl' ? 'Nữ' : 'Nam'}`}
    >
      <defs>
        <radialGradient id={`${uid}-frost`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={auraAccent} stopOpacity="0.8" />
          <stop offset="100%" stopColor={auraColor} stopOpacity="0" />
        </radialGradient>
      </defs>

      <style>{`
        @keyframes chaBreathe-${uid} {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-4px); }
        }
        @keyframes chaBlink-${uid} {
          0%, 92%, 100% { transform: scaleY(1); }
          96% { transform: scaleY(0.1); }
        }
        @keyframes chaSpin-${uid} {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes chaFlap-${uid} {
          0%, 100% { transform: scaleX(1) scaleY(1); }
          50% { transform: scaleX(0.92) scaleY(1.04); }
        }
        @keyframes chaSwing-${uid} {
          0% { transform: rotate(0deg); }
          35% { transform: rotate(-28deg); }
          70% { transform: rotate(46deg); }
          100% { transform: rotate(0deg); }
        }
        @keyframes chaLunge-${uid} {
          0% { transform: translateX(0px); }
          40% { transform: translateX(16px) scale(1.05); }
          100% { transform: translateX(0px); }
        }
        @keyframes chaHurt-${uid} {
          0%, 100% { transform: translateX(0px); }
          25% { transform: translateX(-8px) rotate(-4deg); }
          75% { transform: translateX(6px) rotate(3deg); }
        }
        @keyframes chaVictory-${uid} {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .${uid}-root .cha-spin-slow { animation: chaSpin-${uid} 14s linear infinite; }
        .${uid}-root .cha-wing-flap { animation: chaFlap-${uid} 2.4s ease-in-out infinite; }
        .${uid}-root .cha-blink { animation: chaBlink-${uid} 4.2s ease-in-out infinite; }
        .${uid}-idle { animation: chaBreathe-${uid} 2.6s ease-in-out infinite; }
        .${uid}-attack, .${uid}-ultimate { animation: chaLunge-${uid} 0.55s ease-out; }
        .${uid}-attack .cha-weapon-arm, .${uid}-ultimate .cha-weapon-arm { animation: chaSwing-${uid} 0.55s ease-out; }
        .${uid}-hurt { animation: chaHurt-${uid} 0.45s ease-in-out; }
        .${uid}-victory { animation: chaVictory-${uid} 0.9s ease-in-out infinite; }
      `}</style>

      <g className={`${uid}-root ${uid}-${action}`}>
        {/* 1. Aura Layer */}
        {renderAuraLayer(auraId, auraColor, auraAccent, uid)}

        {/* Ground Shadow */}
        <ellipse cx="110" cy="220" rx="44" ry="8" fill="#0F172A" opacity="0.24" />

        {/* 2. Body & Outfit Layer */}
        {renderOutfitLayer(gender, resolvedOutfitId, outfitColor, outfitAccent)}

        {/* 3. Head, Face & Hair Layer */}
        {renderHeadAndFace(gender, action)}

        {/* 4. Hat / Head Accessory Layer */}
        {renderHatLayer(hatId, hatColor, hatAccent)}

        {/* 5. Right Arm & Weapon Layer */}
        {renderWeaponLayer(weaponId, weaponColor, weaponAccent, outfitColor)}
      </g>
    </svg>
  );
}
