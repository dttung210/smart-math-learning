export interface PublicCatalogRow {
  video_id: string;
  video_title: string;
  drive_file_id: string;
  resource_key: string | null;
  duration_seconds: number | null;
  topic_id: string;
  topic_title: string;
  lesson_id: string;
  lesson_title: string;
  chapter_id: string;
  chapter_title: string;
  course_id: string;
  course_title: string;
}

export interface StudentCourseCard {
  id: string;
  title: string;
  description: string | null;
  cover_theme: string;
  totalVideos: number;
  watchedVideos: number;
  chapterCount: number;
}

export interface AdminNode {
  id: string;
  title: string;
  sort_order: number;
  status: 'draft' | 'published' | 'hidden';
  drive_folder_id: string | null;
  description?: string | null;
  cover_theme?: string | null;
  course_id?: string;
  chapter_id?: string;
  lesson_id?: string;
  updated_at?: string;
}

export interface AdminVideo {
  id: string;
  topic_id: string;
  title: string;
  drive_file_id: string;
  sort_order: number;
  status: 'draft' | 'published' | 'hidden';
  share_verified_at: string | null;
  updated_at?: string;
}

export interface StudentRecord {
  id: string;
  code: string;
  full_name: string;
  status: 'active' | 'locked';
  expires_at: string | null;
  single_session: boolean;
  note: string | null;
  courseIds: string[];
  activeSessions: number;
  last_login_at: string | null;
  watchedCount: number;
  totalVideosCount: number;
  created_at: string;
}

export interface IssuedCredential {
  id: string;
  code: string;
  full_name: string;
  expires_at: string;
  oneTimeSecret: string;
}

export interface VideoComment {
  id: string;
  author_role: 'student' | 'admin';
  author_name: string;
  author_code: string | null;
  content: string;
  created_at: string;
}

export interface StudentQuestion {
  id: string;
  user_id?: string;
  student_code?: string;
  student_name?: string;
  video_id: string | null;
  video_title: string | null;
  question: string;
  question_image?: string | null;
  answer: string | null;
  answer_image?: string | null;
  status: 'pending' | 'answered';
  created_at: string;
  answered_at: string | null;
  expires_at?: string | null;
}

export interface LessonInfographic {
  id: string;
  lesson_id: string;
  title: string;
  image_url: string;
  sort_order: number;
}

export interface ChapterFlashcard {
  id: string;
  chapter_id: string;
  card_a: string;
  card_b: string;
  sort_order: number;
}

export interface FlashcardScore {
  chapter_id: string;
  best_time_ms: number;
  best_flips: number;
  attempts: number;
}

export interface ArenaAttempt {
  id: string;
  user_id?: string;
  course_id: string;
  chapter_id: string;
  score: number;
  correct_count: number;
  total_count: number;
  time_ms: number;
  xp_earned: number;
  join_order: number;
  created_at: string;
}

export interface ArenaOverallEntry {
  rank: number;
  user_id: string;
  code: string;
  full_name: string;
  total_xp: number;
  arena_xp?: number;
  game_xp?: number;
  game_diamonds?: number;
  game_medals?: number;
  game_level?: number;
  chapters_done: number;
  total_score: number;
  first_joined_at: string | null;
  isMe?: boolean;
}

export interface ArenaChapterEntry {
  rank: number;
  user_id: string;
  code: string;
  full_name: string;
  score: number;
  correct_count: number;
  total_count: number;
  time_ms: number;
  xp_earned: number;
  join_order: number;
  created_at: string;
  isMe?: boolean;
}

export interface ArenaChapterInfo {
  id: string;
  course_id: string;
  course_title: string;
  title: string;
  flashcard_count: number;
}

export function getArenaRank(xp: number) {
  const tiers = [
    { min: 0, title: 'Tân binh Toán học', icon: '🌱', color: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200' },
    { min: 100, title: 'Học giả Chăm chỉ', icon: '📘', color: 'bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-200' },
    { min: 300, title: 'Kiện tướng Lý thuyết', icon: '⚡', color: 'bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-200' },
    { min: 600, title: 'Cao thủ Công thức', icon: '🏆', color: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-200' },
    { min: 1000, title: 'Thần đồng Toán học', icon: '👑', color: 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-200' },
  ];
  let idx = 0;
  for (let i = tiers.length - 1; i >= 0; i--) {
    if (xp >= tiers[i].min) {
      idx = i;
      break;
    }
  }
  const cur = tiers[idx];
  const next = idx + 1 < tiers.length ? tiers[idx + 1] : null;
  const pct = next ? Math.min(100, Math.round(((xp - cur.min) / (next.min - cur.min)) * 100)) : 100;
  return { ...cur, nextTitle: next?.title || null, nextMin: next?.min || null, progressPct: pct };
}

export interface AdminDashboardData {
  ok: true;
  ownerEmail: string;
  settings: Record<string, string>;
  catalog: {
    courses: AdminNode[];
    chapters: AdminNode[];
    lessons: AdminNode[];
    topics: AdminNode[];
    videos: AdminVideo[];
  };
  infographics?: LessonInfographic[];
  flashcards?: ChapterFlashcard[];
  likeCounts?: Record<string, number>;
  commentCounts?: Record<string, number>;
  questions?: StudentQuestion[];
  pendingQuestionsCount?: number;
  students: StudentRecord[];
  announcements?: Array<{ id: string; content: string; tone: string; active: number; created_at: string }>;
  audits: Array<{
    id: string;
    actor_id: string;
    actor_role: string;
    action: string;
    entity_id: string | null;
    result: string;
    detail: string | null;
    created_at: string;
  }>;
}

export async function apiRequest<T = any>(
  path: string,
  method: 'GET' | 'POST' = 'GET',
  body?: unknown
): Promise<T> {
  const res = await fetch(path, {
    method,
    credentials: 'same-origin',
    headers: body !== undefined ? { 'Content-Type': 'application/json' } : undefined,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({ ok: false, error: `Lỗi HTTP ${res.status}` }));
  if (!res.ok || data.ok === false) {
    throw new Error(data.error || data.message || data.code || `Yêu cầu thất bại (${res.status})`);
  }
  return data as T;
}

export async function compressImageToDataUrl(file: File, maxDim = 1000, quality = 0.75): Promise<string> {
  if (!file.type.startsWith('image/')) {
    throw new Error('Vui lòng chọn tệp hình ảnh (PNG, JPG, WEBP).');
  }
  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Không thể đọc hình ảnh này.'));
      el.src = objectUrl;
    });
    const ratio = Math.min(1, maxDim / Math.max(img.width, img.height));
    const width = Math.max(1, Math.round(img.width * ratio));
    const height = Math.max(1, Math.round(img.height * ratio));
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Trình duyệt không hỗ trợ nén ảnh.');
    ctx.drawImage(img, 0, 0, width, height);
    let dataUrl = canvas.toDataURL('image/webp', quality);
    if (!dataUrl.startsWith('data:image/webp')) {
      dataUrl = canvas.toDataURL('image/jpeg', quality);
    }
    if (dataUrl.length > 480000) {
      dataUrl = canvas.toDataURL('image/jpeg', 0.55);
    }
    if (dataUrl.length > 500000) {
      throw new Error('Ảnh quá nặng sau khi nén. Vui lòng chọn ảnh nhỏ hơn hoặc cắt bớt.');
    }
    return dataUrl;
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

export function formatRemaining48h(expiresAt?: string | null, createdAt?: string | null): string {
  const parseUtc = (s?: string | null) => {
    if (!s) return NaN;
    const norm = s.includes('T') ? s : s.replace(' ', 'T') + 'Z';
    return Date.parse(norm);
  };
  let expMs = parseUtc(expiresAt);
  if (Number.isNaN(expMs)) {
    const crMs = parseUtc(createdAt);
    if (!Number.isNaN(crMs)) expMs = crMs + 48 * 3600 * 1000;
  }
  if (Number.isNaN(expMs)) return 'Tự xóa sau 48h';
  const diffMs = expMs - Date.now();
  if (diffMs <= 0) return 'Sắp tự xóa';
  const hours = Math.floor(diffMs / 3600000);
  const mins = Math.floor((diffMs % 3600000) / 60000);
  if (hours >= 1) return `Tự xóa sau ${hours}g ${mins}p`;
  return `Tự xóa sau ${Math.max(1, mins)} phút`;
}

// ================= VIOEDU GAME TYPES & CONSTANTS =================

export interface GameStageInfo {
  grade: number;
  chapter_id: string;
  chapter_title: string;
  total_questions: number;
  theory_count: number;
  practice_count: number;
}

export interface GameQuestionPublic {
  id: string;
  grade: number;
  chapter_id: string;
  chapter_title: string;
  question_type: 'practice' | 'theory';
  difficulty: 'easy' | 'medium' | 'hard';
  stem: string;
  opt_a: string;
  opt_b: string;
  opt_c: string;
  opt_d: string;
  image_url?: string | null;
}

export interface GameQuestionAdmin extends GameQuestionPublic {
  course_id: string;
  pattern_key: string;
  correct_opt: 'A' | 'B' | 'C' | 'D';
  explanation: string;
  status: 'published' | 'hidden';
}

export interface GameCampaignProgress {
  chapter_id: string;
  grade: number;
  stage1_done: number;
  stage2_done: number;
  stage3_done: number;
  stage4_done: number;
  medal_earned: number;
  tier_unlocked?: number;
  crown_earned?: number;
  secret_quests_done?: string;
}

export function getChapterLore(grade: number, chapterTitle: string) {
  const t = String(chapterTitle || '').toLowerCase();
  if (t.includes('tập hợp') || t.includes('chia hết') || t.includes('số tự nhiên')) {
    return {
      realm: 'Thành Cổ Số Tự Nhiên',
      bossName: 'Rồng Cổ Đại ƯCLN',
      bossEmoji: '🐉',
      taunt: '“Hãy chứng minh bản lĩnh chia hết và lũy thừa trước khi bước qua cổng thành!”',
    };
  }
  if (t.includes('số nguyên') || t.includes('số hữu tỉ') || t.includes('số thực')) {
    return {
      realm: 'Hẻm Núi Trục Số',
      bossName: 'Thủ Lĩnh Âm Dương',
      bossEmoji: '⚔️',
      taunt: '“Dấu âm hay dấu dương? Sai một dấu là mất tim ngay lập tức!”',
    };
  }
  if (t.includes('phân số') || t.includes('thập phân') || t.includes('tỉ lệ')) {
    return {
      realm: 'Tháp Cân Bằng Tỉ Lệ',
      bossName: 'Thiết Giáp Tỉ Lệ',
      bossEmoji: '🦾',
      taunt: '“Chỉ những chiến binh rút gọn chuẩn xác mới vượt qua được cỗ máy tỉ số!”',
    };
  }
  if (t.includes('đa thức') || t.includes('hằng đẳng thức') || t.includes('phân thức')) {
    return {
      realm: 'Lâu Đài Hằng Đẳng Thức',
      bossName: 'Phù Thủy Đa Thức',
      bossEmoji: '🧙‍♂️',
      taunt: '“7 Hằng đẳng thức là chìa khóa duy nhất phá giải ma trận biến số của ta!”',
    };
  }
  if (t.includes('căn bậc')) {
    return {
      realm: 'Thung Lũng Căn Thức',
      bossName: 'Thạch Tinh √a',
      bossEmoji: '🪨',
      taunt: '“Quên điều kiện xác định và dấu giá trị tuyệt đối là cái bẫy chết người!”',
    };
  }
  if (t.includes('hệ') || t.includes('bất phương trình') || t.includes('hàm số') || t.includes('bậc hai')) {
    return {
      realm: 'Đỉnh Parabol Huyền Bí',
      bossName: 'Chúa Tể Viète',
      bossEmoji: '👹',
      taunt: '“Tính Delta và định lí Viète nhanh như chớp nếu muốn giữ vững 3 trái tim!”',
    };
  }
  if (t.includes('tam giác') || t.includes('tứ giác') || t.includes('đường tròn') || t.includes('thalès') || t.includes('hình')) {
    return {
      realm: 'Thánh Địa Hình Học',
      bossName: 'Hộ Vệ Compa Vàng',
      bossEmoji: '🏛️',
      taunt: '“Góc nội tiếp, tiếp tuyến hay đồng dạng — hãy quan sát thật tinh tường!”',
    };
  }
  if (t.includes('xác suất') || t.includes('dữ liệu') || t.includes('tần số') || t.includes('biểu đồ')) {
    return {
      realm: 'Đài Thiên Văn Xác Suất',
      bossName: 'Nhà Tiên Tri Dữ Liệu',
      bossEmoji: '🔮',
      taunt: '“Đọc chuẩn từng tỉ lệ và không gian mẫu để giải mã vận mệnh!”',
    };
  }
  return {
    realm: `Vương Quốc Toán ${grade}`,
    bossName: `Đại Boss Toán ${grade}`,
    bossEmoji: '🐉',
    taunt: '“Hoàn thành cả 4 Ải liên hoàn để khắc tên lên Bảng Vàng Vương Quốc!”',
  };
}

export interface GameRewardRedemption {
  id: string;
  reward_id: string;
  reward_name: string;
  cost_diamonds: number;
  voucher_code: string;
  status: string;
  created_at: string;
}

export interface GameWallet {
  user_id: string;
  total_xp: number;
  level?: number;
  diamonds: number;
  avatar_frame: string;
  unlocked_frames: string[];
  vip_title?: string;
  unlocked_titles?: string[];
  active_pet?: string;
  unlocked_pets?: string[];
  active_banner?: string;
  unlocked_banners?: string[];
  chapter_medals?: number;
  wrong_count?: number;
  best_blitz_score?: number;
  best_combo?: number;
  best_tower_floor?: number;
  bosses_defeated?: number;
  daily_streak?: number;
  last_play_date?: string;
  daily_claimed_today?: string[];
  unlocked_badges?: string[];
  checkin_streak?: number;
  last_checkin_date?: string;
  checked_in_today?: boolean;
}

export const GAME_BADGES = [
  { id: 'stage1_explorer', name: 'Khai Phá Lý Thuyết', desc: 'Hoàn thành Ải 1 (Ghép cặp & Đúng/Sai) đầu tiên', emoji: '🧭' },
  { id: 'first_win', name: 'Người Mở Đường', desc: 'Hoàn thành trọn vẹn 4 Ải của 1 Chương đầu tiên', emoji: '🚩' },
  { id: 'perfect_3star', name: 'Chiến Thần 3 Sao', desc: 'Đạt điểm tuyệt đối (3 ⭐) khi đánh bại Boss Chương', emoji: '🌟' },
  { id: 'combo_5', name: 'Chuỗi Hủy Diệt x5', desc: 'Trả lời đúng liên tiếp ít nhất 5 câu trong một lượt', emoji: '🔥' },
  { id: 'blitz_pro', name: 'Tia Chớp 60 Giây', desc: 'Ghi từ 60 điểm trở lên ở Ải 2 (Đường Đua Tia Chớp)', emoji: '⚡' },
  { id: 'tower_climber', name: 'Chinh Phục Tháp Cao', desc: 'Vượt từ Tầng 5 trở lên ở Ải 3 (Tháp 3 Tim)', emoji: '🏰' },
  { id: 'boss_slayer', name: 'Kẻ Diệt Boss Toán', desc: 'Hạ gục thành công ít nhất 1 Đại Boss Chương', emoji: '🐉' },
  { id: 'medal_3', name: 'Sưu Tầm 3 Huy Chương', desc: 'Hoàn tất 4/4 Ải của ít nhất 3 Chương SGK', emoji: '🥉' },
  { id: 'scholar_5_stages', name: 'Học Giả 5 Huy Chương', desc: 'Hoàn tất 4/4 Ải của ít nhất 5 Chương SGK', emoji: '🥈' },
  { id: 'streak_3', name: 'Bền Bỉ 3 Ngày', desc: 'Duy trì chuỗi luyện tập 3 ngày liên tiếp', emoji: '📅' },
  { id: 'mistake_slayer', name: 'Không Chịu Khuất Phục', desc: 'Kiên trì vượt qua lỗi sai để chinh phục Ải khó', emoji: '🛡️' },
  { id: 'diamond_rich', name: 'Đại Gia Kim Cương', desc: 'Tích lũy từ 100 Kim cương trở lên để mua trang bị', emoji: '💎' },
  { id: 'vip_collector', name: 'Danh Hiệu Vinh Quang', desc: 'Sở hữu ít nhất 1 Danh hiệu VIP hoặc Khung cao cấp', emoji: '👑' },
  { id: 'gift_hunter', name: 'Thợ Săn Quà Lớp', desc: 'Đổi thành công 1 Phiếu Quà Thực Tế của lớp', emoji: '🎁' },
  { id: 'math_king', name: 'Vua Vương Quốc Toán', desc: 'Chinh phục nhiều Chương và dẫn đầu Bảng Vàng', emoji: '🏆' },
] as const;

export interface GameStageAttempt {
  chapter_id: string;
  grade: number;
  score: number;
  stars: number;
  correct_count: number;
  total_count: number;
  time_ms: number;
  xp_earned: number;
  diamonds_earned: number;
  join_order: number;
  created_at: string;
}

export interface GameLeaderboardEntry {
  rank: number;
  user_id: string;
  code: string;
  full_name: string;
  total_xp: number;
  diamonds: number;
  avatar_frame: string;
  vip_title?: string;
  active_pet?: string;
  active_banner?: string;
  owned_artifacts?: string[];
  chapter_medals?: number;
  best_blitz_score?: number;
  best_tower_floor?: number;
  bosses_defeated?: number;
  chapters_done: number;
  total_stars: number;
  isMe?: boolean;
}

export function getGameLevelInfo(totalXp: number) {
  const safeXp = Math.max(0, Math.floor(Number(totalXp) || 0));
  const level = Math.min(100, Math.floor(safeXp / 300) + 1);
  const isMaxLevel = level >= 100;
  const xpInLevel = isMaxLevel ? 300 : safeXp % 300;
  const pct = isMaxLevel ? 100 : Math.max(3, Math.round((xpInLevel / 300) * 100));

  const tier =
    level >= 95
      ? { title: '👑 Tối Thượng Toán Học', color: 'from-amber-400 via-yellow-300 to-rose-400 text-slate-950' }
      : level >= 80
        ? { title: '🐉 Huyền Thoại Vương Quốc', color: 'from-rose-500 to-amber-500 text-white' }
        : level >= 70
          ? { title: '🏆 Kiện Tướng Toán Học', color: 'from-fuchsia-600 to-pink-500 text-white' }
          : level >= 60
            ? { title: '🏛️ Đại Sư Phương Trình', color: 'from-indigo-600 to-violet-600 text-white' }
            : level >= 50
              ? { title: '⚔️ Chiến Thần Tư Duy', color: 'from-orange-500 to-rose-600 text-white' }
              : level >= 40
                ? { title: '🔮 Pháp Sư Đại Số', color: 'from-purple-600 to-indigo-600 text-white' }
                : level >= 30
                  ? { title: '🛡️ Hiệp Sĩ Hình Học', color: 'from-sky-600 to-blue-700 text-white' }
                  : level >= 20
                    ? { title: '🧭 Thám Hiểm Số Học', color: 'from-cyan-600 to-teal-600 text-white' }
                    : level >= 10
                      ? { title: '📘 Học Giả Chăm Chỉ', color: 'from-emerald-600 to-teal-600 text-white' }
                      : { title: '🌱 Tân Binh Toán Học', color: 'from-teal-600 to-emerald-600 text-white' };

  return {
    level,
    isMaxLevel,
    xpInLevel,
    xpPerLevel: 300,
    pct,
    title: tier.title,
    badgeGradient: tier.color,
  };
}

export const GAME_AVATAR_FRAMES = [
  { id: 'default', name: 'Tân Binh Mặc Định', cost: 0, sparkle: false, ring: 'ring-2 ring-teal-500 bg-teal-600 text-white', emoji: '🎓' },
  { id: 'emerald', name: 'Học Giả Ngọc Bích', cost: 300, sparkle: false, ring: 'ring-4 ring-emerald-400 bg-gradient-to-br from-emerald-500 to-teal-700 text-white', emoji: '🌿' },
  { id: 'gold', name: 'Huy Chương Vàng', cost: 600, sparkle: false, ring: 'ring-4 ring-amber-400 bg-gradient-to-br from-amber-500 to-orange-600 text-white', emoji: '🏆' },
  { id: 'ice', name: 'Băng Tuyết Hoàng Gia', cost: 900, sparkle: false, ring: 'ring-4 ring-sky-300 bg-gradient-to-br from-sky-500 to-indigo-700 text-white', emoji: '❄️' },
  { id: 'fire', name: 'Hỏa Diệm Chiến Thần', cost: 1300, sparkle: false, ring: 'ring-4 ring-rose-400 bg-gradient-to-br from-rose-500 to-orange-600 text-white', emoji: '🔥' },
  { id: 'galaxy', name: 'Tia Chớp Vũ Trụ', cost: 1700, sparkle: false, ring: 'ring-4 ring-indigo-400 bg-gradient-to-br from-indigo-600 to-purple-700 text-white', emoji: '⚡' },
  { id: 'crown_gold', name: '✨ Vương Miện Hoàng Kim', cost: 2000, sparkle: true, ring: 'ring-4 ring-yellow-300 bg-gradient-to-br from-amber-400 via-yellow-500 to-orange-600 text-slate-950 shadow-[0_0_24px_rgba(250,204,21,0.85)]', emoji: '👑' },
  { id: 'dragon_star', name: '✨ Rồng Thần Tinh Tú', cost: 2600, sparkle: true, ring: 'ring-4 ring-cyan-300 bg-gradient-to-br from-indigo-600 via-purple-600 to-cyan-500 text-white shadow-[0_0_24px_rgba(56,189,248,0.85)]', emoji: '🐉' },
  { id: 'phoenix', name: '✨ Phượng Hoàng Bất Tử', cost: 3200, sparkle: true, ring: 'ring-4 ring-orange-300 bg-gradient-to-br from-rose-600 via-orange-500 to-yellow-400 text-white shadow-[0_0_26px_rgba(251,146,60,0.9)]', emoji: '🦅' },
  { id: 'nebula', name: '✨ Tinh Vân Thiên Hà', cost: 3800, sparkle: true, ring: 'ring-4 ring-fuchsia-300 bg-gradient-to-br from-violet-600 via-fuchsia-500 to-sky-400 text-white shadow-[0_0_26px_rgba(232,121,249,0.9)]', emoji: '🌌' },
  { id: 'diamond', name: '✨ Đế Vương Kim Cương', cost: 4400, sparkle: true, ring: 'ring-4 ring-cyan-200 bg-gradient-to-br from-cyan-400 via-sky-500 to-indigo-700 text-white shadow-[0_0_28px_rgba(34,211,238,0.95)]', emoji: '💎' },
  { id: 'cosmic', name: '✨ Thần Sáng Tạo Toán Học', cost: 5000, sparkle: true, ring: 'ring-4 ring-amber-200 bg-gradient-to-br from-amber-400 via-fuchsia-600 to-teal-400 text-white shadow-[0_0_32px_rgba(251,191,36,0.98)]', emoji: '🌟' },
] as const;

export const GAME_VIP_TITLES = [
  { id: 'diligent_warrior', name: '⚔️ Chiến Binh Chăm Chỉ', cost: 800, sparkle: false, badgeClass: 'bg-teal-600 text-white' },
  { id: 'boss_hunter', name: '🐉 Kẻ Săn Boss', cost: 1400, sparkle: false, badgeClass: 'bg-rose-600 text-white' },
  { id: 'mind_master', name: '✨ 🧠 Bậc Thầy Tư Duy', cost: 2000, sparkle: true, badgeClass: 'bg-gradient-to-r from-indigo-600 to-cyan-500 text-white shadow-[0_0_14px_rgba(56,189,248,0.7)]' },
  { id: 'speed_prodigy', name: '✨ ⚡ Quán Quân Siêu Tốc', cost: 2700, sparkle: true, badgeClass: 'bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 shadow-[0_0_14px_rgba(251,191,36,0.75)]' },
  { id: 'unbeatable_legend', name: '✨ 🔥 Huyền Thoại Bất Bại', cost: 3400, sparkle: true, badgeClass: 'bg-gradient-to-r from-rose-600 via-fuchsia-600 to-amber-500 text-white shadow-[0_0_16px_rgba(244,63,94,0.8)]' },
  { id: 'thay_tung_legend', name: '✨ 👑 Độc Cô Cầu Bại Toán Học', cost: 4000, sparkle: true, badgeClass: 'bg-gradient-to-r from-yellow-300 via-amber-400 to-rose-400 text-slate-950 shadow-[0_0_18px_rgba(250,204,21,0.95)]' },
] as const;

export const GAME_PETS = [
  { id: 'pet_cat', name: 'Mèo Máy Tính', emoji: '🐱', cost: 1000, sparkle: false, desc: 'Đồng hành đáng yêu cổ vũ em trên mỗi chặng đua.' },
  { id: 'pet_owl', name: 'Cú Thông Thái', emoji: '🦉', cost: 1800, sparkle: false, desc: 'Biểu tượng trí tuệ Toán học bay cạnh khung Avatar.' },
  { id: 'pet_dragon', name: '✨ Rồng Con Lửa', emoji: '🐲', cost: 2800, sparkle: true, desc: 'Linh vật thần thoại tỏa sáng rực rỡ trên Bảng Vàng!' },
  { id: 'pet_unicorn', name: '✨ Kỳ Lân Ánh Sáng', emoji: '🦄', cost: 3600, sparkle: true, desc: 'Linh vật quý hiếm nhất với vầng hào quang lấp lánh!' },
] as const;

export const GAME_PROFILE_BANNERS = [
  {
    id: 'default',
    name: '🌊 Đại Dương Ngọc Bích',
    cost: 0,
    sparkle: false,
    desc: 'Nền tiêu chuẩn thanh lịch của Vương Quốc Toán Học.',
    bgClass: 'bg-gradient-to-r from-[#062E30] via-[#0A4E4E] to-[#0D2129]',
  },
  {
    id: 'thunder_storm',
    name: '⚡ Bão Tố Sấm Sét',
    cost: 1600,
    sparkle: false,
    desc: 'Nền điện quang xanh lam–tím đậm phong cách siêu tốc.',
    bgClass: 'bg-gradient-to-r from-[#0F172A] via-[#1E3A8A] to-[#312E81]',
  },
  {
    id: 'phoenix_lava',
    name: '✨ 🔥 Dung Nham Phượng Hoàng',
    cost: 2400,
    sparkle: true,
    desc: 'Nền hoàng gia đỏ cam rực cháy kèm hạt sáng lấp lánh!',
    bgClass: 'bg-gradient-to-r from-[#450A0A] via-[#9A3412] to-[#7C2D12] ring-2 ring-amber-400/80',
  },
  {
    id: 'aurora_galaxy',
    name: '✨ 🌌 Dải Ngân Hà Cực Quang',
    cost: 3200,
    sparkle: true,
    desc: 'Nền vũ trụ cực quang tím–ngọc chuyển sắc rực rỡ!',
    bgClass: 'bg-gradient-to-r from-[#1E1B4B] via-[#581C87] to-[#0F766E] ring-2 ring-cyan-300/80',
  },
  {
    id: 'royal_gold',
    name: '✨ 👑 Cung Điện Hoàng Kim',
    cost: 4400,
    sparkle: true,
    desc: 'Nền vàng kim vương giả biểu tượng cho Thủ Khoa Toàn Khối!',
    bgClass: 'bg-gradient-to-r from-[#451A03] via-[#B45309] to-[#78350F] ring-2 ring-yellow-300/90',
  },
  {
    id: 'supreme_diamond',
    name: '✨ 💎 Đế Chế Kim Cương Chí Tôn',
    cost: 6000,
    sparkle: true,
    desc: 'Giao diện hồ sơ tối thượng ánh lăng kính pha lê độc quyền!',
    bgClass: 'bg-gradient-to-r from-[#083344] via-[#4C1D95] to-[#831843] ring-2 ring-amber-300 shadow-[0_0_32px_rgba(56,189,248,0.45)]',
  },
] as const;

export const GAME_LEGENDARY_ARTIFACTS = [
  {
    id: 'pythagore_compass',
    name: 'La Bàn Pythagore Hoàng Kim',
    emoji: '🧭',
    tier: 'THẦN THOẠI',
    desc: 'Bảo vật hình học cổ đại tỏa ánh sáng vàng kim trong Tủ Bảo Vật & trên Hồ sơ.',
    cost: 2000,
    cardClass: 'border-amber-400/90 bg-gradient-to-br from-[#1B192E] via-[#26203C] to-[#132234] text-white',
    badgeClass: 'bg-amber-400 text-slate-950',
  },
  {
    id: 'geometry_orb',
    name: 'Quả Cầu Pha Lê Hình Học',
    emoji: '🔮',
    tier: 'TRUYỀN THUYẾT',
    desc: 'Chứa đựng sức mạnh không gian đa chiều, phát hào quang tím–lam quý hiếm.',
    cost: 3000,
    cardClass: 'border-fuchsia-400/90 bg-gradient-to-br from-[#231238] via-[#34164D] to-[#13203B] text-white',
    badgeClass: 'bg-fuchsia-400 text-slate-950',
  },
  {
    id: 'equation_sword',
    name: 'Thánh Kiếm Phương Trình',
    emoji: '⚔️',
    tier: 'TRUYỀN THUYẾT',
    desc: 'Vũ khí tối thượng của Chiến Thần Đại Số — trưng bày vĩnh viễn trên Hồ sơ.',
    cost: 4000,
    cardClass: 'border-cyan-400/90 bg-gradient-to-br from-[#0A1F33] via-[#12304D] to-[#1E1B4B] text-white',
    badgeClass: 'bg-cyan-300 text-slate-950',
  },
  {
    id: 'dragon_gem',
    name: 'Ngọc Rồng Thủ Khoa',
    emoji: '🐉',
    tier: 'CHÍ TÔN',
    desc: 'Báu vật nghìn năm dành riêng cho những học sinh chinh phục hàng chục Chương Toán.',
    cost: 5600,
    cardClass: 'border-rose-400/90 bg-gradient-to-br from-[#2D0D1E] via-[#4A1228] to-[#1E1B3A] text-white',
    badgeClass: 'bg-rose-400 text-slate-950',
  },
  {
    id: 'math_emperor_crown',
    name: 'Vương Miện Đế Vương Toán Học',
    emoji: '👑',
    tier: 'ĐỘC TÔN',
    desc: 'Bảo vật cao quý nhất toàn Vương Quốc Toán Học — biểu tượng đỉnh cao vinh quang!',
    cost: 7000,
    cardClass: 'border-yellow-300 bg-gradient-to-br from-[#2B1B05] via-[#4E2A08] to-[#1E1436] text-white shadow-[0_0_24px_rgba(250,204,21,0.35)]',
    badgeClass: 'bg-gradient-to-r from-yellow-300 to-amber-400 text-slate-950',
  },
] as const;

// ================= STUDENT CARTOON AVATAR & WARDROBE APIs =================
import type { AvatarGender, StudentWardrobeState, WardrobeItem } from './wardrobeCatalog';

export async function getStudentWardrobe() {
  return apiRequest<{ ok: true; wardrobe: StudentWardrobeState; diamonds: number }>(
    '/api/student/wardrobe',
    'GET'
  );
}

export async function chooseStudentGender(gender: AvatarGender) {
  return apiRequest<{ ok: true; wardrobe: StudentWardrobeState }>(
    '/api/student/wardrobe/choose-gender',
    'POST',
    { gender }
  );
}

export async function buyWardrobeItem(itemId: string) {
  return apiRequest<{ ok: true; wardrobe: StudentWardrobeState; diamonds: number; item: WardrobeItem }>(
    '/api/student/wardrobe/buy',
    'POST',
    { itemId }
  );
}

export async function equipWardrobeItems(slots: {
  hatId?: string;
  outfitId?: string;
  weaponId?: string;
  auraId?: string;
  shieldId?: string;
  wingId?: string;
  petId?: string;
  supercarId?: string;
}) {
  return apiRequest<{ ok: true; wardrobe: StudentWardrobeState }>(
    '/api/student/wardrobe/equip',
    'POST',
    slots
  );
}

export interface PublicLeaderboardEntry {
  rank: number;
  user_id: string;
  code: string;
  full_name: string;
  class_label?: string;
  ranked_score: number;
  total_xp: number;
  diamonds: number;
  total_stars: number;
  chapters_done: number;
  vip_title?: string;
  wardrobe: {
    gender: AvatarGender;
    outfitId: string;
    wingId: string;
    petId: string;
    supercarId: string;
    auraId: string;
  };
}

export async function getPublicLeaderboard(grade = 0) {
  const qs = grade >= 6 && grade <= 10 ? `?grade=${grade}` : '';
  return apiRequest<{ ok: true; grade: number; leaderboard: PublicLeaderboardEntry[] }>(
    `/api/leaderboard/public${qs}`,
    'GET'
  );
}

export async function studentLogin(
  code: string,
  secret: string,
  rememberMe = true
) {
  return apiRequest<{ ok: true }>('/api/student/login', 'POST', {
    code,
    secret,
    rememberMe,
  });
}

export async function adminGoogleLogin(
  idToken: string,
  rememberMe = true
) {
  return apiRequest<{ ok: true; email: string }>('/api/admin/login', 'POST', {
    idToken,
    rememberMe,
  });
}

export async function adminUnlockStudentGender(studentId: string) {
  return apiRequest<{ ok: true; studentId: string; genderLocked: boolean }>(
    `/api/admin/students/${encodeURIComponent(studentId)}/unlock-gender`,
    'POST',
    {}
  );
}
