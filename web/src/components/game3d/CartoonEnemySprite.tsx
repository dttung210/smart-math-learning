import { cn } from '@/lib/utils';

export type EnemyState = 'idle' | 'hurt' | 'attack' | 'defeated';

export interface StageEnemyMeta {
  name: string;
  title: string;
  accent: string;
}

const BOSS_PORTRAITS: Record<number, string> = {
  6: '/images/game3d/boss-g6-dragon-3d.jpg',
  7: '/images/game3d/boss-g7-golem-3d.jpg',
  8: '/images/game3d/boss-g8-warlock-3d.jpg',
  9: '/images/game3d/boss-g9-viete-3d.jpg',
};

const BOSS_NAMES_BY_GRADE: Record<number, string> = {
  6: 'Hỏa Long Số Học',
  7: 'Golem Hình Học',
  8: 'Pháp Sư Phương Trình',
  9: 'Chúa Tể Hệ Thức Viète',
};

function resolveGrade(gradeNum?: number, bossName?: string): number {
  if (gradeNum && BOSS_PORTRAITS[gradeNum]) return gradeNum;
  const label = String(bossName || '').toLowerCase();
  if (label.includes('7') || label.includes('golem')) return 7;
  if (label.includes('8') || label.includes('warlock') || label.includes('phương trình')) return 8;
  if (label.includes('9') || label.includes('viète') || label.includes('viete')) return 9;
  return 6;
}

export function getStageEnemyMeta(
  stageNum: 1 | 2 | 3 | 4,
  gradeNum?: number,
  bossName?: string
): StageEnemyMeta {
  if (stageNum === 1) {
    return {
      name: 'Vệ Binh Đá Cổ Ngữ',
      title: 'Ải 1 • Thủ Môn Cầu Pha Lê',
      accent: '#10B981',
    };
  }
  if (stageNum === 2) {
    return {
      name: 'Chiến Binh Sét Tốc Độ',
      title: 'Ải 2 • Kỵ Sĩ Hành Lang',
      accent: '#FBBF24',
    };
  }
  if (stageNum === 3) {
    return {
      name: 'Thủ Hộ Tháp Hắc Ám',
      title: 'Ải 3 • Hộ Vệ Tầng Cao',
      accent: '#C084FC',
    };
  }
  const g = resolveGrade(gradeNum, bossName);
  return {
    name: bossName || BOSS_NAMES_BY_GRADE[g] || 'Trùm Cuối Toán Học',
    title: 'Ải 4 • Trùm Cuối Chương',
    accent: '#F43F5E',
  };
}

export interface CartoonEnemySpriteProps {
  stageNum: 1 | 2 | 3 | 4;
  gradeNum?: number;
  bossName?: string;
  state?: EnemyState;
  size?: number;
  className?: string;
}

export function CartoonEnemySprite({
  stageNum,
  gradeNum,
  bossName,
  state = 'idle',
  size = 122,
  className = '',
}: CartoonEnemySpriteProps) {
  const stateTransform =
    state === 'hurt'
      ? 'translate-x-3 scale-95 brightness-150'
      : state === 'attack'
        ? '-translate-x-5 scale-105'
        : state === 'defeated'
          ? 'scale-50 opacity-25 grayscale'
          : 'translate-x-0 scale-100';

  if (stageNum === 4) {
    const g = resolveGrade(gradeNum, bossName);
    const bossSrc = BOSS_PORTRAITS[g] || BOSS_PORTRAITS[6];
    return (
      <div
        style={{ width: size, height: size }}
        className={cn(
          'relative flex items-center justify-center transition-all duration-200 select-none',
          stateTransform,
          className
        )}
      >
        <div
          aria-hidden="true"
          className="absolute inset-1 rounded-full bg-gradient-to-tr from-rose-600/45 via-amber-500/35 to-rose-400/45 blur-md"
        />
        <img
          src={bossSrc}
          alt={bossName || 'Trùm Cuối'}
          loading="eager"
          decoding="async"
          style={{
            maskImage: 'radial-gradient(circle, black 58%, transparent 96%)',
            WebkitMaskImage: 'radial-gradient(circle, black 58%, transparent 96%)',
          }}
          className="relative h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      style={{ width: size, height: size }}
      className={cn(
        'relative flex items-center justify-center transition-all duration-200 select-none',
        stateTransform,
        className
      )}
    >
      {stageNum === 1 && (
        // Ải 1: Vệ Binh Đá Cổ Ngữ (Giáp đá ngọc bích, mắt vàng sáng, búa cổ ngữ)
        <svg viewBox="0 0 160 160" className="h-full w-full drop-shadow-[0_6px_12px_rgba(16,185,129,0.45)]">
          {/* Rune aura */}
          <circle cx="84" cy="84" r="56" fill="none" stroke="#34D399" strokeWidth="2.5" strokeDasharray="8 7" opacity="0.55" />
          {/* Stone legs */}
          <rect x="62" y="114" width="16" height="28" rx="5" fill="#065F46" stroke="#042F2E" strokeWidth="2.5" />
          <rect x="88" y="114" width="16" height="28" rx="5" fill="#065F46" stroke="#042F2E" strokeWidth="2.5" />
          {/* Heavy Stone Torso */}
          <polygon points="48,60 118,60 110,118 56,118" fill="#0F766E" stroke="#042F2E" strokeWidth="3" />
          <polygon points="66,72 100,72 95,104 71,104" fill="#10B981" opacity="0.65" />
          {/* Glowing Rune Core */}
          <polygon points="83,76 92,88 83,100 74,88" fill="#FBBF24" stroke="#FEF08A" strokeWidth="1.5" />
          {/* Stone Pauldrons */}
          <polygon points="34,58 58,54 54,82 36,78" fill="#115E59" stroke="#042F2E" strokeWidth="2.5" />
          <polygon points="108,54 132,58 130,78 112,82" fill="#115E59" stroke="#042F2E" strokeWidth="2.5" />
          {/* Golem Head + Glowing Yellow Eyes */}
          <rect x="60" y="28" width="46" height="36" rx="9" fill="#0D9488" stroke="#042F2E" strokeWidth="3" />
          <rect x="66" y="42" width="34" height="10" rx="4" fill="#042F2E" />
          <circle cx="75" cy="47" r="3.8" fill="#FACC15" />
          <circle cx="91" cy="47" r="3.8" fill="#FACC15" />
          {/* Rune Warhammer (Left-facing) */}
          <rect x="26" y="42" width="8" height="66" rx="3" fill="#78350F" stroke="#451A03" strokeWidth="2" />
          <rect x="14" y="28" width="32" height="22" rx="4" fill="#059669" stroke="#042F2E" strokeWidth="2.5" />
          <polygon points="30,33 35,39 30,45 25,39" fill="#FBBF24" />
        </svg>
      )}

      {stageNum === 2 && (
        // Ải 2: Chiến Binh Sét Tốc Độ (Giáp đen-vàng điện quang, song kiếm sét)
        <svg viewBox="0 0 160 160" className="h-full w-full drop-shadow-[0_6px_12px_rgba(251,191,36,0.5)]">
          {/* Lightning aura */}
          <polyline points="28,36 42,58 32,62 48,88" fill="none" stroke="#FDE047" strokeWidth="3" opacity="0.75" />
          <polyline points="132,32 118,54 128,58 114,82" fill="none" stroke="#FDE047" strokeWidth="3" opacity="0.75" />
          {/* Legs */}
          <rect x="65" y="112" width="12" height="30" rx="4" fill="#1E293B" stroke="#0F172A" strokeWidth="2.5" />
          <rect x="87" y="112" width="12" height="30" rx="4" fill="#1E293B" stroke="#0F172A" strokeWidth="2.5" />
          {/* Sleek Armor */}
          <polygon points="55,62 111,62 103,114 63,114" fill="#0F172A" stroke="#F59E0B" strokeWidth="2.8" />
          <polygon points="83,68 91,82 81,84 87,102 74,84 82,82" fill="#FACC15" />
          {/* Helmet + Visor */}
          <path d="M62,36 L83,20 L104,36 L102,60 L64,60 Z" fill="#1E293B" stroke="#F59E0B" strokeWidth="2.8" />
          <polygon points="67,44 99,44 95,52 71,52" fill="#FDE047" />
          {/* Twin Lightning Blades */}
          <polygon points="18,62 56,82 52,90 22,74" fill="#38BDF8" stroke="#FACC15" strokeWidth="2" />
          <polygon points="142,66 108,84 112,92 138,78" fill="#38BDF8" stroke="#FACC15" strokeWidth="2" />
        </svg>
      )}

      {stageNum === 3 && (
        // Ải 3: Thủ Hộ Tháp Hắc Ám (Giáp tím-bạc huyền bí, trường thương năng lượng)
        <svg viewBox="0 0 160 160" className="h-full w-full drop-shadow-[0_6px_14px_rgba(192,132,252,0.55)]">
          {/* Mystic Ring */}
          <circle cx="82" cy="80" r="58" fill="none" stroke="#C084FC" strokeWidth="2" strokeDasharray="6 6" opacity="0.6" />
          {/* Cloak & Robe Armor */}
          <polygon points="50,62 114,62 124,136 42,136" fill="#4C1D95" stroke="#1E1B4B" strokeWidth="3" />
          <polygon points="64,64 100,64 96,124 68,124" fill="#7E22CE" stroke="#CBD5E1" strokeWidth="2" />
          <circle cx="82" cy="84" r="9" fill="#E879F9" stroke="#FDE047" strokeWidth="2" />
          {/* Horned Silver Mask */}
          <polygon points="58,24 68,40 62,48" fill="#E2E8F0" stroke="#312E81" strokeWidth="2" />
          <polygon points="106,24 96,40 102,48" fill="#E2E8F0" stroke="#312E81" strokeWidth="2" />
          <rect x="63" y="32" width="38" height="34" rx="10" fill="#1E1B4B" stroke="#C084FC" strokeWidth="2.8" />
          <circle cx="74" cy="48" r="3.5" fill="#E879F9" />
          <circle cx="90" cy="48" r="3.5" fill="#E879F9" />
          {/* Energy Spear */}
          <line x1="28" y1="22" x2="54" y2="132" stroke="#CBD5E1" strokeWidth="5" strokeLinecap="round" />
          <polygon points="22,10 38,24 28,32 18,22" fill="#E879F9" stroke="#FDE047" strokeWidth="1.5" />
        </svg>
      )}
    </div>
  );
}
