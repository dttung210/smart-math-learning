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
  answer: string | null;
  status: 'pending' | 'answered';
  created_at: string;
  answered_at: string | null;
}

export interface LessonInfographic {
  id: string;
  lesson_id: string;
  title: string;
  image_url: string;
  sort_order: number;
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
