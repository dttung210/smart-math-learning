import { useCallback, useEffect, useMemo, useState } from 'react';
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
  RefreshCw,
  Search,
  Users,
  Video,
  X,
  XCircle,
} from 'lucide-react';
import { AdminDashboardData, apiRequest } from '@/lib/api';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { cn } from '@/lib/utils';

function normalizeSearchText(str: string): string {
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'd')
    .toLowerCase()
    .trim();
}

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

function formatDateTimeVi(iso?: string | null): string {
  if (!iso) return '—';
  const normalized = iso.includes('T') ? iso : iso.replace(' ', 'T') + 'Z';
  const d = new Date(normalized);
  if (Number.isNaN(d.getTime())) return iso.slice(0, 16).replace('T', ' ');
  return new Intl.DateTimeFormat('vi-VN', {
    timeZone: 'Asia/Ho_Chi_Minh',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(d);
}

interface LoginHistoryRow {
  user_id: string;
  code: string;
  full_name: string;
  note: string | null;
  status: string;
  course_ids: string[];
  course_titles: string[];
  last_login_at: string | null;
  last_seen_at: string | null;
  logins_10d: number;
  last_device: string | null;
}

interface LoginHistoryResponse {
  ok: true;
  items: LoginHistoryRow[];
  courses: Array<{ id: string; title: string }>;
  summary: {
    totalStudents: number;
    loggedInCount: number;
    neverLoggedInCount: number;
    logins10dTotal: number;
  };
}

export function AdminLoginHistoryCard({
  onSelectStudent,
}: {
  onSelectStudent?: (student: { id: string; code: string; full_name: string }) => void;
}) {
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [data, setData] = useState<LoginHistoryResponse | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [courseFilter, setCourseFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'logged_in' | 'never'>('all');
  const [internalActivityStudent, setInternalActivityStudent] = useState<{
    id: string;
    code: string;
    full_name: string;
  } | null>(null);

  const loadLoginHistory = useCallback(async () => {
    setLoading(true);
    setErrorMsg('');
    try {
      const res = await apiRequest<LoginHistoryResponse>('/api/admin/analytics/login-history');
      setData(res);
    } catch (err: any) {
      setErrorMsg(err?.message || 'Không tải được lịch sử đăng nhập của học sinh.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadLoginHistory();
  }, [loadLoginHistory]);

  const handleOpenStudentActivity = (row: LoginHistoryRow) => {
    const payload = { id: row.user_id, code: row.code, full_name: row.full_name };
    if (onSelectStudent) {
      onSelectStudent(payload);
    } else {
      setInternalActivityStudent(payload);
    }
  };

  const normalizedQuery = useMemo(() => normalizeSearchText(searchQuery), [searchQuery]);

  const filteredItems = useMemo(() => {
    if (!data) return [];
    return data.items.filter((row) => {
      const hasLoggedIn = Boolean(row.last_login_at || row.last_seen_at || row.logins_10d > 0);
      if (statusFilter === 'logged_in' && !hasLoggedIn) return false;
      if (statusFilter === 'never' && hasLoggedIn) return false;
      if (courseFilter !== 'all' && !(row.course_ids || []).includes(courseFilter)) return false;
      if (normalizedQuery) {
        const hay = normalizeSearchText(`${row.full_name} ${row.code} ${row.note || ''}`);
        if (!hay.includes(normalizedQuery)) return false;
      }
      return true;
    });
  }, [data, statusFilter, courseFilter, normalizedQuery]);

  const hasActiveFilter = Boolean(searchQuery.trim() || courseFilter !== 'all' || statusFilter !== 'all');

  return (
    <Card className="overflow-hidden rounded-3xl border-2 border-indigo-400/70 bg-white shadow-[0_12px_30px_-14px_rgba(99,102,241,0.22)] dark:border-indigo-400/55 dark:bg-[#070b14]/90 dark:shadow-[0_0_26px_rgba(99,102,241,0.22)]">
      <CardHeader className="flex flex-col gap-3 border-b border-indigo-200/80 bg-indigo-50/65 pb-3.5 dark:border-indigo-400/35 dark:bg-[#0b1329]/85 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <CardTitle className="flex items-center gap-2 text-base font-extrabold text-slate-900 dark:text-white">
            <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-indigo-600/15 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300">
              <LogIn className="h-4 w-4" />
            </span>
            <span>Lịch sử đăng nhập của học sinh</span>
          </CardTitle>
          <p className="mt-1 text-xs font-medium text-slate-600 dark:text-slate-300">
            Theo dõi lần đăng nhập gần nhất, tần suất 10 ngày và thiết bị truy cập của toàn bộ học sinh.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {data && (
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1 rounded-xl border-2 border-indigo-200 bg-white px-2.5 py-1 text-[11px] font-extrabold text-indigo-800 dark:border-indigo-800 dark:bg-slate-950 dark:text-indigo-200">
                <Users className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
                Tổng HS: {data.summary.totalStudents}
              </span>
              <span className="inline-flex items-center gap-1 rounded-xl border-2 border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-extrabold text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                Đã đăng nhập: {data.summary.loggedInCount}
              </span>
              <span className="inline-flex items-center gap-1 rounded-xl border-2 border-slate-200 bg-slate-100 px-2.5 py-1 text-[11px] font-extrabold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                <Clock className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" />
                Chưa từng ĐN: {data.summary.neverLoggedInCount}
              </span>
            </div>
          )}
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={loadLoginHistory}
            disabled={loading}
            className="h-8 rounded-xl border-2 border-indigo-200 bg-white px-2.5 text-xs font-bold text-indigo-700 hover:bg-indigo-50 dark:border-indigo-800 dark:bg-slate-950 dark:text-indigo-300 dark:hover:bg-indigo-950/60"
          >
            <RefreshCw className={cn('mr-1.5 h-3.5 w-3.5', loading && 'animate-spin')} />
            Làm mới
          </Button>
        </div>
      </CardHeader>

      <CardContent className="space-y-3.5 pt-4">
        {errorMsg && (
          <div className="rounded-xl border-2 border-rose-300 bg-rose-500/10 p-3 text-xs font-bold text-rose-700 dark:border-rose-800 dark:text-rose-300">
            {errorMsg}
          </div>
        )}

        {/* 3-in-1 Filter Bar */}
        <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center">
          {/* 1. Search by Name or Student Code */}
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm theo Tên hoặc Mã HS..."
              aria-label="Tìm theo Tên hoặc Mã HS"
              className="h-9 w-full rounded-xl border-2 border-slate-200 bg-slate-50/70 pl-8 pr-8 text-xs font-semibold text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-indigo-500 dark:focus:bg-slate-950"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Xóa từ khóa tìm kiếm"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-0.5 text-slate-400 hover:bg-slate-200/70 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* 2. Course Filter */}
          <select
            className="h-9 rounded-xl border-2 border-slate-200 bg-white px-2.5 text-xs font-bold text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 lg:w-52"
            value={courseFilter}
            onChange={(e) => setCourseFilter(e.target.value)}
            aria-label="Lọc theo lớp"
          >
            <option value="all">Tất cả lớp</option>
            {(data?.courses || []).map((c) => (
              <option key={c.id} value={c.id}>
                {c.title}
              </option>
            ))}
          </select>

          {/* 3. Status Filter Pills */}
          <div className="inline-flex rounded-xl border-2 border-slate-200 bg-slate-100/80 p-0.5 dark:border-slate-700 dark:bg-slate-950">
            {[
              { id: 'all' as const, label: 'Tất cả' },
              { id: 'logged_in' as const, label: 'Đã đăng nhập' },
              { id: 'never' as const, label: 'Chưa từng đăng nhập' },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setStatusFilter(opt.id)}
                className={cn(
                  'rounded-lg px-2.5 py-1 text-[11px] font-extrabold transition',
                  statusFilter === opt.id
                    ? 'bg-indigo-600 text-white shadow-2xs'
                    : 'text-slate-600 hover:bg-white hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        {loading && !data ? (
          <div className="flex items-center justify-center py-10 text-xs font-semibold text-muted-foreground">
            <Loader2 className="mr-2 h-4 w-4 animate-spin text-indigo-600" /> Đang tải lịch sử đăng nhập...
          </div>
        ) : !data || data.items.length === 0 ? (
          <div className="rounded-2xl border-2 border-dashed border-slate-200 py-8 text-center text-xs font-medium text-slate-500 dark:border-slate-700 dark:text-slate-400">
            Chưa có dữ liệu học sinh nào.
          </div>
        ) : (
          <>
            <div className="overflow-x-auto rounded-2xl border-2 border-slate-200/90 bg-white dark:border-indigo-500/35 dark:bg-[#070b14]/90">
              <Table>
                <TableHeader>
                  <TableRow className="border-b-2 border-slate-200 bg-slate-50/90 hover:bg-slate-50/90 dark:border-indigo-500/30 dark:bg-[#0c1428]/90">
                    <TableHead className="whitespace-nowrap text-[11px] font-extrabold uppercase tracking-wide text-slate-700 dark:text-slate-300">
                      Mã HS
                    </TableHead>
                    <TableHead className="whitespace-nowrap text-[11px] font-extrabold uppercase tracking-wide text-slate-700 dark:text-slate-300">
                      Họ tên
                    </TableHead>
                    <TableHead className="whitespace-nowrap text-[11px] font-extrabold uppercase tracking-wide text-slate-700 dark:text-slate-300">
                      Lớp đang học
                    </TableHead>
                    <TableHead className="whitespace-nowrap text-[11px] font-extrabold uppercase tracking-wide text-slate-700 dark:text-slate-300">
                      Đăng nhập gần nhất
                    </TableHead>
                    <TableHead className="whitespace-nowrap text-center text-[11px] font-extrabold uppercase tracking-wide text-slate-700 dark:text-slate-300">
                      Số lần ĐN (10 ngày)
                    </TableHead>
                    <TableHead className="whitespace-nowrap text-[11px] font-extrabold uppercase tracking-wide text-slate-700 dark:text-slate-300">
                      Thiết bị gần nhất
                    </TableHead>
                    <TableHead className="whitespace-nowrap text-[11px] font-extrabold uppercase tracking-wide text-slate-700 dark:text-slate-300">
                      Trạng thái
                    </TableHead>
                    <TableHead className="whitespace-nowrap text-right text-[11px] font-extrabold uppercase tracking-wide text-slate-700 dark:text-slate-300">
                      Hành động
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredItems.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={8} className="py-8 text-center text-xs font-medium text-slate-500 dark:text-slate-400">
                        <div>Không tìm thấy học sinh nào khớp bộ lọc hiện tại.</div>
                        {hasActiveFilter && (
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              setSearchQuery('');
                              setCourseFilter('all');
                              setStatusFilter('all');
                            }}
                            className="mt-2 h-7 rounded-lg border-2 text-[11px] font-bold"
                          >
                            Xóa bộ lọc
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredItems.map((row) => {
                      const effectiveLastLogin = row.last_login_at || row.last_seen_at;
                      const hasLoggedIn = Boolean(effectiveLastLogin || row.logins_10d > 0);
                      return (
                        <TableRow
                          key={row.user_id}
                          className="border-b border-slate-200/70 transition hover:bg-indigo-50/40 dark:border-slate-800 dark:hover:bg-indigo-950/20"
                        >
                          <TableCell className="whitespace-nowrap font-mono text-xs font-extrabold text-indigo-700 dark:text-indigo-300">
                            {row.code}
                          </TableCell>
                          <TableCell className="min-w-[150px]">
                            <button
                              type="button"
                              onClick={() => handleOpenStudentActivity(row)}
                              className="text-left text-xs font-extrabold text-slate-900 transition hover:text-indigo-700 hover:underline dark:text-slate-100 dark:hover:text-indigo-300"
                            >
                              {row.full_name}
                            </button>
                            {row.note && (
                              <div className="max-w-[200px] truncate text-[10px] text-slate-500 dark:text-slate-400">
                                {row.note}
                              </div>
                            )}
                          </TableCell>
                          <TableCell className="min-w-[140px]">
                            {row.course_titles && row.course_titles.length > 0 ? (
                              <div className="flex flex-wrap gap-1">
                                {row.course_titles.map((title, idx) => (
                                  <Badge
                                    key={`${row.user_id}-c-${idx}`}
                                    variant="secondary"
                                    className="rounded-md border border-slate-200 bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                                  >
                                    {title}
                                  </Badge>
                                ))}
                              </div>
                            ) : (
                              <span className="text-[11px] italic text-slate-400 dark:text-slate-500">Chưa gán lớp</span>
                            )}
                          </TableCell>
                          <TableCell className="whitespace-nowrap">
                            {effectiveLastLogin ? (
                              <div>
                                <div className="text-xs font-bold text-slate-900 dark:text-slate-100">
                                  {formatDateTimeVi(effectiveLastLogin)}
                                </div>
                                <div className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
                                  {formatRelativeTimeVi(effectiveLastLogin)}
                                </div>
                              </div>
                            ) : (
                              <span className="text-xs text-slate-400 dark:text-slate-500">Chưa có</span>
                            )}
                          </TableCell>
                          <TableCell className="whitespace-nowrap text-center">
                            <span
                              className={cn(
                                'inline-flex min-w-[2.25rem] items-center justify-center rounded-lg border px-2 py-0.5 text-xs font-extrabold',
                                row.logins_10d > 0
                                  ? 'border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300'
                                  : 'border-slate-200 bg-slate-50 text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400'
                              )}
                            >
                              {row.logins_10d}
                            </span>
                          </TableCell>
                          <TableCell className="max-w-[180px]">
                            {row.last_device ? (
                              <span
                                title={row.last_device}
                                className="inline-flex max-w-full items-center gap-1 truncate text-[11px] font-medium text-slate-700 dark:text-slate-300"
                              >
                                <MonitorSmartphone className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                                <span className="truncate">{row.last_device}</span>
                              </span>
                            ) : (
                              <span className="text-xs text-slate-400 dark:text-slate-500">—</span>
                            )}
                          </TableCell>
                          <TableCell className="whitespace-nowrap">
                            {hasLoggedIn ? (
                              <Badge className="border border-emerald-300 bg-emerald-100 text-[10px] font-extrabold text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300">
                                Đã đăng nhập
                              </Badge>
                            ) : (
                              <Badge className="border border-slate-300 bg-slate-100 text-[10px] font-extrabold text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                                Chưa từng ĐN
                              </Badge>
                            )}
                          </TableCell>
                          <TableCell className="whitespace-nowrap text-right">
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => handleOpenStudentActivity(row)}
                              className="h-7 rounded-lg border-2 border-indigo-200 bg-white px-2.5 text-[11px] font-extrabold text-indigo-700 hover:border-indigo-400 hover:bg-indigo-50 dark:border-indigo-800 dark:bg-slate-900 dark:text-indigo-300 dark:hover:border-indigo-600 dark:hover:bg-indigo-950/60"
                            >
                              <History className="mr-1 h-3 w-3" />
                              Xem 10 ngày
                            </Button>
                          </TableCell>
                        </TableRow>
                      );
                    })
                  )}
                </TableBody>
              </Table>
            </div>
            <div className="flex items-center justify-between text-[11px] font-medium text-slate-500 dark:text-slate-400">
              <span>
                Hiển thị <b className="text-slate-800 dark:text-slate-200">{filteredItems.length}</b> /{' '}
                {data.items.length} học sinh
              </span>
              <span>Tổng lượt ĐN (10 ngày): {data.summary.logins10dTotal}</span>
            </div>
          </>
        )}
      </CardContent>

      {!onSelectStudent && (
        <AdminStudentActivityDialog
          userId={internalActivityStudent?.id || null}
          studentName={internalActivityStudent?.full_name}
          onClose={() => setInternalActivityStudent(null)}
        />
      )}
    </Card>
  );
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
  last_seen_at?: string | null;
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

export function AdminVideoWatchersCard({
  catalog,
  onSelectStudent,
}: {
  catalog: AdminDashboardData['catalog'];
  onSelectStudent?: (student: { id: string; name: string }) => void;
}) {
  const [selectedCourseId, setSelectedCourseId] = useState<string>(() => catalog.courses[0]?.id || '');
  const [selectedVideoId, setSelectedVideoId] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [result, setResult] = useState<VideoWatchersResponse | null>(null);
  const [internalActivityStudent, setInternalActivityStudent] = useState<{ id: string; name: string } | null>(null);

  const handleOpenStudentActivity = (st: WatcherRow) => {
    if (onSelectStudent) {
      onSelectStudent({ id: st.user_id, name: st.full_name });
    } else {
      setInternalActivityStudent({ id: st.user_id, name: st.full_name });
    }
  };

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

  const normalizedQuery = useMemo(() => normalizeSearchText(searchQuery), [searchQuery]);

  const filteredWatched = useMemo(() => {
    if (!result) return [];
    if (!normalizedQuery) return result.watched;
    return result.watched.filter((st) => {
      const hay = normalizeSearchText(`${st.full_name} ${st.code} ${st.note || ''}`);
      return hay.includes(normalizedQuery);
    });
  }, [result, normalizedQuery]);

  const filteredUnwatched = useMemo(() => {
    if (!result) return [];
    if (!normalizedQuery) return result.unwatched;
    return result.unwatched.filter((st) => {
      const hay = normalizeSearchText(`${st.full_name} ${st.code} ${st.note || ''}`);
      return hay.includes(normalizedQuery);
    });
  }, [result, normalizedQuery]);

  return (
    <Card className="overflow-hidden rounded-3xl border-2 border-cyan-400/70 bg-white shadow-[0_12px_30px_-14px_rgba(6,182,212,0.22)] dark:border-cyan-400/55 dark:bg-[#070b14]/90 dark:shadow-[0_0_26px_rgba(34,211,238,0.22)]">
      <CardHeader className="flex flex-col gap-3 border-b border-cyan-200/80 bg-cyan-50/65 pb-3.5 dark:border-cyan-400/35 dark:bg-[#081a24]/85 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <CardTitle className="flex items-center gap-2 text-base font-extrabold text-slate-900 dark:text-white">
            <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-cyan-600/15 text-cyan-700 dark:bg-cyan-500/20 dark:text-cyan-300">
              <Eye className="h-4 w-4" />
            </span>
            <span>Kiểm tra nhanh theo Video — Ai đã xem / Ai chưa xem</span>
          </CardTitle>
          <p className="mt-1 text-xs font-medium text-slate-600 dark:text-slate-300">
            Chọn lớp và video bài giảng để xem ngay danh sách học sinh đã xem &amp; chưa xem. Bấm tên học sinh để xem nhật ký 10 ngày.
          </p>
        </div>
        <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
          <select
            className="h-9 max-w-full rounded-xl border-2 border-cyan-200 bg-white px-2.5 text-xs font-bold text-slate-900 focus:border-cyan-500 dark:border-cyan-800 dark:bg-slate-950 dark:text-slate-100"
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
            className="h-9 w-full max-w-full rounded-xl border-2 border-cyan-200 bg-white px-2.5 text-xs font-bold text-slate-900 focus:border-cyan-500 dark:border-cyan-800 dark:bg-slate-950 dark:text-slate-100 sm:w-auto sm:max-w-[280px]"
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

      <CardContent className="pt-4">
        {errorMsg && (
          <div className="mb-3 rounded-xl border border-rose-300 bg-rose-500/10 p-3 text-xs font-bold text-rose-700 dark:border-rose-800 dark:text-rose-300">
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
          <div className="space-y-3.5">
            {/* Quick Filter Search Bar */}
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm nhanh theo tên hoặc mã HS..."
                aria-label="Tìm nhanh theo tên hoặc mã HS"
                className="h-9 w-full rounded-xl border-2 border-slate-200 bg-slate-50/70 pl-8 pr-8 text-xs font-semibold text-slate-900 placeholder:text-slate-400 focus:border-cyan-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-cyan-500 dark:focus:bg-slate-950"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Xóa từ khóa tìm kiếm"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-0.5 text-slate-400 hover:bg-slate-200/70 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {/* Column 1: Watched (Emerald) */}
              <div className="overflow-x-auto rounded-2xl border-2 border-emerald-300/85 bg-emerald-50/50 p-3.5 dark:border-emerald-400/50 dark:bg-[#070b14]/90 dark:shadow-[0_0_18px_rgba(16,185,129,0.14)]">
                <div className="mb-2.5 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-800 dark:text-emerald-300">
                    <CheckCircle2 className="h-4 w-4" /> Đã xem (
                    {normalizedQuery ? `${filteredWatched.length}/` : ''}
                    {result.watched.length}/{result.totalEnrolled})
                  </span>
                </div>
                {result.watched.length === 0 ? (
                  <p className="py-4 text-center text-xs font-medium text-slate-500 dark:text-slate-400">
                    Chưa có học sinh nào xem video này.
                  </p>
                ) : filteredWatched.length === 0 ? (
                  <p className="py-4 text-center text-xs font-medium text-slate-500 dark:text-slate-400">
                    Không có học sinh nào khớp &ldquo;{searchQuery}&rdquo;.
                  </p>
                ) : (
                  <div className="max-h-64 space-y-1.5 overflow-y-auto pr-1">
                    {filteredWatched.map((st) => (
                      <div
                        key={st.user_id}
                        className="flex items-center justify-between gap-2 rounded-xl border border-emerald-200/80 bg-white px-3 py-2 text-xs shadow-2xs transition hover:border-emerald-400 dark:border-emerald-900/60 dark:bg-slate-900/90 dark:hover:border-emerald-600"
                      >
                        <div className="min-w-0">
                          <button
                            type="button"
                            onClick={() => handleOpenStudentActivity(st)}
                            title="Xem lịch sử truy cập 10 ngày"
                            className="group max-w-full truncate text-left font-bold text-slate-900 transition hover:text-indigo-700 hover:underline dark:text-slate-100 dark:hover:text-indigo-300"
                          >
                            {st.full_name}{' '}
                            <span className="font-mono text-[10px] font-semibold text-slate-500 group-hover:text-indigo-600 dark:text-slate-400 dark:group-hover:text-indigo-300">
                              ({st.code})
                            </span>
                          </button>
                          {st.note && (
                            <div className="truncate text-[10px] text-slate-500 dark:text-slate-400">{st.note}</div>
                          )}
                        </div>
                        <div className="shrink-0 text-right">
                          <Badge
                            className={cn(
                              'text-[10px] font-bold',
                              st.watched
                                ? 'bg-emerald-600 text-white hover:bg-emerald-600'
                                : 'bg-sky-600 text-white hover:bg-sky-600'
                            )}
                          >
                            {st.watched ? 'Đã hoàn thành' : 'Đang mở'}
                          </Badge>
                          <div className="mt-0.5 text-[10px] text-slate-500 dark:text-slate-400">
                            {formatRelativeTimeVi(st.last_opened_at || st.progress_updated_at)}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Column 2: Unwatched (Amber) */}
              <div className="overflow-x-auto rounded-2xl border-2 border-amber-300/85 bg-amber-50/50 p-3.5 dark:border-amber-400/50 dark:bg-[#070b14]/90 dark:shadow-[0_0_18px_rgba(251,191,36,0.14)]">
                <div className="mb-2.5 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-amber-800 dark:text-amber-300">
                    <XCircle className="h-4 w-4 text-amber-600 dark:text-amber-400" /> Chưa xem (
                    {normalizedQuery ? `${filteredUnwatched.length}/` : ''}
                    {result.unwatched.length}/{result.totalEnrolled})
                  </span>
                </div>
                {result.unwatched.length === 0 ? (
                  <p className="py-4 text-center text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                    100% học sinh được phân quyền đã xem video này!
                  </p>
                ) : filteredUnwatched.length === 0 ? (
                  <p className="py-4 text-center text-xs font-medium text-slate-500 dark:text-slate-400">
                    Không có học sinh nào khớp &ldquo;{searchQuery}&rdquo;.
                  </p>
                ) : (
                  <div className="max-h-64 space-y-1.5 overflow-y-auto pr-1">
                    {filteredUnwatched.map((st) => (
                      <div
                        key={st.user_id}
                        className="flex items-center justify-between gap-2 rounded-xl border border-amber-200/90 bg-white px-3 py-2 text-xs shadow-2xs transition hover:border-amber-400 dark:border-amber-900/60 dark:bg-slate-900/90 dark:hover:border-amber-600"
                      >
                        <div className="min-w-0">
                          <button
                            type="button"
                            onClick={() => handleOpenStudentActivity(st)}
                            title="Xem lịch sử truy cập 10 ngày"
                            className="group max-w-full truncate text-left font-bold text-slate-900 transition hover:text-indigo-700 hover:underline dark:text-slate-100 dark:hover:text-indigo-300"
                          >
                            {st.full_name}{' '}
                            <span className="font-mono text-[10px] font-semibold text-slate-500 group-hover:text-indigo-600 dark:text-slate-400 dark:group-hover:text-indigo-300">
                              ({st.code})
                            </span>
                          </button>
                          {st.note && (
                            <div className="truncate text-[10px] text-slate-500 dark:text-slate-400">{st.note}</div>
                          )}
                        </div>
                        <span className="shrink-0 text-[10px] font-medium text-amber-800/80 dark:text-amber-300/80">
                          {formatRelativeTimeVi(st.last_login_at || st.last_seen_at)}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </CardContent>

      {!onSelectStudent && (
        <AdminStudentActivityDialog
          userId={internalActivityStudent?.id || null}
          studentName={internalActivityStudent?.name}
          onClose={() => setInternalActivityStudent(null)}
        />
      )}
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
      <DialogContent className="max-h-[88vh] max-w-2xl overflow-y-auto border-2 border-indigo-300 dark:border-indigo-400/55 dark:bg-[#070b14]/95 dark:shadow-[0_0_28px_rgba(99,102,241,0.25)]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-base font-extrabold text-slate-900 dark:text-white">
            <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-indigo-600/15 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300">
              <History className="h-4 w-4" />
            </span>
            <span>Lịch sử truy cập &amp; học tập — {data?.student?.full_name || studentName || ''}</span>
          </DialogTitle>
        </DialogHeader>

        {errorMsg && (
          <div className="rounded-xl border-2 border-rose-300 bg-rose-50 p-3 text-xs font-bold text-rose-700 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-300">
            {errorMsg}
          </div>
        )}

        {loading || !data ? (
          <div className="flex items-center justify-center py-12 text-xs font-semibold text-slate-600 dark:text-slate-300">
            <Loader2 className="mr-2 h-4 w-4 animate-spin text-indigo-600 dark:text-indigo-400" /> Đang tải dữ liệu học sinh...
          </div>
        ) : (
          <div className="space-y-4">
            {/* Quick Summary Strip */}
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              <div className="rounded-2xl border-2 border-sky-200/80 bg-sky-50/50 p-3 dark:border-sky-800/60 dark:bg-sky-950/30">
                <div className="text-[10px] font-bold uppercase text-sky-700 dark:text-sky-300">Truy cập gần nhất</div>
                <div className="mt-1 text-xs font-extrabold text-slate-900 dark:text-white">
                  {formatRelativeTimeVi(data.student.last_login_at || data.student.last_seen_at)}
                </div>
              </div>
              <div className="rounded-2xl border-2 border-indigo-200/80 bg-indigo-50/50 p-3 dark:border-indigo-800/60 dark:bg-indigo-950/30">
                <div className="text-[10px] font-bold uppercase text-indigo-700 dark:text-indigo-300">Hoạt động (10 ngày)</div>
                <div className="mt-1 text-sm font-extrabold text-slate-900 dark:text-white">{data.logs.length} lượt</div>
              </div>
              <div className="rounded-2xl border-2 border-emerald-200/80 bg-emerald-50/50 p-3 dark:border-emerald-800/60 dark:bg-emerald-950/30">
                <div className="text-[10px] font-bold uppercase text-emerald-700 dark:text-emerald-300">Video đã xem</div>
                <div className="mt-1 text-sm font-extrabold text-emerald-700 dark:text-emerald-300">
                  {data.videos.filter((v) => v.watched).length} video
                </div>
              </div>
              <div className="rounded-2xl border-2 border-amber-200/80 bg-amber-50/50 p-3 dark:border-amber-800/60 dark:bg-amber-950/30">
                <div className="text-[10px] font-bold uppercase text-amber-700 dark:text-amber-300">XP &amp; Kim cương</div>
                <div className="mt-1 text-xs font-extrabold text-slate-900 dark:text-white">
                  {data.wallet.totalXp} XP • {data.wallet.diamonds} 💎
                </div>
              </div>
            </div>

            {/* Sub-tabs */}
            <div className="flex flex-wrap gap-1.5 rounded-xl border-2 border-slate-200 bg-slate-100/80 p-1 dark:border-slate-700 dark:bg-slate-900">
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
                    'min-w-[100px] flex-1 rounded-lg px-2 py-1.5 text-xs font-extrabold transition',
                    tab === t.id
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'text-slate-600 hover:bg-white hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                  )}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* Tab 1: 10-day Timeline */}
            {tab === 'logs' && (
              <div className="max-h-72 space-y-2 overflow-x-auto overflow-y-auto pr-1">
                {data.logs.length === 0 ? (
                  <p className="py-8 text-center text-xs text-slate-500 dark:text-slate-400">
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
                        className="flex items-start justify-between gap-3 rounded-xl border-2 border-slate-200/80 bg-white px-3.5 py-2.5 text-xs dark:border-slate-700/80 dark:bg-slate-900/80"
                      >
                        <div className="flex min-w-0 items-start gap-2.5">
                          <Icon className={cn('mt-0.5 h-4 w-4 shrink-0', meta.color)} />
                          <div className="min-w-0">
                            <div className="font-bold text-slate-900 dark:text-slate-100">
                              {meta.label}
                              {lg.target_title ? `: ${lg.target_title}` : ''}
                            </div>
                            {lg.device_label && (
                              <div className="mt-0.5 inline-flex items-center gap-1 text-[10px] text-slate-500 dark:text-slate-400">
                                <MonitorSmartphone className="h-3 w-3" /> {lg.device_label}
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="shrink-0 text-right text-[10px] text-slate-500 dark:text-slate-400">
                          <div className="font-bold text-slate-800 dark:text-slate-200">{formatRelativeTimeVi(lg.created_at)}</div>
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
              <div className="max-h-72 space-y-2 overflow-x-auto overflow-y-auto pr-1">
                {data.videos.length === 0 ? (
                  <p className="py-8 text-center text-xs text-slate-500 dark:text-slate-400">Học sinh chưa mở video nào.</p>
                ) : (
                  data.videos.map((v) => (
                    <div
                      key={v.video_id}
                      className="flex items-center justify-between gap-2 rounded-xl border-2 border-slate-200/80 bg-white px-3.5 py-2.5 text-xs dark:border-slate-700/80 dark:bg-slate-900/80"
                    >
                      <div className="min-w-0">
                        <div className="truncate font-bold text-slate-900 dark:text-slate-100">{v.video_title}</div>
                        <div className="truncate text-[10px] text-slate-500 dark:text-slate-400">
                          {v.course_title} &rsaquo; {v.lesson_title}
                        </div>
                      </div>
                      <div className="shrink-0 text-right">
                        <Badge
                          className={cn(
                            'text-[10px] font-bold',
                            v.watched
                              ? 'bg-emerald-600 text-white hover:bg-emerald-600'
                              : 'bg-sky-600 text-white hover:bg-sky-600'
                          )}
                        >
                          {v.watched ? 'Đã xem' : 'Đang mở'}
                        </Badge>
                        <div className="mt-0.5 text-[10px] text-slate-500 dark:text-slate-400">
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
              <div className="max-h-72 space-y-2 overflow-x-auto overflow-y-auto pr-1">
                {data.theoryResults.length === 0 ? (
                  <p className="py-8 text-center text-xs text-slate-500 dark:text-slate-400">
                    Học sinh chưa làm bài kiểm tra Phòng Lý thuyết nào.
                  </p>
                ) : (
                  data.theoryResults.map((r) => (
                    <div
                      key={r.chapter_id}
                      className="flex items-center justify-between gap-2 rounded-xl border-2 border-slate-200/80 bg-white px-3.5 py-2.5 text-xs dark:border-slate-700/80 dark:bg-slate-900/80"
                    >
                      <div className="min-w-0">
                        <div className="truncate font-bold text-slate-900 dark:text-slate-100">{r.chapter_title}</div>
                        <div className="truncate text-[10px] text-slate-500 dark:text-slate-400">{r.course_title}</div>
                      </div>
                      <div className="shrink-0 text-right">
                        <Badge
                          className={cn(
                            'text-[10px] font-bold',
                            r.passed
                              ? 'bg-emerald-600 text-white hover:bg-emerald-600'
                              : 'bg-amber-500 text-slate-950 hover:bg-amber-500'
                          )}
                        >
                          {r.pct}% ({r.score}/{r.total})
                        </Badge>
                        <div className="mt-0.5 text-[10px] text-slate-500 dark:text-slate-400">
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
