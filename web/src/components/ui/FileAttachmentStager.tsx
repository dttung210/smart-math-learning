import React, { useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  ExternalLink,
  FileArchive,
  FileSpreadsheet,
  FileText,
  HardDrive,
  Image as ImageIcon,
  Link2,
  Loader2,
  Paperclip,
  Presentation,
  Upload,
  X,
} from 'lucide-react';
import { apiRequest } from '@/lib/api';
import { cn } from '@/lib/utils';

export const MAX_ATTACHMENT_BYTES = 1572864; // 1.5 MB
export const ALLOWED_ATTACHMENT_ACCEPT =
  '.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.csv,.md,.zip,.rar,.7z,.png,.jpg,.jpeg,.webp,.gif';

const ALLOWED_EXTS = new Set([
  '.pdf',
  '.doc',
  '.docx',
  '.xls',
  '.xlsx',
  '.ppt',
  '.pptx',
  '.txt',
  '.csv',
  '.md',
  '.zip',
  '.rar',
  '.7z',
  '.png',
  '.jpg',
  '.jpeg',
  '.webp',
  '.gif',
]);

const BLOCKED_EXTS = new Set([
  '.exe',
  '.bat',
  '.cmd',
  '.msi',
  '.sh',
  '.ps1',
  '.vbs',
  '.js',
  '.html',
  '.htm',
  '.svg',
  '.php',
  '.scr',
]);

export interface UploadedAttachment {
  id: string;
  file_name: string;
  mime_type: string;
  file_size: number;
  drive_url?: string | null;
  expires_at?: string;
}

export interface StagedAttachmentItem {
  localId: string;
  file?: File;
  fileName: string;
  mimeType: string;
  fileSize: number;
  dataBase64?: string;
  driveUrl?: string;
  status: 'ready' | 'uploading' | 'uploaded' | 'error';
  errorMsg?: string;
  uploaded?: UploadedAttachment;
}

function getFileExtension(name: string): string {
  const clean = name.trim().replace(/\.+$/, '');
  const idx = clean.lastIndexOf('.');
  return idx >= 0 ? clean.slice(idx).toLowerCase() : '';
}

export function formatAttachmentSize(bytes: number): string {
  if (!bytes || bytes <= 0) return '0 KB';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function getFileVisualMeta(fileName: string, mimeType: string, isDrive?: boolean) {
  if (isDrive) {
    return {
      icon: HardDrive,
      badgeClass: 'bg-sky-100 text-sky-700 dark:bg-sky-950/70 dark:text-sky-300',
      label: 'Drive',
    };
  }
  const ext = getFileExtension(fileName);
  const mime = (mimeType || '').toLowerCase();

  if (ext === '.pdf' || mime.includes('pdf')) {
    return {
      icon: FileText,
      badgeClass: 'bg-rose-100 text-rose-700 dark:bg-rose-950/70 dark:text-rose-300',
      label: 'PDF',
    };
  }
  if (ext === '.doc' || ext === '.docx' || mime.includes('wordprocessingml') || mime.includes('msword')) {
    return {
      icon: FileText,
      badgeClass: 'bg-blue-100 text-blue-700 dark:bg-blue-950/70 dark:text-blue-300',
      label: 'Word',
    };
  }
  if (ext === '.xls' || ext === '.xlsx' || ext === '.csv' || mime.includes('spreadsheet') || mime.includes('excel')) {
    return {
      icon: FileSpreadsheet,
      badgeClass: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300',
      label: 'Excel',
    };
  }
  if (ext === '.ppt' || ext === '.pptx' || mime.includes('presentation') || mime.includes('powerpoint')) {
    return {
      icon: Presentation,
      badgeClass: 'bg-orange-100 text-orange-700 dark:bg-orange-950/70 dark:text-orange-300',
      label: 'PPT',
    };
  }
  if (ext === '.zip' || ext === '.rar' || ext === '.7z' || mime.includes('zip') || mime.includes('rar') || mime.includes('7z')) {
    return {
      icon: FileArchive,
      badgeClass: 'bg-violet-100 text-violet-700 dark:bg-violet-950/70 dark:text-violet-300',
      label: 'ZIP',
    };
  }
  if (mime.startsWith('image/') || ['.png', '.jpg', '.jpeg', '.webp', '.gif'].includes(ext)) {
    return {
      icon: ImageIcon,
      badgeClass: 'bg-teal-100 text-teal-700 dark:bg-teal-950/70 dark:text-teal-300',
      label: 'Ảnh',
    };
  }
  return {
    icon: FileText,
    badgeClass: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
    label: 'Tệp',
  };
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Không đọc được dữ liệu tệp.'));
      }
    };
    reader.onerror = () => reject(new Error('Lỗi đọc tệp từ thiết bị.'));
    reader.readAsDataURL(file);
  });
}

function validateGoogleDriveUrl(rawUrl: string): { ok: true; url: string } | { ok: false; error: string } {
  const trimmed = rawUrl.trim();
  if (!trimmed) return { ok: false, error: 'Vui lòng dán liên kết Google Drive.' };
  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return { ok: false, error: 'Liên kết Google Drive không hợp lệ.' };
  }
  if (
    parsed.protocol !== 'https:' ||
    (parsed.hostname !== 'drive.google.com' && parsed.hostname !== 'docs.google.com')
  ) {
    return {
      ok: false,
      error: 'Chỉ chấp nhận liên kết https://drive.google.com/... hoặc https://docs.google.com/...',
    };
  }
  return { ok: true, url: trimmed };
}

export async function uploadStagedAttachments(
  items: StagedAttachmentItem[],
  scope: 'dm' | 'forum',
  studentId?: string
): Promise<string[]> {
  if (!items || items.length === 0) return [];

  const results = await Promise.all(
    items.map(async (item) => {
      if (item.status === 'uploaded' && item.uploaded?.id) {
        return item.uploaded.id;
      }
      if (item.status === 'error') {
        throw new Error(item.errorMsg || `Tệp "${item.fileName}" đang bị lỗi, vui lòng xóa hoặc chọn lại.`);
      }
      const res = await apiRequest<{ ok: true; attachment: UploadedAttachment }>(
        '/api/attachments/upload',
        'POST',
        {
          scope,
          studentId: studentId || undefined,
          fileName: item.fileName,
          mimeType: item.mimeType,
          dataBase64: item.dataBase64 || undefined,
          driveUrl: item.driveUrl || undefined,
        }
      );
      return res.attachment.id;
    })
  );

  return results;
}

export function FileAttachmentStager({
  scope,
  studentId: _studentId,
  items,
  onChange,
  maxFiles = 3,
  disabled = false,
  compact = false,
}: {
  scope: 'dm' | 'forum';
  studentId?: string;
  items: StagedAttachmentItem[];
  onChange: (next: StagedAttachmentItem[]) => void;
  maxFiles?: number;
  disabled?: boolean;
  compact?: boolean;
}) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [dragging, setDragging] = useState(false);
  const [localError, setLocalError] = useState('');
  const [suggestDrive, setSuggestDrive] = useState(false);
  const [showDriveForm, setShowDriveForm] = useState(false);
  const [driveUrlInput, setDriveUrlInput] = useState('');
  const [driveNameInput, setDriveNameInput] = useState('');

  async function handleFiles(fileList: FileList | File[]) {
    if (disabled) return;
    setLocalError('');
    setSuggestDrive(false);

    const incoming = Array.from(fileList);
    if (incoming.length === 0) return;

    const remainingSlots = maxFiles - items.length;
    if (remainingSlots <= 0) {
      setLocalError(`Tối đa chỉ đính kèm ${maxFiles} tệp cho mỗi lần gửi.`);
      return;
    }

    const toProcess = incoming.slice(0, remainingSlots);
    const errors: string[] = [];
    const stagedToAdd: StagedAttachmentItem[] = [];

    if (incoming.length > remainingSlots) {
      errors.push(`Chỉ nhận thêm tối đa ${remainingSlots} tệp (giới hạn ${maxFiles} tệp/lần).`);
    }

    for (const file of toProcess) {
      const ext = getFileExtension(file.name);
      if (BLOCKED_EXTS.has(ext)) {
        errors.push(`Không cho phép tệp nguy hiểm (${ext}): ${file.name}`);
        continue;
      }
      if (!ext || !ALLOWED_EXTS.has(ext)) {
        errors.push(`Định dạng chưa hỗ trợ: ${file.name}`);
        continue;
      }
      if (file.size > MAX_ATTACHMENT_BYTES) {
        errors.push(
          `Tệp "${file.name}" (${formatAttachmentSize(file.size)}) vượt quá giới hạn 1.5 MB.`
        );
        setSuggestDrive(true);
        continue;
      }

      try {
        const dataUrl = await readFileAsDataUrl(file);
        stagedToAdd.push({
          localId: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          file,
          fileName: file.name,
          mimeType: file.type || 'application/octet-stream',
          fileSize: file.size,
          dataBase64: dataUrl,
          status: 'ready',
        });
      } catch (err: any) {
        errors.push(err?.message || `Không đọc được tệp ${file.name}`);
      }
    }

    if (errors.length > 0) {
      setLocalError(errors.join(' '));
    }
    if (stagedToAdd.length > 0) {
      onChange([...items, ...stagedToAdd]);
    }
  }

  function handleAddDriveLink() {
    setLocalError('');
    if (items.length >= maxFiles) {
      setLocalError(`Tối đa chỉ đính kèm ${maxFiles} tệp cho mỗi lần gửi.`);
      return;
    }
    const check = validateGoogleDriveUrl(driveUrlInput);
    if (!check.ok) {
      setLocalError(check.error);
      return;
    }
    const cleanName = driveNameInput.trim() || 'Tài liệu Google Drive';
    const newItem: StagedAttachmentItem = {
      localId: `drv-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      fileName: cleanName,
      mimeType: 'text/uri-list',
      fileSize: 0,
      driveUrl: check.url,
      status: 'ready',
    };
    onChange([...items, newItem]);
    setDriveUrlInput('');
    setDriveNameInput('');
    setShowDriveForm(false);
    setSuggestDrive(false);
  }

  function handleRemove(localId: string) {
    onChange(items.filter((it) => it.localId !== localId));
    setLocalError('');
  }

  return (
    <div className="space-y-2.5" data-scope={scope}>
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept={ALLOWED_ATTACHMENT_ACCEPT}
        className="hidden"
        disabled={disabled}
        onChange={(e) => {
          if (e.target.files) {
            void handleFiles(e.target.files);
          }
          e.target.value = '';
        }}
      />

      {/* Toolbar & Dropzone */}
      <div
        onDragOver={(e) => {
          if (disabled) return;
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          if (!disabled && e.dataTransfer?.files) {
            void handleFiles(e.dataTransfer.files);
          }
        }}
        className={cn(
          'rounded-xl border border-dashed transition-all',
          compact ? 'p-2.5' : 'p-3',
          dragging
            ? 'border-primary bg-sky-50/90 dark:border-sky-400 dark:bg-sky-950/40'
            : 'border-slate-300 bg-slate-50/80 dark:border-slate-700 dark:bg-slate-800/50',
          disabled && 'pointer-events-none opacity-60'
        )}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={disabled || items.length >= maxFiles}
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-800 shadow-2xs transition hover:border-slate-400 hover:bg-slate-100 disabled:opacity-50 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
            >
              <Paperclip className="h-3.5 w-3.5 text-primary" />
              <span>Đính kèm Tệp (PDF, Word, Excel, Ảnh, ZIP...)</span>
            </button>

            <button
              type="button"
              disabled={disabled || items.length >= maxFiles}
              onClick={() => {
                setShowDriveForm((v) => !v);
                setLocalError('');
              }}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition disabled:opacity-50',
                showDriveForm || suggestDrive
                  ? 'border-sky-500 bg-sky-50 text-sky-900 dark:border-sky-400 dark:bg-sky-950/60 dark:text-sky-200'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
              )}
            >
              <Link2 className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
              <span>+ Link Google Drive</span>
            </button>
          </div>

          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
            <Upload className="h-3 w-3" />
            <span>
              Tối đa {maxFiles} tệp • ≤ 1.5 MB/tệp ({items.length}/{maxFiles})
            </span>
          </span>
        </div>

        {/* Inline Google Drive Link Input */}
        {showDriveForm && (
          <div className="mt-2.5 flex flex-col gap-2 rounded-lg border border-sky-200 bg-white p-2.5 dark:border-sky-800 dark:bg-slate-900 sm:flex-row sm:items-center">
            <input
              type="url"
              value={driveUrlInput}
              onChange={(e) => setDriveUrlInput(e.target.value)}
              placeholder="Dán link https://drive.google.com/... hoặc https://docs.google.com/..."
              className="h-8 min-w-0 flex-1 rounded-lg border border-slate-300 bg-slate-50 px-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-primary focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
            <input
              type="text"
              value={driveNameInput}
              onChange={(e) => setDriveNameInput(e.target.value)}
              placeholder="Tên hiển thị (tùy chọn)"
              className="h-8 w-full rounded-lg border border-slate-300 bg-slate-50 px-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-primary focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 sm:w-44"
            />
            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                onClick={handleAddDriveLink}
                className="editorial-btn-primary inline-flex h-8 items-center justify-center rounded-lg px-3 text-xs font-extrabold"
              >
                Thêm link
              </button>
              <button
                type="button"
                onClick={() => setShowDriveForm(false)}
                className="inline-flex h-8 items-center justify-center rounded-lg border border-slate-300 bg-slate-100 px-2.5 text-xs font-bold text-slate-700 hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                Hủy
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Error Message + Drive Suggestion */}
      {localError && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-rose-300 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-800 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-200">
          <div className="flex items-center gap-1.5">
            <AlertCircle className="h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
            <span>{localError}</span>
          </div>
          {suggestDrive && !showDriveForm && (
            <button
              type="button"
              onClick={() => setShowDriveForm(true)}
              className="rounded-lg bg-rose-600 px-2.5 py-1 text-[11px] font-extrabold text-white transition hover:bg-rose-700"
            >
              Dán Link Google Drive ngay
            </button>
          )}
        </div>
      )}

      {/* Staged Waiting Tray */}
      {items.length > 0 && (
        <div className="space-y-1.5">
          <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-300">
            Khay chờ xác nhận gửi ({items.length}/{maxFiles})
          </div>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => {
              const meta = getFileVisualMeta(item.fileName, item.mimeType, Boolean(item.driveUrl));
              const Icon = meta.icon;
              return (
                <div
                  key={item.localId}
                  className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white p-2.5 shadow-2xs dark:border-slate-700 dark:bg-slate-900"
                >
                  <div className="flex min-w-0 flex-1 items-center gap-2.5">
                    <span className={cn('flex h-8 w-8 shrink-0 items-center justify-center rounded-lg', meta.badgeClass)}>
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-xs font-bold text-slate-900 dark:text-slate-100" title={item.fileName}>
                        {item.fileName}
                      </div>
                      <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[10px] font-semibold">
                        <span className="text-slate-500 dark:text-slate-400">
                          {item.driveUrl ? 'Google Drive' : formatAttachmentSize(item.fileSize)}
                        </span>
                        <span>•</span>
                        {item.status === 'uploading' ? (
                          <span className="inline-flex items-center gap-0.5 text-sky-700 dark:text-sky-300">
                            <Loader2 className="h-2.5 w-2.5 animate-spin" /> Đang tải...
                          </span>
                        ) : item.status === 'uploaded' ? (
                          <span className="inline-flex items-center gap-0.5 text-emerald-700 dark:text-emerald-300">
                            <CheckCircle2 className="h-2.5 w-2.5" /> Đã tải lên
                          </span>
                        ) : item.status === 'error' ? (
                          <span className="text-rose-600 dark:text-rose-400">Lỗi tệp</span>
                        ) : (
                          <span className="rounded bg-amber-100 px-1.5 py-0.5 text-amber-900 dark:bg-amber-950/70 dark:text-amber-200">
                            Chờ xác nhận gửi
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={disabled || item.status === 'uploading'}
                    onClick={() => handleRemove(item.localId)}
                    aria-label={`Xóa tệp ${item.fileName}`}
                    title="Xóa khỏi khay chờ"
                    className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-slate-400 transition hover:bg-rose-50 hover:text-rose-600 disabled:opacity-40 dark:hover:bg-rose-950/60 dark:hover:text-rose-400"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export function AttachmentList({
  attachments,
  dark = false,
}: {
  attachments?: UploadedAttachment[];
  dark?: boolean;
}) {
  if (!attachments || attachments.length === 0) return null;

  return (
    <div className="mt-2.5 flex flex-wrap gap-2">
      {attachments.map((att) => {
        const isDrive = Boolean(att.drive_url);
        const meta = getFileVisualMeta(att.file_name, att.mime_type, isDrive);
        const Icon = meta.icon;
        const href = isDrive ? att.drive_url! : `/api/attachments/${encodeURIComponent(att.id)}`;
        return (
          <a
            key={att.id}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            download={isDrive ? undefined : att.file_name}
            className={cn(
              'group inline-flex max-w-full items-center gap-2.5 rounded-xl border px-3 py-2 text-left transition',
              dark
                ? 'border-white/20 bg-white/10 text-white hover:bg-white/20'
                : 'border-slate-200 bg-slate-50 text-slate-900 hover:border-slate-400 hover:bg-white dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100 dark:hover:border-slate-500 dark:hover:bg-slate-800'
            )}
          >
            <span className={cn('flex h-8 w-8 shrink-0 items-center justify-center rounded-lg', meta.badgeClass)}>
              <Icon className="h-4 w-4" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block max-w-[200px] truncate text-xs font-bold">{att.file_name}</span>
              <span
                className={cn(
                  'mt-0.5 flex items-center gap-1.5 text-[10px] font-semibold',
                  dark ? 'text-slate-200/80' : 'text-slate-500 dark:text-slate-400'
                )}
              >
                <span>{isDrive ? 'Link Google Drive' : formatAttachmentSize(att.file_size)}</span>
                <span>•</span>
                <span>Lưu 10 ngày</span>
              </span>
            </span>
            {isDrive ? (
              <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-70 transition group-hover:opacity-100" />
            ) : (
              <Download className="h-3.5 w-3.5 shrink-0 opacity-70 transition group-hover:opacity-100" />
            )}
          </a>
        );
      })}
    </div>
  );
}
