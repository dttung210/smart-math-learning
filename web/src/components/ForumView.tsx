import { useEffect, useRef, useState } from 'react';
import {
  Clock,
  Crown,
  Download,
  EyeOff,
  GraduationCap,
  Hash,
  Heart,
  ImagePlus,
  KeyRound,
  Loader2,
  Maximize2,
  MessageSquare,
  Minus,
  Pin,
  Plus,
  RefreshCw,
  Send,
  SmilePlus,
  Sparkles,
  Trash2,
  UserCheck,
  Users,
  X,
  ZoomIn,
} from 'lucide-react';
import { apiRequest, compressImageToDataUrl } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import {
  AttachmentList,
  FileAttachmentStager,
  uploadStagedAttachments,
  type StagedAttachmentItem,
  type UploadedAttachment,
} from '@/components/ui/FileAttachmentStager';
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
  attachments?: UploadedAttachment[];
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
  attachments?: UploadedAttachment[];
  pinned_comment_id?: string;
  is_pinned?: boolean | number;
  hashtags?: string[];
  created_at: string;
  expires_at: string;
  likeCount: number;
  likedByMe: boolean;
  myReaction?: ForumReactionKey | null;
  reactionCounts?: Partial<Record<ForumReactionKey, number>>;
  comments: ForumComment[];
}

interface PopularForumTag {
  tag: string;
  count: number;
}

const GRADE_TAGS = ['Chung', 'Toán 6', 'Toán 7', 'Toán 8', 'Toán 9', 'Ôn thi vào 10'] as const;

const SUGGESTED_HASHTAGS = [
  'toan6',
  'toan7',
  'toan8',
  'toan9',
  'hinhhoc',
  'daiso',
  'onthi10',
  'meohoc',
] as const;

function normalizeHashtag(raw: string): string {
  return raw
    .trim()
    .replace(/^#+/, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}_]/gu, '')
    .slice(0, 32);
}

function combineComposerHashtags(selected: string[], customInput: string): string[] {
  const out: string[] = [];
  const seen = new Set<string>();
  const add = (raw: string) => {
    const clean = normalizeHashtag(raw);
    if (!clean || seen.has(clean)) return;
    seen.add(clean);
    out.push(clean);
  };
  for (const t of selected) add(t);
  for (const part of customInput.split(/[\s,]+/)) add(part);
  return out.slice(0, 8);
}

function isPostPinned(post: ForumPost): boolean {
  return Boolean(post.is_pinned && post.is_pinned !== 0);
}

function getForumGradeActiveClass(grade: string): string {
  if (grade === 'Toán 6') return 'bg-gradient-to-r from-sky-600 to-blue-600 text-white shadow-md shadow-sky-500/20';
  if (grade === 'Toán 7') return 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-500/20';
  if (grade === 'Toán 8') return 'bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-md shadow-amber-500/20';
  if (grade === 'Toán 9') return 'bg-gradient-to-r from-violet-600 to-pink-600 text-white shadow-md shadow-violet-500/20';
  if (grade === 'Chưa có lời giải') return 'bg-gradient-to-r from-amber-500 to-rose-500 text-white shadow-md shadow-rose-500/20';
  return 'bg-gradient-to-r from-rose-500 to-orange-500 text-white shadow-md shadow-rose-500/20';
}

const HASHTAG_VIBRANT_PALETTE = [
  {
    active: 'bg-gradient-to-r from-sky-600 to-blue-600 text-white border-transparent shadow-sm',
    idle: 'border-sky-200 bg-sky-50 text-sky-900 hover:bg-sky-100 dark:border-sky-800/80 dark:bg-sky-950/50 dark:text-sky-200 dark:hover:bg-sky-900/60',
  },
  {
    active: 'bg-gradient-to-r from-violet-600 to-pink-600 text-white border-transparent shadow-sm',
    idle: 'border-violet-200 bg-violet-50 text-violet-900 hover:bg-violet-100 dark:border-violet-800/80 dark:bg-violet-950/50 dark:text-violet-200 dark:hover:bg-violet-900/60',
  },
  {
    active: 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white border-transparent shadow-sm',
    idle: 'border-emerald-200 bg-emerald-50 text-emerald-900 hover:bg-emerald-100 dark:border-emerald-800/80 dark:bg-emerald-950/50 dark:text-emerald-200 dark:hover:bg-emerald-900/60',
  },
  {
    active: 'bg-gradient-to-r from-amber-500 to-orange-600 text-white border-transparent shadow-sm',
    idle: 'border-amber-200 bg-amber-50 text-amber-900 hover:bg-amber-100 dark:border-amber-800/80 dark:bg-amber-950/50 dark:text-amber-200 dark:hover:bg-amber-900/60',
  },
  {
    active: 'bg-gradient-to-r from-rose-500 to-orange-500 text-white border-transparent shadow-sm',
    idle: 'border-rose-200 bg-rose-50 text-rose-900 hover:bg-rose-100 dark:border-rose-800/80 dark:bg-rose-950/50 dark:text-rose-200 dark:hover:bg-rose-900/60',
  },
] as const;

function getHashtagChipClass(tag: string, active: boolean): string {
  let hash = 0;
  for (let i = 0; i < tag.length; i += 1) {
    hash = (hash * 31 + tag.charCodeAt(i)) >>> 0;
  }
  const palette = HASHTAG_VIBRANT_PALETTE[hash % HASHTAG_VIBRANT_PALETTE.length];
  return active ? palette.active : palette.idle;
}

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
    <div className="mt-2 rounded-xl border border-slate-300 bg-white p-3 shadow-md dark:border-slate-700 dark:bg-slate-900">
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-200">
          Chèn Icon cảm xúc &amp; Ký hiệu Toán
        </span>
        <button
          type="button"
          onClick={onClose}
          className="rounded-lg p-1 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
          title="Đóng bảng Icon"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
      <div className="space-y-2.5">
        <div>
          <div className="mb-1 text-[10px] font-bold text-slate-500 dark:text-slate-400">Cảm xúc</div>
          <div className="flex flex-wrap gap-1.5">
            {QUICK_EMOJIS.map((emoji) => (
              <button
                key={emoji}
                type="button"
                onClick={() => onPick(emoji)}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-base transition hover:scale-105 hover:border-slate-400 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:hover:border-slate-500 dark:hover:bg-slate-700"
                title={`Chèn ${emoji}`}
              >
                {emoji}
              </button>
            ))}
          </div>
        </div>
        <div>
          <div className="mb-1 text-[10px] font-bold text-slate-500 dark:text-slate-400">Ký hiệu Toán học</div>
          <div className="flex flex-wrap gap-1.5">
            {QUICK_MATH_ICONS.map((sym) => (
              <button
                key={sym}
                type="button"
                onClick={() => onPick(sym)}
                className="flex h-8 min-w-8 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 px-2 font-mono text-sm font-bold text-slate-900 transition hover:scale-105 hover:border-slate-400 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-slate-500 dark:hover:bg-slate-700"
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

function resolveImageExt(mimeOrUrl: string): string {
  const mimeMatch = mimeOrUrl.match(/image\/([a-zA-Z0-9.+-]+)/i);
  if (mimeMatch) {
    const raw = mimeMatch[1].toLowerCase();
    if (raw === 'jpeg') return 'jpg';
    if (raw === 'svg+xml') return 'svg';
    if (raw === 'png' || raw === 'webp' || raw === 'gif' || raw === 'bmp' || raw === 'avif') {
      return raw;
    }
  }
  const urlExtMatch = mimeOrUrl.split('?')[0].match(/\.(png|jpe?g|webp|gif|svg|bmp|avif)$/i);
  if (urlExtMatch) {
    const ext = urlExtMatch[1].toLowerCase();
    return ext === 'jpeg' ? 'jpg' : ext;
  }
  return 'png';
}

function triggerAnchorDownload(href: string, filename: string, newTabFallback = false) {
  const link = document.createElement('a');
  link.href = href;
  link.download = filename;
  if (newTabFallback) {
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  }
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

async function downloadForumImage(url: string, filenameBase = 'anh-dien-dan-toan'): Promise<void> {
  if (!url) return;
  const safeBase =
    filenameBase
      .trim()
      .replace(/[^a-zA-Z0-9_-]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 64) || 'anh-dien-dan-toan';

  if (url.startsWith('data:')) {
    const ext = resolveImageExt(url);
    triggerAnchorDownload(url, `${safeBase}.${ext}`);
    return;
  }

  try {
    const res = await fetch(url, { credentials: 'same-origin' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const blob = await res.blob();
    const ext = resolveImageExt(blob.type || url);
    const objectUrl = URL.createObjectURL(blob);
    triggerAnchorDownload(objectUrl, `${safeBase}.${ext}`);
    window.setTimeout(() => URL.revokeObjectURL(objectUrl), 2500);
  } catch {
    const ext = resolveImageExt(url);
    triggerAnchorDownload(url, `${safeBase}.${ext}`, true);
  }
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
  const [popularTags, setPopularTags] = useState<PopularForumTag[]>([]);
  const [gradeFilter, setGradeFilter] = useState<string>('Tất cả');
  const [activeTagFilter, setActiveTagFilter] = useState<string | null>(null);

  const [postContent, setPostContent] = useState('');
  const [postGrade, setPostGrade] = useState<string>('Chung');
  const [postSelectedTags, setPostSelectedTags] = useState<string[]>([]);
  const [postCustomTags, setPostCustomTags] = useState('');
  const [postImage, setPostImage] = useState<string | null>(null);
  const [postStagedFiles, setPostStagedFiles] = useState<StagedAttachmentItem[]>([]);
  const [postAnonymous, setPostAnonymous] = useState(false);
  const [showPostIconPicker, setShowPostIconPicker] = useState(false);
  const [postBusy, setPostBusy] = useState(false);
  const [postError, setPostError] = useState('');
  const postFileRef = useRef<HTMLInputElement | null>(null);
  const composerTextareaRef = useRef<HTMLTextAreaElement | null>(null);

  const [commentDrafts, setCommentDrafts] = useState<Record<string, string>>({});
  const [commentImages, setCommentImages] = useState<Record<string, string | null>>({});
  const [commentStagedFiles, setCommentStagedFiles] = useState<Record<string, StagedAttachmentItem[]>>({});
  const [commentAnon, setCommentAnon] = useState<Record<string, boolean>>({});
  const [openCommentIconPostId, setOpenCommentIconPostId] = useState<string | null>(null);
  const [openReactionPostId, setOpenReactionPostId] = useState<string | null>(null);
  const [commentBusyId, setCommentBusyId] = useState<string | null>(null);
  const [pinBusyId, setPinBusyId] = useState<string | null>(null);
  const [zoomImg, setZoomImg] = useState<{ url: string; filenameBase: string } | null>(null);
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [panOffset, setPanOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef<{ x: number; y: number; origX: number; origY: number } | null>(null);

  function openLightbox(url: string, filenameBase = 'anh-dien-dan-toan') {
    setZoomLevel(1);
    setPanOffset({ x: 0, y: 0 });
    setIsDragging(false);
    dragStartRef.current = null;
    setZoomImg({ url, filenameBase });
  }

  function closeLightbox() {
    setZoomImg(null);
    setZoomLevel(1);
    setPanOffset({ x: 0, y: 0 });
    setIsDragging(false);
    dragStartRef.current = null;
  }

  function adjustZoom(delta: number) {
    setZoomLevel((prev) => {
      const next = Math.min(3, Math.max(0.5, Math.round((prev + delta) * 100) / 100));
      if (next <= 1) {
        setPanOffset({ x: 0, y: 0 });
      }
      return next;
    });
  }

  function resetZoomFit() {
    setZoomLevel(1);
    setPanOffset({ x: 0, y: 0 });
  }

  function toggleDoubleClickZoom() {
    setZoomLevel((prev) => {
      const next = prev > 1 ? 1 : 2;
      setPanOffset({ x: 0, y: 0 });
      return next;
    });
  }

  useEffect(() => {
    if (!zoomImg) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        adjustZoom(0.25);
      } else if (e.key === '-' || e.key === '_') {
        e.preventDefault();
        adjustZoom(-0.25);
      } else if (e.key === '0') {
        e.preventDefault();
        resetZoomFit();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        closeLightbox();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomImg]);

  async function loadForum(tagOverride?: string | null) {
    const targetTag = tagOverride !== undefined ? tagOverride : activeTagFilter;
    setLoading(true);
    setLoadError('');
    try {
      const url = targetTag
        ? `/api/forum/posts?tag=${encodeURIComponent(targetTag)}`
        : '/api/forum/posts';
      const r = await fetch(url, { method: 'GET', credentials: 'same-origin' });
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
      if (Array.isArray(data.popularTags)) {
        setPopularTags(data.popularTags);
      }
      setUnauth(false);
    } catch (err: any) {
      setLoadError(err?.message || 'Không tải được Diễn đàn. Vui lòng thử lại.');
    } finally {
      setLoading(false);
    }
  }

  function handleSelectTagFilter(rawTag: string | null) {
    const normalized = rawTag ? normalizeHashtag(rawTag) : null;
    const nextTag = normalized && normalized === activeTagFilter ? null : normalized || null;
    setActiveTagFilter(nextTag);
    void loadForum(nextTag);
  }

  function toggleComposerSuggestedTag(tag: string) {
    setPostSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  }

  useEffect(() => {
    void loadForum(null);
  }, []);

  async function handleCreatePost(e: React.FormEvent) {
    e.preventDefault();
    if ((!postContent.trim() && !postImage && postStagedFiles.length === 0) || postBusy) return;
    setPostBusy(true);
    setPostError('');
    const hashtags = combineComposerHashtags(postSelectedTags, postCustomTags);
    try {
      const attachmentIds =
        postStagedFiles.length > 0 ? await uploadStagedAttachments(postStagedFiles, 'forum') : [];
      const res = await apiRequest<{ ok: true; post: ForumPost }>('/api/forum/posts', 'POST', {
        content: postContent.trim(),
        gradeTag: postGrade,
        imageUrl: postImage,
        attachmentIds,
        isAnonymous: actor?.role === 'student' ? postAnonymous : false,
        hashtags,
      });
      setPosts((prev) => [res.post, ...prev]);
      if (Array.isArray(res.post.hashtags) && res.post.hashtags.length > 0) {
        setPopularTags((prev) => {
          const map = new Map<string, number>(prev.map((item) => [normalizeHashtag(item.tag), item.count]));
          for (const t of res.post.hashtags || []) {
            const clean = normalizeHashtag(t);
            if (clean) map.set(clean, (map.get(clean) || 0) + 1);
          }
          return Array.from(map.entries())
            .map(([tag, count]) => ({ tag, count }))
            .sort((a, b) => b.count - a.count);
        });
      }
      setPostContent('');
      setPostSelectedTags([]);
      setPostCustomTags('');
      setPostImage(null);
      setPostStagedFiles([]);
      setShowPostIconPicker(false);
    } catch (err: any) {
      setPostError(err.message || 'Đăng bài thất bại.');
    } finally {
      setPostBusy(false);
    }
  }

  async function handleTogglePinPost(post: ForumPost) {
    if (actor?.role !== 'admin' || pinBusyId === post.id) return;
    setPinBusyId(post.id);
    const nextPinned = !isPostPinned(post);
    try {
      const res = await apiRequest<{ ok: true; id?: string; is_pinned?: boolean | number }>(
        `/api/forum/questions/${encodeURIComponent(post.id)}/pin`,
        'POST',
        { pinned: nextPinned }
      );
      const resolvedPinned =
        res && res.is_pinned !== undefined ? Boolean(res.is_pinned) : nextPinned;
      setPosts((prev) =>
        prev.map((x) => (x.id === post.id ? { ...x, is_pinned: resolvedPinned } : x))
      );
    } catch {}
    setPinBusyId(null);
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
    const staged = commentStagedFiles[postId] || [];
    if ((!text && !img && staged.length === 0) || commentBusyId === postId) return;
    setCommentBusyId(postId);
    try {
      const attachmentIds =
        staged.length > 0 ? await uploadStagedAttachments(staged, 'forum') : [];
      const res = await apiRequest<{ ok: true; comment: ForumComment }>(
        `/api/forum/posts/${encodeURIComponent(postId)}/comments`,
        'POST',
        {
          content: text,
          imageUrl: img,
          attachmentIds,
          isAnonymous: actor?.role === 'student' ? Boolean(commentAnon[postId]) : false,
        }
      );
      setPosts((prev) =>
        prev.map((p) => (p.id === postId ? { ...p, comments: [...p.comments, res.comment] } : p))
      );
      setCommentDrafts((prev) => ({ ...prev, [postId]: '' }));
      setCommentImages((prev) => ({ ...prev, [postId]: null }));
      setCommentStagedFiles((prev) => ({ ...prev, [postId]: [] }));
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
      <div className="flex items-center justify-center py-20 text-sm font-semibold text-slate-600 dark:text-slate-300">
        <Loader2 className="mr-2 h-5 w-5 animate-spin text-primary" /> Đang mở Cộng đồng Diễn đàn Toán học...
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="editorial-card mx-auto max-w-lg border-t-4 border-t-rose-600 bg-white p-7 text-center dark:bg-slate-900">
        <h2 className="font-display text-base font-extrabold text-rose-600 dark:text-rose-400">Không thể tải Diễn đàn</h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{loadError}</p>
        <Button variant="outline" size="sm" className="mt-4 rounded-xl" onClick={() => loadForum()}>
          <RefreshCw className="mr-1.5 h-3.5 w-3.5" /> Thử tải lại
        </Button>
      </div>
    );
  }

  if (unauth) {
    return (
      <div className="editorial-card mx-auto max-w-lg bg-white p-8 text-center dark:bg-slate-900">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-900 text-white shadow-md dark:bg-primary dark:text-slate-950">
          <Users className="h-8 w-8" />
        </div>
        <h1 className="font-display text-xl font-extrabold text-slate-900 dark:text-white">Diễn đàn Hỏi bài Toán học</h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          Không gian thảo luận bài khó dành riêng cho học sinh và giáo viên trong lớp. Đăng nhập để đăng ảnh đề bài và
          nhận lời giải cùng mọi người.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2.5">
          <button
            type="button"
            className="btn-vibrant-rose inline-flex h-10 items-center justify-center rounded-xl px-4 text-xs font-extrabold"
            onClick={onGoStudent}
          >
            <KeyRound className="mr-1.5 h-4 w-4" /> Đăng nhập Học sinh
          </button>
          <Button
            variant="outline"
            className="h-10 rounded-xl border-slate-300 font-bold dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            onClick={onGoAdmin}
          >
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

  const gradeFilteredPosts =
    gradeFilter === 'Tất cả'
      ? posts
      : gradeFilter === 'Chưa có lời giải'
        ? posts.filter((p) => p.comments.length === 0)
        : posts.filter((p) => p.grade_tag === gradeFilter);

  const tagFilteredPosts = activeTagFilter
    ? gradeFilteredPosts.filter((p) =>
        (p.hashtags || []).map((t) => normalizeHashtag(t)).includes(activeTagFilter)
      )
    : gradeFilteredPosts;

  const visiblePosts = [...tagFilteredPosts].sort((a, b) => {
    const ap = isPostPinned(a) ? 1 : 0;
    const bp = isPostPinned(b) ? 1 : 0;
    return bp - ap;
  });

  const sidebarHashtags: PopularForumTag[] = (() => {
    const countMap = new Map<string, number>();
    for (const item of popularTags) {
      const clean = normalizeHashtag(item.tag);
      if (clean) countMap.set(clean, item.count);
    }
    const ordered: PopularForumTag[] = [];
    const seen = new Set<string>();
    for (const item of popularTags) {
      const clean = normalizeHashtag(item.tag);
      if (!clean || seen.has(clean)) continue;
      seen.add(clean);
      ordered.push({ tag: clean, count: item.count });
    }
    for (const sug of SUGGESTED_HASHTAGS) {
      if (seen.has(sug)) continue;
      seen.add(sug);
      ordered.push({ tag: sug, count: countMap.get(sug) || 0 });
    }
    return ordered;
  })();

  return (
    <div className="mx-auto max-w-6xl space-y-6 overflow-x-clip pb-8">
      {/* VIBRANT GRADIENT STUDIO — ROSE–PINK–ORANGE COMMUNITY HEADER */}
      <section className="rounded-2xl border border-rose-400/30 bg-gradient-to-r from-rose-600 via-pink-600 to-orange-500 p-5 text-white shadow-lg dark:from-rose-950 dark:via-pink-950 dark:to-orange-950 sm:p-7">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-amber-200 ring-1 ring-white/25 backdrop-blur-xs sm:h-14 sm:w-14">
              <Users className="h-6 w-6 sm:h-7 sm:w-7" />
            </div>
            <div className="min-w-0 space-y-1.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-rose-50">
                Cộng đồng lớp học • Hỗ trợ dán ảnh Ctrl+V
              </span>
              <h1 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                Diễn đàn Hỏi bài &amp; Giải đáp ({posts.length} bài đang hoạt động)
              </h1>
              <p className="max-w-2xl text-xs leading-relaxed text-rose-50/90 sm:text-sm">
                Trao đổi bài khó, đăng câu hỏi ẩn danh hoặc kèm ảnh chụp bài làm — Thầy Tùng và bạn bè giải đáp trực tiếp.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 lg:shrink-0">
            <button
              type="button"
              onClick={() => {
                composerTextareaRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                composerTextareaRef.current?.focus();
              }}
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-white px-4 text-xs font-extrabold text-rose-700 shadow-sm transition hover:bg-rose-50 active:scale-[0.98]"
            >
              <Send className="h-3.5 w-3.5" /> Đăng câu hỏi mới
            </button>
            <button
              type="button"
              onClick={() => loadForum()}
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-4 text-xs font-extrabold text-white backdrop-blur-xs transition hover:bg-white/20"
            >
              <RefreshCw className="h-3.5 w-3.5" /> Làm mới
            </button>
          </div>
        </div>
      </section>

      <div className="grid items-start gap-5 lg:grid-cols-[270px_minmax(0,1fr)] lg:gap-6">
      {/* LEFT STICKY SIDEBAR — VIBRANT MULTICOLOR FILTERS */}
      <aside className="min-w-0 space-y-4 lg:sticky lg:top-24">
        <div className="editorial-card border-rose-200 bg-white p-5 dark:border-rose-800/70 dark:bg-slate-900">
          <div className="flex items-start gap-2 rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-[11px] font-semibold text-amber-900 dark:border-amber-700/70 dark:bg-amber-950/50 dark:text-amber-200">
            <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
            <span>Bài viết &amp; tệp đính kèm trên Diễn đàn tự động lưu 10 ngày rồi xóa để bảng tin luôn gọn nhẹ.</span>
          </div>

          <div className="mt-4 hidden text-[11px] font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-300 lg:block">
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
                      ? getForumGradeActiveClass(g)
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                  )}
                >
                  <span>{g}</span>
                  <span
                    className={cn(
                      'rounded-full px-1.5 py-0.5 text-[10px] font-extrabold tabular-nums',
                      active
                        ? 'bg-white/25 text-white'
                        : 'bg-white text-slate-700 dark:bg-slate-700 dark:text-slate-200'
                    )}
                  >
                    {tagCounts[g] || 0}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="mt-4 border-t border-slate-200 pt-3.5 dark:border-slate-700">
            <div className="flex items-center justify-between gap-2 text-[11px] font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-300">
              <span className="inline-flex items-center gap-1">
                <Hash className="h-3.5 w-3.5 text-rose-500" /> Chủ đề Hashtag
              </span>
              {activeTagFilter && (
                <button
                  type="button"
                  onClick={() => handleSelectTagFilter(null)}
                  className="text-[10px] font-bold normal-case text-rose-600 hover:underline dark:text-rose-400"
                >
                  Xóa lọc
                </button>
              )}
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {sidebarHashtags.map(({ tag, count }) => {
                const active = activeTagFilter === tag;
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => handleSelectTagFilter(tag)}
                    className={cn(
                      'inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-bold transition-all',
                      getHashtagChipClass(tag, active)
                    )}
                  >
                    <span>#{tag}</span>
                    {count > 0 && (
                      <span
                        className={cn(
                          'rounded-full px-1 text-[10px] font-extrabold tabular-nums',
                          active
                            ? 'bg-white/25 text-white'
                            : 'bg-white/90 text-slate-800 dark:bg-slate-900/80 dark:text-slate-100'
                        )}
                      >
                        {count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </aside>

      {/* RIGHT MAIN STUDY FEED */}
      <div className="min-w-0 space-y-5">
        {/* Post Composer Card — Crisp Solid .editorial-card */}
        <div className="editorial-card border-rose-200 bg-white p-5 dark:border-rose-800/70 dark:bg-slate-900 sm:p-6">
          <form onSubmit={handleCreatePost} className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2 text-xs font-bold text-slate-800 dark:text-slate-100">
                <span
                  className={cn(
                    'flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold text-white shadow-sm',
                    actor?.role === 'admin'
                      ? 'bg-slate-900 dark:bg-primary dark:text-slate-950'
                      : postAnonymous
                        ? 'bg-slate-700'
                        : 'bg-sky-600'
                  )}
                >
                  {actor?.role === 'admin' ? (
                    <Crown className="h-4 w-4" />
                  ) : postAnonymous ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    actor?.name.slice(0, 1).toUpperCase()
                  )}
                </span>
                <span className="truncate">{actor?.role === 'student' && postAnonymous ? 'Học sinh ẩn danh' : actor?.name}</span>
                {actor?.role === 'admin' && (
                  <Badge className="inline-flex items-center gap-1 bg-slate-900 text-[10px] font-extrabold text-white hover:bg-slate-900 dark:bg-primary dark:text-slate-950">
                    <GraduationCap className="h-3 w-3" /> Giáo viên
                  </Badge>
                )}
                {actor?.role === 'student' && (
                  <button
                    type="button"
                    onClick={() => setPostAnonymous((v) => !v)}
                    aria-pressed={postAnonymous}
                    className={cn(
                      'inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-bold transition',
                      postAnonymous
                        ? 'border-slate-900 bg-slate-900 text-white dark:border-primary dark:bg-primary dark:text-slate-950'
                        : 'border-slate-300 bg-slate-100 text-slate-700 hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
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

              <div className="flex shrink-0 flex-wrap items-center gap-2">
                <span className="hidden items-center gap-1 rounded-full border border-slate-200 bg-slate-100 px-2.5 py-1 text-[10px] font-extrabold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 sm:inline-flex">
                  <Sparkles className="h-3 w-3 text-primary" /> Hỗ trợ Ctrl+V dán ảnh
                </span>
                <select
                  className="rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-900 transition focus:border-primary dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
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
              <div className="rounded-xl border border-slate-300 bg-slate-100 px-3 py-2 text-[11px] font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                Các bạn cùng lớp sẽ thấy bài dưới tên <strong>Học sinh ẩn danh</strong>. Thầy Tùng vẫn xem được danh tính để hỗ trợ khi cần.
              </div>
            )}

            <textarea
              ref={composerTextareaRef}
              rows={3}
              className="w-full rounded-xl border border-slate-300 bg-slate-50 p-3.5 text-sm text-slate-900 transition placeholder:text-slate-400 focus:border-primary focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus:border-primary dark:focus:bg-slate-900"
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

            {/* Post Composer Hashtags */}
            <div className="space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-800/60">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-slate-700 dark:text-slate-200">
                  <Hash className="h-3.5 w-3.5" /> Gắn thẻ:
                </span>
                {SUGGESTED_HASHTAGS.map((tag) => {
                  const selected = postSelectedTags.includes(tag);
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => toggleComposerSuggestedTag(tag)}
                      aria-pressed={selected}
                      className={cn(
                        'rounded-full border px-2.5 py-0.5 text-[11px] font-bold transition-all',
                        getHashtagChipClass(tag, selected)
                      )}
                    >
                      #{tag}
                    </button>
                  );
                })}
              </div>
              <Input
                type="text"
                value={postCustomTags}
                onChange={(e) => setPostCustomTags(e.target.value)}
                placeholder="Thêm #hashtag tùy chọn, cách nhau bằng dấu cách..."
                className="h-8 rounded-lg border border-slate-300 bg-white text-xs text-slate-800 placeholder:text-slate-400 focus:border-primary dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                maxLength={160}
              />
            </div>

            {postImage && (
              <div className="relative inline-block max-w-full overflow-hidden rounded-xl border border-slate-300 bg-slate-50 p-2 shadow-sm dark:border-slate-700 dark:bg-slate-800">
                <img src={postImage} alt="Ảnh đính kèm" className="max-h-52 max-w-full rounded-lg object-contain" />
                <button
                  type="button"
                  onClick={() => setPostImage(null)}
                  className="absolute right-3 top-3 rounded-full bg-slate-950/80 p-1.5 text-white shadow transition hover:bg-rose-600"
                  title="Gỡ ảnh"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            )}

            <FileAttachmentStager
              scope="forum"
              items={postStagedFiles}
              onChange={setPostStagedFiles}
              disabled={postBusy}
              compact
            />

            {postError && <div className="text-xs font-semibold text-rose-600 dark:text-rose-400">{postError}</div>}

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <div className="flex shrink-0 flex-wrap items-center gap-2">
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
                  className="rounded-xl border-slate-300 bg-white text-xs font-bold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
                  onClick={() => postFileRef.current?.click()}
                >
                  <ImagePlus className="mr-1.5 h-4 w-4" /> Đính kèm ảnh đề bài
                </Button>
                <Button
                  type="button"
                  variant={showPostIconPicker ? 'secondary' : 'outline'}
                  size="sm"
                  className="rounded-xl border-slate-300 bg-white text-xs font-bold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
                  onClick={() => setShowPostIconPicker((v) => !v)}
                >
                  <SmilePlus className="mr-1.5 h-4 w-4 text-amber-500" /> Chọn Icon
                </Button>
              </div>
              <button
                type="submit"
                className="btn-vibrant-rose inline-flex h-9 items-center justify-center rounded-xl px-4 text-xs font-extrabold disabled:opacity-50"
                disabled={postBusy || (!postContent.trim() && !postImage && postStagedFiles.length === 0)}
              >
                {postBusy ? <Loader2 className="mr-1.5 h-4 w-4 animate-spin" /> : <Send className="mr-1.5 h-3.5 w-3.5" />}
                Đăng bài lên Diễn đàn
              </button>
            </div>
            {showPostIconPicker && (
              <IconPickerPanel
                onPick={(sym) => setPostContent((prev) => `${prev}${sym}`)}
                onClose={() => setShowPostIconPicker(false)}
              />
            )}
          </form>
        </div>

        {/* Active Hashtag Filter Bar */}
        {activeTagFilter && (
          <div className="editorial-card flex flex-wrap items-center justify-between gap-2 border-rose-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-800 dark:border-rose-800/70 dark:bg-slate-900 dark:text-slate-100">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-rose-500 to-orange-500 px-3 py-1 text-xs font-extrabold text-white shadow-sm">
                <span>Đang lọc: #{activeTagFilter}</span>
                <button
                  type="button"
                  onClick={() => handleSelectTagFilter(null)}
                  className="ml-0.5 rounded-full px-1 leading-none opacity-85 transition hover:opacity-100"
                  aria-label="Bỏ lọc hashtag"
                  title="Bỏ lọc hashtag"
                >
                  ×
                </button>
              </span>
              <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                ({visiblePosts.length} bài viết)
              </span>
            </div>
          </div>
        )}

        {/* Feed Threads */}
        {visiblePosts.length === 0 ? (
          <div className="editorial-card border-dashed bg-white py-14 text-center text-sm font-medium text-slate-600 dark:bg-slate-900 dark:text-slate-300">
            {activeTagFilter
              ? `Chưa có bài đăng nào gắn thẻ #${activeTagFilter}.`
              : 'Chưa có bài đăng nào trong chủ đề này. Em hãy là người đầu tiên đặt câu hỏi!'}
          </div>
        ) : (
          <div className="space-y-5">
            {visiblePosts.map((p) => {
              const canDeletePost = Boolean(p.can_delete ?? (actor?.role === 'admin' || actor?.id === p.author_id));
              const pinned = isPostPinned(p);
              const postTags = Array.isArray(p.hashtags)
                ? p.hashtags.map((t) => normalizeHashtag(t)).filter(Boolean)
                : [];
              const activeReactionMeta = REACTION_META.find((r) => r.key === p.myReaction) || null;
              const reactionSummary = REACTION_META.filter((r) => (p.reactionCounts?.[r.key] || 0) > 0);
              return (
                <article
                  key={p.id}
                  className={cn(
                    'editorial-card bg-white p-5 dark:bg-slate-900 sm:p-6',
                    pinned
                      ? 'border-amber-400 border-l-4 border-l-amber-500 dark:border-amber-600 dark:border-l-amber-400'
                      : p.author_role === 'admin'
                        ? 'border-sky-400 border-l-4 border-l-sky-600 dark:border-sky-600 dark:border-l-sky-400'
                        : ''
                  )}
                >
                  {pinned && (
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 px-3 py-1 text-[11px] font-black text-white shadow-sm">
                        <span>📌 Đã ghim bởi Thầy Tùng</span>
                      </span>
                    </div>
                  )}

                  {/* Author Header */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 flex-1 items-center gap-3">
                      <div
                        className={cn(
                          'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold text-white shadow-sm',
                          p.author_role === 'admin'
                            ? 'bg-slate-900 dark:bg-primary dark:text-slate-950'
                            : p.is_anonymous
                              ? 'bg-slate-700 dark:bg-slate-800'
                              : 'bg-sky-600'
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
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5 text-sm font-bold text-slate-900 dark:text-white">
                          <span className="break-words">{p.author_name}</span>
                          {p.author_role === 'admin' ? (
                            <Badge className="inline-flex items-center gap-1 bg-slate-900 text-[10px] font-extrabold text-white hover:bg-slate-900 dark:bg-primary dark:text-slate-950">
                              <GraduationCap className="h-3 w-3" /> Giáo viên
                            </Badge>
                          ) : p.is_anonymous ? (
                            <>
                              <Badge variant="outline" className="border-slate-300 bg-slate-100 text-[10px] font-bold text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200">
                                Ẩn danh
                              </Badge>
                              {p.is_mine && (
                                <Badge className="border border-sky-300 bg-sky-50 text-[10px] font-bold text-sky-900 hover:bg-sky-50 dark:border-sky-700 dark:bg-sky-950 dark:text-sky-200">
                                  Bài của em
                                </Badge>
                              )}
                              {p.real_author_hint && (
                                <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-amber-900 dark:bg-amber-950/70 dark:text-amber-200">
                                  GV xem: {p.real_author_hint}
                                </span>
                              )}
                            </>
                          ) : (
                            <>
                              <Badge variant="outline" className="border-slate-300 bg-slate-100 text-[10px] font-bold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                                Học sinh
                              </Badge>
                              {p.author_code && (
                                <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                                  {p.author_code}
                                </span>
                              )}
                            </>
                          )}
                          <span className="rounded-full border border-slate-200 bg-slate-100 px-2 py-0.5 text-[10px] font-extrabold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                            {p.grade_tag}
                          </span>
                        </div>
                        <div className="mt-0.5 flex flex-wrap items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                          <span>{(p.created_at || '').slice(0, 16).replace('T', ' ')}</span>
                          <span>&bull;</span>
                          <span className="font-semibold text-amber-700 dark:text-amber-400">
                            {formatRemaining10d(p.expires_at)}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-1.5">
                      {actor?.role === 'admin' && (
                        <button
                          type="button"
                          disabled={pinBusyId === p.id}
                          onClick={() => void handleTogglePinPost(p)}
                          title={pinned ? 'Bỏ ghim bài viết' : 'Ghim bài viết lên đầu Diễn đàn'}
                          className={cn(
                            'inline-flex h-8 items-center gap-1 rounded-xl border px-2.5 text-[11px] font-extrabold transition-all',
                            pinned
                              ? 'border-amber-500 bg-amber-100 text-amber-950 hover:bg-amber-200 dark:border-amber-500 dark:bg-amber-950/80 dark:text-amber-200 dark:hover:bg-amber-900/80'
                              : 'border-slate-300 bg-slate-50 text-slate-800 hover:border-amber-500 hover:bg-amber-50 hover:text-amber-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-amber-400 dark:hover:bg-amber-950/60 dark:hover:text-amber-200'
                          )}
                        >
                          {pinBusyId === p.id ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          ) : pinned ? (
                            <span>Bỏ ghim</span>
                          ) : (
                            <span>📌 Ghim bài</span>
                          )}
                        </button>
                      )}
                      {canDeletePost && (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 w-8 shrink-0 rounded-xl p-0 text-rose-500 hover:bg-rose-50 hover:text-rose-700 dark:hover:bg-rose-950/60"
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
                  </div>

                  {/* Post Content */}
                  {p.content && p.content !== '[Hình ảnh bài tập]' && (
                    <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-relaxed text-slate-800 dark:text-slate-100">
                      {p.content}
                    </p>
                  )}
                  {p.image_url && (
                    <div className="mt-3 overflow-hidden rounded-xl border border-slate-200 bg-slate-50 shadow-sm dark:border-slate-700 dark:bg-slate-800/70">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-900">
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-slate-600 dark:text-slate-300">
                          <ZoomIn className="h-3.5 w-3.5 text-primary" />
                          <span>Nhấn vào ảnh để phóng to chi tiết</span>
                        </span>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => openLightbox(p.image_url!, `dien-dan-bai-${p.id.slice(0, 8)}`)}
                            className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1 text-[11px] font-extrabold text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
                            title="Mở ảnh ở chế độ phóng to chi tiết"
                          >
                            <span>🔍 Phóng to</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => void downloadForumImage(p.image_url!, `dien-dan-bai-${p.id.slice(0, 8)}`)}
                            className="inline-flex items-center gap-1 rounded-lg border border-emerald-400 bg-emerald-50 px-2.5 py-1 text-[11px] font-extrabold text-emerald-900 transition hover:bg-emerald-100 dark:border-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-200 dark:hover:bg-emerald-900/70"
                            title="Tải ảnh bài tập về máy"
                          >
                            <span>⬇ Tải ảnh</span>
                          </button>
                        </div>
                      </div>
                      <div className="p-2">
                        <img
                          src={p.image_url}
                          alt="Ảnh bài tập"
                          onClick={() => openLightbox(p.image_url!, `dien-dan-bai-${p.id.slice(0, 8)}`)}
                          className="max-h-[520px] w-full cursor-zoom-in rounded-xl bg-white object-contain dark:bg-slate-950"
                        />
                      </div>
                    </div>
                  )}

                  <AttachmentList attachments={p.attachments} />

                  {postTags.length > 0 && (
                    <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                      {postTags.map((tag) => {
                        const isFiltered = activeTagFilter === tag;
                        return (
                          <button
                            key={tag}
                            type="button"
                            onClick={() => handleSelectTagFilter(tag)}
                            className={cn(
                              'inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-bold transition-all',
                              getHashtagChipClass(tag, isFiltered)
                            )}
                            title={`Lọc các bài viết theo #${tag}`}
                          >
                            #{tag}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {/* Interaction Strip & 5-Reaction Bar */}
                  <div className="relative mt-3.5 space-y-2 border-y border-slate-200 py-2.5 dark:border-slate-700">
                    {openReactionPostId === p.id && (
                      <div className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1.5 shadow-sm dark:border-slate-700 dark:bg-slate-800">
                        {REACTION_META.map((rx) => {
                          const selected = p.myReaction === rx.key;
                          return (
                            <button
                              key={rx.key}
                              type="button"
                              onClick={() => handleReactPost(p.id, rx.key)}
                              className={cn(
                                'inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold transition hover:scale-105',
                                selected
                                  ? rx.activeClass
                                  : 'bg-white text-slate-700 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-700'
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
                            'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold transition',
                            activeReactionMeta
                              ? cn('border-transparent', activeReactionMeta.activeClass)
                              : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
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
                            'inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-bold transition',
                            openReactionPostId === p.id
                              ? 'border-slate-900 bg-slate-900 text-white dark:border-primary dark:bg-primary dark:text-slate-950'
                              : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                          )}
                          title="Mở thanh chọn 5 biểu cảm"
                        >
                          <SmilePlus className="h-3.5 w-3.5" />
                          <span>Cảm xúc</span>
                        </button>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                          <MessageSquare className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" />
                          {p.comments.length} bình luận
                        </span>
                      </div>

                      {reactionSummary.length > 0 && (
                        <div className="flex flex-wrap items-center gap-1">
                          {reactionSummary.map((r) => (
                            <span
                              key={r.key}
                              className="inline-flex items-center gap-0.5 rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-bold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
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
                    <div className="mt-3 space-y-2.5 border-l-2 border-slate-300 pl-3 dark:border-slate-700">
                      {p.comments.map((cm) => {
                        const canDelCm = Boolean(cm.can_delete ?? (actor?.role === 'admin' || actor?.id === cm.author_id));
                        const isPinned = Boolean(p.pinned_comment_id && p.pinned_comment_id === cm.id);
                        const isTeacherReply = cm.author_role === 'admin';
                        return (
                          <div
                            key={cm.id}
                            className={cn(
                              'rounded-xl border p-3.5 text-sm transition-all',
                              isPinned
                                ? 'border-slate-200 border-l-4 border-l-amber-500 bg-slate-50 dark:border-slate-700 dark:border-l-amber-400 dark:bg-slate-800/80'
                                : isTeacherReply
                                  ? 'border-slate-200 border-l-4 border-l-sky-600 bg-slate-50 dark:border-slate-700 dark:border-l-sky-400 dark:bg-slate-800/80'
                                  : 'border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800/60'
                            )}
                          >
                            {isPinned && (
                              <div className="mb-2 inline-flex items-center gap-1 rounded-full bg-amber-500 px-2.5 py-0.5 text-[10px] font-black text-slate-950">
                                <Pin className="h-3 w-3" /> LỜI GIẢI CHUẨN ĐƯỢC THẦY GHIM
                              </div>
                            )}
                            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                              <div className="flex min-w-0 flex-wrap items-center gap-1.5 font-bold text-slate-900 dark:text-white">
                                <span
                                  className={cn(
                                    'flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-[10px] font-extrabold text-white',
                                    isTeacherReply
                                      ? 'bg-slate-900 dark:bg-primary dark:text-slate-950'
                                      : cm.is_anonymous
                                        ? 'bg-slate-600'
                                        : 'bg-sky-600'
                                  )}
                                >
                                  {isTeacherReply ? (
                                    <Crown className="h-3 w-3" />
                                  ) : cm.is_anonymous ? (
                                    <EyeOff className="h-3 w-3" />
                                  ) : (
                                    cm.author_name.slice(0, 1).toUpperCase()
                                  )}
                                </span>
                                <span className="break-words">{cm.author_name}</span>
                                {isTeacherReply ? (
                                  <Badge className="inline-flex items-center gap-1 bg-slate-900 text-[10px] font-extrabold text-white hover:bg-slate-900 dark:bg-primary dark:text-slate-950">
                                    <GraduationCap className="h-3 w-3" /> Giáo viên
                                  </Badge>
                                ) : cm.is_anonymous ? (
                                  <>
                                    <Badge variant="outline" className="border-slate-300 bg-white text-[10px] font-bold text-slate-600 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-300">
                                      Ẩn danh
                                    </Badge>
                                    {cm.is_mine && (
                                      <span className="rounded bg-sky-100 px-1.5 py-0.5 text-[10px] font-bold text-sky-900 dark:bg-sky-950 dark:text-sky-200">
                                        Của em
                                      </span>
                                    )}
                                    {cm.real_author_hint && (
                                      <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-medium text-amber-900 dark:bg-amber-950/60 dark:text-amber-200">
                                        GV xem: {cm.real_author_hint}
                                      </span>
                                    )}
                                  </>
                                ) : (
                                  <>
                                    <Badge variant="outline" className="border-slate-300 bg-white text-[10px] font-bold text-slate-700 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200">
                                      Học sinh
                                    </Badge>
                                    {cm.author_code && (
                                      <span className="font-mono text-[10px] font-normal text-slate-500 dark:text-slate-400">
                                        {cm.author_code}
                                      </span>
                                    )}
                                  </>
                                )}
                              </div>
                              <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                                <button
                                  type="button"
                                  onClick={() => handleLikeComment(p.id, cm.id)}
                                  className={cn(
                                    'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-bold transition',
                                    cm.likedByMe
                                      ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/70 dark:text-rose-300'
                                      : 'text-slate-600 hover:bg-rose-50 hover:text-rose-600 dark:text-slate-300 dark:hover:bg-rose-950/50'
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
                                        ? 'bg-amber-500 text-slate-950'
                                        : 'bg-slate-200 text-slate-700 hover:bg-amber-200 dark:bg-slate-700 dark:text-slate-200 dark:hover:bg-amber-950/70 dark:hover:text-amber-200'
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
                              <p className="mt-1.5 whitespace-pre-wrap break-words text-slate-800 dark:text-slate-100">
                                {cm.content}
                              </p>
                            )}
                            {cm.image_url && (
                              <div className="mt-2 inline-block max-w-full overflow-hidden rounded-xl border border-slate-200 bg-white p-1.5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
                                <img
                                  src={cm.image_url}
                                  alt="Ảnh lời giải"
                                  onClick={() => openLightbox(cm.image_url!, `dien-dan-loi-giai-${cm.id.slice(0, 8)}`)}
                                  className="max-h-72 max-w-full cursor-zoom-in rounded-lg object-contain"
                                />
                              </div>
                            )}
                            <AttachmentList attachments={cm.attachments} />
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Comment Input */}
                  <div className="mt-3 space-y-2">
                    {commentImages[p.id] && (
                      <div className="inline-flex max-w-full items-center gap-2 rounded-xl border border-slate-300 bg-slate-50 p-1.5 dark:border-slate-700 dark:bg-slate-800">
                        <img
                          src={commentImages[p.id] || ''}
                          alt="Xem trước"
                          className="h-11 w-11 rounded-lg border border-slate-200 object-cover dark:border-slate-700"
                        />
                        <button
                          type="button"
                          className="rounded-lg p-1 text-rose-600 transition hover:bg-rose-100 dark:text-rose-400 dark:hover:bg-rose-950"
                          onClick={() => setCommentImages((prev) => ({ ...prev, [p.id]: null }))}
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    )}
                    <div className="flex flex-wrap items-center gap-1.5 sm:flex-nowrap">
                      <label
                        className="inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-1 rounded-xl border border-slate-300 bg-slate-50 px-2.5 text-xs font-bold text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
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
                            ? 'border-slate-900 bg-slate-900 text-white dark:border-primary dark:bg-primary dark:text-slate-950'
                            : 'border-slate-300 bg-white text-amber-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-amber-400 dark:hover:bg-slate-700'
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
                              ? 'border-slate-900 bg-slate-900 text-white dark:border-primary dark:bg-primary dark:text-slate-950'
                              : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                          )}
                          title="Bình luận ẩn danh"
                        >
                          <EyeOff className="h-3.5 w-3.5" />
                          <span className="hidden sm:inline">{commentAnon[p.id] ? 'Ẩn danh' : 'Tên thật'}</span>
                        </button>
                      )}
                      <Input
                        className="h-10 min-w-[120px] flex-1 rounded-xl border border-slate-300 bg-white text-sm focus:border-primary dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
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
                      <button
                        type="button"
                        className="btn-vibrant-rose inline-flex h-10 shrink-0 items-center justify-center rounded-xl px-3.5 disabled:opacity-50"
                        disabled={
                          commentBusyId === p.id ||
                          (!(commentDrafts[p.id] || '').trim() &&
                            !commentImages[p.id] &&
                            (commentStagedFiles[p.id] || []).length === 0)
                        }
                        onClick={() => handleSendComment(p.id)}
                      >
                        <Send className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <FileAttachmentStager
                      scope="forum"
                      items={commentStagedFiles[p.id] || []}
                      onChange={(next) => setCommentStagedFiles((prev) => ({ ...prev, [p.id]: next }))}
                      disabled={commentBusyId === p.id}
                      compact
                    />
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

      {/* Pro Zoom Image Lightbox Modal */}
      <Dialog open={!!zoomImg} onOpenChange={(o) => !o && closeLightbox()}>
        <DialogContent
          showCloseButton={false}
          className="flex max-h-[94vh] w-[96vw] max-w-[96vw] flex-col gap-0 overflow-hidden rounded-2xl border-2 border-cyan-400/55 bg-[#050811] p-0 text-white shadow-[0_0_40px_rgba(34,211,238,0.22)] sm:max-w-[92vw] lg:max-w-6xl"
        >
          {/* Top Pro Toolbar */}
          <DialogHeader className="flex-row flex-wrap items-center justify-between gap-2 space-y-0 border-b border-slate-800 bg-slate-900/95 px-3 py-2.5 text-left sm:px-4">
            <div className="flex items-center gap-2.5">
              <DialogTitle className="text-sm font-extrabold tracking-tight text-white sm:text-base">
                Xem ảnh chi tiết
              </DialogTitle>
              <span
                className="inline-flex items-center rounded-full border border-cyan-500/50 bg-cyan-950/80 px-2.5 py-0.5 font-mono text-xs font-extrabold tabular-nums text-cyan-200"
                aria-live="polite"
              >
                {Math.round(zoomLevel * 100)}%
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                disabled={zoomLevel <= 0.5}
                onClick={() => adjustZoom(-0.25)}
                className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-2.5 text-xs font-bold text-slate-100 transition hover:border-cyan-500 hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-45"
                title="Thu nhỏ (-)"
              >
                <Minus className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Thu nhỏ</span>
              </button>
              <button
                type="button"
                disabled={zoomLevel >= 3}
                onClick={() => adjustZoom(0.25)}
                className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-2.5 text-xs font-bold text-slate-100 transition hover:border-cyan-500 hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-45"
                title="Phóng to (+)"
              >
                <Plus className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Phóng to</span>
              </button>
              <button
                type="button"
                onClick={resetZoomFit}
                className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-2.5 text-xs font-bold text-slate-100 transition hover:border-cyan-500 hover:bg-slate-700"
                title="Khớp khung 100% (0)"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                <span>100%</span>
                <span className="hidden md:inline">Khớp khung</span>
              </button>
              {zoomImg && (
                <button
                  type="button"
                  onClick={() => void downloadForumImage(zoomImg.url, zoomImg.filenameBase)}
                  className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-emerald-400/70 bg-gradient-to-r from-emerald-600 to-teal-600 px-3 text-xs font-extrabold text-white shadow-sm transition hover:brightness-110"
                  title="Tải ảnh về máy"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>⬇ Tải ảnh về</span>
                </button>
              )}
              <button
                type="button"
                onClick={closeLightbox}
                className="inline-flex h-8 items-center gap-1 rounded-lg border border-rose-500/60 bg-rose-600/90 px-2.5 text-xs font-extrabold text-white transition hover:bg-rose-500"
                title="Đóng (Esc)"
              >
                <X className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Đóng</span>
              </button>
            </div>
          </DialogHeader>

          {/* Interactive Zoom & Pan Viewport */}
          {zoomImg && (
            <>
              <div
                onWheel={(e) => {
                  e.stopPropagation();
                  adjustZoom(e.deltaY < 0 ? 0.25 : -0.25);
                }}
                onDoubleClick={toggleDoubleClickZoom}
                onPointerDown={(e) => {
                  if (zoomLevel <= 1) return;
                  e.preventDefault();
                  e.currentTarget.setPointerCapture(e.pointerId);
                  setIsDragging(true);
                  dragStartRef.current = {
                    x: e.clientX,
                    y: e.clientY,
                    origX: panOffset.x,
                    origY: panOffset.y,
                  };
                }}
                onPointerMove={(e) => {
                  if (!isDragging || !dragStartRef.current) return;
                  const dx = e.clientX - dragStartRef.current.x;
                  const dy = e.clientY - dragStartRef.current.y;
                  setPanOffset({
                    x: dragStartRef.current.origX + dx,
                    y: dragStartRef.current.origY + dy,
                  });
                }}
                onPointerUp={(e) => {
                  if (isDragging) {
                    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                      e.currentTarget.releasePointerCapture(e.pointerId);
                    }
                    setIsDragging(false);
                    dragStartRef.current = null;
                  }
                }}
                onPointerCancel={(e) => {
                  if (isDragging) {
                    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                      e.currentTarget.releasePointerCapture(e.pointerId);
                    }
                    setIsDragging(false);
                    dragStartRef.current = null;
                  }
                }}
                className={cn(
                  'relative flex h-[74vh] w-full select-none items-center justify-center overflow-hidden bg-slate-950 p-3 touch-none sm:h-[78vh]',
                  zoomLevel > 1
                    ? isDragging
                      ? 'cursor-grabbing'
                      : 'cursor-grab'
                    : 'cursor-zoom-in'
                )}
              >
                <img
                  src={zoomImg.url}
                  alt="Ảnh chi tiết"
                  draggable={false}
                  style={{
                    transform: `translate3d(${panOffset.x}px, ${panOffset.y}px, 0) scale(${zoomLevel})`,
                    transition: isDragging ? 'none' : 'transform 140ms ease-out',
                  }}
                  className="max-h-full max-w-full rounded-xl object-contain shadow-lg will-change-transform"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 bg-slate-900/95 px-3 py-2 text-[11px] text-slate-300 sm:px-4">
                <span>
                  Cuộn chuột hoặc <kbd className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[10px]">+</kbd>{' '}
                  <kbd className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[10px]">-</kbd> để thu phóng • Nháy đúp ảnh 100% ↔ 200%
                </span>
                <span className="text-cyan-300">
                  {zoomLevel > 1 ? 'Đang phóng to: giữ chuột & kéo để di chuyển ảnh' : 'Nhấn Esc để đóng'}
                </span>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
