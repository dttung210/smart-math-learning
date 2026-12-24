import { useMemo, useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Eye,
  EyeOff,
  FolderPlus,
  Link2,
  Loader2,
  Pencil,
  Play,
  Plus,
  Search,
  Trash2,
  Video,
  X,
} from 'lucide-react';
import { apiRequest, type AdminNode, type AdminVideo } from '@/lib/api';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export interface CourseTrackVideo extends AdminVideo {
  topicTitle: string;
  lessonId: string;
  lessonTitle: string;
  chapterId: string;
  chapterTitle: string;
  courseId: string;
  courseTitle: string;
}

function getLinkMeta(driveFileId: string) {
  if (driveFileId.startsWith('yt:')) {
    const ytId = driveFileId.slice(3);
    return {
      isYt: true,
      shortLabel: `youtu.be/${ytId}`,
      externalUrl: `https://www.youtube.com/watch?v=${encodeURIComponent(ytId)}`,
    };
  }
  return {
    isYt: false,
    shortLabel: `drive.google.com/file/d/${driveFileId.slice(0, 12)}...`,
    externalUrl: `https://drive.google.com/file/d/${encodeURIComponent(driveFileId)}/view`,
  };
}

export function AdminCourseTracksPanel({
  course,
  chapters,
  lessons,
  topics,
  videos,
  onReload,
  notify,
  onPreviewVideo,
  onEditVideo,
  onOpenNodeModal,
}: {
  course: AdminNode;
  chapters: AdminNode[];
  lessons: AdminNode[];
  topics: AdminNode[];
  videos: CourseTrackVideo[];
  onReload: () => Promise<void>;
  notify: (msg: string) => void;
  onPreviewVideo: (title: string, driveFileId: string) => void;
  onEditVideo: (videoId: string, title: string, externalUrl: string) => void;
  onOpenNodeModal: (level: 'chapter' | 'topic', node: AdminNode) => void;
}) {
  const [selectedTrackId, setSelectedTrackId] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [newTrackTitle, setNewTrackTitle] = useState('');
  const [creatingTrack, setCreatingTrack] = useState(false);

  // Quick-add form drafts per track (chapterId)
  const [trackDrafts, setTrackDrafts] = useState<Record<string, { topicTitle: string; url: string }>>({});
  const [busyTrackId, setBusyTrackId] = useState<string>('');

  // Quick attach link directly to an existing topic (topicId -> url)
  const [topicLinkDrafts, setTopicLinkDrafts] = useState<Record<string, string>>({});
  const [addingToTopicId, setAddingToTopicId] = useState<string>('');
  const [busyTopicId, setBusyTopicId] = useState<string>('');

  const trackChapters = useMemo(
    () =>
      chapters
        .filter((ch) => ch.course_id === course.id)
        .sort((a, b) => a.sort_order - b.sort_order),
    [chapters, course.id]
  );

  const visibleTracks = useMemo(
    () =>
      selectedTrackId === 'all'
        ? trackChapters
        : trackChapters.filter((ch) => ch.id === selectedTrackId),
    [trackChapters, selectedTrackId]
  );

  async function handleCreateTrack() {
    const clean = newTrackTitle.trim();
    if (!clean || creatingTrack) return;
    setCreatingTrack(true);
    try {
      await apiRequest('/api/admin/course/track/create', 'POST', {
        courseId: course.id,
        title: clean,
      });
      setNewTrackTitle('');
      notify(`Đã thêm nhóm "${clean}" vào lớp ${course.title}!`);
      await onReload();
    } catch (err) {
      notify(`Lỗi tạo nhóm: ${err instanceof Error ? err.message : 'Không rõ'}`);
    } finally {
      setCreatingTrack(false);
    }
  }

  async function handleQuickAddTopicAndLink(chapter: AdminNode) {
    const draft = trackDrafts[chapter.id] || { topicTitle: '', url: '' };
    const cleanTitle = draft.topicTitle.trim();
    const cleanUrl = draft.url.trim();
    if (!cleanTitle) {
      notify('Vui lòng nhập Tên chủ đề!');
      return;
    }

    setBusyTrackId(chapter.id);
    try {
      let targetLesson = lessons.find((l) => l.chapter_id === chapter.id);
      if (!targetLesson) {
        const lsRes = await apiRequest<{ ok: true; id: string }>('/api/admin/node/save', 'POST', {
          level: 'lesson',
          id: '',
          parentId: chapter.id,
          title: chapter.title,
          status: 'published',
          sort_order: 1,
        });
        targetLesson = {
          id: lsRes.id,
          title: chapter.title,
          sort_order: 1,
          status: 'published',
          drive_folder_id: null,
          chapter_id: chapter.id,
        };
      }

      const existingTopicsCount = topics.filter((t) =>
        lessons.some((l) => l.chapter_id === chapter.id && l.id === t.lesson_id)
      ).length;

      const tpRes = await apiRequest<{ ok: true; id: string }>('/api/admin/node/save', 'POST', {
        level: 'topic',
        id: '',
        parentId: targetLesson.id,
        title: cleanTitle,
        status: 'published',
        sort_order: existingTopicsCount + 1,
      });

      if (cleanUrl) {
        await apiRequest('/api/admin/video/add-youtube', 'POST', {
          topicId: tpRes.id,
          url: cleanUrl,
          title: cleanTitle,
          status: 'published',
        });
        notify(`Đã thêm chủ đề "${cleanTitle}" kèm link vào "${chapter.title}"!`);
      } else {
        notify(`Đã thêm chủ đề "${cleanTitle}" vào "${chapter.title}".`);
      }

      setTrackDrafts((prev) => ({ ...prev, [chapter.id]: { topicTitle: '', url: '' } }));
      await onReload();
    } catch (err) {
      notify(`Lỗi thêm chủ đề: ${err instanceof Error ? err.message : 'Không rõ'}`);
    } finally {
      setBusyTrackId('');
    }
  }

  async function handleAttachLinkToTopic(topic: AdminNode) {
    const cleanUrl = (topicLinkDrafts[topic.id] || '').trim();
    if (!cleanUrl) {
      notify('Vui lòng dán link YouTube hoặc Google Drive.');
      return;
    }
    setBusyTopicId(topic.id);
    try {
      await apiRequest('/api/admin/video/add-youtube', 'POST', {
        topicId: topic.id,
        url: cleanUrl,
        title: topic.title,
        status: 'published',
      });
      setTopicLinkDrafts((prev) => ({ ...prev, [topic.id]: '' }));
      setAddingToTopicId('');
      notify(`Đã gắn link video cho "${topic.title}"!`);
      await onReload();
    } catch (err) {
      notify(`Lỗi gắn link: ${err instanceof Error ? err.message : 'Không rõ'}`);
    } finally {
      setBusyTopicId('');
    }
  }

  const qLower = searchQuery.trim().toLocaleLowerCase('vi');

  return (
    <div className="space-y-4">
      {/* Top Toolbar for Exam Prep / Custom Course */}
      <Card className="border-2 border-teal-300/80 bg-white shadow-sm dark:border-teal-800/70 dark:bg-[#0B2223]">
        <CardContent className="space-y-3 p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                Bố cục chuyên đề lớp: <span className="text-teal-700 dark:text-teal-300">{course.title}</span>
              </h2>
              <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
                Nhập trực tiếp <strong>Tên chủ đề</strong> kèm <strong>Link (YouTube / Google Drive)</strong> ngay
                trong từng nhóm. Học sinh khi vào lớp này sẽ thấy đúng cấu trúc từng nhóm bên dưới.
              </p>
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 text-slate-400" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm nhanh chủ đề hoặc video..."
                className="h-9 border-2 bg-[#F4F7F6] pl-8 text-xs dark:bg-[#071314]"
              />
            </div>
          </div>

          {/* Group filter pills + Inline Create Track */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/80 pt-3 dark:border-slate-800">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setSelectedTrackId('all')}
                className={`rounded-full border-2 px-3 py-1 text-xs font-bold transition ${
                  selectedTrackId === 'all'
                    ? 'border-teal-600 bg-teal-600 text-white shadow-xs'
                    : 'border-slate-200 bg-slate-100 text-slate-700 hover:border-teal-300 hover:bg-teal-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                Tất cả nhóm ({trackChapters.length})
              </button>
              {trackChapters.map((ch, idx) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => setSelectedTrackId(ch.id)}
                  className={`rounded-full border-2 px-3 py-1 text-xs font-bold transition ${
                    selectedTrackId === ch.id
                      ? 'border-teal-600 bg-teal-600 text-white shadow-xs'
                      : 'border-slate-200 bg-slate-100 text-slate-700 hover:border-teal-300 hover:bg-teal-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  {idx + 1}. {ch.title}
                </button>
              ))}
            </div>

            <div className="flex w-full items-center gap-1.5 sm:w-auto">
              <Input
                value={newTrackTitle}
                onChange={(e) => setNewTrackTitle(e.target.value)}
                placeholder="Tên nhóm mới (VD: Luyện đề 10)..."
                className="h-8 flex-1 border-2 bg-[#F4F7F6] text-xs dark:bg-[#071314] sm:w-52 sm:flex-initial"
              />
              <Button
                type="button"
                size="sm"
                variant="outline"
                disabled={creatingTrack || !newTrackTitle.trim()}
                onClick={() => void handleCreateTrack()}
                className="h-8 shrink-0 border-2 border-teal-400 text-xs font-bold text-teal-700 hover:bg-teal-50 dark:border-teal-700 dark:text-teal-300 dark:hover:bg-teal-950/60"
              >
                <FolderPlus className="mr-1 h-3.5 w-3.5" /> Thêm nhóm
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Group Cards */}
      {visibleTracks.length === 0 ? (
        <Card className="border-dashed p-8 text-center text-sm text-slate-500">
          Lớp này chưa có nhóm chủ đề nào. Thầy gõ tên nhóm vào ô <strong>Thêm nhóm</strong> ở trên để bắt đầu.
        </Card>
      ) : (
        visibleTracks.map((ch, idx) => {
          const lessonIdsInTrack = new Set(lessons.filter((l) => l.chapter_id === ch.id).map((l) => l.id));
          const allTopicsInTrack = topics
            .filter((t) => t.lesson_id && lessonIdsInTrack.has(t.lesson_id))
            .sort((a, b) => a.sort_order - b.sort_order);

          const filteredTopics = qLower
            ? allTopicsInTrack.filter((tp) => {
                if (tp.title.toLocaleLowerCase('vi').includes(qLower)) return true;
                return videos.some(
                  (v) => v.topic_id === tp.id && v.title.toLocaleLowerCase('vi').includes(qLower)
                );
              })
            : allTopicsInTrack;

          const videosCountInTrack = videos.filter((v) =>
            allTopicsInTrack.some((t) => t.id === v.topic_id)
          ).length;

          const draft = trackDrafts[ch.id] || { topicTitle: '', url: '' };
          const isBusy = busyTrackId === ch.id;
          const accentBorder =
            idx % 2 === 0
              ? 'border-2 border-t-4 border-teal-200/90 border-t-teal-600 dark:border-teal-800/70 dark:border-t-teal-400'
              : 'border-2 border-t-4 border-purple-200/90 border-t-purple-600 dark:border-purple-800/70 dark:border-t-purple-400';

          return (
            <Card key={ch.id} className={`shadow-sm dark:bg-[#0B2223] ${accentBorder}`}>
              <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2 pb-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex h-7 w-7 items-center justify-center rounded-lg text-xs font-extrabold text-white ${
                      idx % 2 === 0 ? 'bg-teal-600' : 'bg-purple-600'
                    }`}
                  >
                    {idx + 1}
                  </span>
                  <div>
                    <CardTitle className="text-base font-extrabold text-slate-900 dark:text-white">
                      {ch.title}
                    </CardTitle>
                    <p className="text-[11px] text-slate-500">
                      {allTopicsInTrack.length} chủ đề • {videosCountInTrack} video gắn link
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="h-7 px-2 text-xs"
                    onClick={() => onOpenNodeModal('chapter', ch)}
                  >
                    <Pencil className="mr-1 h-3 w-3" /> Đổi tên nhóm
                  </Button>
                  {trackChapters.length > 1 && (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      title="Xóa nhóm này"
                      className="h-7 border-rose-200 px-2 text-xs text-rose-600 hover:bg-rose-50"
                      onClick={async () => {
                        if (
                          !confirm(
                            `Xóa nhóm "${ch.title}" cùng ${allTopicsInTrack.length} chủ đề và ${videosCountInTrack} video bên trong?`
                          )
                        ) {
                          return;
                        }
                        await apiRequest('/api/admin/node/delete', 'POST', {
                          level: 'chapter',
                          id: ch.id,
                          permanent: true,
                          confirmed: true,
                        });
                        if (selectedTrackId === ch.id) setSelectedTrackId('all');
                        notify(`Đã xóa nhóm "${ch.title}".`);
                        await onReload();
                      }}
                    >
                      <X className="h-3.5 w-3.5" />
                    </Button>
                  )}
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Inline Quick Add: Topic Name + Video Link */}
                <div className="rounded-2xl border-2 border-dashed border-teal-200 bg-teal-50/40 p-3.5 dark:border-teal-800 dark:bg-teal-950/25">
                  <div className="grid gap-2.5 md:grid-cols-[1.1fr_1.3fr_auto] md:items-end">
                    <div>
                      <Label className="text-xs font-bold text-slate-700 dark:text-slate-200">
                        Tên chủ đề trong &ldquo;{ch.title}&rdquo; *
                      </Label>
                      <Input
                        value={draft.topicTitle}
                        onChange={(e) =>
                          setTrackDrafts((prev) => ({
                            ...prev,
                            [ch.id]: { ...draft, topicTitle: e.target.value },
                          }))
                        }
                        placeholder={
                          idx === 0
                            ? 'VD: Chuyên đề 1. Căn thức bậc hai & Hằng đẳng thức'
                            : 'VD: Dạng 1. Rút gọn biểu thức thi vào 10'
                        }
                        className="mt-1 h-9 bg-white text-xs dark:bg-[#071314]"
                      />
                    </div>
                    <div>
                      <Label className="text-xs font-bold text-slate-700 dark:text-slate-200">
                        Link video (YouTube hoặc Google Drive)
                      </Label>
                      <Input
                        value={draft.url}
                        onChange={(e) =>
                          setTrackDrafts((prev) => ({
                            ...prev,
                            [ch.id]: { ...draft, url: e.target.value },
                          }))
                        }
                        placeholder="https://youtu.be/... hoặc https://drive.google.com/file/d/..."
                        className="mt-1 h-9 bg-white text-xs dark:bg-[#071314]"
                      />
                    </div>
                    <Button
                      type="button"
                      disabled={isBusy || !draft.topicTitle.trim()}
                      onClick={() => void handleQuickAddTopicAndLink(ch)}
                      className="h-9 bg-teal-600 px-4 text-xs font-extrabold text-white hover:bg-teal-700"
                    >
                      {isBusy ? (
                        <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <Plus className="mr-1.5 h-3.5 w-3.5" />
                      )}
                      {draft.url.trim() ? 'Thêm chủ đề & Link' : 'Thêm chủ đề'}
                    </Button>
                  </div>
                </div>

                {/* Topic + Link Rows */}
                {filteredTopics.length === 0 ? (
                  <div className="rounded-xl border border-dashed py-6 text-center text-xs text-slate-500">
                    {allTopicsInTrack.length === 0
                      ? `Chưa có chủ đề nào trong "${ch.title}". Thầy nhập Tên chủ đề + Link ở khung phía trên để thêm ngay.`
                      : 'Không tìm thấy chủ đề nào khớp từ khóa tìm kiếm.'}
                  </div>
                ) : (
                  <div className="space-y-2">
                    {filteredTopics.map((tp, tIdx) => {
                      const tpVideos = videos
                        .filter((v) => v.topic_id === tp.id)
                        .sort((a, b) => a.sort_order - b.sort_order);
                      const isAddingHere = addingToTopicId === tp.id;

                      return (
                        <div
                          key={tp.id}
                          className="rounded-xl border border-[#DCE7E5] bg-white p-3 transition hover:border-teal-300 dark:border-[#163838] dark:bg-[#071314]"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex min-w-0 items-center gap-2">
                              <span className="inline-flex h-6 min-w-[26px] items-center justify-center rounded-md bg-teal-50 px-1.5 font-mono text-[11px] font-bold text-teal-700 dark:bg-teal-950 dark:text-teal-300">
                                #{tIdx + 1}
                              </span>
                              <span className="font-bold text-sm text-slate-900 dark:text-white">
                                {tp.title}
                              </span>
                              {tp.status !== 'published' && (
                                <Badge variant="secondary" className="text-[10px]">
                                  Đang ẩn
                                </Badge>
                              )}
                            </div>

                            <div className="flex flex-wrap items-center gap-1">
                              <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                className="h-7 px-2 text-[11px] text-teal-700 hover:bg-teal-50"
                                onClick={() => setAddingToTopicId(isAddingHere ? '' : tp.id)}
                              >
                                <Plus className="mr-1 h-3 w-3" /> Thêm link
                              </Button>
                              <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                className="h-7 px-2 text-[11px]"
                                onClick={() => onOpenNodeModal('topic', tp)}
                              >
                                <Pencil className="mr-1 h-3 w-3" /> Sửa tên
                              </Button>
                              <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                title={`Xóa chủ đề "${tp.title}"`}
                                className="h-7 border-rose-200 px-2 text-[11px] text-rose-600 hover:bg-rose-50"
                                onClick={async () => {
                                  if (
                                    !confirm(
                                      `Xóa vĩnh viễn chủ đề "${tp.title}" và ${tpVideos.length} video bên trong?`
                                    )
                                  ) {
                                    return;
                                  }
                                  await apiRequest('/api/admin/node/delete', 'POST', {
                                    level: 'topic',
                                    id: tp.id,
                                    permanent: true,
                                    confirmed: true,
                                  });
                                  notify(`Đã xóa chủ đề "${tp.title}".`);
                                  await onReload();
                                }}
                              >
                                <X className="h-3.5 w-3.5" />
                              </Button>
                            </div>
                          </div>

                          {/* Existing Links / Videos under this Topic */}
                          {tpVideos.length > 0 && (
                            <div className="mt-2.5 space-y-1.5 border-t border-slate-100 pt-2 dark:border-slate-800">
                              {tpVideos.map((v) => {
                                const linkMeta = getLinkMeta(v.drive_file_id);
                                const isPub = v.status === 'published';
                                return (
                                  <div
                                    key={v.id}
                                    className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-[#F4F7F6]/80 px-2.5 py-2 text-xs dark:bg-[#0B2223]"
                                  >
                                    <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
                                      {linkMeta.isYt ? (
                                        <Badge className="bg-rose-100 text-[10px] text-rose-700 hover:bg-rose-100">
                                          YouTube
                                        </Badge>
                                      ) : (
                                        <Badge className="bg-sky-100 text-[10px] text-sky-700 hover:bg-sky-100">
                                          Drive
                                        </Badge>
                                      )}
                                      <Video className="h-3.5 w-3.5 shrink-0 text-teal-600" />
                                      <span className="font-semibold text-slate-800 dark:text-slate-100">
                                        {v.title}
                                      </span>
                                      <a
                                        href={linkMeta.externalUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex max-w-[230px] items-center gap-1 truncate font-mono text-[11px] text-teal-700 hover:underline dark:text-teal-300"
                                        title={linkMeta.externalUrl}
                                      >
                                        <Link2 className="h-3 w-3 shrink-0" />
                                        {linkMeta.shortLabel}
                                      </a>
                                      <Badge
                                        variant={isPub ? 'default' : 'secondary'}
                                        className={`text-[10px] ${isPub ? 'bg-emerald-600' : ''}`}
                                      >
                                        {isPub ? 'Xuất bản' : 'Đang ẩn'}
                                      </Badge>
                                    </div>

                                    <div className="flex flex-wrap items-center gap-1">
                                      <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        className="h-6 px-2 text-[11px] text-amber-700"
                                        onClick={() => onPreviewVideo(v.title, v.drive_file_id)}
                                      >
                                        <Play className="mr-1 h-2.5 w-2.5" /> Xem
                                      </Button>
                                      <a href={linkMeta.externalUrl} target="_blank" rel="noopener noreferrer">
                                        <Button type="button" variant="outline" size="sm" className="h-6 px-2 text-[11px]">
                                          <ExternalLink className="mr-1 h-2.5 w-2.5" /> Mở link
                                        </Button>
                                      </a>
                                      <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        className="h-6 px-2 text-[11px]"
                                        onClick={() => {
                                          navigator.clipboard?.writeText(linkMeta.externalUrl);
                                          notify('Đã chép link video!');
                                        }}
                                      >
                                        <Copy className="h-2.5 w-2.5" />
                                      </Button>
                                      <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        className="h-6 px-2 text-[11px]"
                                        onClick={() => onEditVideo(v.id, v.title, linkMeta.externalUrl)}
                                      >
                                        Đổi link
                                      </Button>
                                      <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        className="h-6 px-2 text-[11px]"
                                        onClick={async () => {
                                          await apiRequest('/api/admin/video/publish', 'POST', {
                                            videoId: v.id,
                                            status: isPub ? 'hidden' : 'published',
                                            confirmedShareWarning: !isPub ? true : undefined,
                                          });
                                          await onReload();
                                        }}
                                      >
                                        {isPub ? <EyeOff className="mr-1 h-2.5 w-2.5" /> : <Eye className="mr-1 h-2.5 w-2.5" />}
                                        {isPub ? 'Ẩn' : 'Hiện'}
                                      </Button>
                                      <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        className="h-6 px-2 text-[11px] text-rose-600 hover:bg-rose-50"
                                        onClick={async () => {
                                          if (!confirm(`Xóa video "${v.title}" khỏi chủ đề này?`)) return;
                                          await apiRequest('/api/admin/node/delete', 'POST', {
                                            level: 'video',
                                            id: v.id,
                                            permanent: true,
                                            confirmed: true,
                                          });
                                          notify('Đã xóa video.');
                                          await onReload();
                                        }}
                                      >
                                        <Trash2 className="h-2.5 w-2.5" />
                                      </Button>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          )}

                          {/* Quick inline attach link if no videos OR "+ Thêm link" clicked */}
                          {(tpVideos.length === 0 || isAddingHere) && (
                            <div className="mt-2 flex flex-wrap items-center gap-2 border-t border-dashed border-slate-200 pt-2 dark:border-slate-800">
                              <Input
                                value={topicLinkDrafts[tp.id] || ''}
                                onChange={(e) =>
                                  setTopicLinkDrafts((prev) => ({ ...prev, [tp.id]: e.target.value }))
                                }
                                placeholder="Dán link YouTube hoặc Google Drive cho chủ đề này..."
                                className="h-8 min-w-[220px] flex-1 bg-[#F4F7F6] text-xs dark:bg-[#0B2223]"
                              />
                              <Button
                                type="button"
                                size="sm"
                                disabled={busyTopicId === tp.id || !(topicLinkDrafts[tp.id] || '').trim()}
                                onClick={() => void handleAttachLinkToTopic(tp)}
                                className="h-8 bg-teal-600 text-xs font-bold text-white hover:bg-teal-700"
                              >
                                <Check className="mr-1 h-3.5 w-3.5" /> Lưu link
                              </Button>
                              {isAddingHere && (
                                <Button
                                  type="button"
                                  size="sm"
                                  variant="ghost"
                                  onClick={() => setAddingToTopicId('')}
                                  className="h-8 text-xs"
                                >
                                  Đóng
                                </Button>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })
      )}
    </div>
  );
}
