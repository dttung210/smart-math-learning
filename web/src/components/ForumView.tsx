import { useEffect, useRef, useState } from 'react';
import {
  Clock,
  Crown,
  EyeOff,
  GraduationCap,
  Heart,
  ImagePlus,
  KeyRound,
  Loader2,
  MessageSquare,
  Pin,
  RefreshCw,
  Send,
  SmilePlus,
  Sparkles,
  Trash2,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import { apiRequest, compressImageToDataUrl } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

type ForumReactionKey = 'like' | 'love' | 'insight' | 'clap' | 'fire';

interface ForumActor {
  role: 'student' | 'admin';
  id: string;
  name: string;
  code: string | null;
}

interface ForumComment {
  id: string;
  post_id: string;
  author_id: string;
  author_role: 'student' | 'admin';
  author_name: string;
  author_code: string | null;
  is_anonymous?: boolean;
  is_mine?: boolean;
  can_delete?: boolean;
  real_author_hint?: string | null;
  content: string;
  image_url?: string | null;
  created_at: string;
  likeCount?: number;
  likedByMe?: boolean;
}

interface ForumPost {
  id: string;
  author_id: string;
  author_role: 'student' | 'admin';
  author_name: string;
  author_code: string | null;
  is_anonymous?: boolean;
  is_mine?: boolean;
  can_delete?: boolean;
  real_author_hint?: string | null;
  grade_tag: string;
  content: string;
  image_url?: string | null;
  pinned_comment_id?: string;
  created_at: string;
  expires_at: string;
  likeCount: number;
  likedByMe: boolean;
  myReaction?: ForumReactionKey | null;
  reactionCounts?: Partial<Record<ForumReactionKey, number>>;
  comments: ForumComment[];
}

const GRADE_TAGS = ['Chung', 'Toán 6', 'Toán 7', 'Toán 8', 'Toán 9', 'Ôn thi vào 10'] as const;

const REACTION_META: {
  key: ForumReactionKey;
  emoji: string;
  label: string;
  activeClass: string;
}[] = [
  {
    key: 'like',
    emoji: '👍',
    label: 'Thích',
    activeClass: 'bg-sky-50 text-sky-700 ring-1 ring-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:ring-sky-800',
  },
  {
    key: 'love',
    emoji: '❤️',
    label: 'Yêu thích',
    activeClass: 'bg-rose-50 text-rose-600 ring-1 ring-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:ring-rose-800',
  },
  {
    key: 'insight',
    emoji: '💡',
    label: 'Hay quá',
    activeClass: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:ring-amber-800',
  },
  {
    key: 'clap',
    emoji: '👏',
    label: 'Vỗ tay',
    activeClass: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:ring-emerald-800',
  },
  {
    key: 'fire',
    emoji: '🔥',
    label: 'Đỉnh',
    activeClass: 'bg-orange-50 text-orange-700 ring-1 ring-orange-200 dark:bg-orange-950/60 dark:text-orange-300 dark:ring-orange-800',
  },
];

const QUICK_EMOJIS = ['👍', '❤️', '🎉', '👏', '🔥', '💡', '🤔', '😅', '🙏', '💯', '✨', '💪'];
const QUICK_MATH_ICONS = ['√', 'π', 'Δ', '∠', '⊥', '∥', '⇒', '⇔', '≈', '≥', '≤', '∈', '²', '³', '°'];

function IconPickerPanel({
  onPick,
  onClose,
}: {
  onPick: (symbol: string) => void;
  onClose: () => void;
}) {
  return (
    <div className="mt-2 rounded-2xl border border-teal-900/15 bg-white p-3 shadow-lg dark:border-teal-700/60 dark:bg-[#0B1E20]">
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="text-[11px] font-extrabold uppercase tracking-wider text-teal-700 dark:text-teal-300">
          Chèn Icon cảm xúc &amp; Ký hiệu Toán
        </span>
        <button
          type="button"
          onClick={onClose}
          className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800"
          title="Đóng bảng Icon"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
      <div className="space-y-2.5">
        <div>
          <div className="mb-1 text-[10px] font-bold text-slate-400">Cảm xúc</div>
          <div className="flex flex-wrap gap-1">
            {QUICK_EMOJIS.map((emoji) => (
              <button
                key={emoji}
                type="button"
                onClick={() => onPick(emoji)}
                className="flex h-8 w-8 items-center justify-center rounded-xl border border-slate-100 bg-slate-50/80 text-base transition hover:scale-110 hover:border-teal-300 hover:bg-teal-50 dark:border-teal-900/40 dark:bg-[#071617] dark:hover:bg-teal-950"
                title={`Chèn ${emoji}`}
              >
                {emoji}
              </button>
            ))}
          </div>
        </div>
        <div>
          <div className="mb-1 text-[10px] font-bold text-slate-400">Ký hiệu Toán học</div>
          <div className="flex flex-wrap gap-1">
            {QUICK_MATH_ICONS.map((sym) => (
              <button
                key={sym}
                type="button"
                onClick={() => onPick(sym)}
                className="flex h-8 min-w-8 items-center justify-center rounded-xl border border-slate-100 bg-slate-50/80 px-2 font-mono text-sm font-bold text-teal-800 transition hover:scale-105 hover:border-teal-300 hover:bg-teal-50 dark:border-teal-900/40 dark:bg-[#071617] dark:text-teal-200 dark:hover:bg-teal-950"
                title={`Chèn ${sym}`}
              >
                {sym}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function formatRemaining10d(expiresAt: string): string {
  const norm = expiresAt.includes('T') ? expiresAt : expiresAt.replace(' ', 'T') + 'Z';
  const expMs = Date.parse(norm);
  if (Number.isNaN(expMs)) return 'Tự xóa sau 10 ngày';
  const diffMs = expMs - Date.now();
  if (diffMs <= 0) return 'Sắp tự xóa';
  const days = Math.floor(diffMs / (24 * 3600 * 1000));
  const hours = Math.floor((diffMs % (24 * 3600 * 1000)) / 3600000);
  if (days >= 1) return `Còn ${days} ngày ${hours}g`;
  return `Còn ${Math.max(1, hours)} giờ`;
}

export function ForumView({
  onGoStudent,
  onGoAdmin,
}: {
  onGoStudent: () => void;
  onGoAdmin: () => void;
}) {
  const [loading, setLoading] = useState(true);
  const [unauth, setUnauth] = useState(false);
  const [loadError, setLoadError] = useState('');
  const [actor, setActor] = useState<ForumActor | null>(null);
  const [posts, setPosts] = useState<ForumPost[]>([]);
  const [gradeFilter, setGradeFilter] = useState<string>('Tất cả');

  const [postContent, setPostContent] = useState('');
  const [postGrade, setPostGrade] = useState<string>('Chung');
  const [postImage, setPostImage] = useState<string | null>(null);
  const [postAnonymous, setPostAnonymous] = useState(false);
  const [showPostIconPicker, setShowPostIconPicker] = useState(false);
  const [postBusy, setPostBusy] = useState(false);
  const [postError, setPostError] = useState('');
  const postFileRef = useRef<HTMLInputElement | null>(null);

  const [commentDrafts, setCommentDrafts] = useState<Record<string, string>>({});
  const [commentImages, setCommentImages] = useState<Record<string, string | null>>({});
  const [commentAnon, setCommentAnon] = useState<Record<string, boolean>>({});
  const [openCommentIconPostId, setOpenCommentIconPostId] = useState<string | null>(null);
  const [openReactionPostId, setOpenReactionPostId] = useState<string | null>(null);
  const [commentBusyId, setCommentBusyId] = useState<string | null>(null);
  const [zoomImg, setZoomImg] = useState<string | null>(null);

  async function loadForum() {
    setLoading(true);
    setLoadError('');
    try {
      const r = await fetch('/api/forum/posts', { method: 'GET', credentials: 'same-origin' });
      const data = await r.json().catch(() => ({ ok: false }));
      if (r.status === 401) {
        setUnauth(true);
        setActor(null);
        return;
      }
      if (!r.ok || data.ok === false) {
        throw new Error(data.error || data.code || `Lỗi máy chủ (${r.status})`);
      }
      setActor(data.actor);
      setPosts(data.posts || []);
      setUnauth(false);
    } catch (err: any) {
      setLoadError(err?.message || 'Không tải được Diễn đàn. Vui lòng thử lại.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadForum();
  }, []);

  async function handleCreatePost(e: React.FormEvent) {
    e.preventDefault();
    if ((!postContent.trim() && !postImage) || postBusy) return;
    setPostBusy(true);
    setPostError('');
    try {
      const res = await apiRequest<{ ok: true; post: ForumPost }>('/api/forum/posts', 'POST', {
        content: postContent.trim(),
        gradeTag: postGrade,
        imageUrl: postImage,
        isAnonymous: actor?.role === 'student' ? postAnonymous : false,
      });
      setPosts((prev) => [res.post, ...prev]);
      setPostContent('');
      setPostImage(null);
      setShowPostIconPicker(false);
    } catch (err: any) {
      setPostError(err.message || 'Đăng bài thất bại.');
    } finally {
      setPostBusy(false);
    }
  }

  async function handleReactPost(postId: string, reaction: ForumReactionKey = 'like') {
    setOpenReactionPostId(null);
    try {
      const res = await apiRequest<{
        ok: true;
        likedByMe: boolean;
        myReaction: ForumReactionKey | null;
        likeCount: number;
        reactionCounts: Partial<Record<ForumReactionKey, number>>;
      }>(`/api/forum/posts/${encodeURIComponent(postId)}/like`, 'POST', { reaction });
      setPosts((prev) =>
        prev.map((p) =>
          p.id === postId
            ? {
                ...p,
                likedByMe: res.likedByMe,
                myReaction: res.myReaction,
                likeCount: res.likeCount,
                reactionCounts: res.reactionCounts,
              }
            : p
        )
      );
    } catch {}
  }

  async function handleSendComment(postId: string) {
    const text = (commentDrafts[postId] || '').trim();
    const img = commentImages[postId] || null;
    if ((!text && !img) || commentBusyId === postId) return;
    setCommentBusyId(postId);
    try {
      const res = await apiRequest<{ ok: true; comment: ForumComment }>(
        `/api/forum/posts/${encodeURIComponent(postId)}/comments`,
        'POST',
        {
          content: text,
          imageUrl: img,
          isAnonymous: actor?.role === 'student' ? Boolean(commentAnon[postId]) : false,
        }
      );
      setPosts((prev) =>
        prev.map((p) => (p.id === postId ? { ...p, comments: [...p.comments, res.comment] } : p))
      );
      setCommentDrafts((prev) => ({ ...prev, [postId]: '' }));
      setCommentImages((prev) => ({ ...prev, [postId]: null }));
      if (openCommentIconPostId === postId) setOpenCommentIconPostId(null);
    } catch {}
    setCommentBusyId(null);
  }

  async function handleLikeComment(postId: string, commentId: string) {
    try {
      const res = await apiRequest<{ ok: true; likedByMe: boolean; likeCount: number }>(
        `/api/forum/comments/${encodeURIComponent(commentId)}/like`,
        'POST',
        {}
      );
      setPosts((prev) =>
        prev.map((p) =>
          p.id === postId
            ? {
                ...p,
                comments: p.comments.map((cm) =>
                  cm.id === commentId ? { ...cm, likedByMe: res.likedByMe, likeCount: res.likeCount } : cm
                ),
              }
            : p
        )
      );
    } catch {}
  }

  async function handlePinComment(postId: string, commentId: string, currentlyPinned: boolean) {
    try {
      const nextPin = currentlyPinned ? '' : commentId;
      await apiRequest(`/api/forum/posts/${encodeURIComponent(postId)}/pin-comment`, 'POST', {
        commentId: nextPin,
      });
      setPosts((prev) =>
        prev.map((p) => {
          if (p.id !== postId) return p;
          const sorted = nextPin
            ? [...p.comments.filter((c) => c.id === nextPin), ...p.comments.filter((c) => c.id !== nextPin)]
            : p.comments;
          return { ...p, pinned_comment_id: nextPin, comments: sorted };
        })
      );
    } catch {}
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20 text-sm font-medium text-slate-500">
        <Loader2 className="mr-2 h-5 w-5 animate-spin text-teal-600" /> Đang mở Cộng đồng Diễn đàn Toán học...
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="app-surface mx-auto max-w-lg rounded-3xl border border-rose-200 p-7 text-center dark:border-rose-900">
        <h2 className="text-base font-extrabold text-rose-600">Không thể tải Diễn đàn</h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{loadError}</p>
        <Button variant="outline" size="sm" className="mt-4 rounded-xl" onClick={() => loadForum()}>
          <RefreshCw className="mr-1.5 h-3.5 w-3.5" /> Thử tải lại
        </Button>
      </div>
    );
  }

  if (unauth) {
    return (
      <div className="app-surface mx-auto max-w-lg rounded-3xl border border-teal-900/10 p-8 text-center dark:border-teal-300/15">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-teal-500 to-emerald-600 text-white shadow-lg">
          <Users className="h-8 w-8" />
        </div>
        <h1 className="text-xl font-extrabold text-slate-900 dark:text-white">Diễn đàn Hỏi bài Toán học</h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
          Không gian thảo luận bài khó dành riêng cho học sinh và giáo viên trong lớp. Đăng nhập để đăng ảnh đề bài và
          nhận lời giải cùng mọi người.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2.5">
          <Button className="rounded-2xl bg-teal-600 font-bold text-white hover:bg-teal-700" onClick={onGoStudent}>
            <KeyRound className="mr-1.5 h-4 w-4" /> Đăng nhập Học sinh
          </Button>
          <Button variant="outline" className="rounded-2xl font-semibold" onClick={onGoAdmin}>
            <GraduationCap className="mr-1.5 h-4 w-4" /> Đăng nhập Giáo viên
          </Button>
        </div>
      </div>
    );
  }

  const unansweredCount = posts.filter((p) => p.comments.length === 0).length;
  const tagCounts: Record<string, number> = {
    'Tất cả': posts.length,
    'Chưa có lời giải': unansweredCount,
  };
  for (const g of GRADE_TAGS) {
    tagCounts[g] = posts.filter((p) => p.grade_tag === g).length;
  }

  const visiblePosts =
    gradeFilter === 'Tất cả'
      ? posts
      : gradeFilter === 'Chưa có lời giải'
        ? posts.filter((p) => p.comments.length === 0)
        : posts.filter((p) => p.grade_tag === gradeFilter);

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      {/* STUDIO FORUM HEADER BANNER (ĐỒNG BỘ 4 GÓI MÀU) */}
      <div className="studio-header relative overflow-hidden rounded-3xl border-2 border-white/15 px-5 py-4 text-white shadow-lg sm:px-6">
        <div aria-hidden="true" className="math-grid-bg pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-amber-300 backdrop-blur-sm">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <span className="rounded-full bg-amber-400 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-slate-950">
                Cộng đồng lớp học • Hỗ trợ dán ảnh Ctrl+V
              </span>
              <h1 className="mt-1 text-lg font-extrabold text-white sm:text-xl">
                Diễn đàn Hỏi bài &amp; Giải đáp ({posts.length} bài đang hoạt động)
              </h1>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="rounded-xl border-white/25 bg-white/10 text-xs font-extrabold text-white hover:bg-white/20 hover:text-white"
            onClick={() => loadForum()}
          >
            <RefreshCw className="mr-1.5 h-3.5 w-3.5" /> Làm mới
          </Button>
        </div>
      </div>

      <div className="grid items-start gap-5 lg:grid-cols-[270px_minmax(0,1fr)]">
      {/* LEFT STICKY APP SIDEBAR */}
      <aside className="space-y-4 lg:sticky lg:top-24">
        <div className="rounded-3xl border-2 border-border bg-card p-4 shadow-sm">
          <div className="flex items-start gap-2 rounded-2xl border border-amber-300/70 bg-amber-50 px-3 py-2 text-[11px] font-semibold text-amber-900 dark:border-amber-800/60 dark:bg-amber-950/50 dark:text-amber-200">
            <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" />
            <span>Bài đăng &amp; ảnh tự động xóa sau 10 ngày để bảng tin luôn gọn nhẹ.</span>
          </div>

          <div className="mt-4 hidden text-[11px] font-extrabold uppercase tracking-wider text-primary lg:block">
            Chủ đề thảo luận
          </div>
          <div className="no-scrollbar mt-2 flex gap-1.5 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
            {['Tất cả', 'Chưa có lời giải', ...GRADE_TAGS].map((g) => {
              const active = gradeFilter === g;
              return (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGradeFilter(g)}
                  className={cn(
                    'flex shrink-0 items-center justify-between gap-2 rounded-xl px-3 py-2 text-xs font-bold transition-all',
                    active
                      ? 'bg-primary text-primary-foreground shadow-sm'
                      : 'bg-white/90 text-slate-700 ring-1 ring-indigo-100 hover:bg-indigo-50 hover:text-indigo-700 dark:bg-[#0A1424] dark:text-slate-300 dark:ring-indigo-900/50'
                  )}
                >
                  <span>{g}</span>
                  <span
                    className={cn(
                      'rounded-full px-1.5 py-0.5 text-[10px] tabular-nums',
                      active ? 'bg-white/20 text-white' : 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300'
                    )}
                  >
                    {tagCounts[g] || 0}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </aside>

      {/* RIGHT MAIN STUDY FEED */}
      <div className="min-w-0 space-y-4">
        {/* Post Composer Card — Viền đỉnh Chàm-Ngọc nổi bật */}
        <div className="rounded-3xl border-2 border-indigo-200/80 border-t-4 border-t-indigo-600 bg-white p-4 shadow-sm dark:border-indigo-900/60 dark:border-t-indigo-400 dark:bg-[#0B1721] sm:p-5">
          <form onSubmit={handleCreatePost} className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-slate-800 dark:text-slate-100">
                <span
                  className={cn(
                    'flex h-8 w-8 items-center justify-center rounded-2xl text-xs font-extrabold text-white shadow-xs',
                    actor?.role === 'admin'
                      ? 'bg-gradient-to-br from-amber-500 to-teal-600'
                      : postAnonymous
                        ? 'bg-slate-700'
                        : 'bg-teal-600'
                  )}
                >
                  {actor?.role === 'admin' ? (
                    'GV'
                  ) : postAnonymous ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    actor?.name.slice(0, 1).toUpperCase()
                  )}
                </span>
                <span>{actor?.role === 'student' && postAnonymous ? 'Học sinh ẩn danh' : actor?.name}</span>
                {actor?.role === 'admin' && (
                  <Badge className="bg-teal-600 text-[10px] text-white hover:bg-teal-600">Giáo viên</Badge>
                )}
                {actor?.role === 'student' && (
                  <button
                    type="button"
                    onClick={() => setPostAnonymous((v) => !v)}
                    aria-pressed={postAnonymous}
                    className={cn(
                      'inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold transition',
                      postAnonymous
                        ? 'bg-slate-800 text-white shadow-xs dark:bg-amber-900/70 dark:text-amber-200'
                        : 'bg-slate-100 text-slate-600 hover:bg-teal-50 hover:text-teal-700 dark:bg-[#071617] dark:text-slate-300'
                    )}
                    title="Chuyển chế độ Hiện tên thật hoặc Đăng ẩn danh với bạn bè"
                  >
                    {postAnonymous ? (
                      <>
                        <EyeOff className="h-3 w-3" /> Đang ẩn danh
                      </>
                    ) : (
                      <>
                        <UserCheck className="h-3 w-3" /> Đăng ẩn danh
                      </>
                    )}
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2">
                <span className="hidden items-center gap-1 rounded-full bg-teal-50 px-2.5 py-1 text-[10px] font-bold text-teal-700 dark:bg-teal-950 dark:text-teal-300 sm:inline-flex">
                  <Sparkles className="h-3 w-3" /> Hỗ trợ Ctrl+V dán ảnh
                </span>
                <select
                  className="rounded-xl border border-teal-900/15 bg-[#F4F8F7] px-3 py-1.5 text-xs font-bold text-teal-800 dark:border-teal-300/15 dark:bg-[#061314] dark:text-teal-300"
                  value={postGrade}
                  onChange={(e) => setPostGrade(e.target.value)}
                >
                  {GRADE_TAGS.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {actor?.role === 'student' && postAnonymous && (
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/90 px-3 py-2 text-[11px] font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-300">
                Các bạn cùng lớp sẽ thấy bài dưới tên <strong>Học sinh ẩn danh</strong>. Thầy Tùng vẫn xem được danh tính để hỗ trợ khi cần.
              </div>
            )}

            <textarea
              rows={3}
              className="w-full rounded-2xl border border-slate-200/80 bg-[#F4F8F7]/80 p-3.5 text-sm transition focus:border-teal-500 focus:bg-white focus:outline-none dark:border-teal-900/50 dark:bg-[#061314] dark:text-slate-100"
              placeholder="Em đang thắc mắc bài nào? Gõ đề bài hoặc dán ảnh chụp (Ctrl+V) để cả lớp và thầy cùng giải đáp..."
              value={postContent}
              onChange={(e) => setPostContent(e.target.value)}
              onPaste={async (e) => {
                const item = Array.from(e.clipboardData?.items || []).find((it) => it.type.startsWith('image/'));
                if (item) {
                  const file = item.getAsFile();
                  if (file) {
                    e.preventDefault();
                    try {
                      setPostImage(await compressImageToDataUrl(file, 1000, 0.75));
                    } catch (err: any) {
                      setPostError(err.message || 'Không thể nén ảnh.');
                    }
                  }
                }
              }}
              maxLength={2000}
            />

            {postImage && (
              <div className="relative inline-block rounded-2xl border border-amber-200 bg-amber-50/50 p-1.5 dark:border-amber-900">
                <img src={postImage} alt="Ảnh đính kèm" className="max-h-52 rounded-xl object-contain" />
                <button
                  type="button"
                  onClick={() => setPostImage(null)}
                  className="absolute right-3 top-3 rounded-full bg-black/75 p-1.5 text-white hover:bg-rose-600"
                  title="Gỡ ảnh"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            )}

            {postError && <div className="text-xs font-semibold text-rose-600">{postError}</div>}

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <div className="flex flex-wrap items-center gap-2">
                <input
                  ref={postFileRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    e.target.value = '';
                    if (!file) return;
                    try {
                      setPostImage(await compressImageToDataUrl(file, 1000, 0.75));
                      setPostError('');
                    } catch (err: any) {
                      setPostError(err.message || 'Không thể xử lý ảnh.');
                    }
                  }}
                />
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="rounded-xl text-xs font-bold text-teal-700 hover:bg-teal-50 dark:text-teal-300"
                  onClick={() => postFileRef.current?.click()}
                >
                  <ImagePlus className="mr-1.5 h-4 w-4" /> Đính kèm ảnh đề bài
                </Button>
                <Button
                  type="button"
                  variant={showPostIconPicker ? 'secondary' : 'outline'}
                  size="sm"
                  className="rounded-xl text-xs font-bold text-slate-700 hover:bg-teal-50 dark:text-slate-200"
                  onClick={() => setShowPostIconPicker((v) => !v)}
                >
                  <SmilePlus className="mr-1.5 h-4 w-4 text-amber-500" /> Chọn Icon
                </Button>
              </div>
              <Button
                type="submit"
                size="sm"
                className="rounded-xl bg-teal-600 px-4 font-bold text-white shadow-sm hover:bg-teal-700"
                disabled={postBusy || (!postContent.trim() && !postImage)}
              >
                {postBusy ? <Loader2 className="mr-1.5 h-4 w-4 animate-spin" /> : <Send className="mr-1.5 h-3.5 w-3.5" />}
                Đăng bài lên Diễn đàn
              </Button>
            </div>
            {showPostIconPicker && (
              <IconPickerPanel
                onPick={(sym) => setPostContent((prev) => `${prev}${sym}`)}
                onClose={() => setShowPostIconPicker(false)}
              />
            )}
          </form>
        </div>

        {/* Feed Threads */}
        {visiblePosts.length === 0 ? (
          <div className="app-surface rounded-3xl border border-dashed border-slate-200 py-14 text-center text-sm text-slate-500 dark:border-teal-900">
            Chưa có bài đăng nào trong chủ đề này. Em hãy là người đầu tiên đặt câu hỏi!
          </div>
        ) : (
          <div className="space-y-4">
            {visiblePosts.map((p) => {
              const canDeletePost = Boolean(p.can_delete ?? (actor?.role === 'admin' || actor?.id === p.author_id));
              const activeReactionMeta = REACTION_META.find((r) => r.key === p.myReaction) || null;
              const reactionSummary = REACTION_META.filter((r) => (p.reactionCounts?.[r.key] || 0) > 0);
              return (
                <article
                  key={p.id}
                  className={cn(
                    'rounded-3xl border-2 p-4 shadow-sm sm:p-5',
                    p.author_role === 'admin'
                      ? 'border-teal-300 bg-gradient-to-br from-teal-50/90 via-white to-emerald-50/60 dark:border-teal-700 dark:from-[#082524] dark:via-[#0A191C] dark:to-[#071E1C]'
                      : p.is_anonymous
                        ? 'border-indigo-200/90 border-l-4 border-l-indigo-600 bg-gradient-to-r from-indigo-50/50 to-white dark:border-indigo-800/70 dark:from-[#10172B] dark:to-[#0A1520]'
                        : 'border-sky-200/80 bg-white dark:border-teal-900/60 dark:bg-[#0A191D]'
                  )}
                >
                  {/* Author Header */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div
                        className={cn(
                          'flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl text-xs font-extrabold text-white shadow-xs',
                          p.author_role === 'admin'
                            ? 'bg-gradient-to-br from-amber-500 to-teal-600 ring-2 ring-amber-300/60'
                            : p.is_anonymous
                              ? 'bg-slate-700 dark:bg-slate-800'
                              : 'bg-slate-600'
                        )}
                      >
                        {p.author_role === 'admin' ? (
                          <Crown className="h-4 w-4" />
                        ) : p.is_anonymous ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          p.author_name.slice(0, 1).toUpperCase()
                        )}
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-1.5 text-sm font-bold text-slate-900 dark:text-white">
                          <span>{p.author_name}</span>
                          {p.author_role === 'admin' ? (
                            <Badge className="bg-teal-600 text-[10px] text-white hover:bg-teal-600">Giáo viên</Badge>
                          ) : p.is_anonymous ? (
                            <>
                              <Badge variant="outline" className="border-slate-300 text-[10px] font-bold text-slate-600 dark:border-slate-600 dark:text-slate-300">
                                Ẩn danh
                              </Badge>
                              {p.is_mine && (
                                <Badge className="bg-teal-50 text-[10px] font-bold text-teal-700 hover:bg-teal-50 dark:bg-teal-950 dark:text-teal-300">
                                  Bài của em
                                </Badge>
                              )}
                              {p.real_author_hint && (
                                <span className="rounded bg-amber-50 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800 dark:bg-amber-950/60 dark:text-amber-200">
                                  GV xem: {p.real_author_hint}
                                </span>
                              )}
                            </>
                          ) : p.author_code ? (
                            <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] text-slate-500 dark:bg-slate-800">
                              {p.author_code}
                            </span>
                          ) : null}
                          <span className="rounded-full bg-teal-50 px-2 py-0.5 text-[10px] font-bold text-teal-700 dark:bg-teal-950 dark:text-teal-300">
                            {p.grade_tag}
                          </span>
                        </div>
                        <div className="mt-0.5 flex flex-wrap items-center gap-2 text-[11px] text-slate-400">
                          <span>{(p.created_at || '').slice(0, 16).replace('T', ' ')}</span>
                          <span>&bull;</span>
                          <span className="font-medium text-amber-600 dark:text-amber-400">
                            {formatRemaining10d(p.expires_at)}
                          </span>
                        </div>
                      </div>
                    </div>

                    {canDeletePost && (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 rounded-xl p-0 text-rose-500 hover:bg-rose-50 hover:text-rose-700"
                        title="Xóa bài đăng"
                        onClick={async () => {
                          if (!confirm('Xóa bài đăng này khỏi Diễn đàn?')) return;
                          await apiRequest(`/api/forum/posts/${encodeURIComponent(p.id)}/delete`, 'POST', {});
                          setPosts((prev) => prev.filter((x) => x.id !== p.id));
                        }}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
                  </div>

                  {/* Post Content */}
                  {p.content && p.content !== '[Hình ảnh bài tập]' && (
                    <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-relaxed text-slate-800 dark:text-slate-100">
                      {p.content}
                    </p>
                  )}
                  {p.image_url && (
                    <img
                      src={p.image_url}
                      alt="Ảnh bài tập"
                      onClick={() => setZoomImg(p.image_url || null)}
                      className="mt-3 max-h-96 w-full cursor-zoom-in rounded-2xl border border-slate-200/80 bg-slate-50 object-contain dark:border-slate-700 dark:bg-slate-900"
                    />
                  )}

                  {/* Interaction Strip & 5-Reaction Bar */}
                  <div className="relative mt-3.5 space-y-2 border-y border-slate-100 py-2.5 dark:border-teal-900/40">
                    {openReactionPostId === p.id && (
                      <div className="flex flex-wrap items-center gap-1 rounded-2xl border border-teal-900/10 bg-[#F4F8F7] p-1.5 shadow-sm dark:border-teal-700/50 dark:bg-[#071617]">
                        {REACTION_META.map((rx) => {
                          const selected = p.myReaction === rx.key;
                          return (
                            <button
                              key={rx.key}
                              type="button"
                              onClick={() => handleReactPost(p.id, rx.key)}
                              className={cn(
                                'inline-flex items-center gap-1 rounded-xl px-2.5 py-1 text-xs font-bold transition hover:scale-105',
                                selected
                                  ? rx.activeClass
                                  : 'bg-white text-slate-700 hover:bg-teal-50 dark:bg-[#0B1E20] dark:text-slate-200'
                              )}
                            >
                              <span>{rx.emoji}</span>
                              <span>{rx.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleReactPost(p.id, p.myReaction || 'like')}
                          className={cn(
                            'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold transition',
                            activeReactionMeta
                              ? activeReactionMeta.activeClass
                              : 'bg-slate-100/80 text-slate-600 hover:bg-rose-50 hover:text-rose-600 dark:bg-[#071617] dark:text-slate-300'
                          )}
                        >
                          <span>{activeReactionMeta ? activeReactionMeta.emoji : '👍'}</span>
                          <span>
                            {activeReactionMeta ? activeReactionMeta.label : 'Thích'} ({p.likeCount})
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setOpenReactionPostId((cur) => (cur === p.id ? null : p.id))}
                          className={cn(
                            'inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold transition',
                            openReactionPostId === p.id
                              ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                              : 'bg-slate-100/80 text-slate-600 hover:bg-amber-50 hover:text-amber-700 dark:bg-[#071617] dark:text-slate-300'
                          )}
                          title="Mở thanh chọn 5 biểu cảm"
                        >
                          <SmilePlus className="h-3.5 w-3.5" />
                          <span>Cảm xúc</span>
                        </button>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100/80 px-3 py-1 text-xs font-bold text-slate-600 dark:bg-[#071617] dark:text-slate-300">
                          <MessageSquare className="h-3.5 w-3.5 text-teal-600" />
                          {p.comments.length} bình luận
                        </span>
                      </div>

                      {reactionSummary.length > 0 && (
                        <div className="flex flex-wrap items-center gap-1">
                          {reactionSummary.map((r) => (
                            <span
                              key={r.key}
                              className="inline-flex items-center gap-0.5 rounded-full bg-slate-100/90 px-2 py-0.5 text-[11px] font-bold text-slate-600 dark:bg-[#071617] dark:text-slate-300"
                              title={r.label}
                            >
                              <span>{r.emoji}</span>
                              <span>{p.reactionCounts?.[r.key]}</span>
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Comments Thread */}
                  {p.comments.length > 0 && (
                    <div className="mt-3 space-y-2 border-l-2 border-teal-200/80 pl-3 dark:border-teal-800/70">
                      {p.comments.map((cm) => {
                        const canDelCm = Boolean(cm.can_delete ?? (actor?.role === 'admin' || actor?.id === cm.author_id));
                        const isPinned = Boolean(p.pinned_comment_id && p.pinned_comment_id === cm.id);
                        return (
                          <div
                            key={cm.id}
                            className={cn(
                              'rounded-2xl p-3 text-sm',
                              isPinned
                                ? 'border-2 border-amber-400 bg-amber-50/90 shadow-sm dark:border-amber-500/80 dark:bg-amber-950/35'
                                : cm.author_role === 'admin'
                                  ? 'bg-teal-50/90 ring-1 ring-teal-200 dark:bg-teal-950/50 dark:ring-teal-800'
                                  : 'bg-[#F4F8F7] dark:bg-[#071617]'
                            )}
                          >
                            {isPinned && (
                              <div className="mb-1.5 inline-flex items-center gap-1 rounded-full bg-amber-400 px-2.5 py-0.5 text-[10px] font-black text-slate-950 shadow-2xs">
                                <Pin className="h-3 w-3" /> LỜI GIẢI CHUẨN ĐƯỢC THẦY GHIM
                              </div>
                            )}
                            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                              <div className="flex flex-wrap items-center gap-1.5 font-bold text-slate-900 dark:text-white">
                                <span>{cm.author_name}</span>
                                {cm.author_role === 'admin' ? (
                                  <Badge className="bg-teal-600 text-[10px] text-white hover:bg-teal-600">Giáo viên</Badge>
                                ) : cm.is_anonymous ? (
                                  <>
                                    <Badge variant="outline" className="border-slate-300 text-[10px] font-semibold text-slate-500 dark:border-slate-600">
                                      Ẩn danh
                                    </Badge>
                                    {cm.is_mine && (
                                      <span className="rounded bg-teal-100 px-1.5 py-0.5 text-[10px] text-teal-700 dark:bg-teal-950 dark:text-teal-300">
                                        Của em
                                      </span>
                                    )}
                                    {cm.real_author_hint && (
                                      <span className="rounded bg-amber-50 px-1.5 py-0.5 text-[10px] font-normal text-amber-700 dark:bg-amber-950/60 dark:text-amber-300">
                                        GV xem: {cm.real_author_hint}
                                      </span>
                                    )}
                                  </>
                                ) : cm.author_code ? (
                                  <span className="font-mono text-[10px] font-normal text-slate-400">
                                    {cm.author_code}
                                  </span>
                                ) : null}
                              </div>
                              <div className="flex items-center gap-2 text-[11px] text-slate-400">
                                <button
                                  type="button"
                                  onClick={() => handleLikeComment(p.id, cm.id)}
                                  className={cn(
                                    'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-bold transition',
                                    cm.likedByMe
                                      ? 'bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-300'
                                      : 'text-slate-500 hover:bg-rose-50 hover:text-rose-600 dark:text-slate-400'
                                  )}
                                  title="Thả tim bình luận"
                                >
                                  <Heart className={cn('h-3 w-3', cm.likedByMe ? 'fill-rose-500 text-rose-500' : '')} />
                                  <span>{(cm.likeCount || 0) > 0 ? cm.likeCount : 'Thả tim'}</span>
                                </button>
                                <span>{(cm.created_at || '').slice(0, 16).replace('T', ' ')}</span>
                                {actor?.role === 'admin' && (
                                  <button
                                    type="button"
                                    onClick={() => void handlePinComment(p.id, cm.id, isPinned)}
                                    className={cn(
                                      'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-extrabold transition',
                                      isPinned
                                        ? 'bg-amber-400 text-slate-950'
                                        : 'bg-slate-200/80 text-slate-700 hover:bg-amber-200 dark:bg-slate-800 dark:text-slate-200'
                                    )}
                                    title={isPinned ? 'Bỏ ghim Lời giải chuẩn' : 'Ghim làm Lời giải chuẩn'}
                                  >
                                    <Pin className="h-3 w-3" />
                                    <span>{isPinned ? 'Bỏ ghim' : 'Ghim chuẩn'}</span>
                                  </button>
                                )}
                                {canDelCm && (
                                  <button
                                    type="button"
                                    className="text-rose-500 hover:text-rose-700"
                                    title="Xóa bình luận"
                                    onClick={async () => {
                                      await apiRequest(`/api/forum/comments/${encodeURIComponent(cm.id)}/delete`, 'POST', {});
                                      setPosts((prev) =>
                                        prev.map((x) =>
                                          x.id === p.id ? { ...x, comments: x.comments.filter((c) => c.id !== cm.id) } : x
                                        )
                                      );
                                    }}
                                  >
                                    <Trash2 className="h-3 w-3" />
                                  </button>
                                )}
                              </div>
                            </div>
                            {cm.content && cm.content !== '[Hình ảnh lời giải]' && (
                              <p className="mt-1 whitespace-pre-wrap break-words text-slate-800 dark:text-slate-100">
                                {cm.content}
                              </p>
                            )}
                            {cm.image_url && (
                              <img
                                src={cm.image_url}
                                alt="Ảnh lời giải"
                                onClick={() => setZoomImg(cm.image_url || null)}
                                className="mt-2 max-h-56 cursor-zoom-in rounded-xl border border-slate-200 bg-white object-contain"
                              />
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Comment Input */}
                  <div className="mt-3 space-y-2">
                    {commentImages[p.id] && (
                      <div className="inline-flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50/70 p-1.5">
                        <img
                          src={commentImages[p.id] || ''}
                          alt="Xem trước"
                          className="h-10 w-10 rounded-lg object-cover"
                        />
                        <button
                          type="button"
                          className="text-xs text-rose-600"
                          onClick={() => setCommentImages((prev) => ({ ...prev, [p.id]: null }))}
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    )}
                    <div className="flex flex-wrap items-center gap-1.5 sm:flex-nowrap">
                      <label
                        className="inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-1 rounded-xl border border-teal-200 bg-teal-50/80 px-2.5 text-xs font-bold text-teal-700 hover:bg-teal-100 dark:border-teal-800/70 dark:bg-[#071617] dark:text-teal-300"
                        title="Đính kèm ảnh lời giải (hoặc Ctrl+V để dán ảnh)"
                      >
                        <ImagePlus className="h-4 w-4 shrink-0" />
                        <span className="hidden sm:inline">Ảnh</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={async (e) => {
                            const file = e.target.files?.[0];
                            e.target.value = '';
                            if (!file) return;
                            try {
                              const d = await compressImageToDataUrl(file, 1000, 0.75);
                              setCommentImages((prev) => ({ ...prev, [p.id]: d }));
                            } catch {}
                          }}
                        />
                      </label>
                      <button
                        type="button"
                        onClick={() => setOpenCommentIconPostId((cur) => (cur === p.id ? null : p.id))}
                        className={cn(
                          'inline-flex h-10 shrink-0 items-center justify-center rounded-xl border px-2.5 transition',
                          openCommentIconPostId === p.id
                            ? 'border-amber-300 bg-amber-50 text-amber-700 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                            : 'border-slate-200 bg-[#F4F8F7] text-amber-600 hover:bg-amber-50 dark:border-teal-900/50 dark:bg-[#071617] dark:text-amber-400'
                        )}
                        title="Chèn Icon vào bình luận"
                      >
                        <SmilePlus className="h-4 w-4" />
                      </button>
                      {actor?.role === 'student' && (
                        <button
                          type="button"
                          onClick={() => setCommentAnon((prev) => ({ ...prev, [p.id]: !prev[p.id] }))}
                          aria-pressed={Boolean(commentAnon[p.id])}
                          className={cn(
                            'inline-flex h-10 shrink-0 items-center gap-1 rounded-xl border px-2.5 text-[11px] font-bold transition',
                            commentAnon[p.id]
                              ? 'border-slate-700 bg-slate-800 text-white dark:border-amber-700 dark:bg-amber-900/70 dark:text-amber-200'
                              : 'border-slate-200 bg-[#F4F8F7] text-slate-600 hover:bg-slate-100 dark:border-teal-900/50 dark:bg-[#071617] dark:text-slate-300'
                          )}
                          title="Bình luận ẩn danh"
                        >
                          <EyeOff className="h-3.5 w-3.5" />
                          <span className="hidden sm:inline">{commentAnon[p.id] ? 'Ẩn danh' : 'Tên thật'}</span>
                        </button>
                      )}
                      <Input
                        className="h-10 min-w-[140px] flex-1 rounded-xl bg-[#F4F8F7] text-sm dark:bg-[#071617]"
                        placeholder={commentAnon[p.id] ? 'Viết hoặc dán ảnh (Ctrl+V) ẩn danh...' : 'Viết lời giải hoặc dán ảnh (Ctrl+V)...'}
                        value={commentDrafts[p.id] || ''}
                        onChange={(e) => setCommentDrafts((prev) => ({ ...prev, [p.id]: e.target.value }))}
                        onPaste={async (e) => {
                          const items = e.clipboardData?.items;
                          if (!items) return;
                          for (const item of Array.from(items)) {
                            if (item.type.startsWith('image/')) {
                              const file = item.getAsFile();
                              if (!file) continue;
                              e.preventDefault();
                              try {
                                const d = await compressImageToDataUrl(file, 1000, 0.75);
                                setCommentImages((prev) => ({ ...prev, [p.id]: d }));
                              } catch {}
                              break;
                            }
                          }
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleSendComment(p.id);
                          }
                        }}
                      />
                      <Button
                        size="sm"
                        className="h-10 shrink-0 rounded-xl bg-teal-600 px-3.5 text-white hover:bg-teal-700"
                        disabled={commentBusyId === p.id || (!(commentDrafts[p.id] || '').trim() && !commentImages[p.id])}
                        onClick={() => handleSendComment(p.id)}
                      >
                        <Send className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                    {openCommentIconPostId === p.id && (
                      <IconPickerPanel
                        onPick={(sym) =>
                          setCommentDrafts((prev) => ({ ...prev, [p.id]: `${prev[p.id] || ''}${sym}` }))
                        }
                        onClose={() => setOpenCommentIconPostId(null)}
                      />
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
      </div>

      {/* Zoom Image Modal */}
      <Dialog open={!!zoomImg} onOpenChange={(o) => !o && setZoomImg(null)}>
        <DialogContent className="max-w-3xl p-3 sm:p-4">
          <DialogHeader>
            <DialogTitle className="text-sm">Xem ảnh chi tiết</DialogTitle>
          </DialogHeader>
          {zoomImg && (
            <div className="max-h-[78vh] overflow-auto rounded-xl bg-slate-100 p-2 dark:bg-slate-900">
              <img src={zoomImg} alt="Ảnh chi tiết" className="mx-auto max-h-[74vh] w-auto object-contain" />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
