import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { VisionProgressRing } from '@/components/ui/nexus-primitives';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpDown,
  BookOpen,
  Brain,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Circle,
  Clock,
  Crown,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  FolderOpen,
  Gamepad2,
  GraduationCap,
  Heart,
  History,
  Image as ImageIcon,
  ImagePlus,
  KeyRound,
  Layers,
  LayoutGrid,
  Loader2,
  LogOut,
  Mail,
  Maximize2,
  MessageCircleQuestion,
  MessageSquare,
  Minimize2,
  PlayCircle,
  RefreshCw,
  RotateCcw,
  Search,
  Send,
  Sparkles,
  Trophy,
  X,
  Zap,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  apiRequest,
  ChapterFlashcard,
  compressImageToDataUrl,
  FlashcardScore,
  formatRemaining48h,
  LessonInfographic,
  PublicCatalogRow,
  StudentCourseCard,
  StudentQuestion,
  VideoComment,
} from '@/lib/api';
import { FlashcardMatchModal, formatTimeMs } from '@/components/FlashcardMatchModal';
import { ArenaModal } from '@/components/ArenaModal';
import {
  AttachmentList,
  FileAttachmentStager,
  StagedAttachmentItem,
  uploadStagedAttachments,
  UploadedAttachment,
} from '@/components/ui/FileAttachmentStager';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { LiquidMorphOrb } from '@/components/ui/nexus-primitives';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { MathFormula, RichMathText } from '@/components/MathText';
import { cn } from '@/lib/utils';

interface StudentInfo {
  code: string;
  full_name: string;
  expires_at: string | null;
}

interface YTPlayerInstance {
  destroy: () => void;
  getCurrentTime: () => number;
  getDuration: () => number;
  getPlayerState?: () => number;
}

interface YTPlayerEvent {
  data: number;
  target: YTPlayerInstance;
}

interface YTNamespace {
  Player: new (
    element: HTMLElement,
    options: {
      width: string;
      height: string;
      videoId: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (event: { target: YTPlayerInstance }) => void;
        onStateChange?: (event: YTPlayerEvent) => void;
        onError?: (event: { data: number }) => void;
      };
    }
  ) => YTPlayerInstance;
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let ytIframeApiPromise: Promise<YTNamespace | null> | null = null;

function loadYouTubeIframeApi(): Promise<YTNamespace | null> {
  if (typeof window === 'undefined') return Promise.resolve(null);
  if (window.YT && typeof window.YT.Player === 'function') {
    return Promise.resolve(window.YT);
  }
  if (ytIframeApiPromise) return ytIframeApiPromise;

  ytIframeApiPromise = new Promise<YTNamespace | null>((resolve) => {
    let settled = false;
    const finish = (yt: YTNamespace | null) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timeoutId);
      if (!yt) ytIframeApiPromise = null;
      resolve(yt);
    };

    const timeoutId = window.setTimeout(() => {
      finish(window.YT && typeof window.YT.Player === 'function' ? window.YT : null);
    }, 6000);

    const prevReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      try {
        prevReady?.();
      } catch {
        // ignore previous callback error
      }
      finish(window.YT && typeof window.YT.Player === 'function' ? window.YT : null);
    };

    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[src="https://www.youtube.com/iframe_api"]'
    );
    if (!existingScript) {
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      script.onerror = () => finish(null);
      document.head.appendChild(script);
    } else if (window.YT && typeof window.YT.Player === 'function') {
      finish(window.YT);
    }
  });

  return ytIframeApiPromise;
}

const GRADE_VIBRANT_THEME: Record<
  string,
  { cover: string; border: string; bar: string; btn: string }
> = {
  '6': {
    cover: 'from-sky-600 via-blue-600 to-cyan-500',
    border: 'border-sky-300 dark:border-sky-700/80',
    bar: 'from-sky-500 to-blue-600',
    btn: 'btn-vibrant-sky',
  },
  '7': {
    cover: 'from-emerald-600 via-teal-600 to-cyan-500',
    border: 'border-emerald-300 dark:border-emerald-700/80',
    bar: 'from-emerald-500 to-teal-600',
    btn: 'btn-vibrant-emerald',
  },
  '8': {
    cover: 'from-amber-500 via-orange-600 to-rose-500',
    border: 'border-amber-300 dark:border-amber-700/80',
    bar: 'from-amber-500 to-orange-600',
    btn: 'btn-vibrant-amber',
  },
  '9': {
    cover: 'from-violet-600 via-purple-600 to-pink-600',
    border: 'border-violet-300 dark:border-violet-700/80',
    bar: 'from-violet-500 to-pink-600',
    btn: 'btn-vibrant-violet',
  },
};

const COVER_STYLES: Record<string, { grad: string; tex: string; tag: string }> = {
  sky:     { grad: 'from-slate-800 via-sky-900 to-sky-700',         tex: 'a(b + c) = ab + ac',     tag: 'Số học & Hình phẳng' },
  cyan:    { grad: 'from-slate-800 via-sky-900 to-teal-700',        tex: 'S = \\pi R^2',           tag: 'Hình học trực quan' },
  teal:    { grad: 'from-slate-800 via-teal-900 to-teal-700',       tex: '\\frac{a}{b} = \\frac{c}{d}', tag: 'Đại số & Tam giác' },
  emerald: { grad: 'from-slate-800 via-emerald-900 to-emerald-700', tex: '(a+b)^2 = a^2+2ab+b^2',  tag: 'Hằng đẳng thức & Thalès' },
  indigo:  { grad: 'from-slate-900 via-indigo-900 to-indigo-700',   tex: '\\Delta = b^2 - 4ac',    tag: 'Phương trình & Đường tròn' },
  amber:   { grad: 'from-slate-900 via-slate-800 to-amber-800',     tex: '\\text{ƯCLN}\\cdot\\text{BCNN} = ab', tag: 'Chuyên đề nâng cao' },
  orange:  { grad: 'from-slate-900 via-slate-800 to-orange-800',    tex: '|x-a|+|x-b|\\ge|a-b|',   tag: 'Bồi dưỡng học sinh giỏi' },
  rose:    { grad: 'from-slate-900 via-slate-800 to-rose-800',      tex: 'a^3+b^3+c^3 = 3abc',     tag: 'Tư duy đại số chuyên sâu' },
  purple:  { grad: 'from-slate-900 via-indigo-950 to-purple-800',   tex: 'x_1+x_2 = -\\frac{b}{a}',tag: 'Luyện thi vào lớp 10' },
};

function getGradeInfo(course: StudentCourseCard, isAdv: boolean) {
  const m = course.title.match(/\b([6-9]|1[0-2])\b/) || course.id.match(/_([6-9])\b/);
  const grade = m ? m[1] : '';
  const pad = grade ? grade.padStart(2, '0') : '∑';
  const formulas: Record<string, { basic: string; adv: string; tagBasic: string; tagAdv: string }> = {
    '6': { basic: 'a(b + c) = ab + ac', adv: '\\text{ƯCLN}(a,b)\\cdot\\text{BCNN}=ab', tagBasic: 'Số tự nhiên & Phân số', tagAdv: 'Chuyên đề nâng cao Lớp 6' },
    '7': { basic: '\\frac{a}{b} = \\frac{c}{d}', adv: '|x - a| + |x - b| \\ge |a - b|', tagBasic: 'Số thực & Tam giác', tagAdv: 'Chuyên đề nâng cao Lớp 7' },
    '8': { basic: '(a + b)^2 = a^2 + 2ab + b^2', adv: 'a^3 + b^3 + c^3 = 3abc', tagBasic: 'Đa thức & Tam giác đồng dạng', tagAdv: 'Chuyên đề nâng cao Lớp 8' },
    '9': { basic: '\\Delta = b^2 - 4ac', adv: 'x_1 + x_2 = -\\frac{b}{a}', tagBasic: 'Căn thức & Đường tròn', tagAdv: 'Chuyên đề nâng cao Lớp 9' },
  };
  const f = grade && formulas[grade] ? formulas[grade] : null;
  return {
    grade,
    watermark: pad,
    badge: grade ? `${isAdv ? 'Nâng cao' : 'Cơ bản'} · Lớp ${grade}` : isAdv ? 'Nâng cao' : 'Chuẩn SGK',
    tex: f ? (isAdv ? f.adv : f.basic) : '',
    tag: f ? (isAdv ? f.tagAdv : f.tagBasic) : '',
  };
}

function GradeGeometrySvg({ grade }: { grade: string }) {
  if (grade === '6') {
    return (
      <svg aria-hidden="true" viewBox="0 0 120 120" className="pointer-events-none absolute -right-3 -bottom-3 h-28 w-28 text-white/15">
        <circle cx="48" cy="60" r="28" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <circle cx="74" cy="60" r="28" fill="none" stroke="currentColor" strokeWidth="2.5" />
      </svg>
    );
  }
  if (grade === '7') {
    return (
      <svg aria-hidden="true" viewBox="0 0 120 120" className="pointer-events-none absolute -right-2 -bottom-2 h-28 w-28 text-white/15">
        <polygon points="20,95 62,25 104,95" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <line x1="62" y1="25" x2="62" y2="95" stroke="currentColor" strokeDasharray="4 4" strokeWidth="2" />
      </svg>
    );
  }
  if (grade === '8') {
    return (
      <svg aria-hidden="true" viewBox="0 0 120 120" className="pointer-events-none absolute -right-2 -bottom-2 h-28 w-28 text-white/15">
        <polygon points="60,18 22,82 60,102 98,82" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <line x1="60" y1="18" x2="60" y2="102" stroke="currentColor" strokeWidth="2" />
        <line x1="22" y1="82" x2="98" y2="82" stroke="currentColor" strokeDasharray="4 4" strokeWidth="2" />
      </svg>
    );
  }
  return (
    <svg aria-hidden="true" viewBox="0 0 120 120" className="pointer-events-none absolute -right-2 -bottom-2 h-28 w-28 text-white/15">
      <circle cx="62" cy="62" r="34" fill="none" stroke="currentColor" strokeWidth="2.5" />
      <path d="M22 92 Q62 12 102 92" fill="none" stroke="currentColor" strokeWidth="2.5" />
    </svg>
  );
}

export function StudentPortal({
  initialVideoId = null,
  onConsumedInitialVideo,
  remediationContext = null,
  onDismissRemediation,
  onBackToTheoryLab,
  onMarkTheoryVideoWatched,
}: {
  initialVideoId?: string | null;
  onConsumedInitialVideo?: () => void;
  remediationContext?: { lessonTitle: string; chapterTitle: string } | null;
  onDismissRemediation?: () => void;
  onBackToTheoryLab?: () => void;
  onMarkTheoryVideoWatched?: (videoId: string) => void;
} = {}) {
  const [checking, setChecking] = useState(true);
  const [student, setStudent] = useState<StudentInfo | null>(null);
  const [rows, setRows] = useState<PublicCatalogRow[]>([]);
  const [enrolledCourses, setEnrolledCourses] = useState<StudentCourseCard[]>([]);
  const [infographics, setInfographics] = useState<LessonInfographic[]>([]);
  const [flashcards, setFlashcards] = useState<ChapterFlashcard[]>([]);
  const [flashcardScores, setFlashcardScores] = useState<FlashcardScore[]>([]);
  const [gameChapter, setGameChapter] = useState<{ id: string; title: string } | null>(null);
  const [arenaOpen, setArenaOpen] = useState(false);
  const [arenaChapterId, setArenaChapterId] = useState<string | undefined>(undefined);
  const [activeInfographicIdx, setActiveInfographicIdx] = useState(0);
  const [zoomInfographic, setZoomInfographic] = useState<LessonInfographic | null>(null);
  const [zoomPct, setZoomPct] = useState(100);
  const [inlineZoomPct, setInlineZoomPct] = useState(100);
  const [rightTab, setRightTab] = useState<'catalog' | 'infographic' | 'flashcards' | 'summary'>('catalog');
  const [activeFlashcardIdx, setActiveFlashcardIdx] = useState(0);
  const [flashcardFlipped, setFlashcardFlipped] = useState(false);
  const [studentView, setStudentView] = useState<'library' | 'classroom'>('library');
  const [courseFilter, setCourseFilter] = useState<'all' | 'basic' | 'advanced' | 'in_progress'>('all');
  const [courseQuery, setCourseQuery] = useState('');
  const [courseSort, setCourseSort] = useState<'default' | 'progress' | 'title'>('default');

  // Login form
  const [code, setCode] = useState('');
  const [secret, setSecret] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState('');

  // Learning view (synced with Cloudflare D1)
  const [selectedCourseId, setSelectedCourseId] = useState('');
  const [selectedChapterId, setSelectedChapterId] = useState('');
  const [watchFilter, setWatchFilter] = useState<'all' | 'unwatched'>('all');
  const [query, setQuery] = useState('');
  const [currentVideo, setCurrentVideo] = useState<PublicCatalogRow | null>(null);
  const [lastVideoId, setLastVideoId] = useState<string | null>(null);
  const [theaterMode, setTheaterMode] = useState(false);
  const [watchedIds, setWatchedIds] = useState<string[]>([]);
  const [syncingProgress, setSyncingProgress] = useState(false);
  const [xpToast, setXpToast] = useState<string>('');
  const [watchPct, setWatchPct] = useState(0);
  const [ytFallback, setYtFallback] = useState(false);
  const [autoCompleteBanner, setAutoCompleteBanner] = useState('');
  const [expandedChapters, setExpandedChapters] = useState<Record<string, boolean>>({});

  // YouTube IFrame API refs
  const ytHostRef = useRef<HTMLDivElement | null>(null);
  const ytPlayerRef = useRef<YTPlayerInstance | null>(null);
  const ytPollRef = useRef<number | null>(null);
  const autoCompletedRef = useRef<Set<string>>(new Set());
  const watchedIdsRef = useRef<string[]>([]);
  const studentRef = useRef<StudentInfo | null>(null);
  const autoBannerTimerRef = useRef<number | null>(null);

  useEffect(() => {
    watchedIdsRef.current = watchedIds;
  }, [watchedIds]);

  useEffect(() => {
    studentRef.current = student;
  }, [student]);

  useEffect(() => {
    return () => {
      if (autoBannerTimerRef.current) {
        window.clearTimeout(autoBannerTimerRef.current);
      }
    };
  }, []);

  // Likes & Comments state
  const [likeCount, setLikeCount] = useState(0);
  const [likedByMe, setLikedByMe] = useState(false);
  const [likeBusy, setLikeBusy] = useState(false);
  const [comments, setComments] = useState<VideoComment[]>([]);
  const [commentInput, setCommentInput] = useState('');
  const [commentBusy, setCommentBusy] = useState(false);

  // Private 1-on-1 Q&A state (Floating Chat Bubble)
  const [qaOpen, setQaOpen] = useState(false);
  const [questions, setQuestions] = useState<StudentQuestion[]>([]);
  const [questionInput, setQuestionInput] = useState('');
  const [qaImage, setQaImage] = useState<string | null>(null);
  const [qaImageBusy, setQaImageBusy] = useState(false);
  const [qaAttachVideo, setQaAttachVideo] = useState(true);
  const [qaZoomImage, setQaZoomImage] = useState<string | null>(null);
  const [questionBusy, setQuestionBusy] = useState(false);
  const [qaFeedback, setQaFeedback] = useState('');
  const [qaFileInputRef, qaScrollEndRef] = [useRef<HTMLInputElement | null>(null), useRef<HTMLDivElement | null>(null)];
  const [announcements, setAnnouncements] = useState<Array<{ id: string; content: string; tone: string }>>([]);

  // 2-way Direct Messages with Teacher (10-day TTL + File Attachments)
  interface StudentDmMessage {
    id: string;
    sender_role: 'admin' | 'student';
    sender_name: string;
    message: string;
    attachments?: UploadedAttachment[];
    created_at: string;
  }
  const [dmOpen, setDmOpen] = useState(false);
  const [dmUnreadCount, setDmUnreadCount] = useState(0);
  const [dmMessages, setDmMessages] = useState<StudentDmMessage[]>([]);
  const [dmLoading, setDmLoading] = useState(false);
  const [dmText, setDmText] = useState('');
  const [dmStagedFiles, setDmStagedFiles] = useState<StagedAttachmentItem[]>([]);
  const [dmSending, setDmSending] = useState(false);
  const [dmError, setDmError] = useState('');
  const dmScrollEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    fetch('/api/announcements/active')
      .then((r) => r.json())
      .then((d) => {
        if (d?.ok && Array.isArray(d.announcements)) setAnnouncements(d.announcements);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!student || !currentVideo) {
      setLikeCount(0);
      setLikedByMe(false);
      setComments([]);
      return;
    }
    let alive = true;
    apiRequest<{ ok: true; likeCount: number; likedByMe: boolean; comments: VideoComment[] }>(
      `/api/student/video/${encodeURIComponent(currentVideo.video_id)}/interactions`,
      'GET'
    )
      .then((res) => {
        if (!alive) return;
        setLikeCount(res.likeCount || 0);
        setLikedByMe(!!res.likedByMe);
        setComments(Array.isArray(res.comments) ? res.comments : []);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [student, currentVideo?.video_id]);

  async function loadMyQuestions() {
    const res = await apiRequest<{ ok: true; questions: StudentQuestion[] }>('/api/student/questions', 'GET');
    setQuestions(Array.isArray(res.questions) ? res.questions : []);
  }

  useEffect(() => {
    if (!student) {
      setQuestions([]);
      setDmUnreadCount(0);
      setDmMessages([]);
      return;
    }
    loadMyQuestions().catch(() => {});
    apiRequest<{ ok: true; unreadCount: number }>('/api/student/dm/messages?summary=1', 'GET')
      .then((res) => setDmUnreadCount(Number(res?.unreadCount || 0)))
      .catch(() => {});
  }, [student?.code]);

  async function openDmModal() {
    setDmOpen(true);
    setDmError('');
    setDmLoading(true);
    try {
      const res = await apiRequest<{ ok: true; messages: StudentDmMessage[] }>('/api/student/dm/messages', 'GET');
      setDmMessages(Array.isArray(res.messages) ? res.messages : []);
      setDmUnreadCount(0);
      window.setTimeout(() => {
        dmScrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } catch (err: any) {
      setDmError(err?.message || 'Không tải được tin nhắn riêng.');
    } finally {
      setDmLoading(false);
    }
  }

  async function handleSendStudentDm(e?: React.FormEvent) {
    if (e) e.preventDefault();
    if (dmSending) return;
    const msg = dmText.trim();
    if (!msg && dmStagedFiles.length === 0) {
      setDmError('Vui lòng nhập nội dung hoặc đính kèm ít nhất 1 tệp.');
      return;
    }
    setDmSending(true);
    setDmError('');
    try {
      let attachmentIds: string[] = [];
      if (dmStagedFiles.length > 0) {
        attachmentIds = await uploadStagedAttachments(dmStagedFiles, 'dm');
      }
      await apiRequest('/api/student/dm/send', 'POST', {
        message: msg,
        attachmentIds,
      });
      setDmText('');
      setDmStagedFiles([]);
      const res = await apiRequest<{ ok: true; messages: StudentDmMessage[] }>('/api/student/dm/messages', 'GET');
      setDmMessages(Array.isArray(res.messages) ? res.messages : []);
      window.setTimeout(() => {
        dmScrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } catch (err: any) {
      setDmError(err?.message || 'Gửi tin nhắn thất bại.');
    } finally {
      setDmSending(false);
    }
  }

  useEffect(() => {
    if (!student || !qaOpen) return;
    const timer = window.setInterval(() => {
      loadMyQuestions().catch(() => {});
    }, 30000);
    return () => window.clearInterval(timer);
  }, [student?.code, qaOpen]);

  useEffect(() => {
    if (qaOpen) {
      window.setTimeout(() => {
        qaScrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    }
  }, [qaOpen, questions.length]);

  async function handlePickQaImage(file?: File | null) {
    if (!file) return;
    setQaImageBusy(true);
    setQaFeedback('');
    try {
      const compressed = await compressImageToDataUrl(file, 1000, 0.75);
      setQaImage(compressed);
    } catch (err: any) {
      setQaFeedback(err.message || 'Không thể xử lý ảnh đính kèm.');
    } finally {
      setQaImageBusy(false);
      if (qaFileInputRef.current) qaFileInputRef.current.value = '';
    }
  }

  async function handleToggleLike() {
    if (!currentVideo || likeBusy) return;
    setLikeBusy(true);
    try {
      const res = await apiRequest<{ ok: true; likedByMe: boolean; likeCount: number }>(
        `/api/student/video/${encodeURIComponent(currentVideo.video_id)}/like`,
        'POST',
        {}
      );
      setLikedByMe(res.likedByMe);
      setLikeCount(res.likeCount);
    } catch {}
    setLikeBusy(false);
  }

  async function handleSendComment(e: React.FormEvent) {
    e.preventDefault();
    if (!currentVideo || !commentInput.trim() || commentBusy) return;
    setCommentBusy(true);
    try {
      const res = await apiRequest<{ ok: true; comment: VideoComment }>(
        `/api/student/video/${encodeURIComponent(currentVideo.video_id)}/comments`,
        'POST',
        { content: commentInput.trim() }
      );
      setComments((prev) => [...prev, res.comment]);
      setCommentInput('');
    } catch {}
    setCommentBusy(false);
  }

  async function handleSendQuestion(e?: React.FormEvent) {
    if (e) e.preventDefault();
    if ((!questionInput.trim() && !qaImage) || questionBusy || qaImageBusy) return;
    setQuestionBusy(true);
    setQaFeedback('');
    try {
      const res = await apiRequest<{ ok: true; question: StudentQuestion }>('/api/student/questions', 'POST', {
        question: questionInput.trim(),
        questionImage: qaImage,
        videoId: qaAttachVideo && currentVideo ? currentVideo.video_id : null,
        videoTitle: qaAttachVideo && currentVideo ? currentVideo.video_title : null,
      });
      setQuestions((prev) => [...prev, res.question]);
      setQuestionInput('');
      setQaImage(null);
      setQaFeedback('');
    } catch (err: any) {
      setQaFeedback(err.message || 'Gửi câu hỏi thất bại.');
    } finally {
      setQuestionBusy(false);
    }
  }

  async function loadStudentCatalog() {
    const res = await apiRequest<{
      ok: true;
      student: StudentInfo;
      items: PublicCatalogRow[];
      enrolledCourses?: StudentCourseCard[];
      infographics?: LessonInfographic[];
      flashcards?: ChapterFlashcard[];
      flashcardScores?: FlashcardScore[];
      watchedVideoIds?: string[];
      lastVideoId?: string | null;
    }>('/api/student/catalog', 'GET');
    setStudent(res.student);
    setRows(res.items);
    setEnrolledCourses(Array.isArray(res.enrolledCourses) ? res.enrolledCourses : []);
    setInfographics(Array.isArray(res.infographics) ? res.infographics : []);
    setFlashcards(Array.isArray(res.flashcards) ? res.flashcards : []);
    setFlashcardScores(Array.isArray(res.flashcardScores) ? res.flashcardScores : []);
    setWatchedIds(Array.isArray(res.watchedVideoIds) ? res.watchedVideoIds : []);
    setLastVideoId(res.lastVideoId || null);

    if (res.items.length > 0) {
      const lastRow = res.lastVideoId ? res.items.find((r) => r.video_id === res.lastVideoId) : null;
      const initialRow = lastRow || res.items[0];
      setSelectedCourseId((prev) =>
        res.items.some((r) => r.course_id === prev) ? prev : initialRow.course_id
      );
      setCurrentVideo((prev) =>
        prev && res.items.some((r) => r.video_id === prev.video_id) ? prev : initialRow
      );
      setExpandedChapters((prev) =>
        Object.keys(prev).length > 0 ? prev : { [initialRow.chapter_id]: true }
      );
    }
  }

  useEffect(() => {
    loadStudentCatalog()
      .catch(() => setStudent(null))
      .finally(() => setChecking(false));
  }, []);

  function selectVideo(v: PublicCatalogRow) {
    setCurrentVideo(v);
    setActiveInfographicIdx(0);
    setActiveFlashcardIdx(0);
    setFlashcardFlipped(false);
    setLastVideoId(v.video_id);
    setExpandedChapters((prev) => ({ ...prev, [v.chapter_id]: true }));
    if (student) {
      apiRequest('/api/student/progress', 'POST', { videoId: v.video_id }).catch(() => {});
    }
  }

  function handleGoTheoryLab() {
    if (onBackToTheoryLab) {
      onBackToTheoryLab();
    } else {
      window.history.pushState({}, '', '/theory-lab');
      window.dispatchEvent(new PopStateEvent('popstate'));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function handleGoGame3D() {
    window.history.pushState({}, '', '/game');
    window.dispatchEvent(new PopStateEvent('popstate'));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function markVideoAutoCompleted(videoId: string) {
    if (!studentRef.current) return;
    if (autoCompletedRef.current.has(videoId) || watchedIdsRef.current.includes(videoId)) return;
    autoCompletedRef.current.add(videoId);
    setWatchedIds((prev) => (prev.includes(videoId) ? prev : [...prev, videoId]));
    setWatchPct(100);
    try {
      await apiRequest<{ ok: true; xpAwarded?: number }>('/api/student/progress', 'POST', {
        videoId,
        watched: true,
      });
      onMarkTheoryVideoWatched?.(videoId);
      setAutoCompleteBanner('🎉 Chúc mừng! Hệ thống đã tự động ghi nhận em học xong video (+10 XP • +5 💎)');
      if (autoBannerTimerRef.current) window.clearTimeout(autoBannerTimerRef.current);
      autoBannerTimerRef.current = window.setTimeout(() => {
        setAutoCompleteBanner('');
        autoBannerTimerRef.current = null;
      }, 5000);
    } catch {
      autoCompletedRef.current.delete(videoId);
      setWatchedIds((prev) => prev.filter((id) => id !== videoId));
    }
  }

  async function toggleWatched(videoId: string) {
    if (!student || syncingProgress) return;
    const nextWatched = !watchedIds.includes(videoId);
    if (!nextWatched) {
      autoCompletedRef.current.delete(videoId);
    }
    setWatchedIds((prev) => (nextWatched ? [...prev, videoId] : prev.filter((id) => id !== videoId)));
    setSyncingProgress(true);
    try {
      const res = await apiRequest<{ ok: true; xpAwarded?: number }>('/api/student/progress', 'POST', {
        videoId,
        watched: nextWatched,
      });
      if (nextWatched) {
        onMarkTheoryVideoWatched?.(videoId);
      }
      if (res?.xpAwarded && res.xpAwarded > 0) {
        setXpToast(`⚡ +${res.xpAwarded} XP Học Tập! Tiếp tục phát huy nhé!`);
        window.setTimeout(() => setXpToast(''), 3200);
      }
    } catch {
      setWatchedIds((prev) => (nextWatched ? prev.filter((id) => id !== videoId) : [...prev, videoId]));
    } finally {
      setSyncingProgress(false);
    }
  }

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
      setShowPassword(false);
      await loadStudentCatalog();
      window.dispatchEvent(new Event('sml-auth-changed'));
    } catch (err: any) {
      setSecret('');
      setLoginError(err.message || 'Đăng nhập thất bại.');
    } finally {
      setLoginLoading(false);
    }
  }

  function openCourseClassroom(courseId: string) {
    setSelectedCourseId(courseId);
    setSelectedChapterId('');
    const courseItems = rows.filter((r) => r.course_id === courseId);
    const resumeInCourse = lastVideoId ? courseItems.find((r) => r.video_id === lastVideoId) : null;
    const first = resumeInCourse || courseItems[0] || null;
    setCurrentVideo(first);
    if (first) {
      setExpandedChapters((prev) => ({ ...prev, [first.chapter_id]: true }));
    }
    setStudentView('classroom');
  }

  useEffect(() => {
    if (!initialVideoId || rows.length === 0) return;
    const target = rows.find((r) => r.video_id === initialVideoId);
    if (target) {
      setSelectedCourseId(target.course_id);
      setSelectedChapterId('');
      setCurrentVideo(target);
      setExpandedChapters((prev) => ({ ...prev, [target.chapter_id]: true }));
      setStudentView('classroom');
    }
    onConsumedInitialVideo?.();
  }, [initialVideoId, rows, onConsumedInitialVideo]);

  async function handleLogout() {
    await apiRequest('/api/student/logout', 'POST', {}).catch(() => {});
    setStudent(null);
    window.dispatchEvent(new Event('sml-auth-changed'));
    setRows([]);
    setEnrolledCourses([]);
    setStudentView('library');
    setCurrentVideo(null);
    setWatchedIds([]);
    autoCompletedRef.current.clear();
    setWatchPct(0);
    setAutoCompleteBanner('');
    setLastVideoId(null);
    setSelectedChapterId('');
    setTheaterMode(false);
  }

  const courses = useMemo(() => {
    const m = new Map<string, string>();
    for (const r of rows) {
      if (!m.has(r.course_id)) m.set(r.course_id, r.course_title);
    }
    return Array.from(m.entries()).map(([id, title]) => ({ id, title }));
  }, [rows]);

  const chaptersInCourse = useMemo(() => {
    const m = new Map<string, string>();
    for (const r of rows) {
      if (selectedCourseId && r.course_id !== selectedCourseId) continue;
      if (!m.has(r.chapter_id)) m.set(r.chapter_id, r.chapter_title);
    }
    return Array.from(m.entries()).map(([id, title]) => ({ id, title }));
  }, [rows, selectedCourseId]);

  const { chaptersTree, flatVideos } = useMemo(() => {
    const q = query.trim().toLocaleLowerCase('vi');
    const filtered = rows.filter((r) => {
      if (selectedCourseId && r.course_id !== selectedCourseId) return false;
      if (selectedChapterId && r.chapter_id !== selectedChapterId) return false;
      if (watchFilter === 'unwatched' && watchedIds.includes(r.video_id)) return false;
      if (!q) return true;
      return `${r.chapter_title} ${r.lesson_title} ${r.topic_title} ${r.video_title}`
        .toLocaleLowerCase('vi')
        .includes(q);
    });

    const chMap = new Map<string, { id: string; title: string; total: number; watched: number; lessons: Map<string, any> }>();
    for (const r of filtered) {
      if (!chMap.has(r.chapter_id)) {
        chMap.set(r.chapter_id, { id: r.chapter_id, title: r.chapter_title, total: 0, watched: 0, lessons: new Map() });
      }
      const ch = chMap.get(r.chapter_id)!;
      ch.total += 1;
      if (watchedIds.includes(r.video_id)) ch.watched += 1;
      if (!ch.lessons.has(r.lesson_id)) ch.lessons.set(r.lesson_id, { id: r.lesson_id, title: r.lesson_title, topics: new Map() });
      const ls = ch.lessons.get(r.lesson_id)!;
      if (!ls.topics.has(r.topic_id)) ls.topics.set(r.topic_id, { id: r.topic_id, title: r.topic_title, videos: [] });
      ls.topics.get(r.topic_id)!.videos.push(r);
    }

    const tree = Array.from(chMap.values()).map((ch) => ({
      id: ch.id,
      title: ch.title,
      total: ch.total,
      watched: ch.watched,
      pct: ch.total > 0 ? Math.round((ch.watched / ch.total) * 100) : 0,
      lessons: Array.from(ch.lessons.values()).map((ls: any) => ({
        id: ls.id,
        title: ls.title,
        topics: Array.from(ls.topics.values()),
      })),
    }));

    return { chaptersTree: tree, flatVideos: filtered };
  }, [rows, selectedCourseId, selectedChapterId, watchFilter, query, watchedIds]);

  const currentIdx = currentVideo ? flatVideos.findIndex((v) => v.video_id === currentVideo.video_id) : -1;
  const isCurrentYouTube = !!currentVideo && currentVideo.drive_file_id.startsWith('yt:');
  const currentYouTubeId = isCurrentYouTube ? currentVideo!.drive_file_id.slice(3) : '';
  const previewUrl = currentVideo
    ? isCurrentYouTube
      ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(currentYouTubeId)}?rel=0&modestbranding=1`
      : `https://drive.google.com/file/d/${encodeURIComponent(currentVideo.drive_file_id)}/preview`
    : '';
  const externalVideoUrl = currentVideo
    ? isCurrentYouTube
      ? `https://www.youtube.com/watch?v=${encodeURIComponent(currentYouTubeId)}`
      : `https://drive.google.com/file/d/${encodeURIComponent(currentVideo.drive_file_id)}/view`
    : '';

  useEffect(() => {
    const activeVideoId = currentVideo?.video_id || '';
    const clearPoll = () => {
      if (ytPollRef.current !== null) {
        window.clearInterval(ytPollRef.current);
        ytPollRef.current = null;
      }
    };
    const destroyPlayer = () => {
      clearPoll();
      if (ytPlayerRef.current) {
        try {
          ytPlayerRef.current.destroy();
        } catch {
          // ignore destroy error on detached iframe
        }
        ytPlayerRef.current = null;
      }
      if (ytHostRef.current) {
        ytHostRef.current.innerHTML = '';
      }
    };

    setWatchPct(0);
    setYtFallback(false);

    if (studentView !== 'classroom' || !isCurrentYouTube || !currentYouTubeId || !activeVideoId) {
      destroyPlayer();
      return;
    }

    let alive = true;

    loadYouTubeIframeApi().then((YT) => {
      if (!alive) return;
      if (!YT || !ytHostRef.current) {
        setYtFallback(true);
        return;
      }

      destroyPlayer();
      const mountEl = document.createElement('div');
      mountEl.className = 'h-full w-full';
      ytHostRef.current.appendChild(mountEl);

      const checkPlaybackProgress = (player: YTPlayerInstance | null) => {
        if (!player) return;
        try {
          const cur = typeof player.getCurrentTime === 'function' ? player.getCurrentTime() : 0;
          const dur = typeof player.getDuration === 'function' ? player.getDuration() : 0;
          if (dur > 0) {
            const pct = Math.min(100, Math.max(0, Math.round((cur / dur) * 100)));
            setWatchPct(pct);
            if (cur / dur >= 0.9) {
              clearPoll();
              markVideoAutoCompleted(activeVideoId);
            }
          }
        } catch {
          // ignore transient YT player read errors
        }
      };

      try {
        ytPlayerRef.current = new YT.Player(mountEl, {
          width: '100%',
          height: '100%',
          videoId: currentYouTubeId,
          playerVars: {
            rel: 0,
            modestbranding: 1,
            playsinline: 1,
            enablejsapi: 1,
            origin: window.location.origin,
          },
          events: {
            onStateChange: (event) => {
              if (!alive) return;
              const state = event.data;
              if (state === 0) {
                clearPoll();
                setWatchPct(100);
                markVideoAutoCompleted(activeVideoId);
              } else if (state === 1) {
                clearPoll();
                checkPlaybackProgress(ytPlayerRef.current || event.target);
                ytPollRef.current = window.setInterval(() => {
                  checkPlaybackProgress(ytPlayerRef.current || event.target);
                }, 2000);
              } else {
                clearPoll();
              }
            },
          },
        });
      } catch {
        destroyPlayer();
        setYtFallback(true);
      }
    });

    return () => {
      alive = false;
      destroyPlayer();
    };
  }, [studentView, isCurrentYouTube, currentYouTubeId, currentVideo?.video_id]);

  const courseRows = useMemo(
    () => (selectedCourseId ? rows.filter((r) => r.course_id === selectedCourseId) : rows),
    [rows, selectedCourseId]
  );
  const courseWatchedCount = useMemo(
    () => courseRows.filter((r) => watchedIds.includes(r.video_id)).length,
    [courseRows, watchedIds]
  );
  const coursePct = courseRows.length > 0 ? Math.round((courseWatchedCount / courseRows.length) * 100) : 0;
  const isCurrentWatched = currentVideo ? watchedIds.includes(currentVideo.video_id) : false;
  const resumeRow = lastVideoId ? rows.find((r) => r.video_id === lastVideoId) : null;
  const nextUnwatchedRow = useMemo(
    () => rows.find((r) => !watchedIds.includes(r.video_id)) || null,
    [rows, watchedIds]
  );
  const forceExpandAll = !!query.trim() || watchFilter === 'unwatched' || !!selectedChapterId;

  function handleResumeOrStart() {
    const target = resumeRow || nextUnwatchedRow;
    if (target) {
      setSelectedCourseId(target.course_id);
      setSelectedChapterId('');
      selectVideo(target);
      setStudentView('classroom');
      return;
    }
    if (enrolledCourses.length > 0) {
      openCourseClassroom(enrolledCourses[0].id);
    }
  }

  const filteredCourseCards = useMemo(() => {
    const cq = courseQuery.trim().toLocaleLowerCase('vi');
    const list = enrolledCourses.filter((c) => {
      const isAdv = c.id.startsWith('CRS_NC_') || c.title.toLocaleLowerCase('vi').includes('nâng cao');
      if (courseFilter === 'basic' && isAdv) return false;
      if (courseFilter === 'advanced' && !isAdv) return false;
      if (courseFilter === 'in_progress' && (c.watchedVideos === 0 || c.watchedVideos >= c.totalVideos)) return false;
      if (!cq) return true;
      return `${c.title} ${c.description || ''}`.toLocaleLowerCase('vi').includes(cq);
    });
    if (courseSort === 'progress') {
      return [...list].sort((a, b) => {
        const pa = a.totalVideos > 0 ? a.watchedVideos / a.totalVideos : 0;
        const pb = b.totalVideos > 0 ? b.watchedVideos / b.totalVideos : 0;
        return pb - pa;
      });
    }
    if (courseSort === 'title') {
      return [...list].sort((a, b) => a.title.localeCompare(b.title, 'vi'));
    }
    return list;
  }, [enrolledCourses, courseFilter, courseQuery, courseSort]);

  if (checking) {
    return (
      <div className="space-y-5 animate-pulse">
        <div className="h-20 rounded-2xl bg-slate-200/70 dark:bg-slate-800/70" />
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
          <div className="aspect-video rounded-2xl bg-slate-200/70 dark:bg-slate-800/70" />
          <div className="h-96 rounded-2xl bg-slate-200/70 dark:bg-slate-800/70" />
        </div>
      </div>
    );
  }

  if (!student) {
    return (
      <div className="relative mx-auto max-w-3xl py-4 sm:py-8">
        <LiquidMorphOrb size="md" className="absolute -right-8 -top-6 -z-10" />
        <Card className="nexus-glass zone-cyan overflow-hidden rounded-3xl">
          <div className="grid md:grid-cols-[1fr_1.15fr]">
            <div className="studio-header relative hidden flex-col justify-between overflow-hidden p-8 text-white md:flex">
              <div aria-hidden="true" className="math-grid-bg pointer-events-none absolute inset-0" />
              <div className="relative">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 text-teal-200 backdrop-blur-sm">
                  <GraduationCap className="h-6 w-6" />
                </div>
                <h2 className="mt-5 text-2xl font-bold leading-snug">
                  Chào mừng em đến với lớp Toán trực tuyến
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-teal-100/90">
                  Xem lại toàn bộ bài giảng lý thuyết theo từng chủ đề mọi lúc, tự động đồng bộ tiến độ giữa máy tính và điện thoại.
                </p>
              </div>
              <div className="relative rounded-xl border border-white/15 bg-white/10 p-4 text-center backdrop-blur-sm">
                <div className="text-lg font-semibold text-white">
                  <MathFormula tex="\Delta = b^2 - 4ac" />
                </div>
                <div className="mt-1 text-xs text-teal-200">Học chắc lý thuyết — Vững vàng làm bài</div>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <div className="mb-6 text-center md:text-left">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-600 ring-1 ring-teal-100 dark:bg-teal-950 dark:text-teal-300 dark:ring-teal-800 md:mx-0">
                  <KeyRound className="h-6 w-6" />
                </div>
                <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100">Đăng nhập Học sinh</h1>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  Nhập Mã học sinh (VD: HS001) và Mật khẩu do giáo viên cấp.
                </p>
              </div>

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
                  <Label htmlFor="stSecret">Mật khẩu</Label>
                  <div className="relative">
                    <Input
                      id="stSecret"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Nhập mật khẩu được cấp"
                      className="pr-10"
                      value={secret}
                      onChange={(e) => setSecret(e.target.value)}
                      required
                    />
                    <button
                      type="button"
                      aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                      onClick={() => setShowPassword((v) => !v)}
                      className="absolute right-2.5 top-2.5 rounded p-0.5 text-slate-400 hover:text-teal-700 dark:hover:text-teal-300"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>
                {loginError && (
                  <div role="alert" className="rounded-lg border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700 dark:border-rose-900/50 dark:bg-rose-950/50 dark:text-rose-300">
                    {loginError}
                  </div>
                )}
                <Button
                  type="submit"
                  className="nexus-glow-btn h-11 w-full rounded-full bg-primary font-extrabold text-primary-foreground hover:brightness-110"
                  disabled={loginLoading}
                >
                  {loginLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Đang xác thực...
                    </>
                  ) : (
                    'Vào lớp học'
                  )}
                </Button>
              </form>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6 overflow-x-clip">
      {xpToast && (
        <div className="fixed right-4 top-20 z-50 rounded-2xl border-2 border-amber-300 bg-gradient-to-r from-amber-400 to-yellow-300 px-4 py-2.5 text-xs font-black text-slate-950 shadow-xl sm:text-sm">
          {xpToast}
        </div>
      )}
      {autoCompleteBanner && (
        <div
          role="status"
          aria-live="polite"
          data-testid="auto-complete-toast"
          className="fixed right-4 top-20 z-50 flex max-w-md items-center gap-2.5 rounded-2xl border-2 border-emerald-300 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 px-4 py-3 text-xs font-black text-white shadow-[0_12px_32px_-6px_rgba(16,185,129,0.55)] sm:text-sm"
        >
          <span className="flex-1">{autoCompleteBanner}</span>
          <button
            type="button"
            aria-label="Đóng thông báo"
            onClick={() => setAutoCompleteBanner('')}
            className="rounded-full p-0.5 text-white/85 transition hover:bg-white/20 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
      {announcements.length > 0 && (
        <div className="space-y-2">
          {announcements.map((ann) => (
            <div
              key={ann.id}
              className={cn(
                'flex items-center gap-2.5 rounded-2xl border-2 px-4 py-2.5 text-xs font-extrabold shadow-sm sm:text-sm',
                ann.tone === 'amber'
                  ? 'border-amber-400 bg-amber-50 text-amber-950 dark:border-amber-500/70 dark:bg-amber-950/50 dark:text-amber-200'
                  : ann.tone === 'rose'
                    ? 'border-rose-400 bg-rose-50 text-rose-950 dark:border-rose-500/70 dark:bg-rose-950/50 dark:text-rose-200'
                    : ann.tone === 'indigo'
                      ? 'border-indigo-400 bg-indigo-50 text-indigo-950 dark:border-indigo-500/70 dark:bg-indigo-950/50 dark:text-indigo-200'
                      : 'border-teal-400 bg-teal-50 text-teal-950 dark:border-teal-500/70 dark:bg-teal-950/50 dark:text-teal-200'
              )}
            >
              <span className="rounded-lg bg-slate-900 px-2 py-0.5 text-[10px] font-black text-amber-300 dark:bg-amber-400 dark:text-slate-950">
                THÔNG BÁO CỦA THẦY
              </span>
              <span className="min-w-0 flex-1">{ann.content}</span>
            </div>
          ))}
        </div>
      )}
      <div className="editorial-card relative overflow-hidden bg-white p-4 dark:bg-slate-900 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            {studentView === 'classroom' && (
              <Button
                variant="outline"
                size="sm"
                className="shrink-0 rounded-xl border-slate-300 font-bold text-foreground hover:border-primary hover:text-primary dark:border-slate-700"
                onClick={() => setStudentView('library')}
              >
                <LayoutGrid className="mr-1.5 h-4 w-4" /> Tất cả lớp học
              </Button>
            )}
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
              <BookOpen className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 font-bold text-foreground dark:text-white">
                <span className="truncate">{student.full_name}</span>
                <Badge className="rounded-lg bg-slate-100 font-mono text-slate-800 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200">
                  {student.code}
                </Badge>
              </div>
              <div className="text-xs text-muted-foreground">
                Hạn học tập: {student.expires_at ? student.expires_at.slice(0, 10) : 'Không giới hạn'}
              </div>
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <Button
              size="sm"
              className="editorial-btn-primary rounded-xl font-bold"
              onClick={() => {
                setArenaChapterId(currentVideo?.chapter_id);
                setArenaOpen(true);
              }}
            >
              <Crown className="mr-1.5 h-4 w-4" /> Bảng Xếp Hạng &amp; Điểm XP
            </Button>
            <Button
              size="sm"
              className="btn-vibrant-sky relative rounded-xl font-bold"
              onClick={() => void openDmModal()}
            >
              <Mail className="mr-1.5 h-4 w-4" /> Tin nhắn riêng từ Thầy
              {dmUnreadCount > 0 && (
                <span className="ml-1.5 inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-rose-500 px-1.5 text-[10px] font-black text-white shadow-xs">
                  {dmUnreadCount}
                </span>
              )}
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="rounded-xl border-slate-300 font-bold text-foreground hover:border-primary hover:text-primary dark:border-slate-700"
              onClick={() => {
                setQaOpen(true);
                setQaFeedback('');
                loadMyQuestions().catch(() => {});
              }}
            >
              <MessageCircleQuestion className="mr-1.5 h-4 w-4 text-primary" /> Hỏi giáo viên
            </Button>
            {resumeRow && (studentView === 'library' || currentVideo?.video_id !== resumeRow.video_id) && (
              <Button
                variant="outline"
                size="sm"
                className="rounded-xl border-slate-300 font-bold text-foreground hover:border-primary hover:text-primary dark:border-slate-700"
                onClick={() => {
                  setSelectedCourseId(resumeRow.course_id);
                  setSelectedChapterId('');
                  selectVideo(resumeRow);
                  setStudentView('classroom');
                }}
              >
                <History className="mr-1.5 h-4 w-4 text-primary" /> Tiếp tục bài đang dở
              </Button>
            )}
            <Button
              variant="outline"
              size="sm"
              className="rounded-xl border-slate-300 hover:border-rose-400 hover:text-rose-600 dark:border-slate-700"
              onClick={handleLogout}
            >
              <LogOut className="mr-1.5 h-4 w-4" /> Đăng xuất
            </Button>
          </div>
        </div>

        {studentView === 'classroom' && courseRows.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-slate-200 pt-3.5 dark:border-slate-800">
            <VisionProgressRing
              percent={coursePct}
              size={58}
              strokeWidth={5}
              tone={coursePct === 100 ? 'emerald' : 'cyan'}
              label={`${coursePct}%`}
            />
            <div className="min-w-0 flex-1">
              <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="inline-flex items-center gap-1.5 font-extrabold text-foreground">
                  <span>Tiến độ khóa học đang xem</span>
                  {coursePct === 100 ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-extrabold text-emerald-700 ring-1 ring-emerald-500/30 dark:text-emerald-300">
                      <Trophy className="h-3 w-3" /> Hoàn thành 100%
                    </span>
                  ) : coursePct > 0 ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-primary/12 px-2 py-0.5 text-[10px] font-extrabold text-primary ring-1 ring-primary/25">
                      <Zap className="h-3 w-3" /> Đang tiến bộ
                    </span>
                  ) : null}
                </span>
                <span className="font-extrabold tabular-nums text-primary">
                  Đã học {courseWatchedCount}/{courseRows.length} bài &bull; {coursePct}%
                </span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                <div
                  className={cn(
                    'h-full rounded-full transition-all duration-300',
                    coursePct === 100 ? 'bg-emerald-500' : 'bg-primary'
                  )}
                  style={{ width: `${coursePct}%` }}
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* VIEW 1: EDITORIAL CONTRAST STUDIO — STUDENT HUB */}
      {studentView === 'library' && (() => {
        const totalAllVideos = enrolledCourses.reduce((sum, item) => sum + item.totalVideos, 0);
        const totalAllWatched = enrolledCourses.reduce((sum, item) => sum + item.watchedVideos, 0);
        const overallPct = totalAllVideos > 0 ? Math.round((totalAllWatched / totalAllVideos) * 100) : 0;
        const inProgressCount = enrolledCourses.filter(
          (item) => item.watchedVideos > 0 && item.watchedVideos < item.totalVideos
        ).length;
        const activeResumeTarget = resumeRow || nextUnwatchedRow;

        return (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24 }}
            className="space-y-6"
          >
            {/* VIBRANT CYAN-TEAL-SKY DAILY GOAL & CONTINUE BANNER */}
            <div className="relative overflow-hidden rounded-2xl border border-cyan-500/30 bg-gradient-to-r from-cyan-700 via-teal-700 to-sky-800 p-5 text-white shadow-lg dark:from-cyan-950 dark:via-teal-950 dark:to-sky-950 sm:p-6">
              <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                <div className="min-w-0 flex-1 space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-orange-500 to-rose-500 px-3 py-1 text-[11px] font-extrabold text-white shadow-sm">
                      🔥 Mục tiêu hôm nay: Xem 1 Video + Vượt 1 Ải 3D
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-400 px-2.5 py-0.5 text-[10px] font-black text-slate-950 shadow-xs">
                      ⚡ +10 XP / Video
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-sky-400/25 px-2.5 py-0.5 text-[10px] font-extrabold text-cyan-100 ring-1 ring-cyan-300/50">
                      💎 +5 Kim cương
                    </span>
                    {overallPct === 100 && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-slate-950">
                        <Trophy className="h-3 w-3" /> Chinh phục toàn tập
                      </span>
                    )}
                  </div>

                  <div>
                    <h2 className="font-display text-lg font-extrabold tracking-tight text-white sm:text-2xl">
                      Chào mừng trở lại, <span className="text-amber-300">{student.full_name}</span>!
                    </h2>
                    <p className="mt-1 truncate text-xs text-cyan-50/95 sm:text-sm">
                      {activeResumeTarget
                        ? `Sẵn sàng tiếp nối: ${activeResumeTarget.video_title}`
                        : 'Chọn một lớp học bên dưới hoặc bước vào Đấu trường 3D RPG để rèn luyện ngay!'}
                    </p>
                  </div>

                  <div className="max-w-xl space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-extrabold text-white">
                        Đã chinh phục {totalAllWatched}/{totalAllVideos} bài &bull; {overallPct}%
                      </span>
                      <span className="font-semibold text-cyan-100">
                        {totalAllVideos > totalAllWatched
                          ? `Còn ${totalAllVideos - totalAllWatched} bài để hoàn thành`
                          : 'Phong độ đỉnh cao!'}
                      </span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-950/40 ring-1 ring-white/25">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-amber-300 via-emerald-300 to-cyan-200 transition-all duration-500"
                        style={{ width: `${overallPct}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2.5 sm:flex-nowrap lg:flex-col lg:items-stretch xl:flex-row">
                  <Button
                    type="button"
                    size="sm"
                    disabled={!activeResumeTarget && enrolledCourses.length === 0}
                    onClick={handleResumeOrStart}
                    className="h-11 flex-1 rounded-xl bg-white px-5 text-xs font-extrabold text-slate-950 shadow-md transition hover:-translate-y-0.5 hover:bg-slate-100 sm:flex-none sm:text-sm"
                  >
                    ▶ Tiếp tục bài đang học
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    onClick={handleGoGame3D}
                    className="btn-vibrant-amber h-11 flex-1 rounded-xl px-5 text-xs font-extrabold sm:flex-none sm:text-sm"
                  >
                    ⚔️ Vào Đấu trường 3D RPG
                  </Button>
                </div>
              </div>
            </div>

            <div className="grid items-start gap-6 lg:grid-cols-12">
            {/* LEFT MAIN COLUMN (8/12): FILTER + VIBRANT 4-GRADE COURSE CARDS */}
            <div className="min-w-0 space-y-5 lg:col-span-8">
              {/* VIBRANT FILTER & SEARCH BAR */}
              <div className="editorial-card flex flex-wrap items-center justify-between gap-3 border-cyan-200 bg-white p-3 dark:border-cyan-800/70 dark:bg-slate-900 sm:p-4">
                <div className="no-scrollbar flex w-full flex-nowrap items-center gap-1.5 overflow-x-auto pb-0.5 sm:w-auto sm:flex-wrap sm:pb-0">
                  {(
                    [
                      { id: 'all', label: `Tất cả lớp của em (${enrolledCourses.length})` },
                      { id: 'basic', label: 'Cơ bản (KNTT)' },
                      { id: 'advanced', label: 'Nâng cao' },
                      { id: 'in_progress', label: 'Đang học dở' },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setCourseFilter(tab.id)}
                      className={cn(
                        'shrink-0 rounded-xl px-3.5 py-1.5 text-xs transition-all',
                        courseFilter === tab.id
                          ? 'bg-gradient-to-r from-cyan-600 to-emerald-600 font-bold text-white shadow-md shadow-teal-500/20'
                          : 'bg-slate-100 font-semibold text-slate-700 hover:bg-cyan-50 hover:text-cyan-900 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                      )}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
                  <div className="relative min-w-0 flex-1 sm:flex-none">
                    <Search className="absolute left-2.5 top-2 h-4 w-4 text-muted-foreground" />
                    <Input
                      className="h-8 w-full rounded-xl bg-slate-50 pl-8 text-xs dark:bg-slate-800 sm:w-48"
                      placeholder="Tìm lớp học..."
                      value={courseQuery}
                      onChange={(e) => setCourseQuery(e.target.value)}
                    />
                  </div>
                  <div className="flex items-center gap-1 text-xs">
                    <ArrowUpDown className="h-3.5 w-3.5 text-muted-foreground" />
                    <select
                      className="h-8 rounded-xl border border-slate-300 bg-slate-50 px-2.5 text-xs font-semibold text-foreground dark:border-slate-700 dark:bg-slate-800"
                      value={courseSort}
                      onChange={(e) => setCourseSort(e.target.value as any)}
                    >
                      <option value="default">Mặc định</option>
                      <option value="progress">Tiến độ cao nhất</option>
                      <option value="title">Tên lớp A–Z</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* 4-GRADE VIBRANT COURSE CARDS */}
              {filteredCourseCards.length === 0 ? (
                <div className="editorial-card bg-white py-14 text-center dark:bg-slate-900">
                  <FolderOpen className="mx-auto mb-2.5 h-10 w-10 text-primary/60" />
                  <p className="text-sm font-semibold text-muted-foreground">
                    {enrolledCourses.length === 0
                      ? 'Tài khoản của em chưa được giáo viên cấp lớp học nào. Vui lòng liên hệ thầy nhé!'
                      : 'Không tìm thấy lớp học phù hợp.'}
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredCourseCards.map((c) => {
                    const isCustomImg = /^https?:\/\//i.test(c.cover_theme || '');
                    const isAdv =
                      c.id.startsWith('CRS_NC_') || c.title.toLocaleLowerCase('vi').includes('nâng cao');
                    const themeKey = isCustomImg
                      ? 'teal'
                      : COVER_STYLES[c.cover_theme]
                      ? c.cover_theme
                      : isAdv
                      ? 'amber'
                      : 'teal';
                    const theme = COVER_STYLES[themeKey];
                    const gradeInfo = getGradeInfo(c, isAdv);
                    const gradeVibrant =
                      (gradeInfo.grade && GRADE_VIBRANT_THEME[gradeInfo.grade]) || {
                        cover: theme.grad,
                        border: 'border-cyan-300 dark:border-cyan-700/80',
                        bar: 'from-cyan-500 to-teal-600',
                        btn: 'btn-vibrant-sky',
                      };
                    const formulaTex = gradeInfo.tex || theme.tex;
                    const subtitleTag = gradeInfo.tag || theme.tag;
                    const pct = c.totalVideos > 0 ? Math.round((c.watchedVideos / c.totalVideos) * 100) : 0;

                    return (
                      <div
                        key={c.id}
                        onClick={() => openCourseClassroom(c.id)}
                        className={cn(
                          'editorial-card group flex cursor-pointer flex-col gap-4 overflow-hidden bg-white p-4 dark:bg-slate-900 sm:flex-row sm:items-center sm:gap-5 sm:p-5',
                          gradeVibrant.border
                        )}
                      >
                        {/* Left Visual Formula Cover (Vibrant 4-Grade Gradient) */}
                        <div
                          className={cn(
                            'relative flex h-28 w-full shrink-0 flex-col justify-between overflow-hidden rounded-xl bg-gradient-to-br p-3.5 text-white shadow-md sm:h-28 sm:w-44',
                            gradeVibrant.cover
                          )}
                        >
                          {isCustomImg ? (
                            <img
                              src={c.cover_theme}
                              alt={c.title}
                              className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                          ) : (
                            <>
                              <div aria-hidden="true" className="math-grid-bg pointer-events-none absolute inset-0 opacity-35" />
                              <GradeGeometrySvg grade={gradeInfo.grade} />
                              <div className="relative flex items-center justify-between gap-1">
                                <span className="rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-extrabold backdrop-blur-xs">
                                  {gradeInfo.badge}
                                </span>
                                {pct === 100 && (
                                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-400 text-slate-950 shadow-xs">
                                    <CheckCircle2 className="h-3.5 w-3.5" />
                                  </span>
                                )}
                              </div>
                              <div className="relative text-center text-sm font-bold tracking-tight drop-shadow-xs">
                                <MathFormula tex={formulaTex} />
                              </div>
                              <div className="relative truncate text-[10px] font-medium text-white/90">
                                {subtitleTag}
                              </div>
                            </>
                          )}
                        </div>

                        {/* Center Course Details */}
                        <div className="min-w-0 flex-1 space-y-2">
                          <div className="flex flex-wrap items-center gap-1.5">
                            {isAdv && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-amber-400 to-yellow-500 px-2.5 py-0.5 text-[10px] font-extrabold text-slate-950 shadow-xs">
                                ★ Nâng cao
                              </span>
                            )}
                            <span className="rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 text-[10px] font-extrabold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                              {c.totalVideos} video bài giảng
                            </span>
                            {pct === 100 ? (
                              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-extrabold text-emerald-700 ring-1 ring-emerald-500/35 dark:text-emerald-300">
                                <Trophy className="h-3 w-3" /> Hoàn thành 100%
                              </span>
                            ) : pct > 0 ? (
                              <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2.5 py-0.5 text-[10px] font-extrabold text-amber-800 ring-1 ring-amber-500/35 dark:text-amber-300">
                                <Zap className="h-3 w-3" /> Đang học &bull; {pct}%
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-0.5 text-[10px] font-extrabold text-primary ring-1 ring-primary/25">
                                <Sparkles className="h-3 w-3" /> Sẵn sàng học
                              </span>
                            )}
                          </div>
                          <h2 className="font-display text-base font-extrabold tracking-tight text-foreground transition-colors group-hover:text-primary dark:text-white sm:text-lg">
                            {c.title}
                          </h2>
                          <p className="line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                            {c.description ||
                              (isAdv
                                ? 'Chuyên đề toán học chuyên sâu theo từng dạng bài.'
                                : 'Video lý thuyết + Infographic bám sát chương trình sách giáo khoa.')}
                          </p>
                          <div className="space-y-1 pt-0.5">
                            <div className="flex items-center justify-between gap-2 text-[11px]">
                              <span className="font-extrabold tabular-nums text-foreground dark:text-slate-200">
                                Đã học {c.watchedVideos}/{c.totalVideos} bài &bull; {pct}%
                              </span>
                              <span className="font-semibold text-muted-foreground">
                                {pct === 100 ? 'Xuất sắc!' : c.totalVideos - c.watchedVideos > 0 ? `Còn ${c.totalVideos - c.watchedVideos} bài` : ''}
                              </span>
                            </div>
                            <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                              <div
                                className={cn(
                                  'h-full rounded-full bg-gradient-to-r transition-all duration-300',
                                  pct === 100 ? 'from-emerald-500 to-teal-500' : gradeVibrant.bar
                                )}
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                          </div>
                        </div>

                        {/* Right Progress Ring + Matched Grade Vibrant CTA */}
                        <div className="flex shrink-0 items-center justify-between gap-3 border-t border-slate-200 pt-3 dark:border-slate-800 sm:flex-col sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0">
                          <VisionProgressRing
                            percent={pct}
                            size={56}
                            strokeWidth={5}
                            tone={pct === 100 ? 'emerald' : isAdv ? 'amber' : 'cyan'}
                            label={`${pct}%`}
                          />
                          <Button
                            size="sm"
                            className={cn(
                              'h-9 rounded-xl px-4 text-xs font-extrabold transition group-hover:translate-x-0.5',
                              gradeVibrant.btn
                            )}
                          >
                            {pct === 100 ? 'Ôn lại ngay →' : pct > 0 ? 'Học tiếp →' : 'Vào học ngay →'}
                          </Button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* RIGHT STICKY COLUMN (4/12): CRISP EDITORIAL CONTROL PANEL */}
            <aside className="space-y-5 lg:sticky lg:top-20 lg:col-span-4">
              <div className="editorial-card bg-white p-5 dark:bg-slate-900 sm:p-6">
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-primary">
                  Bảng Điều Khiển Học Tập
                </div>
                <div className="mt-4 flex items-center gap-4">
                  <VisionProgressRing
                    percent={overallPct}
                    size={84}
                    strokeWidth={7}
                    tone={overallPct >= 80 ? 'emerald' : 'cyan'}
                    label={`${overallPct}%`}
                    sublabel="Tổng tiến độ"
                  />
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="font-display text-base font-extrabold text-foreground dark:text-white">
                      {overallPct === 0
                        ? 'Bắt đầu bài đầu tiên!'
                        : overallPct >= 80
                          ? 'Phong độ tuyệt vời!'
                          : 'Tiếp tục giữ nhịp nhé!'}
                    </div>
                    <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      Mỗi video xem xong tự động cộng <strong>+10 XP</strong> &amp; <strong>+5 💎</strong> vào hồ sơ học sinh.
                    </p>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-2.5 dark:border-slate-700 dark:bg-slate-800/70">
                    <div className="font-display text-lg font-extrabold text-foreground dark:text-white">
                      {enrolledCourses.length}
                    </div>
                    <div className="text-[10px] font-bold text-muted-foreground">Lớp mở</div>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-2.5 dark:border-slate-700 dark:bg-slate-800/70">
                    <div className="font-display text-lg font-extrabold text-emerald-600 dark:text-emerald-400">
                      {totalAllWatched}
                    </div>
                    <div className="text-[10px] font-bold text-muted-foreground">Đã xem</div>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-2.5 dark:border-slate-700 dark:bg-slate-800/70">
                    <div className="font-display text-lg font-extrabold text-amber-600 dark:text-amber-400">
                      {inProgressCount}
                    </div>
                    <div className="text-[10px] font-bold text-muted-foreground">Đang học</div>
                  </div>
                </div>
              </div>

              <div className="editorial-card space-y-3 bg-white p-5 dark:bg-slate-900">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-primary">
                  <Sparkles className="h-4 w-4" />
                  <span>Tiện ích nhanh cho em</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setArenaChapterId(currentVideo?.chapter_id);
                    setArenaOpen(true);
                  }}
                  className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-left text-xs font-extrabold text-foreground transition hover:-translate-y-0.5 hover:border-primary hover:bg-white dark:border-slate-700 dark:bg-slate-800/70 dark:text-white dark:hover:border-primary"
                >
                  <span className="flex items-center gap-2.5">
                    <Crown className="h-4 w-4 text-amber-500" />
                    Xem Bảng Xếp Hạng &amp; XP
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" />
                </button>
                <button
                  type="button"
                  onClick={() => void openDmModal()}
                  className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-left text-xs font-extrabold text-foreground transition hover:-translate-y-0.5 hover:border-primary hover:bg-white dark:border-slate-700 dark:bg-slate-800/70 dark:text-white dark:hover:border-primary"
                >
                  <span className="flex items-center gap-2.5">
                    <Mail className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                    Tin nhắn riêng từ Thầy Tùng
                    {dmUnreadCount > 0 && (
                      <span className="rounded-full bg-rose-500 px-1.5 py-0.5 text-[10px] font-black text-white">
                        {dmUnreadCount} mới
                      </span>
                    )}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setQaOpen(true);
                    setQaFeedback('');
                    loadMyQuestions().catch(() => {});
                  }}
                  className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-left text-xs font-extrabold text-foreground transition hover:-translate-y-0.5 hover:border-primary hover:bg-white dark:border-slate-700 dark:bg-slate-800/70 dark:text-white dark:hover:border-primary"
                >
                  <span className="flex items-center gap-2.5">
                    <MessageCircleQuestion className="h-4 w-4 text-primary" />
                    Gửi câu hỏi riêng cho Thầy Tùng
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" />
                </button>
              </div>
            </aside>
            </div>
          </motion.div>
        );
      })()}

      {remediationContext && (
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-violet-400/40 bg-gradient-to-r from-violet-700 via-purple-700 to-fuchsia-700 px-5 py-3.5 text-white shadow-lg dark:from-violet-950 dark:via-purple-950 dark:to-fuchsia-950 sm:px-6">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-amber-300 shadow-xs ring-1 ring-white/25">
              <Brain className="h-5 w-5" />
            </span>
            <div className="min-w-0 text-xs">
              <div className="font-extrabold text-white">
                Đang ôn lỗ hổng Lý thuyết: {remediationContext.lessonTitle}
              </div>
              <div className="truncate text-[11px] font-medium text-violet-100">
                {remediationContext.chapterTitle} • Xem xong bấm nút bên phải để quay về đúng danh sách Video cần xem tiếp!
              </div>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {onBackToTheoryLab && (
              <Button
                size="sm"
                className="h-9 rounded-xl bg-white px-4 text-xs font-extrabold text-violet-900 shadow-sm hover:bg-violet-50"
                onClick={onBackToTheoryLab}
              >
                <ArrowLeft className="mr-1.5 h-3.5 w-3.5" /> Quay lại danh sách Video Chẩn đoán
              </Button>
            )}
            {onDismissRemediation && (
              <button
                type="button"
                onClick={onDismissRemediation}
                aria-label="Đóng thanh nhắc ôn tập"
                className="rounded-full p-1.5 text-violet-100 transition hover:bg-white/15 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      )}

      {studentView === 'classroom' && (
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className={cn(
          'grid items-start gap-5',
          theaterMode
            ? 'grid-cols-1'
            : rightTab === 'infographic'
              ? 'lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1.15fr)]'
              : 'lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]'
        )}
      >
        <Card className="editorial-card overflow-hidden bg-white dark:bg-slate-900">
          {/* Editorial Contrast Video Zone Header */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-4 py-2.5 dark:border-slate-700 dark:bg-slate-800/70">
            <div className="flex min-w-0 items-center gap-2">
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-primary px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-primary-foreground">
                <PlayCircle className="h-3 w-3" /> Video 16:9
              </span>
              {currentVideo && (
                <span className="truncate text-xs font-bold text-foreground dark:text-slate-100">
                  {currentVideo.chapter_title}
                </span>
              )}
            </div>
            {currentVideo && (
              <span
                className={cn(
                  'inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-extrabold ring-1',
                  isCurrentWatched
                    ? 'bg-emerald-500/15 text-emerald-700 ring-emerald-500/40 dark:bg-emerald-500/20 dark:text-emerald-300'
                    : 'bg-white text-slate-700 ring-slate-300 dark:bg-slate-900 dark:text-slate-200 dark:ring-slate-600'
                )}
              >
                {isCurrentWatched ? (
                  <>
                    <CheckCircle2 className="h-3 w-3" /> Đã hoàn thành
                  </>
                ) : (
                  <>
                    <Circle className="h-3 w-3" /> Đang học
                  </>
                )}
              </span>
            )}
          </div>

          <div className="relative aspect-video w-full bg-slate-950">
            {currentVideo ? (
              isCurrentYouTube && currentYouTubeId && !ytFallback ? (
                <div
                  ref={ytHostRef}
                  data-testid="youtube-player-host"
                  aria-label={currentVideo.video_title}
                  className="h-full w-full"
                />
              ) : (
                <iframe
                  src={previewUrl}
                  title={currentVideo.video_title}
                  className="h-full w-full border-0"
                  allow="autoplay; fullscreen"
                  allowFullScreen
                />
              )
            ) : (
              <div className="flex h-full flex-col items-center justify-center p-6 text-center text-slate-300">
                <PlayCircle className="mb-2 h-12 w-12 text-teal-300" />
                <p className="text-sm">Chọn một video ở danh mục bên cạnh để bắt đầu học.</p>
              </div>
            )}
          </div>

          {autoCompleteBanner && (
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-emerald-400/60 bg-gradient-to-r from-emerald-500/20 via-teal-500/15 to-amber-400/20 px-4 py-2.5 text-xs font-extrabold text-emerald-900 dark:text-emerald-200">
              <span>{autoCompleteBanner}</span>
              <div className="flex items-center gap-2">
                {remediationContext && onBackToTheoryLab && (
                  <button
                    type="button"
                    onClick={onBackToTheoryLab}
                    className="btn-vibrant-violet inline-flex items-center gap-1.5 rounded-lg px-3 py-1 text-[11px] font-extrabold"
                  >
                    <ArrowLeft className="h-3 w-3" /> Quay lại xem Video tiếp theo
                  </button>
                )}
                <button
                  type="button"
                  aria-label="Ẩn thông báo hoàn thành"
                  onClick={() => setAutoCompleteBanner('')}
                  className="rounded-full p-0.5 opacity-75 hover:opacity-100"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* Unified Editorial Control Bar directly under video */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 border-y border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-700 dark:bg-slate-800/60">
            <div className="flex items-center gap-1.5">
              <Button
                variant="outline"
                size="sm"
                className="h-9 rounded-xl px-3.5 text-xs font-bold"
                disabled={currentIdx <= 0}
                onClick={() => currentIdx > 0 && selectVideo(flatVideos[currentIdx - 1])}
              >
                <ChevronLeft className="mr-1 h-3.5 w-3.5" /> Trước
              </Button>
              <span className="rounded-xl border border-slate-200 bg-white px-2.5 py-1 text-xs font-extrabold tabular-nums text-foreground dark:border-slate-700 dark:bg-slate-900">
                {currentIdx >= 0 ? `${currentIdx + 1} / ${flatVideos.length}` : '0 / 0'}
              </span>
              <Button
                size="sm"
                className="editorial-btn-primary h-9 rounded-xl px-4 text-xs font-extrabold"
                disabled={currentIdx === -1 || currentIdx >= flatVideos.length - 1}
                onClick={() =>
                  currentIdx >= 0 && currentIdx < flatVideos.length - 1 && selectVideo(flatVideos[currentIdx + 1])
                }
              >
                Bài tiếp <ChevronRight className="ml-1 h-3.5 w-3.5" />
              </Button>
            </div>

            {currentVideo && (
              <div className="flex flex-wrap items-center gap-1.5">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={likeBusy}
                  className={cn(
                    'h-9 rounded-full px-3 text-xs font-bold tabular-nums',
                    likedByMe
                      ? 'border-rose-300 bg-rose-50 text-rose-700 hover:bg-rose-100 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-200'
                      : 'border-border bg-card text-foreground hover:border-rose-300 hover:text-rose-600'
                  )}
                  onClick={handleToggleLike}
                >
                  <Heart className={cn('mr-1 h-3.5 w-3.5', likedByMe ? 'fill-rose-500 text-rose-500' : '')} />
                  {likeCount > 0 ? likeCount : 'Thích'}
                </Button>
                {isCurrentWatched ? (
                  <span
                    data-testid="video-auto-status-pill"
                    className="inline-flex h-9 items-center gap-1.5 rounded-full border border-emerald-400/75 bg-emerald-500/15 px-3.5 text-xs font-extrabold text-emerald-800 dark:border-emerald-600/70 dark:bg-emerald-500/20 dark:text-emerald-200"
                  >
                    ✓ Đã hoàn thành (Tự động ghi nhận)
                  </span>
                ) : isCurrentYouTube && !ytFallback ? (
                  <span
                    data-testid="video-auto-status-pill"
                    className="inline-flex h-9 items-center gap-1.5 rounded-full border border-sky-300/80 bg-sky-500/10 px-3.5 text-xs font-extrabold tabular-nums text-sky-800 dark:border-cyan-500/40 dark:bg-cyan-500/15 dark:text-cyan-200"
                  >
                    🔄 Tự động đánh dấu khi xem hết ({watchPct}%)
                  </span>
                ) : null}
                <Button
                  variant="outline"
                  size="sm"
                  disabled={syncingProgress}
                  className={cn(
                    'h-9 rounded-full px-3 text-xs font-bold',
                    isCurrentWatched
                      ? 'border-emerald-300/70 bg-card text-emerald-700 hover:bg-emerald-50 dark:border-emerald-800 dark:text-emerald-300'
                      : isCurrentYouTube && !ytFallback
                        ? 'border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-primary'
                        : 'border-primary/40 bg-primary/10 font-extrabold text-primary hover:bg-primary/15'
                  )}
                  onClick={() => toggleWatched(currentVideo.video_id)}
                >
                  {isCurrentWatched ? (
                    <>
                      <CheckCircle2 className="mr-1 h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" /> Đã xem (+10 XP • +5 💎)
                    </>
                  ) : (
                    <>
                      <Circle className="mr-1 h-3.5 w-3.5" /> Đánh dấu đã xem (+10 XP)
                    </>
                  )}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="hidden h-9 rounded-full px-3 text-xs font-bold lg:inline-flex"
                  onClick={() => setTheaterMode((v) => !v)}
                >
                  {theaterMode ? (
                    <>
                      <Minimize2 className="mr-1 h-3.5 w-3.5" /> Thu gọn
                    </>
                  ) : (
                    <>
                      <Maximize2 className="mr-1 h-3.5 w-3.5" /> Rạp chiếu
                    </>
                  )}
                </Button>
                {infographics.some((inf) => inf.lesson_id === currentVideo.lesson_id) && (
                  <Button
                    variant="outline"
                    size="sm"
                    className={cn(
                      'h-9 rounded-full px-3 text-xs font-extrabold',
                      rightTab === 'infographic' && !theaterMode
                        ? 'border-amber-400 bg-amber-500/15 text-amber-800 dark:border-amber-700 dark:text-amber-200'
                        : 'border-amber-300/70 bg-card text-amber-700 hover:bg-amber-50 dark:border-amber-800 dark:text-amber-300'
                    )}
                    onClick={() => {
                      setTheaterMode(false);
                      setRightTab((t) => (t === 'infographic' ? 'catalog' : 'infographic'));
                    }}
                  >
                    <ImageIcon className="mr-1 h-3.5 w-3.5" /> Infographic
                  </Button>
                )}
                {flashcards.some((fc) => fc.chapter_id === currentVideo.chapter_id) && (
                  <>
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-9 rounded-full border-teal-300/80 bg-teal-500/10 px-3 text-xs font-extrabold text-teal-800 hover:bg-teal-500/20 dark:border-teal-800 dark:text-teal-200"
                      onClick={() => setGameChapter({ id: currentVideo.chapter_id, title: currentVideo.chapter_title })}
                    >
                      <Sparkles className="mr-1 h-3.5 w-3.5 text-amber-500" /> Ôn tập &amp; Trò chơi Chương
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-9 rounded-full border-amber-300/80 bg-amber-500/10 px-3 text-xs font-extrabold text-amber-800 hover:bg-amber-500/20 dark:border-amber-700 dark:text-amber-200"
                      onClick={() => {
                        setArenaChapterId(currentVideo.chapter_id);
                        setArenaOpen(true);
                      }}
                    >
                      <Crown className="mr-1 h-3.5 w-3.5 text-amber-500" /> Bài Tính Điểm XP
                    </Button>
                  </>
                )}
                <a
                  href={externalVideoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="outline" size="sm" className="h-9 rounded-full px-3 text-xs font-bold text-primary">
                    {isCurrentYouTube ? 'Mở YouTube' : 'Mở Drive'} <ExternalLink className="ml-1 h-3 w-3" />
                  </Button>
                </a>
              </div>
            )}
          </div>

          <CardContent className="p-5 sm:p-6">
            {currentVideo ? (
              <>
                <div className="inline-flex flex-wrap items-center gap-1 rounded-full bg-muted/80 px-3 py-1 text-[11px] font-semibold text-muted-foreground">
                  <span>{currentVideo.course_title}</span>
                  <span className="opacity-50">&rsaquo;</span>
                  {currentVideo.course_id.startsWith('CRS_NC_') ||
                  /nâng cao|vào 10|ôn thi/i.test(currentVideo.course_title) ? (
                    chaptersInCourse.length > 1 && currentVideo.chapter_title ? (
                      <>
                        <span>{currentVideo.chapter_title}</span>
                        <span className="opacity-50">&rsaquo;</span>
                      </>
                    ) : null
                  ) : (
                    <>
                      <span>{currentVideo.chapter_title}</span>
                      <span className="opacity-50">&rsaquo;</span>
                      <span>{currentVideo.lesson_title}</span>
                      <span className="opacity-50">&rsaquo;</span>
                    </>
                  )}
                  <span className="font-extrabold text-primary">{currentVideo.topic_title}</span>
                </div>
                <h1 className="font-display mt-2.5 text-xl font-extrabold tracking-tight text-foreground sm:text-2xl">
                  {currentVideo.video_title}
                </h1>

                {/* Compact Editorial Quick Action Strip */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3.5 rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-3 dark:border-slate-700 dark:bg-slate-800/60 sm:px-5">
                  <div className="flex min-w-0 flex-1 items-center gap-2.5">
                    <span
                      className={cn(
                        'flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-white shadow-xs',
                        isCurrentWatched ? 'bg-emerald-600' : 'bg-primary'
                      )}
                    >
                      <Zap className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs font-extrabold text-foreground dark:text-white">
                        {isCurrentWatched
                          ? 'Đã xong video! Luyện tập ngay để chốt kiến thức'
                          : 'Bước tiếp theo sau khi xem bài giảng'}
                      </div>
                      <div className="truncate text-[11px] font-medium text-muted-foreground">
                        Chuyển nhanh sang Phòng Lý thuyết hoặc Đấu trường Game 3D
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Button
                      type="button"
                      size="sm"
                      onClick={handleGoTheoryLab}
                      className="editorial-btn-primary h-8 rounded-xl px-3.5 text-xs font-extrabold"
                    >
                      <Brain className="mr-1.5 h-3.5 w-3.5" /> Luyện Lý thuyết
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={handleGoGame3D}
                      className="h-8 rounded-xl border-slate-300 bg-white px-3.5 text-xs font-extrabold text-foreground hover:border-primary hover:text-primary dark:border-slate-600 dark:bg-slate-900 dark:text-white"
                    >
                      <Gamepad2 className="mr-1.5 h-3.5 w-3.5 text-primary" /> Đấu trường Game 3D
                    </Button>
                    {flashcards.some((fc) => fc.chapter_id === currentVideo.chapter_id) && (
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setTheaterMode(false);
                          setRightTab('flashcards');
                        }}
                        className="h-8 rounded-xl border-slate-300 bg-white px-3 text-xs font-extrabold text-foreground hover:border-primary hover:text-primary dark:border-slate-600 dark:bg-slate-900 dark:text-white"
                      >
                        <Layers className="mr-1 h-3.5 w-3.5 text-primary" /> Thẻ lật 3D
                      </Button>
                    )}
                  </div>
                </div>
              </>
            ) : (
              <p className="text-sm text-muted-foreground">Chưa có video được chọn.</p>
            )}
          </CardContent>

          {/* Comments Section directly under the video info */}
          {currentVideo && (
            <div className="border-t-2 border-slate-200/90 bg-muted/45 p-5 sm:p-6 dark:border-slate-800/90">
              <div className="mb-3 flex items-center gap-2 font-display text-sm font-extrabold text-foreground">
                <MessageSquare className="h-4 w-4 text-primary" />
                Bình luận của lớp ({comments.length})
              </div>
              <form onSubmit={handleSendComment} className="mb-4 flex gap-2">
                <Input
                  className="rounded-full bg-card px-4"
                  placeholder="Viết bình luận hoặc nhận xét về bài giảng..."
                  value={commentInput}
                  onChange={(e) => setCommentInput(e.target.value)}
                  maxLength={500}
                />
                <Button
                  type="submit"
                  size="sm"
                  className="nexus-glow-btn h-9 shrink-0 rounded-full bg-primary px-5 text-xs font-extrabold text-primary-foreground hover:brightness-110"
                  disabled={commentBusy || !commentInput.trim()}
                >
                  <Send className="mr-1 h-3.5 w-3.5" /> Gửi
                </Button>
              </form>
              {comments.length === 0 ? (
                <p className="text-xs text-slate-400">Chưa có bình luận nào. Hãy là người đầu tiên chia sẻ!</p>
              ) : (
                <div className="max-h-60 space-y-2.5 overflow-y-auto pr-1">
                  {comments.map((cm) => (
                    <div
                      key={cm.id}
                      className={cn(
                        'rounded-xl border p-3 text-sm',
                        cm.author_role === 'admin'
                          ? 'border-teal-200 bg-teal-50/60 dark:border-teal-800 dark:bg-teal-950/40'
                          : 'border-[#DCE7E5] bg-[#F4F7F6]/60 dark:border-[#163838] dark:bg-[#071314]/60'
                      )}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <div className="flex items-center gap-1.5 font-semibold text-slate-900 dark:text-slate-100">
                          <span>{cm.author_name}</span>
                          {cm.author_role === 'admin' ? (
                            <Badge className="bg-teal-600 text-[10px] text-white hover:bg-teal-600">Giáo viên</Badge>
                          ) : cm.author_code ? (
                            <span className="font-mono text-[10px] text-slate-400">{cm.author_code}</span>
                          ) : null}
                        </div>
                        <span className="text-[11px] text-slate-400">{(cm.created_at || '').slice(0, 16).replace('T', ' ')}</span>
                      </div>
                      <p className="mt-1 whitespace-pre-wrap break-words text-sm text-slate-700 dark:text-slate-200">
                        {cm.content}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </Card>

        <Card className="editorial-card overflow-hidden bg-white dark:bg-slate-900 lg:sticky lg:top-20">
          {(() => {
            const lessonInfs = currentVideo
              ? infographics.filter((inf) => inf.lesson_id === currentVideo.lesson_id)
              : [];
            const activeInf =
              lessonInfs.length > 0
                ? lessonInfs[Math.min(activeInfographicIdx, lessonInfs.length - 1)]
                : null;
            const chapterCards = currentVideo
              ? flashcards.filter((fc) => fc.chapter_id === currentVideo.chapter_id)
              : [];
            const safeCardIdx = chapterCards.length > 0 ? Math.min(activeFlashcardIdx, chapterCards.length - 1) : 0;
            const activeCard = chapterCards.length > 0 ? chapterCards[safeCardIdx] : null;
            const chapterRowsAll = currentVideo
              ? rows.filter((r) => r.chapter_id === currentVideo.chapter_id)
              : [];
            const chapterWatchedAll = chapterRowsAll.filter((r) => watchedIds.includes(r.video_id)).length;
            const chapterPctAll =
              chapterRowsAll.length > 0 ? Math.round((chapterWatchedAll / chapterRowsAll.length) * 100) : 0;

            return (
              <>
                <CardHeader className="border-b border-slate-200 bg-slate-50/80 pb-3 dark:border-slate-700 dark:bg-slate-800/60">
                  <div className="grid grid-cols-2 gap-1 rounded-xl border border-slate-300 bg-slate-100 p-1 dark:border-slate-700 dark:bg-slate-900/80">
                    <button
                      type="button"
                      onClick={() => setRightTab('catalog')}
                      className={cn(
                        'inline-flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 text-xs transition-all',
                        rightTab === 'catalog'
                          ? 'bg-gradient-to-r from-sky-600 to-blue-600 font-extrabold text-white shadow-sm'
                          : 'font-bold text-slate-700 hover:bg-white/80 hover:text-slate-950 dark:text-slate-200 dark:hover:bg-slate-800'
                      )}
                    >
                      <BookOpen className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">Danh mục bài giảng</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setRightTab('infographic')}
                      className={cn(
                        'inline-flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 text-xs transition-all',
                        rightTab === 'infographic'
                          ? 'bg-gradient-to-r from-violet-600 to-pink-600 font-extrabold text-white shadow-sm'
                          : 'font-bold text-slate-700 hover:bg-white/80 hover:text-slate-950 dark:text-slate-200 dark:hover:bg-slate-800'
                      )}
                    >
                      <ImageIcon className="h-3.5 w-3.5 shrink-0" />
                      <span>Infographic</span>
                      {lessonInfs.length > 0 && (
                        <span
                          className={cn(
                            'rounded-full px-1.5 py-0.5 text-[10px] font-extrabold',
                            rightTab === 'infographic'
                              ? 'bg-white/25 text-white'
                              : 'bg-violet-100 text-violet-800 dark:bg-violet-950 dark:text-violet-200'
                          )}
                        >
                          {lessonInfs.length}
                        </span>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setRightTab('flashcards');
                        setFlashcardFlipped(false);
                      }}
                      className={cn(
                        'inline-flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 text-xs transition-all',
                        rightTab === 'flashcards'
                          ? 'bg-gradient-to-r from-amber-500 to-orange-600 font-extrabold text-white shadow-sm'
                          : 'font-bold text-slate-700 hover:bg-white/80 hover:text-slate-950 dark:text-slate-200 dark:hover:bg-slate-800'
                      )}
                    >
                      <Layers className="h-3.5 w-3.5 shrink-0" />
                      <span>Thẻ lật 3D</span>
                      {chapterCards.length > 0 && (
                        <span
                          className={cn(
                            'rounded-full px-1.5 py-0.5 text-[10px] font-extrabold',
                            rightTab === 'flashcards'
                              ? 'bg-white/25 text-white'
                              : 'bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200'
                          )}
                        >
                          {chapterCards.length}
                        </span>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setRightTab('summary')}
                      className={cn(
                        'inline-flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 text-xs transition-all',
                        rightTab === 'summary'
                          ? 'bg-gradient-to-r from-emerald-600 to-teal-600 font-extrabold text-white shadow-sm'
                          : 'font-bold text-slate-700 hover:bg-white/80 hover:text-slate-950 dark:text-slate-200 dark:hover:bg-slate-800'
                      )}
                    >
                      <FileText className="h-3.5 w-3.5 shrink-0" />
                      <span>Tóm tắt</span>
                    </button>
                  </div>

                  {rightTab === 'catalog' && (
                    <div className="mt-3 flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                        Lọc trạng thái
                      </span>
                      <div className="inline-flex rounded-lg border border-slate-300 bg-slate-100 p-0.5 text-xs dark:border-slate-700 dark:bg-slate-900">
                        <button
                          type="button"
                          onClick={() => setWatchFilter('all')}
                          className={cn(
                            'rounded-md px-2.5 py-1 transition-colors',
                            watchFilter === 'all'
                              ? 'bg-slate-900 font-bold text-white shadow-xs dark:bg-primary dark:text-slate-950'
                              : 'font-medium text-slate-700 hover:text-slate-950 dark:text-slate-300'
                          )}
                        >
                          Tất cả
                        </button>
                        <button
                          type="button"
                          onClick={() => setWatchFilter('unwatched')}
                          className={cn(
                            'rounded-md px-2.5 py-1 transition-colors',
                            watchFilter === 'unwatched'
                              ? 'bg-slate-900 font-bold text-white shadow-xs dark:bg-primary dark:text-slate-950'
                              : 'font-medium text-slate-700 hover:text-slate-950 dark:text-slate-300'
                          )}
                        >
                          Chưa xem
                        </button>
                      </div>
                    </div>
                  )}

                  {rightTab === 'infographic' && (
                    <div className="mt-3 space-y-2">
                      {activeInf ? (
                        <>
                          <div className="flex flex-wrap items-center justify-between gap-1.5">
                            <p className="truncate text-xs font-semibold text-slate-700 dark:text-slate-200">
                              {activeInf.title}
                            </p>
                            <div className="flex items-center gap-1">
                              <Button
                                variant="outline"
                                size="sm"
                                className="h-7 px-2 text-xs"
                                title="Thu nhỏ"
                                disabled={inlineZoomPct <= 60}
                                onClick={() => setInlineZoomPct((z) => Math.max(60, z - 20))}
                              >
                                <ZoomOut className="h-3.5 w-3.5" />
                              </Button>
                              <span className="min-w-[38px] text-center text-[11px] font-semibold tabular-nums text-slate-600 dark:text-slate-300">
                                {inlineZoomPct}%
                              </span>
                              <Button
                                variant="outline"
                                size="sm"
                                className="h-7 px-2 text-xs"
                                title="Phóng to"
                                disabled={inlineZoomPct >= 220}
                                onClick={() => setInlineZoomPct((z) => Math.min(220, z + 20))}
                              >
                                <ZoomIn className="h-3.5 w-3.5" />
                              </Button>
                            </div>
                          </div>
                          <div className="flex flex-wrap items-center justify-between gap-1.5">
                            <div className="flex flex-wrap items-center gap-1">
                              {lessonInfs.length > 1 &&
                                lessonInfs.map((inf, idx) => (
                                  <button
                                    key={inf.id}
                                    type="button"
                                    onClick={() => setActiveInfographicIdx(idx)}
                                    className={cn(
                                      'rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors',
                                      idx === Math.min(activeInfographicIdx, lessonInfs.length - 1)
                                        ? 'bg-amber-500 text-white'
                                        : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-amber-50 dark:bg-slate-900 dark:text-slate-300'
                                    )}
                                  >
                                    Mẫu {idx + 1}
                                  </button>
                                ))}
                            </div>
                            <div className="flex items-center gap-1.5">
                              <Button
                                variant="outline"
                                size="sm"
                                className="h-7 text-xs"
                                onClick={() => {
                                  setZoomPct(100);
                                  setZoomInfographic(activeInf);
                                }}
                              >
                                <Maximize2 className="mr-1 h-3 w-3" /> Toàn màn hình
                              </Button>
                              <a href={activeInf.image_url} download target="_blank" rel="noopener noreferrer">
                                <Button variant="outline" size="sm" className="h-7 text-xs">
                                  <Download className="mr-1 h-3 w-3" /> Tải ảnh
                                </Button>
                              </a>
                            </div>
                          </div>
                        </>
                      ) : (
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          Bài học đang chọn chưa có Infographic tóm tắt.
                        </p>
                      )}
                    </div>
                  )}

                  {rightTab === 'catalog' && (
                    <div className="mt-2.5 space-y-2.5">
              <div>
                <Label htmlFor="courseSel" className="text-xs text-slate-500 dark:text-slate-400">Khóa học được cấp</Label>
                <select
                  id="courseSel"
                  className="mt-1 w-full rounded-md border border-[#DCE7E5] bg-white px-3 py-2 text-sm focus:border-teal-500 dark:border-[#163838] dark:bg-[#071314] dark:text-slate-100"
                  value={selectedCourseId}
                  onChange={(e) => {
                    const cid = e.target.value;
                    setSelectedCourseId(cid);
                    setSelectedChapterId('');
                    const first = rows.find((r) => r.course_id === cid) || null;
                    if (first) selectVideo(first);
                    else setCurrentVideo(null);
                  }}
                >
                  {courses.length === 0 && <option value="">Chưa có khóa học được cấp</option>}
                  {courses.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.title}
                    </option>
                  ))}
                </select>
              </div>

              {chaptersInCourse.length > 1 && (
                <div>
                  <Label htmlFor="chapterSel" className="text-xs text-slate-500 dark:text-slate-400">Lọc theo chương</Label>
                  <select
                    id="chapterSel"
                    className="mt-1 w-full rounded-md border border-[#DCE7E5] bg-white px-3 py-2 text-sm focus:border-teal-500 dark:border-[#163838] dark:bg-[#071314] dark:text-slate-100"
                    value={selectedChapterId}
                    onChange={(e) => setSelectedChapterId(e.target.value)}
                  >
                    <option value="">Tất cả các chương ({chaptersInCourse.length})</option>
                    {chaptersInCourse.map((ch) => (
                      <option key={ch.id} value={ch.id}>
                        {ch.title}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div className="relative">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                <Input
                  className="pl-9 pr-8"
                  placeholder="Tìm chương, bài, chủ đề, video..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
                {query && (
                  <button
                    type="button"
                    aria-label="Xóa tìm kiếm"
                    onClick={() => setQuery('')}
                    className="absolute right-2.5 top-2.5 rounded p-0.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
                  )}
                </CardHeader>
                {rightTab === 'catalog' ? (
                  <CardContent className="max-h-[68vh] space-y-2.5 overflow-y-auto pt-0">
            {chaptersTree.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-8 text-center text-sm text-slate-500 dark:text-slate-400">
                <FolderOpen className="mb-2 h-8 w-8 text-teal-200 dark:text-teal-800" />
                {courses.length === 0
                  ? 'Bạn chưa được cấp quyền khóa học nào.'
                  : watchFilter === 'unwatched'
                  ? 'Tuyệt vời! Bạn đã xem hết các video trong mục này.'
                  : 'Không tìm thấy video phù hợp.'}
              </div>
            ) : (
              chaptersTree.map((ch, chIdx) => {
                const isOpen = forceExpandAll || !!expandedChapters[ch.id];
                let videoCounter = 0;
                return (
                  <div
                    key={ch.id}
                    className="overflow-hidden rounded-xl border border-[#DCE7E5] bg-[#F4F7F6]/60 dark:border-[#163838] dark:bg-[#071314]/60"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedChapters((prev) => ({ ...prev, [ch.id]: !isOpen }))
                      }
                      className="flex w-full items-center justify-between gap-2 px-3 py-2.5 text-left transition-colors hover:bg-teal-50/50 dark:hover:bg-slate-800/40"
                    >
                      <div className="flex min-w-0 items-center gap-2">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-teal-600/10 font-mono text-[11px] font-bold tabular-nums text-teal-700 dark:bg-teal-500/20 dark:text-teal-300">
                          {String(chIdx + 1).padStart(2, '0')}
                        </span>
                        <span className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                          {ch.title}
                        </span>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <span className="rounded-full bg-teal-100/80 px-2 py-0.5 text-[11px] font-semibold tabular-nums text-teal-800 dark:bg-teal-950 dark:text-teal-300">
                          {ch.watched}/{ch.total}
                        </span>
                        <ChevronDown
                          className={cn(
                            'h-4 w-4 text-slate-400 transition-transform duration-200',
                            isOpen ? 'rotate-180' : ''
                          )}
                        />
                      </div>
                    </button>

                    <div className="h-1.5 w-full bg-slate-200/80 dark:bg-slate-800">
                      <div
                        className={cn(
                          'h-full bg-gradient-to-r transition-all duration-300',
                          ch.pct === 100
                            ? 'from-emerald-500 to-green-400'
                            : 'from-sky-500 via-teal-500 to-emerald-400'
                        )}
                        style={{ width: `${ch.pct}%` }}
                      />
                    </div>

                    {isOpen && (
                      <div className="space-y-2.5 p-2.5">
                        {ch.lessons.map((l: any) => {
                          const hasInf = infographics.some((inf) => inf.lesson_id === l.id);
                          return (
                          <div key={l.id} className="border-l-2 border-slate-200 pl-2.5 dark:border-slate-700">
                            {(l.title !== ch.title || hasInf) && (
                              <div className="mb-1 flex items-center justify-between gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300">
                                <span>{l.title}</span>
                                {hasInf && (
                                  <span
                                    title="Bài học có Infographic tóm tắt"
                                    className="inline-flex shrink-0 items-center gap-0.5 rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800 dark:bg-amber-950 dark:text-amber-200"
                                  >
                                    <ImageIcon className="h-2.5 w-2.5" /> Info
                                  </span>
                                )}
                              </div>
                            )}
                            <div className="space-y-1.5 pl-1">
                              {l.topics.map((t: any) => (
                                <div key={t.id} className="border-l-2 border-teal-200 pl-2 dark:border-teal-800">
                                  <div className="mb-1 text-xs font-semibold text-teal-700 dark:text-teal-300">
                                    {t.title}
                                  </div>
                                  <div className="space-y-1">
                                    {t.videos.map((v: PublicCatalogRow) => {
                                      videoCounter += 1;
                                      const isActive = currentVideo?.video_id === v.video_id;
                                      const isDone = watchedIds.includes(v.video_id);
                                      return (
                                        <button
                                          key={v.video_id}
                                          type="button"
                                          onClick={() => selectVideo(v)}
                                          className={cn(
                                            'flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-sm transition-all',
                                            isActive
                                              ? 'border-l-4 border-primary bg-primary/10 font-bold text-foreground ring-1 ring-primary/30 dark:bg-primary/15 dark:text-white'
                                              : 'bg-white text-slate-700 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                                          )}
                                        >
                                          <span className="font-mono text-[11px] tabular-nums text-slate-400">
                                            {String(videoCounter).padStart(2, '0')}
                                          </span>
                                          {isDone ? (
                                            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                                          ) : (
                                            <PlayCircle
                                              className={cn(
                                                'h-4 w-4 shrink-0',
                                                isActive ? 'text-teal-600 dark:text-teal-400' : 'text-slate-400'
                                              )}
                                            />
                                          )}
                                          <span className="flex-1 break-words">{v.video_title}</span>
                                        </button>
                                      );
                                    })}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        );
                        })}
                        {(() => {
                          const chPairs = flashcards.filter((fc) => fc.chapter_id === ch.id);
                          if (chPairs.length === 0) return null;
                          const chBest = flashcardScores.find((sc) => sc.chapter_id === ch.id);
                          return (
                            <button
                              type="button"
                              onClick={() => setGameChapter({ id: ch.id, title: ch.title })}
                              className="mt-1 flex w-full items-center justify-between gap-2 rounded-xl border border-amber-200 bg-gradient-to-r from-amber-50 to-teal-50/70 px-3 py-2 text-left text-xs font-semibold text-slate-800 transition-all hover:border-amber-400 hover:shadow-xs dark:border-amber-800/70 dark:from-amber-950/40 dark:to-teal-950/40 dark:text-slate-100"
                            >
                              <span className="flex items-center gap-1.5">
                                <Sparkles className="h-4 w-4 text-amber-500" />
                                <span>Lật thẻ &amp; Nối ô Lý thuyết ({chPairs.length} thẻ)</span>
                              </span>
                              {chBest ? (
                                <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800 dark:bg-amber-900 dark:text-amber-200">
                                  <Trophy className="h-3 w-3" /> {formatTimeMs(chBest.best_time_ms)}
                                </span>
                              ) : (
                                <span className="text-[11px] font-bold text-teal-700 dark:text-teal-300">Chơi ngay &rarr;</span>
                              )}
                            </button>
                          );
                        })()}
                      </div>
                    )}
                  </div>
                );
              })
            )}
                  </CardContent>
                ) : rightTab === 'infographic' ? (
                  <CardContent className="pt-0">
                    {activeInf ? (
                      <div className="max-h-[68vh] overflow-auto rounded-xl border-2 border-amber-300/80 bg-white shadow-sm dark:border-amber-700/60">
                        <img
                          src={activeInf.image_url}
                          alt={activeInf.title}
                          loading="lazy"
                          onClick={() => {
                            setZoomPct(100);
                            setZoomInfographic(activeInf);
                          }}
                          style={{ width: `${inlineZoomPct}%`, maxWidth: 'none' }}
                          className="mx-auto block cursor-zoom-in object-contain transition-all duration-150"
                        />
                      </div>
                    ) : (
                      <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-amber-300/70 py-10 text-center text-sm text-slate-500 dark:border-amber-800/60 dark:text-slate-400">
                        <ImageIcon className="mb-2 h-8 w-8 text-amber-400 dark:text-amber-700" />
                        <p>Bài học này chưa có Infographic tóm tắt.</p>
                        <Button
                          variant="outline"
                          size="sm"
                          className="mt-3 text-xs"
                          onClick={() => setRightTab('catalog')}
                        >
                          Quay lại Danh mục bài giảng
                        </Button>
                      </div>
                    )}
                  </CardContent>
                ) : rightTab === 'flashcards' ? (
                  <CardContent className="space-y-3.5 pt-0">
                    {activeCard ? (
                      <>
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-extrabold text-violet-800 dark:text-violet-200">
                            Thẻ {safeCardIdx + 1} / {chapterCards.length}
                          </span>
                          <span className="rounded-full bg-violet-500/15 px-2.5 py-0.5 text-[10px] font-extrabold text-violet-700 dark:text-violet-200">
                            Chạm thẻ để lật 3D
                          </span>
                        </div>

                        <div className="perspective-1000">
                          <button
                            type="button"
                            onClick={() => setFlashcardFlipped((f) => !f)}
                            aria-label="Lật thẻ lý thuyết 3D"
                            className={cn(
                              'preserve-3d relative block min-h-[190px] w-full cursor-pointer rounded-2xl text-left transition-transform duration-500',
                              flashcardFlipped && 'rotate-y-180'
                            )}
                          >
                            {/* Front Face */}
                            <div className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-2xl border-2 border-violet-300/90 bg-gradient-to-br from-white via-violet-50/70 to-indigo-50/90 p-5 shadow-md dark:border-violet-500/50 dark:from-slate-900 dark:via-violet-950/70 dark:to-indigo-950/70">
                              <div className="flex items-center justify-between text-[10px] font-extrabold uppercase tracking-wider text-violet-600 dark:text-violet-300">
                                <span>Mặt trước &bull; Định nghĩa / Công thức</span>
                                <RotateCcw className="h-3.5 w-3.5" />
                              </div>
                              <div className="my-auto py-3 text-center text-base font-extrabold leading-relaxed text-slate-900 dark:text-white">
                                <RichMathText text={activeCard.card_a} />
                              </div>
                              <div className="text-center text-[11px] font-semibold text-muted-foreground">
                                Bấm vào thẻ để xem đáp án mặt sau
                              </div>
                            </div>

                            {/* Back Face */}
                            <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-2xl border-2 border-emerald-400/90 bg-gradient-to-br from-emerald-50 via-teal-50/80 to-white p-5 shadow-md dark:border-emerald-500/50 dark:from-emerald-950/80 dark:via-teal-950/70 dark:to-slate-900">
                              <div className="flex items-center justify-between text-[10px] font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                                <span>Mặt sau &bull; Kết quả / Ghi nhớ</span>
                                <CheckCircle2 className="h-3.5 w-3.5" />
                              </div>
                              <div className="my-auto py-3 text-center text-base font-extrabold leading-relaxed text-emerald-950 dark:text-emerald-100">
                                <RichMathText text={activeCard.card_b} />
                              </div>
                              <div className="text-center text-[11px] font-semibold text-emerald-700/80 dark:text-emerald-300/80">
                                Bấm lần nữa để lật lại
                              </div>
                            </div>
                          </button>
                        </div>

                        <div className="flex items-center justify-between gap-2">
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            className="h-8 rounded-full px-3 text-xs font-bold"
                            disabled={chapterCards.length <= 1}
                            onClick={() => {
                              setFlashcardFlipped(false);
                              setActiveFlashcardIdx((i) => (i - 1 + chapterCards.length) % chapterCards.length);
                            }}
                          >
                            <ChevronLeft className="mr-1 h-3.5 w-3.5" /> Thẻ trước
                          </Button>
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            className="h-8 rounded-full border-violet-300 px-3 text-xs font-extrabold text-violet-700 dark:border-violet-700 dark:text-violet-200"
                            onClick={() => setFlashcardFlipped((f) => !f)}
                          >
                            <RotateCcw className="mr-1 h-3.5 w-3.5" /> Lật thẻ
                          </Button>
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            className="h-8 rounded-full px-3 text-xs font-bold"
                            disabled={chapterCards.length <= 1}
                            onClick={() => {
                              setFlashcardFlipped(false);
                              setActiveFlashcardIdx((i) => (i + 1) % chapterCards.length);
                            }}
                          >
                            Thẻ sau <ChevronRight className="ml-1 h-3.5 w-3.5" />
                          </Button>
                        </div>

                        {currentVideo && (
                          <Button
                            type="button"
                            size="sm"
                            onClick={() => setGameChapter({ id: currentVideo.chapter_id, title: currentVideo.chapter_title })}
                            className="nexus-glow-btn h-9 w-full rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 text-xs font-extrabold text-white hover:brightness-110"
                          >
                            <Sparkles className="mr-1.5 h-3.5 w-3.5" /> Chơi 4 Mini-Game Thẻ Lật Chương Này
                          </Button>
                        )}
                      </>
                    ) : (
                      <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-violet-300/70 py-10 text-center text-sm text-slate-500 dark:border-violet-800/60 dark:text-slate-400">
                        <Layers className="mb-2 h-8 w-8 text-violet-400 dark:text-violet-700" />
                        <p>Chương này chưa có bộ Thẻ lật 3D.</p>
                        <Button
                          variant="outline"
                          size="sm"
                          className="mt-3 text-xs"
                          onClick={() => setRightTab('catalog')}
                        >
                          Quay lại Danh mục bài giảng
                        </Button>
                      </div>
                    )}
                  </CardContent>
                ) : (
                  <CardContent className="space-y-3.5 pt-0">
                    {currentVideo ? (
                      <>
                        <div className="rounded-2xl border-2 border-emerald-200/90 bg-white/95 p-3.5 shadow-2xs dark:border-emerald-700/50 dark:bg-slate-900/80">
                          <div className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                            Thông tin bài giảng đang học
                          </div>
                          <div className="mt-1.5 text-sm font-extrabold text-foreground">
                            {currentVideo.video_title}
                          </div>
                          <div className="mt-1 space-y-0.5 text-xs text-muted-foreground">
                            <div><strong>Khóa học:</strong> {currentVideo.course_title}</div>
                            <div><strong>Chương:</strong> {currentVideo.chapter_title}</div>
                            <div><strong>Bài / Chủ đề:</strong> {currentVideo.lesson_title} &rsaquo; {currentVideo.topic_title}</div>
                          </div>
                        </div>

                        <div className="rounded-2xl border-2 border-teal-200/85 bg-white/95 p-3.5 shadow-2xs dark:border-teal-700/50 dark:bg-slate-900/80">
                          <div className="mb-1.5 flex items-center justify-between text-xs">
                            <span className="font-extrabold text-foreground">Tiến độ chương này</span>
                            <span className="font-extrabold tabular-nums text-emerald-700 dark:text-emerald-300">
                              Đã học {chapterWatchedAll}/{chapterRowsAll.length} bài &bull; {chapterPctAll}%
                            </span>
                          </div>
                          <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200/85 ring-1 ring-slate-300/60 dark:bg-slate-800 dark:ring-slate-700">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-400 transition-all duration-300"
                              style={{ width: `${chapterPctAll}%` }}
                            />
                          </div>
                          <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                            <div className="rounded-xl bg-sky-50/90 p-2 ring-1 ring-sky-200/80 dark:bg-sky-950/50 dark:ring-sky-800/60">
                              <div className="text-sm font-extrabold text-sky-700 dark:text-sky-300">{chapterRowsAll.length}</div>
                              <div className="text-[10px] font-bold text-muted-foreground">Video</div>
                            </div>
                            <div className="rounded-xl bg-amber-50/90 p-2 ring-1 ring-amber-200/80 dark:bg-amber-950/50 dark:ring-amber-800/60">
                              <div className="text-sm font-extrabold text-amber-700 dark:text-amber-300">{lessonInfs.length}</div>
                              <div className="text-[10px] font-bold text-muted-foreground">Infographic</div>
                            </div>
                            <div className="rounded-xl bg-violet-50/90 p-2 ring-1 ring-violet-200/80 dark:bg-violet-950/50 dark:ring-violet-800/60">
                              <div className="text-sm font-extrabold text-violet-700 dark:text-violet-300">{chapterCards.length}</div>
                              <div className="text-[10px] font-bold text-muted-foreground">Thẻ lật 3D</div>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <Button
                            type="button"
                            size="sm"
                            onClick={handleGoTheoryLab}
                            className="h-9 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-xs font-extrabold text-white hover:brightness-110"
                          >
                            <Brain className="mr-1 h-3.5 w-3.5" /> Luyện Lý thuyết
                          </Button>
                          <Button
                            type="button"
                            size="sm"
                            onClick={handleGoGame3D}
                            className="h-9 rounded-xl bg-gradient-to-r from-amber-500 to-emerald-500 text-xs font-extrabold text-white hover:brightness-110"
                          >
                            <Gamepad2 className="mr-1 h-3.5 w-3.5" /> Game 3D
                          </Button>
                        </div>
                      </>
                    ) : (
                      <p className="py-6 text-center text-xs text-muted-foreground">Chọn một video để xem tóm tắt bài học.</p>
                    )}
                  </CardContent>
                )}
              </>
            );
          })()}
        </Card>
      </motion.div>
      )}

      {/* INFOGRAPHIC FULLSCREEN LIGHTBOX */}
      <Dialog open={!!zoomInfographic} onOpenChange={(o) => !o && setZoomInfographic(null)}>
        <DialogContent className="flex h-[92vh] w-[95vw] max-w-[95vw] flex-col p-3 sm:max-w-[95vw] sm:p-5">
          <DialogHeader className="shrink-0">
            <DialogTitle className="flex flex-wrap items-center justify-between gap-2 pr-8 text-sm sm:text-base">
              <span className="truncate">{zoomInfographic?.title}</span>
              {zoomInfographic && (
                <div className="flex flex-wrap items-center gap-1.5">
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-8 px-2.5 text-xs"
                    disabled={zoomPct <= 50}
                    onClick={() => setZoomPct((z) => Math.max(50, z - 25))}
                  >
                    <ZoomOut className="mr-1 h-3.5 w-3.5" /> Thu nhỏ
                  </Button>
                  <span className="min-w-[44px] text-center text-xs font-bold tabular-nums text-teal-700 dark:text-teal-300">
                    {zoomPct}%
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-8 px-2.5 text-xs"
                    disabled={zoomPct >= 250}
                    onClick={() => setZoomPct((z) => Math.min(250, z + 25))}
                  >
                    <ZoomIn className="mr-1 h-3.5 w-3.5" /> Phóng to
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-8 px-2 text-xs"
                    title="Về 100%"
                    onClick={() => setZoomPct(100)}
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </Button>
                  <a href={zoomInfographic.image_url} download target="_blank" rel="noopener noreferrer">
                    <Button variant="outline" size="sm" className="h-8 text-xs">
                      <Download className="mr-1 h-3.5 w-3.5" /> Tải ảnh về máy
                    </Button>
                  </a>
                </div>
              )}
            </DialogTitle>
          </DialogHeader>
          {zoomInfographic && (
            <div className="min-h-0 flex-1 overflow-auto rounded-xl border border-slate-200 bg-slate-50 p-2 dark:border-slate-800 dark:bg-slate-950">
              <img
                src={zoomInfographic.image_url}
                alt={zoomInfographic.title}
                style={{ width: `${zoomPct}%`, maxWidth: 'none' }}
                className="mx-auto block rounded-lg object-contain transition-all duration-150"
              />
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* FLOATING 1-ON-1 Q&A CHAT BUBBLE */}
      <div className="fixed bottom-20 right-4 z-40 flex flex-col items-end md:bottom-5 md:right-5">
        {qaOpen && (
          <div className="mb-3 flex h-[520px] max-h-[76vh] w-[370px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-[#DCE7E5] bg-white shadow-2xl dark:border-[#163838] dark:bg-[#0B2223]">
            {/* Chat Header */}
            <div className="flex shrink-0 items-center justify-between gap-2 bg-gradient-to-r from-teal-600 to-emerald-600 px-3.5 py-3 text-white">
              <div className="flex min-w-0 items-center gap-2.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/20">
                  <MessageCircleQuestion className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="truncate text-sm font-bold">Hỏi đáp riêng với Giáo viên</div>
                  <div className="flex items-center gap-1 text-[11px] text-teal-50">
                    <Clock className="h-3 w-3 shrink-0" />
                    <span className="truncate">Riêng tư 1–1 • Tự xóa sau 48h</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  title="Làm mới tin nhắn"
                  onClick={() => loadMyQuestions().catch(() => {})}
                  className="rounded-lg p-1.5 text-white/90 transition-colors hover:bg-white/20"
                >
                  <RefreshCw className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  title="Thu gọn"
                  onClick={() => setQaOpen(false)}
                  className="rounded-lg p-1.5 text-white/90 transition-colors hover:bg-white/20"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Chat Thread */}
            <div className="flex-1 space-y-3 overflow-y-auto bg-[#F4F7F6] p-3 dark:bg-[#071314]">
              {questions.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center px-4 text-center text-xs text-slate-500 dark:text-slate-400">
                  <MessageCircleQuestion className="mb-2 h-10 w-10 text-teal-400/70" />
                  <p className="font-semibold text-slate-700 dark:text-slate-200">
                    Em có bài tập hay chỗ nào chưa hiểu?
                  </p>
                  <p className="mt-1">
                    Gõ câu hỏi hoặc chụp/gửi ảnh đề bài bên dưới. Thầy sẽ trả lời riêng tại đây. Tin nhắn & ảnh tự động xóa sau 48 giờ.
                  </p>
                </div>
              ) : (
                questions.map((q) => (
                  <div key={q.id} className="space-y-2">
                    {/* Student Message Bubble (Right) */}
                    <div className="flex justify-end">
                      <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-teal-600 px-3 py-2 text-sm text-white shadow-xs">
                        {q.video_title && (
                          <div className="mb-1 rounded bg-white/15 px-2 py-0.5 text-[11px] font-medium text-teal-50">
                            Video: {q.video_title}
                          </div>
                        )}
                        {q.question_image && (
                          <img
                            src={q.question_image}
                            alt="Ảnh câu hỏi"
                            onClick={() => setQaZoomImage(q.question_image || null)}
                            className="mb-1.5 max-h-48 w-full cursor-zoom-in rounded-lg border border-white/25 bg-white object-contain"
                          />
                        )}
                        {q.question && q.question !== '[Hình ảnh bài tập]' && (
                          <p className="whitespace-pre-wrap break-words leading-relaxed">{q.question}</p>
                        )}
                        <div className="mt-1 flex items-center justify-end gap-2 text-[10px] text-teal-100/90">
                          <span>{(q.created_at || '').slice(11, 16) || (q.created_at || '').slice(0, 16)}</span>
                          <span>•</span>
                          <span>{formatRemaining48h(q.expires_at, q.created_at)}</span>
                        </div>
                      </div>
                    </div>

                    {/* Teacher Reply Bubble (Left) */}
                    {q.answer || q.answer_image ? (
                      <div className="flex justify-start">
                        <div className="max-w-[88%] rounded-2xl rounded-bl-sm border border-[#DCE7E5] bg-white px-3 py-2 text-sm text-slate-800 shadow-xs dark:border-[#163838] dark:bg-[#0B2223] dark:text-slate-100">
                          <div className="mb-1 flex items-center gap-1.5 text-[11px] font-bold text-teal-700 dark:text-teal-300">
                            <span>Giáo viên</span>
                            <Badge className="bg-emerald-100 px-1.5 py-0 text-[10px] text-emerald-800 hover:bg-emerald-100">
                              Đã trả lời
                            </Badge>
                          </div>
                          {q.answer_image && (
                            <img
                              src={q.answer_image}
                              alt="Ảnh lời giải"
                              onClick={() => setQaZoomImage(q.answer_image || null)}
                              className="mb-1.5 max-h-48 w-full cursor-zoom-in rounded-lg border border-slate-200 bg-white object-contain dark:border-slate-700"
                            />
                          )}
                          {q.answer && q.answer !== '[Hình ảnh lời giải]' && (
                            <p className="whitespace-pre-wrap break-words leading-relaxed">{q.answer}</p>
                          )}
                        </div>
                      </div>
                    ) : (
                      <div className="flex justify-start">
                        <span className="rounded-full bg-amber-100/90 px-2.5 py-0.5 text-[11px] font-medium text-amber-800 dark:bg-amber-950/70 dark:text-amber-200">
                          Đang chờ thầy trả lời...
                        </span>
                      </div>
                    )}
                  </div>
                ))
              )}
              <div ref={qaScrollEndRef} />
            </div>

            {/* Composer */}
            <form
              onSubmit={handleSendQuestion}
              className="shrink-0 space-y-2 border-t border-[#DCE7E5] bg-white p-2.5 dark:border-[#163838] dark:bg-[#0B2223]"
            >
              {currentVideo && qaAttachVideo && (
                <div className="flex items-center justify-between gap-2 rounded-lg bg-teal-50 px-2.5 py-1 text-[11px] text-teal-800 dark:bg-teal-950/60 dark:text-teal-200">
                  <span className="truncate">
                    Đang hỏi về: <b>{currentVideo.video_title}</b>
                  </span>
                  <button
                    type="button"
                    onClick={() => setQaAttachVideo(false)}
                    className="shrink-0 rounded p-0.5 hover:bg-teal-100 dark:hover:bg-teal-900"
                    title="Bỏ gắn tên video"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              )}

              {qaImage && (
                <div className="flex items-center justify-between gap-2 rounded-lg border border-amber-200 bg-amber-50/70 p-1.5 dark:border-amber-900 dark:bg-amber-950/30">
                  <div className="flex items-center gap-2">
                    <img
                      src={qaImage}
                      alt="Xem trước ảnh"
                      className="h-11 w-11 rounded object-cover ring-1 ring-amber-300"
                    />
                    <span className="text-xs font-medium text-amber-900 dark:text-amber-200">
                      Đã đính kèm ảnh bài tập
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setQaImage(null)}
                    className="rounded p-1 text-slate-500 hover:bg-amber-100 hover:text-rose-600"
                    title="Gỡ ảnh"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              )}

              {qaFeedback && (
                <div className="text-[11px] font-medium text-rose-600 dark:text-rose-400">{qaFeedback}</div>
              )}

              <div className="flex items-end gap-1.5">
                <input
                  ref={qaFileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handlePickQaImage(e.target.files?.[0] || null)}
                />
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="h-9 shrink-0 px-2.5 text-teal-700 hover:bg-teal-50 dark:text-teal-300"
                  title="Đính kèm ảnh bài tập"
                  disabled={qaImageBusy || questionBusy}
                  onClick={() => qaFileInputRef.current?.click()}
                >
                  {qaImageBusy ? <Loader2 className="h-4 w-4 animate-spin" /> : <ImagePlus className="h-4 w-4" />}
                </Button>
                <textarea
                  rows={1}
                  className="max-h-24 min-h-[36px] flex-1 resize-none rounded-xl border border-[#DCE7E5] bg-[#F4F7F6]/60 px-3 py-2 text-sm focus:border-teal-500 focus:bg-white focus:outline-none dark:border-[#163838] dark:bg-[#071314] dark:text-slate-100"
                  placeholder="Nhập câu hỏi hoặc dán ảnh (Ctrl+V)..."
                  value={questionInput}
                  onChange={(e) => setQuestionInput(e.target.value)}
                  onPaste={(e) => {
                    const item = Array.from(e.clipboardData?.items || []).find((it) =>
                      it.type.startsWith('image/')
                    );
                    if (item) {
                      const file = item.getAsFile();
                      if (file) {
                        e.preventDefault();
                        handlePickQaImage(file);
                      }
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSendQuestion();
                    }
                  }}
                  maxLength={1000}
                />
                <Button
                  type="submit"
                  size="sm"
                  className="h-9 shrink-0 rounded-xl bg-teal-600 px-3 text-white hover:bg-teal-700"
                  disabled={questionBusy || qaImageBusy || (!questionInput.trim() && !qaImage)}
                  title="Gửi câu hỏi"
                >
                  {questionBusy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                </Button>
              </div>
            </form>
          </div>
        )}

        {/* Floating Bubble Trigger Button */}
        <button
          type="button"
          onClick={() => {
            const next = !qaOpen;
            setQaOpen(next);
            setQaFeedback('');
            if (next) {
              setQaAttachVideo(true);
              loadMyQuestions().catch(() => {});
            }
          }}
          aria-label="Hỏi đáp riêng với Giáo viên"
          className={cn(
            'group relative flex h-14 w-14 items-center justify-center rounded-full shadow-xl ring-4 ring-white/80 transition-all duration-200 hover:scale-105 active:scale-95 dark:ring-[#071314]',
            qaOpen
              ? 'bg-slate-700 text-white hover:bg-slate-800'
              : 'bg-gradient-to-br from-orange-500 to-amber-500 text-white hover:from-orange-600 hover:to-amber-600'
          )}
        >
          {qaOpen ? <X className="h-6 w-6" /> : <MessageCircleQuestion className="h-7 w-7" />}
          {!qaOpen && questions.some((q) => q.status === 'answered') && (
            <span className="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-teal-600 px-1 text-[11px] font-bold text-white ring-2 ring-white">
              {questions.filter((q) => q.status === 'answered').length}
            </span>
          )}
        </button>
      </div>

      {/* DIRECT MESSAGES WITH TEACHER (2-WAY + 10-DAY TTL + ATTACHMENTS) */}
      <Dialog open={dmOpen} onOpenChange={setDmOpen}>
        <DialogContent className="flex max-h-[88vh] max-w-2xl flex-col overflow-hidden p-0">
          <DialogHeader className="border-b border-slate-200 bg-gradient-to-r from-cyan-700 via-teal-700 to-sky-800 px-5 py-4 text-white dark:border-slate-800">
            <DialogTitle className="flex items-center gap-2 text-base font-extrabold text-white">
              <Mail className="h-5 w-5 text-cyan-200" /> Tin nhắn riêng từ Thầy Tùng
            </DialogTitle>
            <p className="text-[11px] text-cyan-100">
              Tin nhắn và tệp đính kèm tự động lưu 10 ngày rồi xóa để tối ưu hệ thống.
            </p>
          </DialogHeader>

          <div className="flex-1 space-y-3 overflow-y-auto bg-slate-50/60 p-4 dark:bg-slate-950/40 sm:p-5">
            {dmLoading ? (
              <div className="flex items-center justify-center py-12 text-xs text-muted-foreground">
                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Đang tải tin nhắn...
              </div>
            ) : dmMessages.length === 0 ? (
              <div className="py-12 text-center text-xs text-muted-foreground">
                Chưa có tin nhắn riêng nào trong 10 ngày qua. Em có thể nhắn tin hoặc gửi bài cho Thầy Tùng ngay bên dưới!
              </div>
            ) : (
              dmMessages.map((m) => {
                const isTeacher = m.sender_role === 'admin';
                return (
                  <div key={m.id} className={cn('flex', isTeacher ? 'justify-start' : 'justify-end')}>
                    <div
                      className={cn(
                        'max-w-[85%] rounded-2xl px-4 py-3 text-sm shadow-xs sm:max-w-[78%]',
                        isTeacher
                          ? 'border border-cyan-200 bg-white text-foreground dark:border-cyan-800/70 dark:bg-slate-900 dark:text-slate-100'
                          : 'bg-gradient-to-br from-cyan-600 to-teal-600 text-white'
                      )}
                    >
                      <div className="mb-1 flex items-center justify-between gap-3 text-[11px]">
                        <span className={cn('font-extrabold', isTeacher ? 'text-cyan-700 dark:text-cyan-300' : 'text-cyan-100')}>
                          {isTeacher ? 'Thầy Tùng' : 'Em'}
                        </span>
                        <span className={cn('text-[10px]', isTeacher ? 'text-muted-foreground' : 'text-cyan-100/80')}>
                          {(m.created_at || '').slice(0, 16).replace('T', ' ')}
                        </span>
                      </div>
                      {m.message && (
                        <p className="whitespace-pre-wrap break-words text-xs leading-relaxed sm:text-sm">
                          {m.message}
                        </p>
                      )}
                      {Array.isArray(m.attachments) && m.attachments.length > 0 && (
                        <div className="mt-2">
                          <AttachmentList attachments={m.attachments} dark={!isTeacher} />
                        </div>
                      )}
                    </div>
                  </div>
                );
              })
            )}
            <div ref={dmScrollEndRef} />
          </div>

          <form onSubmit={handleSendStudentDm} className="space-y-2.5 border-t border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            {dmError && (
              <div className="rounded-xl border border-rose-300 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-300">
                {dmError}
              </div>
            )}
            <FileAttachmentStager
              scope="dm"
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
                placeholder="Nhập tin nhắn trả lời Thầy Tùng..."
                maxLength={2000}
                className="w-full flex-1 rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-foreground focus:border-cyan-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
              <Button
                type="submit"
                disabled={dmSending || (!dmText.trim() && dmStagedFiles.length === 0)}
                className="btn-vibrant-sky h-10 shrink-0 rounded-xl px-5 text-xs font-extrabold disabled:opacity-50"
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
          </form>
        </DialogContent>
      </Dialog>

      {/* CHAPTER ARENA XP & LEADERBOARD */}
      <ArenaModal
        open={arenaOpen}
        onOpenChange={setArenaOpen}
        initialChapterId={arenaChapterId}
        allFlashcards={flashcards}
      />

      {/* CHAPTER MEMORY MATCH FLASHCARD GAME */}
      <FlashcardMatchModal
        open={!!gameChapter}
        onOpenChange={(o) => !o && setGameChapter(null)}
        chapterId={gameChapter?.id || ''}
        chapterTitle={gameChapter?.title || ''}
        pairs={gameChapter ? flashcards.filter((fc) => fc.chapter_id === gameChapter.id) : []}
        bestScore={gameChapter ? flashcardScores.find((sc) => sc.chapter_id === gameChapter.id) || null : null}
        onScoreSaved={(saved) => {
          setFlashcardScores((prev) => {
            const exists = prev.some((s) => s.chapter_id === saved.chapter_id);
            return exists
              ? prev.map((s) => (s.chapter_id === saved.chapter_id ? saved : s))
              : [...prev, saved];
          });
        }}
      />

      {/* Q&A IMAGE ZOOM DIALOG */}
      <Dialog open={!!qaZoomImage} onOpenChange={(o) => !o && setQaZoomImage(null)}>
        <DialogContent className="max-w-3xl p-3 sm:p-4">
          <DialogHeader>
            <DialogTitle className="text-sm">Ảnh hỏi đáp bài tập</DialogTitle>
          </DialogHeader>
          {qaZoomImage && (
            <div className="max-h-[78vh] overflow-auto rounded-lg bg-slate-100 p-2 dark:bg-slate-900">
              <img src={qaZoomImage} alt="Ảnh chi tiết" className="mx-auto max-h-[74vh] w-auto object-contain" />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
