import { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  BookOpen,
  Check,
  CheckSquare,
  Clock,
  Copy,
  DatabaseBackup,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  FolderOpen,
  Gamepad2,
  Heart,
  Image as ImageIcon,
  ImagePlus,
  KeyRound,
  Layers,
  Library,
  Link2,
  Loader2,
  LogOut,
  Mail,
  MessageCircleQuestion,
  MessageSquare,
  Play,
  Plus,
  RefreshCw,
  Search,
  Send,
  ShieldCheck,
  Square,
  Trash2,
  Trophy,
  Users,
  Video,
  X,
} from 'lucide-react';
import { SortableList } from '@/components/SortableList';
import {
  COURSE_COVER_PRESETS,
  DEFAULT_COURSE_COVER,
  resolveCourseCoverImage,
  TealReveal,
} from '@/components/ui/TealGlassPrimitives';
import { AdminCourseTracksPanel } from '@/components/AdminCourseTracksPanel';
import { AdminFlashcardsTab } from '@/components/AdminFlashcardsTab';
import { AdminGameTab } from '@/components/AdminGameTab';
import {
  AttachmentList,
  FileAttachmentStager,
  StagedAttachmentItem,
  uploadStagedAttachments,
  UploadedAttachment,
} from '@/components/ui/FileAttachmentStager';
import {
  AdminLoginHistoryCard,
  AdminStudentActivityDialog,
  AdminVideoWatchersCard,
  formatRelativeTimeVi,
} from '@/components/AdminStudentTracking';
import {
  AdminAzotaExamPanel,
  AdminGeminiKeysPanel,
} from '@/components/AdminGeminiAndExamPanel';
import {
  AdminDashboardData,
  adminGoogleLogin,
  AdminNode,
  adminUnlockStudentGender,
  apiRequest,
  ArenaOverallEntry,
  compressImageToDataUrl,
  formatRemaining48h,
  getArenaRank,
  IssuedCredential,
  StudentRecord,
  VideoComment,
} from '@/lib/api';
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { cn } from '@/lib/utils';
import { CartoonIcon } from '@/components/ui/CartoonIcon';

declare global {
  interface Window {
    google?: any;
  }
}

const ADMIN_COURSE_DOT: Record<string, string> = {
  sky: 'bg-sky-500',
  cyan: 'bg-cyan-500',
  teal: 'bg-teal-500',
  emerald: 'bg-emerald-500',
  indigo: 'bg-indigo-500',
  amber: 'bg-amber-500',
  orange: 'bg-orange-500',
  rose: 'bg-rose-500',
  purple: 'bg-purple-500',
};

const COURSE_COLOR_OPTIONS = [
  { id: 'sky', label: 'Biển', cls: 'bg-sky-600' },
  { id: 'teal', label: 'Teal', cls: 'bg-teal-600' },
  { id: 'emerald', label: 'Ngọc', cls: 'bg-emerald-600' },
  { id: 'indigo', label: 'Tím than', cls: 'bg-indigo-700' },
  { id: 'amber', label: 'Vàng', cls: 'bg-amber-600' },
  { id: 'orange', label: 'Cam', cls: 'bg-orange-600' },
  { id: 'rose', label: 'Ruby', cls: 'bg-rose-600' },
  { id: 'purple', label: 'Tím', cls: 'bg-purple-700' },
];

type NodeLevel = 'course' | 'chapter' | 'lesson' | 'topic';

export function AdminDashboard() {
  const [checking, setChecking] = useState(true);
  const [googleClientId, setGoogleClientId] = useState('');
  const [d1Bound, setD1Bound] = useState(false);
  const [adminEmail, setAdminEmail] = useState('');
  const [authError, setAuthError] = useState('');
  const [rememberAdmin, setRememberAdmin] = useState(true);
  const rememberAdminRef = useRef(true);
  rememberAdminRef.current = rememberAdmin;
  const googleBtnRef = useRef<HTMLDivElement | null>(null);

  const driveTokenRef = useRef<{ token: string; expiresAt: number }>({ token: '', expiresAt: 0 });
  const [data, setData] = useState<AdminDashboardData | null>(null);

  const [selCourse, setSelCourse] = useState('');
  const [selChapter, setSelChapter] = useState('');
  const [selLesson, setSelLesson] = useState('');
  const [selTopic, setSelTopic] = useState('');
  const [videoQuery, setVideoQuery] = useState('');
  const [showTreeManager, setShowTreeManager] = useState(false);
  const [coverModalCourse, setCoverModalCourse] = useState<(AdminNode & { cover_image?: string | null }) | null>(null);
  const [coverBusy, setCoverBusy] = useState(false);
  const [activeSection, setActiveSection] = useState<'content' | 'flashcards' | 'exams' | 'qa' | 'dm' | 'students' | 'arena' | 'game' | 'backups' | 'ai' | 'system'>('content');
  const [arenaData, setArenaData] = useState<{ overallLeaderboard: ArenaOverallEntry[]; attempts: any[] } | null>(null);
  const [arenaChapterFilter, setArenaChapterFilter] = useState('');

  // Direct Messages (2-way 1-1 & Bulk)
  interface DmThreadItem {
    id: string;
    student_id: string;
    code: string;
    full_name: string;
    grade: string;
    last_message: string;
    last_at: string | null;
    unread_count: number;
  }
  interface DmMessageItem {
    id: string;
    student_id: string;
    sender_role: 'admin' | 'student';
    sender_id: string;
    sender_name: string;
    message: string;
    attachments?: UploadedAttachment[];
    created_at: string;
    expires_at?: string;
  }
  const [dmThreads, setDmThreads] = useState<DmThreadItem[]>([]);
  const [dmLoadingThreads, setDmLoadingThreads] = useState(false);
  const [dmMode, setDmMode] = useState<'single' | 'bulk'>('single');
  const [dmQuery, setDmQuery] = useState('');
  const [dmGradeFilter, setDmGradeFilter] = useState<'all' | '6' | '7' | '8' | '9'>('all');
  const [dmSelectedStudentId, setDmSelectedStudentId] = useState('');
  const [dmSelectedIds, setDmSelectedIds] = useState<string[]>([]);
  const [dmMessages, setDmMessages] = useState<DmMessageItem[]>([]);
  const [dmLoadingMessages, setDmLoadingMessages] = useState(false);
  const [dmText, setDmText] = useState('');
  const [dmStagedFiles, setDmStagedFiles] = useState<StagedAttachmentItem[]>([]);
  const [dmSending, setDmSending] = useState(false);
  const [dmError, setDmError] = useState('');

  // Custom Course modal (+ Thêm lớp)
  const [customCourseModal, setCustomCourseModal] = useState<{
    open: boolean;
    title: string;
    description: string;
    cover_theme: string;
    mode: 'flat' | 'structured';
  }>({
    open: false,
    title: '',
    description: '',
    cover_theme: 'teal',
    mode: 'flat',
  });
  const [creatingCourse, setCreatingCourse] = useState(false);

  // Video Comments moderation modal
  const [commentModal, setCommentModal] = useState<{ open: boolean; videoId: string; title: string; comments: VideoComment[]; reply: string }>({
    open: false,
    videoId: '',
    title: '',
    comments: [],
    reply: '',
  });

  // Infographic quick-add & edit state
  const [infUrl, setInfUrl] = useState('');
  const [infTitle, setInfTitle] = useState('');
  const [annContent, setAnnContent] = useState('');
  const [annTone, setAnnTone] = useState<'teal' | 'amber' | 'rose' | 'indigo'>('teal');
  const [annBusy, setAnnBusy] = useState(false);
  const [editInfModal, setEditInfModal] = useState<{ open: boolean; id: string; title: string; imageUrl: string; sort_order: string }>({
    open: false,
    id: '',
    title: '',
    imageUrl: '',
    sort_order: '1',
  });

  async function fileToCompressedDataUrl(file: File): Promise<string> {
    const imgUrl = URL.createObjectURL(file);
    try {
      const img = await new Promise<HTMLImageElement>((resolve, reject) => {
        const el = new Image();
        el.onload = () => resolve(el);
        el.onerror = reject;
        el.src = imgUrl;
      });
      const maxW = 1200;
      const scale = img.width > maxW ? maxW / img.width : 1;
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Không khởi tạo được canvas.');
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      const webp = canvas.toDataURL('image/webp', 0.82);
      if (webp.length < 1400000) return webp;
      return canvas.toDataURL('image/jpeg', 0.78);
    } finally {
      URL.revokeObjectURL(imgUrl);
    }
  }

  // Q&A reply drafts
  const [answerDrafts, setAnswerDrafts] = useState<Record<string, string>>({});
  const [answerImageDrafts, setAnswerImageDrafts] = useState<Record<string, string | null>>({});
  const [qaPreviewImg, setQaPreviewImg] = useState<string | null>(null);
  const [selectedQaId, setSelectedQaId] = useState<string>('');
  const [qaStatusFilter, setQaStatusFilter] = useState<'all' | 'pending'>('all');
  const [videoStatusFilter, setVideoStatusFilter] = useState<'all' | 'published' | 'hidden'>('all');
  const [videoPreviewModal, setVideoPreviewModal] = useState<{ open: boolean; title: string; driveFileId: string } | null>(null);
  const [videoEditModal, setVideoEditModal] = useState<{ open: boolean; videoId: string; title: string; url: string; busy?: boolean } | null>(null);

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
    status: 'draft' | 'published' | 'hidden';
    sort_order: string;
    description: string;
    cover_theme: string;
  }>({ open: false, level: 'course', id: '', title: '', status: 'published', sort_order: '', description: '', cover_theme: 'teal' });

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

  // Upload / YouTube state
  const [quickTopicTitle, setQuickTopicTitle] = useState('');
  const [ytUrl, setYtUrl] = useState('');
  const [ytTitle, setYtTitle] = useState('');
  const [uploadFiles, setUploadFiles] = useState<File[]>([]);
  const [, setIsDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState('');
  const [uploadPct, setUploadPct] = useState(0);
  const [copiedCode, setCopiedCode] = useState('');

  // Student form & modals
  const [stName, setStName] = useState('');
  const [stPw, setStPw] = useState('');
  const [stExpires, setStExpires] = useState('');
  const [stNote, setStNote] = useState('');
  const [stSingle, setStSingle] = useState(true);
  const [stCourses, setStCourses] = useState<string[]>([]);
  const [bulkText, setBulkText] = useState('');
  const [bulkExpires, setBulkExpires] = useState('');
  const [bulkDefaultPw, setBulkDefaultPw] = useState('');
  const [studentQuery, setStudentQuery] = useState('');
  const [studentCourseFilter, setStudentCourseFilter] = useState('');
  const [issuedModal, setIssuedModal] = useState<IssuedCredential[]>([]);
  const [editStudent, setEditStudent] = useState<StudentRecord | null>(null);
  const [activityStudent, setActivityStudent] = useState<{ id: string; name: string } | null>(null);
  const [resetPwModal, setResetPwModal] = useState<{
    open: boolean;
    userId: string;
    code: string;
    fullName: string;
    newPassword: string;
    busy?: boolean;
  } | null>(null);
  const [visiblePwIds, setVisiblePwIds] = useState<Record<string, boolean>>({});
  const [showAllPw, setShowAllPw] = useState(false);
  const [pwBook, setPwBook] = useState<Record<string, string>>(() => {
    try {
      const raw = window.localStorage.getItem('sml_teacher_pw_book');
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  function saveToPwBook(creds: IssuedCredential[]) {
    if (!creds || creds.length === 0) return;
    setPwBook((prev) => {
      const next = { ...prev };
      for (const c of creds) {
        if (c.id && c.oneTimeSecret) next[c.id] = c.oneTimeSecret;
      }
      try {
        window.localStorage.setItem('sml_teacher_pw_book', JSON.stringify(next));
      } catch {}
      return next;
    });
  }

  function genReadablePw(len = 8) {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';
    let out = '';
    const arr = new Uint8Array(len);
    crypto.getRandomValues(arr);
    for (let i = 0; i < len; i++) out += chars[arr[i] % chars.length];
    return out;
  }

  // Drive quota
  const [driveQuota, setDriveQuota] = useState<{ usageGB: string; limitTB: string } | null>(null);

  async function loadDmThreads() {
    setDmLoadingThreads(true);
    try {
      const res = await apiRequest<{ ok: true; threads: DmThreadItem[] }>('/api/admin/dm/threads', 'GET');
      const list = Array.isArray(res.threads) ? res.threads : [];
      setDmThreads(list);
      setDmSelectedStudentId((prev) => (prev && list.some((t) => t.student_id === prev) ? prev : list[0]?.student_id || ''));
    } catch {
      // ignore transient error
    } finally {
      setDmLoadingThreads(false);
    }
  }

  async function loadDmMessages(studentId: string) {
    if (!studentId) {
      setDmMessages([]);
      return;
    }
    setDmLoadingMessages(true);
    try {
      const res = await apiRequest<{ ok: true; messages: DmMessageItem[] }>(
        `/api/admin/dm/messages?studentId=${encodeURIComponent(studentId)}`,
        'GET'
      );
      setDmMessages(Array.isArray(res.messages) ? res.messages : []);
      setDmThreads((prev) =>
        prev.map((t) => (t.student_id === studentId ? { ...t, unread_count: 0 } : t))
      );
    } catch (err: any) {
      setDmError(err?.message || 'Không tải được tin nhắn riêng.');
    } finally {
      setDmLoadingMessages(false);
    }
  }

  async function handleSendDm() {
    if (dmSending) return;
    const msg = dmText.trim();
    if (!msg && dmStagedFiles.length === 0) {
      setDmError('Vui lòng nhập nội dung hoặc đính kèm ít nhất 1 tệp.');
      return;
    }
    if (dmMode === 'single' && !dmSelectedStudentId) {
      setDmError('Vui lòng chọn 1 học sinh để nhắn tin.');
      return;
    }
    if (dmMode === 'bulk' && dmSelectedIds.length === 0) {
      setDmError('Vui lòng tick chọn ít nhất 1 học sinh để gửi.');
      return;
    }

    setDmSending(true);
    setDmError('');
    try {
      const primaryStudentId = dmMode === 'single' ? dmSelectedStudentId : dmSelectedIds[0];
      let attachmentIds: string[] = [];
      if (dmStagedFiles.length > 0) {
        attachmentIds = await uploadStagedAttachments(dmStagedFiles, 'dm', primaryStudentId);
      }

      const payload =
        dmMode === 'single'
          ? { studentId: dmSelectedStudentId, message: msg, attachmentIds }
          : { studentIds: dmSelectedIds, message: msg, attachmentIds };

      await apiRequest<{ ok: true; sentCount: number }>('/api/admin/dm/send', 'POST', payload);
      setDmText('');
      setDmStagedFiles([]);
      notify(
        dmMode === 'single'
          ? 'Đã gửi tin nhắn riêng cho học sinh!'
          : `Đã gửi tin nhắn tới ${dmSelectedIds.length} học sinh!`
      );
      await loadDmThreads();
      if (dmMode === 'single' && dmSelectedStudentId) {
        await loadDmMessages(dmSelectedStudentId);
      }
    } catch (err: any) {
      setDmError(err?.message || 'Gửi tin nhắn thất bại.');
    } finally {
      setDmSending(false);
    }
  }

  async function handleDeleteDm(messageId: string) {
    if (!messageId) return;
    try {
      await apiRequest('/api/admin/dm/delete', 'POST', { messageId });
      setDmMessages((prev) => prev.filter((m) => m.id !== messageId));
      notify('Đã xóa tin nhắn.');
      void loadDmThreads();
    } catch (err: any) {
      notify(err?.message || 'Không thể xóa tin nhắn.');
    }
  }

  async function loadDashboard() {
    const res = await apiRequest<AdminDashboardData>('/api/admin/dashboard', 'GET');
    setData(res);
    setAdminEmail(res.ownerEmail);
    setSelCourse((prev) => (prev && res.catalog.courses.some((c) => c.id === prev) ? prev : ''));
    void loadDmThreads();
  }

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const h = await apiRequest<{ ok: true; d1Bound: boolean; googleClientId?: string }>('/api/health', 'GET');
        if (mounted) {
          setD1Bound(h.d1Bound);
          setGoogleClientId(h.googleClientId || '');
        }
      } catch {}
      try {
        await loadDashboard();
      } catch {
        if (mounted) setAdminEmail('');
      } finally {
        if (mounted) setChecking(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (checking || adminEmail || !googleClientId || !googleBtnRef.current) return;
    const timer = setInterval(() => {
      if (window.google?.accounts?.id && googleBtnRef.current) {
        clearInterval(timer);
        window.google.accounts.id.initialize({
          client_id: googleClientId,
          callback: async (resp: { credential?: string }) => {
            if (!resp.credential) return;
            setAuthError('');
            try {
              const loginRes = await adminGoogleLogin(resp.credential, rememberAdminRef.current);
              setAdminEmail(loginRes.email);
              await loadDashboard();
              window.dispatchEvent(new Event('sml-auth-changed'));
            } catch (err: any) {
              setAuthError(err.message || 'Đăng nhập thất bại.');
            }
          },
        });
        window.google.accounts.id.renderButton(googleBtnRef.current, {
          theme: 'outline',
          size: 'large',
          text: 'signin_with',
          locale: 'vi',
        });
      }
    }, 250);
    return () => clearInterval(timer);
  }, [checking, adminEmail, googleClientId]);

  async function handleLogout() {
    driveTokenRef.current = { token: '', expiresAt: 0 };
    await apiRequest('/api/admin/logout', 'POST', {}).catch(() => {});
    setAdminEmail('');
    setData(null);
    window.dispatchEvent(new Event('sml-auth-changed'));
  }

  function getDriveAccessToken(): Promise<string> {
    if (driveTokenRef.current.token && Date.now() < driveTokenRef.current.expiresAt - 30000) {
      return Promise.resolve(driveTokenRef.current.token);
    }
    if (!googleClientId || !window.google?.accounts?.oauth2) {
      return Promise.reject(new Error('Chưa cấu hình Google Identity Services (GOOGLE_CLIENT_ID).'));
    }
    return new Promise((resolve, reject) => {
      const client = window.google.accounts.oauth2.initTokenClient({
        client_id: googleClientId,
        scope: 'https://www.googleapis.com/auth/drive.file',
        hint: adminEmail,
        callback: (resp: { access_token?: string; expires_in?: number; error?: string }) => {
          if (resp.error || !resp.access_token) {
            reject(new Error(resp.error || 'Không được cấp quyền Google Drive.'));
            return;
          }
          driveTokenRef.current = {
            token: resp.access_token,
            expiresAt: Date.now() + (Number(resp.expires_in) || 3500) * 1000,
          };
          resolve(resp.access_token);
        },
      });
      client.requestAccessToken({ prompt: '' });
    });
  }

  async function ensureRootFolderReady(driveToken: string): Promise<string> {
    if (data?.settings?.root_folder_id) return data.settings.root_folder_id;
    const res = await apiRequest<{ ok: true; rootFolderId: string }>('/api/admin/settings/root-folder', 'POST', {
      driveToken,
    });
    await loadDashboard();
    return res.rootFolderId;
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
          onProgress(100, `Đang xác minh ${file.name}...`);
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
        onProgress(Math.round((offset / file.size) * 100), `Mạng gián đoạn, thử lại sau ${waitMs / 1000}s...`);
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

  async function handleQuickCreateYouTube() {
    if (!selLesson) {
      notify('Vui lòng chọn Bài học trước.');
      return;
    }
    const topicTitle = quickTopicTitle.trim();
    if (!topicTitle) {
      notify('Vui lòng nhập tên Chủ đề.');
      return;
    }
    const rawUrl = ytUrl.trim();
    setUploading(true);
    setUploadStatus('Đang tạo chủ đề...');
    try {
      const nodeRes = await apiRequest<{ ok: true; id: string }>('/api/admin/node/save', 'POST', {
        level: 'topic',
        id: '',
        parentId: selLesson,
        title: topicTitle,
        status: 'published',
        sort_order: topics.length + 1,
      });
      const newTopicId = nodeRes.id;

      if (rawUrl) {
        setUploadStatus('Đang lưu link YouTube...');
        await apiRequest('/api/admin/video/add-youtube', 'POST', {
          topicId: newTopicId,
          url: rawUrl,
          title: ytTitle.trim() || topicTitle,
          status: 'published',
        });
        notify('Đã tạo chủ đề và thêm video YouTube (đã Xuất bản ngay)!');
      } else {
        notify('Đã tạo chủ đề mới!');
      }

      setQuickTopicTitle('');
      setYtUrl('');
      setYtTitle('');
      setUploadStatus('');
      setSelTopic(newTopicId);
      await loadDashboard();
    } catch (err: any) {
      setUploadStatus(`Lỗi: ${err.message}`);
      notify(`Lỗi: ${err.message}`);
    } finally {
      setUploading(false);
    }
  }

  async function handleAddYouTubeToTopic() {
    if (!selTopic) return;
    const rawUrl = ytUrl.trim();
    if (!rawUrl) {
      notify('Vui lòng dán link YouTube.');
      return;
    }
    setUploading(true);
    setUploadStatus('Đang lưu link YouTube...');
    try {
      const topicObj = data?.catalog.topics.find((t) => t.id === selTopic);
      await apiRequest('/api/admin/video/add-youtube', 'POST', {
        topicId: selTopic,
        url: rawUrl,
        title: ytTitle.trim() || topicObj?.title || 'Video bài giảng',
        status: 'published',
      });
      setYtUrl('');
      setYtTitle('');
      setUploadStatus('');
      notify('Đã thêm video YouTube thành công (đã Xuất bản)!');
      await loadDashboard();
    } catch (err: any) {
      setUploadStatus(`Lỗi: ${err.message}`);
      notify(`Lỗi: ${err.message}`);
    } finally {
      setUploading(false);
    }
  }

  async function handleQuickCreateAndUpload() {
    if (!selLesson) {
      notify('Vui lòng chọn Bài học trước.');
      return;
    }
    const title = quickTopicTitle.trim();
    if (!title) {
      notify('Vui lòng nhập tên Chủ đề.');
      return;
    }
    setUploading(true);
    setUploadPct(5);
    setUploadStatus('Đang xin quyền Google Drive...');
    try {
      const token = await getDriveAccessToken();
      const rootId = await ensureRootFolderReady(token);
      setUploadStatus(`Đang tạo chủ đề "${title}"...`);
      const nodeRes = await apiRequest<{ ok: true; id: string; driveFolderId?: string | null }>('/api/admin/node/save', 'POST', {
        level: 'topic',
        id: '',
        parentId: selLesson,
        title,
        status: 'published',
        sort_order: topics.length + 1,
        driveToken: token,
      });
      const newTopicId = nodeRes.id;
      const targetFolderId = nodeRes.driveFolderId || rootId;

      if (uploadFiles.length > 0) {
        for (let i = 0; i < uploadFiles.length; i++) {
          const f = uploadFiles[i];
          setUploadStatus(`(${i + 1}/${uploadFiles.length}) Đang tải ${f.name}...`);
          const driveFileId = await uploadDirectToDrive(f, targetFolderId, token, (pct, text) => {
            setUploadPct(pct);
            setUploadStatus(`(${i + 1}/${uploadFiles.length}) ${text}`);
          });
          await apiRequest('/api/admin/video/finalize', 'POST', {
            topicId: newTopicId,
            driveFileId,
            title: f.name.replace(/\.[^.]+$/, ''),
            driveToken: token,
          });
        }
        setUploadStatus('Hoàn tất! Đã tạo chủ đề và tải video (trạng thái Nháp — bấm Xuất bản để học sinh xem).');
        notify('Đã tạo chủ đề và tải video lên Drive!');
      } else {
        setUploadStatus('Đã tạo chủ đề mới! Thầy có thể chọn video MP4 để tải lên ngay.');
        notify('Đã tạo chủ đề mới!');
      }

      setQuickTopicTitle('');
      setUploadFiles([]);
      setSelTopic(newTopicId);
      await loadDashboard();
    } catch (err: any) {
      setUploadStatus(`Lỗi: ${err.message}`);
      notify(`Lỗi: ${err.message}`);
    } finally {
      setUploading(false);
    }
  }

  async function handleUploadVideos() {
    if (!selTopic || uploadFiles.length === 0) return;
    setUploading(true);
    setUploadPct(2);
    setUploadStatus('Đang xin quyền Google Drive...');
    try {
      const token = await getDriveAccessToken();
      const rootId = await ensureRootFolderReady(token);
      const topicObj = data?.catalog.topics.find((t) => t.id === selTopic);
      const targetFolderId = topicObj?.drive_folder_id || rootId;

      for (let i = 0; i < uploadFiles.length; i++) {
        const f = uploadFiles[i];
        setUploadStatus(`(${i + 1}/${uploadFiles.length}) Đang tải ${f.name}...`);
        const driveFileId = await uploadDirectToDrive(f, targetFolderId, token, (pct, text) => {
          setUploadPct(pct);
          setUploadStatus(`(${i + 1}/${uploadFiles.length}) ${text}`);
        });
        await apiRequest('/api/admin/video/finalize', 'POST', {
          topicId: selTopic,
          driveFileId,
          title: f.name.replace(/\.[^.]+$/, ''),
          driveToken: token,
        });
      }
      setUploadFiles([]);
      setUploadStatus('Hoàn tất! Video mới lưu ở trạng thái Nháp (Riêng tư).');
      notify('Tải video lên thành công!');
      await loadDashboard();
    } catch (err: any) {
      setUploadStatus(`Lỗi: ${err.message}`);
      notify(`Lỗi: ${err.message}`);
    } finally {
      setUploading(false);
    }
  }

  async function saveNode() {
    const parentMap: Record<NodeLevel, string> = {
      course: '',
      chapter: selCourse,
      lesson: selChapter,
      topic: selLesson,
    };
    try {
      await apiRequest('/api/admin/node/save', 'POST', {
        level: nodeModal.level,
        id: nodeModal.id,
        parentId: parentMap[nodeModal.level],
        title: nodeModal.title,
        status: nodeModal.status,
        sort_order: nodeModal.sort_order,
        description: nodeModal.level === 'course' ? nodeModal.description : undefined,
        cover_theme: nodeModal.level === 'course' ? nodeModal.cover_theme : undefined,
      });
      setNodeModal((s) => ({ ...s, open: false }));
      notify('Đã lưu học liệu.');
      await loadDashboard();
    } catch (err: any) {
      notify(`Lỗi: ${err.message}`);
    }
  }

  async function reorderDirect(level: NodeLevel | 'video', orderedIds: string[]) {
    await apiRequest('/api/admin/node/reorder', 'POST', { level, orderedIds });
    notify('Đã cập nhật thứ tự sắp xếp.');
    await loadDashboard();
  }

  async function moveOrder(level: NodeLevel | 'video', ids: string[], idx: number, dir: -1 | 1) {
    const nextIdx = idx + dir;
    if (nextIdx < 0 || nextIdx >= ids.length) return;
    const next = [...ids];
    [next[idx], next[nextIdx]] = [next[nextIdx], next[idx]];
    await reorderDirect(level, next);
  }

  async function checkDriveQuota() {
    try {
      const token = await getDriveAccessToken();
      await ensureRootFolderReady(token);
      const res = await fetch('https://www.googleapis.com/drive/v3/about?fields=storageQuota', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      const q = json.storageQuota || {};
      setDriveQuota({
        usageGB: q.usage ? `${(Number(q.usage) / 1024 ** 3).toFixed(2)} GB` : '0 GB',
        limitTB: q.limit ? `${(Number(q.limit) / 1024 ** 4).toFixed(2)} TB` : 'Không rõ',
      });
      notify('Đã kết nối Drive và cập nhật dung lượng thật!');
    } catch (err: any) {
      notify(`Lỗi kiểm tra Drive: ${err.message}`);
    }
  }

  if (checking) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Loader2 className="h-7 w-7 animate-spin text-teal-600" />
        <span className="ml-2 text-sm text-slate-600">Đang kiểm tra phiên Quản trị...</span>
      </div>
    );
  }

  if (!adminEmail || !data) {
    return (
      <div className="mx-auto max-w-4xl py-4 sm:py-8">
        <Card className="overflow-hidden rounded-3xl border-2 border-primary/25 bg-card shadow-2xl">
          <div className="grid md:grid-cols-[1.02fr_1.1fr]">
            {/* Left Column: Royal Executive Gradient */}
            <div
              className="relative flex flex-col justify-between overflow-hidden p-6 text-white sm:p-8"
              style={{ background: 'var(--pack-hero, linear-gradient(135deg, #0F172A, #1E3A8A))' }}
            >
              <div aria-hidden="true" className="math-grid-bg pointer-events-none absolute inset-0 opacity-25" />
              <div className="relative space-y-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-black tracking-wider text-amber-200 backdrop-blur-sm">
                  🎓 CỔNG QUẢN TRỊ GIÁO VIÊN
                </span>
                <h2 className="font-display text-2xl font-black leading-snug text-white">
                  Không gian điều hành Lớp Toán Thầy Tùng
                </h2>
                <p className="text-sm leading-relaxed text-white/85">
                  Quản lý toàn bộ học liệu, chấm bài Azota bằng AI và xoay vòng Gemini API an toàn tuyệt đối.
                </p>
              </div>

              <div className="relative mt-5 grid gap-2">
                <div className="flex items-center gap-2.5 rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-xs font-bold text-white backdrop-blur-sm">
                  <span>👩‍🎓</span>
                  <span>Quản lý Học sinh &amp; Video Google Drive</span>
                </div>
                <div className="flex items-center gap-2.5 rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-xs font-bold text-white backdrop-blur-sm">
                  <span>📝</span>
                  <span>Phòng thi Azota &amp; Chấm bài AI</span>
                </div>
                <div className="flex items-center gap-2.5 rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-xs font-bold text-white backdrop-blur-sm">
                  <span>🤖</span>
                  <span>Hệ thống Xoay vòng Key Gemini</span>
                </div>
              </div>
            </div>

            {/* Right Column: Remember Toggle + Google Sign-In */}
            <div className="flex flex-col justify-center p-6 text-center sm:p-8 md:text-left">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-md md:mx-0">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h1 className="font-display text-xl font-black text-foreground sm:text-2xl">
                Đăng nhập Giáo viên (Quản trị)
              </h1>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Chỉ tài khoản Google chủ sở hữu mới có quyền quản lý học liệu, học sinh và xuất bản video.
              </p>

              <div className="mt-5 space-y-4">
                {/* Persistent Admin Remember Toggle */}
                <button
                  type="button"
                  role="switch"
                  aria-checked={rememberAdmin}
                  onClick={() => setRememberAdmin((v) => !v)}
                  className={cn(
                    'flex w-full items-center justify-between gap-3 rounded-2xl border-2 px-3.5 py-2.5 text-left transition',
                    rememberAdmin
                      ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200'
                      : 'border-border bg-muted/40 text-muted-foreground'
                  )}
                >
                  <span className="text-xs font-bold leading-snug">
                    🔒 Lưu đăng nhập Gmail (lần sau vào thẳng bảng điều khiển)
                  </span>
                  <span
                    className={cn(
                      'inline-flex h-5 w-9 shrink-0 items-center rounded-full p-0.5 transition-colors',
                      rememberAdmin ? 'bg-emerald-500' : 'bg-slate-300 dark:bg-slate-700'
                    )}
                  >
                    <span
                      className={cn(
                        'h-4 w-4 rounded-full bg-white shadow transition-transform',
                        rememberAdmin ? 'translate-x-4' : 'translate-x-0'
                      )}
                    />
                  </span>
                </button>

                <div className="flex flex-col items-center gap-3 rounded-2xl border border-border bg-muted/30 p-4">
                  <div className="flex items-center gap-2 text-xs font-extrabold text-foreground">
                    <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                      <path fill="#EA4335" d="M12 10.2v3.9h5.4c-.2 1.3-1.5 3.9-5.4 3.9-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.7 3.4 14.6 2.5 12 2.5 6.8 2.5 2.5 6.8 2.5 12s4.3 9.5 9.5 9.5c5.5 0 9.1-3.9 9.1-9.3 0-.6-.1-1.1-.2-1.6H12z" />
                      <path fill="#34A853" d="M3.6 7.5l3.2 2.3C7.7 7.8 9.7 6.5 12 6.5c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.7 3.4 14.6 2.5 12 2.5 8.3 2.5 5.1 4.6 3.6 7.5z" />
                      <path fill="#FBBC05" d="M12 21.5c2.5 0 4.6-.8 6.2-2.3l-2.9-2.4c-.8.5-1.9.9-3.3.9-2.6 0-4.8-1.7-5.6-4.1l-3.2 2.5c1.5 3.1 4.8 5.4 8.8 5.4z" />
                      <path fill="#4285F4" d="M21.1 12.2c0-.6-.1-1.1-.2-1.6H12v3.9h5.4c-.3 1.4-1.1 2.4-2.1 3.1l2.9 2.4c1.7-1.6 2.9-4 2.9-7.8z" />
                    </svg>
                    <span>Đăng nhập Giáo viên bằng Google / Gmail</span>
                  </div>
                  {googleClientId ? (
                    <div ref={googleBtnRef} className="min-h-[44px]" />
                  ) : (
                    <div className="rounded-xl border-2 border-amber-300 bg-amber-50 p-3 text-center text-sm font-medium text-amber-900 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-200">
                      Hệ thống chưa cấu hình <code>GOOGLE_CLIENT_ID</code> trên Cloudflare Worker.
                    </div>
                  )}
                </div>

                {authError && (
                  <div role="alert" className="w-full rounded-xl border-2 border-red-300 bg-red-50 p-3 text-sm font-medium text-red-700 dark:border-red-800 dark:bg-red-950/50 dark:text-red-300">
                    {authError}
                  </div>
                )}
              </div>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  const chapters = data.catalog.chapters.filter((c) => !selCourse || c.course_id === selCourse);
  const lessons = data.catalog.lessons.filter((l) => (selChapter ? l.chapter_id === selChapter : false));
  const topics = data.catalog.topics.filter((t) => (selLesson ? t.lesson_id === selLesson : false));
  const selectedTopicObj = data.catalog.topics.find((t) => t.id === selTopic);

  const courseMap = Object.fromEntries(data.catalog.courses.map((c) => [c.id, c]));
  const chapterMap = Object.fromEntries(data.catalog.chapters.map((ch) => [ch.id, ch]));
  const lessonMap = Object.fromEntries(data.catalog.lessons.map((l) => [l.id, l]));
  const topicMap = Object.fromEntries(data.catalog.topics.map((t) => [t.id, t]));

  const isAdvancedCourseObj = (c?: AdminNode) =>
    !!c && (c.id.startsWith('CRS_NC_') || /nâng cao|vào 10|ôn thi/i.test(c.title));
  const selectedCourseObj = selCourse ? courseMap[selCourse] : undefined;
  const isAdvancedSelected = isAdvancedCourseObj(selectedCourseObj);

  const videosEnriched = data.catalog.videos.map((v) => {
    const tp = topicMap[v.topic_id];
    const ls = tp?.lesson_id ? lessonMap[tp.lesson_id] : undefined;
    const ch = ls?.chapter_id ? chapterMap[ls.chapter_id] : undefined;
    const cr = ch?.course_id ? courseMap[ch.course_id] : undefined;
    const isAdv = isAdvancedCourseObj(cr);
    return {
      ...v,
      topicTitle: tp?.title || '',
      lessonId: ls?.id || '',
      lessonTitle: ls?.title || '',
      chapterId: ch?.id || '',
      chapterTitle: ch?.title || '',
      courseId: cr?.id || '',
      courseTitle: cr?.title || '',
      isAdvanced: isAdv,
    };
  });

  const videoCountsByCourse: Record<string, number> = {};
  for (const v of videosEnriched) {
    if (v.courseId) videoCountsByCourse[v.courseId] = (videoCountsByCourse[v.courseId] || 0) + 1;
  }

  const vq = videoQuery.trim().toLocaleLowerCase('vi');
  const filteredVideos = videosEnriched.filter((v) => {
    if (selCourse && v.courseId !== selCourse) return false;
    if (selChapter && v.chapterId !== selChapter) return false;
    if (selLesson && v.lessonId !== selLesson) return false;
    if (selTopic && v.topic_id !== selTopic) return false;
    if (videoStatusFilter === 'published' && v.status !== 'published') return false;
    if (videoStatusFilter === 'hidden' && v.status === 'published') return false;
    if (!vq) return true;
    return `${v.title} ${v.topicTitle} ${v.lessonTitle} ${v.chapterTitle} ${v.courseTitle}`
      .toLocaleLowerCase('vi')
      .includes(vq);
  });

  const getVideoUrls = (driveFileId: string) => {
    if (driveFileId.startsWith('yt:')) {
      const ytId = driveFileId.slice(3);
      return {
        isYt: true,
        shortLabel: `youtu.be/${ytId}`,
        externalUrl: `https://www.youtube.com/watch?v=${encodeURIComponent(ytId)}`,
        embedUrl: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(ytId)}?rel=0`,
        thumbUrl: `https://i.ytimg.com/vi/${encodeURIComponent(ytId)}/hqdefault.jpg`,
      };
    }
    return {
      isYt: false,
      shortLabel: `drive.google.com/.../${driveFileId.slice(0, 10)}`,
      externalUrl: `https://drive.google.com/file/d/${encodeURIComponent(driveFileId)}/view`,
      embedUrl: `https://drive.google.com/file/d/${encodeURIComponent(driveFileId)}/preview`,
      thumbUrl: '',
    };
  };

  const renderVideoRow = (
    v: (typeof filteredVideos)[number],
    orderControls?: React.ReactNode
  ) => {
    const isPub = v.status === 'published';
    const urls = getVideoUrls(v.drive_file_id);
    const breadcrumbPath = v.isAdvanced
      ? [v.courseTitle, v.chapterTitle, v.topicTitle].filter(Boolean).join(' › ')
      : [v.courseTitle, v.chapterTitle, v.lessonTitle, v.topicTitle].filter(Boolean).join(' › ');
    return (
      <div
        key={v.id}
        className="teal-glass-card flex flex-col gap-3 overflow-hidden rounded-2xl p-3.5"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
          <div className="flex shrink-0 items-start gap-2">
            {orderControls}
            <button
              type="button"
              onClick={() => setVideoPreviewModal({ open: true, title: v.title, driveFileId: v.drive_file_id })}
              title="Bấm để xem thử video ngay"
              className="group relative aspect-video w-36 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-slate-900 shadow-xs sm:w-40 dark:border-slate-700"
            >
              {urls.thumbUrl ? (
                <img
                  src={urls.thumbUrl}
                  alt={v.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-teal-700 to-emerald-900 text-white">
                  <Video className="h-6 w-6 opacity-90" />
                  <span className="mt-1 text-[10px] font-semibold">Google Drive</span>
                </div>
              )}
              <span className="absolute inset-0 flex items-center justify-center bg-black/25 opacity-0 transition-opacity group-hover:opacity-100">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-teal-700 shadow">
                  <Play className="ml-0.5 h-4 w-4 fill-current" />
                </span>
              </span>
            </button>
          </div>

          <div className="min-w-0 flex-1 space-y-2">
            {/* Row 1: Bold title + YouTube/Drive pill + Status pill + Like/Comment counters */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex min-w-0 flex-wrap items-center gap-2">
                <span className="break-words font-bold text-slate-900 dark:text-slate-100">{v.title}</span>
                {urls.isYt ? (
                  <Badge className="bg-rose-100 text-[10px] font-semibold text-rose-700 hover:bg-rose-100 dark:bg-rose-950/70 dark:text-rose-300">
                    YouTube
                  </Badge>
                ) : (
                  <Badge className="bg-sky-100 text-[10px] font-semibold text-sky-700 hover:bg-sky-100 dark:bg-sky-950/70 dark:text-sky-300">
                    Drive
                  </Badge>
                )}
                {renderBadge(v.status)}
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                <span
                  className="inline-flex h-7 items-center gap-1 rounded-full bg-rose-50 px-2.5 text-xs font-semibold tabular-nums text-rose-700 ring-1 ring-rose-200/70 dark:bg-rose-950/50 dark:text-rose-300 dark:ring-rose-800"
                  title="Lượt thích"
                >
                  <Heart className="h-3 w-3 fill-rose-500 text-rose-500" /> {likeCounts[v.id] || 0}
                </span>
                <button
                  type="button"
                  onClick={() => openCommentsModal(v.id, v.title)}
                  className="inline-flex h-7 items-center gap-1 rounded-full bg-teal-50 px-2.5 text-xs font-semibold tabular-nums text-teal-700 ring-1 ring-teal-200/70 transition-colors hover:bg-teal-100 dark:bg-teal-950/50 dark:text-teal-300 dark:ring-teal-800"
                  title="Xem bình luận học sinh"
                >
                  <MessageSquare className="h-3 w-3" /> {commentCounts[v.id] || 0}
                </button>
              </div>
            </div>

            {/* Row 2: Breadcrumb path */}
            <div className="break-words text-xs font-medium text-teal-700 dark:text-cyan-300">
              {breadcrumbPath}
            </div>

            {/* Row 3: Short link pill + Quick link controls + Management buttons (flex-wrap so ZERO clip) */}
            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              <div className="flex max-w-full items-center gap-1.5 rounded-lg border border-[#D9E7E4] bg-[#F6FAF9] px-2.5 py-1 text-xs dark:border-[#173B3B] dark:bg-[#0B2223]">
                <Link2 className="h-3.5 w-3.5 shrink-0 text-teal-600 dark:text-teal-400" />
                <a
                  href={urls.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={urls.externalUrl}
                  className="max-w-[180px] truncate font-mono text-[11px] font-medium text-teal-700 underline-offset-2 hover:underline dark:text-teal-300 sm:max-w-[240px]"
                >
                  {urls.shortLabel}
                </a>
              </div>

              <a href={urls.externalUrl} target="_blank" rel="noopener noreferrer">
                <Button
                  variant="outline"
                  size="sm"
                  className="h-7 gap-1 border-teal-200 px-2 text-[11px] font-semibold text-teal-700 hover:bg-teal-50 dark:border-teal-800 dark:text-teal-300"
                  title="Mở link gốc ở tab mới để kiểm tra"
                >
                  <ExternalLink className="h-3 w-3" /> Mở link
                </Button>
              </a>

              <Button
                variant="outline"
                size="sm"
                className="h-7 gap-1 px-2 text-[11px]"
                title="Chép đường dẫn video"
                onClick={() => {
                  navigator.clipboard?.writeText(urls.externalUrl);
                  notify('Đã chép link video!');
                }}
              >
                <Copy className="h-3 w-3" /> Chép
              </Button>

              <Button
                variant="outline"
                size="sm"
                className="h-7 gap-1 border-amber-200 px-2 text-[11px] font-semibold text-amber-700 hover:bg-amber-50 dark:border-amber-800 dark:text-amber-300"
                onClick={() => setVideoPreviewModal({ open: true, title: v.title, driveFileId: v.drive_file_id })}
              >
                <Play className="h-3 w-3" /> Xem thử
              </Button>

              {!isPub ? (
                <Button
                  size="sm"
                  className="h-7 bg-emerald-600 px-2.5 text-[11px] font-bold text-white shadow-xs hover:bg-emerald-700"
                  onClick={async () => {
                    if (v.drive_file_id.startsWith('yt:')) {
                      await apiRequest('/api/admin/video/publish', 'POST', { videoId: v.id, status: 'published' });
                      notify('Đã xuất bản video YouTube!');
                      await loadDashboard();
                    } else {
                      setPublishModal({ open: true, videoId: v.id, title: v.title });
                    }
                  }}
                >
                  Xuất bản
                </Button>
              ) : (
                <Button
                  variant="outline"
                  size="sm"
                  className="h-7 border-2 border-amber-300 px-2 text-[11px] font-bold text-amber-800 hover:bg-amber-50 dark:border-amber-700 dark:text-amber-300 dark:hover:bg-amber-950/60"
                  onClick={async () => {
                    let tok = '';
                    if (!v.drive_file_id.startsWith('yt:')) {
                      try { tok = await getDriveAccessToken(); } catch {}
                    }
                    await apiRequest('/api/admin/video/publish', 'POST', { videoId: v.id, status: 'hidden', driveToken: tok });
                    await loadDashboard();
                  }}
                >
                  Ẩn
                </Button>
              )}

              <Button
                variant="outline"
                size="sm"
                className="h-7 border-2 border-sky-300 px-2 text-[11px] font-bold text-sky-700 hover:bg-sky-50 dark:border-sky-700 dark:text-sky-300 dark:hover:bg-sky-950/60"
                onClick={() =>
                  setVideoEditModal({
                    open: true,
                    videoId: v.id,
                    title: v.title,
                    url: urls.externalUrl,
                  })
                }
              >
                Sửa / Đổi link
              </Button>

              <Button
                variant="destructive"
                size="sm"
                className="h-7 px-2.5 text-[11px] font-bold shadow-xs"
                onClick={() => {
                  if (confirm('Xóa video này khỏi danh mục?')) {
                    apiRequest('/api/admin/node/delete', 'POST', {
                      level: 'video',
                      id: v.id,
                      permanent: true,
                      confirmed: true,
                    }).then(() => loadDashboard());
                  }
                }}
              >
                Xóa
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const courseNameMap = Object.fromEntries(data.catalog.courses.map((c) => [c.id, c.title]));
  const filteredStudents = data.students.filter((s) => {
    const q = studentQuery.trim().toLowerCase();
    if (studentCourseFilter && !s.courseIds.includes(studentCourseFilter)) return false;
    return !q || s.code.toLowerCase().includes(q) || s.full_name.toLowerCase().includes(q);
  });

  const renderBadge = (st: string) => {
    if (st === 'published') return <Badge className="bg-emerald-100 text-emerald-800 hover:bg-emerald-100">Xuất bản</Badge>;
    if (st === 'draft') return <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-100">Nháp</Badge>;
    return <Badge variant="secondary">Đang ẩn</Badge>;
  };

  const publishedVideosCount = data.catalog.videos.filter((v) => v.status === 'published').length;
  const activeStudentsCount = data.students.filter((s) => s.status !== 'locked').length;
  const likeCounts = data.likeCounts || {};
  const commentCounts = data.commentCounts || {};
  const questionsList = data.questions || [];
  const pendingQuestionsCount = data.pendingQuestionsCount ?? questionsList.filter((q) => q.status === 'pending').length;

  async function openCommentsModal(videoId: string, title: string) {
    setCommentModal({ open: true, videoId, title, comments: [], reply: '' });
    try {
      const res = await apiRequest<{ ok: true; comments: VideoComment[] }>(
        `/api/admin/video/${encodeURIComponent(videoId)}/comments`,
        'GET'
      );
      setCommentModal((s) => (s.videoId === videoId ? { ...s, comments: res.comments || [] } : s));
    } catch (err: any) {
      notify(`Lỗi tải bình luận: ${err.message}`);
    }
  }

  return (
    <div className="space-y-5 overflow-x-clip">
      {toast && (
        <div role="status" className="fixed bottom-4 right-4 z-50 rounded-xl bg-slate-900 px-4 py-3 text-sm font-medium text-white shadow-lg ring-1 ring-slate-700">
          {toast}
        </div>
      )}

      {/* TEAL DEEP GLASS ADMIN CONSOLE HEADER (.toon-quest-hero) */}
      <TealReveal>
      <div className="teal-band-deep toon-quest-hero overflow-hidden px-5 py-5 text-white shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-teal-300 ring-1 ring-white/25">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-display text-lg font-extrabold text-white">Quản trị SMART MATH LEARNING</h1>
                <span className="rounded-md bg-teal-600 px-2 py-0.5 text-[10px] font-black text-white shadow-xs">
                  CONSOLE
                </span>
              </div>
              <div className="text-xs text-teal-100/90">
                Giáo viên: <span className="font-bold text-white">{adminEmail}</span>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              size="sm"
              className="rounded-xl border-white/30 bg-white/10 font-bold text-white hover:bg-white/20 hover:text-white"
              onClick={() => loadDashboard()}
            >
              <RefreshCw className="mr-1.5 h-4 w-4" /> Làm mới
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="btn-teal-primary rounded-xl border-0 font-bold"
              onClick={handleLogout}
            >
              <LogOut className="mr-1.5 h-4 w-4" /> Đăng xuất
            </Button>
          </div>
        </div>
      </div>
      </TealReveal>

      {/* 4-CARD ROYAL MULTI-COLOR KPI STRIP */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <button
          type="button"
          onClick={() => setActiveSection('content')}
          className="overflow-hidden rounded-2xl border border-red-200/80 border-t-4 border-t-red-700 bg-gradient-to-br from-white to-red-50/80 text-left shadow-xs transition hover:-translate-y-0.5 hover:shadow-md dark:border-red-900/50 dark:border-t-red-500 dark:from-[#220A10] dark:to-[#18070B]"
        >
          <div className="flex items-center gap-3 px-4 py-3.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-700 text-white shadow-xs">
              <BookOpen className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <div className="text-[11px] font-bold text-red-800 dark:text-red-300">Khối lớp</div>
              <div className="font-display text-base font-extrabold tabular-nums text-foreground dark:text-white">{data.catalog.courses.length}</div>
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setActiveSection('content')}
          className="overflow-hidden rounded-2xl border border-amber-200/80 border-t-4 border-t-amber-500 bg-gradient-to-br from-white to-amber-50/80 text-left shadow-xs transition hover:-translate-y-0.5 hover:shadow-md dark:border-amber-900/50 dark:border-t-amber-400 dark:from-[#261807] dark:to-[#181006]"
        >
          <div className="flex items-center gap-3 px-4 py-3.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500 text-white shadow-xs">
              <Video className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <div className="text-[11px] font-bold text-amber-800 dark:text-amber-300">Video xuất bản</div>
              <div className="font-display text-base font-extrabold tabular-nums text-foreground dark:text-white">
                {publishedVideosCount}<span className="text-xs font-semibold text-muted-foreground"> / {data.catalog.videos.length}</span>
              </div>
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setActiveSection('students')}
          className="overflow-hidden rounded-2xl border border-teal-200/80 border-t-4 border-t-teal-600 bg-gradient-to-br from-white to-teal-50/80 text-left shadow-xs transition hover:-translate-y-0.5 hover:shadow-md dark:border-teal-900/50 dark:border-t-teal-400 dark:from-[#072220] dark:to-[#061816]"
        >
          <div className="flex items-center gap-3 px-4 py-3.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-600 text-white shadow-xs">
              <Users className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <div className="text-[11px] font-bold text-teal-800 dark:text-teal-300">Học sinh</div>
              <div className="font-display text-base font-extrabold tabular-nums text-foreground dark:text-white">
                {activeStudentsCount}<span className="text-xs font-semibold text-muted-foreground"> / {data.students.length}</span>
              </div>
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setActiveSection('qa')}
          className="overflow-hidden rounded-2xl border border-violet-200/80 border-t-4 border-t-violet-600 bg-gradient-to-br from-white to-violet-50/80 text-left shadow-xs transition hover:-translate-y-0.5 hover:shadow-md dark:border-violet-900/50 dark:border-t-violet-400 dark:from-[#1B102E] dark:to-[#120A20]"
        >
          <div className="flex items-center gap-3 px-4 py-3.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-600 text-white shadow-xs">
              <MessageCircleQuestion className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <div className="text-[11px] font-bold text-violet-800 dark:text-violet-300">Hỏi đáp chờ</div>
              <div className="font-display text-base font-extrabold tabular-nums text-foreground dark:text-white">
                {pendingQuestionsCount}<span className="text-xs font-semibold text-muted-foreground"> / {questionsList.length}</span>
              </div>
            </div>
          </div>
        </button>
      </div>

      {/* 3-GROUP HORIZONTAL TOON TOOL GROUPS */}
      <nav className="grid grid-cols-1 gap-3 lg:grid-cols-12" aria-label="Menu quản trị">
        {(() => {
          const totalDmUnread = dmThreads.reduce((sum, t) => sum + (t.unread_count || 0), 0);
          const groups = [
            {
              key: 'teach',
              colSpan: 'lg:col-span-4',
              title: '📚 GIẢNG DẠY',
              titleClass: 'text-cyan-700 dark:text-cyan-300',
              items: [
                { id: 'content', label: 'Học liệu & Video', cartoon: 'books', count: data.catalog.videos.length },
                { id: 'flashcards', label: 'Ghép cặp Lý thuyết', cartoon: 'brain', count: (data.flashcards || []).length },
                { id: 'exams', label: 'Phòng thi Azota', cartoon: 'open-book' },
                { id: 'game', label: 'Kho Trò chơi', cartoon: 'video-game' },
              ],
            },
            {
              key: 'students',
              colSpan: 'lg:col-span-5',
              title: '👩‍🎓 HỌC SINH & TƯƠNG TÁC',
              titleClass: 'text-fuchsia-700 dark:text-fuchsia-300',
              items: [
                { id: 'students', label: 'Học sinh', cartoon: 'school', count: data.students.length },
                { id: 'qa', label: 'Hỏi đáp', cartoon: 'light-bulb', count: pendingQuestionsCount, highlight: pendingQuestionsCount > 0 },
                { id: 'dm', label: 'Nhắn tin riêng', cartoon: 'open-book', count: totalDmUnread > 0 ? totalDmUnread : undefined, highlight: totalDmUnread > 0 },
                { id: 'arena', label: 'Đấu trường XP', cartoon: 'trophy' },
              ],
            },
            {
              key: 'system',
              colSpan: 'lg:col-span-3',
              title: '⚙️ HỆ THỐNG',
              titleClass: 'text-amber-700 dark:text-amber-300',
              items: [
                { id: 'backups', label: 'Sao lưu D1', cartoon: 'gem-stone' },
                { id: 'ai', label: 'AI Gemini', cartoon: 'sparkles' },
                { id: 'system', label: 'Hệ thống', cartoon: 'gear' },
              ],
            },
          ] as const;

          return groups.map((grp) => (
            <div
              key={grp.key}
              className={cn(
                'royal-zone-basic flex flex-col gap-2 rounded-2xl p-3.5 shadow-xs',
                grp.colSpan
              )}
            >
              <div className={cn('text-[11px] font-black uppercase tracking-wider', grp.titleClass)}>
                {grp.title}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {grp.items.map((item) => {
                  const isAct = activeSection === item.id;
                  const isAlert = 'highlight' in item && item.highlight;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setActiveSection(item.id);
                        if (item.id === 'arena') {
                          apiRequest<{ ok: true; overallLeaderboard: ArenaOverallEntry[]; attempts: any[] }>(
                            `/api/admin/arena${arenaChapterFilter ? `?chapterId=${encodeURIComponent(arenaChapterFilter)}` : ''}`,
                            'GET'
                          ).then(setArenaData).catch(() => {});
                        } else if (item.id === 'dm') {
                          void loadDmThreads();
                          if (dmMode === 'single' && dmSelectedStudentId) {
                            void loadDmMessages(dmSelectedStudentId);
                          }
                        }
                      }}
                      className={cn(
                        'inline-flex items-center gap-1.5 transition-all sm:text-xs',
                        isAct ? 'ribbon-filter-pill-active font-bold text-white' : 'ribbon-filter-pill font-semibold'
                      )}
                    >
                      <CartoonIcon name={item.cartoon} size={17} />
                      <span className="whitespace-nowrap">{item.label}</span>
                      {'count' in item && item.count !== undefined && (
                        <span
                          className={cn(
                            'rounded-full px-1.5 py-0.5 text-[10px] font-extrabold tabular-nums',
                            isAct
                              ? 'bg-white/25 text-white'
                              : isAlert
                                ? 'bg-rose-500 text-white'
                                : 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200'
                          )}
                        >
                          {item.count}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ));
        })()}
      </nav>

      {/* FULL-WIDTH MAIN WORKSPACE */}
      <div className="min-w-0 space-y-5">
          {/* SECTION 1: HỌC LIỆU (CLEAN GRADE PILLS + FILTER + FULL-WIDTH VIDEO LIST) */}
          {activeSection === 'content' && (
            <div className="space-y-4">
              {/* 1. GRADE PILL TABS (.unified-action-ribbon) */}
              <div className="unified-action-ribbon flex flex-wrap items-center justify-between gap-3 rounded-2xl p-3.5">
                <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Lọc theo khối lớp">
                  <button
                    type="button"
                    onClick={() => {
                      setSelCourse('');
                      setSelChapter('');
                      setSelLesson('');
                      setSelTopic('');
                    }}
                    className={cn(
                      'inline-flex items-center gap-1.5 transition-all sm:text-sm',
                      selCourse === '' ? 'ribbon-filter-pill-active font-bold text-white' : 'ribbon-filter-pill font-semibold'
                    )}
                  >
                    <CartoonIcon name="books" size={16} />
                    Tất cả
                    <span className={cn('rounded-full px-1.5 py-0.5 text-[11px] tabular-nums', selCourse === '' ? 'bg-white/25 text-white' : 'bg-white text-slate-700 dark:bg-slate-700 dark:text-slate-200')}>
                      {videosEnriched.length}
                    </span>
                  </button>
                  {data.catalog.courses.map((c) => {
                    const isAct = selCourse === c.id;
                    const cnt = videoCountsByCourse[c.id] || 0;
                    return (
                      <div
                        key={c.id}
                        className={cn(
                          'inline-flex items-center rounded-xl transition-all',
                          isAct ? 'ribbon-filter-pill-active text-white' : 'ribbon-filter-pill'
                        )}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setSelCourse(c.id);
                            setSelTopic('');
                            if (isAdvancedCourseObj(c)) {
                              const rootCh = data.catalog.chapters.find((ch) => ch.course_id === c.id);
                              const rootLs = rootCh ? data.catalog.lessons.find((l) => l.chapter_id === rootCh.id) : undefined;
                              setSelChapter(rootCh?.id || '');
                              setSelLesson(rootLs?.id || '');
                            } else {
                              setSelChapter('');
                              setSelLesson('');
                            }
                          }}
                          className="inline-flex items-center gap-1.5 py-1.5 pl-3.5 pr-1.5 text-xs font-semibold sm:text-sm"
                        >
                          <span className={cn('h-2 w-2 rounded-full', ADMIN_COURSE_DOT[c.cover_theme || 'teal'] || 'bg-teal-500', isAct ? 'ring-1 ring-white' : '')} />
                          <span>{c.title}</span>
                          <span className={cn('rounded-full px-1.5 py-0.5 text-[11px] tabular-nums', isAct ? 'bg-white/25 text-white' : 'bg-white text-slate-700 dark:bg-slate-700 dark:text-slate-200')}>
                            {cnt}
                          </span>
                        </button>
                        <button
                          type="button"
                          aria-label={`Xóa lớp ${c.title}`}
                          title={`Xóa lớp "${c.title}"`}
                          onClick={async (e) => {
                            e.stopPropagation();
                            const warnMsg =
                              cnt > 0
                                ? `CẢNH BÁO: Lớp "${c.title}" đang có ${cnt} video và toàn bộ chủ đề bên trong.\n\nBạn có CHẮC CHẮN muốn XÓA VĨNH VIỄN lớp này khỏi website không?`
                                : `Xác nhận xóa vĩnh viễn lớp "${c.title}"?`;
                            if (!confirm(warnMsg)) return;
                            try {
                              await apiRequest('/api/admin/node/delete', 'POST', {
                                level: 'course',
                                id: c.id,
                                permanent: true,
                                confirmed: true,
                              });
                              if (selCourse === c.id) {
                                setSelCourse('');
                                setSelChapter('');
                                setSelLesson('');
                                setSelTopic('');
                              }
                              notify(`Đã xóa lớp "${c.title}".`);
                              await loadDashboard();
                            } catch (err: any) {
                              notify(`Lỗi xóa lớp: ${err?.message || 'Không rõ'}`);
                            }
                          }}
                          className={cn(
                            'mr-1.5 inline-flex h-5 w-5 items-center justify-center rounded-full transition-colors',
                            isAct
                              ? 'text-white/85 hover:bg-white/25 hover:text-white'
                              : 'text-slate-400 hover:bg-rose-100 hover:text-rose-700 dark:hover:bg-rose-900/60 dark:hover:text-rose-300'
                          )}
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {selectedCourseObj && (
                    <>
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-teal-200 text-xs font-semibold text-teal-700 hover:bg-teal-50 dark:border-teal-700 dark:text-teal-300"
                        onClick={() =>
                          setNodeModal({
                            open: true,
                            level: 'course',
                            id: selectedCourseObj.id,
                            title: selectedCourseObj.title,
                            status: selectedCourseObj.status,
                            sort_order: String(selectedCourseObj.sort_order),
                            description: selectedCourseObj.description || '',
                            cover_theme: selectedCourseObj.cover_theme || 'teal',
                          })
                        }
                      >
                        Đổi màu / Bìa
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="btn-teal-glass text-xs font-bold"
                        onClick={() => setCoverModalCourse(selectedCourseObj as AdminNode & { cover_image?: string | null })}
                      >
                        <ImageIcon className="mr-1.5 h-3.5 w-3.5" /> Đổi ảnh bìa lớp
                      </Button>
                    </>
                  )}
                  <Button
                    size="sm"
                    className="bg-teal-600 text-xs font-semibold text-white hover:bg-teal-700"
                    onClick={() => setCustomCourseModal({ open: true, title: '', description: '', cover_theme: 'teal', mode: 'flat' })}
                  >
                    <Plus className="mr-1 h-3.5 w-3.5" /> Thêm lớp
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-xs"
                    onClick={() => setShowTreeManager((v) => !v)}
                  >
                    {showTreeManager ? 'Ẩn quản lý danh mục' : 'Quản lý lớp / chương / bài'}
                  </Button>
                </div>
              </div>

              {selectedCourseObj && isAdvancedSelected ? (
                <AdminCourseTracksPanel
                  course={selectedCourseObj}
                  chapters={data.catalog.chapters}
                  lessons={data.catalog.lessons}
                  topics={data.catalog.topics}
                  videos={videosEnriched.filter((v) => v.courseId === selectedCourseObj.id)}
                  onReload={loadDashboard}
                  notify={notify}
                  onPreviewVideo={(title, driveFileId) => setVideoPreviewModal({ open: true, title, driveFileId })}
                  onEditVideo={(videoId, title, url) => setVideoEditModal({ open: true, videoId, title, url })}
                  onOpenNodeModal={(level, node) =>
                    setNodeModal({
                      open: true,
                      level,
                      id: node.id,
                      title: node.title,
                      status: node.status,
                      sort_order: String(node.sort_order),
                      description: node.description || '',
                      cover_theme: node.cover_theme || 'teal',
                    })
                  }
                />
              ) : (
                <>
              {/* 2. COMPACT FILTER BAR: (hidden Chương/Bài for Advanced courses!) */}
              <div
                className={cn(
                  'grid gap-2.5 rounded-2xl border-2 border-slate-200/90 bg-white p-3.5 shadow-sm dark:border-[#163838] dark:bg-[#0B2223]',
                  isAdvancedSelected ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-4'
                )}
              >
                {!isAdvancedSelected && (
                  <>
                    <div>
                      <label className="mb-1 block text-[11px] font-bold uppercase tracking-wide text-slate-500">
                        Chương ({chapters.length})
                      </label>
                      <select
                        className="w-full rounded-lg border border-[#DCE7E5] bg-[#F4F7F6] px-2.5 py-1.5 text-sm font-medium text-slate-900 focus:border-teal-500 disabled:opacity-50 dark:border-[#163838] dark:bg-[#071314] dark:text-slate-100"
                        disabled={!selCourse}
                        value={selChapter}
                        onChange={(e) => {
                          setSelChapter(e.target.value);
                          setSelLesson('');
                          setSelTopic('');
                        }}
                      >
                        <option value="">{selCourse ? 'Tất cả chương' : 'Chọn 1 lớp trước'}</option>
                        {chapters.map((ch) => (
                          <option key={ch.id} value={ch.id}>{ch.title}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="mb-1 block text-[11px] font-bold uppercase tracking-wide text-slate-500">
                        Bài học ({lessons.length})
                      </label>
                      <select
                        className="w-full rounded-lg border border-[#DCE7E5] bg-[#F4F7F6] px-2.5 py-1.5 text-sm font-medium text-slate-900 focus:border-teal-500 disabled:opacity-50 dark:border-[#163838] dark:bg-[#071314] dark:text-slate-100"
                        disabled={!selChapter}
                        value={selLesson}
                        onChange={(e) => {
                          setSelLesson(e.target.value);
                          setSelTopic('');
                        }}
                      >
                        <option value="">{selChapter ? 'Tất cả bài học' : 'Chọn 1 chương trước'}</option>
                        {lessons.map((ls) => (
                          <option key={ls.id} value={ls.id}>{ls.title}</option>
                        ))}
                      </select>
                    </div>
                  </>
                )}

                <div>
                  <label className="mb-1 block text-[11px] font-bold uppercase tracking-wide text-slate-500">
                    Chủ đề ({topics.length})
                  </label>
                  <div className="flex items-center gap-1.5">
                    <select
                      className="w-full min-w-0 flex-1 rounded-lg border border-[#DCE7E5] bg-[#F4F7F6] px-2.5 py-1.5 text-sm font-medium text-slate-900 focus:border-teal-500 disabled:opacity-50 dark:border-[#163838] dark:bg-[#071314] dark:text-slate-100"
                      disabled={!selLesson}
                      value={selTopic}
                      onChange={(e) => setSelTopic(e.target.value)}
                    >
                      <option value="">{selLesson ? 'Tất cả chủ đề' : 'Chọn 1 bài học trước'}</option>
                      {topics.map((tp) => (
                        <option key={tp.id} value={tp.id}>{tp.title}</option>
                      ))}
                    </select>
                    {selTopic && (
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        title="Xóa chủ đề đang chọn (dùng khi bị trùng)"
                        className="h-[34px] shrink-0 border-rose-200 px-2 text-rose-600 hover:bg-rose-50 hover:text-rose-700 dark:border-rose-900 dark:text-rose-400"
                        onClick={async () => {
                          const tpName = topics.find((t) => t.id === selTopic)?.title || 'chủ đề này';
                          if (!confirm(`Xóa vĩnh viễn chủ đề "${tpName}" (và các video bên trong nếu có)?`)) return;
                          await apiRequest('/api/admin/node/delete', 'POST', {
                            level: 'topic',
                            id: selTopic,
                            permanent: true,
                            confirmed: true,
                          });
                          setSelTopic('');
                          notify(`Đã xóa chủ đề "${tpName}"!`);
                          await loadDashboard();
                        }}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-[11px] font-bold uppercase tracking-wide text-slate-500">
                    Tìm nhanh video
                  </label>
                  <Input
                    className="h-[34px] bg-[#F4F7F6] text-sm dark:bg-[#071314]"
                    placeholder="Gõ tên video, bài, chủ đề..."
                    value={videoQuery}
                    onChange={(e) => setVideoQuery(e.target.value)}
                  />
                </div>
              </div>

              {/* 3. YOUTUBE QUICK ADD BOX (shows automatically when a Lesson or Advanced course is selected) */}
              {selLesson && !selectedTopicObj && (
                <div className="space-y-3 rounded-2xl border-2 border-dashed border-teal-300 bg-teal-50/40 p-4 dark:border-teal-800 dark:bg-teal-950/30">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-sm font-bold text-teal-900 dark:text-teal-200">
                      <Plus className="h-4 w-4 text-teal-600" />
                      {isAdvancedSelected
                        ? `Thêm nhanh Chủ đề & Link YouTube vào ${selectedCourseObj?.title}`
                        : 'Thêm nhanh Chủ đề & Link YouTube vào bài đang chọn'}
                    </div>
                    <Button variant="outline" size="sm" className="h-7 text-xs" onClick={() => setNodeModal({ open: true, level: 'topic', id: '', title: '', status: 'published', sort_order: '', description: '', cover_theme: 'teal' })}>
                      Chỉ tạo Chủ đề
                    </Button>
                  </div>
                  <div className="grid gap-3 md:grid-cols-[1fr_1.2fr_1fr_auto] md:items-end">
                    <div>
                      <Label htmlFor="quickTopicInput" className="text-xs font-semibold">Tên chủ đề mới *</Label>
                      <Input
                        id="quickTopicInput"
                        placeholder="VD: Dạng 1. Khái niệm tập hợp"
                        value={quickTopicTitle}
                        onChange={(e) => setQuickTopicTitle(e.target.value)}
                        className="mt-1 bg-white dark:bg-[#071314]"
                      />
                    </div>
                    <div>
                      <Label htmlFor="quickYtUrl" className="text-xs font-semibold">Link YouTube (Không công khai)</Label>
                      <Input
                        id="quickYtUrl"
                        placeholder="https://youtu.be/... hoặc youtube.com/watch?v=..."
                        value={ytUrl}
                        onChange={(e) => setYtUrl(e.target.value)}
                        className="mt-1 bg-white dark:bg-[#071314]"
                      />
                    </div>
                    <div>
                      <Label htmlFor="quickYtTitle" className="text-xs font-semibold">Tiêu đề video (tùy chọn)</Label>
                      <Input
                        id="quickYtTitle"
                        placeholder="Để trống sẽ lấy tên chủ đề"
                        value={ytTitle}
                        onChange={(e) => setYtTitle(e.target.value)}
                        className="mt-1 bg-white dark:bg-[#071314]"
                      />
                    </div>
                    <Button
                      className="bg-teal-600 font-semibold text-white hover:bg-teal-700"
                      disabled={uploading || !quickTopicTitle.trim()}
                      onClick={handleQuickCreateYouTube}
                    >
                      {uploading ? <Loader2 className="mr-1.5 h-4 w-4 animate-spin" /> : <Plus className="mr-1.5 h-4 w-4" />}
                      {ytUrl.trim() ? 'Lưu chủ đề & YouTube' : 'Tạo chủ đề'}
                    </Button>
                  </div>
                  {uploadStatus && (
                    <div className="text-xs font-medium text-teal-800 dark:text-teal-200">{uploadStatus}</div>
                  )}
                </div>
              )}

              {selectedTopicObj && (
                <div className="space-y-3 rounded-2xl border-2 border-dashed border-emerald-400/90 bg-[#E9F9F0] p-4 shadow-2xs dark:border-emerald-700/70 dark:bg-[#072017]">
                  <div className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                    Thêm video YouTube vào <b>{selectedTopicObj.title}</b> (không cần Google Drive):
                  </div>
                  <div className="grid gap-3 md:grid-cols-[1.4fr_1fr_auto] md:items-end">
                    <div>
                      <Label htmlFor="topicYtUrl" className="text-xs font-semibold">Link YouTube (Không công khai) *</Label>
                      <Input
                        id="topicYtUrl"
                        placeholder="https://youtu.be/... hoặc youtube.com/watch?v=..."
                        value={ytUrl}
                        onChange={(e) => setYtUrl(e.target.value)}
                        className="mt-1 bg-white dark:bg-[#071314]"
                      />
                    </div>
                    <div>
                      <Label htmlFor="topicYtTitle" className="text-xs font-semibold">Tiêu đề video</Label>
                      <Input
                        id="topicYtTitle"
                        placeholder="VD: Phần 1 - Lý thuyết trọng tâm"
                        value={ytTitle}
                        onChange={(e) => setYtTitle(e.target.value)}
                        className="mt-1 bg-white dark:bg-[#071314]"
                      />
                    </div>
                    <Button
                      className="bg-teal-600 font-semibold text-white hover:bg-teal-700"
                      disabled={uploading || !ytUrl.trim()}
                      onClick={handleAddYouTubeToTopic}
                    >
                      {uploading ? <Loader2 className="mr-1.5 h-4 w-4 animate-spin" /> : <Plus className="mr-1.5 h-4 w-4" />}
                      Thêm video YouTube
                    </Button>
                  </div>
                  {uploadStatus && (
                    <div className="text-xs font-medium text-teal-800 dark:text-teal-200">{uploadStatus}</div>
                  )}
                </div>
              )}

              {/* 3.5. INFOGRAPHIC CỦA BÀI HỌC */}
              {selLesson && (() => {
                const lessonInfs = (data.infographics || []).filter((inf) => inf.lesson_id === selLesson);
                return (
                  <Card className="border-2 border-amber-300/90 border-t-4 border-t-amber-500 bg-[#FFF8E3] shadow-sm dark:border-amber-800/60 dark:border-t-amber-400 dark:bg-[#1C160A]">
                    <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2 pb-2.5">
                      <CardTitle className="flex items-center gap-2 text-sm font-bold text-amber-950 dark:text-amber-200">
                        <ImageIcon className="h-4 w-4 text-amber-600" />
                        Infographic của bài học ({lessonInfs.length})
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {lessonInfs.length > 0 && (
                        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                          {lessonInfs.map((inf) => (
                            <div key={inf.id} className="overflow-hidden rounded-xl border border-amber-200 bg-white p-2 dark:border-amber-900/50 dark:bg-[#0B2223]">
                              <a href={inf.image_url} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-lg bg-slate-50">
                                <img src={inf.image_url} alt={inf.title} loading="lazy" className="h-36 w-full object-contain" />
                              </a>
                              <div className="mt-2 flex items-center justify-between gap-2">
                                <span className="truncate text-xs font-semibold text-slate-800 dark:text-slate-200">{inf.title}</span>
                                <div className="flex shrink-0 items-center gap-1">
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    className="h-6 px-2 text-xs"
                                    onClick={() =>
                                      setEditInfModal({
                                        open: true,
                                        id: inf.id,
                                        title: inf.title,
                                        imageUrl: inf.image_url,
                                        sort_order: String(inf.sort_order),
                                      })
                                    }
                                  >
                                    Sửa / Thay ảnh
                                  </Button>
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    className="h-6 px-1.5 text-rose-600"
                                    onClick={async () => {
                                      if (!confirm(`Xóa "${inf.title}"?`)) return;
                                      await apiRequest('/api/admin/infographics/delete', 'POST', { id: inf.id });
                                      notify('Đã xóa Infographic.');
                                      await loadDashboard();
                                    }}
                                  >
                                    <Trash2 className="h-3 w-3" />
                                  </Button>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                      <div className="grid gap-2 sm:grid-cols-[1.2fr_1fr_auto_auto] sm:items-end">
                        <div>
                          <Label className="text-xs">Dán link hoặc chọn ảnh Infographic từ máy</Label>
                          <Input
                            placeholder="https://... hoặc /infographics/..."
                            value={infUrl.startsWith('data:') ? '(Đã chọn ảnh từ máy)' : infUrl}
                            onChange={(e) => setInfUrl(e.target.value)}
                            className="mt-1 h-8 bg-white text-xs dark:bg-[#071314]"
                          />
                        </div>
                        <div>
                          <Label className="text-xs">Tiêu đề (tùy chọn)</Label>
                          <Input
                            placeholder="VD: Infographic tóm tắt"
                            value={infTitle}
                            onChange={(e) => setInfTitle(e.target.value)}
                            className="mt-1 h-8 bg-white text-xs dark:bg-[#071314]"
                          />
                        </div>
                        <label className="inline-flex h-8 cursor-pointer items-center justify-center rounded-md border border-amber-300 bg-white px-2.5 text-xs font-medium text-amber-800 hover:bg-amber-50">
                          Chọn ảnh
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={async (e) => {
                              const f = e.target.files?.[0];
                              if (!f) return;
                              try {
                                const dataUrl = await fileToCompressedDataUrl(f);
                                setInfUrl(dataUrl);
                                if (!infTitle.trim()) setInfTitle(f.name.replace(/\.[^.]+$/, ''));
                                notify('Đã nạp ảnh từ máy, bấm Thêm Infographic để lưu!');
                              } catch (err: any) {
                                notify(`Lỗi đọc ảnh: ${err.message}`);
                              }
                            }}
                          />
                        </label>
                        <Button
                          size="sm"
                          className="h-8 bg-amber-600 text-xs text-white hover:bg-amber-700"
                          disabled={!infUrl.trim()}
                          onClick={async () => {
                            await apiRequest('/api/admin/infographics/save', 'POST', {
                              lessonId: selLesson,
                              imageUrl: infUrl.trim(),
                              title: infTitle.trim(),
                            });
                            setInfUrl('');
                            setInfTitle('');
                            notify('Đã thêm Infographic cho bài học!');
                            await loadDashboard();
                          }}
                        >
                          <Plus className="mr-1 h-3.5 w-3.5" /> Thêm Infographic
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })()}

              {/* 4. FULL-WIDTH FILTERED VIDEO LIST (.book-frame) */}
              <Card className="teal-glass-card overflow-hidden rounded-2xl">
                <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50/70 pb-3 dark:border-slate-700 dark:bg-slate-800/60">
                  <div className="flex flex-wrap items-center gap-3">
                    <CardTitle className="text-base font-extrabold text-foreground dark:text-white">
                      Danh sách Video ({filteredVideos.length})
                    </CardTitle>
                    <div className="inline-flex rounded-xl border border-slate-300 bg-slate-100 p-0.5 text-xs dark:border-slate-700 dark:bg-slate-900">
                      {(
                        [
                          { id: 'all', label: 'Tất cả' },
                          { id: 'published', label: 'Đã xuất bản' },
                          { id: 'hidden', label: 'Đang ẩn / Nháp' },
                        ] as const
                      ).map((st) => (
                        <button
                          key={st.id}
                          type="button"
                          onClick={() => setVideoStatusFilter(st.id)}
                          className={`rounded-lg px-2.5 py-1 transition-colors ${
                            videoStatusFilter === st.id
                              ? 'bg-gradient-to-r from-sky-600 to-blue-600 font-bold text-white shadow-xs'
                              : 'font-semibold text-slate-700 hover:text-slate-950 dark:text-slate-300'
                          }`}
                        >
                          {st.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  {selectedTopicObj && (selectedTopicObj.drive_folder_id || data.settings.root_folder_id) && (
                    <a
                      href={`https://drive.google.com/drive/folders/${encodeURIComponent(selectedTopicObj.drive_folder_id || data.settings.root_folder_id)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button variant="outline" size="sm"><FolderOpen className="mr-1.5 h-4 w-4" /> Mở thư mục Drive</Button>
                    </a>
                  )}
                </CardHeader>
                <CardContent>
                  {filteredVideos.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-[#DCE7E5] py-10 text-center text-sm text-slate-500 dark:border-[#163838]">
                      {videosEnriched.length === 0
                        ? 'Chưa có video nào trong hệ thống. Chọn 1 Khối lớp → Chương → Bài học ở trên để thêm Chủ đề & tải video đầu tiên.'
                        : 'Không có video nào khớp với bộ lọc hiện tại.'}
                    </div>
                  ) : selTopic ? (
                    <SortableList
                      items={filteredVideos}
                      onReorder={(orderedIds) => reorderDirect('video', orderedIds)}
                      renderItem={(v, idx, dragHandle) => {
                        const vIds = filteredVideos.map((x) => x.id);
                        return renderVideoRow(
                          v,
                          <div className="flex items-center gap-1.5 pt-1">
                            {dragHandle}
                            <div className="flex flex-col gap-1">
                              <Button variant="outline" size="sm" className="h-6 px-1.5" disabled={idx === 0} onClick={() => moveOrder('video', vIds, idx, -1)}><ArrowUp className="h-3 w-3" /></Button>
                              <Button variant="outline" size="sm" className="h-6 px-1.5" disabled={idx === vIds.length - 1} onClick={() => moveOrder('video', vIds, idx, 1)}><ArrowDown className="h-3 w-3" /></Button>
                            </div>
                          </div>
                        );
                      }}
                    />
                  ) : (
                    <div className="space-y-2.5">
                      {filteredVideos.map((v) => renderVideoRow(v))}
                    </div>
                  )}
                </CardContent>
              </Card>
                </>
              )}

              {/* 5. COLLAPSIBLE CATEGORY MANAGER (only visible when teacher clicks "Quản lý lớp / chương / bài") */}
              {showTreeManager && (
                <Card className="border-2 border-teal-200/90 bg-white shadow-sm dark:border-[#163838] dark:bg-[#0B2223]">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-bold">Thêm / Sửa / Ẩn / Xóa Khối lớp, Chương, Bài học, Chủ đề</CardTitle>
                  </CardHeader>
                  <CardContent className="grid gap-3 md:grid-cols-2">
                    {(
                      [
                        { level: 'course', label: '1. Khối lớp', items: data.catalog.courses, sel: selCourse, setSel: (id: string) => { setSelCourse(id); setSelChapter(''); setSelLesson(''); setSelTopic(''); }, canAdd: true },
                        { level: 'chapter', label: '2. Chương', items: chapters, sel: selChapter, setSel: (id: string) => { setSelChapter(id); setSelLesson(''); setSelTopic(''); }, canAdd: !!selCourse },
                        { level: 'lesson', label: '3. Bài học', items: lessons, sel: selLesson, setSel: (id: string) => { setSelLesson(id); setSelTopic(''); }, canAdd: !!selChapter },
                        { level: 'topic', label: '4. Chủ đề', items: topics, sel: selTopic, setSel: setSelTopic, canAdd: !!selLesson },
                      ] as const
                    ).map((col) => (
                      <div key={col.level} className="rounded-xl border border-[#DCE7E5] bg-[#F4F7F6]/60 p-3 dark:border-[#163838] dark:bg-[#071314]/60">
                        <div className="mb-2 flex items-center justify-between">
                          <span className="text-xs font-bold uppercase text-slate-700 dark:text-slate-300">{col.label} ({col.items.length})</span>
                          <Button size="sm" className="h-7 bg-teal-600 px-2.5 text-xs text-white hover:bg-teal-700" disabled={!col.canAdd} onClick={() => setNodeModal({ open: true, level: col.level, id: '', title: '', status: 'published', sort_order: '', description: '', cover_theme: 'teal' })}>
                            <Plus className="mr-1 h-3 w-3" /> Thêm
                          </Button>
                        </div>
                        <div className="max-h-52 space-y-1.5 overflow-y-auto">
                          {col.items.map((item) => (
                            <div
                              key={item.id}
                              onClick={() => col.setSel(item.id)}
                              className={cn(
                                'cursor-pointer rounded-lg border bg-white p-2 text-xs dark:border-[#163838] dark:bg-[#0B2223]',
                                col.sel === item.id ? 'border-teal-500 bg-teal-50/70' : ''
                              )}
                            >
                              <div className="font-semibold text-slate-900 dark:text-slate-100">{item.title}</div>
                              <div className="mt-1 flex items-center justify-between" onClick={(e) => e.stopPropagation()}>
                                {renderBadge(item.status)}
                                <div className="flex gap-1">
                                  <Button variant="outline" size="sm" className="h-6 px-1.5" onClick={() => setNodeModal({ open: true, level: col.level, id: item.id, title: item.title, status: item.status, sort_order: String(item.sort_order), description: item.description || '', cover_theme: item.cover_theme || 'teal' })}>Sửa</Button>
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    className={cn('h-6 px-1.5', item.status === 'hidden' ? 'border-rose-300 bg-rose-50 text-rose-700' : 'text-rose-600')}
                                    onClick={async () => {
                                      const isHidden = item.status === 'hidden';
                                      const msg = isHidden
                                        ? `XÓA VĨNH VIỄN "${item.title}" và toàn bộ mục con trên web?\n(Video gốc trên Google Drive KHÔNG bị xóa.)`
                                        : `Ẩn "${item.title}" khỏi học sinh? (Bấm lần 2 để xóa vĩnh viễn.)`;
                                      if (!confirm(msg)) return;
                                      await apiRequest('/api/admin/node/delete', 'POST', { level: col.level, id: item.id, permanent: isHidden, confirmed: isHidden });
                                      if (isHidden) {
                                        if (col.level === 'course' && selCourse === item.id) { setSelCourse(''); setSelChapter(''); setSelLesson(''); setSelTopic(''); }
                                        if (col.level === 'chapter' && selChapter === item.id) { setSelChapter(''); setSelLesson(''); setSelTopic(''); }
                                        if (col.level === 'lesson' && selLesson === item.id) { setSelLesson(''); setSelTopic(''); }
                                        if (col.level === 'topic' && selTopic === item.id) { setSelTopic(''); }
                                      }
                                      await loadDashboard();
                                    }}
                                  >
                                    <Trash2 className="h-3 w-3" />
                                  </Button>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              )}
            </div>
          )}


        {/* SECTION 1.5: HỎI ĐÁP HỌC SINH (SPLIT MESSENGER INBOX 2 CỘT) */}
        {activeSection === 'qa' && (() => {
          const visibleQa = qaStatusFilter === 'pending'
            ? questionsList.filter((q) => q.status === 'pending')
            : questionsList;
          const activeQ = visibleQa.find((q) => q.id === selectedQaId) || visibleQa[0] || null;
          return (
            <div className="teal-glass-card overflow-hidden rounded-2xl">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50/70 px-5 py-3.5 dark:border-slate-700 dark:bg-slate-800/60">
                <div className="flex items-center gap-2">
                  <MessageCircleQuestion className="h-5 w-5 text-primary" />
                  <h2 className="text-base font-extrabold text-foreground dark:text-white">
                    Hộp thư Hỏi đáp 1–1 ({questionsList.length})
                  </h2>
                  {pendingQuestionsCount > 0 && (
                    <Badge className="bg-rose-500 text-white hover:bg-rose-500">{pendingQuestionsCount} chưa trả lời</Badge>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <div className="inline-flex rounded-xl border border-slate-300 bg-slate-100 p-0.5 text-xs dark:border-slate-700 dark:bg-slate-900">
                    <button
                      type="button"
                      onClick={() => setQaStatusFilter('all')}
                      className={cn(
                        'rounded-lg px-2.5 py-1 transition-colors',
                        qaStatusFilter === 'all'
                          ? 'bg-gradient-to-r from-rose-500 to-orange-500 font-bold text-white shadow-xs'
                          : 'font-semibold text-slate-700 dark:text-slate-300'
                      )}
                    >
                      Tất cả
                    </button>
                    <button
                      type="button"
                      onClick={() => setQaStatusFilter('pending')}
                      className={cn(
                        'rounded-lg px-2.5 py-1 transition-colors',
                        qaStatusFilter === 'pending'
                          ? 'bg-gradient-to-r from-amber-500 to-orange-600 font-bold text-white shadow-xs'
                          : 'font-semibold text-slate-700 dark:text-slate-300'
                      )}
                    >
                      Chờ trả lời ({pendingQuestionsCount})
                    </button>
                  </div>
                  <Button variant="outline" size="sm" className="h-8 rounded-xl text-xs" onClick={() => loadDashboard()}>
                    <RefreshCw className="mr-1.5 h-3.5 w-3.5" /> Cập nhật
                  </Button>
                </div>
              </div>

              {visibleQa.length === 0 ? (
                <div className="py-14 text-center text-sm text-slate-500">
                  {questionsList.length === 0 ? 'Chưa có học sinh nào gửi câu hỏi.' : 'Không có câu hỏi nào đang chờ trả lời.'}
                </div>
              ) : (
                <div className="grid min-h-[460px] md:grid-cols-[290px_minmax(0,1fr)]">
                  {/* Left Inbox Thread List */}
                  <div className="max-h-[560px] divide-y divide-slate-100 overflow-y-auto border-b border-slate-100 bg-[#F7FBFA] dark:divide-teal-900/40 dark:border-teal-900/40 dark:bg-[#061415] md:border-b-0 md:border-r">
                    {visibleQa.map((q) => {
                      const isSel = activeQ?.id === q.id;
                      return (
                        <button
                          key={q.id}
                          type="button"
                          onClick={() => setSelectedQaId(q.id)}
                          className={cn(
                            'w-full px-4 py-3 text-left transition',
                            isSel
                              ? 'bg-teal-600/10 ring-1 ring-inset ring-teal-500/40 dark:bg-teal-900/35'
                              : 'hover:bg-white/80 dark:hover:bg-[#0B2223]'
                          )}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex min-w-0 items-center gap-1.5">
                              <span
                                className={cn(
                                  'h-2 w-2 shrink-0 rounded-full',
                                  q.status === 'pending' ? 'bg-amber-500' : 'bg-emerald-500'
                                )}
                              />
                              <span className="truncate text-xs font-extrabold text-slate-900 dark:text-white">
                                {q.student_name || 'Học sinh'}
                              </span>
                              {q.student_code && (
                                <span className="font-mono text-[10px] text-slate-400">{q.student_code}</span>
                              )}
                            </div>
                            <span className="shrink-0 text-[10px] text-slate-400">
                              {formatRemaining48h(q.expires_at, q.created_at)}
                            </span>
                          </div>
                          <p className="mt-1 line-clamp-2 text-xs text-slate-600 dark:text-slate-300">
                            {q.question || '[Hình ảnh bài tập]'}
                          </p>
                        </button>
                      );
                    })}
                  </div>

                  {/* Right Active Chat Detail */}
                  {activeQ && (
                    <div className="flex flex-col justify-between p-4 sm:p-5">
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-teal-900/40">
                          <div className="flex flex-wrap items-center gap-2 text-sm font-bold">
                            <span className="text-slate-900 dark:text-white">{activeQ.student_name || 'Học sinh'}</span>
                            {activeQ.student_code && (
                              <Badge variant="secondary" className="font-mono text-xs">{activeQ.student_code}</Badge>
                            )}
                            {activeQ.status === 'pending' ? (
                              <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-100">Chờ trả lời</Badge>
                            ) : (
                              <Badge className="bg-emerald-100 text-emerald-800 hover:bg-emerald-100">Đã trả lời</Badge>
                            )}
                          </div>
                          <div className="flex items-center gap-2 text-xs text-slate-400">
                            <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                              <Clock className="h-3 w-3" /> {formatRemaining48h(activeQ.expires_at, activeQ.created_at)}
                            </span>
                            <Button
                              variant="outline"
                              size="sm"
                              className="h-7 rounded-lg px-2 text-rose-600 hover:bg-rose-50"
                              onClick={async () => {
                                if (!confirm('Xóa câu hỏi này?')) return;
                                await apiRequest('/api/admin/questions/delete', 'POST', { questionId: activeQ.id });
                                setSelectedQaId('');
                                await loadDashboard();
                              }}
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </Button>
                          </div>
                        </div>

                        {activeQ.video_title && (
                          <div className="rounded-xl bg-teal-50/70 px-3 py-1.5 text-xs font-semibold text-teal-800 dark:bg-teal-950/50 dark:text-teal-300">
                            Video đang xem: {activeQ.video_title}
                          </div>
                        )}

                        {activeQ.question_image && (
                          <div>
                            <img
                              src={activeQ.question_image}
                              alt="Ảnh học sinh gửi"
                              onClick={() => setQaPreviewImg(activeQ.question_image || null)}
                              className="max-h-60 cursor-zoom-in rounded-2xl border border-slate-200 bg-white object-contain shadow-xs dark:border-slate-700"
                            />
                          </div>
                        )}

                        {activeQ.question && activeQ.question !== '[Hình ảnh bài tập]' && (
                          <div className="rounded-2xl bg-[#F4F8F7] p-3.5 text-sm leading-relaxed text-slate-800 dark:bg-[#071617] dark:text-slate-100">
                            {activeQ.question}
                          </div>
                        )}

                        {(activeQ.answer || activeQ.answer_image) && (
                          <div className="rounded-2xl border border-teal-200 bg-teal-50/70 p-3.5 text-sm text-teal-950 dark:border-teal-800 dark:bg-teal-950/50 dark:text-teal-100">
                            <div className="text-[11px] font-extrabold text-teal-700 dark:text-teal-300">Câu trả lời của thầy:</div>
                            {activeQ.answer_image && (
                              <img
                                src={activeQ.answer_image}
                                alt="Ảnh lời giải của thầy"
                                onClick={() => setQaPreviewImg(activeQ.answer_image || null)}
                                className="mt-2 max-h-52 cursor-zoom-in rounded-xl border border-teal-200 bg-white object-contain"
                              />
                            )}
                            {activeQ.answer && activeQ.answer !== '[Hình ảnh lời giải]' && (
                              <p className="mt-1 whitespace-pre-wrap break-words">{activeQ.answer}</p>
                            )}
                          </div>
                        )}
                      </div>

                      <div className="mt-4 space-y-2 border-t border-slate-100 pt-3 dark:border-teal-900/40">
                        {answerImageDrafts[activeQ.id] && (
                          <div className="flex items-center justify-between gap-2 rounded-xl border border-amber-200 bg-amber-50/70 p-2 dark:border-amber-900 dark:bg-amber-950/30">
                            <div className="flex items-center gap-2">
                              <img
                                src={answerImageDrafts[activeQ.id] || ''}
                                alt="Xem trước ảnh lời giải"
                                className="h-12 w-12 rounded-lg object-cover ring-1 ring-amber-300"
                              />
                              <span className="text-xs font-semibold text-amber-900 dark:text-amber-200">Đã đính kèm ảnh lời giải</span>
                            </div>
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              className="h-7 px-2 text-rose-600"
                              onClick={() => setAnswerImageDrafts((prev) => ({ ...prev, [activeQ.id]: null }))}
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          </div>
                        )}

                        <div className="flex flex-col gap-2 sm:flex-row">
                          <label className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-teal-700 hover:bg-teal-50 dark:border-teal-800 dark:bg-slate-900 dark:text-teal-300">
                            <ImagePlus className="h-4 w-4" /> Ảnh lời giải
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={async (e) => {
                                const file = e.target.files?.[0];
                                e.target.value = '';
                                if (!file) return;
                                try {
                                  const dataUrl = await compressImageToDataUrl(file, 1000, 0.75);
                                  setAnswerImageDrafts((prev) => ({ ...prev, [activeQ.id]: dataUrl }));
                                } catch (err: any) {
                                  notify(err.message || 'Không thể xử lý ảnh.');
                                }
                              }}
                            />
                          </label>
                          <Input
                            className="rounded-xl"
                            placeholder={activeQ.answer ? 'Nhập nội dung để sửa câu trả lời...' : 'Nhập câu trả lời gửi trực tiếp cho học sinh...'}
                            value={answerDrafts[activeQ.id] ?? ''}
                            onChange={(e) => setAnswerDrafts((prev) => ({ ...prev, [activeQ.id]: e.target.value }))}
                          />
                          <Button
                            size="sm"
                            className="shrink-0 rounded-xl bg-teal-600 px-4 font-bold text-white hover:bg-teal-700"
                            disabled={!(answerDrafts[activeQ.id] || '').trim() && !answerImageDrafts[activeQ.id]}
                            onClick={async () => {
                              const ans = (answerDrafts[activeQ.id] || '').trim();
                              const ansImg = answerImageDrafts[activeQ.id] || null;
                              if (!ans && !ansImg) return;
                              await apiRequest('/api/admin/questions/answer', 'POST', {
                                questionId: activeQ.id,
                                answer: ans,
                                answerImage: ansImg,
                              });
                              setAnswerDrafts((prev) => ({ ...prev, [activeQ.id]: '' }));
                              setAnswerImageDrafts((prev) => ({ ...prev, [activeQ.id]: null }));
                              notify('Đã gửi câu trả lời cho học sinh (tự xóa sau 48h)!');
                              await loadDashboard();
                            }}
                          >
                            <Send className="mr-1.5 h-3.5 w-3.5" /> Gửi trả lời
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })()}

        <Dialog open={!!qaPreviewImg} onOpenChange={(o) => !o && setQaPreviewImg(null)}>
          <DialogContent className="max-w-3xl p-3 sm:p-4">
            <DialogHeader>
              <DialogTitle className="text-sm">Ảnh hỏi đáp học sinh</DialogTitle>
            </DialogHeader>
            {qaPreviewImg && (
              <div className="max-h-[78vh] overflow-auto rounded-lg bg-slate-100 p-2 dark:bg-slate-900">
                <img src={qaPreviewImg} alt="Ảnh hỏi đáp" className="mx-auto max-h-[74vh] w-auto object-contain" />
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* SECTION: NHẮN TIN RIÊNG (2 CHIỀU 1-1 & GỬI HÀNG LOẠT + ĐÍNH KÈM TỆP) */}
        {activeSection === 'dm' && (() => {
          const dq = dmQuery.trim().toLocaleLowerCase('vi');
          const filteredThreads = dmThreads.filter((t) => {
            if (dmGradeFilter !== 'all' && t.grade !== dmGradeFilter) return false;
            if (!dq) return true;
            return `${t.full_name} ${t.code}`.toLocaleLowerCase('vi').includes(dq);
          });
          const activeThread = dmThreads.find((t) => t.student_id === dmSelectedStudentId) || null;
          const allFilteredSelected =
            filteredThreads.length > 0 && filteredThreads.every((t) => dmSelectedIds.includes(t.student_id));

          return (
            <div className="teal-glass-card overflow-hidden rounded-2xl">
              <div aria-hidden="true" className="h-1.5 w-full bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600" />
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50/70 px-5 py-3.5 dark:border-slate-700 dark:bg-slate-800/60">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-xs">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div>
                    <h2 className="text-base font-extrabold text-foreground dark:text-white">
                      Nhắn tin riêng Giáo viên ↔ Học sinh
                    </h2>
                    <p className="text-[11px] text-muted-foreground">
                      Tin nhắn và tệp đính kèm tự động lưu 10 ngày rồi xóa để tối ưu hệ thống.
                    </p>
                  </div>
                </div>

                {/* 2-Mode Switcher: Chat 1-1 vs Bulk */}
                <div className="flex flex-wrap items-center gap-2">
                  <div className="inline-flex rounded-xl border border-slate-300 bg-slate-100 p-1 text-xs dark:border-slate-700 dark:bg-slate-900">
                    <button
                      type="button"
                      onClick={() => {
                        setDmMode('single');
                        setDmError('');
                        if (dmSelectedStudentId) void loadDmMessages(dmSelectedStudentId);
                      }}
                      className={cn(
                        'rounded-lg px-3 py-1.5 transition-all',
                        dmMode === 'single'
                          ? 'bg-gradient-to-r from-indigo-600 to-violet-600 font-bold text-white shadow-sm'
                          : 'font-semibold text-slate-700 hover:text-slate-950 dark:text-slate-300'
                      )}
                    >
                      Chat 1-1 từng học sinh
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setDmMode('bulk');
                        setDmError('');
                      }}
                      className={cn(
                        'rounded-lg px-3 py-1.5 transition-all',
                        dmMode === 'bulk'
                          ? 'bg-gradient-to-r from-indigo-600 to-violet-600 font-bold text-white shadow-sm'
                          : 'font-semibold text-slate-700 hover:text-slate-950 dark:text-slate-300'
                      )}
                    >
                      Chọn nhiều HS / Gửi cả lớp
                    </button>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-9 rounded-xl text-xs font-bold"
                    disabled={dmLoadingThreads}
                    onClick={() => {
                      void loadDmThreads();
                      if (dmMode === 'single' && dmSelectedStudentId) {
                        void loadDmMessages(dmSelectedStudentId);
                      }
                    }}
                  >
                    <RefreshCw className={cn('mr-1.5 h-3.5 w-3.5', dmLoadingThreads && 'animate-spin')} /> Làm mới
                  </Button>
                </div>
              </div>

              <div className="grid min-h-[540px] lg:grid-cols-[340px_minmax(0,1fr)]">
                {/* LEFT COLUMN: STUDENT LIST & FILTERS */}
                <div className="flex flex-col border-b border-slate-200 bg-slate-50/50 dark:border-slate-800 dark:bg-slate-950/40 lg:border-b-0 lg:border-r">
                  <div className="space-y-2.5 border-b border-slate-200 p-3.5 dark:border-slate-800">
                    <div className="relative">
                      <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input
                        value={dmQuery}
                        onChange={(e) => setDmQuery(e.target.value)}
                        placeholder="Tìm theo tên hoặc mã HS..."
                        className="h-9 rounded-xl bg-white pl-9 text-xs dark:bg-slate-900"
                      />
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {(
                        [
                          { id: 'all', label: 'Tất cả' },
                          { id: '6', label: 'Toán 6' },
                          { id: '7', label: 'Toán 7' },
                          { id: '8', label: 'Toán 8' },
                          { id: '9', label: 'Toán 9' },
                        ] as const
                      ).map((g) => (
                        <button
                          key={g.id}
                          type="button"
                          onClick={() => setDmGradeFilter(g.id)}
                          className={cn(
                            'rounded-lg px-2.5 py-1 text-[11px] font-bold transition',
                            dmGradeFilter === g.id
                              ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-xs'
                              : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-700'
                          )}
                        >
                          {g.label}
                        </button>
                      ))}
                    </div>

                    {dmMode === 'bulk' && (
                      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-indigo-200 bg-indigo-50/70 px-3 py-2 text-xs dark:border-indigo-800/70 dark:bg-indigo-950/40">
                        <span className="font-extrabold text-indigo-900 dark:text-indigo-200">
                          Đã chọn {dmSelectedIds.length} em
                        </span>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              const ids = filteredThreads.map((t) => t.student_id);
                              setDmSelectedIds((prev) =>
                                allFilteredSelected
                                  ? prev.filter((id) => !ids.includes(id))
                                  : Array.from(new Set([...prev, ...ids])).slice(0, 100)
                              );
                            }}
                            className="rounded-lg bg-indigo-600 px-2 py-1 text-[11px] font-bold text-white hover:bg-indigo-700"
                          >
                            {allFilteredSelected ? 'Bỏ chọn lớp' : 'Chọn tất cả lớp đang lọc'}
                          </button>
                          {dmSelectedIds.length > 0 && (
                            <button
                              type="button"
                              onClick={() => setDmSelectedIds([])}
                              className="rounded-lg bg-white px-2 py-1 text-[11px] font-bold text-slate-700 ring-1 ring-slate-300 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-200 dark:ring-slate-700"
                            >
                              Bỏ chọn
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="max-h-[420px] flex-1 divide-y divide-slate-200/80 overflow-y-auto dark:divide-slate-800 lg:max-h-[520px]">
                    {filteredThreads.length === 0 ? (
                      <div className="py-12 text-center text-xs text-muted-foreground">
                        Không tìm thấy học sinh nào phù hợp.
                      </div>
                    ) : (
                      filteredThreads.map((t) => {
                        const isSingleActive = dmMode === 'single' && dmSelectedStudentId === t.student_id;
                        const isChecked = dmMode === 'bulk' && dmSelectedIds.includes(t.student_id);
                        return (
                          <button
                            key={t.student_id}
                            type="button"
                            onClick={() => {
                              setDmError('');
                              if (dmMode === 'single') {
                                setDmSelectedStudentId(t.student_id);
                                void loadDmMessages(t.student_id);
                              } else {
                                setDmSelectedIds((prev) =>
                                  prev.includes(t.student_id)
                                    ? prev.filter((id) => id !== t.student_id)
                                    : prev.length >= 100
                                      ? prev
                                      : [...prev, t.student_id]
                                );
                              }
                            }}
                            className={cn(
                              'flex w-full items-start gap-2.5 px-4 py-3 text-left transition-colors',
                              isSingleActive || isChecked
                                ? 'bg-indigo-50/90 dark:bg-indigo-950/45'
                                : 'hover:bg-white dark:hover:bg-slate-900/70'
                            )}
                          >
                            {dmMode === 'bulk' && (
                              <span className="mt-0.5 shrink-0 text-indigo-600 dark:text-indigo-400">
                                {isChecked ? <CheckSquare className="h-4 w-4" /> : <Square className="h-4 w-4 text-slate-400" />}
                              </span>
                            )}
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center justify-between gap-2">
                                <span className="truncate text-xs font-extrabold text-foreground dark:text-white">
                                  {t.full_name}
                                </span>
                                {t.unread_count > 0 && (
                                  <span className="shrink-0 rounded-full bg-rose-500 px-1.5 py-0.5 text-[10px] font-black text-white">
                                    {t.unread_count}
                                  </span>
                                )}
                              </div>
                              <div className="mt-0.5 flex items-center justify-between gap-2 text-[11px] text-muted-foreground">
                                <span className="font-mono">
                                  {t.code}
                                  {t.grade ? ` • Lớp ${t.grade}` : ''}
                                </span>
                                {t.last_at && (
                                  <span className="shrink-0 text-[10px]">{formatRelativeTimeVi(t.last_at)}</span>
                                )}
                              </div>
                              {t.last_message && (
                                <p className="mt-1 truncate text-[11px] text-slate-600 dark:text-slate-300">
                                  {t.last_message}
                                </p>
                              )}
                            </div>
                          </button>
                        );
                      })
                    )}
                  </div>
                </div>

                {/* RIGHT COLUMN: 2-WAY CHAT THREAD + FILE STAGER */}
                <div className="flex flex-col justify-between bg-white dark:bg-slate-900">
                  {dmMode === 'single' ? (
                    activeThread ? (
                      <>
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-5 py-3 dark:border-slate-800">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-extrabold text-foreground dark:text-white">
                                {activeThread.full_name}
                              </span>
                              <Badge className="bg-indigo-100 font-mono text-[11px] text-indigo-800 hover:bg-indigo-100 dark:bg-indigo-950 dark:text-indigo-200">
                                {activeThread.code}
                              </Badge>
                              {activeThread.grade && (
                                <Badge variant="outline" className="text-[11px]">
                                  Toán {activeThread.grade}
                                </Badge>
                              )}
                            </div>
                          </div>
                          <span className="text-[11px] font-medium text-muted-foreground">
                            Lưu tự động 10 ngày
                          </span>
                        </div>

                        <div className="max-h-[380px] flex-1 space-y-3 overflow-y-auto bg-slate-50/40 p-4 dark:bg-slate-950/30 sm:p-5">
                          {dmLoadingMessages ? (
                            <div className="flex items-center justify-center py-12 text-xs text-muted-foreground">
                              <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Đang tải cuộc trò chuyện...
                            </div>
                          ) : dmMessages.length === 0 ? (
                            <div className="py-12 text-center text-xs text-muted-foreground">
                              Chưa có tin nhắn nào với học sinh này trong 10 ngày qua. Hãy gửi tin nhắn hoặc tài liệu đầu tiên bên dưới!
                            </div>
                          ) : (
                            dmMessages.map((m) => {
                              const isMe = m.sender_role === 'admin';
                              return (
                                <div key={m.id} className={cn('flex', isMe ? 'justify-end' : 'justify-start')}>
                                  <div
                                    className={cn(
                                      'group relative max-w-[85%] rounded-2xl px-4 py-3 text-sm shadow-xs sm:max-w-[75%]',
                                      isMe
                                        ? 'bg-gradient-to-br from-indigo-600 to-violet-600 text-white'
                                        : 'border border-slate-200 bg-white text-foreground dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100'
                                    )}
                                  >
                                    <div className="mb-1 flex items-center justify-between gap-3 text-[11px]">
                                      <span className={cn('font-extrabold', isMe ? 'text-indigo-100' : 'text-indigo-700 dark:text-indigo-300')}>
                                        {isMe ? 'Thầy Tùng (Giáo viên)' : m.sender_name}
                                      </span>
                                      <div className="flex items-center gap-1.5">
                                        <span className={cn('text-[10px]', isMe ? 'text-indigo-100/80' : 'text-muted-foreground')}>
                                          {(m.created_at || '').slice(0, 16).replace('T', ' ')}
                                        </span>
                                        <button
                                          type="button"
                                          title="Xóa tin nhắn này"
                                          onClick={() => void handleDeleteDm(m.id)}
                                          className={cn(
                                            'rounded p-0.5 opacity-70 transition hover:opacity-100',
                                            isMe ? 'hover:bg-white/20' : 'text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/50'
                                          )}
                                        >
                                          <Trash2 className="h-3 w-3" />
                                        </button>
                                      </div>
                                    </div>
                                    {m.message && (
                                      <p className="whitespace-pre-wrap break-words text-xs leading-relaxed sm:text-sm">
                                        {m.message}
                                      </p>
                                    )}
                                    {Array.isArray(m.attachments) && m.attachments.length > 0 && (
                                      <div className="mt-2">
                                        <AttachmentList attachments={m.attachments} dark={isMe} />
                                      </div>
                                    )}
                                  </div>
                                </div>
                              );
                            })
                          )}
                        </div>
                      </>
                    ) : (
                      <div className="flex flex-1 items-center justify-center p-8 text-center text-sm text-muted-foreground">
                        Chọn một học sinh ở cột bên trái để bắt đầu nhắn tin 1-1.
                      </div>
                    )
                  ) : (
                    <div className="flex-1 space-y-3 bg-slate-50/40 p-5 dark:bg-slate-950/30">
                      <div className="rounded-2xl border border-indigo-200 bg-white p-4 dark:border-indigo-800/70 dark:bg-slate-900">
                        <div className="text-xs font-extrabold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                          Gửi tin nhắn &amp; tài liệu hàng loạt (tối đa 100 HS/lần)
                        </div>
                        <p className="mt-1 text-xs text-muted-foreground">
                          Tick chọn từng học sinh hoặc bấm <strong>Chọn tất cả lớp đang lọc</strong> ở cột bên trái. Mỗi học sinh sẽ nhận tin nhắn trong hộp thư riêng của mình.
                        </p>
                        {dmSelectedIds.length > 0 && (
                          <div className="mt-3 flex flex-wrap gap-1.5">
                            {dmThreads
                              .filter((t) => dmSelectedIds.includes(t.student_id))
                              .slice(0, 18)
                              .map((t) => (
                                <span
                                  key={t.student_id}
                                  className="inline-flex items-center gap-1 rounded-full bg-indigo-100 px-2.5 py-0.5 text-[11px] font-bold text-indigo-900 dark:bg-indigo-950 dark:text-indigo-200"
                                >
                                  {t.full_name}
                                  <button
                                    type="button"
                                    onClick={() => setDmSelectedIds((prev) => prev.filter((id) => id !== t.student_id))}
                                    className="rounded-full p-0.5 hover:bg-indigo-200 dark:hover:bg-indigo-800"
                                  >
                                    <X className="h-3 w-3" />
                                  </button>
                                </span>
                              ))}
                            {dmSelectedIds.length > 18 && (
                              <span className="rounded-full bg-slate-200 px-2.5 py-0.5 text-[11px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                                +{dmSelectedIds.length - 18} em nữa
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* COMPOSER WITH STAGER */}
                  <div className="space-y-3 border-t border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                    {dmError && (
                      <div className="rounded-xl border border-rose-300 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-300">
                        {dmError}
                      </div>
                    )}
                    <FileAttachmentStager
                      scope="dm"
                      studentId={dmMode === 'single' ? dmSelectedStudentId : dmSelectedIds[0]}
                      items={dmStagedFiles}
                      onChange={setDmStagedFiles}
                      disabled={dmSending}
                      compact
                    />
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-end">
                      <textarea
                        rows={2}
                        value={dmText}
                        onChange={(e) => setDmText(e.target.value)}
                        placeholder={
                          dmMode === 'single'
                            ? 'Nhập lời nhắn hoặc dặn dò riêng cho học sinh...'
                            : `Nhập tin nhắn gửi tới ${dmSelectedIds.length} học sinh đã chọn...`
                        }
                        maxLength={2000}
                        className="w-full flex-1 rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-foreground focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                      />
                      <Button
                        type="button"
                        disabled={dmSending || (dmMode === 'single' ? !dmSelectedStudentId : dmSelectedIds.length === 0)}
                        onClick={() => void handleSendDm()}
                        className="h-10 shrink-0 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 text-xs font-extrabold text-white shadow-md hover:brightness-110 disabled:opacity-50"
                      >
                        {dmSending ? (
                          <>
                            <Loader2 className="mr-1.5 h-4 w-4 animate-spin" /> Đang gửi...
                          </>
                        ) : (
                          <>
                            <Send className="mr-1.5 h-4 w-4" /> Xác nhận &amp; Gửi
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })()}

        {/* SECTION 2: HỌC SINH */}
        {activeSection === 'students' && (
          <div className="space-y-4">
          {/* Thông báo Ghim Toàn Lớp & Chuyên cần học tập */}
          <div className="grid gap-4 lg:grid-cols-2">
            <Card className="teal-glass-card overflow-hidden rounded-2xl">
              <CardHeader className="border-b border-stone-200 bg-[#FAF8F5] pb-3 dark:border-stone-800 dark:bg-stone-900/70">
                <CardTitle className="font-display text-base font-extrabold text-foreground dark:text-white">📢 Thông báo Ghim đầu trang cho cả lớp</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 pt-4">
                <div className="flex flex-wrap gap-2">
                  <Input
                    value={annContent}
                    onChange={(e) => setAnnContent(e.target.value)}
                    placeholder="VD: Thứ 5 kiểm tra 15p Chương III — Các em xem lại Infographic nhé!"
                    className="min-w-[180px] flex-1 border-2"
                  />
                  <select
                    className="h-9 rounded-lg border-2 border-slate-200 bg-white px-2 text-xs font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                    value={annTone}
                    onChange={(e) => setAnnTone(e.target.value as any)}
                  >
                    <option value="teal">Xanh Ngọc</option>
                    <option value="amber">Vàng Nổi Bật</option>
                    <option value="rose">Đỏ Nhắc Nhở</option>
                    <option value="indigo">Tím Thông Báo</option>
                  </select>
                  <Button
                    size="sm"
                    className="bg-teal-600 font-bold text-white shadow-xs hover:bg-teal-700"
                    disabled={annBusy || !annContent.trim()}
                    onClick={async () => {
                      setAnnBusy(true);
                      try {
                        await apiRequest('/api/admin/announcements', 'POST', { content: annContent, tone: annTone });
                        setAnnContent('');
                        notify('Đã ghim thông báo lên đầu Trang chủ & Cổng Học sinh!');
                        await loadDashboard();
                      } catch (err: any) {
                        notify(err?.message || 'Lỗi tạo thông báo');
                      } finally {
                        setAnnBusy(false);
                      }
                    }}
                  >
                    Ghim thông báo
                  </Button>
                </div>
                {(data.announcements || []).length > 0 && (
                  <div className="space-y-1.5">
                    {(data.announcements || []).map((a: any) => (
                      <div
                        key={a.id}
                        className="flex items-center justify-between gap-2 rounded-xl border-2 border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100"
                      >
                        <span className="min-w-0 flex-1">{a.content}</span>
                        <Button
                          variant="outline"
                          size="sm"
                          className="h-7 border-2 border-rose-300 px-2 text-rose-600 hover:bg-rose-50 dark:border-rose-700 dark:text-rose-300 dark:hover:bg-rose-950/60"
                          onClick={async () => {
                            await apiRequest(`/api/admin/announcements/${encodeURIComponent(a.id)}/delete`, 'POST', {});
                            await loadDashboard();
                          }}
                        >
                          <X className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="teal-glass-card overflow-hidden rounded-2xl">
              <CardHeader className="border-b border-stone-200 bg-[#FAF8F5] pb-3 dark:border-stone-800 dark:bg-stone-900/70">
                <CardTitle className="font-display text-base font-extrabold text-foreground dark:text-white">📊 Chuyên cần &amp; Top Bài giảng tương tác</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 pt-4">
                <div className="max-h-40 space-y-1.5 overflow-x-auto overflow-y-auto pr-1">
                  {data.students.map((st: any) => {
                    const pct = st.totalVideosCount > 0 ? Math.round((st.watchedCount / st.totalVideosCount) * 100) : 0;
                    const lastActive = st.last_seen_at || st.last_login_at || '';
                    const daysAgo = lastActive ? Math.floor((Date.now() - Date.parse(lastActive.replace(' ', 'T') + 'Z')) / 86400000) : 99;
                    const diligent = pct >= 30 || (st.game_xp || 0) >= 30 || daysAgo <= 3;
                    return (
                      <div key={st.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-950/60">
                        <div>
                          <b className="text-slate-900 dark:text-white">{st.full_name}</b> <span className="font-mono text-slate-500 dark:text-slate-400">({st.code})</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-teal-700 dark:text-teal-300">
                            {st.watchedCount}/{st.totalVideosCount} video ({pct}%)
                          </span>
                          <span className="font-bold text-amber-600 dark:text-amber-400">{st.game_xp || 0} XP</span>
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                              diligent
                                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                                : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                            }`}
                          >
                            {diligent ? '✓ Chăm chỉ' : daysAgo > 7 ? 'Cần nhắc nhở' : 'Mới tham gia'}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="teal-glass-card overflow-hidden rounded-2xl">
              <CardHeader className="border-b border-stone-200 bg-[#FAF8F5] pb-3 dark:border-stone-800 dark:bg-stone-900/70"><CardTitle className="font-display text-base font-extrabold text-foreground dark:text-white">Tạo 1 tài khoản học sinh</CardTitle></CardHeader>
              <CardContent className="space-y-3 pt-4">
                <div><Label>Họ và tên *</Label><Input value={stName} onChange={(e) => setStName(e.target.value)} placeholder="VD: Nguyễn Văn An" className="mt-1 border-2" /></div>
                <div>
                  <Label>Mật khẩu do thầy tự đặt (tối thiểu 6 ký tự, để trống sẽ tự sinh)</Label>
                  <div className="mt-1 flex gap-2">
                    <Input value={stPw} onChange={(e) => setStPw(e.target.value)} placeholder="VD: 123456 hoặc Toan9@2026" className="border-2" />
                    <Button type="button" variant="outline" size="sm" className="shrink-0 border-2 border-amber-300 text-xs font-bold text-amber-800 hover:bg-amber-50 dark:border-amber-700 dark:text-amber-300" onClick={() => setStPw(genReadablePw(8))}>
                      Ngẫu nhiên
                    </Button>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div><Label>Hết hạn</Label><Input type="date" value={stExpires} onChange={(e) => setStExpires(e.target.value)} className="mt-1 border-2" /></div>
                  <div><Label>Ghi chú</Label><Input value={stNote} onChange={(e) => setStNote(e.target.value)} placeholder="Lớp 12A1" className="mt-1 border-2" /></div>
                </div>
                <div>
                  <Label>Phân quyền khóa học</Label>
                  <div className="mt-1 flex flex-wrap gap-2">
                    {data.catalog.courses.map((c) => (
                      <label key={c.id} className="flex cursor-pointer items-center gap-1.5 rounded-lg border-2 border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-800 hover:border-teal-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100">
                        <input
                          type="checkbox"
                          checked={stCourses.includes(c.id)}
                          onChange={(e) => setStCourses((prev) => (e.target.checked ? [...prev, c.id] : prev.filter((x) => x !== c.id)))}
                        />
                        {c.title}
                      </label>
                    ))}
                  </div>
                </div>
                <label className="flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300">
                  <input type="checkbox" checked={stSingle} onChange={(e) => setStSingle(e.target.checked)} />
                  Giới hạn 1 phiên đăng nhập đồng thời
                </label>
                <Button className="bg-teal-600 font-bold text-white shadow-xs hover:bg-teal-700" onClick={async () => {
                  try {
                    const res = await apiRequest<{ ok: true; student: IssuedCredential }>('/api/admin/students/create', 'POST', {
                      fullName: stName, password: stPw, expiresAt: stExpires, note: stNote, singleSession: stSingle, courseIds: stCourses,
                    });
                    setStName(''); setStPw(''); setStNote('');
                    saveToPwBook([res.student]);
                    setIssuedModal([res.student]);
                    await loadDashboard();
                  } catch (err: any) { notify(`Lỗi: ${err.message}`); }
                }}>Tạo tài khoản &amp; Cấp mật khẩu</Button>
              </CardContent>
            </Card>

            <Card className="border-2 border-sky-200/90 bg-white shadow-sm dark:border-sky-800/70 dark:bg-slate-900/90">
              <CardHeader className="border-b border-sky-100 pb-3 dark:border-sky-900/60"><CardTitle className="text-base font-extrabold text-slate-900 dark:text-white">Tạo hàng loạt từ CSV / Excel (tối đa 50 em)</CardTitle></CardHeader>
              <CardContent className="space-y-3 pt-4">
                <p className="text-xs font-medium text-slate-600 dark:text-slate-300">Mỗi dòng: <code>Họ tên, Mật khẩu (tùy chọn), YYYY-MM-DD, Ghi chú</code></p>
                <input type="file" accept=".csv,.txt" className="text-xs text-slate-700 dark:text-slate-200" onChange={(e) => { const f = e.target.files?.[0]; if (f) f.text().then(setBulkText); }} />
                <textarea rows={3} className="w-full rounded-xl border-2 border-slate-200 bg-white p-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" value={bulkText} onChange={(e) => setBulkText(e.target.value)} placeholder="Nguyễn Văn A, 123456, 2027-06-30, Lớp 9A&#10;Trần Thị B, , 2027-06-30, Lớp 9A" />
                <div className="grid grid-cols-2 gap-2">
                  <div><Label>Mật khẩu chung (nếu để trống từng em)</Label><Input value={bulkDefaultPw} onChange={(e) => setBulkDefaultPw(e.target.value)} placeholder="Tối thiểu 6 ký tự" className="mt-1 border-2" /></div>
                  <div><Label>Hạn mặc định</Label><Input type="date" value={bulkExpires} onChange={(e) => setBulkExpires(e.target.value)} className="mt-1 border-2" /></div>
                </div>
                <Button className="bg-indigo-600 font-bold text-white shadow-xs hover:bg-indigo-700" onClick={async () => {
                  const items = bulkText
                    .split(/\r?\n/)
                    .map((l) => l.split(/[,;\t]/))
                    .map((p) => {
                      const p1 = (p[1] || '').trim();
                      const isDate1 = /^\d{4}-\d{2}-\d{2}$/.test(p1);
                      return isDate1
                        ? { fullName: (p[0] || '').trim(), password: '', expiresAt: p1, note: (p[2] || '').trim() }
                        : { fullName: (p[0] || '').trim(), password: p1, expiresAt: (p[2] || '').trim(), note: (p[3] || '').trim() };
                    })
                    .filter((x) => x.fullName);
                  try {
                    const res = await apiRequest<{ ok: true; created: IssuedCredential[] }>('/api/admin/students/bulk', 'POST', {
                      items, defaultExpiresAt: bulkExpires, defaultPassword: bulkDefaultPw, singleSession: stSingle, courseIds: stCourses,
                    });
                    setBulkText('');
                    setBulkDefaultPw('');
                    saveToPwBook(res.created);
                    setIssuedModal(res.created);
                    await loadDashboard();
                  } catch (err: any) { notify(`Lỗi: ${err.message}`); }
                }}>Tạo hàng loạt</Button>
              </CardContent>
            </Card>
          </div>

          {(() => {
            const nowMs = Date.now();
            const expiringSoon = data.students.filter((s) => {
              if (!s.expires_at || s.status === 'locked') return false;
              const expMs = Date.parse(`${s.expires_at.slice(0, 10)}T23:59:59+07:00`);
              const days = Math.ceil((expMs - nowMs) / 86400000);
              return Number.isFinite(days) && days >= 0 && days <= 7;
            });
            if (expiringSoon.length === 0) return null;
            return (
              <div className="flex items-center gap-2.5 rounded-xl border border-amber-300 bg-amber-50 p-3.5 text-sm text-amber-900 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-200">
                <AlertTriangle className="h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
                <span>
                  Có <b>{expiringSoon.length} học sinh</b> sắp hết hạn tài khoản trong 7 ngày tới:{' '}
                  {expiringSoon.map((s) => `${s.code} (${s.full_name})`).join(', ')}.
                </span>
              </div>
            );
          })()}

          <AdminVideoWatchersCard catalog={data.catalog} />

          <AdminLoginHistoryCard
            onSelectStudent={(st) => setActivityStudent({ id: st.id, name: st.full_name })}
          />

          <AdminStudentActivityDialog
            userId={activityStudent?.id || null}
            studentName={activityStudent?.name}
            onClose={() => setActivityStudent(null)}
          />

          <Card className="teal-glass-card overflow-hidden rounded-2xl">
            <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2 border-b border-stone-200 bg-[#FAF8F5] pb-3.5 dark:border-stone-800 dark:bg-stone-900/70">
              <div>
                <CardTitle className="font-display text-base font-extrabold text-slate-900 dark:text-white">Danh sách học sinh &amp; Chuyên cần ({filteredStudents.length})</CardTitle>
                <p className="mt-0.5 text-[11px] font-medium text-slate-600 dark:text-slate-300">
                  Mật khẩu thầy tự đặt/vừa cấp được lưu tạm trên trình duyệt này để tiện tra cứu khi học sinh quên (máy chủ chỉ lưu mã băm bảo mật).
                </p>
              </div>
              <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
                <Button
                  variant="outline"
                  size="sm"
                  className="h-9 border-2 text-xs font-bold"
                  onClick={() => setShowAllPw((v) => !v)}
                >
                  {showAllPw ? <EyeOff className="mr-1.5 h-3.5 w-3.5" /> : <Eye className="mr-1.5 h-3.5 w-3.5" />}
                  {showAllPw ? 'Ẩn mật khẩu' : 'Hiện tất cả MK'}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="h-9 border-2 border-teal-300 text-xs font-bold text-teal-700 hover:bg-teal-50 dark:border-teal-700 dark:text-teal-300 dark:hover:bg-teal-950/60"
                  onClick={() => {
                    const csv = ['Ma_HS,Ho_Ten,Mat_Khau,Lop_Hoc,Het_Han']
                      .concat(
                        filteredStudents.map(
                          (s) =>
                            `"${s.code}","${s.full_name}","${pwBook[s.id] || ''}","${s.courseIds.map((c) => courseNameMap[c] || c).join(' | ')}","${s.expires_at ? s.expires_at.slice(0, 10) : ''}"`
                        )
                      )
                      .join('\n');
                    const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' });
                    const a = document.createElement('a');
                    a.href = URL.createObjectURL(blob);
                    a.download = `danh_sach_tai_khoan_hs_${new Date().toISOString().slice(0, 10)}.csv`;
                    a.click();
                  }}
                >
                  <Download className="mr-1.5 h-3.5 w-3.5" /> Tải CSV
                </Button>
                <select
                  className="h-9 rounded-lg border-2 border-slate-200 bg-white px-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  value={studentCourseFilter}
                  onChange={(e) => setStudentCourseFilter(e.target.value)}
                >
                  <option value="">Tất cả lớp học</option>
                  {data.catalog.courses.map((c) => (
                    <option key={c.id} value={c.id}>{c.title}</option>
                  ))}
                </select>
                <Input placeholder="Tìm mã HS hoặc họ tên..." className="w-full border-2 sm:w-48" value={studentQuery} onChange={(e) => setStudentQuery(e.target.value)} />
              </div>
            </CardHeader>
            <CardContent className="overflow-x-auto pt-3">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Mã HS</TableHead>
                    <TableHead>Họ tên</TableHead>
                    <TableHead>Mật khẩu (máy này)</TableHead>
                    <TableHead>Tiến độ &amp; Chuyên cần</TableHead>
                    <TableHead>Khóa học</TableHead>
                    <TableHead>Hết hạn</TableHead>
                    <TableHead>Trạng thái</TableHead>
                    <TableHead>Thao tác</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredStudents.map((s) => {
                    const totalV = s.totalVideosCount || 0;
                    const watchedV = s.watchedCount || 0;
                    const pct = totalV > 0 ? Math.min(100, Math.round((watchedV / totalV) * 100)) : 0;
                    const savedPw = pwBook[s.id] || '';
                    const isPwShown = showAllPw || !!visiblePwIds[s.id];
                    let expiryBadge: React.ReactNode = null;
                    if (s.expires_at) {
                      const expMs = Date.parse(`${s.expires_at.slice(0, 10)}T23:59:59+07:00`);
                      const days = Math.ceil((expMs - Date.now()) / 86400000);
                      if (Number.isFinite(days) && days < 0) {
                        expiryBadge = <Badge variant="destructive" className="mt-1 text-[10px]">Đã hết hạn</Badge>;
                      } else if (Number.isFinite(days) && days <= 7) {
                        expiryBadge = (
                          <Badge className="mt-1 bg-amber-100 text-[10px] text-amber-800 hover:bg-amber-100">
                            Còn {days} ngày
                          </Badge>
                        );
                      }
                    }
                    return (
                    <TableRow key={s.id}>
                      <TableCell className="font-mono font-bold">{s.code}</TableCell>
                      <TableCell><div className="font-semibold">{s.full_name}</div><div className="text-xs text-slate-500">{s.note}</div></TableCell>
                      <TableCell className="min-w-[145px]">
                        {savedPw ? (
                          <div className="flex items-center gap-1">
                            <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs font-semibold text-slate-800 dark:bg-slate-800 dark:text-slate-100">
                              {isPwShown ? savedPw : '••••••••'}
                            </code>
                            <button
                              type="button"
                              title={isPwShown ? 'Ẩn' : 'Xem mật khẩu'}
                              className="rounded p-1 text-slate-500 hover:bg-slate-100"
                              onClick={() => setVisiblePwIds((prev) => ({ ...prev, [s.id]: !prev[s.id] }))}
                            >
                              {isPwShown ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                            </button>
                            <button
                              type="button"
                              title="Chép mật khẩu"
                              className="rounded p-1 text-teal-600 hover:bg-teal-50"
                              onClick={() => {
                                navigator.clipboard?.writeText(savedPw);
                                notify(`Đã chép mật khẩu của ${s.code}!`);
                              }}
                            >
                              <Copy className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        ) : (
                          <span className="text-[11px] text-slate-400">Chưa lưu trên máy này</span>
                        )}
                      </TableCell>
                      <TableCell className="min-w-[155px]">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold text-teal-700 dark:text-teal-300">{watchedV}/{totalV} video</span>
                          <span className="text-slate-500">{pct}%</span>
                        </div>
                        <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                          <div className="h-full bg-teal-600" style={{ width: `${pct}%` }} />
                        </div>
                        <div className="mt-1 flex items-center gap-1 text-[11px] text-slate-500" title={s.last_login_at ? s.last_login_at.slice(0, 16).replace('T', ' ') : 'Chưa đăng nhập'}>
                          <Clock className="h-3 w-3 shrink-0" />
                          <span>{formatRelativeTimeVi(s.last_login_at)}</span>
                        </div>
                      </TableCell>
                      <TableCell className="min-w-[230px] max-w-[280px]">
                        <div className="flex flex-wrap gap-1.5">
                          {data.catalog.courses.map((cr) => {
                            const checked = s.courseIds.includes(cr.id);
                            const shortTitle = cr.title.replace(/\s*[–-]\s*KNTT/i, '').trim();
                            return (
                              <label
                                key={cr.id}
                                className={`inline-flex cursor-pointer select-none items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-bold transition ${
                                  checked
                                    ? 'border-emerald-500 bg-emerald-50 text-emerald-900 shadow-xs dark:border-emerald-500/70 dark:bg-emerald-950/60 dark:text-emerald-200'
                                    : 'border-slate-200 bg-white text-slate-600 hover:border-primary/60 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                                }`}
                              >
                                <input
                                  type="checkbox"
                                  className="h-3.5 w-3.5 accent-emerald-600"
                                  checked={checked}
                                  onChange={async (e) => {
                                    const isChecked = e.target.checked;
                                    const nextCourseIds = isChecked
                                      ? Array.from(new Set([...s.courseIds, cr.id]))
                                      : s.courseIds.filter((cid) => cid !== cr.id);
                                    try {
                                      await apiRequest('/api/admin/students/update', 'POST', {
                                        userId: s.id,
                                        courseIds: nextCourseIds,
                                      });
                                      notify(
                                        isChecked
                                          ? `Đã cấp quyền ${shortTitle} cho ${s.full_name} & cập nhật BXH!`
                                          : `Đã gỡ quyền ${shortTitle} của ${s.full_name}!`
                                      );
                                      await loadDashboard();
                                    } catch (err) {
                                      notify(err instanceof Error ? err.message : 'Lỗi phân quyền lớp học sinh');
                                    }
                                  }}
                                />
                                <span>{shortTitle}</span>
                              </label>
                            );
                          })}
                        </div>
                      </TableCell>
                      <TableCell className="text-xs">
                        <div>{s.expires_at ? s.expires_at.slice(0, 10) : 'Không giới hạn'}</div>
                        {expiryBadge}
                      </TableCell>
                      <TableCell>
                        {s.status === 'locked' ? <Badge variant="destructive">Đã khóa</Badge> : <Badge className="bg-emerald-100 text-emerald-800 hover:bg-emerald-100">Hoạt động</Badge>}
                        <div className="mt-1 text-xs text-slate-500">Phiên: {s.activeSessions}</div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1.5">
                          <Button variant="outline" size="sm" className="border-2 border-sky-300 font-bold text-sky-700 hover:bg-sky-50 dark:border-sky-700 dark:text-sky-300 dark:hover:bg-sky-950/60" onClick={() => setActivityStudent({ id: s.id, name: s.full_name })}>Lịch sử</Button>
                          <Button variant="outline" size="sm" className="border-2 border-indigo-300 font-bold text-indigo-700 hover:bg-indigo-50 dark:border-indigo-700 dark:text-indigo-300 dark:hover:bg-indigo-950/60" onClick={() => setEditStudent({ ...s })}>Sửa</Button>
                          <Button
                            variant="outline"
                            size="sm"
                            className="border-2 border-amber-300 font-bold text-amber-800 hover:bg-amber-50 dark:border-amber-700 dark:text-amber-300 dark:hover:bg-amber-950/60"
                            onClick={() =>
                              setResetPwModal({
                                open: true,
                                userId: s.id,
                                code: s.code,
                                fullName: s.full_name,
                                newPassword: pwBook[s.id] || genReadablePw(8),
                              })
                            }
                          >
                            <KeyRound className="mr-1 h-3.5 w-3.5" /> Đặt / Đổi MK
                          </Button>
                          <Button variant="outline" size="sm" className="border-2 border-slate-300 font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800" onClick={() => apiRequest('/api/admin/students/update', 'POST', { userId: s.id, status: s.status === 'locked' ? 'active' : 'locked' }).then(() => loadDashboard())}>
                            {s.status === 'locked' ? 'Mở khóa' : 'Khóa'}
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            className="border-2 border-teal-300 font-bold text-teal-700 hover:bg-teal-50 dark:border-teal-700 dark:text-teal-300 dark:hover:bg-teal-950/60"
                            onClick={async () => {
                              try {
                                await adminUnlockStudentGender(s.id);
                                notify(`Đã mở khóa chọn lại giới tính cho ${s.full_name} (${s.code}).`);
                              } catch (err) {
                                notify(err instanceof Error ? err.message : 'Lỗi khi mở khóa giới tính.');
                              }
                            }}
                          >
                            Mở khóa giới tính
                          </Button>
                          <Button variant="outline" size="sm" className="border-2 border-slate-300 font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800" onClick={() => apiRequest('/api/admin/students/revoke-sessions', 'POST', { userId: s.id }).then(() => { notify('Đã thu hồi phiên.'); loadDashboard(); })}>Thu hồi phiên</Button>
                          <Button
                            variant="outline"
                            size="sm"
                            className="border-2 border-rose-300 font-bold text-rose-600 hover:bg-rose-50 hover:text-rose-700 dark:border-rose-700 dark:text-rose-300 dark:hover:bg-rose-950/60"
                            onClick={async () => {
                              if (
                                !confirm(
                                  `Xác nhận XÓA VĨNH VIỄN học sinh "${s.full_name}" (${s.code})? Toàn bộ dữ liệu học tập, điểm XP, Kim cương và phiên đăng nhập của học sinh này sẽ bị xóa.`
                                )
                              ) {
                                return;
                              }
                              try {
                                await apiRequest('/api/admin/students/delete', 'POST', {
                                  userId: s.id,
                                  confirmed: true,
                                });
                                setPwBook((prev) => {
                                  const next = { ...prev };
                                  delete next[s.id];
                                  try {
                                    localStorage.setItem('sml_admin_pw_book', JSON.stringify(next));
                                  } catch {}
                                  return next;
                                });
                                notify(`Đã xóa học sinh ${s.full_name} (${s.code})!`);
                                await loadDashboard();
                              } catch (err: any) {
                                notify(err?.message || 'Lỗi khi xóa học sinh');
                              }
                            }}
                          >
                            <Trash2 className="mr-1 h-3.5 w-3.5" /> Xóa
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
          </div>
        )}

        {/* SECTION 2.5: ĐẤU TRƯỜNG XP & XẾP HẠNG */}
        {activeSection === 'arena' && (
          <div className="space-y-4">
            <Card className="border-2 border-amber-300/80 bg-white shadow-sm dark:border-amber-800/70 dark:bg-slate-900/90">
              <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2 border-b border-amber-200/70 pb-3 dark:border-amber-900/50">
                <CardTitle className="flex items-center gap-2 text-base font-extrabold text-slate-900 dark:text-white">
                  <Trophy className="h-4 w-4 text-amber-500" /> Bảng Xếp Hạng Tổng XP Toàn Lớp
                </CardTitle>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-2 font-bold"
                  onClick={() =>
                    apiRequest<{ ok: true; overallLeaderboard: ArenaOverallEntry[]; attempts: any[] }>(
                      `/api/admin/arena${arenaChapterFilter ? `?chapterId=${encodeURIComponent(arenaChapterFilter)}` : ''}`,
                      'GET'
                    ).then(setArenaData)
                  }
                >
                  <RefreshCw className="mr-1.5 h-3.5 w-3.5" /> Làm mới
                </Button>
              </CardHeader>
              <CardContent className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Hạng</TableHead>
                      <TableHead>Học sinh</TableHead>
                      <TableHead>Cấp độ &amp; Danh hiệu</TableHead>
                      <TableHead>Chương / Kim cương</TableHead>
                      <TableHead className="text-right">Tổng XP</TableHead>
                      <TableHead className="text-right">Thao tác</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {(arenaData?.overallLeaderboard || []).length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={6} className="py-8 text-center text-xs text-slate-500">
                          Chưa có học sinh nào ghi nhận thành tích trên Bảng Xếp Hạng.
                        </TableCell>
                      </TableRow>
                    ) : (
                      (arenaData?.overallLeaderboard || []).map((row) => {
                        const rk = getArenaRank(row.total_xp);
                        const lv = row.game_level || Math.min(100, Math.floor((row.game_xp || 0) / 300) + 1);
                        return (
                          <TableRow key={row.user_id}>
                            <TableCell className="font-bold">#{row.rank}</TableCell>
                            <TableCell>
                              <span className="font-semibold">{row.full_name}</span>{' '}
                              <span className="font-mono text-xs text-slate-400">({row.code})</span>
                            </TableCell>
                            <TableCell>
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="rounded-md bg-teal-600 px-2 py-0.5 text-[11px] font-extrabold text-white">
                                  LV.{lv}
                                </span>
                                <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-bold ${rk.color}`}>
                                  {rk.icon} {rk.title}
                                </span>
                              </div>
                            </TableCell>
                            <TableCell className="text-xs">
                              <div>{row.chapters_done} chương • <strong className="text-cyan-600 dark:text-cyan-400">{row.game_diamonds || 0} 💎</strong></div>
                            </TableCell>
                            <TableCell className="text-right font-extrabold text-amber-600">{row.total_xp} XP</TableCell>
                            <TableCell className="text-right">
                              <Button
                                variant="outline"
                                size="sm"
                                title="Loại khỏi bảng thành tích & reset toàn bộ XP, Kim cương, Level về 0"
                                className="h-7 border-rose-300 px-2 text-xs font-bold text-rose-600 hover:bg-rose-50 hover:text-rose-700 dark:border-rose-800 dark:hover:bg-rose-950/60"
                                onClick={async () => {
                                  if (
                                    !confirm(
                                      `Xác nhận loại học sinh "${row.full_name}" (${row.code}) khỏi bảng thành tích và RESET TOÀN BỘ XP, Level, Kim cương, Sao, Huy chương, Khung Avatar về 0? (Tài khoản đăng nhập của học sinh vẫn được giữ nguyên)`
                                    )
                                  ) {
                                    return;
                                  }
                                  try {
                                    await apiRequest('/api/admin/arena/reset-student', 'POST', {
                                      userId: row.user_id,
                                    });
                                    notify(`Đã reset toàn bộ thành tích & loại ${row.full_name} (${row.code}) khỏi bảng xếp hạng!`);
                                    const fresh = await apiRequest<{ ok: true; overallLeaderboard: ArenaOverallEntry[]; attempts: any[] }>(
                                      `/api/admin/arena${arenaChapterFilter ? `?chapterId=${encodeURIComponent(arenaChapterFilter)}` : ''}`,
                                      'GET'
                                    );
                                    setArenaData(fresh);
                                  } catch (err) {
                                    notify(err instanceof Error ? err.message : 'Lỗi khi reset thành tích học sinh');
                                  }
                                }}
                              >
                                <X className="mr-1 h-3.5 w-3.5" /> Reset
                              </Button>
                            </TableCell>
                          </TableRow>
                        );
                      })
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            <Card className="border-2 border-slate-200/90 bg-white shadow-sm dark:border-slate-700/80 dark:bg-slate-900/90">
              <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 pb-3 dark:border-slate-800">
                <CardTitle className="text-base font-extrabold text-slate-900 dark:text-white">Điểm Bài Tổng Hợp Lần 1 theo Chương</CardTitle>
                <select
                  className="h-9 max-w-full rounded-lg border-2 border-slate-200 bg-white px-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  value={arenaChapterFilter}
                  onChange={(e) => {
                    const nextCh = e.target.value;
                    setArenaChapterFilter(nextCh);
                    apiRequest<{ ok: true; overallLeaderboard: ArenaOverallEntry[]; attempts: any[] }>(
                      `/api/admin/arena${nextCh ? `?chapterId=${encodeURIComponent(nextCh)}` : ''}`,
                      'GET'
                    ).then(setArenaData);
                  }}
                >
                  <option value="">Tất cả các Chương (mới nhất)</option>
                  {data.catalog.chapters.map((ch) => (
                    <option key={ch.id} value={ch.id}>{ch.title}</option>
                  ))}
                </select>
              </CardHeader>
              <CardContent className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Thứ tự</TableHead>
                      <TableHead>Học sinh</TableHead>
                      <TableHead>Chương</TableHead>
                      <TableHead>Điểm Lần 1</TableHead>
                      <TableHead>XP</TableHead>
                      <TableHead>Thao tác</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {(arenaData?.attempts || []).map((a) => (
                      <TableRow key={a.id}>
                        <TableCell className="font-mono text-xs">#{a.join_order}</TableCell>
                        <TableCell>
                          <b>{a.full_name}</b> <span className="font-mono text-xs text-slate-400">({a.code})</span>
                        </TableCell>
                        <TableCell className="text-xs">
                          <div className="font-semibold text-teal-700">{a.course_title}</div>
                          <div>{a.chapter_title}</div>
                        </TableCell>
                        <TableCell className="font-bold">{a.score}/100 ({a.correct_count}/{a.total_count})</TableCell>
                        <TableCell className="font-bold text-amber-600">+{a.xp_earned} XP</TableCell>
                        <TableCell>
                          <Button
                            variant="outline"
                            size="sm"
                            className="h-7 text-xs text-rose-600"
                            onClick={async () => {
                              if (!confirm(`Xóa lượt chốt điểm lần 1 Chương này để cho ${a.code} thi lại?`)) return;
                              await apiRequest('/api/admin/arena/reset-attempt', 'POST', {
                                userId: a.user_id,
                                chapterId: a.chapter_id,
                              });
                              notify(`Đã mở khóa thi lại Chương này cho ${a.code}!`);
                              apiRequest<{ ok: true; overallLeaderboard: ArenaOverallEntry[]; attempts: any[] }>(
                                `/api/admin/arena${arenaChapterFilter ? `?chapterId=${encodeURIComponent(arenaChapterFilter)}` : ''}`,
                                'GET'
                              ).then(setArenaData);
                            }}
                          >
                            Cho thi lại
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        )}

        {activeSection === 'flashcards' && (
          <AdminFlashcardsTab
            courses={data.catalog.courses}
            chapters={data.catalog.chapters}
            flashcards={data.flashcards || []}
            onReload={loadDashboard}
            notify={notify}
          />
        )}

        {activeSection === 'game' && (
          <AdminGameTab notify={notify} />
        )}

        {activeSection === 'exams' && (
          <AdminAzotaExamPanel notify={notify} courses={data.catalog.courses} />
        )}

        {activeSection === 'ai' && (
          <AdminGeminiKeysPanel notify={notify} />
        )}

        {/* SECTION 3: SAO LƯU */}
        {activeSection === 'backups' && (
          <div className="space-y-4">
          <Card className="teal-glass-card overflow-hidden rounded-2xl">
            <CardHeader className="border-b border-stone-200 bg-[#FAF8F5] pb-3 dark:border-stone-800 dark:bg-stone-900/70"><CardTitle className="font-display text-base font-extrabold text-foreground dark:text-white">Sao lưu & Khôi phục dữ liệu (D1)</CardTitle></CardHeader>
            <CardContent className="flex flex-wrap gap-3 pt-4">
              <Button className="btn-vibrant-amber font-bold" onClick={async () => {
                const res = await apiRequest('/api/admin/backup/export', 'GET');
                const blob = new Blob([JSON.stringify(res, null, 2)], { type: 'application/json' });
                const a = document.createElement('a');
                a.href = URL.createObjectURL(blob);
                a.download = `sml_d1_backup_${new Date().toISOString().slice(0, 10)}.json`;
                a.click();
                notify('Đã tải bản sao lưu D1 về máy!');
              }}><Download className="mr-1.5 h-4 w-4" /> Tải bản sao lưu JSON</Button>
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm font-bold text-foreground hover:border-primary hover:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100">
                Khôi phục từ file JSON
                <input type="file" accept="application/json" className="hidden" onChange={async (e) => {
                  const f = e.target.files?.[0];
                  if (!f || !confirm('Xác nhận ghi đè dữ liệu D1 hiện tại bằng bản sao lưu này?')) return;
                  try {
                    const parsed = JSON.parse(await f.text());
                    await apiRequest('/api/admin/backup/restore', 'POST', { data: parsed.data, confirmed: true });
                    notify('Khôi phục thành công!');
                    await loadDashboard();
                  } catch (err: any) { notify(`Lỗi: ${err.message}`); }
                }} />
              </label>
            </CardContent>
          </Card>
          </div>
        )}

        {/* SECTION 4: HỆ THỐNG */}
        {activeSection === 'system' && (
          <div className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="teal-glass-card overflow-hidden rounded-2xl">
              <CardHeader className="border-b border-stone-200 bg-[#FAF8F5] pb-3 dark:border-stone-800 dark:bg-stone-900/70"><CardTitle className="font-display text-base font-extrabold text-foreground dark:text-white">Tình trạng Cloudflare D1 & Google Drive</CardTitle></CardHeader>
              <CardContent className="space-y-2.5 pt-4 text-sm text-foreground dark:text-slate-200">
                <div><strong>Cloudflare D1:</strong> <Badge className="bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">{d1Bound ? 'Đã kết nối' : 'Chưa kết nối'}</Badge></div>
                <div className="break-all"><strong>Thư mục gốc Drive:</strong> {data.settings.root_folder_id || 'Chưa tạo'}</div>
                {driveQuota && <div><strong>Dung lượng Drive:</strong> {driveQuota.usageGB} / {driveQuota.limitTB}</div>}
                <Button size="sm" className="btn-vibrant-emerald font-bold" onClick={checkDriveQuota}>Kiểm tra kết nối & Dung lượng Drive</Button>
              </CardContent>
            </Card>
            <Card className="teal-glass-card overflow-hidden rounded-2xl">
              <CardHeader className="border-b border-stone-200 bg-[#FAF8F5] pb-3 dark:border-stone-800 dark:bg-stone-900/70"><CardTitle className="font-display text-base font-extrabold text-foreground dark:text-white">Thống kê hệ thống</CardTitle></CardHeader>
              <CardContent className="grid grid-cols-2 gap-2.5 pt-4 text-sm">
                <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-2.5 dark:border-slate-700 dark:bg-slate-800/60"><span className="text-xs font-semibold text-muted-foreground">Khối lớp</span><div className="text-lg font-extrabold text-foreground dark:text-white">{data.catalog.courses.length}</div></div>
                <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-2.5 dark:border-slate-700 dark:bg-slate-800/60"><span className="text-xs font-semibold text-muted-foreground">Chủ đề / Video</span><div className="text-lg font-extrabold text-foreground dark:text-white">{data.catalog.topics.length} / {data.catalog.videos.length}</div></div>
                <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-2.5 dark:border-slate-700 dark:bg-slate-800/60"><span className="text-xs font-semibold text-muted-foreground">Tài khoản HS</span><div className="text-lg font-extrabold text-foreground dark:text-white">{data.students.length}</div></div>
                <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-2.5 dark:border-slate-700 dark:bg-slate-800/60"><span className="text-xs font-semibold text-muted-foreground">Nhật ký gần đây</span><div className="text-lg font-extrabold text-foreground dark:text-white">{data.audits.length}</div></div>
              </CardContent>
            </Card>
          </div>
          <Card className="teal-glass-card overflow-hidden rounded-2xl">
            <CardHeader className="border-b border-stone-200 bg-[#FAF8F5] pb-3 dark:border-stone-800 dark:bg-stone-900/70"><CardTitle className="font-display text-base font-extrabold text-foreground dark:text-white">Nhật ký hoạt động (25 mục gần nhất)</CardTitle></CardHeader>
            <CardContent className="overflow-x-auto pt-3">
              <Table>
                <TableHeader><TableRow><TableHead>Thời gian</TableHead><TableHead>Tác nhân</TableHead><TableHead>Hành động</TableHead><TableHead>Kết quả</TableHead></TableRow></TableHeader>
                <TableBody>
                  {data.audits.map((a) => (
                    <TableRow key={a.id}>
                      <TableCell className="font-mono text-xs">{a.created_at}</TableCell>
                      <TableCell className="text-xs">{a.actor_role}</TableCell>
                      <TableCell className="font-semibold">{a.action}</TableCell>
                      <TableCell className="text-xs">{a.result}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
          </div>
        )}
      </div>

      {/* MODALS */}
      <Dialog open={editInfModal.open} onOpenChange={(o) => setEditInfModal((s) => ({ ...s, open: o }))}>
        <DialogContent className="max-w-lg">
          <DialogHeader><DialogTitle>Điều chỉnh / Thay ảnh Infographic</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <div>
              <Label>Tiêu đề Infographic *</Label>
              <Input
                value={editInfModal.title}
                onChange={(e) => setEditInfModal((s) => ({ ...s, title: e.target.value }))}
                className="mt-1"
              />
            </div>
            <div>
              <Label>Thứ tự hiển thị</Label>
              <Input
                type="number"
                value={editInfModal.sort_order}
                onChange={(e) => setEditInfModal((s) => ({ ...s, sort_order: e.target.value }))}
                className="mt-1"
              />
            </div>
            <div>
              <Label>Link ảnh hoặc tải ảnh mới từ máy</Label>
              <div className="mt-1 flex gap-2">
                <Input
                  value={editInfModal.imageUrl.startsWith('data:') ? '(Ảnh mới tải từ máy)' : editInfModal.imageUrl}
                  onChange={(e) => setEditInfModal((s) => ({ ...s, imageUrl: e.target.value }))}
                  className="text-xs"
                />
                <label className="inline-flex shrink-0 cursor-pointer items-center rounded-md border border-teal-300 bg-teal-50 px-3 text-xs font-semibold text-teal-800 hover:bg-teal-100">
                  Chọn file ảnh
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={async (e) => {
                      const f = e.target.files?.[0];
                      if (!f) return;
                      try {
                        const dataUrl = await fileToCompressedDataUrl(f);
                        setEditInfModal((s) => ({ ...s, imageUrl: dataUrl }));
                        notify('Đã chọn ảnh thay thế, bấm Lưu thay đổi!');
                      } catch (err: any) {
                        notify(`Lỗi đọc ảnh: ${err.message}`);
                      }
                    }}
                  />
                </label>
              </div>
            </div>
            {editInfModal.imageUrl && (
              <div className="overflow-hidden rounded-lg border bg-slate-50 p-2">
                <img src={editInfModal.imageUrl} alt="Preview" className="mx-auto max-h-48 object-contain" />
              </div>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditInfModal((s) => ({ ...s, open: false }))}>Hủy</Button>
            <Button
              className="bg-teal-600 text-white hover:bg-teal-700"
              disabled={!editInfModal.title.trim() || !editInfModal.imageUrl.trim()}
              onClick={async () => {
                try {
                  await apiRequest('/api/admin/infographics/save', 'POST', {
                    id: editInfModal.id,
                    title: editInfModal.title.trim(),
                    imageUrl: editInfModal.imageUrl.trim(),
                    sort_order: Number(editInfModal.sort_order) || 1,
                  });
                  setEditInfModal((s) => ({ ...s, open: false }));
                  notify('Đã cập nhật Infographic!');
                  await loadDashboard();
                } catch (err: any) {
                  notify(`Lỗi: ${err.message}`);
                }
              }}
            >
              Lưu thay đổi
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog open={customCourseModal.open} onOpenChange={(o) => setCustomCourseModal((s) => ({ ...s, open: o }))}>
        <DialogContent>
          <DialogHeader><DialogTitle>Thêm lớp học / nhóm chủ đề riêng</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <div>
              <Label htmlFor="customCourseTitle">Tên lớp mới *</Label>
              <Input
                id="customCourseTitle"
                placeholder="VD: Ôn thi vào 10, Bồi dưỡng HSG, Toán 6 Chuyên đề..."
                value={customCourseModal.title}
                onChange={(e) => setCustomCourseModal((s) => ({ ...s, title: e.target.value }))}
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="customCourseDesc">Mô tả ngắn (hiện trên thẻ lớp học)</Label>
              <Input
                id="customCourseDesc"
                placeholder="VD: Chuyên đề bám sát đề thi tuyển sinh vào lớp 10"
                value={customCourseModal.description}
                onChange={(e) => setCustomCourseModal((s) => ({ ...s, description: e.target.value }))}
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="customCourseCover">Màu bìa / Link ảnh bìa</Label>
              <div className="mt-1 grid grid-cols-4 gap-1.5">
                {COURSE_COLOR_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setCustomCourseModal((s) => ({ ...s, cover_theme: opt.id }))}
                    className={cn(
                      'rounded-lg py-1.5 text-xs font-semibold text-white transition-all',
                      opt.cls,
                      customCourseModal.cover_theme === opt.id ? 'ring-2 ring-teal-500 ring-offset-2' : 'opacity-75 hover:opacity-100'
                    )}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              <Input
                id="customCourseCover"
                placeholder="Hoặc dán link ảnh bìa (https://...)"
                value={/^https?:\/\//i.test(customCourseModal.cover_theme) ? customCourseModal.cover_theme : ''}
                onChange={(e) => setCustomCourseModal((s) => ({ ...s, cover_theme: e.target.value || 'teal' }))}
                className="mt-2 text-xs"
              />
            </div>
            <div className="space-y-2">
              <Label>Kiểu sắp xếp bài giảng</Label>
              <label className="flex cursor-pointer items-start gap-2 rounded-lg border border-teal-200 bg-teal-50/40 p-3 text-sm">
                <input
                  type="radio"
                  checked={customCourseModal.mode === 'flat'}
                  onChange={() => setCustomCourseModal((s) => ({ ...s, mode: 'flat' }))}
                  className="mt-0.5"
                />
                <span>
                  <b>Chỉ cần Chủ đề &amp; Video (Khuyên dùng)</b>
                  <span className="block text-xs text-slate-500">Không cần Chương/Bài, bấm vào lớp là nhập tên Chủ đề và dán link YouTube ngay.</span>
                </span>
              </label>
              <label className="flex cursor-pointer items-start gap-2 rounded-lg border border-slate-200 p-3 text-sm">
                <input
                  type="radio"
                  checked={customCourseModal.mode === 'structured'}
                  onChange={() => setCustomCourseModal((s) => ({ ...s, mode: 'structured' }))}
                  className="mt-0.5"
                />
                <span>
                  <b>Đầy đủ Chương → Bài học → Chủ đề</b>
                  <span className="block text-xs text-slate-500">Giống cấu trúc sách giáo khoa Toán 6, 7, 8, 9 – KNTT.</span>
                </span>
              </label>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setCustomCourseModal((s) => ({ ...s, open: false }))}>Hủy</Button>
            <Button
              className="bg-teal-600 text-white hover:bg-teal-700"
              disabled={creatingCourse || !customCourseModal.title.trim()}
              onClick={async () => {
                setCreatingCourse(true);
                try {
                  const res = await apiRequest<{ ok: true; id: string; mode: 'flat' | 'structured'; rootChapterId?: string; rootLessonId?: string }>(
                    '/api/admin/course/create-custom',
                    'POST',
                    {
                      title: customCourseModal.title.trim(),
                      description: customCourseModal.description.trim(),
                      cover_theme: customCourseModal.cover_theme,
                      mode: customCourseModal.mode,
                    }
                  );
                  setCustomCourseModal({ open: false, title: '', description: '', cover_theme: 'teal', mode: 'flat' });
                  setSelCourse(res.id);
                  setSelTopic('');
                  if (res.mode === 'flat') {
                    setSelChapter(res.rootChapterId || '');
                    setSelLesson(res.rootLessonId || '');
                  } else {
                    setSelChapter('');
                    setSelLesson('');
                  }
                  notify('Đã tạo lớp học mới!');
                  await loadDashboard();
                } catch (err: any) {
                  notify(`Lỗi: ${err.message}`);
                } finally {
                  setCreatingCourse(false);
                }
              }}
            >
              {creatingCourse ? <Loader2 className="mr-1.5 h-4 w-4 animate-spin" /> : null}
              Tạo lớp học
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={commentModal.open} onOpenChange={(o) => setCommentModal((s) => ({ ...s, open: o }))}>
        <DialogContent className="max-w-lg">
          <DialogHeader><DialogTitle>Bình luận video: {commentModal.title}</DialogTitle></DialogHeader>
          <div className="max-h-72 space-y-2 overflow-y-auto">
            {commentModal.comments.length === 0 ? (
              <p className="py-4 text-center text-xs text-slate-400">Chưa có bình luận nào cho video này.</p>
            ) : (
              commentModal.comments.map((cm) => (
                <div key={cm.id} className="rounded-lg border border-[#DCE7E5] bg-[#F4F7F6]/60 p-2.5 text-sm">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-1.5 font-semibold">
                      <span>{cm.author_name}</span>
                      {cm.author_role === 'admin' && <Badge className="bg-teal-600 text-[10px] text-white">Giáo viên</Badge>}
                      {cm.author_code && cm.author_role !== 'admin' && <span className="font-mono text-slate-400">{cm.author_code}</span>}
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-6 px-1.5 text-rose-600"
                      onClick={async () => {
                        await apiRequest('/api/admin/comments/delete', 'POST', { commentId: cm.id });
                        setCommentModal((s) => ({ ...s, comments: s.comments.filter((x) => x.id !== cm.id) }));
                        await loadDashboard();
                      }}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                  <p className="mt-1 whitespace-pre-wrap break-words text-sm">{cm.content}</p>
                </div>
              ))
            )}
          </div>
          <div className="flex gap-2 border-t pt-3">
            <Input
              placeholder="Gửi bình luận dưới tên Giáo viên..."
              value={commentModal.reply}
              onChange={(e) => setCommentModal((s) => ({ ...s, reply: e.target.value }))}
            />
            <Button
              size="sm"
              className="bg-teal-600 text-white hover:bg-teal-700"
              disabled={!commentModal.reply.trim()}
              onClick={async () => {
                const txt = commentModal.reply.trim();
                const res = await apiRequest<{ ok: true; comment: VideoComment }>(
                  `/api/admin/video/${encodeURIComponent(commentModal.videoId)}/comments`,
                  'POST',
                  { content: txt }
                );
                setCommentModal((s) => ({ ...s, reply: '', comments: [...s.comments, res.comment] }));
                await loadDashboard();
              }}
            >
              <Send className="mr-1 h-3.5 w-3.5" /> Gửi
            </Button>
          </div>
        </DialogContent>
      </Dialog>
      <Dialog open={nodeModal.open} onOpenChange={(o) => setNodeModal((s) => ({ ...s, open: o }))}>
        <DialogContent>
          <DialogHeader><DialogTitle>{nodeModal.id ? 'Sửa học liệu' : 'Thêm học liệu mới'}</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <div><Label>Tên hiển thị *</Label><Input value={nodeModal.title} onChange={(e) => setNodeModal((s) => ({ ...s, title: e.target.value }))} /></div>
            {nodeModal.level === 'course' && (
              <>
                <div>
                  <Label>Mô tả ngắn (hiện trên thẻ lớp học)</Label>
                  <Input
                    placeholder="VD: Bám sát SGK Kết nối tri thức"
                    value={nodeModal.description}
                    onChange={(e) => setNodeModal((s) => ({ ...s, description: e.target.value }))}
                  />
                </div>
                <div>
                  <Label>Màu bìa / Link ảnh bìa</Label>
                  <div className="mt-1 grid grid-cols-4 gap-1.5">
                    {COURSE_COLOR_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setNodeModal((s) => ({ ...s, cover_theme: opt.id }))}
                        className={cn(
                          'rounded-lg py-1.5 text-xs font-semibold text-white transition-all',
                          opt.cls,
                          nodeModal.cover_theme === opt.id ? 'ring-2 ring-teal-500 ring-offset-2' : 'opacity-75 hover:opacity-100'
                        )}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                  <Input
                    placeholder="Hoặc dán link ảnh bìa (https://...)"
                    value={/^https?:\/\//i.test(nodeModal.cover_theme) ? nodeModal.cover_theme : ''}
                    onChange={(e) => setNodeModal((s) => ({ ...s, cover_theme: e.target.value || 'teal' }))}
                    className="mt-2 text-xs"
                  />
                </div>
              </>
            )}
            <div className="grid grid-cols-2 gap-2">
              <div><Label>Thứ tự</Label><Input type="number" value={nodeModal.sort_order} onChange={(e) => setNodeModal((s) => ({ ...s, sort_order: e.target.value }))} /></div>
              <div>
                <Label>Trạng thái</Label>
                <select className="w-full rounded-md border p-2 text-sm" value={nodeModal.status} onChange={(e) => setNodeModal((s) => ({ ...s, status: e.target.value as any }))}>
                  <option value="published">Xuất bản</option>
                  <option value="hidden">Đang ẩn</option>
                  <option value="draft">Bản nháp</option>
                </select>
              </div>
            </div>
          </div>
          <DialogFooter><Button variant="outline" onClick={() => setNodeModal((s) => ({ ...s, open: false }))}>Hủy</Button><Button onClick={saveNode}>Lưu</Button></DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={publishModal.open} onOpenChange={(o) => setPublishModal((s) => ({ ...s, open: o }))}>
        <DialogContent>
          <DialogHeader><DialogTitle>Xác nhận xuất bản video: {publishModal.title}</DialogTitle></DialogHeader>
          <div className="rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900">
            Để học sinh xem được không cần Gmail, hệ thống sẽ bật quyền <b>Bất kỳ ai có liên kết (chỉ xem)</b> cho <b>riêng file video này</b> (thư mục gốc vẫn Riêng tư).
            Lưu ý: tài khoản website kiểm soát danh mục học liệu nhưng không ngăn được việc chia sẻ link Drive trực tiếp nếu người xem tự sao chép link ra ngoài.
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setPublishModal((s) => ({ ...s, open: false }))}>Hủy</Button>
            <Button className="bg-emerald-600 hover:bg-emerald-700" onClick={async () => {
              try {
                const token = await getDriveAccessToken();
                await apiRequest('/api/admin/video/publish', 'POST', { videoId: publishModal.videoId, status: 'published', confirmedShareWarning: true, driveToken: token });
                setPublishModal({ open: false, videoId: '', title: '' });
                notify('Đã xuất bản video!');
                await loadDashboard();
              } catch (err: any) { notify(`Lỗi: ${err.message}`); }
            }}>Tôi hiểu & Xuất bản</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={manualModal.open} onOpenChange={(o) => setManualModal((s) => ({ ...s, open: o }))}>
        <DialogContent>
          <DialogHeader><DialogTitle>Gắn video có sẵn trên Google Drive</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <div><Label>Link hoặc ID file Google Drive *</Label><Input placeholder="https://drive.google.com/file/d/..." value={manualModal.fileIdOrUrl} onChange={(e) => setManualModal((s) => ({ ...s, fileIdOrUrl: e.target.value }))} /></div>
            <div><Label>Tiêu đề video (tùy chọn)</Label><Input value={manualModal.title} onChange={(e) => setManualModal((s) => ({ ...s, title: e.target.value }))} /></div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setManualModal((s) => ({ ...s, open: false }))}>Hủy</Button>
            <Button onClick={async () => {
              const raw = manualModal.fileIdOrUrl.trim();
              const m = raw.match(/\/d\/([A-Za-z0-9_-]{10,})/) || raw.match(/^([A-Za-z0-9_-]{10,})$/);
              if (!m) { notify('ID hoặc link Drive không hợp lệ.'); return; }
              try {
                const token = await getDriveAccessToken();
                await apiRequest('/api/admin/video/finalize', 'POST', { topicId: selTopic, driveFileId: m[1], title: manualModal.title.trim(), driveToken: token });
                setManualModal({ open: false, fileIdOrUrl: '', title: '' });
                notify('Đã gắn video (trạng thái Nháp).');
                await loadDashboard();
              } catch (err: any) { notify(`Lỗi: ${err.message}`); }
            }}>Xác minh & Lưu</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={issuedModal.length > 0} onOpenChange={(o) => !o && setIssuedModal([])}>
        <DialogContent className="max-w-xl">
          <DialogHeader><DialogTitle>Thông tin cấp tài khoản (CHỈ HIỆN 1 LẦN)</DialogTitle></DialogHeader>
          <div className="rounded-lg border border-amber-300 bg-amber-50 p-3 text-xs text-amber-900">
            Hệ thống chỉ lưu bản băm một chiều (PBKDF2), <b>không lưu mật khẩu gốc</b>. Vui lòng sao chép hoặc tải CSV để gửi riêng cho từng học sinh ngay bây giờ.
          </div>
          <div className="max-h-64 overflow-x-auto overflow-y-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Mã HS</TableHead>
                  <TableHead>Họ tên</TableHead>
                  <TableHead>Mật khẩu</TableHead>
                  <TableHead className="text-right">Sao chép</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {issuedModal.map((item) => {
                  const isCopied = copiedCode === item.code;
                  return (
                    <TableRow key={item.code}>
                      <TableCell className="font-mono font-bold">{item.code}</TableCell>
                      <TableCell>{item.full_name}</TableCell>
                      <TableCell className="font-mono text-xs font-bold text-teal-700">{item.oneTimeSecret}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-1">
                          <Button
                            variant="outline"
                            size="sm"
                            className="h-7 px-2 text-xs"
                            onClick={async () => {
                              try {
                                await navigator.clipboard.writeText(
                                  `Mã HS: ${item.code} | Mật khẩu: ${item.oneTimeSecret}`
                                );
                                setCopiedCode(item.code);
                                setTimeout(() => setCopiedCode((cur) => (cur === item.code ? '' : cur)), 2000);
                              } catch {
                                notify('Trình duyệt không cho phép sao chép tự động.');
                              }
                            }}
                          >
                            {isCopied ? (
                              <>
                                <Check className="mr-1 h-3 w-3 text-teal-600" /> Đã chép
                              </>
                            ) : (
                              <>
                                <Copy className="mr-1 h-3 w-3" /> Chép
                              </>
                            )}
                          </Button>
                          <Button
                            size="sm"
                            className="h-7 bg-teal-600 px-2 text-xs text-white hover:bg-teal-700"
                            onClick={async () => {
                              const studentObj = data.students.find((x) => x.code === item.code);
                              const courseNames = studentObj?.courseIds.map((cid) => courseNameMap[cid] || cid).join(', ') || 'Theo phân quyền lớp';
                              const msg = [
                                `Chào em ${item.full_name} (${item.code}),`,
                                `Link học Toán: ${window.location.origin}/student`,
                                `Mã học sinh: ${item.code}`,
                                `Mật khẩu: ${item.oneTimeSecret}`,
                                `Lớp được học: ${courseNames}`,
                                `Hạn sử dụng: ${item.expires_at ? item.expires_at.slice(0, 10) : 'Không giới hạn'}`,
                              ].join('\n');
                              try {
                                await navigator.clipboard.writeText(msg);
                                setCopiedCode(`zalo_${item.code}`);
                                notify('Đã chép tin nhắn mẫu gửi Zalo!');
                                setTimeout(() => setCopiedCode((cur) => (cur === `zalo_${item.code}` ? '' : cur)), 2000);
                              } catch {
                                notify('Trình duyệt không cho phép sao chép tự động.');
                              }
                            }}
                          >
                            {copiedCode === `zalo_${item.code}` ? 'Đã chép Zalo!' : 'Chép tin Zalo'}
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => {
              const csv = ['Ma_HS,Ho_Ten,Mat_Khau,Han_Su_Dung', ...issuedModal.map((i) => `${i.code},"${i.full_name}",${i.oneTimeSecret},${i.expires_at}`)].join('\n');
              const a = document.createElement('a');
              a.href = URL.createObjectURL(new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' }));
              a.download = 'cap_tai_khoan_hoc_sinh.csv';
              a.click();
            }}>Tải CSV tạm</Button>
            <Button className="bg-teal-600 text-white hover:bg-teal-700" onClick={() => setIssuedModal([])}>Tôi đã lưu, đóng lại</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={!!editStudent} onOpenChange={(o) => !o && setEditStudent(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle>Sửa tài khoản: {editStudent?.code}</DialogTitle></DialogHeader>
          {editStudent && (
            <div className="space-y-3">
              <div><Label>Họ tên</Label><Input value={editStudent.full_name} onChange={(e) => setEditStudent({ ...editStudent, full_name: e.target.value })} /></div>
              <div><Label>Hết hạn</Label><Input type="date" value={(editStudent.expires_at || '').slice(0, 10)} onChange={(e) => setEditStudent({ ...editStudent, expires_at: e.target.value })} /></div>
              <div><Label>Ghi chú</Label><Input value={editStudent.note || ''} onChange={(e) => setEditStudent({ ...editStudent, note: e.target.value })} /></div>
              <div className="flex flex-wrap gap-2">
                {data.catalog.courses.map((c) => (
                  <label key={c.id} className="flex items-center gap-1.5 rounded border px-2 py-1 text-xs">
                    <input
                      type="checkbox"
                      checked={editStudent.courseIds.includes(c.id)}
                      onChange={(e) => setEditStudent({
                        ...editStudent,
                        courseIds: e.target.checked ? [...editStudent.courseIds, c.id] : editStudent.courseIds.filter((x) => x !== c.id),
                      })}
                    />
                    {c.title}
                  </label>
                ))}
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditStudent(null)}>Hủy</Button>
            <Button onClick={async () => {
              if (!editStudent) return;
              await apiRequest('/api/admin/students/update', 'POST', {
                userId: editStudent.id, fullName: editStudent.full_name, expiresAt: editStudent.expires_at, note: editStudent.note, courseIds: editStudent.courseIds,
              });
              setEditStudent(null);
              notify('Đã cập nhật học sinh.');
              await loadDashboard();
            }}>Lưu thay đổi</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* QUICK VIDEO PREVIEW MODAL */}
      <Dialog open={!!videoPreviewModal?.open} onOpenChange={(o) => !o && setVideoPreviewModal(null)}>
        <DialogContent className="max-w-3xl p-4 sm:p-5">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 pr-6 text-base">
              <Play className="h-4 w-4 text-teal-600" />
              <span className="truncate">{videoPreviewModal?.title}</span>
            </DialogTitle>
          </DialogHeader>
          {videoPreviewModal && (() => {
            const u = getVideoUrls(videoPreviewModal.driveFileId);
            return (
              <div className="space-y-3">
                <div className="aspect-video w-full overflow-hidden rounded-xl bg-black">
                  <iframe
                    src={u.embedUrl}
                    title={videoPreviewModal.title}
                    className="h-full w-full border-0"
                    allow="autoplay; fullscreen"
                    allowFullScreen
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#D9E7E4] bg-[#F6FAF9] px-3 py-2 text-xs dark:border-[#173B3B] dark:bg-[#061213]">
                  <span className="truncate font-mono text-slate-600 dark:text-slate-300">{u.externalUrl}</span>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-7 text-xs"
                      onClick={() => {
                        navigator.clipboard?.writeText(u.externalUrl);
                        notify('Đã chép link video!');
                      }}
                    >
                      <Copy className="mr-1 h-3 w-3" /> Chép link
                    </Button>
                    <a href={u.externalUrl} target="_blank" rel="noopener noreferrer">
                      <Button size="sm" className="h-7 bg-teal-600 text-xs text-white hover:bg-teal-700">
                        <ExternalLink className="mr-1 h-3 w-3" /> Mở tab mới
                      </Button>
                    </a>
                  </div>
                </div>
              </div>
            );
          })()}
        </DialogContent>
      </Dialog>

      {/* CUSTOM PASSWORD RESET MODAL */}
      <Dialog open={!!resetPwModal?.open} onOpenChange={(o) => !o && setResetPwModal(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <KeyRound className="h-4 w-4 text-teal-600" />
              Đặt / Đổi mật khẩu cho {resetPwModal?.code}
            </DialogTitle>
          </DialogHeader>
          {resetPwModal && (
            <div className="space-y-3">
              <p className="text-xs text-slate-500">
                Học sinh: <b>{resetPwModal.fullName}</b>. Thầy có thể tự nhập mật khẩu dễ nhớ cho học sinh hoặc bấm Ngẫu nhiên.
              </p>
              <div>
                <Label>Mật khẩu mới (tối thiểu 6 ký tự)</Label>
                <div className="mt-1 flex gap-2">
                  <Input
                    value={resetPwModal.newPassword}
                    onChange={(e) => setResetPwModal({ ...resetPwModal, newPassword: e.target.value })}
                    placeholder="VD: 123456"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setResetPwModal({ ...resetPwModal, newPassword: genReadablePw(8) })}
                  >
                    Ngẫu nhiên
                  </Button>
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setResetPwModal(null)}>Hủy</Button>
            <Button
              className="bg-teal-600 text-white hover:bg-teal-700"
              disabled={!resetPwModal?.newPassword.trim() || resetPwModal.newPassword.trim().length < 6 || resetPwModal?.busy}
              onClick={async () => {
                if (!resetPwModal) return;
                setResetPwModal({ ...resetPwModal, busy: true });
                try {
                  const res = await apiRequest<{ ok: true; student: IssuedCredential }>(
                    '/api/admin/students/reset-secret',
                    'POST',
                    { userId: resetPwModal.userId, password: resetPwModal.newPassword.trim() }
                  );
                  saveToPwBook([res.student]);
                  setResetPwModal(null);
                  setIssuedModal([res.student]);
                  notify(`Đã cập nhật mật khẩu mới cho ${res.student.code}!`);
                  await loadDashboard();
                } catch (err: any) {
                  notify(err.message || 'Cập nhật mật khẩu thất bại.');
                  setResetPwModal((p) => (p ? { ...p, busy: false } : null));
                }
              }}
            >
              Lưu mật khẩu mới
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* EDIT VIDEO TITLE & LINK MODAL */}
      <Dialog open={!!videoEditModal?.open} onOpenChange={(o) => !o && setVideoEditModal(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Sửa tên &amp; Thay link video</DialogTitle>
          </DialogHeader>
          {videoEditModal && (
            <div className="space-y-3">
              <div>
                <Label>Tiêu đề video</Label>
                <Input
                  className="mt-1"
                  value={videoEditModal.title}
                  onChange={(e) => setVideoEditModal({ ...videoEditModal, title: e.target.value })}
                />
              </div>
              <div>
                <Label>Link YouTube hoặc Google Drive</Label>
                <Input
                  className="mt-1 font-mono text-xs"
                  placeholder="https://youtu.be/... hoặc https://drive.google.com/file/d/..."
                  value={videoEditModal.url}
                  onChange={(e) => setVideoEditModal({ ...videoEditModal, url: e.target.value })}
                />
                <p className="mt-1 text-[11px] text-slate-500">
                  Có thể dán link YouTube mới (Không công khai) hoặc link Google Drive để thay thế nhanh.
                </p>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setVideoEditModal(null)}>Hủy</Button>
            <Button
              className="bg-teal-600 text-white hover:bg-teal-700"
              disabled={!videoEditModal?.title.trim() || !videoEditModal?.url.trim() || videoEditModal?.busy}
              onClick={async () => {
                if (!videoEditModal) return;
                setVideoEditModal({ ...videoEditModal, busy: true });
                try {
                  await apiRequest('/api/admin/video/update', 'POST', {
                    videoId: videoEditModal.videoId,
                    title: videoEditModal.title.trim(),
                    url: videoEditModal.url.trim(),
                  });
                  setVideoEditModal(null);
                  notify('Đã cập nhật thông tin & link video!');
                  await loadDashboard();
                } catch (err: any) {
                  notify(err.message || 'Cập nhật thất bại.');
                  setVideoEditModal((prev) => (prev ? { ...prev, busy: false } : null));
                }
              }}
            >
              Lưu thay đổi
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      {/* MODAL ĐỔI ẢNH BÌA KHÓA HỌC (v89.0) */}
      <Dialog open={!!coverModalCourse} onOpenChange={(o) => !o && setCoverModalCourse(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="font-display text-lg font-extrabold">
              Đổi Ảnh Bìa Khóa Học: {coverModalCourse?.title}
            </DialogTitle>
          </DialogHeader>
          {coverModalCourse && (
            <div className="space-y-4">
              <div className="flex flex-col gap-3 rounded-xl border border-teal-500/20 bg-teal-50/40 p-3 dark:border-teal-400/20 dark:bg-slate-900/60 sm:flex-row sm:items-center">
                <img
                  src={resolveCourseCoverImage({
                    cover_image: coverModalCourse.cover_image,
                    title: coverModalCourse.title,
                  })}
                  alt={coverModalCourse.title}
                  onError={(e) => {
                    const img = e.currentTarget;
                    if (!img.dataset.fallbackApplied) {
                      img.dataset.fallbackApplied = '1';
                      img.src = DEFAULT_COURSE_COVER;
                    }
                  }}
                  className="aspect-video w-full rounded-lg border border-teal-500/20 object-cover sm:w-44"
                />
                <div className="min-w-0 flex-1 space-y-2 text-xs">
                  <div className="font-bold text-foreground dark:text-white">Ảnh bìa hiện tại</div>
                  <p className="text-muted-foreground">
                    Chọn 1 trong 8 mẫu có sẵn bên dưới, tải ảnh riêng từ máy tính hoặc khôi phục tự động theo khối lớp.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <label className="btn-teal-primary inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-extrabold">
                      <ImagePlus className="h-3.5 w-3.5" />
                      {coverBusy ? 'Đang lưu...' : 'Tải ảnh riêng từ máy tính'}
                      <input
                        type="file"
                        accept="image/*"
                        disabled={coverBusy}
                        className="hidden"
                        onChange={async (e) => {
                          const file = e.target.files?.[0];
                          e.target.value = '';
                          if (!file || !coverModalCourse) return;
                          setCoverBusy(true);
                          try {
                            const dataUrl = await fileToCompressedDataUrl(file);
                            const res = await apiRequest<{ ok: true; cover_image: string | null }>(
                              `/api/admin/courses/${encodeURIComponent(coverModalCourse.id)}/cover`,
                              'POST',
                              { coverImage: dataUrl }
                            );
                            const nextImg = res.cover_image || dataUrl;
                            setCoverModalCourse((prev) => (prev ? { ...prev, cover_image: nextImg } : null));
                            setData((prev) =>
                              prev
                                ? {
                                    ...prev,
                                    catalog: {
                                      ...prev.catalog,
                                      courses: prev.catalog.courses.map((c) =>
                                        c.id === coverModalCourse.id ? { ...c, cover_image: nextImg } : c
                                      ),
                                    },
                                  }
                                : prev
                            );
                            notify('Đã cập nhật ảnh bìa lớp học!');
                          } catch (err: any) {
                            notify(err?.message || 'Lỗi tải ảnh bìa.');
                          } finally {
                            setCoverBusy(false);
                          }
                        }}
                      />
                    </label>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      disabled={coverBusy}
                      className="text-xs font-bold"
                      onClick={async () => {
                        if (!coverModalCourse) return;
                        setCoverBusy(true);
                        try {
                          await apiRequest(
                            `/api/admin/courses/${encodeURIComponent(coverModalCourse.id)}/cover`,
                            'POST',
                            { coverImage: null }
                          );
                          setCoverModalCourse((prev) => (prev ? { ...prev, cover_image: null } : null));
                          setData((prev) =>
                            prev
                              ? {
                                  ...prev,
                                  catalog: {
                                    ...prev.catalog,
                                    courses: prev.catalog.courses.map((c) =>
                                      c.id === coverModalCourse.id ? { ...c, cover_image: null } : c
                                    ),
                                  },
                                }
                              : prev
                          );
                          notify('Đã khôi phục ảnh bìa tự động theo khối lớp.');
                        } catch (err: any) {
                          notify(err?.message || 'Lỗi khôi phục ảnh bìa.');
                        } finally {
                          setCoverBusy(false);
                        }
                      }}
                    >
                      Khôi phục ảnh tự động theo khối
                    </Button>
                  </div>
                </div>
              </div>

              <div>
                <div className="mb-2 text-xs font-extrabold uppercase tracking-wider text-teal-800 dark:text-teal-300">
                  8 Mẫu Ảnh Bìa Có Sẵn
                </div>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {COURSE_COVER_PRESETS.map((preset) => {
                    const isSelected = coverModalCourse.cover_image === preset.url;
                    return (
                      <button
                        key={preset.url}
                        type="button"
                        disabled={coverBusy}
                        onClick={async () => {
                          setCoverBusy(true);
                          try {
                            await apiRequest(
                              `/api/admin/courses/${encodeURIComponent(coverModalCourse.id)}/cover`,
                              'POST',
                              { coverImage: preset.url }
                            );
                            setCoverModalCourse((prev) => (prev ? { ...prev, cover_image: preset.url } : null));
                            setData((prev) =>
                              prev
                                ? {
                                    ...prev,
                                    catalog: {
                                      ...prev.catalog,
                                      courses: prev.catalog.courses.map((c) =>
                                        c.id === coverModalCourse.id ? { ...c, cover_image: preset.url } : c
                                      ),
                                    },
                                  }
                                : prev
                            );
                            notify(`Đã chọn ảnh bìa: ${preset.label}`);
                          } catch (err: any) {
                            notify(err?.message || 'Lỗi lưu ảnh bìa.');
                          } finally {
                            setCoverBusy(false);
                          }
                        }}
                        className={cn(
                          'group overflow-hidden rounded-xl border-2 text-left transition-all',
                          isSelected
                            ? 'border-[#0D9488] ring-2 ring-teal-500/30'
                            : 'border-slate-200 hover:border-teal-500/60 dark:border-slate-700'
                        )}
                      >
                        <img
                          src={preset.url}
                          alt={preset.label}
                          className="aspect-video w-full object-cover transition-transform duration-200 group-hover:scale-105"
                        />
                        <div className="truncate bg-white px-2 py-1.5 text-[11px] font-bold text-slate-800 dark:bg-slate-900 dark:text-slate-100">
                          {preset.label}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
