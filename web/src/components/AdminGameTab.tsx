import { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  FileSpreadsheet,
  FileText,
  Gamepad2,
  ImagePlus,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  Trash2,
  Trophy,
  Upload,
  X,
  AlertTriangle,
} from 'lucide-react';
import {
  apiRequest,
  compressImageToDataUrl,
  type GameQuestionAdmin,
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

interface AdminGameChapterSummary {
  grade: number;
  chapter_id: string;
  chapter_title: string;
  total_count?: number;
  published_count?: number;
  hidden_count?: number;
  theory_count?: number;
  practice_count?: number;
}

interface AdminGameLeaderboardRow {
  rank?: number;
  user_id: string;
  code: string;
  full_name: string;
  total_xp: number;
  diamonds: number;
  chapters_done?: number;
  total_stars?: number;
}

interface AdminGameOverviewRes {
  ok: boolean;
  chaptersSummary: AdminGameChapterSummary[];
  questions: GameQuestionAdmin[];
  leaderboard: AdminGameLeaderboardRow[];
}

interface ParsedBulkItem {
  stem: string;
  opt_a: string;
  opt_b: string;
  opt_c: string;
  opt_d: string;
  correct_opt: 'A' | 'B' | 'C' | 'D';
  explanation: string;
  question_type: 'practice' | 'theory';
  difficulty: 'easy' | 'medium' | 'hard';
  valid: boolean;
  reason?: string;
}

function normalizeOptText(s: string): string {
  return String(s || '')
    .trim()
    .replace(/\s+/g, ' ')
    .toLowerCase();
}

function hasDuplicateOptions(a: string, b: string, c: string, d: string): boolean {
  const vals = [a, b, c, d].map(normalizeOptText).filter(Boolean);
  if (vals.length < 4) return true;
  return new Set(vals).size < 4;
}

/**
 * Pure-browser .docx (Office Open XML ZIP) reader using End of Central Directory + DecompressionStream('deflate-raw').
 * Requires zero external npm packages and works offline in Chrome/Edge/Firefox/Safari.
 */
async function extractTextFromDocxArrayBuffer(buf: ArrayBuffer): Promise<string> {
  const bytes = new Uint8Array(buf);
  const view = new DataView(buf);

  // Locate End of Central Directory signature: 0x06054b50
  let eocdOffset = -1;
  const minOffset = Math.max(0, bytes.length - 65558);
  for (let i = bytes.length - 22; i >= minOffset; i--) {
    if (view.getUint32(i, true) === 0x06054b50) {
      eocdOffset = i;
      break;
    }
  }
  if (eocdOffset < 0) {
    throw new Error('Không đọc được cấu trúc tệp .docx (thiếu ZIP EOCD).');
  }

  const cdEntries = view.getUint16(eocdOffset + 10, true);
  let cdOffset = view.getUint32(eocdOffset + 16, true);
  const decoder = new TextDecoder('utf-8');

  let xmlBytes: Uint8Array | null = null;
  for (let e = 0; e < cdEntries && cdOffset + 46 <= bytes.length; e++) {
    if (view.getUint32(cdOffset, true) !== 0x02014b50) break;
    const method = view.getUint16(cdOffset + 10, true);
    const compSize = view.getUint32(cdOffset + 20, true);
    const nameLen = view.getUint16(cdOffset + 28, true);
    const extraLen = view.getUint16(cdOffset + 30, true);
    const commentLen = view.getUint16(cdOffset + 32, true);
    const localOffset = view.getUint32(cdOffset + 42, true);
    const fileName = decoder.decode(bytes.subarray(cdOffset + 46, cdOffset + 46 + nameLen));

    if (fileName === 'word/document.xml') {
      const lfhNameLen = view.getUint16(localOffset + 26, true);
      const lfhExtraLen = view.getUint16(localOffset + 28, true);
      const dataStart = localOffset + 30 + lfhNameLen + lfhExtraLen;
      const compressedSlice = bytes.subarray(dataStart, dataStart + compSize);

      if (method === 0) {
        xmlBytes = compressedSlice;
      } else if (method === 8) {
        if (typeof DecompressionStream === 'undefined') {
          throw new Error('Trình duyệt hiện tại chưa hỗ trợ DecompressionStream để giải nén .docx.');
        }
        const ds = new DecompressionStream('deflate-raw');
        const copyBuf = new Uint8Array(compressedSlice.byteLength);
        copyBuf.set(compressedSlice);
        const stream = new Blob([copyBuf]).stream().pipeThrough(ds);
        const outBuf = await new Response(stream).arrayBuffer();
        xmlBytes = new Uint8Array(outBuf);
      } else {
        throw new Error(`Phương thức nén .docx không được hỗ trợ (method=${method}).`);
      }
      break;
    }
    cdOffset += 46 + nameLen + extraLen + commentLen;
  }

  if (!xmlBytes) {
    throw new Error('Không tìm thấy word/document.xml trong file .docx.');
  }

  const xmlText = decoder.decode(xmlBytes);
  const doc = new DOMParser().parseFromString(xmlText, 'application/xml');
  const paragraphs = Array.from(doc.getElementsByTagName('w:p'));
  const lines: string[] = [];
  for (const p of paragraphs) {
    const tNodes = Array.from(p.getElementsByTagName('w:t'));
    const text = tNodes.map((n) => n.textContent || '').join('');
    if (text.trim()) lines.push(text.trim());
  }
  return lines.join('\n');
}

function parseCsvLine(line: string, sep: string): string[] {
  const out: string[] = [];
  let cur = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === sep && !inQuotes) {
      out.push(cur.trim());
      cur = '';
    } else {
      cur += ch;
    }
  }
  out.push(cur.trim());
  return out;
}

function parseBulkQuestionsText(
  rawText: string,
  defaultType: 'practice' | 'theory',
  defaultDiff: 'easy' | 'medium' | 'hard'
): ParsedBulkItem[] {
  const text = rawText.replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim();
  if (!text) return [];

  // Check if CSV/TSV format (each line has 6+ columns separated by tab, semicolon, or CSV quotes)
  const rawLines = text.split('\n').filter((l) => l.trim().length > 0);
  const tabCsvCount = rawLines.filter((l) => l.includes('\t') || l.split(';').length >= 6).length;
  if (tabCsvCount >= 1 && tabCsvCount >= rawLines.length * 0.6 && !/^Câu\s+\d+/i.test(rawLines[0])) {
    const parsed: ParsedBulkItem[] = [];
    for (let i = 0; i < rawLines.length; i++) {
      const line = rawLines[i];
      const sep = line.includes('\t') ? '\t' : line.includes(';') ? ';' : ',';
      const cols = parseCsvLine(line, sep);
      if (i === 0 && /stem|câu hỏi|noi dung/i.test(cols[0])) continue;
      const stem = (cols[0] || '').trim();
      const opt_a = (cols[1] || '').trim();
      const opt_b = (cols[2] || '').trim();
      const opt_c = (cols[3] || '').trim();
      const opt_d = (cols[4] || '').trim();
      const ans = (cols[5] || 'A').trim().toUpperCase().replace(/[^ABCD]/g, '').slice(0, 1) as
        | 'A'
        | 'B'
        | 'C'
        | 'D'
        | '';
      const explanation = (cols[6] || '').trim();
      const qType = /theory|lý thuyết/i.test(cols[7] || '') ? 'theory' : defaultType;
      const diff = /hard|khó/i.test(cols[8] || '')
        ? 'hard'
        : /medium|tb|thông hiểu/i.test(cols[8] || '')
          ? 'medium'
          : defaultDiff;
      const dup = hasDuplicateOptions(opt_a, opt_b, opt_c, opt_d);
      const valid = Boolean(stem && ans && ['A', 'B', 'C', 'D'].includes(ans) && !dup);
      parsed.push({
        stem,
        opt_a,
        opt_b,
        opt_c,
        opt_d,
        correct_opt: (ans || 'A') as 'A' | 'B' | 'C' | 'D',
        explanation,
        question_type: qType,
        difficulty: diff,
        valid,
        reason: !stem
          ? 'Thiếu đề bài'
          : dup
            ? 'Thiếu hoặc trùng lặp đáp án A/B/C/D'
            : !ans
              ? 'Thiếu đáp án đúng'
              : undefined,
      });
    }
    return parsed;
  }

  // Standard Word/Text format: "Câu 1: ... A. ... B. ... C. ... D. ... Đáp án: A ... Giải thích: ..."
  // Also extract optional trailing answer key block e.g. "BẢNG ĐÁP ÁN: 1A 2B 3C..."
  const answerKeyMap = new Map<number, 'A' | 'B' | 'C' | 'D'>();
  const keyMatches = text.matchAll(/(?:^|[\s|;])(\d{1,3})\s*[.:\-)]?\s*([ABCD])(?=$|[\s|;,])/gm);
  for (const m of keyMatches) {
    const num = Number(m[1]);
    const letter = m[2].toUpperCase() as 'A' | 'B' | 'C' | 'D';
    if (num >= 1 && num <= 500) answerKeyMap.set(num, letter);
  }

  const blocks = text.split(/(?=^(?:Câu|Bài)\s+\d+\s*[.:])/im).filter((b) => b.trim());
  const items: ParsedBulkItem[] = [];

  for (const block of blocks) {
    const cleanBlock = block.trim();
    const numMatch = cleanBlock.match(/^(?:Câu|Bài)\s+(\d+)\s*[.:]\s*/i);
    if (!numMatch) continue;
    const qNum = Number(numMatch[1]);
    let body = cleanBlock.slice(numMatch[0].length).trim();

    // Extract Explanation if present
    let explanation = '';
    const expMatch = body.match(/\n?\s*(?:Lời giải|Giải thích|Hướng dẫn|HD)\s*[.:]\s*([\s\S]+)$/i);
    if (expMatch) {
      explanation = expMatch[1].trim();
      body = body.slice(0, expMatch.index).trim();
    }

    // Extract explicit answer line inside block
    let correctOpt: 'A' | 'B' | 'C' | 'D' | '' = '';
    const ansMatch = body.match(/(?:Đáp án(?:\s+đúng)?|Chọn|Key)\s*[.:]\s*([ABCD])\b/i);
    if (ansMatch) {
      correctOpt = ansMatch[1].toUpperCase() as 'A' | 'B' | 'C' | 'D';
      body = body.slice(0, ansMatch.index).trim();
    } else if (answerKeyMap.has(qNum)) {
      correctOpt = answerKeyMap.get(qNum)!;
    }

    // Extract A., B., C., D. (supports same-line or multi-line)
    const optRegex = /(?:^|\n|\s{1,})([ABCD])\s*[.)]\s+/g;
    const markers: Array<{ key: string; start: number; contentStart: number }> = [];
    for (const m of body.matchAll(optRegex)) {
      const key = m[1].toUpperCase();
      if (markers.length === 0 && key !== 'A') continue;
      markers.push({
        key,
        start: m.index ?? 0,
        contentStart: (m.index ?? 0) + m[0].length,
      });
    }

    // Pick first A, B, C, D in ascending order
    const pickedMarkers: typeof markers = [];
    const expected = ['A', 'B', 'C', 'D'];
    for (const exp of expected) {
      const found = markers.find(
        (m) =>
          m.key === exp &&
          (pickedMarkers.length === 0 || m.start > pickedMarkers[pickedMarkers.length - 1].start)
      );
      if (found) pickedMarkers.push(found);
    }

    if (pickedMarkers.length < 4) {
      items.push({
        stem: body.slice(0, 120),
        opt_a: '',
        opt_b: '',
        opt_c: '',
        opt_d: '',
        correct_opt: (correctOpt || 'A') as 'A' | 'B' | 'C' | 'D',
        explanation,
        question_type: defaultType,
        difficulty: defaultDiff,
        valid: false,
        reason: 'Không tách đủ 4 phương án A. B. C. D.',
      });
      continue;
    }

    const stem = body.slice(0, pickedMarkers[0].start).trim();
    const opt_a = body.slice(pickedMarkers[0].contentStart, pickedMarkers[1].start).trim();
    const opt_b = body.slice(pickedMarkers[1].contentStart, pickedMarkers[2].start).trim();
    const opt_c = body.slice(pickedMarkers[2].contentStart, pickedMarkers[3].start).trim();
    const opt_d = body.slice(pickedMarkers[3].contentStart).trim();

    if (!correctOpt) correctOpt = 'A';
    const dup = hasDuplicateOptions(opt_a, opt_b, opt_c, opt_d);
    const valid = Boolean(stem && !dup);

    items.push({
      stem,
      opt_a,
      opt_b,
      opt_c,
      opt_d,
      correct_opt: correctOpt,
      explanation,
      question_type: defaultType,
      difficulty: defaultDiff,
      valid,
      reason: !stem ? 'Thiếu nội dung câu hỏi' : dup ? 'Có phương án trùng lặp hoặc rỗng' : undefined,
    });
  }

  return items;
}

export function AdminGameTab({ notify }: { notify: (msg: string) => void }) {
  const [loading, setLoading] = useState(true);
  const [overview, setOverview] = useState<AdminGameOverviewRes | null>(null);
  const [gradeFilter, setGradeFilter] = useState<number>(6);
  const [chapterFilter, setChapterFilter] = useState<string>('');
  const [typeFilter, setTypeFilter] = useState<'all' | 'practice' | 'theory'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Question Add / Edit modal
  const [editModal, setEditModal] = useState<{
    open: boolean;
    id?: string;
    grade: number;
    chapter_id: string;
    chapter_title: string;
    question_type: 'practice' | 'theory';
    difficulty: 'easy' | 'medium' | 'hard';
    stem: string;
    opt_a: string;
    opt_b: string;
    opt_c: string;
    opt_d: string;
    correct_opt: 'A' | 'B' | 'C' | 'D';
    explanation: string;
    image_url: string;
    saving: boolean;
  }>({
    open: false,
    grade: 6,
    chapter_id: '',
    chapter_title: '',
    question_type: 'practice',
    difficulty: 'easy',
    stem: '',
    opt_a: '',
    opt_b: '',
    opt_c: '',
    opt_d: '',
    correct_opt: 'A',
    explanation: '',
    image_url: '',
    saving: false,
  });

  // Bulk import modal (.docx, .txt, .csv, paste)
  const [bulkOpen, setBulkOpen] = useState(false);
  const [bulkGrade, setBulkGrade] = useState<number>(6);
  const [bulkChapterId, setBulkChapterId] = useState<string>('');
  const [bulkChapterTitle, setBulkChapterTitle] = useState<string>('');
  const [bulkType, setBulkType] = useState<'practice' | 'theory'>('practice');
  const [bulkDiff, setBulkDiff] = useState<'easy' | 'medium' | 'hard'>('easy');
  const [bulkRawText, setBulkRawText] = useState('');
  const [bulkImporting, setBulkImporting] = useState(false);

  async function loadOverview(grade = gradeFilter, chId = chapterFilter) {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (grade) params.set('grade', String(grade));
      if (chId) params.set('chapterId', chId);
      const res = await apiRequest<AdminGameOverviewRes>(
        `/api/admin/game/overview?${params.toString()}`,
        'GET'
      );
      setOverview(res);
    } catch (err) {
      notify(`Lỗi tải Kho Trò chơi: ${err instanceof Error ? err.message : 'Không rõ'}`);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadOverview(gradeFilter, chapterFilter);
  }, [gradeFilter, chapterFilter]);

  const chaptersInGrade = useMemo(() => {
    return (overview?.chaptersSummary || []).filter((c) => c.grade === gradeFilter);
  }, [overview?.chaptersSummary, gradeFilter]);

  const filteredQuestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return (overview?.questions || []).filter((item) => {
      if (typeFilter !== 'all' && item.question_type !== typeFilter) return false;
      if (
        q &&
        !item.stem.toLowerCase().includes(q) &&
        !item.chapter_title.toLowerCase().includes(q) &&
        !item.opt_a.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [overview?.questions, typeFilter, searchQuery]);

  const bulkParsed = useMemo(() => {
    return parseBulkQuestionsText(bulkRawText, bulkType, bulkDiff);
  }, [bulkRawText, bulkType, bulkDiff]);

  const validBulkCount = bulkParsed.filter((p) => p.valid).length;

  async function handleToggleChapterStatus(ch: AdminGameChapterSummary) {
    const isCurrentlyPublished = (ch.published_count ?? 1) > 0;
    const nextStatus = isCurrentlyPublished ? 'hidden' : 'published';
    try {
      await apiRequest('/api/admin/game/chapter/status', 'POST', {
        chapterId: ch.chapter_id,
        status: nextStatus,
      });
      notify(
        nextStatus === 'published'
          ? `Đã MỞ chặng "${ch.chapter_title}" cho học sinh chơi!`
          : `Đã ẨN chặng "${ch.chapter_title}" khỏi trò chơi học sinh.`
      );
      await loadOverview(gradeFilter, chapterFilter);
    } catch (err) {
      notify(`Lỗi cập nhật trạng thái chặng: ${err instanceof Error ? err.message : ''}`);
    }
  }

  async function handleSaveQuestion() {
    if (!editModal.chapter_id.trim() || !editModal.chapter_title.trim() || !editModal.stem.trim()) {
      notify('Vui lòng nhập đầy đủ Chặng/Chương và Đề bài!');
      return;
    }
    if (hasDuplicateOptions(editModal.opt_a, editModal.opt_b, editModal.opt_c, editModal.opt_d)) {
      notify('4 phương án A, B, C, D không được để trống hoặc trùng lặp nhau!');
      return;
    }
    setEditModal((m) => ({ ...m, saving: true }));
    try {
      await apiRequest('/api/admin/game/question/save', 'POST', {
        id: editModal.id,
        grade: editModal.grade,
        chapter_id: editModal.chapter_id.trim(),
        chapter_title: editModal.chapter_title.trim(),
        question_type: editModal.question_type,
        difficulty: editModal.difficulty,
        stem: editModal.stem.trim(),
        opt_a: editModal.opt_a.trim(),
        opt_b: editModal.opt_b.trim(),
        opt_c: editModal.opt_c.trim(),
        opt_d: editModal.opt_d.trim(),
        correct_opt: editModal.correct_opt,
        explanation: editModal.explanation.trim(),
        image_url: editModal.image_url || undefined,
      });
      notify(editModal.id ? 'Đã cập nhật câu hỏi!' : 'Đã thêm câu hỏi mới vào Kho Trò chơi!');
      setEditModal((m) => ({ ...m, open: false, saving: false }));
      await loadOverview(gradeFilter, chapterFilter);
    } catch (err) {
      notify(`Lỗi lưu câu hỏi: ${err instanceof Error ? err.message : ''}`);
      setEditModal((m) => ({ ...m, saving: false }));
    }
  }

  async function handleDeleteQuestion(id: string) {
    if (!confirm('Xác nhận xóa vĩnh viễn câu hỏi này khỏi Kho Trò chơi?')) return;
    try {
      await apiRequest('/api/admin/game/question/delete', 'POST', { id });
      notify('Đã xóa câu hỏi.');
      await loadOverview(gradeFilter, chapterFilter);
    } catch (err) {
      notify(`Lỗi xóa câu hỏi: ${err instanceof Error ? err.message : ''}`);
    }
  }

  async function handleBulkFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      if (file.name.toLowerCase().endsWith('.docx')) {
        const buf = await file.arrayBuffer();
        const extracted = await extractTextFromDocxArrayBuffer(buf);
        setBulkRawText(extracted);
        notify(`Đã đọc nội dung từ file Word "${file.name}". Kiểm tra bản xem trước bên dưới rồi bấm Nhập!`);
      } else {
        const text = await file.text();
        setBulkRawText(text);
        notify(`Đã đọc file "${file.name}".`);
      }
    } catch (err) {
      notify(`Không đọc được file: ${err instanceof Error ? err.message : 'Định dạng chưa hợp lệ'}`);
    } finally {
      e.target.value = '';
    }
  }

  async function handleConfirmBulkImport() {
    const validItems = bulkParsed.filter((i) => i.valid);
    if (validItems.length === 0) {
      notify('Chưa có câu hỏi hợp lệ nào để nhập.');
      return;
    }
    const chId = bulkChapterId.trim() || `CUSTOM_G${bulkGrade}_${Date.now().toString(36).toUpperCase()}`;
    const chTitle = bulkChapterTitle.trim() || `Chuyên đề bổ sung Toán ${bulkGrade}`;
    setBulkImporting(true);
    try {
      const res = await apiRequest<{ ok: boolean; added: number; skipped: number }>(
        '/api/admin/game/question/bulk-import',
        'POST',
        {
          grade: bulkGrade,
          chapter_id: chId,
          chapter_title: chTitle,
          items: validItems.map((i) => ({
            stem: i.stem,
            opt_a: i.opt_a,
            opt_b: i.opt_b,
            opt_c: i.opt_c,
            opt_d: i.opt_d,
            correct_opt: i.correct_opt,
            explanation: i.explanation,
            question_type: i.question_type,
            difficulty: i.difficulty,
          })),
        }
      );
      notify(`Nhập thành công ${res.added} câu hỏi vào Kho Trò chơi (Bỏ qua trùng lặp: ${res.skipped}).`);
      setBulkOpen(false);
      setBulkRawText('');
      setGradeFilter(bulkGrade);
      setChapterFilter(chId);
      await loadOverview(bulkGrade, chId);
    } catch (err) {
      notify(`Lỗi nhập hàng loạt: ${err instanceof Error ? err.message : ''}`);
    } finally {
      setBulkImporting(false);
    }
  }

  function openNewQuestionModal() {
    const firstCh = chaptersInGrade.find((c) => c.chapter_id === chapterFilter) || chaptersInGrade[0];
    setEditModal({
      open: true,
      id: undefined,
      grade: gradeFilter,
      chapter_id: firstCh?.chapter_id || `CUSTOM_G${gradeFilter}_C1`,
      chapter_title: firstCh?.chapter_title || `Chuyên đề Toán ${gradeFilter}`,
      question_type: 'practice',
      difficulty: 'easy',
      stem: '',
      opt_a: '',
      opt_b: '',
      opt_c: '',
      opt_d: '',
      correct_opt: 'A',
      explanation: '',
      image_url: '',
      saving: false,
    });
  }

  return (
    <div className="space-y-5">
      {/* Header Banner */}
      <Card className="overflow-hidden border-2 border-amber-300/80 bg-white shadow-sm dark:border-amber-700/70 dark:bg-slate-900/90">
        <CardHeader className="flex flex-col gap-3 border-b border-amber-200/70 bg-amber-50/50 pb-4 dark:border-amber-900/60 dark:bg-amber-950/25 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <CardTitle className="flex items-center gap-2 text-base font-extrabold text-slate-900 dark:text-white">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-amber-500/20 text-amber-700 dark:text-amber-300">
                <Gamepad2 className="h-5 w-5" />
              </span>
              <span>Kho Trò Chơi Toán Học (Tách biệt hoàn toàn khỏi Ôn Lý thuyết)</span>
            </CardTitle>
            <p className="mt-1 text-xs font-medium text-slate-600 dark:text-slate-300">
              Quản lý câu hỏi Trắc nghiệm & Lý thuyết dùng riêng cho tab <strong>Trò chơi (VioEdu)</strong>. Dán hoặc
              tải file Word (<code>.docx</code>), Text (<code>.txt</code>), Excel (<code>.csv</code>) để thêm câu hỏi nhanh.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              size="sm"
              className="border-2 border-amber-300 bg-white font-bold text-amber-800 hover:bg-amber-50 dark:border-amber-700 dark:bg-slate-900 dark:text-amber-300 dark:hover:bg-amber-950/60"
              onClick={() => {
                const firstCh = chaptersInGrade.find((c) => c.chapter_id === chapterFilter) || chaptersInGrade[0];
                setBulkGrade(gradeFilter);
                setBulkChapterId(firstCh?.chapter_id || '');
                setBulkChapterTitle(firstCh?.chapter_title || '');
                setBulkOpen(true);
              }}
            >
              <Upload className="mr-1.5 h-4 w-4 text-amber-600 dark:text-amber-400" />
              Nhập từ Word / CSV
            </Button>
            <Button size="sm" className="bg-teal-600 font-bold text-white shadow-xs hover:bg-teal-700" onClick={openNewQuestionModal}>
              <Plus className="mr-1.5 h-4 w-4" />
              Thêm 1 câu hỏi
            </Button>
          </div>
        </CardHeader>

        <CardContent className="space-y-4 pt-4">
          {/* Grade Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {[6, 7, 8, 9].map((g) => (
              <Button
                key={g}
                type="button"
                variant={gradeFilter === g ? 'default' : 'outline'}
                size="sm"
                className={
                  gradeFilter === g
                    ? 'border-2 border-teal-600 bg-teal-600 font-extrabold text-white shadow-xs hover:bg-teal-700'
                    : 'border-2 border-slate-200 font-bold text-slate-700 hover:border-teal-300 hover:bg-teal-50 dark:border-slate-700 dark:text-slate-200 dark:hover:border-teal-700 dark:hover:bg-teal-950/50'
                }
                onClick={() => {
                  setGradeFilter(g);
                  setChapterFilter('');
                }}
              >
                Toán {g}
              </Button>
            ))}
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="border-2 border-slate-200 font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              onClick={() => void loadOverview(gradeFilter, chapterFilter)}
            >
              <RefreshCw className={`mr-1 h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              Tải lại
            </Button>
          </div>

          {/* Chapters Overview Grid (Visibility toggles) */}
          {chaptersInGrade.length > 0 && (
            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {chaptersInGrade.map((ch) => {
                const isSelected = chapterFilter === ch.chapter_id;
                const publishedCount = ch.published_count ?? ch.total_count ?? 0;
                const isOpen = publishedCount > 0;
                return (
                  <div
                    key={ch.chapter_id}
                    className={`flex flex-col justify-between rounded-2xl border-2 p-3 transition-all hover:-translate-y-0.5 hover:shadow-md ${
                      isSelected
                        ? 'border-teal-500 bg-teal-50/70 shadow-xs dark:border-teal-500 dark:bg-teal-950/35'
                        : 'border-slate-200/90 bg-white dark:border-slate-700/80 dark:bg-slate-900'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setChapterFilter(isSelected ? '' : ch.chapter_id)}
                      className="text-left"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="line-clamp-2 text-xs font-extrabold text-slate-900 dark:text-white">
                          {ch.chapter_title}
                        </span>
                        <Badge
                          variant={isOpen ? 'default' : 'secondary'}
                          className={`shrink-0 text-[10px] font-bold ${isOpen ? 'bg-emerald-600 text-white hover:bg-emerald-600' : ''}`}
                        >
                          {isOpen ? 'Đang mở' : 'Đang ẩn'}
                        </Badge>
                      </div>
                      <div className="mt-1.5 flex flex-wrap gap-1.5 text-[11px] font-medium text-slate-600 dark:text-slate-300">
                        <span>Tổng: <strong className="text-slate-900 dark:text-white">{ch.total_count ?? 0}</strong></span>
                        <span>• Lý thuyết: <strong className="text-slate-900 dark:text-white">{ch.theory_count ?? 0}</strong></span>
                        <span>• Bài tập: <strong className="text-slate-900 dark:text-white">{ch.practice_count ?? 0}</strong></span>
                      </div>
                    </button>

                    <div className="mt-2.5 flex items-center justify-between border-t border-slate-200/80 pt-2 dark:border-slate-800">
                      <button
                        type="button"
                        onClick={() => setChapterFilter(isSelected ? '' : ch.chapter_id)}
                        className="text-[11px] font-bold text-teal-700 hover:underline dark:text-teal-300"
                      >
                        {isSelected ? '✓ Đang lọc chặng này' : 'Lọc câu hỏi →'}
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleToggleChapterStatus(ch)}
                        className="inline-flex items-center gap-1 rounded-lg border-2 border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-bold text-slate-700 transition hover:border-amber-300 hover:bg-amber-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-amber-700"
                      >
                        {isOpen ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                        {isOpen ? 'Ẩn chặng' : 'Mở chặng'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Questions Bank List */}
      <Card className="border-2 border-slate-200/90 bg-white shadow-sm dark:border-slate-700/80 dark:bg-slate-900/90">
        <CardHeader className="flex flex-col gap-3 border-b border-slate-200/80 pb-3.5 dark:border-slate-800 sm:flex-row sm:items-center sm:justify-between">
          <CardTitle className="text-sm font-extrabold text-slate-900 dark:text-white">
            Danh sách Câu hỏi ({filteredQuestions.length})
            {chapterFilter && (
              <button
                type="button"
                onClick={() => setChapterFilter('')}
                className="ml-2 rounded-full border border-slate-300 bg-slate-100 px-2.5 py-0.5 text-xs font-bold text-slate-700 hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                Bỏ lọc chặng ✕
              </button>
            )}
          </CardTitle>

          <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value as 'all' | 'practice' | 'theory')}
              className="h-8 rounded-lg border-2 border-slate-200 bg-white px-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            >
              <option value="all">Tất cả loại câu</option>
              <option value="practice">Trắc nghiệm vận dụng</option>
              <option value="theory">Lý thuyết kiểm tra bài</option>
            </select>
            <div className="relative flex-1 sm:flex-initial">
              <Search className="pointer-events-none absolute left-2.5 top-2 h-3.5 w-3.5 text-slate-400" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm nội dung câu hỏi..."
                className="h-8 w-full border-2 pl-8 text-xs sm:w-52"
              />
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-3 pt-4">
          {filteredQuestions.length === 0 ? (
            <div className="py-10 text-center text-sm font-medium text-slate-500 dark:text-slate-400">
              Không tìm thấy câu hỏi nào phù hợp với bộ lọc hiện tại.
            </div>
          ) : (
            <div className="max-h-[540px] space-y-2.5 overflow-x-auto overflow-y-auto pr-1">
              {filteredQuestions.slice(0, 120).map((q) => (
                <div
                  key={q.id}
                  className="rounded-2xl border-2 border-slate-200/90 bg-slate-50/60 p-3.5 text-xs transition hover:border-teal-300 dark:border-slate-700/80 dark:bg-slate-950/60 dark:hover:border-teal-700"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <Badge variant="outline" className="text-[10px]">
                        Toán {q.grade}
                      </Badge>
                      <Badge
                        className={`text-[10px] ${
                          q.question_type === 'theory'
                            ? 'bg-purple-100 text-purple-800 dark:bg-purple-900/40 dark:text-purple-300'
                            : 'bg-teal-100 text-teal-800 dark:bg-teal-900/40 dark:text-teal-300'
                        }`}
                      >
                        {q.question_type === 'theory' ? 'Lý thuyết' : 'Trắc nghiệm'}
                      </Badge>
                      <span className="font-semibold text-slate-500">{q.chapter_title}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Button
                        variant="outline"
                        size="sm"
                        className="h-7 border-2 border-sky-300 px-2 text-xs font-bold text-sky-700 hover:bg-sky-50 dark:border-sky-700 dark:text-sky-300 dark:hover:bg-sky-950/60"
                        onClick={() =>
                          setEditModal({
                            open: true,
                            id: q.id,
                            grade: q.grade,
                            chapter_id: q.chapter_id,
                            chapter_title: q.chapter_title,
                            question_type: q.question_type,
                            difficulty: q.difficulty,
                            stem: q.stem,
                            opt_a: q.opt_a,
                            opt_b: q.opt_b,
                            opt_c: q.opt_c,
                            opt_d: q.opt_d,
                            correct_opt: q.correct_opt,
                            explanation: q.explanation || '',
                            image_url: q.image_url || '',
                            saving: false,
                          })
                        }
                      >
                        <Pencil className="mr-1 h-3 w-3" /> Sửa
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="h-7 border-2 border-rose-300 px-2 text-xs font-bold text-rose-600 hover:bg-rose-50 dark:border-rose-700 dark:text-rose-300 dark:hover:bg-rose-950/60"
                        onClick={() => void handleDeleteQuestion(q.id)}
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>

                  <div className="mt-2 text-sm font-semibold text-slate-900 dark:text-white">
                    <RichMathText text={q.stem} />
                  </div>

                  <div className="mt-2 grid gap-1.5 sm:grid-cols-4">
                    {(['A', 'B', 'C', 'D'] as const).map((k) => {
                      const val = k === 'A' ? q.opt_a : k === 'B' ? q.opt_b : k === 'C' ? q.opt_c : q.opt_d;
                      const isAns = q.correct_opt === k;
                      return (
                        <div
                          key={k}
                          className={`rounded-lg border px-2.5 py-1.5 ${
                            isAns
                              ? 'border-emerald-400 bg-emerald-50 font-bold text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-200'
                              : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
                          }`}
                        >
                          <span className="mr-1 font-extrabold">{k}.</span>
                          <RichMathText text={val} className="inline" />
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
              {filteredQuestions.length > 120 && (
                <div className="py-2 text-center text-xs text-slate-500">
                  Đang hiển thị 120/{filteredQuestions.length} câu. Chọn 1 Chặng hoặc gõ từ khóa để lọc chi tiết hơn.
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Game Leaderboard Card */}
      <Card className="border-2 border-amber-300/70 bg-white shadow-sm dark:border-amber-800/70 dark:bg-slate-900/90">
        <CardHeader className="border-b border-amber-200/70 pb-3 dark:border-amber-900/50">
          <CardTitle className="flex items-center gap-2 text-sm font-extrabold text-slate-900 dark:text-white">
            <Trophy className="h-4 w-4 text-amber-500" />
            Bảng Xếp Hạng Học Sinh trong Trò Chơi ({overview?.leaderboard?.length || 0})
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-3">
          {(overview?.leaderboard || []).length === 0 ? (
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Chưa có học sinh nào thi Lần 1 trong Trò chơi.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] text-left text-xs">
                <thead>
                  <tr className="border-b-2 border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-300">
                    <th className="py-2 pr-3 font-extrabold">Hạng</th>
                    <th className="py-2 pr-3 font-extrabold">Mã HS</th>
                    <th className="py-2 pr-3 font-extrabold">Họ và tên</th>
                    <th className="py-2 pr-3 text-right font-extrabold">Tổng Sao</th>
                    <th className="py-2 pr-3 text-right font-extrabold">Kim cương</th>
                    <th className="py-2 text-right font-extrabold">Tổng XP</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/80 dark:divide-slate-800">
                  {(overview?.leaderboard || []).map((r, i) => (
                    <tr key={r.user_id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                      <td className="py-2 pr-3 font-extrabold text-slate-900 dark:text-white">#{r.rank || i + 1}</td>
                      <td className="py-2 pr-3 font-mono font-semibold text-slate-700 dark:text-slate-300">{r.code}</td>
                      <td className="py-2 pr-3 font-bold text-slate-900 dark:text-slate-100">{r.full_name}</td>
                      <td className="py-2 pr-3 text-right font-semibold">{r.total_stars ?? 0} ⭐</td>
                      <td className="py-2 pr-3 text-right font-semibold">{r.diamonds} 💎</td>
                      <td className="py-2 text-right font-extrabold text-teal-700 dark:text-teal-300">
                        {r.total_xp} XP
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* ADD / EDIT QUESTION MODAL */}
      <Dialog open={editModal.open} onOpenChange={(v) => setEditModal((m) => ({ ...m, open: v }))}>
        <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editModal.id ? 'Chỉnh sửa câu hỏi Trò chơi' : 'Thêm câu hỏi mới vào Trò chơi'}</DialogTitle>
          </DialogHeader>
          <div className="grid gap-3 py-2">
            <div className="grid gap-3 sm:grid-cols-3">
              <div>
                <Label className="text-xs">Khối lớp</Label>
                <select
                  value={editModal.grade}
                  onChange={(e) => setEditModal((m) => ({ ...m, grade: Number(e.target.value) }))}
                  className="mt-1 h-9 w-full rounded-md border px-2 text-sm dark:bg-slate-900"
                >
                  {[6, 7, 8, 9].map((g) => (
                    <option key={g} value={g}>
                      Toán {g}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <Label className="text-xs">Loại câu hỏi</Label>
                <select
                  value={editModal.question_type}
                  onChange={(e) =>
                    setEditModal((m) => ({ ...m, question_type: e.target.value as 'practice' | 'theory' }))
                  }
                  className="mt-1 h-9 w-full rounded-md border px-2 text-sm dark:bg-slate-900"
                >
                  <option value="practice">Trắc nghiệm vận dụng</option>
                  <option value="theory">Lý thuyết kiểm tra bài</option>
                </select>
              </div>
              <div>
                <Label className="text-xs">Độ khó</Label>
                <select
                  value={editModal.difficulty}
                  onChange={(e) =>
                    setEditModal((m) => ({ ...m, difficulty: e.target.value as 'easy' | 'medium' | 'hard' }))
                  }
                  className="mt-1 h-9 w-full rounded-md border px-2 text-sm dark:bg-slate-900"
                >
                  <option value="easy">Cơ bản</option>
                  <option value="medium">Thông hiểu</option>
                  <option value="hard">Nâng cao</option>
                </select>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <Label className="text-xs">Chọn Chặng/Chương có sẵn</Label>
                <select
                  value={editModal.chapter_id}
                  onChange={(e) => {
                    const ch = (overview?.chaptersSummary || []).find((c) => c.chapter_id === e.target.value);
                    setEditModal((m) => ({
                      ...m,
                      chapter_id: e.target.value,
                      chapter_title: ch?.chapter_title || m.chapter_title,
                    }));
                  }}
                  className="mt-1 h-9 w-full rounded-md border px-2 text-xs dark:bg-slate-900"
                >
                  {(overview?.chaptersSummary || [])
                    .filter((c) => c.grade === editModal.grade)
                    .map((c) => (
                      <option key={c.chapter_id} value={c.chapter_id}>
                        {c.chapter_title}
                      </option>
                    ))}
                </select>
              </div>
              <div>
                <Label className="text-xs">Hoặc tên Chặng hiển thị</Label>
                <Input
                  value={editModal.chapter_title}
                  onChange={(e) => setEditModal((m) => ({ ...m, chapter_title: e.target.value }))}
                  className="mt-1 h-9 text-xs"
                />
              </div>
            </div>

            <div>
              <Label className="text-xs">Nội dung câu hỏi (Dùng $...$ để viết công thức Toán)</Label>
              <textarea
                rows={3}
                value={editModal.stem}
                onChange={(e) => setEditModal((m) => ({ ...m, stem: e.target.value }))}
                placeholder="VD: Nghiệm của phương trình $2x - 6 = 0$ là:"
                className="mt-1 w-full rounded-md border p-2.5 text-sm dark:bg-slate-900"
              />
              {editModal.stem && (
                <div className="mt-1.5 rounded-lg border border-teal-200 bg-teal-50/50 p-2 text-xs dark:border-teal-800 dark:bg-teal-950/30">
                  <span className="font-bold text-teal-700 dark:text-teal-300">Xem trước: </span>
                  <RichMathText text={editModal.stem} className="inline" />
                </div>
              )}
            </div>

            <div className="grid gap-2 sm:grid-cols-2">
              {(['A', 'B', 'C', 'D'] as const).map((k) => {
                const field = k === 'A' ? 'opt_a' : k === 'B' ? 'opt_b' : k === 'C' ? 'opt_c' : 'opt_d';
                return (
                  <div key={k}>
                    <Label className="text-xs">Đáp án {k}</Label>
                    <Input
                      value={editModal[field]}
                      onChange={(e) => setEditModal((m) => ({ ...m, [field]: e.target.value }))}
                      className="mt-1 h-9 text-sm"
                    />
                  </div>
                );
              })}
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <Label className="text-xs">Đáp án ĐÚNG</Label>
                <select
                  value={editModal.correct_opt}
                  onChange={(e) =>
                    setEditModal((m) => ({ ...m, correct_opt: e.target.value as 'A' | 'B' | 'C' | 'D' }))
                  }
                  className="mt-1 h-9 w-full rounded-md border px-2 text-sm font-bold dark:bg-slate-900"
                >
                  <option value="A">Đáp án A</option>
                  <option value="B">Đáp án B</option>
                  <option value="C">Đáp án C</option>
                  <option value="D">Đáp án D</option>
                </select>
              </div>
              <div>
                <Label className="text-xs">Hình minh họa (tuỳ chọn)</Label>
                <div className="mt-1 flex items-center gap-2">
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium hover:bg-slate-50 dark:border-slate-700">
                    <ImagePlus className="h-3.5 w-3.5" />
                    Chọn ảnh hình học
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={async (e) => {
                        const f = e.target.files?.[0];
                        if (!f) return;
                        const dataUrl = await compressImageToDataUrl(f, 900, 0.78);
                        setEditModal((m) => ({ ...m, image_url: dataUrl }));
                      }}
                    />
                  </label>
                  {editModal.image_url && (
                    <button
                      type="button"
                      onClick={() => setEditModal((m) => ({ ...m, image_url: '' }))}
                      className="text-xs text-rose-600 hover:underline"
                    >
                      Xóa ảnh
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div>
              <Label className="text-xs">Giải thích ngắn gọn sau khi học sinh trả lời</Label>
              <textarea
                rows={2}
                value={editModal.explanation}
                onChange={(e) => setEditModal((m) => ({ ...m, explanation: e.target.value }))}
                className="mt-1 w-full rounded-md border p-2 text-xs dark:bg-slate-900"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditModal((m) => ({ ...m, open: false }))}>
              Hủy
            </Button>
            <Button disabled={editModal.saving} onClick={() => void handleSaveQuestion()}>
              {editModal.saving ? 'Đang lưu...' : 'Lưu câu hỏi'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* BULK IMPORT MODAL (.docx, .txt, .csv, paste) */}
      <Dialog open={bulkOpen} onOpenChange={setBulkOpen}>
        <DialogContent className="max-h-[90vh] max-w-3xl overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <FileSpreadsheet className="h-5 w-5 text-teal-600" />
              Nhập hàng loạt câu hỏi từ Word (.docx), Text (.txt), CSV
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4 py-2 text-xs">
            <div className="rounded-xl border border-teal-200 bg-teal-50/70 p-3 text-teal-900 dark:border-teal-800 dark:bg-teal-950/30 dark:text-teal-200">
              <strong>Mẹo định dạng Word/Text chuẩn:</strong> Mỗi câu bắt đầu bằng <code>Câu 1: ...</code>, theo sau là{' '}
              <code>A. ... B. ... C. ... D. ...</code> và dòng <code>Đáp án: A</code> (hoặc <code>Giải thích: ...</code>
              ). Hệ thống sẽ tự động kiểm tra và loại bỏ câu bị trùng lặp đáp án A/B/C/D!
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <div>
                <Label className="text-xs">Khối lớp nhận</Label>
                <select
                  value={bulkGrade}
                  onChange={(e) => setBulkGrade(Number(e.target.value))}
                  className="mt-1 h-9 w-full rounded-md border px-2 text-xs dark:bg-slate-900"
                >
                  {[6, 7, 8, 9].map((g) => (
                    <option key={g} value={g}>
                      Toán {g}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <Label className="text-xs">Chọn Chặng/Chương</Label>
                <select
                  value={bulkChapterId}
                  onChange={(e) => {
                    const ch = (overview?.chaptersSummary || []).find((c) => c.chapter_id === e.target.value);
                    setBulkChapterId(e.target.value);
                    if (ch) setBulkChapterTitle(ch.chapter_title);
                  }}
                  className="mt-1 h-9 w-full rounded-md border px-2 text-xs dark:bg-slate-900"
                >
                  <option value="">-- Tạo Chuyên đề mới --</option>
                  {(overview?.chaptersSummary || [])
                    .filter((c) => c.grade === bulkGrade)
                    .map((c) => (
                      <option key={c.chapter_id} value={c.chapter_id}>
                        {c.chapter_title}
                      </option>
                    ))}
                </select>
              </div>
              <div>
                <Label className="text-xs">Loại câu mặc định</Label>
                <select
                  value={bulkType}
                  onChange={(e) => setBulkType(e.target.value as 'practice' | 'theory')}
                  className="mt-1 h-9 w-full rounded-md border px-2 text-xs dark:bg-slate-900"
                >
                  <option value="practice">Trắc nghiệm vận dụng</option>
                  <option value="theory">Lý thuyết kiểm tra bài</option>
                </select>
              </div>
            </div>

            {!bulkChapterId && (
              <div>
                <Label className="text-xs">Tên Chặng/Chuyên đề mới</Label>
                <Input
                  value={bulkChapterTitle}
                  onChange={(e) => setBulkChapterTitle(e.target.value)}
                  placeholder="VD: Chuyên đề Ôn tập giữa kỳ I"
                  className="mt-1 h-9 text-xs"
                />
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-teal-500 bg-teal-50 px-4 py-2 text-xs font-bold text-teal-800 hover:bg-teal-100 dark:bg-teal-950/50 dark:text-teal-200">
                <FileText className="h-4 w-4" />
                Chọn file Word (.docx) / Text (.txt) / CSV
                <input
                  type="file"
                  accept=".docx,.txt,.csv,.tsv,.tex"
                  className="hidden"
                  onChange={(e) => void handleBulkFileUpload(e)}
                />
              </label>
              <select
                value={bulkDiff}
                onChange={(e) => setBulkDiff(e.target.value as 'easy' | 'medium' | 'hard')}
                className="h-9 rounded-md border px-2 text-xs dark:bg-slate-900"
              >
                <option value="easy">Độ khó mặc định: Cơ bản</option>
                <option value="medium">Độ khó mặc định: Thông hiểu</option>
                <option value="hard">Độ khó mặc định: Nâng cao</option>
              </select>
            </div>

            <div>
              <Label className="text-xs">Hoặc dán trực tiếp nội dung từ Word vào đây:</Label>
              <textarea
                rows={7}
                value={bulkRawText}
                onChange={(e) => setBulkRawText(e.target.value)}
                placeholder={'Câu 1: Kết quả của $2^3$ là:\nA. 6\nB. 8\nC. 9\nD. 5\nĐáp án: B\nGiải thích: $2^3 = 2 \\cdot 2 \\cdot 2 = 8$.'}
                className="mt-1 w-full rounded-lg border p-3 font-mono text-xs dark:bg-slate-900"
              />
            </div>

            {bulkParsed.length > 0 && (
              <div className="rounded-xl border p-3 dark:border-slate-800">
                <div className="mb-2 flex items-center justify-between font-bold">
                  <span>
                    Bản xem trước bóc tách: <span className="text-emerald-600">{validBulkCount} câu hợp lệ</span> /{' '}
                    {bulkParsed.length} câu tìm thấy
                  </span>
                </div>
                <div className="max-h-52 space-y-2 overflow-y-auto">
                  {bulkParsed.slice(0, 30).map((item, idx) => (
                    <div
                      key={idx}
                      className={`flex items-start justify-between gap-2 rounded-lg border p-2 ${
                        item.valid
                          ? 'border-emerald-200 bg-emerald-50/40 dark:border-emerald-900/50 dark:bg-emerald-950/20'
                          : 'border-rose-200 bg-rose-50/60 dark:border-rose-900/50 dark:bg-rose-950/20'
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="font-bold">
                          #{idx + 1}. {item.stem.slice(0, 120)}
                        </div>
                        {item.valid ? (
                          <div className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-300">
                            Đáp án đúng: <strong>{item.correct_opt}</strong> • A: {item.opt_a} | B: {item.opt_b}
                          </div>
                        ) : (
                          <div className="mt-0.5 flex items-center gap-1 text-[11px] font-semibold text-rose-600">
                            <AlertTriangle className="h-3 w-3" /> {item.reason}
                          </div>
                        )}
                      </div>
                      {item.valid ? (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                      ) : (
                        <X className="h-4 w-4 shrink-0 text-rose-600" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setBulkOpen(false)}>
              Đóng
            </Button>
            <Button
              disabled={bulkImporting || validBulkCount === 0}
              className="bg-teal-600 hover:bg-teal-700"
              onClick={() => void handleConfirmBulkImport()}
            >
              {bulkImporting ? 'Đang nhập...' : `Nhập ${validBulkCount} câu hợp lệ vào Kho`}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
