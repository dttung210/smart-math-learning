import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Circle,
  ExternalLink,
  Eye,
  EyeOff,
  FolderOpen,
  GraduationCap,
  Heart,
  History,
  KeyRound,
  Loader2,
  LogOut,
  Maximize2,
  MessageCircleQuestion,
  MessageSquare,
  Minimize2,
  PlayCircle,
  Search,
  Send,
  X,
} from 'lucide-react';
import { apiRequest, PublicCatalogRow, StudentQuestion, VideoComment } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { MathFormula } from '@/components/MathText';
import { cn } from '@/lib/utils';

interface StudentInfo {
  code: string;
  full_name: string;
  expires_at: string | null;
}

export function StudentPortal() {
  const [checking, setChecking] = useState(true);
  const [student, setStudent] = useState<StudentInfo | null>(null);
  const [rows, setRows] = useState<PublicCatalogRow[]>([]);

  // Login form
  const [code, setCode] = useState('');
  const [secret, setSecret] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState('');

  // Learning view (synced with Cloudflare D1)
  const [selectedCourseId, setSelectedCourseId] = useState('');
  const [selectedChapterId, setSelectedChapterId] = useState('');
  const [watchFilter, setWatchFilter] = useState<'all' | 'unwatched'>('all');
  const [query, setQuery] = useState('');
  const [currentVideo, setCurrentVideo] = useState<PublicCatalogRow | null>(null);
  const [lastVideoId, setLastVideoId] = useState<string | null>(null);
  const [theaterMode, setTheaterMode] = useState(false);
  const [watchedIds, setWatchedIds] = useState<string[]>([]);
  const [syncingProgress, setSyncingProgress] = useState(false);
  const [expandedChapters, setExpandedChapters] = useState<Record<string, boolean>>({});

  // Likes & Comments state
  const [likeCount, setLikeCount] = useState(0);
  const [likedByMe, setLikedByMe] = useState(false);
  const [likeBusy, setLikeBusy] = useState(false);
  const [comments, setComments] = useState<VideoComment[]>([]);
  const [commentInput, setCommentInput] = useState('');
  const [commentBusy, setCommentBusy] = useState(false);

  // Private 1-on-1 Q&A state
  const [qaOpen, setQaOpen] = useState(false);
  const [questions, setQuestions] = useState<StudentQuestion[]>([]);
  const [questionInput, setQuestionInput] = useState('');
  const [questionBusy, setQuestionBusy] = useState(false);
  const [qaFeedback, setQaFeedback] = useState('');

  useEffect(() => {
    if (!student || !currentVideo) {
      setLikeCount(0);
      setLikedByMe(false);
      setComments([]);
      return;
    }
    let alive = true;
    apiRequest<{ ok: true; likeCount: number; likedByMe: boolean; comments: VideoComment[] }>(
      `/api/student/video/${encodeURIComponent(currentVideo.video_id)}/interactions`,
      'GET'
    )
      .then((res) => {
        if (!alive) return;
        setLikeCount(res.likeCount || 0);
        setLikedByMe(!!res.likedByMe);
        setComments(Array.isArray(res.comments) ? res.comments : []);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [student, currentVideo?.video_id]);

  async function loadMyQuestions() {
    const res = await apiRequest<{ ok: true; questions: StudentQuestion[] }>('/api/student/questions', 'GET');
    setQuestions(Array.isArray(res.questions) ? res.questions : []);
  }

  async function handleToggleLike() {
    if (!currentVideo || likeBusy) return;
    setLikeBusy(true);
    try {
      const res = await apiRequest<{ ok: true; likedByMe: boolean; likeCount: number }>(
        `/api/student/video/${encodeURIComponent(currentVideo.video_id)}/like`,
        'POST',
        {}
      );
      setLikedByMe(res.likedByMe);
      setLikeCount(res.likeCount);
    } catch {}
    setLikeBusy(false);
  }

  async function handleSendComment(e: React.FormEvent) {
    e.preventDefault();
    if (!currentVideo || !commentInput.trim() || commentBusy) return;
    setCommentBusy(true);
    try {
      const res = await apiRequest<{ ok: true; comment: VideoComment }>(
        `/api/student/video/${encodeURIComponent(currentVideo.video_id)}/comments`,
        'POST',
        { content: commentInput.trim() }
      );
      setComments((prev) => [...prev, res.comment]);
      setCommentInput('');
    } catch {}
    setCommentBusy(false);
  }

  async function handleSendQuestion(e: React.FormEvent) {
    e.preventDefault();
    if (!questionInput.trim() || questionBusy) return;
    setQuestionBusy(true);
    setQaFeedback('');
    try {
      const res = await apiRequest<{ ok: true; question: StudentQuestion }>('/api/student/questions', 'POST', {
        question: questionInput.trim(),
        videoId: currentVideo?.video_id || null,
        videoTitle: currentVideo?.video_title || null,
      });
      setQuestions((prev) => [res.question, ...prev]);
      setQuestionInput('');
      setQaFeedback('Đã gửi câu hỏi tới thầy! Thầy trả lời sẽ hiện ngay tại đây.');
    } catch (err: any) {
      setQaFeedback(err.message || 'Gửi câu hỏi thất bại.');
    } finally {
      setQuestionBusy(false);
    }
  }

  async function loadStudentCatalog() {
    const res = await apiRequest<{
      ok: true;
      student: StudentInfo;
      items: PublicCatalogRow[];
      watchedVideoIds?: string[];
      lastVideoId?: string | null;
    }>('/api/student/catalog', 'GET');
    setStudent(res.student);
    setRows(res.items);
    setWatchedIds(Array.isArray(res.watchedVideoIds) ? res.watchedVideoIds : []);
    setLastVideoId(res.lastVideoId || null);

    if (res.items.length > 0) {
      const lastRow = res.lastVideoId ? res.items.find((r) => r.video_id === res.lastVideoId) : null;
      const initialRow = lastRow || res.items[0];
      setSelectedCourseId((prev) =>
        res.items.some((r) => r.course_id === prev) ? prev : initialRow.course_id
      );
      setCurrentVideo((prev) =>
        prev && res.items.some((r) => r.video_id === prev.video_id) ? prev : initialRow
      );
      setExpandedChapters((prev) =>
        Object.keys(prev).length > 0 ? prev : { [initialRow.chapter_id]: true }
      );
    }
  }

  useEffect(() => {
    loadStudentCatalog()
      .catch(() => setStudent(null))
      .finally(() => setChecking(false));
  }, []);

  function selectVideo(v: PublicCatalogRow) {
    setCurrentVideo(v);
    setLastVideoId(v.video_id);
    setExpandedChapters((prev) => ({ ...prev, [v.chapter_id]: true }));
    if (student) {
      apiRequest('/api/student/progress', 'POST', { videoId: v.video_id }).catch(() => {});
    }
  }

  async function toggleWatched(videoId: string) {
    if (!student || syncingProgress) return;
    const nextWatched = !watchedIds.includes(videoId);
    setWatchedIds((prev) => (nextWatched ? [...prev, videoId] : prev.filter((id) => id !== videoId)));
    setSyncingProgress(true);
    try {
      await apiRequest('/api/student/progress', 'POST', { videoId, watched: nextWatched });
    } catch {
      setWatchedIds((prev) => (nextWatched ? prev.filter((id) => id !== videoId) : [...prev, videoId]));
    } finally {
      setSyncingProgress(false);
    }
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoginError('');
    setLoginLoading(true);
    try {
      await apiRequest('/api/student/login', 'POST', {
        code: code.trim(),
        secret: secret.trim(),
      });
      setSecret('');
      setShowPassword(false);
      await loadStudentCatalog();
    } catch (err: any) {
      setSecret('');
      setLoginError(err.message || 'Đăng nhập thất bại.');
    } finally {
      setLoginLoading(false);
    }
  }

  async function handleLogout() {
    await apiRequest('/api/student/logout', 'POST', {}).catch(() => {});
    setStudent(null);
    setRows([]);
    setCurrentVideo(null);
    setWatchedIds([]);
    setLastVideoId(null);
    setSelectedChapterId('');
    setTheaterMode(false);
  }

  const courses = useMemo(() => {
    const m = new Map<string, string>();
    for (const r of rows) {
      if (!m.has(r.course_id)) m.set(r.course_id, r.course_title);
    }
    return Array.from(m.entries()).map(([id, title]) => ({ id, title }));
  }, [rows]);

  const chaptersInCourse = useMemo(() => {
    const m = new Map<string, string>();
    for (const r of rows) {
      if (selectedCourseId && r.course_id !== selectedCourseId) continue;
      if (!m.has(r.chapter_id)) m.set(r.chapter_id, r.chapter_title);
    }
    return Array.from(m.entries()).map(([id, title]) => ({ id, title }));
  }, [rows, selectedCourseId]);

  const { chaptersTree, flatVideos } = useMemo(() => {
    const q = query.trim().toLocaleLowerCase('vi');
    const filtered = rows.filter((r) => {
      if (selectedCourseId && r.course_id !== selectedCourseId) return false;
      if (selectedChapterId && r.chapter_id !== selectedChapterId) return false;
      if (watchFilter === 'unwatched' && watchedIds.includes(r.video_id)) return false;
      if (!q) return true;
      return `${r.chapter_title} ${r.lesson_title} ${r.topic_title} ${r.video_title}`
        .toLocaleLowerCase('vi')
        .includes(q);
    });

    const chMap = new Map<string, { id: string; title: string; total: number; watched: number; lessons: Map<string, any> }>();
    for (const r of filtered) {
      if (!chMap.has(r.chapter_id)) {
        chMap.set(r.chapter_id, { id: r.chapter_id, title: r.chapter_title, total: 0, watched: 0, lessons: new Map() });
      }
      const ch = chMap.get(r.chapter_id)!;
      ch.total += 1;
      if (watchedIds.includes(r.video_id)) ch.watched += 1;
      if (!ch.lessons.has(r.lesson_id)) ch.lessons.set(r.lesson_id, { id: r.lesson_id, title: r.lesson_title, topics: new Map() });
      const ls = ch.lessons.get(r.lesson_id)!;
      if (!ls.topics.has(r.topic_id)) ls.topics.set(r.topic_id, { id: r.topic_id, title: r.topic_title, videos: [] });
      ls.topics.get(r.topic_id)!.videos.push(r);
    }

    const tree = Array.from(chMap.values()).map((ch) => ({
      id: ch.id,
      title: ch.title,
      total: ch.total,
      watched: ch.watched,
      pct: ch.total > 0 ? Math.round((ch.watched / ch.total) * 100) : 0,
      lessons: Array.from(ch.lessons.values()).map((ls: any) => ({
        id: ls.id,
        title: ls.title,
        topics: Array.from(ls.topics.values()),
      })),
    }));

    return { chaptersTree: tree, flatVideos: filtered };
  }, [rows, selectedCourseId, selectedChapterId, watchFilter, query, watchedIds]);

  const currentIdx = currentVideo ? flatVideos.findIndex((v) => v.video_id === currentVideo.video_id) : -1;
  const isCurrentYouTube = !!currentVideo && currentVideo.drive_file_id.startsWith('yt:');
  const currentYouTubeId = isCurrentYouTube ? currentVideo!.drive_file_id.slice(3) : '';
  const previewUrl = currentVideo
    ? isCurrentYouTube
      ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(currentYouTubeId)}?rel=0&modestbranding=1`
      : `https://drive.google.com/file/d/${encodeURIComponent(currentVideo.drive_file_id)}/preview`
    : '';
  const externalVideoUrl = currentVideo
    ? isCurrentYouTube
      ? `https://www.youtube.com/watch?v=${encodeURIComponent(currentYouTubeId)}`
      : `https://drive.google.com/file/d/${encodeURIComponent(currentVideo.drive_file_id)}/view`
    : '';

  const courseRows = useMemo(
    () => (selectedCourseId ? rows.filter((r) => r.course_id === selectedCourseId) : rows),
    [rows, selectedCourseId]
  );
  const courseWatchedCount = useMemo(
    () => courseRows.filter((r) => watchedIds.includes(r.video_id)).length,
    [courseRows, watchedIds]
  );
  const coursePct = courseRows.length > 0 ? Math.round((courseWatchedCount / courseRows.length) * 100) : 0;
  const isCurrentWatched = currentVideo ? watchedIds.includes(currentVideo.video_id) : false;
  const resumeRow = lastVideoId ? rows.find((r) => r.video_id === lastVideoId) : null;
  const forceExpandAll = !!query.trim() || watchFilter === 'unwatched' || !!selectedChapterId;

  if (checking) {
    return (
      <div className="space-y-5 animate-pulse">
        <div className="h-20 rounded-2xl bg-slate-200/70 dark:bg-slate-800/70" />
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
          <div className="aspect-video rounded-2xl bg-slate-200/70 dark:bg-slate-800/70" />
          <div className="h-96 rounded-2xl bg-slate-200/70 dark:bg-slate-800/70" />
        </div>
      </div>
    );
  }

  if (!student) {
    return (
      <div className="mx-auto max-w-3xl py-4 sm:py-8">
        <Card className="overflow-hidden border-[#DCE7E5] shadow-lg shadow-teal-950/5 dark:border-[#163838] dark:bg-[#0B2223]">
          <div className="grid md:grid-cols-[1fr_1.15fr]">
            <div className="relative hidden flex-col justify-between overflow-hidden bg-teal-950 bg-gradient-to-br from-teal-950 via-teal-900 to-teal-800 p-8 text-white md:flex">
              <div aria-hidden="true" className="math-grid-bg pointer-events-none absolute inset-0" />
              <div className="relative">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 text-teal-200 backdrop-blur-sm">
                  <GraduationCap className="h-6 w-6" />
                </div>
                <h2 className="mt-5 text-2xl font-bold leading-snug">
                  Chào mừng em đến với lớp Toán trực tuyến
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-teal-100/90">
                  Xem lại toàn bộ bài giảng lý thuyết theo từng chủ đề mọi lúc, tự động đồng bộ tiến độ giữa máy tính và điện thoại.
                </p>
              </div>
              <div className="relative rounded-xl border border-white/15 bg-white/10 p-4 text-center backdrop-blur-sm">
                <div className="text-lg font-semibold text-white">
                  <MathFormula tex="\Delta = b^2 - 4ac" />
                </div>
                <div className="mt-1 text-xs text-teal-200">Học chắc lý thuyết — Vững vàng làm bài</div>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <div className="mb-6 text-center md:text-left">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-600 ring-1 ring-teal-100 dark:bg-teal-950 dark:text-teal-300 dark:ring-teal-800 md:mx-0">
                  <KeyRound className="h-6 w-6" />
                </div>
                <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100">Đăng nhập Học sinh</h1>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  Nhập Mã học sinh (VD: HS001) và Mật khẩu do giáo viên cấp.
                </p>
              </div>

              <form onSubmit={handleLogin} className="space-y-4" autoComplete="off">
                <div className="space-y-1.5">
                  <Label htmlFor="stCode">Mã học sinh</Label>
                  <Input
                    id="stCode"
                    placeholder="VD: HS001"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="stSecret">Mật khẩu</Label>
                  <div className="relative">
                    <Input
                      id="stSecret"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Nhập mật khẩu được cấp"
                      className="pr-10"
                      value={secret}
                      onChange={(e) => setSecret(e.target.value)}
                      required
                    />
                    <button
                      type="button"
                      aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                      onClick={() => setShowPassword((v) => !v)}
                      className="absolute right-2.5 top-2.5 rounded p-0.5 text-slate-400 hover:text-teal-700 dark:hover:text-teal-300"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>
                {loginError && (
                  <div role="alert" className="rounded-lg border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700 dark:border-rose-900/50 dark:bg-rose-950/50 dark:text-rose-300">
                    {loginError}
                  </div>
                )}
                <Button
                  type="submit"
                  className="w-full bg-teal-600 font-semibold text-white hover:bg-teal-700"
                  disabled={loginLoading}
                >
                  {loginLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Đang xác thực...
                    </>
                  ) : (
                    'Vào lớp học'
                  )}
                </Button>
              </form>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-[#DCE7E5] bg-white p-4 shadow-sm dark:border-[#163838] dark:bg-[#0B2223]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-teal-700 text-white shadow-sm">
              <BookOpen className="h-5 w-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 font-semibold text-slate-900 dark:text-slate-100">
                <span>{student.full_name}</span>
                <Badge className="bg-teal-50 font-mono text-teal-800 hover:bg-teal-100 dark:bg-teal-950 dark:text-teal-200">
                  {student.code}
                </Badge>
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Hạn sử dụng: {student.expires_at ? student.expires_at.slice(0, 10) : 'Không giới hạn'}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              size="sm"
              className="bg-amber-500 font-semibold text-white hover:bg-amber-600"
              onClick={() => {
                setQaOpen(true);
                setQaFeedback('');
                loadMyQuestions().catch(() => {});
              }}
            >
              <MessageCircleQuestion className="mr-1.5 h-4 w-4" /> Hỏi giáo viên
            </Button>
            {resumeRow && currentVideo?.video_id !== resumeRow.video_id && (
              <Button
                variant="outline"
                size="sm"
                className="border-teal-200 text-teal-700 hover:bg-teal-50 dark:border-teal-800 dark:text-teal-300 dark:hover:bg-teal-950"
                onClick={() => {
                  setSelectedCourseId(resumeRow.course_id);
                  setSelectedChapterId('');
                  selectVideo(resumeRow);
                }}
              >
                <History className="mr-1.5 h-4 w-4" /> Tiếp tục bài đang dở
              </Button>
            )}
            <Button
              variant="outline"
              size="sm"
              className="border-[#DCE7E5] hover:border-teal-300 hover:text-teal-700 dark:border-[#163838] dark:hover:border-teal-700 dark:hover:text-teal-300"
              onClick={handleLogout}
            >
              <LogOut className="mr-1.5 h-4 w-4" /> Đăng xuất
            </Button>
          </div>
        </div>

        {courseRows.length > 0 && (
          <div className="mt-3.5 border-t border-slate-100 pt-3 dark:border-[#163838]">
            <div className="mb-1.5 flex items-center justify-between text-xs">
              <span className="font-medium text-slate-600 dark:text-slate-300">
                Tiến độ khóa học đang xem
              </span>
              <span className="font-semibold tabular-nums text-teal-700 dark:text-teal-300">
                {courseWatchedCount}/{courseRows.length} video ({coursePct}%)
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-teal-50 dark:bg-slate-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-teal-500 to-emerald-500 transition-all duration-300"
                style={{ width: `${coursePct}%` }}
              />
            </div>
          </div>
        )}
      </div>

      <div
        className={cn(
          'grid items-start gap-5',
          theaterMode ? 'grid-cols-1' : 'lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]'
        )}
      >
        <Card className="overflow-hidden border-[#DCE7E5] shadow-sm dark:border-[#163838] dark:bg-[#0B2223]">
          <div className="relative aspect-video w-full bg-slate-950">
            {currentVideo ? (
              <iframe
                src={previewUrl}
                title={currentVideo.video_title}
                className="h-full w-full border-0"
                allow="autoplay; fullscreen"
                allowFullScreen
              />
            ) : (
              <div className="flex h-full flex-col items-center justify-center p-6 text-center text-slate-300">
                <PlayCircle className="mb-2 h-12 w-12 text-teal-300" />
                <p className="text-sm">Chọn một video ở danh mục bên cạnh để bắt đầu học.</p>
              </div>
            )}
          </div>

          {/* Unified Compact Control Bar directly under video */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DCE7E5] bg-[#F4F7F6]/70 px-4 py-2.5 dark:border-[#163838] dark:bg-[#071314]/60">
            <div className="flex items-center gap-1.5">
              <Button
                variant="outline"
                size="sm"
                className="h-8 text-xs"
                disabled={currentIdx <= 0}
                onClick={() => currentIdx > 0 && selectVideo(flatVideos[currentIdx - 1])}
              >
                <ChevronLeft className="mr-1 h-3.5 w-3.5" /> Trước
              </Button>
              <span className="px-1.5 text-xs font-semibold tabular-nums text-slate-600 dark:text-slate-300">
                {currentIdx >= 0 ? `${currentIdx + 1} / ${flatVideos.length}` : '0 / 0'}
              </span>
              <Button
                size="sm"
                className="h-8 bg-teal-600 text-xs text-white hover:bg-teal-700"
                disabled={currentIdx === -1 || currentIdx >= flatVideos.length - 1}
                onClick={() =>
                  currentIdx >= 0 && currentIdx < flatVideos.length - 1 && selectVideo(flatVideos[currentIdx + 1])
                }
              >
                Tiếp <ChevronRight className="ml-1 h-3.5 w-3.5" />
              </Button>
            </div>

            {currentVideo && (
              <div className="flex flex-wrap items-center gap-1.5">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={likeBusy}
                  className={cn(
                    'h-8 text-xs tabular-nums',
                    likedByMe
                      ? 'border-rose-300 bg-rose-50 text-rose-700 hover:bg-rose-100 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-200'
                      : 'border-slate-200 text-slate-600 hover:border-rose-300 hover:text-rose-600 dark:border-slate-700 dark:text-slate-300'
                  )}
                  onClick={handleToggleLike}
                >
                  <Heart className={cn('mr-1 h-3.5 w-3.5', likedByMe ? 'fill-rose-500 text-rose-500' : '')} />
                  {likeCount > 0 ? likeCount : 'Thích'}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={syncingProgress}
                  className={cn(
                    'h-8 text-xs',
                    isCurrentWatched
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200'
                      : 'border-slate-200 text-slate-600 hover:border-teal-300 hover:text-teal-700 dark:border-slate-700 dark:text-slate-300'
                  )}
                  onClick={() => toggleWatched(currentVideo.video_id)}
                >
                  {isCurrentWatched ? (
                    <>
                      <CheckCircle2 className="mr-1 h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" /> Đã xem
                    </>
                  ) : (
                    <>
                      <Circle className="mr-1 h-3.5 w-3.5" /> Đánh dấu đã xem
                    </>
                  )}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="hidden h-8 text-xs lg:inline-flex"
                  onClick={() => setTheaterMode((v) => !v)}
                >
                  {theaterMode ? (
                    <>
                      <Minimize2 className="mr-1 h-3.5 w-3.5" /> Thu gọn
                    </>
                  ) : (
                    <>
                      <Maximize2 className="mr-1 h-3.5 w-3.5" /> Rạp chiếu
                    </>
                  )}
                </Button>
                <a
                  href={externalVideoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="outline" size="sm" className="h-8 text-xs text-teal-700 dark:text-teal-300">
                    {isCurrentYouTube ? 'Mở YouTube' : 'Mở Drive'} <ExternalLink className="ml-1 h-3 w-3" />
                  </Button>
                </a>
              </div>
            )}
          </div>

          <CardContent className="p-4 sm:p-5">
            {currentVideo ? (
              <>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {currentVideo.course_title} <span className="mx-1 text-slate-300 dark:text-slate-600">&rsaquo;</span>{' '}
                  {currentVideo.course_id.startsWith('CRS_NC_') ||
                  currentVideo.course_title.toLocaleLowerCase('vi').includes('nâng cao') ? null : (
                    <>
                      {currentVideo.chapter_title} <span className="mx-1 text-slate-300 dark:text-slate-600">&rsaquo;</span>{' '}
                      {currentVideo.lesson_title} <span className="mx-1 text-slate-300 dark:text-slate-600">&rsaquo;</span>{' '}
                    </>
                  )}
                  <span className="font-semibold text-teal-700 dark:text-teal-300">{currentVideo.topic_title}</span>
                </div>
                <h1 className="mt-1.5 text-lg font-bold text-slate-900 dark:text-slate-100 sm:text-xl">
                  {currentVideo.video_title}
                </h1>
              </>
            ) : (
              <p className="text-sm text-slate-500">Chưa có video được chọn.</p>
            )}
          </CardContent>

          {/* Comments Section directly under the video info */}
          {currentVideo && (
            <div className="border-t border-[#DCE7E5] p-4 dark:border-[#163838] sm:p-5">
              <div className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
                <MessageSquare className="h-4 w-4 text-teal-600" />
                Bình luận của lớp ({comments.length})
              </div>
              <form onSubmit={handleSendComment} className="mb-4 flex gap-2">
                <Input
                  placeholder="Viết bình luận hoặc nhận xét về bài giảng..."
                  value={commentInput}
                  onChange={(e) => setCommentInput(e.target.value)}
                  maxLength={500}
                />
                <Button
                  type="submit"
                  size="sm"
                  className="shrink-0 bg-teal-600 text-white hover:bg-teal-700"
                  disabled={commentBusy || !commentInput.trim()}
                >
                  <Send className="mr-1 h-3.5 w-3.5" /> Gửi
                </Button>
              </form>
              {comments.length === 0 ? (
                <p className="text-xs text-slate-400">Chưa có bình luận nào. Hãy là người đầu tiên chia sẻ!</p>
              ) : (
                <div className="max-h-60 space-y-2.5 overflow-y-auto pr-1">
                  {comments.map((cm) => (
                    <div
                      key={cm.id}
                      className={cn(
                        'rounded-xl border p-3 text-sm',
                        cm.author_role === 'admin'
                          ? 'border-teal-200 bg-teal-50/60 dark:border-teal-800 dark:bg-teal-950/40'
                          : 'border-[#DCE7E5] bg-[#F4F7F6]/60 dark:border-[#163838] dark:bg-[#071314]/60'
                      )}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <div className="flex items-center gap-1.5 font-semibold text-slate-900 dark:text-slate-100">
                          <span>{cm.author_name}</span>
                          {cm.author_role === 'admin' ? (
                            <Badge className="bg-teal-600 text-[10px] text-white hover:bg-teal-600">Giáo viên</Badge>
                          ) : cm.author_code ? (
                            <span className="font-mono text-[10px] text-slate-400">{cm.author_code}</span>
                          ) : null}
                        </div>
                        <span className="text-[11px] text-slate-400">{(cm.created_at || '').slice(0, 16).replace('T', ' ')}</span>
                      </div>
                      <p className="mt-1 whitespace-pre-wrap break-words text-sm text-slate-700 dark:text-slate-200">
                        {cm.content}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </Card>

        <Card className="border-[#DCE7E5] shadow-sm dark:border-[#163838] dark:bg-[#0B2223]">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between gap-2">
              <CardTitle className="text-base text-slate-900 dark:text-slate-100">Danh mục bài giảng</CardTitle>
              <div className="inline-flex rounded-lg bg-[#F4F7F6] p-0.5 text-xs ring-1 ring-[#DCE7E5] dark:bg-[#071314] dark:ring-[#163838]">
                <button
                  type="button"
                  onClick={() => setWatchFilter('all')}
                  className={cn(
                    'rounded-md px-2.5 py-1 font-medium transition-colors',
                    watchFilter === 'all'
                      ? 'bg-white text-teal-700 shadow-xs dark:bg-[#0B2223] dark:text-teal-300'
                      : 'text-slate-500 hover:text-slate-800 dark:text-slate-400'
                  )}
                >
                  Tất cả
                </button>
                <button
                  type="button"
                  onClick={() => setWatchFilter('unwatched')}
                  className={cn(
                    'rounded-md px-2.5 py-1 font-medium transition-colors',
                    watchFilter === 'unwatched'
                      ? 'bg-white text-teal-700 shadow-xs dark:bg-[#0B2223] dark:text-teal-300'
                      : 'text-slate-500 hover:text-slate-800 dark:text-slate-400'
                  )}
                >
                  Chưa xem
                </button>
              </div>
            </div>

            <div className="mt-2.5 space-y-2.5">
              <div>
                <Label htmlFor="courseSel" className="text-xs text-slate-500 dark:text-slate-400">Khóa học được cấp</Label>
                <select
                  id="courseSel"
                  className="mt-1 w-full rounded-md border border-[#DCE7E5] bg-white px-3 py-2 text-sm focus:border-teal-500 dark:border-[#163838] dark:bg-[#071314] dark:text-slate-100"
                  value={selectedCourseId}
                  onChange={(e) => {
                    const cid = e.target.value;
                    setSelectedCourseId(cid);
                    setSelectedChapterId('');
                    const first = rows.find((r) => r.course_id === cid) || null;
                    if (first) selectVideo(first);
                    else setCurrentVideo(null);
                  }}
                >
                  {courses.length === 0 && <option value="">Chưa có khóa học được cấp</option>}
                  {courses.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.title}
                    </option>
                  ))}
                </select>
              </div>

              {chaptersInCourse.length > 1 && (
                <div>
                  <Label htmlFor="chapterSel" className="text-xs text-slate-500 dark:text-slate-400">Lọc theo chương</Label>
                  <select
                    id="chapterSel"
                    className="mt-1 w-full rounded-md border border-[#DCE7E5] bg-white px-3 py-2 text-sm focus:border-teal-500 dark:border-[#163838] dark:bg-[#071314] dark:text-slate-100"
                    value={selectedChapterId}
                    onChange={(e) => setSelectedChapterId(e.target.value)}
                  >
                    <option value="">Tất cả các chương ({chaptersInCourse.length})</option>
                    {chaptersInCourse.map((ch) => (
                      <option key={ch.id} value={ch.id}>
                        {ch.title}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div className="relative">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                <Input
                  className="pl-9 pr-8"
                  placeholder="Tìm chương, bài, chủ đề, video..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
                {query && (
                  <button
                    type="button"
                    aria-label="Xóa tìm kiếm"
                    onClick={() => setQuery('')}
                    className="absolute right-2.5 top-2.5 rounded p-0.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          </CardHeader>
          <CardContent className="max-h-[62vh] space-y-2.5 overflow-y-auto pt-0">
            {chaptersTree.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-8 text-center text-sm text-slate-500 dark:text-slate-400">
                <FolderOpen className="mb-2 h-8 w-8 text-teal-200 dark:text-teal-800" />
                {courses.length === 0
                  ? 'Bạn chưa được cấp quyền khóa học nào.'
                  : watchFilter === 'unwatched'
                  ? 'Tuyệt vời! Bạn đã xem hết các video trong mục này.'
                  : 'Không tìm thấy video phù hợp.'}
              </div>
            ) : (
              chaptersTree.map((ch, chIdx) => {
                const isOpen = forceExpandAll || !!expandedChapters[ch.id];
                let videoCounter = 0;
                return (
                  <div
                    key={ch.id}
                    className="overflow-hidden rounded-xl border border-[#DCE7E5] bg-[#F4F7F6]/60 dark:border-[#163838] dark:bg-[#071314]/60"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedChapters((prev) => ({ ...prev, [ch.id]: !isOpen }))
                      }
                      className="flex w-full items-center justify-between gap-2 px-3 py-2.5 text-left transition-colors hover:bg-teal-50/50 dark:hover:bg-slate-800/40"
                    >
                      <div className="flex min-w-0 items-center gap-2">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-teal-600/10 font-mono text-[11px] font-bold tabular-nums text-teal-700 dark:bg-teal-500/20 dark:text-teal-300">
                          {String(chIdx + 1).padStart(2, '0')}
                        </span>
                        <span className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                          {ch.title}
                        </span>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <span className="rounded-full bg-teal-100/80 px-2 py-0.5 text-[11px] font-semibold tabular-nums text-teal-800 dark:bg-teal-950 dark:text-teal-300">
                          {ch.watched}/{ch.total}
                        </span>
                        <ChevronDown
                          className={cn(
                            'h-4 w-4 text-slate-400 transition-transform duration-200',
                            isOpen ? 'rotate-180' : ''
                          )}
                        />
                      </div>
                    </button>

                    <div className="h-1 w-full bg-slate-200/70 dark:bg-slate-800">
                      <div className="h-full bg-teal-500 transition-all" style={{ width: `${ch.pct}%` }} />
                    </div>

                    {isOpen && (
                      <div className="space-y-2.5 p-2.5">
                        {ch.lessons.map((l: any) => (
                          <div key={l.id} className="border-l-2 border-slate-200 pl-2.5 dark:border-slate-700">
                            <div className="mb-1 text-xs font-semibold text-slate-700 dark:text-slate-300">
                              {l.title}
                            </div>
                            <div className="space-y-1.5 pl-1">
                              {l.topics.map((t: any) => (
                                <div key={t.id} className="border-l-2 border-teal-200 pl-2 dark:border-teal-800">
                                  <div className="mb-1 text-xs font-semibold text-teal-700 dark:text-teal-300">
                                    {t.title}
                                  </div>
                                  <div className="space-y-1">
                                    {t.videos.map((v: PublicCatalogRow) => {
                                      videoCounter += 1;
                                      const isActive = currentVideo?.video_id === v.video_id;
                                      const isDone = watchedIds.includes(v.video_id);
                                      return (
                                        <button
                                          key={v.video_id}
                                          type="button"
                                          onClick={() => selectVideo(v)}
                                          className={cn(
                                            'flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-sm transition-all',
                                            isActive
                                              ? 'border-l-4 border-teal-600 bg-teal-50 font-semibold text-teal-900 ring-1 ring-teal-200 dark:bg-teal-950/80 dark:text-teal-100 dark:ring-teal-700'
                                              : 'bg-white text-slate-700 hover:bg-teal-50/50 dark:bg-[#0B2223] dark:text-slate-300 dark:hover:bg-slate-800/70'
                                          )}
                                        >
                                          <span className="font-mono text-[11px] tabular-nums text-slate-400">
                                            {String(videoCounter).padStart(2, '0')}
                                          </span>
                                          {isDone ? (
                                            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                                          ) : (
                                            <PlayCircle
                                              className={cn(
                                                'h-4 w-4 shrink-0',
                                                isActive ? 'text-teal-600 dark:text-teal-400' : 'text-slate-400'
                                              )}
                                            />
                                          )}
                                          <span className="flex-1 break-words">{v.video_title}</span>
                                        </button>
                                      );
                                    })}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </CardContent>
        </Card>
      </div>

      {/* PRIVATE 1-ON-1 Q&A DIALOG */}
      <Dialog open={qaOpen} onOpenChange={setQaOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <MessageCircleQuestion className="h-5 w-5 text-amber-500" />
              Hỏi đáp riêng với Giáo viên
            </DialogTitle>
          </DialogHeader>
          <p className="text-xs text-slate-500">
            Câu hỏi và câu trả lời hoàn toàn <b>riêng tư 1–1</b> giữa em và giáo viên (bạn khác không thấy).
          </p>
          <form onSubmit={handleSendQuestion} className="space-y-2.5">
            {currentVideo && (
              <div className="rounded-lg bg-teal-50 px-3 py-1.5 text-xs text-teal-800 dark:bg-teal-950/60 dark:text-teal-200">
                Đang hỏi về video: <b>{currentVideo.video_title}</b>
              </div>
            )}
            <textarea
              rows={3}
              className="w-full rounded-lg border border-[#DCE7E5] bg-white p-2.5 text-sm focus:border-teal-500 dark:border-[#163838] dark:bg-[#071314]"
              placeholder="Em đang chưa hiểu chỗ nào? Gõ câu hỏi gửi thầy tại đây..."
              value={questionInput}
              onChange={(e) => setQuestionInput(e.target.value)}
              maxLength={1000}
            />
            {qaFeedback && <div className="text-xs font-medium text-teal-700 dark:text-teal-300">{qaFeedback}</div>}
            <Button
              type="submit"
              size="sm"
              className="bg-teal-600 text-white hover:bg-teal-700"
              disabled={questionBusy || !questionInput.trim()}
            >
              {questionBusy ? <Loader2 className="mr-1.5 h-4 w-4 animate-spin" /> : <Send className="mr-1.5 h-3.5 w-3.5" />}
              Gửi câu hỏi cho thầy
            </Button>
          </form>

          <div className="max-h-64 space-y-2.5 overflow-y-auto border-t pt-3">
            <div className="text-xs font-bold uppercase tracking-wide text-slate-500">
              Lịch sử hỏi đáp của em ({questions.length})
            </div>
            {questions.length === 0 ? (
              <p className="py-3 text-center text-xs text-slate-400">Em chưa gửi câu hỏi nào.</p>
            ) : (
              questions.map((q) => (
                <div key={q.id} className="space-y-1.5 rounded-xl border border-[#DCE7E5] bg-[#F4F7F6]/60 p-3 text-sm dark:border-[#163838] dark:bg-[#071314]/60">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
                    <span>{(q.created_at || '').slice(0, 16).replace('T', ' ')}</span>
                    {q.status === 'answered' ? (
                      <Badge className="bg-emerald-100 text-[10px] text-emerald-800 hover:bg-emerald-100">Thầy đã trả lời</Badge>
                    ) : (
                      <Badge className="bg-amber-100 text-[10px] text-amber-800 hover:bg-amber-100">Đang chờ thầy trả lời</Badge>
                    )}
                  </div>
                  {q.video_title && <div className="text-xs font-medium text-teal-700 dark:text-teal-300">Video: {q.video_title}</div>}
                  <p className="whitespace-pre-wrap break-words text-slate-800 dark:text-slate-100">{q.question}</p>
                  {q.answer && (
                    <div className="rounded-lg border border-teal-200 bg-teal-50/80 p-2.5 text-sm text-teal-950 dark:border-teal-800 dark:bg-teal-950/50 dark:text-teal-100">
                      <div className="mb-0.5 text-[11px] font-bold text-teal-700 dark:text-teal-300">Trả lời của Giáo viên:</div>
                      <p className="whitespace-pre-wrap break-words">{q.answer}</p>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" size="sm" onClick={() => setQaOpen(false)}>Đóng</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
