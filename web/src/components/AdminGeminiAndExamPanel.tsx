import { useCallback, useEffect, useState } from 'react';
import {
  Bot,
  Camera,
  Check,
  Copy,
  FileText,
  Loader2,
  Plus,
  RefreshCw,
  RotateCw,
  Sparkles,
  Trash2,
  Upload,
  X,
  ZoomIn,
} from 'lucide-react';
import { apiRequest, compressImageToDataUrl } from '@/lib/api';

async function readExamOrAnswerFile(file: File): Promise<{ name: string; mime: string; data: string }> {
  if (file.type.startsWith('image/')) {
    const compressed = await compressImageToDataUrl(file, 1400, 0.78);
    return { name: file.name, mime: 'image/webp', data: compressed };
  }
  if (file.size > 1.8 * 1024 * 1024) {
    throw new Error('File PDF/Word tối đa 1.8MB. Với file lớn hơn, hãy dán link Google Drive.');
  }
  const data = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Không thể đọc tệp đã chọn.'));
    reader.readAsDataURL(file);
  });
  return { name: file.name, mime: file.type || 'application/pdf', data };
}

async function rotateImageDataUrl90(dataUrl: string): Promise<string> {
  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const el = new Image();
    el.onload = () => resolve(el);
    el.onerror = () => reject(new Error('Không thể xoay ảnh.'));
    el.src = dataUrl;
  });
  const canvas = document.createElement('canvas');
  canvas.width = img.height;
  canvas.height = img.width;
  const ctx = canvas.getContext('2d');
  if (!ctx) return dataUrl;
  ctx.translate(canvas.width / 2, canvas.height / 2);
  ctx.rotate(Math.PI / 2);
  ctx.drawImage(img, -img.width / 2, -img.height / 2);
  return canvas.toDataURL('image/jpeg', 0.85);
}

async function apiMutate<T = any>(
  path: string,
  method: 'PATCH' | 'DELETE',
  body?: unknown
): Promise<T> {
  const res = await fetch(path, {
    method,
    credentials: 'same-origin',
    headers: body !== undefined ? { 'Content-Type': 'application/json' } : undefined,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({ ok: false, error: `Lỗi HTTP ${res.status}` }));
  if (!res.ok || data.ok === false) {
    throw new Error(data.error || data.message || data.code || `Yêu cầu thất bại (${res.status})`);
  }
  return data as T;
}
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface MaskedGeminiKey {
  id: string;
  key_mask: string;
  enabled: number;
  priority: number;
  usage_count: number;
  error_count: number;
  last_status: string | null;
  last_error: string | null;
}

export function AdminGeminiKeysPanel({ notify }: { notify: (msg: string) => void }) {
  const [loading, setLoading] = useState(true);
  const [keys, setKeys] = useState<MaskedGeminiKey[]>([]);
  const [activeModel, setActiveModel] = useState('gemini-2.5-flash');
  const [availableModels, setAvailableModels] = useState<string[]>(['gemini-2.5-flash']);
  const [keysInput, setKeysInput] = useState('');
  const [busy, setBusy] = useState(false);

  const loadConfig = useCallback(async () => {
    setLoading(true);
    try {
      const res = await apiRequest<{
        ok: true;
        keys: MaskedGeminiKey[];
        activeModel: string;
        availableModels: string[];
      }>('/api/admin/ai/config', 'GET');
      setKeys(res.keys || []);
      if (res.activeModel) setActiveModel(res.activeModel);
      if (Array.isArray(res.availableModels) && res.availableModels.length > 0) {
        setAvailableModels(res.availableModels);
      }
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Không tải được cấu hình Gemini.');
    } finally {
      setLoading(false);
    }
  }, [notify]);

  useEffect(() => {
    void loadConfig();
  }, [loadConfig]);

  async function handleAddKeys() {
    if (!keysInput.trim()) return;
    setBusy(true);
    try {
      const res = await apiRequest<{ ok: true; added?: number }>('/api/admin/ai/keys', 'POST', {
        keysText: keysInput,
      });
      setKeysInput('');
      notify(`Đã thêm ${res.added ?? 'các'} Gemini API key mới (đã che mặt nạ an toàn).`);
      await loadConfig();
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Lỗi khi thêm key Gemini.');
    } finally {
      setBusy(false);
    }
  }

  async function handleToggleKey(k: MaskedGeminiKey) {
    try {
      await apiMutate(`/api/admin/ai/keys/${encodeURIComponent(k.id)}`, 'PATCH', {
        enabled: !k.enabled,
      });
      await loadConfig();
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Không thể đổi trạng thái key.');
    }
  }

  async function handleDeleteKey(id: string) {
    if (!window.confirm('Xóa Gemini key này khỏi danh sách xoay vòng?')) return;
    try {
      await apiMutate(`/api/admin/ai/keys/${encodeURIComponent(id)}`, 'DELETE');
      notify('Đã xóa key Gemini.');
      await loadConfig();
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Lỗi khi xóa key.');
    }
  }

  async function handleRefreshModels() {
    setBusy(true);
    try {
      const res = await apiRequest<{ ok: true; models: string[] }>(
        '/api/admin/ai/models/refresh',
        'POST',
        {}
      );
      if (Array.isArray(res.models) && res.models.length > 0) {
        setAvailableModels(res.models);
      }
      notify(`Đã đồng bộ ${res.models?.length || 0} mô hình Gemini mới nhất từ Google.`);
      await loadConfig();
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Không thể cập nhật danh sách mô hình.');
    } finally {
      setBusy(false);
    }
  }

  async function handleSelectModel() {
    setBusy(true);
    try {
      await apiRequest('/api/admin/ai/models/select', 'POST', { model: activeModel });
      notify(`Đã lưu mô hình Gemini mặc định: ${activeModel}`);
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Lỗi khi lưu mô hình.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-5">
      <div className="teal-glass-card space-y-4 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display flex items-center gap-2 text-lg font-extrabold text-foreground">
              <Bot className="h-5 w-5 text-primary" /> Hệ thống Xoay vòng API Key &amp; Mô hình Gemini
            </h2>
            <p className="text-xs text-muted-foreground">
              Mọi key đều được lưu bảo mật trên Cloudflare D1 và chỉ hiển thị dạng mặt nạ (AIza...xxxx).
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            disabled={busy}
            onClick={() => void handleRefreshModels()}
            className="font-bold"
          >
            <RefreshCw className={cn('mr-1.5 h-4 w-4', busy && 'animate-spin')} />
            🔄 Cập nhật mô hình mới nhất
          </Button>
        </div>

        {/* Model Selector */}
        <div className="flex flex-wrap items-end gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-700 dark:bg-slate-900/50">
          <div className="min-w-[240px] flex-1 space-y-1.5">
            <Label className="text-xs font-extrabold">Mô hình Gemini đang dùng để Tách đề &amp; Chấm bài</Label>
            <select
              value={activeModel}
              onChange={(e) => setActiveModel(e.target.value)}
              className="h-10 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm font-bold text-foreground dark:border-slate-700 dark:bg-slate-900"
            >
              {availableModels.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>
          <Button disabled={busy} onClick={() => void handleSelectModel()} className="btn-teal-primary h-10 font-bold">
            <Check className="mr-1.5 h-4 w-4" /> Lưu mô hình
          </Button>
        </div>

        {/* Paste Multiple Keys */}
        <div className="space-y-2">
          <Label className="text-xs font-extrabold">Thêm nhiều Gemini API Key (mỗi dòng 1 key)</Label>
          <textarea
            rows={3}
            value={keysInput}
            onChange={(e) => setKeysInput(e.target.value)}
            placeholder="Dán các API key mới vào đây (mỗi dòng 1 key)..."
            className="w-full rounded-xl border border-slate-300 bg-white p-3 font-mono text-xs text-foreground dark:border-slate-700 dark:bg-slate-900"
          />
          <Button disabled={busy || !keysInput.trim()} onClick={() => void handleAddKeys()} className="btn-amber-contrast font-bold">
            <Plus className="mr-1.5 h-4 w-4" /> Thêm Key vào vòng xoay
          </Button>
        </div>
      </div>

      {/* Key List */}
      <div className="teal-glass-card overflow-hidden p-5">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="font-display text-sm font-extrabold text-foreground">
            Danh sách Key Xoay vòng ({keys.length} key)
          </h3>
        </div>
        {loading ? (
          <div className="py-8 text-center text-xs font-bold text-muted-foreground">
            <Loader2 className="mr-2 inline h-4 w-4 animate-spin" /> Đang tải danh sách key...
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2 lg:grid-cols-3">
            {keys.map((k) => (
              <div
                key={k.id}
                className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/80 p-3 dark:border-slate-700 dark:bg-slate-900/60"
              >
                <div className="min-w-0">
                  <div className="font-mono text-xs font-black text-foreground">{k.key_mask}</div>
                  <div className="mt-1 flex flex-wrap gap-1.5 text-[10px] font-bold text-muted-foreground">
                    <span>Dùng: {k.usage_count}</span>
                    <span>• Lỗi: {k.error_count}</span>
                    {k.last_status && <span>• {k.last_status}</span>}
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => void handleToggleKey(k)}
                    className={cn(
                      'h-7 px-2 text-[11px] font-bold',
                      k.enabled ? 'border-emerald-400 text-emerald-700' : 'border-slate-300 text-slate-500'
                    )}
                  >
                    {k.enabled ? 'Bật' : 'Tắt'}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => void handleDeleteKey(k.id)}
                    className="h-7 px-2 text-rose-600 hover:bg-rose-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export interface AdminCourseOption {
  id: string;
  title: string;
  sort_order?: number;
  status?: string;
}

interface AdminExamRecord {
  id: string;
  title: string;
  grade: number | string;
  courseId?: string;
  course_id?: string;
  courseTitle?: string;
  duration_min?: number;
  durationMinutes?: number;
  duration_minutes?: number;
  open_at?: string | null;
  close_at?: string | null;
  mcq_max_score?: number;
  essay_max_score?: number;
  totalMcqPoints?: number;
  total_mcq_points?: number;
  totalEssayPoints?: number;
  total_essay_points?: number;
  status: string;
  examMode?: 'self_practice' | 'teacher_graded';
  exam_mode?: 'self_practice' | 'teacher_graded';
  hasExamFile?: boolean;
  examFileName?: string | null;
  hasAnswerFile?: boolean;
  answerFileName?: string | null;
  questions?: Array<{ id: string; type: 'mcq' | 'essay'; prompt: string; options?: string[]; correctIndex?: number; points?: number }>;
}

interface AdminSubmissionRecord {
  id: string;
  student_id: string;
  student_code?: string;
  student_name?: string;
  mcq_score: number;
  essay_score: number | null;
  total_score: number | null;
  essay_text?: string | null;
  essay_images?: string[];
  ai_suggested_score?: number | null;
  ai_feedback?: string | null;
  teacher_feedback?: string | null;
  submitted_at?: string;
}

export function AdminAzotaExamPanel({
  notify,
  courses: externalCourses,
}: {
  notify: (msg: string) => void;
  courses?: AdminCourseOption[];
}) {
  const [exams, setExams] = useState<AdminExamRecord[]>([]);
  const [apiCourses, setApiCourses] = useState<AdminCourseOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);

  const classList =
    Array.isArray(externalCourses) && externalCourses.length > 0 ? externalCourses : apiCourses;

  // Create / Edit Exam Form
  const [title, setTitle] = useState('');
  const [selectedCourseId, setSelectedCourseId] = useState('');
  const [filterCourseId, setFilterCourseId] = useState<string>('all');
  const [grade, setGrade] = useState(9);
  const [durationMin, setDurationMin] = useState(45);
  const [openAt, setOpenAt] = useState('');
  const [closeAt, setCloseAt] = useState('');
  const [mcqMaxScore, setMcqMaxScore] = useState(7);
  const [essayMaxScore, setEssayMaxScore] = useState(3);
  const [status, setStatus] = useState<'published' | 'draft'>('published');
  const [examMode, setExamMode] = useState<'teacher_graded' | 'self_practice'>('teacher_graded');
  const [examFile, setExamFile] = useState<{ name: string; mime: string; data: string } | null>(null);
  const [examFileLink, setExamFileLink] = useState('');
  const [answerFile, setAnswerFile] = useState<{ name: string; mime: string; data: string } | null>(null);
  const [answerFileLink, setAnswerFileLink] = useState('');
  const [rawText, setRawText] = useState('');
  const [parsedQuestions, setParsedQuestions] = useState<any[]>([]);

  // Standalone AI Essay Scanner State
  const [scanStudentImages, setScanStudentImages] = useState<string[]>([]);
  const [scanAnswerImages, setScanAnswerImages] = useState<string[]>([]);
  const [scanRubricText, setScanRubricText] = useState('');
  const [scanMaxScore, setScanMaxScore] = useState(10);
  const [scanStudentName, setScanStudentName] = useState('');
  const [scanExamTitle, setScanExamTitle] = useState('');
  const [scanBusy, setScanBusy] = useState(false);
  const [scanReport, setScanReport] = useState<{ report: string; modelUsed?: string; keyMask?: string } | null>(null);
  const [zoomImageSrc, setZoomImageSrc] = useState<string | null>(null);

  // Submissions Drawer
  const [selectedExam, setSelectedExam] = useState<AdminExamRecord | null>(null);
  const [submissions, setSubmissions] = useState<AdminSubmissionRecord[]>([]);
  const [gradeInputs, setGradeInputs] = useState<Record<string, { score: string; feedback: string }>>({});

  const loadExams = useCallback(async () => {
    setLoading(true);
    try {
      const res = await apiRequest<{ ok: true; exams: AdminExamRecord[]; courses?: AdminCourseOption[] }>(
        '/api/admin/exams',
        'GET'
      );
      setExams(res.exams || []);
      if (Array.isArray(res.courses)) {
        setApiCourses(res.courses);
      }
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Không tải được danh sách đề thi.');
    } finally {
      setLoading(false);
    }
  }, [notify]);

  useEffect(() => {
    void loadExams();
  }, [loadExams]);

  useEffect(() => {
    if (!selectedCourseId && classList.length > 0) {
      const def = classList.find((c) => c.id === 'CRS_KNTT_9') || classList[0];
      if (def) setSelectedCourseId(def.id);
    }
  }, [classList, selectedCourseId]);

  async function handleParseWithAi() {
    if (!rawText.trim()) return;
    setBusy(true);
    try {
      const res = await apiRequest<{ ok: true; questions: any[] }>('/api/admin/exams/parse-ai', 'POST', {
        rawText,
        grade,
      });
      setParsedQuestions(res.questions || []);
      notify(`AI Gemini đã tách thành công ${res.questions?.length || 0} câu hỏi!`);
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Lỗi khi phân tích đề bằng AI.');
    } finally {
      setBusy(false);
    }
  }

  async function handleCreateExam() {
    if (!title.trim()) {
      notify('Vui lòng nhập tiêu đề đề thi.');
      return;
    }
    const finalExamData = examFile?.data || (examFileLink.trim().startsWith('https://') ? examFileLink.trim() : '');
    const finalAnswerData = answerFile?.data || (answerFileLink.trim().startsWith('https://') ? answerFileLink.trim() : '');
    const chosenCourse = classList.find((c) => c.id === selectedCourseId);
    const derivedGrade = chosenCourse
      ? chosenCourse.title
      : `Toán ${grade}`;
    setBusy(true);
    try {
      await apiRequest('/api/admin/exams', 'POST', {
        title: title.trim(),
        courseId: selectedCourseId || '',
        grade: derivedGrade,
        durationMinutes: durationMin,
        duration_min: durationMin,
        openAt: openAt || null,
        open_at: openAt || null,
        closeAt: closeAt || null,
        close_at: closeAt || null,
        totalMcqPoints: mcqMaxScore,
        mcq_max_score: mcqMaxScore,
        totalEssayPoints: essayMaxScore,
        essay_max_score: essayMaxScore,
        status,
        examMode,
        examFileName: examFile?.name || (finalExamData ? 'de-thi-link' : null),
        examFileMime: examFile?.mime || (finalExamData ? 'text/uri-list' : null),
        examFileData: finalExamData || null,
        answerFileName: answerFile?.name || (finalAnswerData ? 'dap-an-link' : null),
        answerFileMime: answerFile?.mime || (finalAnswerData ? 'text/uri-list' : null),
        answerFileData: finalAnswerData || null,
        questions: parsedQuestions,
      });
      setTitle('');
      setRawText('');
      setParsedQuestions([]);
      setExamFile(null);
      setExamFileLink('');
      setAnswerFile(null);
      setAnswerFileLink('');
      notify('Đã tạo đề thi Azota mới thành công!');
      await loadExams();
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Lỗi khi tạo đề thi.');
    } finally {
      setBusy(false);
    }
  }

  async function handleScanStudentImages(files: FileList | null) {
    if (!files || files.length === 0) return;
    const slice = Array.from(files).slice(0, Math.max(0, 4 - scanStudentImages.length));
    const next: string[] = [];
    for (const f of slice) {
      try {
        next.push(await compressImageToDataUrl(f, 1300, 0.78));
      } catch (err) {
        notify(err instanceof Error ? err.message : 'Không thể nén ảnh bài làm.');
      }
    }
    if (next.length > 0) setScanStudentImages((prev) => [...prev, ...next].slice(0, 4));
  }

  async function handleScanAnswerImages(files: FileList | null) {
    if (!files || files.length === 0) return;
    const slice = Array.from(files).slice(0, Math.max(0, 2 - scanAnswerImages.length));
    const next: string[] = [];
    for (const f of slice) {
      try {
        next.push(await compressImageToDataUrl(f, 1300, 0.78));
      } catch (err) {
        notify(err instanceof Error ? err.message : 'Không thể nén ảnh đáp án.');
      }
    }
    if (next.length > 0) setScanAnswerImages((prev) => [...prev, ...next].slice(0, 2));
  }

  async function handleRunEssayScanAi() {
    if (scanStudentImages.length === 0) {
      notify('Vui lòng chọn ít nhất 1 ảnh bài làm Tự luận của học sinh.');
      return;
    }
    setScanBusy(true);
    setScanReport(null);
    try {
      const res = await apiRequest<{ ok: true; report: string; modelUsed?: string; keyMask?: string }>(
        '/api/admin/ai/grade-essay-scan',
        'POST',
        {
          studentImages: scanStudentImages,
          answerImages: scanAnswerImages,
          rubricText: scanRubricText.trim() || undefined,
          maxScore: scanMaxScore || 10,
          studentName: scanStudentName.trim() || undefined,
          examTitle: scanExamTitle.trim() || undefined,
        }
      );
      setScanReport({
        report: res.report,
        modelUsed: res.modelUsed,
        keyMask: res.keyMask,
      });
      notify('AI Gemini đã quét & chấm xong bài Tự luận!');
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Quét ảnh chấm Tự luận AI thất bại.');
    } finally {
      setScanBusy(false);
    }
  }

  async function handleDeleteExam(id: string) {
    if (!window.confirm('Xóa đề thi này?')) return;
    try {
      await apiMutate(`/api/admin/exams/${encodeURIComponent(id)}`, 'DELETE');
      notify('Đã xóa đề thi.');
      await loadExams();
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Lỗi khi xóa đề thi.');
    }
  }

  async function handleOpenSubmissions(exam: AdminExamRecord) {
    setSelectedExam(exam);
    try {
      const res = await apiRequest<{ ok: true; submissions: AdminSubmissionRecord[] }>(
        `/api/admin/exams/${encodeURIComponent(exam.id)}/submissions`,
        'GET'
      );
      const list = res.submissions || [];
      setSubmissions(list);
      const map: Record<string, { score: string; feedback: string }> = {};
      for (const s of list) {
        map[s.id] = {
          score: s.essay_score !== null && s.essay_score !== undefined ? String(s.essay_score) : String(s.ai_suggested_score ?? ''),
          feedback: s.teacher_feedback || s.ai_feedback || '',
        };
      }
      setGradeInputs(map);
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Không tải được bài nộp.');
    }
  }

  async function handleAiGradeSubmission(subId: string) {
    setBusy(true);
    try {
      const res = await apiRequest<{ ok: true; suggestedScore?: number; feedback?: string }>(
        `/api/admin/submissions/${encodeURIComponent(subId)}/ai-grade`,
        'POST',
        {}
      );
      setGradeInputs((prev) => ({
        ...prev,
        [subId]: {
          score: res.suggestedScore !== undefined ? String(res.suggestedScore) : prev[subId]?.score || '',
          feedback: res.feedback || prev[subId]?.feedback || '',
        },
      }));
      notify('AI Gemini đã chấm gợi ý xong bài Tự luận!');
    } catch (err) {
      notify(err instanceof Error ? err.message : 'AI chấm tự luận thất bại.');
    } finally {
      setBusy(false);
    }
  }

  async function handleSaveGrade(subId: string) {
    const entry = gradeInputs[subId];
    if (!entry) return;
    setBusy(true);
    try {
      await apiRequest(`/api/admin/submissions/${encodeURIComponent(subId)}/grade`, 'POST', {
        essayScore: Number(entry.score || 0),
        teacherFeedback: entry.feedback || '',
      });
      notify('Đã lưu điểm Tự luận & gửi nhận xét cho học sinh!');
      if (selectedExam) await handleOpenSubmissions(selectedExam);
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Lỗi khi lưu điểm.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-5">
      {/* Create & AI Parse Form */}
      <div className="teal-glass-card space-y-4 p-5">
        <h2 className="font-display text-lg font-extrabold text-foreground">
          📝 Tạo Đề Thi Kiểu Azota &amp; Phân Tích AI Gemini
        </h2>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-1 sm:col-span-2">
            <Label className="text-xs font-bold">Tiêu đề đề thi</Label>
            <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="VD: Đề thi thử vào 10 — Đề số 02" />
          </div>
          <div className="space-y-1">
            <Label className="text-xs font-bold">Lớp học (tự động đồng bộ từ Tab Lớp học)</Label>
            <select
              value={selectedCourseId}
              onChange={(e) => {
                const cid = e.target.value;
                setSelectedCourseId(cid);
                const found = classList.find((c) => c.id === cid);
                if (found) {
                  const m = /(\d+)/.exec(found.title);
                  if (m) setGrade(Number(m[1]));
                }
              }}
              className="h-10 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm font-bold dark:border-slate-700 dark:bg-slate-900"
            >
              {classList.length > 0 ? (
                classList.map((cr) => (
                  <option key={cr.id} value={cr.id}>
                    {cr.title}
                  </option>
                ))
              ) : (
                <>
                  <option value="CRS_KNTT_6">Toán 6</option>
                  <option value="CRS_KNTT_7">Toán 7</option>
                  <option value="CRS_KNTT_8">Toán 8</option>
                  <option value="CRS_KNTT_9">Toán 9 / Vào 10</option>
                </>
              )}
            </select>
          </div>
          <div className="space-y-1">
            <Label className="text-xs font-bold">Thời lượng (phút)</Label>
            <Input type="number" value={durationMin} onChange={(e) => setDurationMin(Number(e.target.value))} />
          </div>
          <div className="space-y-1">
            <Label className="text-xs font-bold">Giờ mở đề (tùy chọn)</Label>
            <Input type="datetime-local" value={openAt} onChange={(e) => setOpenAt(e.target.value)} />
          </div>
          <div className="space-y-1">
            <Label className="text-xs font-bold">Giờ đóng đề (tùy chọn)</Label>
            <Input type="datetime-local" value={closeAt} onChange={(e) => setCloseAt(e.target.value)} />
          </div>
          <div className="space-y-1">
            <Label className="text-xs font-bold">Điểm TN / Điểm TL</Label>
            <div className="flex gap-2">
              <Input type="number" value={mcqMaxScore} onChange={(e) => setMcqMaxScore(Number(e.target.value))} />
              <Input type="number" value={essayMaxScore} onChange={(e) => setEssayMaxScore(Number(e.target.value))} />
            </div>
          </div>
          <div className="space-y-1">
            <Label className="text-xs font-bold">Trạng thái</Label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as 'published' | 'draft')}
              className="h-10 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm font-bold dark:border-slate-700 dark:bg-slate-900"
            >
              <option value="published">Công khai (Published)</option>
              <option value="draft">Bản nháp (Draft)</option>
            </select>
          </div>
        </div>

        {/* Chế độ Phòng Thi Thử */}
        <div className="space-y-2 rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-700 dark:bg-slate-900/50">
          <Label className="text-xs font-extrabold uppercase tracking-wider text-foreground">
            Chế độ Phòng Thi Thử
          </Label>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => setExamMode('teacher_graded')}
              className={cn(
                'rounded-xl border-2 px-3 py-2.5 text-left text-xs font-bold transition',
                examMode === 'teacher_graded'
                  ? 'border-primary bg-primary/10 text-primary'
                  : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
              )}
            >
              🧑‍🏫 Thi theo giờ (Nộp ảnh Tự luận gửi Thầy chấm)
            </button>
            <button
              type="button"
              onClick={() => setExamMode('self_practice')}
              className={cn(
                'rounded-xl border-2 px-3 py-2.5 text-left text-xs font-bold transition',
                examMode === 'self_practice'
                  ? 'border-emerald-600 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                  : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
              )}
            >
              📖 Tự luyện (Học sinh làm xong tự mở File Đáp Án)
            </button>
          </div>
        </div>

        {/* Upload trực tiếp 2 File: File Đề Thi & File Đáp Án */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="space-y-2 rounded-2xl border border-sky-300/60 bg-sky-50/50 p-3.5 dark:border-sky-700/50 dark:bg-sky-950/30">
            <Label className="flex items-center gap-1.5 text-xs font-extrabold text-sky-900 dark:text-sky-200">
              <FileText className="h-4 w-4" /> 📄 Upload File Đề Thi (PDF / Ảnh / Word)
            </Label>
            <div className="flex flex-wrap items-center gap-2">
              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-sky-400 bg-white px-3 py-1.5 text-xs font-extrabold text-sky-800 hover:bg-sky-100 dark:bg-slate-900 dark:text-sky-200">
                <Upload className="h-3.5 w-3.5" /> Chọn file Đề thi
                <input
                  type="file"
                  accept=".pdf,image/*,.doc,.docx"
                  className="hidden"
                  onChange={async (e) => {
                    const f = e.target.files?.[0];
                    e.target.value = '';
                    if (!f) return;
                    try {
                      setExamFile(await readExamOrAnswerFile(f));
                    } catch (err) {
                      notify(err instanceof Error ? err.message : 'Lỗi đọc file đề.');
                    }
                  }}
                />
              </label>
              {examFile && (
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-100 px-2.5 py-1 text-[11px] font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200">
                  Đã chọn: {examFile.name}
                  <button type="button" onClick={() => setExamFile(null)} aria-label="Xóa file đề">
                    <X className="h-3.5 w-3.5 text-rose-600" />
                  </button>
                </span>
              )}
            </div>
            <Input
              value={examFileLink}
              onChange={(e) => setExamFileLink(e.target.value)}
              placeholder="Hoặc dán link Google Drive xem trực tiếp (https://...)"
              className="h-8 text-xs"
            />
          </div>

          <div className="space-y-2 rounded-2xl border border-emerald-300/60 bg-emerald-50/50 p-3.5 dark:border-emerald-700/50 dark:bg-emerald-950/30">
            <Label className="flex items-center gap-1.5 text-xs font-extrabold text-emerald-900 dark:text-emerald-200">
              <Check className="h-4 w-4" /> ✅ Upload File Đáp Án / Lời Giải
            </Label>
            <div className="flex flex-wrap items-center gap-2">
              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-emerald-400 bg-white px-3 py-1.5 text-xs font-extrabold text-emerald-800 hover:bg-emerald-100 dark:bg-slate-900 dark:text-emerald-200">
                <Upload className="h-3.5 w-3.5" /> Chọn file Đáp án
                <input
                  type="file"
                  accept=".pdf,image/*,.doc,.docx"
                  className="hidden"
                  onChange={async (e) => {
                    const f = e.target.files?.[0];
                    e.target.value = '';
                    if (!f) return;
                    try {
                      setAnswerFile(await readExamOrAnswerFile(f));
                    } catch (err) {
                      notify(err instanceof Error ? err.message : 'Lỗi đọc file đáp án.');
                    }
                  }}
                />
              </label>
              {answerFile && (
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-100 px-2.5 py-1 text-[11px] font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200">
                  Đã chọn: {answerFile.name}
                  <button type="button" onClick={() => setAnswerFile(null)} aria-label="Xóa file đáp án">
                    <X className="h-3.5 w-3.5 text-rose-600" />
                  </button>
                </span>
              )}
            </div>
            <Input
              value={answerFileLink}
              onChange={(e) => setAnswerFileLink(e.target.value)}
              placeholder="Hoặc dán link Google Drive Đáp án (https://...)"
              className="h-8 text-xs"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label className="text-xs font-extrabold">
            Dán nội dung Đề thi &amp; Đáp án thô để AI Gemini tự tách Trắc nghiệm / Tự luận
          </Label>
          <textarea
            rows={4}
            value={rawText}
            onChange={(e) => setRawText(e.target.value)}
            placeholder="Dán văn bản đề thi + đáp án vào đây..."
            className="w-full rounded-xl border border-slate-300 bg-white p-3 text-xs text-foreground dark:border-slate-700 dark:bg-slate-900"
          />
          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              disabled={busy || !rawText.trim()}
              onClick={() => void handleParseWithAi()}
              className="btn-amber-contrast font-bold"
            >
              <Sparkles className="mr-1.5 h-4 w-4" /> ✨ Phân tích đề &amp; đáp án bằng AI Gemini
            </Button>
            <Button
              type="button"
              disabled={busy || !title.trim()}
              onClick={() => void handleCreateExam()}
              className="btn-teal-primary font-bold"
            >
              <Plus className="mr-1.5 h-4 w-4" /> Lưu &amp; Xuất bản Đề thi
            </Button>
          </div>
          {parsedQuestions.length > 0 && (
            <div className="rounded-xl border border-emerald-400/50 bg-emerald-50/70 p-3 text-xs font-bold text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200">
              ✓ Đã tách {parsedQuestions.length} câu hỏi sẵn sàng lưu vào đề thi.
            </div>
          )}
        </div>
      </div>

      {/* Existing Exams List (Filtered by Teacher's Dynamic Classes) */}
      <div className="teal-glass-card space-y-3 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-base font-extrabold text-foreground">
            Danh sách Đề thi theo Lớp ({exams.length} đề)
          </h3>
          <Button size="sm" variant="outline" onClick={() => void loadExams()} className="text-xs font-bold">
            <RefreshCw className="mr-1.5 h-3.5 w-3.5" /> Đồng bộ Lớp &amp; Đề
          </Button>
        </div>

        {/* Dynamic Class Filter Tabs in Teacher Exam Room */}
        <div className="flex flex-wrap gap-1.5 rounded-xl border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-700 dark:bg-slate-900/50">
          <button
            type="button"
            onClick={() => setFilterCourseId('all')}
            className={cn(
              'rounded-lg px-2.5 py-1 text-xs font-extrabold transition',
              filterCourseId === 'all'
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'bg-white text-slate-700 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-200'
            )}
          >
            Tất cả lớp ({exams.length})
          </button>
          {classList.map((cr) => {
            const cnt = exams.filter((ex) => {
              const cid = ex.courseId || ex.course_id || '';
              if (cid) return cid === cr.id;
              const gNum = Number(String(ex.grade).replace(/\D+/g, ''));
              return cr.id === `CRS_KNTT_${gNum}`;
            }).length;
            return (
              <button
                key={cr.id}
                type="button"
                onClick={() => setFilterCourseId(cr.id)}
                className={cn(
                  'rounded-lg px-2.5 py-1 text-xs font-extrabold transition',
                  filterCourseId === cr.id
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'bg-white text-slate-700 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-200'
                )}
              >
                {cr.title} ({cnt})
              </button>
            );
          })}
        </div>

        {loading ? (
          <div className="py-6 text-center text-xs text-muted-foreground">Đang tải đề thi...</div>
        ) : (
          <div className="space-y-2.5">
            {exams
              .filter((ex) => {
                if (filterCourseId === 'all') return true;
                const cid = ex.courseId || ex.course_id || '';
                if (cid) return cid === filterCourseId;
                const gNum = Number(String(ex.grade).replace(/\D+/g, ''));
                return filterCourseId === `CRS_KNTT_${gNum}`;
              })
              .map((ex) => (
              <div
                key={ex.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-700 dark:bg-slate-900/50"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-foreground">{ex.title}</span>
                    <Badge variant="outline">
                      {ex.courseTitle ||
                        classList.find((c) => c.id === (ex.courseId || ex.course_id))?.title ||
                        (String(ex.grade).startsWith('Toán') ? ex.grade : `Toán ${ex.grade}`)}
                    </Badge>
                    <Badge className={ex.status === 'published' ? 'bg-emerald-600 text-white' : 'bg-slate-500 text-white'}>
                      {ex.status}
                    </Badge>
                    <Badge variant="outline">
                      {(ex.examMode || ex.exam_mode) === 'self_practice' ? '📖 Tự luyện' : '🧑‍🏫 Thầy chấm'}
                    </Badge>
                    {ex.hasExamFile && <Badge className="bg-sky-600 text-white">📄 File Đề</Badge>}
                    {ex.hasAnswerFile && <Badge className="bg-teal-600 text-white">✅ File Đáp Án</Badge>}
                  </div>
                  <div className="mt-1 text-xs text-muted-foreground">
                    {ex.durationMinutes ?? ex.duration_minutes ?? ex.duration_min ?? 45} phút • TN:{' '}
                    {ex.totalMcqPoints ?? ex.total_mcq_points ?? ex.mcq_max_score ?? 6}đ • TL:{' '}
                    {ex.totalEssayPoints ?? ex.total_essay_points ?? ex.essay_max_score ?? 4}đ
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" onClick={() => void handleOpenSubmissions(ex)} className="font-bold">
                    👁️ Xem bài nộp &amp; Chấm AI
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => void handleDeleteExam(ex.id)} className="text-rose-600">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Submissions Grading Panel */}
      {selectedExam && (
        <div className="teal-glass-card space-y-4 p-5">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-base font-extrabold text-foreground">
              Bài nộp học sinh: {selectedExam.title} ({submissions.length})
            </h3>
            <Button size="sm" variant="outline" onClick={() => setSelectedExam(null)}>
              Đóng
            </Button>
          </div>

          {submissions.length === 0 ? (
            <p className="text-xs text-muted-foreground">Chưa có học sinh nào nộp bài cho đề này.</p>
          ) : (
            <div className="space-y-4">
              {submissions.map((sub) => {
                const inp = gradeInputs[sub.id] || { score: '', feedback: '' };
                return (
                  <div
                    key={sub.id}
                    className="space-y-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="font-bold text-foreground">
                        {sub.student_name || sub.student_id} ({sub.student_code || 'HS'})
                      </div>
                      <div className="text-xs font-extrabold text-emerald-700 dark:text-emerald-300">
                        Trắc nghiệm: {sub.mcq_score}đ • Tổng: {sub.total_score ?? sub.mcq_score}đ
                      </div>
                    </div>

                    {Array.isArray(sub.essay_images) && sub.essay_images.length > 0 && (
                      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                        {sub.essay_images.map((img, i) => (
                          <a key={i} href={img} target="_blank" rel="noreferrer">
                            <img src={img} alt={`Bài làm ${i + 1}`} className="h-28 w-full rounded-lg border object-cover" />
                          </a>
                        ))}
                      </div>
                    )}

                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-4">
                      <Input
                        type="number"
                        step="0.25"
                        placeholder="Điểm Tự luận"
                        value={inp.score}
                        onChange={(e) =>
                          setGradeInputs((p) => ({
                            ...p,
                            [sub.id]: { ...inp, score: e.target.value },
                          }))
                        }
                      />
                      <Input
                        className="sm:col-span-3"
                        placeholder="Nhận xét gửi học sinh..."
                        value={inp.feedback}
                        onChange={(e) =>
                          setGradeInputs((p) => ({
                            ...p,
                            [sub.id]: { ...inp, feedback: e.target.value },
                          }))
                        }
                      />
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <Button
                        size="sm"
                        disabled={busy}
                        onClick={() => void handleAiGradeSubmission(sub.id)}
                        className="btn-amber-contrast font-bold"
                      >
                        🤖 AI Gemini chấm ảnh tự luận
                      </Button>
                      <Button
                        size="sm"
                        disabled={busy}
                        onClick={() => void handleSaveGrade(sub.id)}
                        className="btn-teal-primary font-bold"
                      >
                        ✅ Lưu điểm &amp; Gửi HS
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Standalone AI Essay Scanner Station */}
      <div className="teal-glass-card space-y-4 border-2 border-amber-400/40 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-display text-lg font-extrabold text-foreground">
              📸 Trạm Quét Ảnh Chấm Bài Tự Luận (Hỗ Trợ Giáo Viên)
            </h3>
            <p className="text-xs text-muted-foreground">
              Tải 1–4 ảnh bài làm giấy của học sinh + đáp án mẫu (nếu có) để Gemini Vision chấm chi tiết từng bước &amp; đề xuất điểm.
            </p>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-bold text-muted-foreground">Thang điểm:</span>
            {[10, 4, 2, 1].map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setScanMaxScore(s)}
                className={cn(
                  'rounded-lg border px-2.5 py-1 text-xs font-black transition',
                  scanMaxScore === s
                    ? 'border-amber-500 bg-amber-400 text-slate-950'
                    : 'border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                )}
              >
                {s}đ
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Input
            value={scanStudentName}
            onChange={(e) => setScanStudentName(e.target.value)}
            placeholder="Tên học sinh (tùy chọn, VD: Nguyễn Minh Anh)"
          />
          <Input
            value={scanExamTitle}
            onChange={(e) => setScanExamTitle(e.target.value)}
            placeholder="Tên đề / Bài tự luận (tùy chọn)"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {/* 1-4 Student Images */}
          <div className="space-y-2.5 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-700 dark:bg-slate-900/50">
            <div className="flex items-center justify-between gap-2">
              <Label className="text-xs font-extrabold">Ảnh bài làm Tự luận ({scanStudentImages.length}/4)</Label>
              <label className="btn-amber-contrast inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-extrabold">
                <Camera className="h-3.5 w-3.5" /> Chọn / Chụp ảnh bài làm
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  disabled={scanStudentImages.length >= 4}
                  className="hidden"
                  onChange={(e) => {
                    void handleScanStudentImages(e.target.files);
                    e.target.value = '';
                  }}
                />
              </label>
            </div>
            {scanStudentImages.length > 0 && (
              <div className="grid grid-cols-2 gap-2.5">
                {scanStudentImages.map((src, idx) => (
                  <div key={idx} className="relative overflow-hidden rounded-xl border border-slate-300 bg-white p-1 dark:border-slate-700 dark:bg-slate-900">
                    <img src={src} alt={`Bài làm ${idx + 1}`} className="h-32 w-full rounded-lg object-cover" />
                    <div className="mt-1 flex items-center justify-between gap-1">
                      <button
                        type="button"
                        onClick={async () => {
                          const rotated = await rotateImageDataUrl90(src);
                          setScanStudentImages((prev) => prev.map((im, i) => (i === idx ? rotated : im)));
                        }}
                        className="inline-flex items-center gap-1 rounded bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-800 hover:bg-slate-200"
                      >
                        <RotateCw className="h-3 w-3" /> Xoay 90°
                      </button>
                      <button
                        type="button"
                        onClick={() => setZoomImageSrc(src)}
                        className="inline-flex items-center gap-1 rounded bg-sky-100 px-2 py-0.5 text-[10px] font-bold text-sky-800 hover:bg-sky-200"
                      >
                        <ZoomIn className="h-3 w-3" /> Phóng to
                      </button>
                      <button
                        type="button"
                        onClick={() => setScanStudentImages((prev) => prev.filter((_, i) => i !== idx))}
                        className="rounded bg-rose-100 p-1 text-rose-700 hover:bg-rose-200"
                        aria-label="Xóa ảnh"
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Answer Key Text + 0-2 Answer Images */}
          <div className="space-y-2.5 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-700 dark:bg-slate-900/50">
            <div className="flex items-center justify-between gap-2">
              <Label className="text-xs font-extrabold">Đáp án mẫu / Biểu điểm (tùy chọn)</Label>
              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-extrabold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
                <Upload className="h-3.5 w-3.5" /> + Ảnh Đáp án ({scanAnswerImages.length}/2)
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  disabled={scanAnswerImages.length >= 2}
                  className="hidden"
                  onChange={(e) => {
                    void handleScanAnswerImages(e.target.files);
                    e.target.value = '';
                  }}
                />
              </label>
            </div>
            <textarea
              rows={3}
              value={scanRubricText}
              onChange={(e) => setScanRubricText(e.target.value)}
              placeholder="Dán đáp án mẫu hoặc thang điểm từng ý (VD: Ý a 1đ, Ý b 2đ)..."
              className="w-full rounded-xl border border-slate-300 bg-white p-2.5 text-xs text-foreground dark:border-slate-700 dark:bg-slate-900"
            />
            {scanAnswerImages.length > 0 && (
              <div className="grid grid-cols-2 gap-2">
                {scanAnswerImages.map((src, idx) => (
                  <div key={idx} className="relative overflow-hidden rounded-xl border bg-white p-1">
                    <img src={src} alt={`Đáp án ${idx + 1}`} className="h-20 w-full rounded-lg object-cover" />
                    <button
                      type="button"
                      onClick={() => setScanAnswerImages((prev) => prev.filter((_, i) => i !== idx))}
                      className="absolute right-2 top-2 rounded-full bg-rose-600 p-1 text-white"
                      aria-label="Xóa ảnh đáp án"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <Button
          type="button"
          disabled={scanBusy || scanStudentImages.length === 0}
          onClick={() => void handleRunEssayScanAi()}
          className="btn-teal-primary font-black"
        >
          {scanBusy ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
          🤖 Quét Ảnh &amp; Chấm Tự Luận AI Gemini
        </Button>

        {scanReport && (
          <div className="space-y-2.5 rounded-2xl border-2 border-emerald-400/50 bg-emerald-50/70 p-4 dark:bg-emerald-950/35">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-extrabold text-emerald-800 dark:text-emerald-200">
                ✅ Kết quả AI Gemini ({scanReport.modelUsed || 'gemini'} • {scanReport.keyMask || 'rotator'})
              </div>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => {
                  void navigator.clipboard.writeText(scanReport.report);
                  notify('Đã chép nhận xét AI vào bộ nhớ tạm!');
                }}
                className="h-7 gap-1 text-xs font-bold"
              >
                <Copy className="h-3.5 w-3.5" /> 📋 Chép nhận xét
              </Button>
            </div>
            <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-foreground sm:text-sm">
              {scanReport.report}
            </pre>
          </div>
        )}
      </div>

      {zoomImageSrc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setZoomImageSrc(null)}
        >
          <img src={zoomImageSrc} alt="Phóng to bài làm" className="max-h-[90vh] max-w-full rounded-2xl shadow-2xl" />
        </div>
      )}
    </div>
  );
}
