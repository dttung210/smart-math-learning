export type RpgHeroClass = 'knight' | 'mage' | 'ranger';

export interface RpgHeroStats {
  defense: number;
  magic: number;
  speed: number;
}

export interface RpgHeroConfig {
  id: RpgHeroClass;
  icon: string;
  name: string;
  shortName: string;
  title: string;
  passive: string;
  passiveShort: string;
  stats: RpgHeroStats;
  accentGradient: string;
  activeBorderClass: string;
  badgeClass: string;
  barColorClass: string;
}

export interface StageRpgDialogue {
  speaker: string;
  speakerIcon: string;
  quote: string;
  heroReply: string;
}

const HERO_STORAGE_KEY = 'sml_rpg_hero_class';

export const RPG_HEROES: Record<RpgHeroClass, RpgHeroConfig> = {
  knight: {
    id: 'knight',
    icon: '⚔️',
    name: '⚔️ Hiệp Sĩ Đại Số',
    shortName: 'Hiệp Sĩ Đại Số',
    title: 'Vệ Binh Bất Bại',
    passive: 'Khởi đầu +1 Khiên (2 Khiên) & +1 Tim (4 Tim Ải 3–4)',
    passiveShort: '2 Khiên • 4 Tim (Ải 3–4)',
    stats: { defense: 95, magic: 60, speed: 65 },
    accentGradient: 'from-sky-500/25 via-indigo-500/20 to-cyan-500/15',
    activeBorderClass:
      'border-cyan-400 ring-2 ring-cyan-400/70 shadow-[0_0_24px_-4px_rgba(34,211,238,0.65)]',
    badgeClass: 'bg-cyan-500/20 text-cyan-200 border-cyan-400/40',
    barColorClass: 'from-cyan-400 to-indigo-400',
  },
  mage: {
    id: 'mage',
    icon: '🧙',
    name: '🧙 Pháp Sư Hình Học',
    shortName: 'Pháp Sư Hình Học',
    title: 'Bậc Thầy Phép Thuật',
    passive: 'Nạp kỹ năng mỗi Combo x2 & +20% sát thương Boss',
    passiveShort: 'Combo x2 Nạp Skill • +20% DMG Boss',
    stats: { defense: 65, magic: 98, speed: 75 },
    accentGradient: 'from-violet-500/25 via-fuchsia-500/20 to-purple-500/15',
    activeBorderClass:
      'border-fuchsia-400 ring-2 ring-fuchsia-400/70 shadow-[0_0_24px_-4px_rgba(232,121,249,0.65)]',
    badgeClass: 'bg-fuchsia-500/20 text-fuchsia-200 border-fuchsia-400/40',
    barColorClass: 'from-violet-400 to-fuchsia-400',
  },
  ranger: {
    id: 'ranger',
    icon: '🏹',
    name: '🏹 Thần Tốc Toán Học',
    shortName: 'Thần Tốc Toán Học',
    title: 'Xạ Thủ Tia Chớp',
    passive: '+20 giây mỗi ải & +50% điểm thưởng Combo',
    passiveShort: '+20s mỗi ải • +50% Combo',
    stats: { defense: 65, magic: 72, speed: 98 },
    accentGradient: 'from-emerald-500/25 via-amber-500/20 to-teal-500/15',
    activeBorderClass:
      'border-amber-400 ring-2 ring-amber-400/70 shadow-[0_0_24px_-4px_rgba(251,191,36,0.65)]',
    badgeClass: 'bg-amber-500/20 text-amber-200 border-amber-400/40',
    barColorClass: 'from-emerald-400 to-amber-400',
  },
};

export const RPG_HERO_ORDER: RpgHeroClass[] = ['knight', 'mage', 'ranger'];

function isValidHeroClass(val: unknown): val is RpgHeroClass {
  return val === 'knight' || val === 'mage' || val === 'ranger';
}

export function getSavedHeroClass(): RpgHeroClass {
  if (typeof window === 'undefined') return 'knight';
  try {
    const raw = window.localStorage.getItem(HERO_STORAGE_KEY);
    if (isValidHeroClass(raw)) return raw;
    return 'knight';
  } catch {
    return 'knight';
  }
}

export function saveHeroClass(cls: RpgHeroClass): void {
  if (typeof window === 'undefined') return;
  try {
    if (isValidHeroClass(cls)) {
      window.localStorage.setItem(HERO_STORAGE_KEY, cls);
    }
  } catch {
    // Ignore storage quota or private mode errors
  }
}

export interface RpgStageMeta {
  stageNum: 1 | 2 | 3 | 4;
  icon: string;
  title: string;
  shortLabel: string;
}

export const RPG_STAGE_META: Record<1 | 2 | 3 | 4, RpgStageMeta> = {
  1: { stageNum: 1, icon: '🌉', title: 'Cầu Pha Lê Tri Thức', shortLabel: 'Ải 1: Cầu Pha Lê' },
  2: { stageNum: 2, icon: '⚡', title: 'Hành Lang Chớp Nhoáng', shortLabel: 'Ải 2: Hành Lang' },
  3: { stageNum: 3, icon: '🗼', title: 'Tháp Ánh Sáng Thử Thách', shortLabel: 'Ải 3: Tháp Ánh Sáng' },
  4: { stageNum: 4, icon: '⚔️', title: 'Đấu Trường Trùm Cuối', shortLabel: 'Ải 4: Trùm Cuối' },
};

export function getStageRpgDialogue(
  stageNum: 1 | 2 | 3 | 4,
  chapterTitle: string,
  bossName: string,
  heroClass: RpgHeroClass
): StageRpgDialogue {
  const cleanChapter = (chapterTitle || 'Vương Quốc Toán Học').trim();
  const cleanBoss = (bossName || 'Trùm Cuối Chương').trim();

  if (stageNum === 1) {
    const replies: Record<RpgHeroClass, string> = {
      knight: 'Khiên Đại Số đã sẵn sàng! Mọi định lý sẽ được ghép nối chuẩn xác trên Cầu Pha Lê Tri Thức!',
      mage: 'Ánh sáng Hình Học sẽ soi rõ từng cặp công thức trên Cầu Pha Lê Tri Thức chỉ trong nháy mắt!',
      ranger: 'Tốc độ là chìa khóa! Cầu Pha Lê Tri Thức sẽ được khai thông trong tích tắc!',
    };
    return {
      speaker: 'Vệ Thần Cầu Pha Lê Tri Thức',
      speakerIcon: '🌉',
      quote: `Muốn bước vào vùng đất "${cleanChapter}", hãy nối đúng các mảnh ghép lý thuyết để khai thông Cầu Pha Lê Tri Thức!`,
      heroReply: replies[heroClass],
    };
  }

  if (stageNum === 2) {
    const replies: Record<RpgHeroClass, string> = {
      knight: 'Vững tay khiên, giữ nhịp xung phong — ta sẽ chinh phục Hành Lang Chớp Nhoáng này!',
      mage: 'Mỗi chuỗi Combo x2 sẽ nạp đầy phép thuật tăng tốc xuyên Hành Lang Chớp Nhoáng!',
      ranger: 'Hành Lang Chớp Nhoáng là sân nhà của ta! +20 giây và Combo tia chớp đã sẵn sàng!',
    };
    return {
      speaker: 'Vệ Thần Hành Lang Chớp Nhoáng',
      speakerIcon: '⚡',
      quote: `Bứt tốc xuyên qua Hành Lang Chớp Nhoáng của "${cleanChapter}"! Giữ chuỗi Combo để bứt phá thời gian!`,
      heroReply: replies[heroClass],
    };
  }

  if (stageNum === 3) {
    const replies: Record<RpgHeroClass, string> = {
      knight: 'Với 4 Tim và 2 Khiên kiên cố, không tầng Tháp Ánh Sáng nào cản nổi bước tiến của ta!',
      mage: 'Phép thuật lập luận sẽ phá vỡ mọi tầng Tháp Ánh Sáng Thử Thách — tiến thẳng lên đỉnh!',
      ranger: 'Nhanh, chuẩn và dứt khoát! Ta sẽ đoạt Chìa Khóa Trùm Cuối trước khi đồng hồ kịp cạn!',
    };
    return {
      speaker: 'Người Gác Tháp Ánh Sáng',
      speakerIcon: '🗼',
      quote: `10 tầng Tháp Ánh Sáng Thử Thách của "${cleanChapter}" ngày càng khắc nghiệt. Hãy bảo vệ sinh mệnh để đoạt Chìa Khóa Trùm Cuối!`,
      heroReply: replies[heroClass],
    };
  }

  const bossReplies: Record<RpgHeroClass, string> = {
    knight: `Đỡ lấy nhát kiếm Đại Số, ${cleanBoss}! Khiên thép và 4 Tim của ta sẽ kết liễu ngươi tại Đấu Trường Trùm Cuối!`,
    mage: `Phép thuật tăng cường +20% sát thương đã tích tụ! Chuẩn bị tan biến đi, ${cleanBoss}!`,
    ranger: `Bão tên Toán Học tốc độ tối đa! Ta sẽ hạ gục ${cleanBoss} ngay tại Đấu Trường Trùm Cuối!`,
  };
  return {
    speaker: cleanBoss,
    speakerIcon: '⚔️',
    quote: `Ngươi dám tiến vào Đấu Trường Trùm Cuối của "${cleanChapter}" sao? Hãy chứng minh bản lĩnh Toán học nếu muốn sống sót!`,
    heroReply: bossReplies[heroClass],
  };
}
