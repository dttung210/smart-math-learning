import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FolderOpen,
  KeyRound,
  Loader2,
  LogOut,
  PlayCircle,
  Search,
} from 'lucide-react';
import { apiRequest, PublicCatalogRow } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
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
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState('');

  // Learning view
  const [selectedCourseId, setSelectedCourseId] = useState('');
  const [query, setQuery] = useState('');
  const [currentVideo, setCurrentVideo] = useState<PublicCatalogRow | null>(null);

  async function loadStudentCatalog() {
    const res = await apiRequest<{ ok: true; student: StudentInfo; items: PublicCatalogRow[] }>(
      '/api/student/catalog',
      'GET'
    );
    setStudent(res.student);
    setRows(res.items);
    if (res.items.length > 0) {
      setSelectedCourseId((prev) =>
        res.items.some((r) => r.course_id === prev) ? prev : res.items[0].course_id
      );
      setCurrentVideo((prev) =>
        prev && res.items.some((r) => r.video_id === prev.video_id) ? prev : res.items[0]
      );
    }
  }

  useEffect(() => {
    loadStudentCatalog()
      .catch(() => setStudent(null))
      .finally(() => setChecking(false));
  }, []);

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
  }

  const courses = useMemo(() => {
    const m = new Map<string, string>();
    for (const r of rows) {
      if (!m.has(r.course_id)) m.set(r.course_id, r.course_title);
    }
    return Array.from(m.entries()).map(([id, title]) => ({ id, title }));
  }, [rows]);

  const { chaptersTree, flatVideos } = useMemo(() => {
    const q = query.trim().toLocaleLowerCase('vi');
    const filtered = rows.filter((r) => {
      if (selectedCourseId && r.course_id !== selectedCourseId) return false;
      if (!q) return true;
      return `${r.chapter_title} ${r.lesson_title} ${r.topic_title} ${r.video_title}`
        .toLocaleLowerCase('vi')
        .includes(q);
    });

    const chMap = new Map<string, { id: string; title: string; lessons: Map<string, any> }>();
    for (const r of filtered) {
      if (!chMap.has(r.chapter_id)) chMap.set(r.chapter_id, { id: r.chapter_id, title: r.chapter_title, lessons: new Map() });
      const ch = chMap.get(r.chapter_id)!;
      if (!ch.lessons.has(r.lesson_id)) ch.lessons.set(r.lesson_id, { id: r.lesson_id, title: r.lesson_title, topics: new Map() });
      const ls = ch.lessons.get(r.lesson_id)!;
      if (!ls.topics.has(r.topic_id)) ls.topics.set(r.topic_id, { id: r.topic_id, title: r.topic_title, videos: [] });
      ls.topics.get(r.topic_id)!.videos.push(r);
    }

    const tree = Array.from(chMap.values()).map((ch) => ({
      id: ch.id,
      title: ch.title,
      lessons: Array.from(ch.lessons.values()).map((ls: any) => ({
        id: ls.id,
        title: ls.title,
        topics: Array.from(ls.topics.values()),
      })),
    }));

    return { chaptersTree: tree, flatVideos: filtered };
  }, [rows, selectedCourseId, query]);

  const currentIdx = currentVideo ? flatVideos.findIndex((v) => v.video_id === currentVideo.video_id) : -1;
  const previewUrl = currentVideo
    ? `https://drive.google.com/file/d/${encodeURIComponent(currentVideo.drive_file_id)}/preview`
    : '';

  if (checking) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Loader2 className="h-7 w-7 animate-spin text-blue-600" />
        <span className="ml-2 text-sm text-slate-600">Đang kiểm tra phiên đăng nhập...</span>
      </div>
    );
  }

  if (!student) {
    return (
      <div className="mx-auto max-w-md py-6">
        <Card className="shadow-sm">
          <CardHeader className="text-center">
            <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <KeyRound className="h-6 w-6" />
            </div>
            <CardTitle className="text-xl">Đăng nhập Học sinh</CardTitle>
            <p className="text-sm text-slate-500">
              Nhập Mã học sinh (VD: HS001) và Mã truy cập bí mật do giáo viên cấp. Không cần Gmail.
            </p>
          </CardHeader>
          <CardContent>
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
                <Label htmlFor="stSecret">Mã truy cập bí mật</Label>
                <Input
                  id="stSecret"
                  type="password"
                  placeholder="Nhập mã truy cập được cấp"
                  value={secret}
                  onChange={(e) => setSecret(e.target.value)}
                  required
                />
              </div>
              {loginError && (
                <div role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
                  {loginError}
                </div>
              )}
              <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700" disabled={loginLoading}>
                {loginLoading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Đang xác thực...</> : 'Vào lớp học'}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-white p-4 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-blue-50 p-2 text-blue-600"><BookOpen className="h-5 w-5" /></div>
          <div>
            <div className="font-semibold text-slate-900">
              {student.full_name} <Badge variant="secondary" className="ml-1">{student.code}</Badge>
            </div>
            <div className="text-xs text-slate-500">
              Hạn sử dụng: {student.expires_at ? student.expires_at.slice(0, 10) : 'Không giới hạn'}
            </div>
          </div>
        </div>
        <Button variant="outline" size="sm" onClick={handleLogout}>
          <LogOut className="mr-1.5 h-4 w-4" /> Đăng xuất
        </Button>
      </div>

      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
        <Card className="overflow-hidden shadow-sm">
          <div className="relative aspect-video w-full bg-slate-900">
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
                <PlayCircle className="mb-2 h-12 w-12 text-blue-300" />
                <p className="text-sm">Chọn một video ở danh mục bên cạnh để bắt đầu học.</p>
              </div>
            )}
          </div>
          <CardContent className="p-4 sm:p-5">
            {currentVideo && (
              <>
                <div className="text-xs text-slate-500">
                  {currentVideo.course_title} / {currentVideo.chapter_title} / {currentVideo.lesson_title} /{' '}
                  <span className="font-medium text-blue-700">{currentVideo.topic_title}</span>
                </div>
                <h1 className="mt-1 text-lg font-bold text-slate-900">{currentVideo.video_title}</h1>
                <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
                  <span>Nếu khung video chưa phát được, mở trực tiếp trên Google Drive:</span>
                  <a
                    href={`https://drive.google.com/file/d/${encodeURIComponent(currentVideo.drive_file_id)}/view`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-blue-600 hover:underline"
                  >
                    Mở Drive <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </>
            )}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t pt-4">
              <Button variant="outline" size="sm" disabled={currentIdx <= 0} onClick={() => currentIdx > 0 && setCurrentVideo(flatVideos[currentIdx - 1])}>
                <ChevronLeft className="mr-1 h-4 w-4" /> Video trước
              </Button>
              <span className="text-xs text-slate-500">{currentIdx >= 0 ? `Video ${currentIdx + 1} / ${flatVideos.length}` : ''}</span>
              <Button
                size="sm"
                className="bg-blue-600 hover:bg-blue-700"
                disabled={currentIdx === -1 || currentIdx >= flatVideos.length - 1}
                onClick={() => currentIdx >= 0 && currentIdx < flatVideos.length - 1 && setCurrentVideo(flatVideos[currentIdx + 1])}
              >
                Video tiếp theo <ChevronRight className="ml-1 h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Danh mục bài giảng</CardTitle>
            <div className="mt-2 space-y-2.5">
              <div>
                <Label htmlFor="courseSel" className="text-xs text-slate-500">Khóa học được cấp</Label>
                <select
                  id="courseSel"
                  className="mt-1 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm"
                  value={selectedCourseId}
                  onChange={(e) => {
                    const cid = e.target.value;
                    setSelectedCourseId(cid);
                    setCurrentVideo(rows.find((r) => r.course_id === cid) || null);
                  }}
                >
                  {courses.length === 0 && <option value="">Chưa có khóa học được cấp</option>}
                  {courses.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
                </select>
              </div>
              <div className="relative">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                <Input className="pl-9" placeholder="Tìm chương, bài, chủ đề, video..." value={query} onChange={(e) => setQuery(e.target.value)} />
              </div>
            </div>
          </CardHeader>
          <CardContent className="max-h-[62vh] space-y-2 overflow-y-auto pt-0">
            {chaptersTree.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-8 text-center text-sm text-slate-500">
                <FolderOpen className="mb-2 h-8 w-8 text-slate-300" />
                {courses.length === 0 ? 'Bạn chưa được cấp quyền khóa học nào.' : 'Không tìm thấy video phù hợp.'}
              </div>
            ) : (
              chaptersTree.map((ch) => (
                <details key={ch.id} open className="rounded-lg border bg-slate-50/50 p-2.5">
                  <summary className="cursor-pointer font-semibold text-slate-900">{ch.title}</summary>
                  <div className="mt-2 space-y-2 pl-2">
                    {ch.lessons.map((l: any) => (
                      <details key={l.id} open className="border-l-2 border-slate-200 pl-2.5">
                        <summary className="cursor-pointer text-sm font-semibold text-slate-800">{l.title}</summary>
                        <div className="mt-1.5 space-y-1.5 pl-2">
                          {l.topics.map((t: any) => (
                            <details key={t.id} open className="border-l-2 border-blue-200 pl-2.5">
                              <summary className="cursor-pointer text-sm font-medium text-blue-700">{t.title}</summary>
                              <div className="mt-1 space-y-1">
                                {t.videos.map((v: PublicCatalogRow) => (
                                  <button
                                    key={v.video_id}
                                    type="button"
                                    onClick={() => setCurrentVideo(v)}
                                    className={cn(
                                      'flex w-full items-center gap-2 rounded-md px-2.5 py-2 text-left text-sm transition-colors',
                                      currentVideo?.video_id === v.video_id ? 'bg-blue-100 font-semibold text-blue-900' : 'bg-white text-slate-700 hover:bg-slate-100'
                                    )}
                                  >
                                    <PlayCircle className="h-4 w-4 shrink-0 text-blue-600" />
                                    <span className="flex-1 break-words">{v.video_title}</span>
                                  </button>
                                ))}
                              </div>
                            </details>
                          ))}
                        </div>
                      </details>
                    ))}
                  </div>
                </details>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
