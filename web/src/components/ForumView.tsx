import { useEffect, useRef, useState } from 'react';
import {
  Clock,
  GraduationCap,
  Heart,
  ImagePlus,
  KeyRound,
  Loader2,
  MessageSquare,
  RefreshCw,
  Send,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { apiRequest, compressImageToDataUrl } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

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
  content: string;
  image_url?: string | null;
  created_at: string;
}

interface ForumPost {
  id: string;
  author_id: string;
  author_role: 'student' | 'admin';
  author_name: string;
  author_code: string | null;
  grade_tag: string;
  content: string;
  image_url?: string | null;
  created_at: string;
  expires_at: string;
  likeCount: number;
  likedByMe: boolean;
  comments: ForumComment[];
}

const GRADE_TAGS = ['Chung', 'Toán 6', 'Toán 7', 'Toán 8', 'Toán 9', 'Ôn thi vào 10'] as const;

function formatRemaining10d(expiresAt: string): string {
  const norm = expiresAt.includes('T') ? expiresAt : expiresAt.replace(' ', 'T') + 'Z';
  const expMs = Date.parse(norm);
  if (Number.isNaN(expMs)) return 'Tự xóa sau 10 ngày';
  const diffMs = expMs - Date.now();
  if (diffMs <= 0) return 'Sắp tự xóa';
  const days = Math.floor(diffMs / (24 * 3600 * 1000));
  const hours = Math.floor((diffMs % (24 * 3600 * 1000)) / 3600000);
  if (days >= 1) return `Tự xóa sau ${days} ngày ${hours}g`;
  return `Tự xóa sau ${Math.max(1, hours)} giờ`;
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

  // Composer
  const [postContent, setPostContent] = useState('');
  const [postGrade, setPostGrade] = useState<string>('Chung');
  const [postImage, setPostImage] = useState<string | null>(null);
  const [postBusy, setPostBusy] = useState(false);
  const [postError, setPostError] = useState('');
  const postFileRef = useRef<HTMLInputElement | null>(null);

  // Comments per post
  const [commentDrafts, setCommentDrafts] = useState<Record<string, string>>({});
  const [commentImages, setCommentImages] = useState<Record<string, string | null>>({});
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
      });
      setPosts((prev) => [res.post, ...prev]);
      setPostContent('');
      setPostImage(null);
    } catch (err: any) {
      setPostError(err.message || 'Đăng bài thất bại.');
    } finally {
      setPostBusy(false);
    }
  }

  async function handleToggleLike(postId: string) {
    try {
      const res = await apiRequest<{ ok: true; likedByMe: boolean; likeCount: number }>(
        `/api/forum/posts/${encodeURIComponent(postId)}/like`,
        'POST',
        {}
      );
      setPosts((prev) =>
        prev.map((p) => (p.id === postId ? { ...p, likedByMe: res.likedByMe, likeCount: res.likeCount } : p))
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
        { content: text, imageUrl: img }
      );
      setPosts((prev) =>
        prev.map((p) => (p.id === postId ? { ...p, comments: [...p.comments, res.comment] } : p))
      );
      setCommentDrafts((prev) => ({ ...prev, [postId]: '' }));
      setCommentImages((prev) => ({ ...prev, [postId]: null }));
    } catch {}
    setCommentBusyId(null);
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16 text-sm text-slate-500">
        <Loader2 className="mr-2 h-5 w-5 animate-spin text-teal-600" /> Đang tải Diễn đàn Toán học...
      </div>
    );
  }

  if (loadError) {
    return (
      <Card className="mx-auto max-w-lg border-rose-200 bg-white shadow-sm dark:border-rose-900 dark:bg-[#0B2223]">
        <CardContent className="space-y-3 p-6 text-center">
          <h2 className="text-base font-bold text-rose-600">Không thể tải Diễn đàn</h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">{loadError}</p>
          <Button variant="outline" size="sm" onClick={() => loadForum()}>
            <RefreshCw className="mr-1.5 h-3.5 w-3.5" /> Thử tải lại
          </Button>
        </CardContent>
      </Card>
    );
  }

  if (unauth) {
    return (
      <Card className="mx-auto max-w-lg border-[#D9E7E4] bg-white shadow-sm dark:border-[#173B3B] dark:bg-[#0B2223]">
        <CardContent className="space-y-4 p-6 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-600 dark:bg-teal-950 dark:text-teal-300">
            <Users className="h-6 w-6" />
          </div>
          <h1 className="text-lg font-bold text-slate-900 dark:text-slate-100">Diễn đàn Hỏi bài Toán học</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Khu vực nội bộ dành riêng cho học sinh và giáo viên của lớp. Vui lòng đăng nhập để xem bài đăng và cùng giải đáp.
          </p>
          <div className="flex flex-wrap justify-center gap-2.5 pt-1">
            <Button className="bg-teal-600 text-white hover:bg-teal-700" onClick={onGoStudent}>
              <KeyRound className="mr-1.5 h-4 w-4" /> Đăng nhập Học sinh
            </Button>
            <Button variant="outline" onClick={onGoAdmin}>
              <GraduationCap className="mr-1.5 h-4 w-4" /> Đăng nhập Giáo viên
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  const visiblePosts =
    gradeFilter === 'Tất cả' ? posts : posts.filter((p) => p.grade_tag === gradeFilter);

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      {/* Header Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#D9E7E4] bg-white p-4 shadow-sm dark:border-[#173B3B] dark:bg-[#0B2223]">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-emerald-600 text-white shadow-sm">
            <Users className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-base font-bold text-slate-900 dark:text-slate-100 sm:text-lg">
              Diễn đàn Hỏi bài &amp; Giải đáp
            </h1>
            <p className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
              <Clock className="h-3.5 w-3.5 text-amber-500" />
              Mọi bài đăng &amp; ảnh tự động xóa sau 10 ngày để giữ bảng tin luôn sạch sẽ
            </p>
          </div>
        </div>
        <Button variant="outline" size="sm" onClick={() => loadForum()}>
          <RefreshCw className="mr-1.5 h-3.5 w-3.5" /> Làm mới
        </Button>
      </div>

      {/* Facebook-style Post Composer */}
      <Card className="border-[#D9E7E4] bg-white shadow-sm dark:border-[#173B3B] dark:bg-[#0B2223]">
        <CardContent className="p-4">
          <form onSubmit={handleCreatePost} className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-teal-600 text-[11px] font-bold text-white">
                  {actor?.role === 'admin' ? 'GV' : actor?.name.slice(0, 1).toUpperCase()}
                </span>
                <span>{actor?.name}</span>
                {actor?.role === 'admin' && (
                  <Badge className="bg-teal-600 text-[10px] text-white hover:bg-teal-600">Giáo viên</Badge>
                )}
              </div>
              <select
                className="rounded-lg border border-[#D9E7E4] bg-[#F6FAF9] px-2.5 py-1 text-xs font-semibold text-teal-800 dark:border-[#173B3B] dark:bg-[#061213] dark:text-teal-300"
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

            <textarea
              rows={3}
              className="w-full rounded-xl border border-[#D9E7E4] bg-[#F6FAF9]/70 p-3 text-sm focus:border-teal-500 focus:bg-white focus:outline-none dark:border-[#173B3B] dark:bg-[#061213] dark:text-slate-100"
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
              <div className="relative inline-block rounded-xl border border-amber-200 bg-amber-50/50 p-1.5 dark:border-amber-900">
                <img src={postImage} alt="Ảnh đính kèm" className="max-h-48 rounded-lg object-contain" />
                <button
                  type="button"
                  onClick={() => setPostImage(null)}
                  className="absolute right-2.5 top-2.5 rounded-full bg-black/70 p-1 text-white hover:bg-rose-600"
                  title="Gỡ ảnh"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            )}

            {postError && <div className="text-xs font-medium text-rose-600">{postError}</div>}

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2.5 dark:border-[#173B3B]">
              <div>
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
                  className="text-xs text-teal-700 hover:bg-teal-50 dark:text-teal-300"
                  onClick={() => postFileRef.current?.click()}
                >
                  <ImagePlus className="mr-1.5 h-4 w-4" /> Đính kèm ảnh đề bài
                </Button>
              </div>
              <Button
                type="submit"
                size="sm"
                className="bg-teal-600 font-semibold text-white hover:bg-teal-700"
                disabled={postBusy || (!postContent.trim() && !postImage)}
              >
                {postBusy ? <Loader2 className="mr-1.5 h-4 w-4 animate-spin" /> : <Send className="mr-1.5 h-3.5 w-3.5" />}
                Đăng bài lên Diễn đàn
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Grade Filter */}
      <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-1">
        {['Tất cả', ...GRADE_TAGS].map((g) => (
          <button
            key={g}
            type="button"
            onClick={() => setGradeFilter(g)}
            className={cn(
              'shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all',
              gradeFilter === g
                ? 'bg-teal-600 text-white shadow-xs'
                : 'bg-white text-slate-600 ring-1 ring-[#D9E7E4] hover:bg-teal-50 hover:text-teal-700 dark:bg-[#0B2223] dark:text-slate-300 dark:ring-[#173B3B]'
            )}
          >
            {g}
          </button>
        ))}
      </div>

      {/* Posts Feed */}
      {visiblePosts.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#D9E7E4] bg-white py-12 text-center text-sm text-slate-500 dark:border-[#173B3B] dark:bg-[#0B2223]">
          Chưa có bài đăng nào trong mục này. Hãy là người đầu tiên đặt câu hỏi!
        </div>
      ) : (
        <div className="space-y-4">
          {visiblePosts.map((p) => {
            const canDeletePost = actor?.role === 'admin' || actor?.id === p.author_id;
            return (
              <Card key={p.id} className="border-[#D9E7E4] bg-white shadow-sm dark:border-[#173B3B] dark:bg-[#0B2223]">
                <CardContent className="space-y-3 p-4">
                  {/* Post Header */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div
                        className={cn(
                          'flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white',
                          p.author_role === 'admin' ? 'bg-teal-600' : 'bg-slate-600'
                        )}
                      >
                        {p.author_role === 'admin' ? 'GV' : p.author_name.slice(0, 1).toUpperCase()}
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-1.5 text-sm font-bold text-slate-900 dark:text-slate-100">
                          <span>{p.author_name}</span>
                          {p.author_role === 'admin' ? (
                            <Badge className="bg-teal-600 text-[10px] text-white hover:bg-teal-600">Giáo viên</Badge>
                          ) : p.author_code ? (
                            <span className="font-mono text-[11px] font-normal text-slate-400">{p.author_code}</span>
                          ) : null}
                          <Badge variant="secondary" className="text-[10px]">{p.grade_tag}</Badge>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-400">
                          <span>{(p.created_at || '').slice(0, 16).replace('T', ' ')}</span>
                          <span>•</span>
                          <span className="text-amber-600 dark:text-amber-400">{formatRemaining10d(p.expires_at)}</span>
                        </div>
                      </div>
                    </div>

                    {canDeletePost && (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-7 px-2 text-rose-600 hover:bg-rose-50"
                        title="Xóa bài đăng"
                        onClick={async () => {
                          if (!confirm('Xóa bài đăng này khỏi Diễn đàn?')) return;
                          await apiRequest(`/api/forum/posts/${encodeURIComponent(p.id)}/delete`, 'POST', {});
                          setPosts((prev) => prev.filter((x) => x.id !== p.id));
                        }}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    )}
                  </div>

                  {/* Post Body */}
                  {p.content && p.content !== '[Hình ảnh bài tập]' && (
                    <p className="whitespace-pre-wrap break-words text-sm leading-relaxed text-slate-800 dark:text-slate-100">
                      {p.content}
                    </p>
                  )}
                  {p.image_url && (
                    <img
                      src={p.image_url}
                      alt="Ảnh bài tập"
                      onClick={() => setZoomImg(p.image_url || null)}
                      className="max-h-96 w-full cursor-zoom-in rounded-xl border border-slate-200 bg-slate-50 object-contain dark:border-slate-700 dark:bg-slate-900"
                    />
                  )}

                  {/* Like & Comment Count Bar */}
                  <div className="flex items-center gap-2 border-y border-slate-100 py-1.5 dark:border-[#173B3B]">
                    <Button
                      variant="ghost"
                      size="sm"
                      className={cn(
                        'h-8 gap-1.5 text-xs font-semibold',
                        p.likedByMe ? 'text-rose-600' : 'text-slate-600 dark:text-slate-300'
                      )}
                      onClick={() => handleToggleLike(p.id)}
                    >
                      <Heart className={cn('h-4 w-4', p.likedByMe ? 'fill-rose-500 text-rose-500' : '')} />
                      Thích ({p.likeCount})
                    </Button>
                    <span className="inline-flex items-center gap-1.5 px-2 text-xs font-semibold text-slate-500">
                      <MessageSquare className="h-4 w-4 text-teal-600" />
                      {p.comments.length} bình luận
                    </span>
                  </div>

                  {/* Comments List */}
                  {p.comments.length > 0 && (
                    <div className="space-y-2">
                      {p.comments.map((cm) => {
                        const canDelCm = actor?.role === 'admin' || actor?.id === cm.author_id;
                        return (
                          <div
                            key={cm.id}
                            className={cn(
                              'rounded-xl border p-2.5 text-sm',
                              cm.author_role === 'admin'
                                ? 'border-teal-200 bg-teal-50/70 dark:border-teal-800 dark:bg-teal-950/40'
                                : 'border-slate-100 bg-[#F6FAF9] dark:border-[#173B3B] dark:bg-[#061213]'
                            )}
                          >
                            <div className="flex items-center justify-between gap-2 text-xs">
                              <div className="flex items-center gap-1.5 font-bold text-slate-900 dark:text-slate-100">
                                <span>{cm.author_name}</span>
                                {cm.author_role === 'admin' ? (
                                  <Badge className="bg-teal-600 text-[10px] text-white hover:bg-teal-600">Giáo viên</Badge>
                                ) : cm.author_code ? (
                                  <span className="font-mono text-[10px] font-normal text-slate-400">{cm.author_code}</span>
                                ) : null}
                              </div>
                              <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                                <span>{(cm.created_at || '').slice(0, 16).replace('T', ' ')}</span>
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
                                className="mt-1.5 max-h-56 cursor-zoom-in rounded-lg border border-slate-200 bg-white object-contain"
                              />
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Comment Composer */}
                  <div className="space-y-1.5 pt-1">
                    {commentImages[p.id] && (
                      <div className="inline-flex items-center gap-2 rounded-lg border border-amber-200 bg-amber-50/70 p-1.5">
                        <img
                          src={commentImages[p.id] || ''}
                          alt="Xem trước"
                          className="h-10 w-10 rounded object-cover"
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
                    <div className="flex items-center gap-1.5">
                      <label
                        className="inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-[#D9E7E4] bg-white px-2.5 text-teal-700 hover:bg-teal-50 dark:border-[#173B3B] dark:bg-[#061213] dark:text-teal-300"
                        title="Đính kèm ảnh lời giải"
                      >
                        <ImagePlus className="h-4 w-4" />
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
                      <Input
                        className="h-9 bg-[#F6FAF9] text-sm dark:bg-[#061213]"
                        placeholder="Viết lời giải hoặc bình luận..."
                        value={commentDrafts[p.id] || ''}
                        onChange={(e) => setCommentDrafts((prev) => ({ ...prev, [p.id]: e.target.value }))}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleSendComment(p.id);
                          }
                        }}
                      />
                      <Button
                        size="sm"
                        className="h-9 shrink-0 bg-teal-600 text-white hover:bg-teal-700"
                        disabled={commentBusyId === p.id || (!(commentDrafts[p.id] || '').trim() && !commentImages[p.id])}
                        onClick={() => handleSendComment(p.id)}
                      >
                        <Send className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {/* Zoom Image Modal */}
      <Dialog open={!!zoomImg} onOpenChange={(o) => !o && setZoomImg(null)}>
        <DialogContent className="max-w-3xl p-3 sm:p-4">
          <DialogHeader>
            <DialogTitle className="text-sm">Xem ảnh chi tiết</DialogTitle>
          </DialogHeader>
          {zoomImg && (
            <div className="max-h-[78vh] overflow-auto rounded-lg bg-slate-100 p-2 dark:bg-slate-900">
              <img src={zoomImg} alt="Ảnh chi tiết" className="mx-auto max-h-[74vh] w-auto object-contain" />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
