import { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  DatabaseBackup,
  Download,
  FolderOpen,
  Globe,
  Library,
  Loader2,
  Plus,
  RefreshCw,
  ShieldCheck,
  Trash2,
  Upload,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { cn } from '@/lib/utils';

declare global {
  interface Window {
    google?: any;
  }
}

type Status = 'draft' | 'published' | 'hidden';
type NodeLevel = 'course' | 'chapter' | 'lesson' | 'topic';

interface LocalNode {
  id: string;
  title: string;
  sort_order: number;
  status: Status;
  drive_folder_id?: string;
  course_id?: string;
  chapter_id?: string;
  lesson_id?: string;
}

interface LocalVideo {
  id: string;
  topic_id: string;
  title: string;
  drive_file_id: string;
  sort_order: number;
  status: Status;
}

interface AdminData {
  version: string;
  updatedAt: string;
  settings: {
    rootFolderId: string;
    googleClientId: string;
    ownerEmail: string;
  };
  courses: LocalNode[];
  chapters: LocalNode[];
  lessons: LocalNode[];
  topics: LocalNode[];
  videos: LocalVideo[];
}

interface GitInfo {
  ok: boolean;
  branch?: string;
  remote?: string;
  hasRemote?: boolean;
  dirty?: boolean;
}

async function localApi<T = any>(path: string, method: 'GET' | 'POST' = 'GET', body?: unknown): Promise<T> {
  const res = await fetch(path, {
    method,
    headers: body !== undefined ? { 'Content-Type': 'application/json' } : undefined,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
  const json = await res.json().catch(() => ({ ok: false, error: `Lỗi HTTP ${res.status}` }));
  if (!res.ok || json.ok === false) throw new Error(json.error || `Lỗi ${res.status}`);
  return json as T;
}

function makeId(prefix: string) {
  return `${prefix}_${Math.random().toString(36).slice(2, 10).toUpperCase()}`;
}

export function AdminDashboard() {
  const [loading, setLoading] = useState(true);
  const [isLocalAvailable, setIsLocalAvailable] = useState(false);
  const [data, setData] = useState<AdminData | null>(null);
  const [gitInfo, setGitInfo] = useState<GitInfo>({ ok: false });
  const [backups, setBackups] = useState<string[]>([]);

  const driveTokenRef = useRef<{ token: string; expiresAt: number }>({ token: '', expiresAt: 0 });
  const [driveConnected, setDriveConnected] = useState(false);
  const [driveQuota, setDriveQuota] = useState<{ usageGB: string; limitTB: string } | null>(null);

  const [selCourse, setSelCourse] = useState('');
  const [selChapter, setSelChapter] = useState('');
  const [selLesson, setSelLesson] = useState('');
  const [selTopic, setSelTopic] = useState('');

  const [toast, setToast] = useState('');
  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast((cur) => (cur === msg ? '' : cur)), 5000);
  };

  // Modals
  const [nodeModal, setNodeModal] = useState<{
    open: boolean;
    level: NodeLevel;
    id: string;
    title: string;
    status: Status;
  }>({ open: false, level: 'course', id: '', title: '', status: 'published' });

  const [publishModal, setPublishModal] = useState<{ open: boolean; videoId: string; title: string }>({
    open: false,
    videoId: '',
    title: '',
  });

  const [manualModal, setManualModal] = useState<{ open: boolean; fileIdOrUrl: string; title: string }>({
    open: false,
    fileIdOrUrl: '',
    title: '',
  });

  // Upload state
  const [uploadFiles, setUploadFiles] = useState<File[]>([]);
  const [uploading, setUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState('');
  const [uploadPct, setUploadPct] = useState(0);
  const [publishingGit, setPublishingGit] = useState(false);

  // Settings form
  const [clientIdInput, setClientIdInput] = useState('');
  const [ownerInput, setOwnerInput] = useState('');

  async function refreshStatus() {
    const res = await localApi<{ ok: true; data: AdminData; git: GitInfo; backups: string[] }>(
      '/local-api/status',
      'GET'
    );
    setIsLocalAvailable(true);
    setData(res.data);
    setGitInfo(res.git);
    setBackups(res.backups);
    setClientIdInput(res.data.settings.googleClientId || '');
    setOwnerInput(res.data.settings.ownerEmail || 'dttung210@gmail.com');
  }

  useEffect(() => {
    refreshStatus()
      .catch(() => setIsLocalAvailable(false))
      .finally(() => setLoading(false));
  }, []);

  async function persistData(nextData: AdminData) {
    const res = await localApi<{ ok: true; data: AdminData }>('/local-api/save', 'POST', { data: nextData });
    setData(res.data);
  }

  function getDriveAccessToken(): Promise<string> {
    if (driveTokenRef.current.token && Date.now() < driveTokenRef.current.expiresAt - 30000) {
      return Promise.resolve(driveTokenRef.current.token);
    }
    const cid = data?.settings.googleClientId;
    if (!cid) {
      return Promise.reject(new Error('Chưa nhập Google OAuth Client ID trong mục Hệ thống.'));
    }
    if (!window.google?.accounts?.oauth2) {
      return Promise.reject(new Error('Chưa tải được Google Identity Services. Hãy kiểm tra kết nối mạng.'));
    }
    return new Promise((resolve, reject) => {
      const client = window.google.accounts.oauth2.initTokenClient({
        client_id: cid,
        scope: 'https://www.googleapis.com/auth/drive.file',
        hint: data?.settings.ownerEmail || '',
        callback: (resp: { access_token?: string; expires_in?: number; error?: string }) => {
          if (resp.error || !resp.access_token) {
            reject(new Error(resp.error || 'Không được cấp quyền Google Drive.'));
            return;
          }
          driveTokenRef.current = {
            token: resp.access_token,
            expiresAt: Date.now() + (Number(resp.expires_in) || 3500) * 1000,
          };
          setDriveConnected(true);
          resolve(resp.access_token);
        },
      });
      client.requestAccessToken({ prompt: '' });
    });
  }

  async function ensureDriveFolder(token: string, name: string, parentId?: string): Promise<string> {
    const qParts = [
      `name='${name.replace(/'/g, "\\'")}'`,
      `mimeType='application/vnd.google-apps.folder'`,
      'trashed=false',
    ];
    if (parentId) qParts.push(`'${parentId}' in parents`);
    const q = encodeURIComponent(qParts.join(' and '));
    const listRes = await fetch(`https://www.googleapis.com/drive/v3/files?q=${q}&fields=files(id,name)`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (listRes.ok) {
      const lj = await listRes.json();
      if (lj.files && lj.files.length > 0) return lj.files[0].id;
    }
    const createRes = await fetch('https://www.googleapis.com/drive/v3/files?fields=id', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name,
        mimeType: 'application/vnd.google-apps.folder',
        ...(parentId ? { parents: [parentId] } : {}),
      }),
    });
    if (!createRes.ok) throw new Error(`Không tạo được thư mục Drive "${name}"`);
    const created = await createRes.json();
    return created.id;
  }

  async function ensureRootFolder(token: string, curData: AdminData): Promise<string> {
    if (curData.settings.rootFolderId) return curData.settings.rootFolderId;
    const rootId = await ensureDriveFolder(token, 'SMART_MATH_LEARNING');
    await localApi('/local-api/settings', 'POST', { rootFolderId: rootId });
    curData.settings.rootFolderId = rootId;
    return rootId;
  }

  async function uploadDirectToDrive(
    file: File,
    parentFolderId: string,
    token: string,
    onProgress: (pct: number, text: string) => void
  ): Promise<string> {
    const initRes = await fetch(
      'https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable&fields=id,name,mimeType,parents',
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json; charset=UTF-8',
          'X-Upload-Content-Type': file.type || 'video/mp4',
          'X-Upload-Content-Length': String(file.size),
        },
        body: JSON.stringify({ name: file.name, parents: [parentFolderId] }),
      }
    );
    if (!initRes.ok) throw new Error(`Drive từ chối tạo phiên upload (HTTP ${initRes.status})`);
    const uploadUrl = initRes.headers.get('Location');
    if (!uploadUrl) throw new Error('Drive không trả về Location URI.');

    const chunkSize = 4 * 1024 * 1024;
    let offset = 0;
    let retries = 0;
    let created: { id?: string } | null = null;

    while (offset < file.size) {
      const end = Math.min(offset + chunkSize, file.size) - 1;
      const chunk = file.slice(offset, end + 1);
      try {
        const res = await fetch(uploadUrl, {
          method: 'PUT',
          headers: {
            'Content-Type': file.type || 'video/mp4',
            'Content-Range': `bytes ${offset}-${end}/${file.size}`,
          },
          body: chunk,
        });
        if (res.status === 200 || res.status === 201) {
          created = await res.json();
          onProgress(100, `Hoàn tất ${file.name}`);
          break;
        }
        if (res.status === 308) {
          retries = 0;
          const m = (res.headers.get('Range') || '').match(/bytes=0-(\d+)/);
          offset = m ? Number(m[1]) + 1 : end + 1;
          const pct = Math.min(99, Math.round((offset / file.size) * 100));
          onProgress(pct, `${file.name}: ${pct}%`);
        } else if (res.status === 429 || res.status >= 500) {
          throw new Error(`HTTP ${res.status}`);
        } else {
          throw new Error(`Lỗi upload HTTP ${res.status}`);
        }
      } catch (err: any) {
        retries++;
        if (retries > 5) throw err;
        const waitMs = Math.min(16000, 1000 * 2 ** retries);
        onProgress(Math.round((offset / file.size) * 100), `Thử lại sau ${waitMs / 1000}s...`);
        await new Promise((r) => setTimeout(r, waitMs));
        const qRes = await fetch(uploadUrl, {
          method: 'PUT',
          headers: { 'Content-Range': `bytes */${file.size}` },
        }).catch(() => null);
        if (qRes?.status === 308) {
          const m = (qRes.headers.get('Range') || '').match(/bytes=0-(\d+)/);
          if (m) offset = Number(m[1]) + 1;
        } else if (qRes?.status === 200 || qRes?.status === 201) {
          created = await qRes.json();
          break;
        }
      }
    }
    if (!created?.id) throw new Error('Không nhận được File ID từ Drive.');
    return created.id;
  }

  async function saveNode() {
    if (!data) return;
    const title = nodeModal.title.trim();
    if (!title) return;

    const next: AdminData = structuredClone(data);
    const listKey = (
      nodeModal.level === 'course'
        ? 'courses'
        : nodeModal.level === 'chapter'
        ? 'chapters'
        : nodeModal.level === 'lesson'
        ? 'lessons'
        : 'topics'
    ) as 'courses' | 'chapters' | 'lessons' | 'topics';

    if (nodeModal.id) {
      const target = next[listKey].find((x) => x.id === nodeModal.id);
      if (target) {
        target.title = title;
        target.status = nodeModal.status;
      }
    } else {
      const prefix = nodeModal.level === 'course' ? 'CRS' : nodeModal.level === 'chapter' ? 'CHP' : nodeModal.level === 'lesson' ? 'LSN' : 'TPC';
      const newId = makeId(prefix);
      let folderId = '';
      if (data.settings.googleClientId) {
        try {
          const token = await getDriveAccessToken();
          let parentFolderId = await ensureRootFolder(token, next);
          if (nodeModal.level === 'chapter') {
            parentFolderId = next.courses.find((c) => c.id === selCourse)?.drive_folder_id || parentFolderId;
          } else if (nodeModal.level === 'lesson') {
            parentFolderId = next.chapters.find((c) => c.id === selChapter)?.drive_folder_id || parentFolderId;
          } else if (nodeModal.level === 'topic') {
            parentFolderId = next.lessons.find((l) => l.id === selLesson)?.drive_folder_id || parentFolderId;
          }
          folderId = await ensureDriveFolder(token, `${newId} - ${title}`.slice(0, 120), parentFolderId);
        } catch {
          // Allow offline/no-Drive folder creation; can be created later
        }
      }
      const rec: LocalNode = {
        id: newId,
        title,
        status: nodeModal.status,
        sort_order: next[listKey].length + 1,
        ...(folderId ? { drive_folder_id: folderId } : {}),
        ...(nodeModal.level === 'chapter' ? { course_id: selCourse } : {}),
        ...(nodeModal.level === 'lesson' ? { chapter_id: selChapter } : {}),
        ...(nodeModal.level === 'topic' ? { lesson_id: selLesson } : {}),
      };
      next[listKey].push(rec);
    }

    await persistData(next);
    setNodeModal((s) => ({ ...s, open: false }));
    notify('Đã lưu học liệu.');
  }

  async function moveOrder(listKey: 'courses' | 'chapters' | 'lessons' | 'topics' | 'videos', subsetIds: string[], idx: number, dir: -1 | 1) {
    if (!data) return;
    const nextIdx = idx + dir;
    if (nextIdx < 0 || nextIdx >= subsetIds.length) return;
    const reordered = [...subsetIds];
    [reordered[idx], reordered[nextIdx]] = [reordered[nextIdx], reordered[idx]];

    const next: AdminData = structuredClone(data);
    reordered.forEach((id, i) => {
      const item = next[listKey].find((x: any) => x.id === id);
      if (item) item.sort_order = i + 1;
    });
    next[listKey].sort((a: any, b: any) => a.sort_order - b.sort_order);
    await persistData(next);
  }

  async function handleUploadVideos() {
    if (!data || !selTopic || uploadFiles.length === 0) return;
    setUploading(true);
    setUploadPct(2);
    setUploadStatus('Đang xin quyền Google Drive...');
    try {
      const token = await getDriveAccessToken();
      const next: AdminData = structuredClone(data);
      const rootId = await ensureRootFolder(token, next);
      const topicObj = next.topics.find((t) => t.id === selTopic);
      let targetFolderId = topicObj?.drive_folder_id;
      if (!targetFolderId && topicObj) {
        const lessonFolder = next.lessons.find((l) => l.id === topicObj.lesson_id)?.drive_folder_id || rootId;
        targetFolderId = await ensureDriveFolder(token, `${topicObj.id} - ${topicObj.title}`.slice(0, 120), lessonFolder);
        topicObj.drive_folder_id = targetFolderId;
      }

      for (let i = 0; i < uploadFiles.length; i++) {
        const f = uploadFiles[i];
        setUploadStatus(`(${i + 1}/${uploadFiles.length}) Đang tải ${f.name}...`);
        const fileId = await uploadDirectToDrive(f, targetFolderId || rootId, token, (pct, text) => {
          setUploadPct(pct);
          setUploadStatus(`(${i + 1}/${uploadFiles.length}) ${text}`);
        });
        next.videos.push({
          id: makeId('VID'),
          topic_id: selTopic,
          title: f.name.replace(/\.[^.]+$/, ''),
          drive_file_id: fileId,
          sort_order: next.videos.filter((v) => v.topic_id === selTopic).length + 1,
          status: 'draft',
        });
      }

      await persistData(next);
      setUploadFiles([]);
      setUploadStatus('Hoàn tất! Video mới được lưu ở trạng thái Nháp (Riêng tư).');
      notify('Tải video lên Google Drive thành công!');
    } catch (err: any) {
      setUploadStatus(`Lỗi: ${err.message}`);
      notify(`Lỗi: ${err.message}`);
    } finally {
      setUploading(false);
    }
  }

  async function publishToGitHub() {
    setPublishingGit(true);
    try {
      const res = await localApi<{ ok: true; branch: string }>('/local-api/publish-github', 'POST', {});
      notify(`Đã đồng bộ lên GitHub (nhánh ${res.branch}). GitHub Pages sẽ tự cập nhật sau khoảng 30–60 giây!`);
      await refreshStatus();
    } catch (err: any) {
      notify(`Chưa thể xuất bản GitHub: ${err.message}`);
    } finally {
      setPublishingGit(false);
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Loader2 className="h-7 w-7 animate-spin text-blue-600" />
        <span className="ml-2 text-sm text-slate-600">Đang kiểm tra máy chủ quản trị cục bộ...</span>
      </div>
    );
  }

  if (!isLocalAvailable || !data) {
    return (
      <Card className="mx-auto max-w-lg">
        <CardHeader>
          <CardTitle className="text-lg">Trang Quản trị chỉ chạy cục bộ trên máy giáo viên</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-slate-600">
          <p>
            Để bảo mật tuyệt đối (không lộ cấu hình quản trị lên mạng công khai), trang Quản trị chỉ hoạt động khi thầy/cô mở bằng file{' '}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 font-semibold">MO_QUAN_TRI.bat</code> trên máy tính Windows của mình.
          </p>
        </CardContent>
      </Card>
    );
  }

  const chapters = data.chapters.filter((c) => c.course_id === selCourse);
  const lessons = data.lessons.filter((l) => l.chapter_id === selChapter);
  const topics = data.topics.filter((t) => t.lesson_id === selLesson);
  const videos = data.videos.filter((v) => v.topic_id === selTopic);
  const selectedTopicObj = topics.find((t) => t.id === selTopic);

  const renderBadge = (st: Status) => {
    if (st === 'published') return <Badge className="bg-emerald-100 text-emerald-800 hover:bg-emerald-100">Xuất bản</Badge>;
    if (st === 'draft') return <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-100">Nháp</Badge>;
    return <Badge variant="secondary">Đang ẩn</Badge>;
  };

  return (
    <div className="space-y-5">
      {toast && (
        <div role="status" className="fixed bottom-4 right-4 z-50 rounded-lg bg-slate-900 px-4 py-3 text-sm text-white shadow-lg">
          {toast}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-white p-4 shadow-sm">
        <div>
          <h1 className="text-lg font-bold text-slate-900">Quản trị Cục bộ — SMART MATH LEARNING</h1>
          <div className="text-xs text-slate-500">
            Dữ liệu lưu tại máy tính &bull; GitHub: {gitInfo.hasRemote ? `Đã nối (${gitInfo.branch})` : 'Chưa gắn kho GitHub'}
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" onClick={refreshStatus}>
            <RefreshCw className="mr-1.5 h-4 w-4" /> Làm mới
          </Button>
          <Button
            size="sm"
            className="bg-emerald-600 hover:bg-emerald-700"
            disabled={publishingGit}
            onClick={publishToGitHub}
          >
            {publishingGit ? <Loader2 className="mr-1.5 h-4 w-4 animate-spin" /> : <Globe className="mr-1.5 h-4 w-4" />}
            Đồng bộ & Xuất bản lên GitHub Pages
          </Button>
        </div>
      </div>

      <Tabs defaultValue="content" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="content"><Library className="mr-1.5 h-4 w-4" /> Học liệu</TabsTrigger>
          <TabsTrigger value="backups"><DatabaseBackup className="mr-1.5 h-4 w-4" /> Sao lưu</TabsTrigger>
          <TabsTrigger value="system"><ShieldCheck className="mr-1.5 h-4 w-4" /> Hệ thống</TabsTrigger>
        </TabsList>

        {/* TAB 1: HỌC LIỆU */}
        <TabsContent value="content" className="space-y-4">
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            {(
              [
                { level: 'course', listKey: 'courses', label: '1. Khối lớp', items: data.courses, sel: selCourse, setSel: (id: string) => { setSelCourse(id); setSelChapter(''); setSelLesson(''); setSelTopic(''); }, canAdd: true },
                { level: 'chapter', listKey: 'chapters', label: '2. Chương', items: chapters, sel: selChapter, setSel: (id: string) => { setSelChapter(id); setSelLesson(''); setSelTopic(''); }, canAdd: !!selCourse },
                { level: 'lesson', listKey: 'lessons', label: '3. Bài học', items: lessons, sel: selLesson, setSel: (id: string) => { setSelLesson(id); setSelTopic(''); }, canAdd: !!selChapter },
                { level: 'topic', listKey: 'topics', label: '4. Chủ đề tự đặt', items: topics, sel: selTopic, setSel: setSelTopic, canAdd: !!selLesson },
              ] as const
            ).map((col) => {
              const ids = col.items.map((x) => x.id);
              return (
                <Card key={col.level} className="flex flex-col">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-bold">{col.label}</CardTitle>
                    <Button
                      size="sm"
                      disabled={!col.canAdd}
                      onClick={() => setNodeModal({ open: true, level: col.level, id: '', title: '', status: 'published' })}
                    >
                      <Plus className="mr-1 h-3.5 w-3.5" /> Thêm
                    </Button>
                  </CardHeader>
                  <CardContent className="max-h-72 flex-1 space-y-2 overflow-y-auto pt-1">
                    {col.items.length === 0 ? (
                      <p className="py-4 text-center text-xs text-slate-400">Chưa có mục nào.</p>
                    ) : (
                      col.items.map((item, idx) => (
                        <div
                          key={item.id}
                          onClick={() => col.setSel(item.id)}
                          className={cn(
                            'cursor-pointer rounded-lg border p-2.5 text-sm transition-colors',
                            col.sel === item.id ? 'border-blue-500 bg-blue-50/70' : 'bg-white hover:bg-slate-50'
                          )}
                        >
                          <div className="flex items-start justify-between gap-1">
                            <span className="font-semibold text-slate-900">{item.title}</span>
                            {renderBadge(item.status)}
                          </div>
                          <div className="mt-2 flex flex-wrap gap-1" onClick={(e) => e.stopPropagation()}>
                            <Button variant="outline" size="sm" className="h-7 px-2" disabled={idx === 0} onClick={() => moveOrder(col.listKey, ids, idx, -1)}>
                              <ArrowUp className="h-3 w-3" />
                            </Button>
                            <Button variant="outline" size="sm" className="h-7 px-2" disabled={idx === ids.length - 1} onClick={() => moveOrder(col.listKey, ids, idx, 1)}>
                              <ArrowDown className="h-3 w-3" />
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              className="h-7 px-2 text-xs"
                              onClick={() => setNodeModal({ open: true, level: col.level, id: item.id, title: item.title, status: item.status })}
                            >
                              Sửa
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              className="h-7 px-2 text-xs text-red-700"
                              onClick={async () => {
                                if (!confirm('Xóa mục này khỏi danh mục?')) return;
                                const next = structuredClone(data);
                                next[col.listKey] = next[col.listKey].filter((x) => x.id !== item.id);
                                await persistData(next);
                              }}
                            >
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      ))
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <Card>
            <CardHeader className="flex flex-wrap flex-row items-center justify-between gap-2">
              <CardTitle className="text-base">
                5. Video {selectedTopicObj ? `(${selectedTopicObj.title})` : '(chọn 1 Chủ đề ở trên)'}
              </CardTitle>
              {selectedTopicObj && (
                <div className="flex flex-wrap gap-2">
                  {(selectedTopicObj.drive_folder_id || data.settings.rootFolderId) && (
                    <a
                      href={`https://drive.google.com/drive/folders/${encodeURIComponent(
                        selectedTopicObj.drive_folder_id || data.settings.rootFolderId
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button variant="outline" size="sm">
                        <FolderOpen className="mr-1.5 h-4 w-4" /> Mở thư mục Drive
                      </Button>
                    </a>
                  )}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setManualModal({ open: true, fileIdOrUrl: '', title: '' })}
                  >
                    Gắn video đã có trên Drive
                  </Button>
                </div>
              )}
            </CardHeader>
            <CardContent className="space-y-4">
              {selectedTopicObj && (
                <div className="rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 p-4 text-center">
                  <Upload className="mx-auto mb-2 h-7 w-7 text-blue-600" />
                  <p className="text-sm font-medium">Chọn nhiều video MP4 để tải thẳng lên Google Drive</p>
                  <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
                    <input
                      type="file"
                      multiple
                      accept="video/mp4,video/webm,video/quicktime"
                      onChange={(e) => setUploadFiles(Array.from(e.target.files || []))}
                      className="text-sm"
                    />
                    <Button disabled={uploading || uploadFiles.length === 0} onClick={handleUploadVideos}>
                      {uploading ? <Loader2 className="mr-1.5 h-4 w-4 animate-spin" /> : <Upload className="mr-1.5 h-4 w-4" />}
                      Tải {uploadFiles.length || ''} video lên Drive
                    </Button>
                  </div>
                  {(uploading || uploadStatus) && (
                    <div className="mt-3 text-left">
                      <div className="text-xs text-slate-600">{uploadStatus}</div>
                      <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                        <div className="h-full bg-blue-600 transition-all" style={{ width: `${uploadPct}%` }} />
                      </div>
                    </div>
                  )}
                </div>
              )}

              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Thứ tự</TableHead>
                    <TableHead>Tiêu đề</TableHead>
                    <TableHead>Trạng thái</TableHead>
                    <TableHead>Thao tác</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {videos.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={4} className="text-center text-slate-500">
                        {selTopic ? 'Chủ đề này chưa có video.' : 'Hãy chọn 1 Chủ đề ở trên.'}
                      </TableCell>
                    </TableRow>
                  ) : (
                    videos.map((v, idx) => {
                      const vIds = videos.map((x) => x.id);
                      const isPub = v.status === 'published';
                      return (
                        <TableRow key={v.id}>
                          <TableCell className="whitespace-nowrap">
                            <div className="flex gap-1">
                              <Button variant="outline" size="sm" className="h-7 px-2" disabled={idx === 0} onClick={() => moveOrder('videos', vIds, idx, -1)}>
                                <ArrowUp className="h-3 w-3" />
                              </Button>
                              <Button variant="outline" size="sm" className="h-7 px-2" disabled={idx === vIds.length - 1} onClick={() => moveOrder('videos', vIds, idx, 1)}>
                                <ArrowDown className="h-3 w-3" />
                              </Button>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="font-semibold">{v.title}</div>
                            <div className="font-mono text-xs text-slate-500">{v.drive_file_id}</div>
                          </TableCell>
                          <TableCell>{renderBadge(v.status)}</TableCell>
                          <TableCell>
                            <div className="flex flex-wrap gap-1.5">
                              {!isPub ? (
                                <Button
                                  size="sm"
                                  className="bg-emerald-600 hover:bg-emerald-700"
                                  onClick={() => setPublishModal({ open: true, videoId: v.id, title: v.title })}
                                >
                                  Xuất bản
                                </Button>
                              ) : (
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={async () => {
                                    try {
                                      const tok = await getDriveAccessToken();
                                      await fetch(
                                        `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(v.drive_file_id)}/permissions/anyoneWithLink`,
                                        { method: 'DELETE', headers: { Authorization: `Bearer ${tok}` } }
                                      ).catch(() => {});
                                    } catch {}
                                    const next = structuredClone(data);
                                    const target = next.videos.find((x) => x.id === v.id);
                                    if (target) target.status = 'hidden';
                                    await persistData(next);
                                    notify('Đã ẩn video.');
                                  }}
                                >
                                  Ẩn
                                </Button>
                              )}
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={async () => {
                                  const t = prompt('Nhập tiêu đề mới:', v.title);
                                  if (!t || !t.trim()) return;
                                  const next = structuredClone(data);
                                  const target = next.videos.find((x) => x.id === v.id);
                                  if (target) target.title = t.trim();
                                  await persistData(next);
                                }}
                              >
                                Đổi tên
                              </Button>
                              <Button
                                variant="destructive"
                                size="sm"
                                onClick={async () => {
                                  if (!confirm('Xóa video này khỏi danh mục? (File trên Drive vẫn giữ nguyên)')) return;
                                  const next = structuredClone(data);
                                  next.videos = next.videos.filter((x) => x.id !== v.id);
                                  await persistData(next);
                                }}
                              >
                                Xóa
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      );
                    })
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* TAB 2: SAO LƯU */}
        <TabsContent value="backups" className="space-y-4">
          <Card>
            <CardHeader><CardTitle className="text-base">Sao lưu & Khôi phục danh mục JSON cục bộ</CardTitle></CardHeader>
            <CardContent className="flex flex-wrap gap-3">
              <Button
                onClick={async () => {
                  const res = await localApi<{ ok: true; fileName: string }>('/local-api/backup', 'POST', { label: 'manual' });
                  notify(`Đã tạo bản sao lưu: ${res.fileName}`);
                  await refreshStatus();
                }}
              >
                Tạo bản sao lưu ngay
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
                  const a = document.createElement('a');
                  a.href = URL.createObjectURL(blob);
                  a.download = `sml_backup_${new Date().toISOString().slice(0, 10)}.json`;
                  a.click();
                }}
              >
                <Download className="mr-1.5 h-4 w-4" /> Tải JSON về máy
              </Button>
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle className="text-base">Các bản sao lưu tự động tại .local/backups/</CardTitle></CardHeader>
            <CardContent>
              <Table>
                <TableHeader><TableRow><TableHead>Tên file</TableHead><TableHead>Thao tác</TableHead></TableRow></TableHeader>
                <TableBody>
                  {backups.map((b) => (
                    <TableRow key={b}>
                      <TableCell className="font-mono text-xs">{b}</TableCell>
                      <TableCell>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={async () => {
                            if (!confirm(`Khôi phục dữ liệu từ ${b}?`)) return;
                            await localApi('/local-api/restore', 'POST', { fileName: b });
                            notify('Đã khôi phục thành công!');
                            await refreshStatus();
                          }}
                        >
                          Khôi phục
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* TAB 3: HỆ THỐNG */}
        <TabsContent value="system" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader><CardTitle className="text-base">Cấu hình Google Drive (chỉ lưu cục bộ)</CardTitle></CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div>
                  <Label>Email Google sở hữu Drive</Label>
                  <Input value={ownerInput} onChange={(e) => setOwnerInput(e.target.value)} />
                </div>
                <div>
                  <Label>Google OAuth Client ID (chỉ dùng cho http://127.0.0.1:8787)</Label>
                  <Input
                    placeholder="...apps.googleusercontent.com"
                    value={clientIdInput}
                    onChange={(e) => setClientIdInput(e.target.value)}
                  />
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button
                    size="sm"
                    onClick={async () => {
                      await localApi('/local-api/settings', 'POST', {
                        googleClientId: clientIdInput.trim(),
                        ownerEmail: ownerInput.trim(),
                      });
                      notify('Đã lưu cấu hình vào máy tính (không đẩy lên GitHub).');
                      await refreshStatus();
                    }}
                  >
                    Lưu cấu hình
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={async () => {
                      try {
                        const tok = await getDriveAccessToken();
                        const next = structuredClone(data);
                        await ensureRootFolder(tok, next);
                        const r = await fetch('https://www.googleapis.com/drive/v3/about?fields=storageQuota', {
                          headers: { Authorization: `Bearer ${tok}` },
                        });
                        if (r.ok) {
                          const j = await r.json();
                          const q = j.storageQuota || {};
                          setDriveQuota({
                            usageGB: q.usage ? `${(Number(q.usage) / 1024 ** 3).toFixed(2)} GB` : '0 GB',
                            limitTB: q.limit ? `${(Number(q.limit) / 1024 ** 4).toFixed(2)} TB` : 'Không rõ',
                          });
                        }
                        await refreshStatus();
                        notify('Kết nối Google Drive thành công!');
                      } catch (err: any) {
                        notify(`Lỗi kết nối Drive: ${err.message}`);
                      }
                    }}
                  >
                    Kết nối & Kiểm tra Drive
                  </Button>
                </div>
                {driveConnected && (
                  <div className="text-xs text-emerald-700">
                    Đã cấp quyền Drive tạm thời {driveQuota ? `(${driveQuota.usageGB} / ${driveQuota.limitTB})` : ''}
                  </div>
                )}
                <div className="text-xs text-slate-500">
                  Thư mục gốc Drive: {data.settings.rootFolderId || 'Chưa tạo (sẽ tự tạo SMART_MATH_LEARNING)'}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle className="text-base">Trạng thái GitHub & Xuất bản</CardTitle></CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div><strong>Kho GitHub (origin):</strong> {gitInfo.hasRemote ? gitInfo.remote : 'Chưa kết nối'}</div>
                <div><strong>Nhánh hiện tại:</strong> {gitInfo.branch || '-'}</div>
                <div><strong>Thống kê:</strong> {data.courses.length} Khối lớp &bull; {data.topics.length} Chủ đề &bull; {data.videos.length} Video</div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* MODAL THÊM / SỬA */}
      <Dialog open={nodeModal.open} onOpenChange={(o) => setNodeModal((s) => ({ ...s, open: o }))}>
        <DialogContent>
          <DialogHeader><DialogTitle>{nodeModal.id ? 'Sửa học liệu' : 'Thêm học liệu mới'}</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <div><Label>Tên hiển thị *</Label><Input value={nodeModal.title} onChange={(e) => setNodeModal((s) => ({ ...s, title: e.target.value }))} /></div>
            <div>
              <Label>Trạng thái</Label>
              <select className="w-full rounded-md border p-2 text-sm" value={nodeModal.status} onChange={(e) => setNodeModal((s) => ({ ...s, status: e.target.value as Status }))}>
                <option value="published">Xuất bản</option>
                <option value="hidden">Đang ẩn</option>
                <option value="draft">Bản nháp</option>
              </select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setNodeModal((s) => ({ ...s, open: false }))}>Hủy</Button>
            <Button onClick={saveNode}>Lưu</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* MODAL XUẤT BẢN */}
      <Dialog open={publishModal.open} onOpenChange={(o) => setPublishModal((s) => ({ ...s, open: o }))}>
        <DialogContent>
          <DialogHeader><DialogTitle>Xác nhận xuất bản video: {publishModal.title}</DialogTitle></DialogHeader>
          <div className="rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900">
            Hệ thống sẽ bật quyền <b>Bất kỳ ai có liên kết (chỉ xem)</b> cho <b>riêng file video này</b> trên Drive (thư mục gốc vẫn Riêng tư).
            Sau đó nhớ bấm nút <b>Đồng bộ & Xuất bản lên GitHub Pages</b> ở phía trên để học sinh thấy bài mới!
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setPublishModal((s) => ({ ...s, open: false }))}>Hủy</Button>
            <Button
              className="bg-emerald-600 hover:bg-emerald-700"
              onClick={async () => {
                const vid = data.videos.find((x) => x.id === publishModal.videoId);
                if (!vid) return;
                try {
                  if (data.settings.googleClientId) {
                    const tok = await getDriveAccessToken();
                    await fetch(`https://www.googleapis.com/drive/v3/files/${encodeURIComponent(vid.drive_file_id)}/permissions`, {
                      method: 'POST',
                      headers: { Authorization: `Bearer ${tok}`, 'Content-Type': 'application/json' },
                      body: JSON.stringify({ role: 'reader', type: 'anyone' }),
                    });
                  }
                  const next = structuredClone(data);
                  const target = next.videos.find((x) => x.id === publishModal.videoId);
                  if (target) target.status = 'published';
                  await persistData(next);
                  setPublishModal({ open: false, videoId: '', title: '' });
                  notify('Đã xuất bản video! Hãy bấm "Đồng bộ & Xuất bản lên GitHub Pages" khi sẵn sàng.');
                } catch (err: any) {
                  notify(`Lỗi xuất bản: ${err.message}`);
                }
              }}
            >
              Tôi hiểu & Xuất bản
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* MODAL GẮN VIDEO CÓ SẴN TRÊN DRIVE */}
      <Dialog open={manualModal.open} onOpenChange={(o) => setManualModal((s) => ({ ...s, open: o }))}>
        <DialogContent>
          <DialogHeader><DialogTitle>Gắn video có sẵn trên Google Drive</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <div>
              <Label>Link hoặc ID file Google Drive *</Label>
              <Input
                placeholder="https://drive.google.com/file/d/1ABC.../view hoặc 1ABC..."
                value={manualModal.fileIdOrUrl}
                onChange={(e) => setManualModal((s) => ({ ...s, fileIdOrUrl: e.target.value }))}
              />
            </div>
            <div>
              <Label>Tiêu đề video *</Label>
              <Input
                placeholder="VD: Bài 1 - Căn bậc hai"
                value={manualModal.title}
                onChange={(e) => setManualModal((s) => ({ ...s, title: e.target.value }))}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setManualModal((s) => ({ ...s, open: false }))}>Hủy</Button>
            <Button
              onClick={async () => {
                const raw = manualModal.fileIdOrUrl.trim();
                const m = raw.match(/\/d\/([A-Za-z0-9_-]{10,})/) || raw.match(/^([A-Za-z0-9_-]{10,})$/);
                if (!m || !manualModal.title.trim()) {
                  notify('Vui lòng nhập đúng link/ID Drive và tiêu đề.');
                  return;
                }
                const next = structuredClone(data);
                next.videos.push({
                  id: makeId('VID'),
                  topic_id: selTopic,
                  title: manualModal.title.trim(),
                  drive_file_id: m[1],
                  sort_order: next.videos.filter((v) => v.topic_id === selTopic).length + 1,
                  status: 'draft',
                });
                await persistData(next);
                setManualModal({ open: false, fileIdOrUrl: '', title: '' });
                notify('Đã gắn video vào chủ đề (trạng thái Nháp).');
              }}
            >
              Lưu vào chủ đề
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
