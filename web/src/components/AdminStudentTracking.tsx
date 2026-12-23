import { useEffect, useMemo, useState } from 'react';
import {
  BookCheck,
  CheckCircle2,
  Clock,
  Eye,
  History,
  Loader2,
  LogIn,
  MonitorSmartphone,
  PlayCircle,
  Video,
  XCircle,
} from 'lucide-react';
import { AdminDashboardData, apiRequest } from '@/lib/api';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

export function formatRelativeTimeVi(iso?: string | null): string {
  if (!iso) return 'Chưa truy cập';
  const normalized = iso.includes('T') ? iso : iso.replace(' ', 'T') + 'Z';
  const ms = Date.parse(normalized);
  if (Number.isNaN(ms)) return iso.slice(0, 16);
  const diffSec = Math.max(0, Math.floor((Date.now() - ms) / 1000));
  if (diffSec < 60) return 'Vừa xong';
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin} phút trước`;
  const diffHours = Math.floor(diffMin / 60);
  if (diffHours < 24) return `${diffHours} giờ trước`;
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays <= 30) return `${diffDays} ngày trước`;
  return iso.slice(0, 10);
}

interface WatcherRow {
  user_id: string;
  code: string;
  full_name: string;
  note: string;
  watched: boolean;
  last_opened_at: string | null;
  progress_updated_at: string | null;
  last_login_at: string | null;
}

interface VideoWatchersResponse {
  ok: true;
  video: {
    video_id: string;
    video_title: string;
    lesson_title: string;
    chapter_title: string;
    course_title: string;
  };
  totalEnrolled: number;
  watched: WatcherRow[];
  unwatched: WatcherRow[];
}

export function AdminVideoWatchersCard({ catalog }: { catalog: AdminDashboardData['catalog'] }) {
  const [selectedCourseId, setSelectedCourseId] = useState<string>(() => catalog.courses[0]?.id || '');
  const [selectedVideoId, setSelectedVideoId] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [result, setResult] = useState<VideoWatchersResponse | null>(null);

  const videosInCourse = useMemo(() => {
    if (!selectedCourseId) return [];
    const chIds = new Set(
      catalog.chapters.filter((ch) => ch.course_id === selectedCourseId).map((ch) => ch.id)
    );
    const lsMap = new Map(
      catalog.lessons.filter((l) => Boolean(l.chapter_id && chIds.has(l.chapter_id))).map((l) => [l.id, l])
    );
    const tpMap = new Map(
      catalog.topics.filter((t) => Boolean(t.lesson_id && lsMap.has(t.lesson_id))).map((t) => [t.id, t])
    );
    return catalog.videos
      .filter((v) => Boolean(v.topic_id && tpMap.has(v.topic_id)))
      .map((v) => {
        const tp = v.topic_id ? tpMap.get(v.topic_id) : undefined;
        const ls = tp?.lesson_id ? lsMap.get(tp.lesson_id) : undefined;
        return {
          id: v.id,
          title: v.title,
          lessonTitle: ls?.title || '',
        };
      });
  }, [catalog, selectedCourseId]);

  useEffect(() => {
    if (!selectedCourseId && catalog.courses.length > 0) {
      setSelectedCourseId(catalog.courses[0].id);
    }
  }, [catalog.courses, selectedCourseId]);

  useEffect(() => {
    if (videosInCourse.length === 0) {
      setSelectedVideoId('');
      setResult(null);
      return;
    }
    if (!videosInCourse.some((v) => v.id === selectedVideoId)) {
      setSelectedVideoId(videosInCourse[0].id);
    }
  }, [videosInCourse, selectedVideoId]);

  useEffect(() => {
    if (!selectedVideoId) return;
    let active = true;
    setLoading(true);
    setErrorMsg('');
    apiRequest<VideoWatchersResponse>(
      `/api/admin/analytics/video-watchers?videoId=${encodeURIComponent(selectedVideoId)}`
    )
      .then((res) => {
        if (active) setResult(res);
      })
      .catch((err: any) => {
        if (active) setErrorMsg(err?.message || 'Không tải được danh sách học sinh xem video.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [selectedVideoId]);

  return (
    <Card className="border-2 border-cyan-300/70 dark:border-cyan-800/60">
      <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <CardTitle className="flex items-center gap-2 text-base">
            <Eye className="h-4 w-4 text-primary" />
            Kiểm tra nhanh theo Video — Ai đã xem / Ai chưa xem
          </CardTitle>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Chọn lớp và video bài giảng để xem ngay danh sách học sinh đã xem &amp; chưa xem.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <select
            className="h-9 rounded-lg border border-border bg-card px-2.5 text-xs font-semibold text-foreground"
            value={selectedCourseId}
            onChange={(e) => setSelectedCourseId(e.target.value)}
            aria-label="Chọn lớp kiểm tra video"
          >
            {catalog.courses.map((c) => (
              <option key={c.id} value={c.id}>
                {c.title}
              </option>
            ))}
          </select>
          <select
            className="h-9 max-w-[280px] rounded-lg border border-border bg-card px-2.5 text-xs font-semibold text-foreground"
            value={selectedVideoId}
            onChange={(e) => setSelectedVideoId(e.target.value)}
            aria-label="Chọn video kiểm tra"
          >
            {videosInCourse.length === 0 ? (
              <option value="">Lớp này chưa có video</option>
            ) : (
              videosInCourse.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.lessonTitle ? `${v.lessonTitle} — ` : ''}
                  {v.title}
                </option>
              ))
            )}
          </select>
        </div>
      </CardHeader>

      <CardContent>
        {errorMsg && (
          <div className="rounded-xl bg-rose-500/10 p-3 text-xs font-bold text-rose-700 dark:text-rose-300">
            {errorMsg}
          </div>
        )}
        {loading ? (
          <div className="flex items-center justify-center py-8 text-xs font-semibold text-muted-foreground">
            <Loader2 className="mr-2 h-4 w-4 animate-spin text-primary" /> Đang kiểm tra danh sách xem video...
          </div>
        ) : !result ? (
          <div className="py-6 text-center text-xs text-muted-foreground">
            Chọn một video bên trên để xem học sinh nào đã xem hoặc chưa xem.
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {/* Column 1: Watched */}
            <div className="rounded-2xl border border-emerald-500/35 bg-emerald-500/5 p-3.5">
              <div className="mb-2.5 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-700 dark:text-emerald-300">
                  <CheckCircle2 className="h-4 w-4" /> Đã xem ({result.watched.length}/{result.totalEnrolled})
                </span>
              </div>
              {result.watched.length === 0 ? (
                <p className="py-4 text-center text-xs text-muted-foreground">Chưa có học sinh nào xem video này.</p>
              ) : (
                <div className="max-h-60 space-y-1.5 overflow-y-auto pr-1">
                  {result.watched.map((st) => (
                    <div
                      key={st.user_id}
                      className="flex items-center justify-between gap-2 rounded-xl bg-card/90 px-3 py-2 text-xs ring-1 ring-border/60"
                    >
                      <div className="min-w-0">
                        <div className="truncate font-bold text-foreground">
                          {st.full_name}{' '}
                          <span className="font-mono text-[10px] font-semibold text-muted-foreground">
                            ({st.code})
                          </span>
                        </div>
                        {st.note && <div className="truncate text-[10px] text-muted-foreground">{st.note}</div>}
                      </div>
                      <div className="shrink-0 text-right">
                        <Badge
                          className={cn(
                            'text-[10px]',
                            st.watched
                              ? 'bg-emerald-600 text-white hover:bg-emerald-600'
                              : 'bg-sky-600 text-white hover:bg-sky-600'
                          )}
                        >
                          {st.watched ? 'Đã hoàn thành' : 'Đang mở'}
                        </Badge>
                        <div className="mt-0.5 text-[10px] text-muted-foreground">
                          {formatRelativeTimeVi(st.last_opened_at || st.progress_updated_at)}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Column 2: Unwatched */}
            <div className="rounded-2xl border border-slate-300/70 bg-muted/40 p-3.5 dark:border-slate-700/70">
              <div className="mb-2.5 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-foreground">
                  <XCircle className="h-4 w-4 text-muted-foreground" /> Chưa xem ({result.unwatched.length}/
                  {result.totalEnrolled})
                </span>
              </div>
              {result.unwatched.length === 0 ? (
                <p className="py-4 text-center text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                  100% học sinh được phân quyền đã xem video này!
                </p>
              ) : (
                <div className="max-h-60 space-y-1.5 overflow-y-auto pr-1">
                  {result.unwatched.map((st) => (
                    <div
                      key={st.user_id}
                      className="flex items-center justify-between gap-2 rounded-xl bg-card/85 px-3 py-2 text-xs ring-1 ring-border/60"
                    >
                      <div className="min-w-0">
                        <div className="truncate font-bold text-foreground">
                          {st.full_name}{' '}
                          <span className="font-mono text-[10px] font-semibold text-muted-foreground">
                            ({st.code})
                          </span>
                        </div>
                        {st.note && <div className="truncate text-[10px] text-muted-foreground">{st.note}</div>}
                      </div>
                      <span className="shrink-0 text-[10px] text-muted-foreground">
                        {formatRelativeTimeVi(st.last_login_at)}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

interface StudentActivityResponse {
  ok: true;
  student: {
    id: string;
    code: string;
    full_name: string;
    note: string | null;
    last_login_at: string | null;
    last_seen_at: string | null;
  };
  wallet: { totalXp: number; diamonds: number; checkinStreak: number };
  logs: Array<{
    id: string;
    event_type: string;
    target_title: string | null;
    device_label: string | null;
    created_at: string;
  }>;
  videos: Array<{
    video_id: string;
    watched: boolean;
    last_opened_at: string | null;
    updated_at: string | null;
    video_title: string;
    lesson_title: string;
    course_title: string;
  }>;
  theoryResults: Array<{
    chapter_id: string;
    score: number;
    total: number;
    pct: number;
    passed: boolean;
    updated_at: string;
    chapter_title: string;
    course_title: string;
  }>;
}

const EVENT_LABEL: Record<string, { label: string; icon: typeof LogIn; color: string }> = {
  login: { label: 'Đăng nhập', icon: LogIn, color: 'text-sky-600 dark:text-sky-400' },
  open_video: { label: 'Mở video', icon: PlayCircle, color: 'text-indigo-600 dark:text-indigo-400' },
  complete_video: { label: 'Xem xong video', icon: Video, color: 'text-emerald-600 dark:text-emerald-400' },
  theory_submit: { label: 'Nộp bài Lý thuyết', icon: BookCheck, color: 'text-violet-600 dark:text-violet-400' },
};

export function AdminStudentActivityDialog({
  userId,
  studentName,
  onClose,
}: {
  userId: string | null;
  studentName?: string;
  onClose: () => void;
}) {
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [data, setData] = useState<StudentActivityResponse | null>(null);
  const [tab, setTab] = useState<'logs' | 'videos' | 'theory'>('logs');

  useEffect(() => {
    if (!userId) return;
    let active = true;
    setLoading(true);
    setErrorMsg('');
    setTab('logs');
    apiRequest<StudentActivityResponse>(`/api/admin/students/${encodeURIComponent(userId)}/activity`)
      .then((res) => {
        if (active) setData(res);
      })
      .catch((err: any) => {
        if (active) setErrorMsg(err?.message || 'Không tải được lịch sử truy cập.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [userId]);

  return (
    <Dialog open={Boolean(userId)} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[88vh] max-w-2xl overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-base">
            <History className="h-4 w-4 text-primary" />
            Lịch sử truy cập &amp; học tập — {data?.student?.full_name || studentName || ''}
          </DialogTitle>
        </DialogHeader>

        {errorMsg && (
          <div className="rounded-xl bg-rose-500/10 p-3 text-xs font-bold text-rose-700 dark:text-rose-300">
            {errorMsg}
          </div>
        )}

        {loading || !data ? (
          <div className="flex items-center justify-center py-12 text-xs font-semibold text-muted-foreground">
            <Loader2 className="mr-2 h-4 w-4 animate-spin text-primary" /> Đang tải dữ liệu học sinh...
          </div>
        ) : (
          <div className="space-y-4">
            {/* Quick Summary Strip */}
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              <div className="rounded-2xl bg-muted/60 p-3">
                <div className="text-[10px] font-bold uppercase text-muted-foreground">Truy cập gần nhất</div>
                <div className="mt-1 text-xs font-extrabold text-foreground">
                  {formatRelativeTimeVi(data.student.last_login_at || data.student.last_seen_at)}
                </div>
              </div>
              <div className="rounded-2xl bg-muted/60 p-3">
                <div className="text-[10px] font-bold uppercase text-muted-foreground">Hoạt động (10 ngày)</div>
                <div className="mt-1 text-sm font-extrabold text-foreground">{data.logs.length} lượt</div>
              </div>
              <div className="rounded-2xl bg-muted/60 p-3">
                <div className="text-[10px] font-bold uppercase text-muted-foreground">Video đã xem</div>
                <div className="mt-1 text-sm font-extrabold text-emerald-600 dark:text-emerald-400">
                  {data.videos.filter((v) => v.watched).length} video
                </div>
              </div>
              <div className="rounded-2xl bg-muted/60 p-3">
                <div className="text-[10px] font-bold uppercase text-muted-foreground">XP &amp; Kim cương</div>
                <div className="mt-1 text-xs font-extrabold text-foreground">
                  {data.wallet.totalXp} XP • {data.wallet.diamonds} 💎
                </div>
              </div>
            </div>

            {/* Sub-tabs */}
            <div className="flex gap-1.5 rounded-xl bg-muted p-1">
              {[
                { id: 'logs' as const, label: `Nhật ký 10 ngày (${data.logs.length})` },
                { id: 'videos' as const, label: `Video đã mở (${data.videos.length})` },
                { id: 'theory' as const, label: `Lý thuyết (${data.theoryResults.length})` },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={cn(
                    'flex-1 rounded-lg py-1.5 text-xs font-bold transition',
                    tab === t.id ? 'bg-card text-foreground shadow-2xs' : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* Tab 1: 10-day Timeline */}
            {tab === 'logs' && (
              <div className="max-h-72 space-y-2 overflow-y-auto pr-1">
                {data.logs.length === 0 ? (
                  <p className="py-8 text-center text-xs text-muted-foreground">
                    Chưa có nhật ký truy cập nào trong 10 ngày gần nhất (nhật ký tự động dọn sau 10 ngày).
                  </p>
                ) : (
                  data.logs.map((lg) => {
                    const meta = EVENT_LABEL[lg.event_type] || {
                      label: lg.event_type,
                      icon: Clock,
                      color: 'text-primary',
                    };
                    const Icon = meta.icon;
                    return (
                      <div
                        key={lg.id}
                        className="flex items-start justify-between gap-3 rounded-xl border border-border/70 bg-card/80 px-3.5 py-2.5 text-xs"
                      >
                        <div className="flex min-w-0 items-start gap-2.5">
                          <Icon className={cn('mt-0.5 h-4 w-4 shrink-0', meta.color)} />
                          <div className="min-w-0">
                            <div className="font-bold text-foreground">
                              {meta.label}
                              {lg.target_title ? `: ${lg.target_title}` : ''}
                            </div>
                            {lg.device_label && (
                              <div className="mt-0.5 inline-flex items-center gap-1 text-[10px] text-muted-foreground">
                                <MonitorSmartphone className="h-3 w-3" /> {lg.device_label}
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="shrink-0 text-right text-[10px] text-muted-foreground">
                          <div className="font-semibold text-foreground">{formatRelativeTimeVi(lg.created_at)}</div>
                          <div>{lg.created_at.slice(0, 16).replace('T', ' ')}</div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            )}

            {/* Tab 2: Watched Videos */}
            {tab === 'videos' && (
              <div className="max-h-72 space-y-2 overflow-y-auto pr-1">
                {data.videos.length === 0 ? (
                  <p className="py-8 text-center text-xs text-muted-foreground">Học sinh chưa mở video nào.</p>
                ) : (
                  data.videos.map((v) => (
                    <div
                      key={v.video_id}
                      className="flex items-center justify-between gap-2 rounded-xl border border-border/70 bg-card/80 px-3.5 py-2.5 text-xs"
                    >
                      <div className="min-w-0">
                        <div className="truncate font-bold text-foreground">{v.video_title}</div>
                        <div className="truncate text-[10px] text-muted-foreground">
                          {v.course_title} &rsaquo; {v.lesson_title}
                        </div>
                      </div>
                      <div className="shrink-0 text-right">
                        <Badge
                          className={cn(
                            'text-[10px]',
                            v.watched
                              ? 'bg-emerald-600 text-white hover:bg-emerald-600'
                              : 'bg-sky-600 text-white hover:bg-sky-600'
                          )}
                        >
                          {v.watched ? 'Đã xem' : 'Đang mở'}
                        </Badge>
                        <div className="mt-0.5 text-[10px] text-muted-foreground">
                          {formatRelativeTimeVi(v.last_opened_at || v.updated_at)}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* Tab 3: Theory Lab */}
            {tab === 'theory' && (
              <div className="max-h-72 space-y-2 overflow-y-auto pr-1">
                {data.theoryResults.length === 0 ? (
                  <p className="py-8 text-center text-xs text-muted-foreground">
                    Học sinh chưa làm bài kiểm tra Phòng Lý thuyết nào.
                  </p>
                ) : (
                  data.theoryResults.map((r) => (
                    <div
                      key={r.chapter_id}
                      className="flex items-center justify-between gap-2 rounded-xl border border-border/70 bg-card/80 px-3.5 py-2.5 text-xs"
                    >
                      <div className="min-w-0">
                        <div className="truncate font-bold text-foreground">{r.chapter_title}</div>
                        <div className="truncate text-[10px] text-muted-foreground">{r.course_title}</div>
                      </div>
                      <div className="shrink-0 text-right">
                        <Badge
                          className={cn(
                            'text-[10px]',
                            r.passed
                              ? 'bg-emerald-600 text-white hover:bg-emerald-600'
                              : 'bg-amber-500 text-slate-950 hover:bg-amber-500'
                          )}
                        >
                          {r.pct}% ({r.score}/{r.total})
                        </Badge>
                        <div className="mt-0.5 text-[10px] text-muted-foreground">
                          {formatRelativeTimeVi(r.updated_at)}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
