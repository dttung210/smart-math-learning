import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { ArrowRight, ArrowUp, BookOpen, Box, Brain, Calculator, Check, ChevronDown, Compass, Download, Gamepad2, Home, Lock, Moon, Palette, PlusSquare, Settings, Share, Smartphone, Sun, Users, X } from 'lucide-react';
import brandLogoUrl from '@/assets/brand-logo.jpg';
import { HomeLanding } from '@/components/HomeLanding';
import { AuroraFluidBackground } from '@/components/ui/nexus-primitives';
import { cn } from '@/lib/utils';

function lazyWithRetry<T extends React.ComponentType<any>>(importer: () => Promise<{ default: T }>) {
  return lazy(async () => {
    try {
      const mod = await importer();
      sessionStorage.removeItem('sml_chunk_reloaded');
      return mod;
    } catch (err) {
      if (!sessionStorage.getItem('sml_chunk_reloaded')) {
        sessionStorage.setItem('sml_chunk_reloaded', '1');
        window.location.reload();
        return new Promise<{ default: T }>(() => {});
      }
      throw err;
    }
  });
}

const loadStudentPortal = () => import('@/components/StudentPortal').then((m) => ({ default: m.StudentPortal }));
const loadAdminDashboard = () => import('@/components/AdminDashboard').then((m) => ({ default: m.AdminDashboard }));
const loadForumView = () => import('@/components/ForumView').then((m) => ({ default: m.ForumView }));
const loadGameView = () => import('@/components/GameView').then((m) => ({ default: m.GameView }));
const loadTheoryLabView = () => import('@/components/TheoryLabView').then((m) => ({ default: m.TheoryLabView }));
const loadMathToolsView = () => import('@/components/MathToolsView').then((m) => ({ default: m.MathToolsView }));
const loadMathVerseView = () => import('@/components/MathVerseView').then((m) => ({ default: m.MathVerseView }));

const StudentPortal = lazyWithRetry(loadStudentPortal);
const AdminDashboard = lazyWithRetry(loadAdminDashboard);
const ForumView = lazyWithRetry(loadForumView);
const GameView = lazyWithRetry(loadGameView);
const TheoryLabView = lazyWithRetry(loadTheoryLabView);
const MathToolsView = lazyWithRetry(loadMathToolsView);
const MathVerseView = lazyWithRetry(loadMathVerseView);

function prefetchView(v: AppView) {
  if (v === 'student') void loadStudentPortal();
  else if (v === 'admin') void loadAdminDashboard();
  else if (v === 'forum') void loadForumView();
  else if (v === 'game') void loadGameView();
  else if (v === 'theory') void loadTheoryLabView();
  else if (v === 'tools') void loadMathToolsView();
  else if (v === 'mathverse') void loadMathVerseView();
}

type AppView = 'home' | 'student' | 'theory' | 'forum' | 'game' | 'tools' | 'mathverse' | 'admin';

const NAV_ITEMS: Array<{
  id: AppView;
  label: string;
  mobileLabel: string;
  icon: typeof Home;
}> = [
  { id: 'home', label: 'Trang chủ', mobileLabel: 'Trang chủ', icon: Home },
  { id: 'student', label: 'Học sinh', mobileLabel: 'Học sinh', icon: BookOpen },
  { id: 'theory', label: 'Lý thuyết', mobileLabel: 'Lý thuyết', icon: Brain },
  { id: 'game', label: 'Trò chơi', mobileLabel: 'Trò chơi', icon: Gamepad2 },
  { id: 'tools', label: 'Công cụ', mobileLabel: 'Công cụ', icon: Calculator },
  { id: 'mathverse', label: 'MathVerse', mobileLabel: '3D', icon: Box },
  { id: 'forum', label: 'Diễn đàn', mobileLabel: 'Diễn đàn', icon: Users },
  { id: 'admin', label: 'Giáo viên', mobileLabel: 'Giáo viên', icon: Settings },
];

const TAB_ACTIVE_GRADIENTS: Record<AppView, string> = {
  home: 'bg-gradient-to-r from-sky-600 to-indigo-600 shadow-md shadow-indigo-500/25',
  student: 'bg-gradient-to-r from-cyan-600 to-emerald-600 shadow-md shadow-teal-500/25',
  theory: 'bg-gradient-to-r from-violet-600 to-pink-600 shadow-md shadow-violet-500/25',
  game: 'bg-gradient-to-r from-amber-500 to-orange-600 shadow-md shadow-orange-500/25',
  tools: 'bg-gradient-to-r from-cyan-500 to-indigo-600 shadow-md shadow-cyan-500/25',
  mathverse: 'bg-gradient-to-r from-cyan-500 to-indigo-600 shadow-md shadow-cyan-500/25',
  forum: 'bg-gradient-to-r from-rose-500 to-orange-500 shadow-md shadow-rose-500/25',
  admin: 'bg-gradient-to-r from-emerald-600 to-blue-700 shadow-md shadow-emerald-500/25',
};

const TAB_ICON_ACCENTS: Record<AppView, string> = {
  home: 'text-sky-600 dark:text-sky-400',
  student: 'text-teal-600 dark:text-teal-400',
  theory: 'text-violet-600 dark:text-violet-400',
  game: 'text-amber-600 dark:text-amber-400',
  tools: 'text-cyan-600 dark:text-cyan-400',
  mathverse: 'text-cyan-600 dark:text-cyan-400',
  forum: 'text-rose-600 dark:text-rose-400',
  admin: 'text-blue-600 dark:text-blue-400',
};

function PageSkeleton() {
  return (
    <div className="space-y-5 animate-pulse">
      <div className="h-24 rounded-3xl bg-white/70 dark:bg-slate-800/50" />
      <div className="grid gap-5 md:grid-cols-2">
        <div className="h-64 rounded-3xl bg-white/70 dark:bg-slate-800/50" />
        <div className="h-64 rounded-3xl bg-white/70 dark:bg-slate-800/50" />
      </div>
    </div>
  );
}

type PaletteId = 'ocean' | 'royal' | 'emerald';

const COLOR_PALETTES: Array<{ id: PaletteId; label: string; dot: string }> = [
  { id: 'ocean', label: 'Navy – Ngọc Lam (Mặc định)', dot: 'bg-[#0284C7] dark:bg-sky-400' },
  { id: 'royal', label: 'Xanh Hoàng Gia', dot: 'bg-[#1D4ED8] dark:bg-blue-400' },
  { id: 'emerald', label: 'Lục Bảo Học Thuật', dot: 'bg-[#0F766E] dark:bg-teal-400' },
];

function normalizePalette(raw: string | null): PaletteId {
  if (raw === 'royal' || raw === 'blue') return 'royal';
  if (raw === 'emerald') return 'emerald';
  return 'ocean';
}

export default function App() {
  const [view, setView] = useState<AppView>(() => {
    const p = window.location.pathname;
    if (p.startsWith('/admin')) return 'admin';
    if (p.startsWith('/forum')) return 'forum';
    if (p.startsWith('/theory-lab')) return 'theory';
    if (p.startsWith('/tools')) return 'tools';
    if (p.startsWith('/mathverse')) return 'mathverse';
    if (p.startsWith('/game')) return 'game';
    if (p.startsWith('/student')) return 'student';
    return 'home';
  });

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      const saved = window.localStorage.getItem('sml_theme');
      if (saved === 'dark') return true;
      return false;
    } catch {
      return false;
    }
  });
  const [palette, setPalette] = useState<PaletteId>(() => {
    try {
      return normalizePalette(window.localStorage.getItem('sml_palette'));
    } catch {
      return 'ocean';
    }
  });
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [exploreOpen, setExploreOpen] = useState(false);
  const exploreMenuRef = useRef<HTMLDivElement | null>(null);
  const paletteMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!paletteOpen && !exploreOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node | null;
      if (exploreOpen && exploreMenuRef.current && target && !exploreMenuRef.current.contains(target)) {
        setExploreOpen(false);
      }
      if (paletteOpen && paletteMenuRef.current && target && !paletteMenuRef.current.contains(target)) {
        setPaletteOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setExploreOpen(false);
        setPaletteOpen(false);
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [paletteOpen, exploreOpen]);
  const [pendingVideoId, setPendingVideoId] = useState<string | null>(null);
  const [remediationContext, setRemediationContext] = useState<{
    lessonTitle: string;
    chapterTitle: string;
  } | null>(null);
  const [theoryDiagnosticSession, setTheoryDiagnosticSession] = useState<any>(null);
  const [theoryWatchedVideoIds, setTheoryWatchedVideoIds] = useState<string[]>([]);
  const [logoFailed, setLogoFailed] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);

  useEffect(() => {
    let active = true;
    const checkAuth = () => {
      fetch('/api/home/summary', { credentials: 'include' })
        .then((r) => r.json())
        .then((d) => {
          if (!active) return;
          setIsAuthenticated(Boolean(d?.ok && d?.authenticated));
          setAuthChecked(true);
        })
        .catch(() => {
          if (!active) return;
          setIsAuthenticated(false);
          setAuthChecked(true);
        });
    };
    checkAuth();
    window.addEventListener('sml-auth-changed', checkAuth);
    return () => {
      active = false;
      window.removeEventListener('sml-auth-changed', checkAuth);
    };
  }, []);

  const isProtectedView = (v: AppView) =>
    v === 'theory' || v === 'game' || v === 'tools' || v === 'mathverse' || v === 'forum';
  const visibleNavItems = isAuthenticated
    ? NAV_ITEMS
    : NAV_ITEMS.filter((item) => item.id === 'home' || item.id === 'student' || item.id === 'admin');
  const desktopPrimaryNav = visibleNavItems.filter((item) => item.id !== 'tools' && item.id !== 'mathverse');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  useEffect(() => {
    document.documentElement.dataset.palette = palette;
  }, [palette]);

  const selectPalette = (next: PaletteId) => {
    setPalette(next);
    setPaletteOpen(false);
    try {
      window.localStorage.setItem('sml_palette', next);
    } catch {}
  };

  useEffect(() => {
    const onPop = () => {
      const p = window.location.pathname;
      if (p.startsWith('/admin')) setView('admin');
      else if (p.startsWith('/forum')) setView('forum');
      else if (p.startsWith('/theory-lab')) setView('theory');
      else if (p.startsWith('/tools')) setView('tools');
      else if (p.startsWith('/mathverse')) setView('mathverse');
      else if (p.startsWith('/game')) setView('game');
      else if (p.startsWith('/student')) setView('student');
      else setView('home');
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const [installPrompt, setInstallPrompt] = useState<any>(null);
  const [installModalOpen, setInstallModalOpen] = useState(false);
  const [isStandalone, setIsStandalone] = useState(false);
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    try {
      const standalone =
        window.matchMedia('(display-mode: standalone)').matches ||
        Boolean((window.navigator as any).standalone);
      setIsStandalone(standalone);
      const ua = window.navigator.userAgent || '';
      setIsIOS(/iPad|iPhone|iPod/.test(ua) || (ua.includes('Mac') && 'ontouchend' in document));
    } catch {}
    const onPrompt = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e);
    };
    const onInstalled = () => {
      setIsStandalone(true);
      setInstallPrompt(null);
      setInstallModalOpen(false);
    };
    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  async function handleInstallAppClick() {
    if (installPrompt) {
      try {
        await installPrompt.prompt();
        const choice = await installPrompt.userChoice;
        if (choice?.outcome === 'accepted') {
          setInstallPrompt(null);
          return;
        }
      } catch {}
    }
    setInstallModalOpen(true);
  }

  function toggleDarkMode() {
    setDarkMode((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem('sml_theme', next ? 'dark' : 'light');
      } catch {}
      return next;
    });
  }

  function navigate(next: AppView) {
    setExploreOpen(false);
    setPaletteOpen(false);
    if (next !== 'student') {
      setRemediationContext(null);
    }
    const target: AppView = !isAuthenticated && isProtectedView(next) ? 'student' : next;
    setView(target);
    const path =
      target === 'admin'
        ? '/admin'
        : target === 'forum'
          ? '/forum'
          : target === 'theory'
            ? '/theory-lab'
            : target === 'tools'
              ? '/tools'
              : target === 'mathverse'
                ? '/mathverse'
                : target === 'game'
                  ? '/game'
                  : target === 'student'
                    ? '/student'
                    : '/';
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <MotionConfig reducedMotion="user">
    <div className="relative flex min-h-screen flex-col overflow-x-clip text-foreground transition-colors">
      <AuroraFluidBackground />

      {/* Vibrant Gradient Studio — Full-width Sticky Header + 2px Rainbow Bottom Bar */}
      <header className="pwa-safe-top sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md dark:bg-[#0B1120]/95">
        <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-2 px-3 sm:px-5">
          <button
            type="button"
            onClick={() => navigate('home')}
            className="group flex shrink-0 items-center gap-2 text-left"
          >
            <div className="relative shrink-0">
              {logoFailed ? (
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-sky-600 to-indigo-600 text-xs font-extrabold tracking-tight text-white shadow-sm ring-2 ring-sky-500/35">
                  TT
                </div>
              ) : (
                <img
                  src={brandLogoUrl}
                  alt="Toán Thầy Tùng"
                  onError={() => setLogoFailed(true)}
                  className="h-9 w-9 rounded-full bg-[#FCF9EC] object-cover shadow-sm ring-2 ring-primary/35 transition-transform duration-200 group-hover:scale-105"
                />
              )}
            </div>
            <div className="min-w-0">
              <strong className="block whitespace-nowrap text-xs font-extrabold tracking-tight text-foreground sm:text-sm">
                TOÁN <span className="bg-gradient-to-r from-sky-600 to-indigo-600 bg-clip-text text-transparent dark:from-sky-400 dark:to-indigo-400">THẦY TÙNG</span>
              </strong>
              <small className="hidden truncate text-[10px] font-medium text-muted-foreground 2xl:block">
                Học Toán THCS &amp; Ôn thi vào 10
              </small>
            </div>
          </button>

          {/* Adaptive Navigation: Desktop Multi-Accent Vibrant Pill Rail <-> Mobile Floating Bottom Dock */}
          <nav
            aria-label="Điều hướng chính"
            className={cn(
              'vision-pill-nav pwa-safe-bottom fixed inset-x-2 bottom-3 z-50 rounded-2xl p-1.5 md:static md:flex md:shrink-0 md:items-center md:gap-0.5 md:overflow-visible md:rounded-full md:border md:border-slate-200/90 md:bg-slate-100/90 md:p-1 md:shadow-none dark:md:border-slate-800 dark:md:bg-slate-900/80 dark:md:shadow-none lg:gap-1',
              isAuthenticated ? 'flex items-center justify-between gap-0.5 overflow-x-auto no-scrollbar' : 'grid grid-cols-3'
            )}
          >
            {visibleNavItems.map((item) => {
              const Icon = item.icon;
              const isActive = view === item.id;
              const isInDesktopDropdown = item.id === 'tools' || item.id === 'mathverse';
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={isActive ? 'page' : undefined}
                  onMouseEnter={() => prefetchView(item.id)}
                  onFocus={() => prefetchView(item.id)}
                  onClick={() => navigate(item.id)}
                  className={cn(
                    'relative z-0 flex shrink-0 flex-col items-center justify-center gap-0.5 whitespace-nowrap rounded-xl px-1.5 py-1.5 text-[9.5px] font-bold transition-[color,background-color,transform] duration-150 md:flex-row md:gap-1.5 md:rounded-full md:px-2.5 md:py-1.5 md:text-xs lg:px-3 xl:px-3.5',
                    isInDesktopDropdown && 'md:hidden',
                    isAuthenticated && 'min-w-[46px] md:min-w-0',
                    isActive
                      ? 'text-white'
                      : 'text-slate-700 hover:bg-white/90 hover:text-slate-950 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-white'
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="appNavPill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className={cn(
                        'absolute inset-0 -z-10 rounded-xl md:rounded-full',
                        TAB_ACTIVE_GRADIENTS[item.id]
                      )}
                    />
                  )}
                  <Icon
                    className={cn(
                      'h-3.5 w-3.5 shrink-0 xl:h-4 xl:w-4',
                      isActive ? 'text-white' : TAB_ICON_ACCENTS[item.id]
                    )}
                  />
                  <span className="md:hidden">{item.mobileLabel}</span>
                  <span className="hidden md:inline">{item.label}</span>
                </button>
              );
            })}

            {/* Desktop "Khám phá ▾" dropdown for Công cụ & MathVerse (keeps Navbar super roomy on 1024-1280px) */}
            {isAuthenticated && desktopPrimaryNav.length > 0 && (
              <div ref={exploreMenuRef} className="relative hidden md:block">
                <button
                  type="button"
                  aria-expanded={exploreOpen}
                  aria-current={view === 'tools' || view === 'mathverse' ? 'page' : undefined}
                  onClick={() => {
                    setExploreOpen((v) => !v);
                    setPaletteOpen(false);
                  }}
                  onMouseEnter={() => {
                    prefetchView('tools');
                    prefetchView('mathverse');
                  }}
                  className={cn(
                    'relative z-0 flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1.5 text-xs font-bold transition-[color,background-color,transform] duration-150 lg:px-3 xl:px-3.5',
                    view === 'tools' || view === 'mathverse'
                      ? 'text-white'
                      : 'text-slate-700 hover:bg-white/90 hover:text-slate-950 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-white'
                  )}
                >
                  {(view === 'tools' || view === 'mathverse') && (
                    <motion.span
                      layoutId="appNavPill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-cyan-500 to-indigo-600 shadow-md shadow-cyan-500/25"
                    />
                  )}
                  <Compass
                    className={cn(
                      'h-3.5 w-3.5 shrink-0 xl:h-4 xl:w-4',
                      view === 'tools' || view === 'mathverse' ? 'text-white' : 'text-cyan-600 dark:text-cyan-400'
                    )}
                  />
                  <span>Khám phá</span>
                  <ChevronDown className={cn('h-3.5 w-3.5 transition-transform duration-150', exploreOpen && 'rotate-180')} />
                </button>
                <AnimatePresence>
                  {exploreOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 6, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 4, scale: 0.97 }}
                      transition={{ duration: 0.14, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute right-0 top-11 z-50 w-56 rounded-2xl border-[1.5px] border-slate-200 bg-white p-2 text-popover-foreground shadow-xl dark:border-slate-700 dark:bg-[#162032] lg:left-0 lg:right-auto"
                    >
                      <button
                        type="button"
                        onClick={() => navigate('tools')}
                        className={cn(
                          'flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-xs font-extrabold transition',
                          view === 'tools'
                            ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-sm'
                            : 'text-slate-700 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-white'
                        )}
                      >
                        <Calculator className={cn('h-4 w-4 shrink-0', view === 'tools' ? 'text-white' : 'text-cyan-600 dark:text-cyan-400')} />
                        <div>
                          <div>Công cụ Toán</div>
                          <div className="text-[10px] font-medium opacity-75">GeoGebra 3D/2D &amp; Vinacal</div>
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() => navigate('mathverse')}
                        className={cn(
                          'mt-1 flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-xs font-extrabold transition',
                          view === 'mathverse'
                            ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-sm'
                            : 'text-slate-700 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-white'
                        )}
                      >
                        <Box className={cn('h-4 w-4 shrink-0', view === 'mathverse' ? 'text-white' : 'text-indigo-600 dark:text-indigo-400')} />
                        <div>
                          <div>MathVerse 3D</div>
                          <div className="text-[10px] font-medium opacity-75">Bảo tàng &amp; 35 Kỳ Quan 3D</div>
                        </div>
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}
          </nav>

          <div className="flex shrink-0 items-center gap-1.5">
            {!isStandalone && (
              <button
                type="button"
                onClick={() => void handleInstallAppClick()}
                className="inline-flex h-9 shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-full border border-primary/40 bg-primary/10 px-2.5 text-xs font-extrabold text-primary transition hover:bg-primary/15"
                title="Cài ứng dụng Toán Thầy Tùng lên điện thoại / máy tính"
                aria-label="Cài ứng dụng Toán Thầy Tùng"
              >
                <Download className="h-3.5 w-3.5 shrink-0" />
                <span className="inline md:hidden 2xl:inline">Cài App</span>
              </button>
            )}
            <div ref={paletteMenuRef} className="relative">
              <button
                type="button"
                aria-expanded={paletteOpen}
                onClick={() => {
                  setPaletteOpen((v) => !v);
                  setExploreOpen(false);
                }}
                aria-label="Chọn gói màu sắc"
                title="Chọn 3 gói màu chủ đạo"
                className="flex h-9 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-slate-200/90 bg-white px-2.5 text-xs font-extrabold text-slate-700 transition hover:border-primary hover:text-slate-950 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-primary dark:hover:text-white"
              >
                <Palette className="h-4 w-4 shrink-0 text-primary" />
                <span className="hidden 2xl:inline">Gói màu</span>
              </button>
              <AnimatePresence>
                {paletteOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 4, scale: 0.97 }}
                    transition={{ duration: 0.14, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute right-0 top-12 z-50 w-64 rounded-2xl border-[1.5px] border-slate-200 bg-white p-3 text-popover-foreground shadow-xl dark:border-slate-700 dark:bg-[#162032]"
                  >
                    <div className="flex items-center justify-between px-1 pb-2">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-muted-foreground">
                        3 Gói Màu Chủ Đạo
                      </span>
                      <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-bold text-primary">
                        60–30–10
                      </span>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      {COLOR_PALETTES.map((p) => {
                        const isPicked = palette === p.id;
                        return (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => selectPalette(p.id)}
                            className={cn(
                              'flex w-full items-center gap-2.5 rounded-xl border px-3 py-2 text-left text-xs font-bold transition',
                              isPicked
                                ? 'border-primary bg-primary/10 text-foreground shadow-2xs ring-1 ring-primary/25'
                                : 'border-slate-200/80 bg-slate-50/70 text-foreground hover:border-primary/50 hover:bg-slate-100 dark:border-slate-700/80 dark:bg-slate-900/60 dark:hover:bg-slate-800'
                            )}
                          >
                            <span
                              className={cn(
                                'flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-white shadow-xs',
                                p.dot
                              )}
                            >
                              {isPicked && <Check className="h-3 w-3 stroke-[3]" />}
                            </span>
                            <span className="truncate">{p.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <button
              type="button"
              onClick={toggleDarkMode}
              aria-label={darkMode ? 'Chuyển sang chế độ sáng' : 'Chuyển sang chế độ tối'}
              title={darkMode ? 'Đang ở Chế độ Tối • Bấm để chuyển sang Chế độ Sáng' : 'Đang ở Chế độ Sáng • Bấm để chuyển sang Chế độ Tối'}
              className="flex h-9 shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-full border border-slate-200/90 bg-white px-2.5 text-xs font-extrabold text-slate-700 transition-all hover:border-primary hover:text-slate-950 dark:border-slate-700 dark:bg-slate-900 dark:text-amber-300 dark:hover:border-primary"
            >
              {darkMode ? <Sun className="h-4 w-4 shrink-0" /> : <Moon className="h-4 w-4 shrink-0" />}
              <span className="hidden 2xl:inline">{darkMode ? 'Sáng' : 'Tối'}</span>
            </button>
            {view === 'home' && !isAuthenticated && (
              <button
                type="button"
                onClick={() => navigate('student')}
                className="editorial-btn-primary hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-extrabold lg:inline-flex"
              >
                Vào học <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
        {/* 2px Vibrant Rainbow Accent Bar under Sticky Header */}
        <div
          aria-hidden="true"
          className="header-rainbow-bar h-[2px] w-full bg-gradient-to-r from-sky-500 via-emerald-500 to-violet-600"
        />
      </header>

      <main
        className={cn(
          'w-full flex-1',
          view !== 'home' && 'mx-auto max-w-[1440px] px-3 pb-28 pt-5 sm:px-6 sm:pt-6 md:pb-12'
        )}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={view}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
        {view === 'home' && (
          <HomeLanding
            isAuthenticated={isAuthenticated}
            onGoStudent={() => navigate('student')}
            onGoAdmin={() => navigate('admin')}
            onGoGame={() => navigate('game')}
            onGoForum={() => navigate('forum')}
            onGoMathVerse={() => navigate('mathverse')}
          />
        )}
        {isProtectedView(view) && !authChecked && <PageSkeleton />}
        {isProtectedView(view) && authChecked && !isAuthenticated && (
          <section className="nexus-glass mx-auto max-w-xl rounded-[2rem] p-6 text-center sm:p-10">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-500/15 text-amber-600 dark:text-amber-300">
              <Lock className="h-7 w-7" />
            </div>
            <h1 className="mt-4 text-xl font-extrabold text-foreground sm:text-2xl">
              Khu vực dành riêng cho thành viên lớp học
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Em vui lòng đăng nhập bằng <strong>Mã Học sinh</strong> do Thầy Tùng cấp để mở khóa đầy đủ <strong>Kho Trò chơi</strong>, <strong>Vũ Trụ 3D MathVerse</strong> và <strong>Diễn đàn Hỏi bài</strong>.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => navigate('student')}
                className="nexus-glow-btn inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-extrabold text-primary-foreground transition hover:brightness-110"
              >
                Đăng nhập Học sinh ngay <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate('admin')}
                className="nexus-glass inline-flex h-11 items-center gap-2 rounded-full px-5 text-xs font-bold text-foreground transition hover:border-primary/60"
              >
                <Settings className="h-4 w-4" /> Khu vực Giáo viên
              </button>
            </div>
          </section>
        )}
        {view === 'theory' && isAuthenticated && (
          <Suspense fallback={<PageSkeleton />}>
            <TheoryLabView
              savedSession={theoryDiagnosticSession}
              onSaveSession={setTheoryDiagnosticSession}
              sessionWatchedVideoIds={theoryWatchedVideoIds}
              onClearSessionWatched={() => setTheoryWatchedVideoIds([])}
              onWatchVideo={(videoId, context) => {
                setPendingVideoId(videoId);
                setRemediationContext(context || null);
                navigate('student');
              }}
              onGoStudent={() => navigate('student')}
            />
          </Suspense>
        )}
        {view === 'tools' && isAuthenticated && (
          <Suspense fallback={<PageSkeleton />}>
            <MathToolsView />
          </Suspense>
        )}
        {view === 'mathverse' && isAuthenticated && (
          <Suspense fallback={<PageSkeleton />}>
            <MathVerseView onGoGame={() => navigate('game')} onGoStudent={() => navigate('student')} />
          </Suspense>
        )}
        {view === 'student' && (
          <Suspense fallback={<PageSkeleton />}>
            <StudentPortal
              initialVideoId={pendingVideoId}
              onConsumedInitialVideo={() => setPendingVideoId(null)}
              remediationContext={remediationContext}
              onDismissRemediation={() => setRemediationContext(null)}
              onBackToTheoryLab={() => navigate('theory')}
              onMarkTheoryVideoWatched={(vidId) =>
                setTheoryWatchedVideoIds((prev) => (prev.includes(vidId) ? prev : [...prev, vidId]))
              }
            />
          </Suspense>
        )}
        {view === 'forum' && isAuthenticated && (
          <Suspense fallback={<PageSkeleton />}>
            <ForumView onGoStudent={() => navigate('student')} onGoAdmin={() => navigate('admin')} />
          </Suspense>
        )}
        {view === 'game' && isAuthenticated && (
          <Suspense fallback={<PageSkeleton />}>
            <GameView onGoStudent={() => navigate('student')} />
          </Suspense>
        )}
        {view === 'admin' && (
          <Suspense fallback={<PageSkeleton />}>
            <AdminDashboard />
          </Suspense>
        )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* MOBILE PWA INSTALL GUIDE MODAL (iPhone Safari & Android Chrome) */}
      {installModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/70 p-3 backdrop-blur-sm sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Hướng dẫn cài ứng dụng Toán Thầy Tùng"
        >
          <div className="w-full max-w-md overflow-hidden rounded-3xl border-2 border-teal-400/70 bg-white shadow-2xl dark:border-teal-500/60 dark:bg-[#162033]">
            <div className="flex items-center justify-between bg-gradient-to-r from-teal-700 to-emerald-700 px-5 py-4 text-white">
              <div className="flex items-center gap-3">
                <img
                  src={brandLogoUrl}
                  alt="Toán Thầy Tùng"
                  className="h-11 w-11 rounded-2xl bg-[#FCF9EC] object-cover ring-2 ring-white/40"
                />
                <div>
                  <div className="text-sm font-extrabold">Cài App Toán Thầy Tùng</div>
                  <div className="text-[11px] text-teal-100">Mở toàn màn hình mượt mà như App thật</div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setInstallModalOpen(false)}
                className="rounded-xl bg-white/15 p-1.5 text-white hover:bg-white/25"
                aria-label="Đóng hướng dẫn cài App"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4 p-5 text-sm text-slate-800 dark:text-slate-100">
              {isIOS ? (
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-extrabold text-sky-800 dark:bg-sky-950 dark:text-sky-300">
                    <Smartphone className="h-3.5 w-3.5" /> Hướng dẫn cho iPhone / iPad (Safari)
                  </div>
                  <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-[#1E293B]">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-teal-600 text-xs font-black text-white">
                      1
                    </span>
                    <div className="text-xs leading-relaxed">
                      Bấm nút <strong>Chia sẻ</strong>{' '}
                      <span className="inline-flex items-center rounded bg-sky-600 px-1.5 py-0.5 text-white">
                        <Share className="h-3 w-3" />
                      </span>{' '}
                      ở thanh dưới cùng của trình duyệt <strong>Safari</strong>.
                    </div>
                  </div>
                  <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-[#1E293B]">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-teal-600 text-xs font-black text-white">
                      2
                    </span>
                    <div className="text-xs leading-relaxed">
                      Cuộn xuống chọn{' '}
                      <span className="inline-flex items-center gap-1 rounded bg-slate-900 px-2 py-0.5 font-bold text-white">
                        <PlusSquare className="h-3 w-3" /> Thêm vào MH chính
                      </span>{' '}
                      → bấm <strong>Thêm</strong> ở góc trên phải!
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-extrabold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                    <Smartphone className="h-3.5 w-3.5" /> Hướng dẫn cho Android (Chrome) &amp; iPhone
                  </div>
                  <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-[#1E293B]">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-xs font-black text-white">
                      1
                    </span>
                    <div className="text-xs leading-relaxed">
                      <strong>Trên Android (Chrome):</strong> Bấm biểu tượng <strong>⋮</strong> (góc trên phải) → chọn{' '}
                      <strong>Cài đặt ứng dụng / Thêm vào màn hình chính</strong>.
                    </div>
                  </div>
                  <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-[#1E293B]">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 text-xs font-black text-white">
                      2
                    </span>
                    <div className="text-xs leading-relaxed">
                      <strong>Trên iPhone (Safari):</strong> Bấm nút <strong>Chia sẻ (↑)</strong> → chọn{' '}
                      <strong>Thêm vào MH chính</strong> → bấm <strong>Thêm</strong>.
                    </div>
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={() => setInstallModalOpen(false)}
                className="w-full rounded-2xl bg-teal-600 py-2.5 text-xs font-extrabold text-white shadow hover:bg-teal-500"
              >
                Đã hiểu!
              </button>
            </div>
          </div>
        </div>
      )}

      <footer
        className={cn(
          'border-t border-slate-200/90 bg-white pb-24 pt-8 text-xs text-muted-foreground dark:border-slate-800 dark:bg-[#0B1120] md:pb-8',
          view !== 'home' && 'mt-6'
        )}
      >
        <div className="mx-auto grid max-w-[1320px] gap-6 px-5 sm:px-6 md:grid-cols-3 md:items-start">
          {/* Cột 1: Thương hiệu */}
          <div className="space-y-2.5">
            <div className="flex items-center gap-2.5">
              <img
                src={brandLogoUrl}
                alt="Toán Thầy Tùng"
                className="h-8 w-8 rounded-full bg-[#FCF9EC] object-cover ring-2 ring-primary/35"
              />
              <div>
                <div className="font-display text-sm font-extrabold tracking-tight text-foreground">
                  TOÁN <span className="text-primary">THẦY TÙNG</span>
                </div>
                <div className="text-[11px] font-medium text-muted-foreground">
                  Toán THCS 6–9 &amp; Ôn thi vào 10 (SGK KNTT)
                </div>
              </div>
            </div>
            <p className="max-w-xs text-[11px] leading-relaxed text-muted-foreground">
              Không gian học Toán trực quan kết hợp Video 16:9, Infographic, Phòng Lý thuyết chẩn đoán &amp; Đấu trường 4 Ải.
            </p>
          </div>

          {/* Cột 2: Liên kết nhanh */}
          <div className="space-y-2">
            <div className="text-[10px] font-extrabold uppercase tracking-wider text-foreground">
              Điều hướng nhanh
            </div>
            <div className="flex flex-wrap gap-2">
              {visibleNavItems.map((item) => (
                <button
                  key={`footer-${item.id}`}
                  type="button"
                  onClick={() => navigate(item.id)}
                  className="rounded-full border border-border/80 bg-card px-3 py-1 text-[11px] font-bold text-foreground transition hover:border-primary hover:text-primary"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Cột 3: Trạng thái & Lên đầu trang */}
          <div className="flex flex-col items-start gap-3 md:items-end">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Hệ thống ổn định • Miễn phí 100% lớp học
            </div>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-1.5 text-[11px] font-extrabold text-foreground transition hover:border-primary hover:text-primary"
            >
              <ArrowUp className="h-3.5 w-3.5" /> Lên đầu trang
            </button>
          </div>
        </div>
      </footer>
    </div>
    </MotionConfig>
  );
}
