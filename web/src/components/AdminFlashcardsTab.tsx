import { useEffect, useMemo, useState } from 'react';
import { Layers, Pencil, Plus, Trash2 } from 'lucide-react';
import {
  apiRequest,
  type AdminNode,
  type ChapterFlashcard,
} from '@/lib/api';
import { RichMathText } from '@/components/MathText';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

export function AdminFlashcardsTab({
  courses,
  chapters,
  flashcards,
  onReload,
  notify,
}: {
  courses: AdminNode[];
  chapters: AdminNode[];
  flashcards: ChapterFlashcard[];
  onReload: () => Promise<void>;
  notify: (msg: string) => void;
}) {
  const [selectedCourseId, setSelectedCourseId] = useState<string>(() => {
    const firstWithCard = chapters.find((ch) => flashcards.some((fc) => fc.chapter_id === ch.id));
    return firstWithCard?.course_id || courses[0]?.id || '';
  });

  const chaptersInCourse = useMemo(
    () => chapters.filter((ch) => ch.course_id === selectedCourseId),
    [chapters, selectedCourseId]
  );

  const [selectedChapterId, setSelectedChapterId] = useState<string>(() => {
    const firstWithCard = chapters.find(
      (ch) => ch.course_id === (courses[0]?.id || '') && flashcards.some((fc) => fc.chapter_id === ch.id)
    );
    return firstWithCard?.id || chapters.find((ch) => ch.course_id === (courses[0]?.id || ''))?.id || '';
  });

  useEffect(() => {
    if (!courses.some((c) => c.id === selectedCourseId) && courses.length > 0) {
      setSelectedCourseId(courses[0].id);
    }
  }, [courses, selectedCourseId]);

  useEffect(() => {
    if (!chaptersInCourse.some((ch) => ch.id === selectedChapterId)) {
      const withCards = chaptersInCourse.find((ch) => flashcards.some((fc) => fc.chapter_id === ch.id));
      setSelectedChapterId(withCards?.id || chaptersInCourse[0]?.id || '');
    }
  }, [chaptersInCourse, selectedChapterId, flashcards]);

  const [cardA, setCardA] = useState('');
  const [cardB, setCardB] = useState('');
  const [savingNew, setSavingNew] = useState(false);

  const [editModal, setEditModal] = useState<{
    open: boolean;
    id: string;
    cardA: string;
    cardB: string;
    busy: boolean;
  } | null>(null);

  const countsByCourse = useMemo(() => {
    const chToCourse = new Map<string, string>();
    for (const ch of chapters) {
      if (ch.course_id) chToCourse.set(ch.id, ch.course_id);
    }
    const map: Record<string, number> = {};
    for (const fc of flashcards) {
      const cid = chToCourse.get(fc.chapter_id);
      if (cid) map[cid] = (map[cid] || 0) + 1;
    }
    return map;
  }, [chapters, flashcards]);

  const countsByChapter = useMemo(() => {
    const map: Record<string, number> = {};
    for (const fc of flashcards) {
      map[fc.chapter_id] = (map[fc.chapter_id] || 0) + 1;
    }
    return map;
  }, [flashcards]);

  const currentChapterCards = useMemo(
    () => flashcards.filter((fc) => fc.chapter_id === selectedChapterId),
    [flashcards, selectedChapterId]
  );

  const currentChapter = chaptersInCourse.find((ch) => ch.id === selectedChapterId);

  async function handleAddCard() {
    if (!selectedChapterId || !cardA.trim() || !cardB.trim()) return;
    setSavingNew(true);
    try {
      await apiRequest('/api/admin/flashcards/save', 'POST', {
        chapterId: selectedChapterId,
        cardA: cardA.trim(),
        cardB: cardB.trim(),
      });
      setCardA('');
      setCardB('');
      notify('Đã thêm cặp thẻ ghép cặp lý thuyết!');
      await onReload();
    } catch (err) {
      notify(`Lỗi thêm thẻ: ${err instanceof Error ? err.message : 'Không rõ'}`);
    } finally {
      setSavingNew(false);
    }
  }

  return (
    <div className="space-y-4">
      <Card className="border-2 border-emerald-300/80 bg-white shadow-sm dark:border-emerald-800/70 dark:bg-[#0B2223]">
        <CardHeader className="border-b border-emerald-200/70 bg-emerald-50/50 pb-3 dark:border-emerald-900/60 dark:bg-emerald-950/25">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <CardTitle className="flex items-center gap-2 text-base font-extrabold text-teal-950 dark:text-teal-200">
                <Layers className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                Quản lý Ghép cặp Lý thuyết (Thẻ lật &amp; Nối ô theo Chương)
              </CardTitle>
              <p className="mt-1 text-xs font-medium text-slate-600 dark:text-slate-300">
                Tổng kho hiện có <strong>{flashcards.length}</strong> cặp thẻ lý thuyết dùng cho trò chơi Thẻ lật, Nối ô
                2 bên, Đúng/Sai và Đấu trường Lý thuyết chương của học sinh. Hỗ trợ công thức Toán <code>$...$</code>.
              </p>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-4 pt-4">
          {/* Course pills */}
          <div className="flex flex-wrap gap-1.5">
            {courses.map((c) => {
              const active = c.id === selectedCourseId;
              const cnt = countsByCourse[c.id] || 0;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelectedCourseId(c.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full border-2 px-3.5 py-1.5 text-xs font-bold transition ${
                    active
                      ? 'border-teal-600 bg-teal-600 text-white shadow-xs'
                      : 'border-slate-200 bg-[#F4F7F6] text-slate-700 hover:border-teal-300 hover:bg-teal-50 hover:text-teal-700 dark:border-slate-700 dark:bg-[#071314] dark:text-slate-200'
                  }`}
                >
                  <span>{c.title}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[11px] tabular-nums ${
                      active ? 'bg-white/20 text-white' : 'bg-white text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    {cnt}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Chapter selector */}
          <div className="grid gap-3 rounded-2xl border-2 border-slate-200/90 bg-[#F4F7F6]/70 p-3 sm:grid-cols-[1fr_auto] sm:items-center dark:border-[#163838] dark:bg-[#071314]">
            <div>
              <Label htmlFor="fcChapterSelect" className="mb-1 block text-[11px] font-extrabold uppercase text-slate-600 dark:text-slate-300">
                Chọn Chương ({chaptersInCourse.length} chương)
              </Label>
              <select
                id="fcChapterSelect"
                value={selectedChapterId}
                onChange={(e) => setSelectedChapterId(e.target.value)}
                className="w-full rounded-xl border-2 border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-900 focus:border-teal-500 dark:border-[#163838] dark:bg-[#0B2223] dark:text-slate-100"
              >
                {chaptersInCourse.length === 0 ? (
                  <option value="">Lớp này chưa có Chương</option>
                ) : (
                  chaptersInCourse.map((ch) => (
                    <option key={ch.id} value={ch.id}>
                      {ch.title} ({countsByChapter[ch.id] || 0} cặp thẻ)
                    </option>
                  ))
                )}
              </select>
            </div>
            <Badge variant="outline" className="h-fit px-3 py-1.5 text-xs font-bold text-teal-700 dark:text-teal-300">
              {currentChapter ? `${currentChapterCards.length} cặp thẻ trong chương này` : 'Chưa chọn chương'}
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Add new card form + preview */}
      {selectedChapterId && (
        <Card className="border-2 border-dashed border-teal-400 bg-teal-50/40 shadow-sm dark:border-teal-700 dark:bg-teal-950/25">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-bold text-teal-900 dark:text-teal-200">
              + Thêm cặp thẻ mới vào: {currentChapter?.title}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid gap-3 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
              <div>
                <Label className="text-xs font-semibold">Mặt A (Khái niệm / Định lí / Vế trái)</Label>
                <Input
                  className="mt-1 bg-white text-xs dark:bg-[#071314]"
                  placeholder="VD: Bình phương của một tổng: $(A+B)^2$"
                  value={cardA}
                  onChange={(e) => setCardA(e.target.value)}
                />
              </div>
              <div>
                <Label className="text-xs font-semibold">Mặt B (Công thức / Kết quả / Vế phải)</Label>
                <Input
                  className="mt-1 bg-white text-xs dark:bg-[#071314]"
                  placeholder="VD: $A^2 + 2AB + B^2$"
                  value={cardB}
                  onChange={(e) => setCardB(e.target.value)}
                />
              </div>
              <Button
                size="sm"
                className="h-9 bg-teal-600 text-xs font-bold text-white hover:bg-teal-700"
                disabled={savingNew || !cardA.trim() || !cardB.trim()}
                onClick={() => void handleAddCard()}
              >
                <Plus className="mr-1 h-3.5 w-3.5" /> Thêm cặp thẻ
              </Button>
            </div>

            {(cardA.trim() || cardB.trim()) && (
              <div className="grid gap-2 rounded-xl border border-teal-200 bg-white/90 p-2.5 text-xs sm:grid-cols-2 dark:border-teal-800 dark:bg-[#071314]">
                <div>
                  <span className="font-semibold text-slate-500">Xem trước Mặt A: </span>
                  <RichMathText text={cardA} className="inline font-semibold text-slate-900 dark:text-white" />
                </div>
                <div>
                  <span className="font-semibold text-slate-500">Xem trước Mặt B: </span>
                  <RichMathText text={cardB} className="inline font-bold text-teal-700 dark:text-teal-300" />
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Cards Grid */}
      <Card className="border-2 border-slate-200/90 bg-white shadow-sm dark:border-[#163838] dark:bg-[#0B2223]">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-extrabold text-slate-900 dark:text-white">
            Danh sách Cặp thẻ Ghép cặp ({currentChapterCards.length} cặp)
          </CardTitle>
        </CardHeader>
        <CardContent>
          {currentChapterCards.length === 0 ? (
            <p className="py-8 text-center text-xs font-medium text-slate-500 dark:text-slate-400">
              Chương này chưa có cặp thẻ lý thuyết nào. Thầy có thể thêm nhanh ở khung phía trên.
            </p>
          ) : (
            <div className="grid gap-2.5 sm:grid-cols-2">
              {currentChapterCards.map((fc, i) => (
                <div
                  key={fc.id}
                  className="flex items-center justify-between gap-2 rounded-2xl border-2 border-slate-200/90 bg-white p-3 text-xs shadow-xs transition hover:border-teal-300 dark:border-[#173B3B] dark:bg-[#071314] dark:hover:border-teal-700"
                >
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="font-semibold text-slate-900 dark:text-slate-100">
                      <span className="mr-1.5 font-mono text-[10px] text-slate-400">#{i + 1}</span>
                      <RichMathText text={fc.card_a} className="inline" />
                    </div>
                    <div className="font-bold text-teal-700 dark:text-teal-300">
                      &rarr; <RichMathText text={fc.card_b} className="inline" />
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-1">
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-7 border-2 border-sky-300 px-2 text-xs font-bold text-sky-700 hover:bg-sky-50 dark:border-sky-700 dark:text-sky-300 dark:hover:bg-sky-950/60"
                      onClick={() =>
                        setEditModal({
                          open: true,
                          id: fc.id,
                          cardA: fc.card_a,
                          cardB: fc.card_b,
                          busy: false,
                        })
                      }
                    >
                      <Pencil className="mr-1 h-3 w-3" /> Sửa
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-7 border-2 border-rose-300 px-2 text-rose-600 hover:bg-rose-50 dark:border-rose-700 dark:text-rose-300 dark:hover:bg-rose-950/60"
                      onClick={async () => {
                        if (!confirm('Xóa vĩnh viễn cặp thẻ lý thuyết này?')) return;
                        await apiRequest('/api/admin/flashcards/delete', 'POST', { id: fc.id });
                        notify('Đã xóa cặp thẻ.');
                        await onReload();
                      }}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Edit Flashcard Modal */}
      {editModal && (
        <Dialog open={editModal.open} onOpenChange={(o) => !o && setEditModal(null)}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Chỉnh sửa cặp thẻ Ghép cặp Lý thuyết</DialogTitle>
            </DialogHeader>
            <div className="space-y-3 py-2">
              <div>
                <Label className="text-xs">Mặt A (Khái niệm / Vế trái)</Label>
                <Input
                  className="mt-1 text-sm"
                  value={editModal.cardA}
                  onChange={(e) => setEditModal((m) => (m ? { ...m, cardA: e.target.value } : null))}
                />
                {editModal.cardA && (
                  <div className="mt-1 rounded bg-slate-50 p-1.5 text-xs dark:bg-slate-900">
                    <RichMathText text={editModal.cardA} />
                  </div>
                )}
              </div>
              <div>
                <Label className="text-xs">Mặt B (Công thức / Đáp án)</Label>
                <Input
                  className="mt-1 text-sm"
                  value={editModal.cardB}
                  onChange={(e) => setEditModal((m) => (m ? { ...m, cardB: e.target.value } : null))}
                />
                {editModal.cardB && (
                  <div className="mt-1 rounded bg-slate-50 p-1.5 text-xs dark:bg-slate-900">
                    <RichMathText text={editModal.cardB} />
                  </div>
                )}
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setEditModal(null)}>
                Hủy
              </Button>
              <Button
                className="bg-teal-600 text-white hover:bg-teal-700"
                disabled={editModal.busy || !editModal.cardA.trim() || !editModal.cardB.trim()}
                onClick={async () => {
                  setEditModal((m) => (m ? { ...m, busy: true } : null));
                  try {
                    await apiRequest('/api/admin/flashcards/save', 'POST', {
                      id: editModal.id,
                      chapterId: selectedChapterId,
                      cardA: editModal.cardA.trim(),
                      cardB: editModal.cardB.trim(),
                    });
                    notify('Đã cập nhật cặp thẻ lý thuyết!');
                    setEditModal(null);
                    await onReload();
                  } catch (err) {
                    notify(`Lỗi: ${err instanceof Error ? err.message : 'Không rõ'}`);
                    setEditModal((m) => (m ? { ...m, busy: false } : null));
                  }
                }}
              >
                {editModal.busy ? 'Đang lưu...' : 'Lưu thay đổi'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
