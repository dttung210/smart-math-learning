import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FolderOpen,
  Loader2,
  PlayCircle,
  Search,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

export interface CatalogJson {
  version: string;
  updatedAt: string;
  courses: Array<{ id: string; title: string; sort_order: number }>;
  chapters: Array<{ id: string; course_id: string; title: string; sort_order: number }>;
  lessons: Array<{ id: string; chapter_id: string; title: string; sort_order: number }>;
  topics: Array<{ id: string; lesson_id: string; title: string; sort_order: number }>;
  videos: Array<{ id: string; topic_id: string; title: string; drive_file_id: string; sort_order: number }>;
}

export function StudentPublicView() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [catalog, setCatalog] = useState<CatalogJson | null>(null);
  const [selectedCourseId, setSelectedCourseId] = useState('');
  const [query, setQuery] = useState('');
  const [currentVideoId, setCurrentVideoId] = useState('');

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await fetch(`./catalog.json?v=${Date.now()}`, { cache: 'no-store' });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data: CatalogJson = await res.json();
        if (!mounted) return;
        setCatalog(data);
        if (data.courses.length > 0) {
          setSelectedCourseId(data.courses[0].id);
        }
      } catch (err: any) {
        if (mounted) setError(err.message || 'Không tải được danh mục bài giảng.');
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const { chaptersTree, flatVideos } = useMemo(() => {
    if (!catalog || !selectedCourseId) return { chaptersTree: [], flatVideos: [] };
    const q = query.trim().toLocaleLowerCase('vi');
    const flat: Array<{
      id: string;
      title: string;
      drive_file_id: string;
      chapterTitle: string;
      lessonTitle: string;
      topicTitle: string;
      courseTitle: string;
    }> = [];

    const courseObj = catalog.courses.find((c) => c.id === selectedCourseId);
    const courseTitle = courseObj?.title || '';

    const chaps = catalog.chapters
      .filter((ch) => ch.course_id === selectedCourseId)
      .map((ch) => {
        const lessons = catalog.lessons
          .filter((l) => l.chapter_id === ch.id)
          .map((l) => {
            const topics = catalog.topics
              .filter((t) => t.lesson_id === l.id)
              .map((t) => {
                const vids = catalog.videos.filter((v) => {
                  if (v.topic_id !== t.id) return false;
                  if (!q) return true;
                  const hay = `${ch.title} ${l.title} ${t.title} ${v.title}`.toLocaleLowerCase('vi');
                  return hay.includes(q);
                });
                vids.forEach((v) =>
                  flat.push({
                    id: v.id,
                    title: v.title,
                    drive_file_id: v.drive_file_id,
                    chapterTitle: ch.title,
                    lessonTitle: l.title,
                    topicTitle: t.title,
                    courseTitle,
                  })
                );
                return { ...t, videos: vids };
              })
              .filter((t) => t.videos.length > 0);
            return { ...l, topics };
          })
          .filter((l) => l.topics.length > 0);
        return { ...ch, lessons };
      })
      .filter((ch) => ch.lessons.length > 0);

    return { chaptersTree: chaps, flatVideos: flat };
  }, [catalog, selectedCourseId, query]);

  useEffect(() => {
    if (flatVideos.length > 0 && !flatVideos.some((v) => v.id === currentVideoId)) {
      setCurrentVideoId(flatVideos[0].id);
    }
  }, [flatVideos, currentVideoId]);

  const currentIdx = flatVideos.findIndex((v) => v.id === currentVideoId);
  const currentVideo = currentIdx >= 0 ? flatVideos[currentIdx] : null;
  const previewUrl = currentVideo
    ? `https://drive.google.com/file/d/${encodeURIComponent(currentVideo.drive_file_id)}/preview`
    : '';

  if (loading) {
    return (
      <div className="flex min-h-[55vh] items-center justify-center">
        <Loader2 className="h-7 w-7 animate-spin text-blue-600" />
        <span className="ml-2 text-sm text-slate-600">Đang tải thư viện bài giảng...</span>
      </div>
    );
  }

  if (error) {
    return (
      <Card className="mx-auto max-w-lg">
        <CardContent className="p-6 text-center text-sm text-red-700">{error}</CardContent>
      </Card>
    );
  }

  if (!catalog || catalog.videos.length === 0) {
    return (
      <Card className="mx-auto max-w-2xl">
        <CardContent className="flex flex-col items-center justify-center p-10 text-center">
          <BookOpen className="mb-3 h-10 w-10 text-blue-500" />
          <h2 className="text-lg font-bold text-slate-900">Thư viện đang được giáo viên cập nhật</h2>
          <p className="mt-1 text-sm text-slate-500">
            Hiện chưa có video lý thuyết nào được xuất bản. Học sinh vui lòng quay lại sau.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
      <Card className="overflow-hidden shadow-sm">
        <div className="relative aspect-video w-full bg-slate-900">
          {currentVideo ? (
            <iframe
              src={previewUrl}
              title={currentVideo.title}
              className="h-full w-full border-0"
              allow="autoplay; fullscreen"
              allowFullScreen
            />
          ) : (
            <div className="flex h-full flex-col items-center justify-center p-6 text-center text-slate-300">
              <PlayCircle className="mb-2 h-12 w-12 text-blue-300" />
              <p className="text-sm">Chọn một video bên danh mục để bắt đầu học.</p>
            </div>
          )}
        </div>
        <CardContent className="p-4 sm:p-5">
          {currentVideo && (
            <>
              <div className="text-xs text-slate-500">
                {currentVideo.courseTitle} / {currentVideo.chapterTitle} / {currentVideo.lessonTitle} /{' '}
                <span className="font-medium text-blue-700">{currentVideo.topicTitle}</span>
              </div>
              <h1 className="mt-1 text-lg font-bold text-slate-900">{currentVideo.title}</h1>
              <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
                <span>Nếu video chưa phát được trong khung, mở trực tiếp trên Drive:</span>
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
            <Button
              variant="outline"
              size="sm"
              disabled={currentIdx <= 0}
              onClick={() => currentIdx > 0 && setCurrentVideoId(flatVideos[currentIdx - 1].id)}
            >
              <ChevronLeft className="mr-1 h-4 w-4" /> Video trước
            </Button>
            <span className="text-xs text-slate-500">
              {currentIdx >= 0 ? `Video ${currentIdx + 1} / ${flatVideos.length}` : ''}
            </span>
            <Button
              size="sm"
              className="bg-blue-600 hover:bg-blue-700"
              disabled={currentIdx === -1 || currentIdx >= flatVideos.length - 1}
              onClick={() =>
                currentIdx >= 0 &&
                currentIdx < flatVideos.length - 1 &&
                setCurrentVideoId(flatVideos[currentIdx + 1].id)
              }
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
              <Label htmlFor="courseSel" className="text-xs text-slate-500">
                Khối lớp
              </Label>
              <select
                id="courseSel"
                className="mt-1 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm"
                value={selectedCourseId}
                onChange={(e) => {
                  setSelectedCourseId(e.target.value);
                  setCurrentVideoId('');
                }}
              >
                {catalog.courses.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title}
                  </option>
                ))}
              </select>
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <Input
                aria-label="Tìm kiếm bài học hoặc video"
                className="pl-9"
                placeholder="Tìm chương, bài, chủ đề, video..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
          </div>
        </CardHeader>
        <CardContent className="max-h-[62vh] space-y-2 overflow-y-auto pt-0">
          {chaptersTree.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-8 text-center text-sm text-slate-500">
              <FolderOpen className="mb-2 h-8 w-8 text-slate-300" />
              Không tìm thấy video phù hợp.
            </div>
          ) : (
            chaptersTree.map((ch) => (
              <details key={ch.id} open className="rounded-lg border bg-slate-50/50 p-2.5">
                <summary className="cursor-pointer font-semibold text-slate-900">{ch.title}</summary>
                <div className="mt-2 space-y-2 pl-2">
                  {ch.lessons.map((l) => (
                    <details key={l.id} open className="border-l-2 border-slate-200 pl-2.5">
                      <summary className="cursor-pointer text-sm font-semibold text-slate-800">{l.title}</summary>
                      <div className="mt-1.5 space-y-1.5 pl-2">
                        {l.topics.map((t) => (
                          <details key={t.id} open className="border-l-2 border-blue-200 pl-2.5">
                            <summary className="cursor-pointer text-sm font-medium text-blue-700">{t.title}</summary>
                            <div className="mt-1 space-y-1">
                              {t.videos.map((v) => {
                                const active = currentVideo?.id === v.id;
                                return (
                                  <button
                                    key={v.id}
                                    type="button"
                                    onClick={() => setCurrentVideoId(v.id)}
                                    className={cn(
                                      'flex w-full items-center gap-2 rounded-md px-2.5 py-2 text-left text-sm transition-colors',
                                      active
                                        ? 'bg-blue-100 font-semibold text-blue-900'
                                        : 'bg-white text-slate-700 hover:bg-slate-100'
                                    )}
                                  >
                                    <PlayCircle className="h-4 w-4 shrink-0 text-blue-600" />
                                    <span className="flex-1 break-words">{v.title}</span>
                                  </button>
                                );
                              })}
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
  );
}
