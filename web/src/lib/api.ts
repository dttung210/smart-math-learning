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
  diamonds: number;
  avatar_frame: string;
  unlocked_frames: string[];
  vip_title?: string;
  unlocked_titles?: string[];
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
  chapter_medals?: number;
  best_blitz_score?: number;
  best_tower_floor?: number;
  bosses_defeated?: number;
  chapters_done: number;
  total_stars: number;
  isMe?: boolean;
}

export const GAME_AVATAR_FRAMES = [
  { id: 'default', name: 'Mặc định', cost: 0, ring: 'ring-2 ring-teal-500 bg-teal-600 text-white', emoji: '🎓' },
  { id: 'emerald', name: 'Ngọc Lục Bảo', cost: 30, ring: 'ring-4 ring-emerald-400 bg-gradient-to-br from-emerald-500 to-teal-700 text-white', emoji: '🌿' },
  { id: 'gold', name: 'Huy Chương Vàng', cost: 60, ring: 'ring-4 ring-amber-400 bg-gradient-to-br from-amber-500 to-orange-600 text-white', emoji: '🏆' },
  { id: 'galaxy', name: 'Tinh Tú Toán Học', cost: 100, ring: 'ring-4 ring-indigo-400 bg-gradient-to-br from-indigo-600 to-purple-700 text-white', emoji: '🌌' },
  { id: 'fire', name: 'Ngọn Lửa Bất Bại', cost: 150, ring: 'ring-4 ring-rose-400 bg-gradient-to-br from-rose-500 to-orange-600 text-white', emoji: '🔥' },
  { id: 'diamond', name: 'Kim Cương Băng Giá', cost: 220, ring: 'ring-4 ring-cyan-300 bg-gradient-to-br from-cyan-500 to-blue-700 text-white', emoji: '💎' },
  { id: 'phoenix', name: 'Vương Miện Phượng Hoàng', cost: 300, ring: 'ring-4 ring-yellow-300 bg-gradient-to-br from-orange-500 via-rose-600 to-amber-500 text-white', emoji: '🦅' },
  { id: 'cosmic', name: 'Hào Quang Vũ Trụ', cost: 500, ring: 'ring-4 ring-fuchsia-400 bg-gradient-to-br from-violet-600 via-fuchsia-600 to-amber-500 text-white', emoji: '👑' },
] as const;

export const GAME_VIP_TITLES = [
  { id: 'speed_prodigy', name: '⚡ Thần Đồng Tính Nhẩm', cost: 120, badgeClass: 'bg-sky-600 text-white' },
  { id: 'boss_hunter', name: '🐉 Chiến Thần Diệt Boss', cost: 250, badgeClass: 'bg-rose-600 text-white' },
  { id: 'thay_tung_legend', name: '👑 Huyền Thoại Toán Thầy Tùng', cost: 450, badgeClass: 'bg-gradient-to-r from-amber-500 to-orange-600 text-slate-950' },
] as const;

export const GAME_REAL_REWARDS = [
  {
    id: 'seat_pass',
    name: '🎟️ Phiếu Chọn Chỗ Ngồi 1 Tuần',
    desc: 'Xuất trình mã phiếu cho Thầy Tùng để được ưu tiên chọn chỗ ngồi trong 1 tuần học.',
    cost: 200,
    tone: 'border-sky-400 bg-sky-50 dark:bg-sky-950/40',
  },
  {
    id: 'bonus_point',
    name: '🌟 Phiếu Cộng Điểm Khuyến Khích',
    desc: 'Đổi phiếu tuyên dương & cộng điểm khuyến khích trên lớp từ Thầy Tùng.',
    cost: 350,
    tone: 'border-amber-400 bg-amber-50 dark:bg-amber-950/40',
  },
  {
    id: 'mystery_gift',
    name: '🎁 Hộp Quà Bí Mật Từ Thầy Tùng',
    desc: 'Phần quà hiện vật đặc biệt dành cho Chiến Binh chinh phục nhiều Chương Toán!',
    cost: 500,
    tone: 'border-rose-400 bg-rose-50 dark:bg-rose-950/40',
  },
] as const;
