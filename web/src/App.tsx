import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { ArrowRight, ArrowUp, BookOpen, Box, Brain, Calculator, Check, ChevronDown, ChevronLeft, ChevronRight, Compass, Download, Gamepad2, Home, Lock, Menu, Moon, Palette, PlusSquare, Settings, Share, Smartphone, Sun, User, Users, X } from 'lucide-react';
import brandLogoUrl from '@/assets/brand-logo.jpg';
import { HomeLanding } from '@/components/HomeLanding';
import { HomeLeaderboardSection } from '@/components/HomeLeaderboardSection';
import { CartoonIcon } from '@/components/ui/CartoonIcon';
import { CartoonHeroAvatar } from '@/components/avatar/CartoonHeroAvatar';
import { HeroIdentityHeaderCard } from '@/components/avatar/HeroIdentityHeaderCard';
import { WardrobeShopModal } from '@/components/avatar/WardrobeShopModal';
import { AuroraFluidBackground } from '@/components/ui/nexus-primitives';
import { getStudentWardrobe } from '@/lib/api';
import { getDefaultWardrobeState, type StudentWardrobeState } from '@/lib/wardrobeCatalog';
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
const loadExamRoomView = () => import('@/components/ExamRoomView').then((m) => ({ default: m.ExamRoomView }));
const loadAdminDashboard = () => import('@/components/AdminDashboard').then((m) => ({ default: m.AdminDashboard }));
const loadForumView = () => import('@/components/ForumView').then((m) => ({ default: m.ForumView }));
const loadGameView = () => import('@/components/GameView').then((m) => ({ default: m.GameView }));
const loadTheoryLabView = () => import('@/components/TheoryLabView').then((m) => ({ default: m.TheoryLabView }));
const loadMathToolsView = () => import('@/components/MathToolsView').then((m) => ({ default: m.MathToolsView }));
const loadMathVerseView = () => import('@/components/MathVerseView').then((m) => ({ default: m.MathVerseView }));

const StudentPortal = lazyWithRetry(loadStudentPortal);
const ExamRoomView = lazyWithRetry(loadExamRoomView);
const AdminDashboard = lazyWithRetry(loadAdminDashboard);
const ForumView = lazyWithRetry(loadForumView);
const GameView = lazyWithRetry(loadGameView);
const TheoryLabView = lazyWithRetry(loadTheoryLabView);
const MathToolsView = lazyWithRetry(loadMathToolsView);
const MathVerseView = lazyWithRetry(loadMathVerseView);

function prefetchView(v: AppView) {
  if (v === 'student') void loadStudentPortal();
  else if (v === 'exam') void loadExamRoomView();
  else if (v === 'admin') void loadAdminDashboard();
  else if (v === 'forum') void loadForumView();
  else if (v === 'game') void loadGameView();
  else if (v === 'theory') void loadTheoryLabView();
  else if (v === 'tools') void loadMathToolsView();
  else if (v === 'mathverse') void loadMathVerseView();
}

type AppView = 'home' | 'student' | 'exam' | 'theory' | 'forum' | 'game' | 'tools' | 'mathverse' | 'admin';

const NAV_ITEMS: Array<{
  id: AppView;
  label: string;
  mobileLabel: string;
  icon: typeof Home;
  cartoonIcon: string;
}> = [
  { id: 'home', label: 'Trang chủ', mobileLabel: 'Trang chủ', icon: Home, cartoonIcon: 'house' },
  { id: 'student', label: 'Học sinh', mobileLabel: 'Học sinh', icon: BookOpen, cartoonIcon: 'graduation-cap' },
  { id: 'exam', label: 'Luyện thi', mobileLabel: 'Thi', icon: BookOpen, cartoonIcon: 'books' },
  { id: 'theory', label: 'Lý thuyết', mobileLabel: 'Lý thuyết', icon: Brain, cartoonIcon: 'brain' },
  { id: 'game', label: 'Trò chơi', mobileLabel: 'Trò chơi', icon: Gamepad2, cartoonIcon: 'video-game' },
  { id: 'tools', label: 'Công cụ', mobileLabel: 'Công cụ', icon: Calculator, cartoonIcon: 'abacus' },
  { id: 'mathverse', label: 'MathVerse', mobileLabel: '3D', icon: Box, cartoonIcon: 'ringed-planet' },
  { id: 'forum', label: 'Diễn đàn', mobileLabel: 'Diễn đàn', icon: Users, cartoonIcon: 'sparkles' },
  { id: 'admin', label: 'Giáo viên', mobileLabel: 'Giáo viên', icon: Settings, cartoonIcon: 'school' },
];

const TAB_STUDIO_THEME: Record<
  AppView,
  {
    icon: string;
    active: string;
    dot: string;
  }
> = {
  home: {
    icon: 'text-amber-400',
    active: 'bg-amber-500/20 text-amber-200 ring-1 ring-amber-400/45 shadow-sm',
    dot: 'bg-amber-400',
  },
  student: {
    icon: 'text-cyan-400',
    active: 'bg-cyan-500/20 text-cyan-200 ring-1 ring-cyan-400/45 shadow-sm',
    dot: 'bg-cyan-400',
  },
  exam: {
    icon: 'text-sky-400',
    active: 'bg-sky-500/20 text-sky-200 ring-1 ring-sky-400/45 shadow-sm',
    dot: 'bg-sky-400',
  },
  theory: {
    icon: 'text-violet-400',
    active: 'bg-violet-500/20 text-violet-200 ring-1 ring-violet-400/45 shadow-sm',
    dot: 'bg-violet-400',
  },
  game: {
    icon: 'text-rose-400',
    active: 'bg-rose-500/20 text-rose-200 ring-1 ring-rose-400/45 shadow-sm',
    dot: 'bg-rose-400',
  },
  tools: {
    icon: 'text-teal-400',
    active: 'bg-teal-500/20 text-teal-200 ring-1 ring-teal-400/45 shadow-sm',
    dot: 'bg-teal-400',
  },
  mathverse: {
    icon: 'text-teal-300',
    active: 'bg-teal-500/20 text-teal-100 ring-1 ring-teal-300/45 shadow-sm',
    dot: 'bg-teal-300',
  },
  forum: {
    icon: 'text-emerald-400',
    active: 'bg-emerald-500/20 text-emerald-200 ring-1 ring-emerald-400/45 shadow-sm',
    dot: 'bg-emerald-400',
  },
  admin: {
    icon: 'text-indigo-400',
    active: 'bg-indigo-500/20 text-indigo-200 ring-1 ring-indigo-400/45 shadow-sm',
    dot: 'bg-indigo-400',
  },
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

type PaletteId =
  | 'genshin-teyvat'
  | 'mondstadt-anemo'
  | 'liyue-geo'
  | 'inazuma-electro'
  | 'sumeru-dendro'
  | 'fontaine-hydro'
  | 'natlan-pyro';

const COLOR_PALETTES: Array<{ id: PaletteId; shortLabel: string; label: string; dot: string; dot2: string }> = [
  { id: 'genshin-teyvat', shortLabel: '✦ Celestia', label: '✦ Celestia — Bầu Trời Hoàng Kim', dot: 'bg-[#1E2D52]', dot2: 'bg-[#D3BC8E]' },
  { id: 'mondstadt-anemo', shortLabel: '🍃 Mondstadt', label: '🍃 Mondstadt — Thành Phố Tự Do', dot: 'bg-[#0D9488]', dot2: 'bg-[#38BDF8]' },
  { id: 'liyue-geo', shortLabel: '🪨 Liyue', label: '🪨 Liyue — Cảng Đá Hoàng Hôn', dot: 'bg-[#B45309]', dot2: 'bg-[#F59E0B]' },
  { id: 'inazuma-electro', shortLabel: '⚡ Inazuma', label: '⚡ Inazuma — Xứ Sở Hoa Anh Đào', dot: 'bg-[#6D28D9]', dot2: 'bg-[#F472B6]' },
  { id: 'sumeru-dendro', shortLabel: '🌿 Sumeru', label: '🌿 Sumeru — Học Viện Tri Thức', dot: 'bg-[#15803D]', dot2: 'bg-[#D3BC8E]' },
  { id: 'fontaine-hydro', shortLabel: '💧 Fontaine', label: '💧 Fontaine — Kinh Đô Pha Lê', dot: 'bg-[#1D4ED8]', dot2: 'bg-[#67E8F9]' },
  { id: 'natlan-pyro', shortLabel: '🔥 Natlan', label: '🔥 Natlan — Lãnh Địa Hỏa Long', dot: 'bg-[#991B1B]', dot2: 'bg-[#F97316]' },
];

function normalizePalette(raw: string | null): PaletteId {
  if (raw === 'mondstadt-anemo') return 'mondstadt-anemo';
  if (raw === 'liyue-geo') return 'liyue-geo';
  if (raw === 'inazuma-electro') return 'inazuma-electro';
  if (raw === 'sumeru-dendro') return 'sumeru-dendro';
  if (raw === 'fontaine-hydro') return 'fontaine-hydro';
  if (raw === 'natlan-pyro') return 'natlan-pyro';
  return 'genshin-teyvat';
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
    if (p.startsWith('/exam')) return 'exam';
    if (p.startsWith('/student')) return 'student';
    return 'home';
  });

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      const saved = window.localStorage.getItem('sml_theme_v108');
      if (saved === 'dark') return true;
      return false;
    } catch {
      return false;
    }
  });
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isInBattle, setIsInBattle] = useState(false);
  const [examFocusMode, setExamFocusMode] = useState(false);
  const handleBattleModeChange = useCallback((inBattle: boolean) => {
    setSidebarCollapsed(inBattle);
    setIsInBattle(inBattle);
  }, []);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [palette, setPalette] = useState<PaletteId>(() => {
    try {
      return normalizePalette(window.localStorage.getItem('sml_teyvat_nation_v151'));
    } catch {
      return 'genshin-teyvat';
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
  const [wardrobe, setWardrobe] = useState<StudentWardrobeState>(() => getDefaultWardrobeState());
  const [wardrobeDiamonds, setWardrobeDiamonds] = useState(0);
  const [wardrobeOpen, setWardrobeOpen] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) return;
    let active = true;
    getStudentWardrobe()
      .then((res) => {
        if (!active || !res?.ok) return;
        setWardrobe(res.wardrobe);
        setWardrobeDiamonds(res.diamonds ?? 0);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [isAuthenticated]);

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
    v === 'exam' || v === 'theory' || v === 'game' || v === 'tools' || v === 'mathverse' || v === 'forum';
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
      window.localStorage.setItem('sml_teyvat_nation_v151', next);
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
      else if (p.startsWith('/exam')) setView('exam');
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
        window.localStorage.setItem('sml_theme_v108', next ? 'dark' : 'light');
      } catch {}
      return next;
    });
  }

  function navigate(next: AppView) {
    setExploreOpen(false);
    setPaletteOpen(false);
    setMobileDrawerOpen(false);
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
                  : target === 'exam'
                    ? '/exam'
                    : target === 'student'
                      ? '/student'
                      : '/';
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const activePaletteMeta = COLOR_PALETTES.find((p) => p.id === palette) || COLOR_PALETTES[0];
  const activePaletteDot = activePaletteMeta.dot;
  const activeNavItem = NAV_ITEMS.find((i) => i.id === view) ?? NAV_ITEMS[0];
  const activeTabTheme = TAB_STUDIO_THEME[view];

  return (
    <MotionConfig reducedMotion="user">
    <div
      data-active-tab={view}
      className="teal-band-mist relative flex min-h-screen overflow-x-clip text-foreground transition-colors"
    >
      <AuroraFluidBackground />

      {/* Desktop App Studio Left Sidebar (Celestia) */}
      <aside
        className={cn(
          'app-sidebar-shell hidden border-r border-[#D3BC8E]/35 lg:fixed lg:inset-y-0 lg:left-0 lg:z-40 lg:flex lg:flex-col transition-[width] duration-200',
          examFocusMode ? 'lg:hidden' : sidebarCollapsed ? 'lg:w-[72px]' : 'lg:w-[220px]'
        )}
      >
        {/* Sidebar Top: Brand + Prominent Collapse Button */}
        <div className="flex h-14 shrink-0 items-center justify-between gap-1.5 border-b border-white/10 px-3">
          <button
            type="button"
            onClick={() => navigate('home')}
            className={cn(
              'group flex min-w-0 items-center gap-2.5 text-left',
              sidebarCollapsed && 'mx-auto justify-center'
            )}
            title="Toán Thầy Tùng"
          >
            <div className="relative shrink-0">
              {logoFailed ? (
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#B45309] to-[#E11D48] text-sm font-black tracking-tight text-white shadow-lg ring-2 ring-amber-300/80">
                  TT
                </div>
              ) : (
                <img
                  src={brandLogoUrl}
                  alt="Toán Thầy Tùng"
                  loading="eager"
                  onError={() => setLogoFailed(true)}
                  className={cn(
                    'rounded-full bg-[#FCF9EC] object-cover shadow-lg shadow-amber-500/20 ring-2 ring-amber-300/80 transition-transform duration-200 group-hover:scale-105',
                    sidebarCollapsed ? 'h-11 w-11' : 'h-12 w-12'
                  )}
                />
              )}
            </div>
            {!sidebarCollapsed && (
              <div className="min-w-0">
                <strong className="font-display block truncate text-sm font-black tracking-tight text-white">
                  TOÁN THẦY TÙNG
                </strong>
                <small className="block truncate text-[11px] font-semibold text-amber-200/85">
                  Toán THCS &amp; Ôn vào 10
                </small>
              </div>
            )}
          </button>
          {!sidebarCollapsed && (
            <button
              type="button"
              onClick={() => setSidebarCollapsed(true)}
              aria-label="Thu gọn thanh bên"
              title="Thu gọn thanh bên"
              className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-teal-200 transition hover:bg-white/20 hover:text-white active:translate-y-[1px]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Sidebar Body: Vertical Colored Navigation */}
        <nav
          aria-label="Điều hướng chính"
          className="flex-1 space-y-1 overflow-y-auto px-2.5 py-3 no-scrollbar"
        >
          {desktopPrimaryNav.map((item) => {
            const isActive = view === item.id;
            const tabTheme = TAB_STUDIO_THEME[item.id];
            const genshinActive =
              palette === 'genshin-teyvat'
                ? 'bg-[#ECE5D8] text-[#1C2438] ring-1 ring-[#D3BC8E] shadow-sm'
                : tabTheme.active;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onMouseEnter={() => prefetchView(item.id)}
                onFocus={() => prefetchView(item.id)}
                onClick={() => navigate(item.id)}
                title={sidebarCollapsed ? item.label : undefined}
                className={cn(
                  'group flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-xs font-bold transition-all duration-150',
                  sidebarCollapsed && 'justify-center px-0',
                  isActive
                    ? genshinActive
                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
                )}
              >
                <CartoonIcon name={item.cartoonIcon} size={20} className="transition-transform duration-150 group-hover:scale-110" />
                {!sidebarCollapsed && <span className="truncate">{item.label}</span>}
              </button>
            );
          })}

          {/* Khám phá (Công cụ & MathVerse) when authenticated */}
          {isAuthenticated && (
            <div ref={exploreMenuRef} className="pt-2">
              {!sidebarCollapsed && (
                <button
                  type="button"
                  aria-expanded={exploreOpen}
                  onClick={() => setExploreOpen((v) => !v)}
                  onMouseEnter={() => {
                    prefetchView('tools');
                    prefetchView('mathverse');
                  }}
                  className="flex w-full items-center justify-between rounded-lg px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-teal-300/85 hover:bg-white/5 hover:text-teal-200"
                >
                  <span className="flex items-center gap-1.5">
                    <CartoonIcon name="compass" size={16} />
                    Khám phá
                  </span>
                  <ChevronDown className={cn('h-3.5 w-3.5 transition-transform', exploreOpen && 'rotate-180')} />
                </button>
              )}
              {(sidebarCollapsed || exploreOpen || view === 'tools' || view === 'mathverse') && (
                <div className="mt-1 space-y-1">
                  {(['tools', 'mathverse'] as const).map((subId) => {
                    const subItem = NAV_ITEMS.find((i) => i.id === subId)!;
                    const isActive = view === subId;
                    const tabTheme = TAB_STUDIO_THEME[subId];
                    return (
                      <button
                        key={subId}
                        type="button"
                        aria-current={isActive ? 'page' : undefined}
                        onMouseEnter={() => prefetchView(subId)}
                        onFocus={() => prefetchView(subId)}
                        onClick={() => navigate(subId)}
                        title={sidebarCollapsed ? subItem.label : undefined}
                        className={cn(
                          'group flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-xs font-bold transition-all duration-150',
                          sidebarCollapsed && 'justify-center px-0',
                          isActive
                            ? tabTheme.active
                            : 'text-slate-300 hover:bg-white/5 hover:text-white'
                        )}
                      >
                        <CartoonIcon name={subItem.cartoonIcon} size={20} className="transition-transform duration-150 group-hover:scale-110" />
                        {!sidebarCollapsed && <span className="truncate">{subItem.label}</span>}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </nav>

        {/* Sidebar Footer: Profile (if auth) + Collapse Toggle */}
        <div className="shrink-0 space-y-2 border-t border-white/10 p-2.5">
          {isAuthenticated && (
            <button
              type="button"
              onClick={() => setWardrobeOpen(true)}
              className={cn(
                'flex w-full items-center gap-2.5 rounded-xl border border-teal-400/25 bg-white/5 px-2.5 py-2 text-left transition hover:bg-white/10',
                sidebarCollapsed && 'justify-center px-0'
              )}
              title="Mở Phòng Thay Đồ & Cửa Hàng Kim Cương"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-cyan-500/20 ring-1 ring-cyan-400/40">
                <CartoonHeroAvatar
                  gender={wardrobe.gender ?? 'boy'}
                  hatId={wardrobe.hatId}
                  outfitId={wardrobe.outfitId}
                  weaponId={wardrobe.weaponId}
                  auraId={wardrobe.auraId}
                  size={32}
                />
              </span>
              {!sidebarCollapsed && (
                <div className="min-w-0">
                  <div className="truncate text-[11px] font-extrabold text-white">Nhân vật 💎</div>
                  <div className="truncate text-[10px] text-teal-200/80">Phòng Thay Đồ</div>
                </div>
              )}
            </button>
          )}
          <button
            type="button"
            onClick={() => setSidebarCollapsed((c) => !c)}
            aria-label={sidebarCollapsed ? 'Mở rộng thanh bên' : 'Thu gọn thanh bên'}
            className={cn(
              'flex w-full items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-bold text-slate-300 transition hover:bg-white/10 hover:text-white',
              sidebarCollapsed && 'justify-center px-0'
            )}
          >
            {sidebarCollapsed ? (
              <ChevronRight className="h-4 w-4 shrink-0" />
            ) : (
              <>
                <ChevronLeft className="h-4 w-4 shrink-0" />
                <span>Thu gọn</span>
              </>
            )}
          </button>
        </div>
      </aside>

      {/* Mobile Slide-in Drawer (< lg) */}
      <AnimatePresence>
        {mobileDrawerOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileDrawerOpen(false)}
              className="fixed inset-0 bg-slate-950/65 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="app-sidebar-shell fixed inset-y-0 left-0 z-50 flex w-[260px] max-w-[85vw] flex-col shadow-2xl"
            >
              <div className="flex h-14 shrink-0 items-center justify-between border-b border-white/10 px-4">
                <button
                  type="button"
                  onClick={() => navigate('home')}
                  className="flex items-center gap-2.5 text-left"
                >
                  {logoFailed ? (
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#B45309] to-[#E11D48] text-sm font-black text-white ring-2 ring-amber-300/80">
                      TT
                    </div>
                  ) : (
                    <img
                      src={brandLogoUrl}
                      alt="Toán Thầy Tùng"
                      loading="eager"
                      onError={() => setLogoFailed(true)}
                      className="h-11 w-11 rounded-full bg-[#FCF9EC] object-cover shadow-md ring-2 ring-amber-300/80"
                    />
                  )}
                  <strong className="font-display text-sm font-black tracking-tight text-white">
                    TOÁN THẦY TÙNG
                  </strong>
                </button>
                <button
                  type="button"
                  onClick={() => setMobileDrawerOpen(false)}
                  aria-label="Đóng menu"
                  className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav aria-label="Menu di động" className="flex-1 space-y-1 overflow-y-auto px-3 py-3">
                {visibleNavItems.map((item) => {
                  const isActive = view === item.id;
                  const tabTheme = TAB_STUDIO_THEME[item.id];
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-current={isActive ? 'page' : undefined}
                      onClick={() => navigate(item.id)}
                      className={cn(
                        'flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-bold transition',
                        isActive
                          ? tabTheme.active
                          : 'text-slate-300 hover:bg-white/5 hover:text-white'
                      )}
                    >
                      <CartoonIcon name={item.cartoonIcon} size={20} />
                      <span className="truncate">{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Right Content Area */}
      <div
        className={cn(
          'flex min-w-0 flex-1 flex-col transition-[padding-left] duration-200',
          examFocusMode ? 'lg:pl-0' : sidebarCollapsed ? 'lg:pl-[72px]' : 'lg:pl-[220px]'
        )}
      >
        {/* Studio Topbar */}
        <header className="pwa-safe-top studio-topbar sticky top-0 z-30 flex h-14 w-full items-center justify-between gap-3 border-b border-slate-200 bg-white/95 px-3 backdrop-blur-md dark:border-slate-800 dark:bg-[#0F172A]/95 sm:px-5">
          {/* Topbar Left: Mobile Menu Button + Desktop Sidebar Toggle + Active Tab Indicator */}
          <div className="flex min-w-0 items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobileDrawerOpen(true)}
              aria-label="Mở menu điều hướng"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 transition hover:bg-slate-100 lg:hidden dark:border-slate-700 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10"
            >
              <Menu className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setSidebarCollapsed((c) => !c)}
              aria-label={sidebarCollapsed ? 'Mở rộng thanh bên' : 'Thu gọn thanh bên'}
              title={sidebarCollapsed ? 'Mở rộng thanh bên' : 'Thu gọn thanh bên'}
              className="hidden h-9 items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-2.5 text-xs font-bold text-slate-700 transition hover:bg-slate-100 lg:inline-flex dark:border-slate-700 dark:bg-white/10 dark:text-slate-200 dark:hover:bg-white/15"
            >
              {sidebarCollapsed ? <ChevronRight className="h-4 w-4 shrink-0" /> : <ChevronLeft className="h-4 w-4 shrink-0" />}
              <span className="hidden xl:inline">{sidebarCollapsed ? 'Mở rộng' : 'Thu gọn'}</span>
            </button>
            <div className="flex min-w-0 items-center gap-2">
              <span className={cn('h-2.5 w-2.5 shrink-0 rounded-full ring-2 ring-white/40', activeTabTheme.dot)} />
              <CartoonIcon name={activeNavItem.cartoonIcon} size={18} />
              <span className="font-display truncate text-sm font-extrabold text-foreground">
                {activeNavItem.label}
              </span>
            </div>
          </div>

          {/* Topbar Right: Colorful Taskbar Icon Cluster + Primary Action */}
          <div className="flex shrink-0 items-center gap-2">
            <div className="flex items-center gap-1.5">
              {!isStandalone && (
                <button
                  type="button"
                  onClick={() => void handleInstallAppClick()}
                  className="taskbar-pill-cyan inline-flex h-8 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl px-2.5 text-xs font-bold transition"
                  title="Cài ứng dụng (PWA)"
                  aria-label="Cài ứng dụng Toán Thầy Tùng"
                >
                  <CartoonIcon name="mobile-phone" size={16} />
                  <span className="hidden sm:inline">Cài App</span>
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
                  aria-label="Chọn Vùng Đất Teyvat"
                  title="Chọn Vùng Đất Teyvat (Genshin Impact)"
                  className="flex h-8 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[#D3BC8E]/80 bg-[#1B2642] px-3 text-xs font-extrabold text-[#ECE5D8] shadow-sm transition hover:border-[#FDE68A] hover:bg-[#254A8A]"
                >
                  <span className={cn('h-2 w-2 shrink-0 rounded-full ring-1 ring-[#D3BC8E]', activePaletteDot)} />
                  <span className="hidden sm:inline">{activePaletteMeta.shortLabel}</span>
                </button>
                <AnimatePresence>
                  {paletteOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 6, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 4, scale: 0.97 }}
                      transition={{ duration: 0.14, ease: [0.22, 1, 0.36, 1] }}
                      className="teal-glass-card absolute right-0 top-11 z-50 w-80 rounded-2xl p-3 text-popover-foreground shadow-2xl"
                    >
                      <div className="flex items-center justify-between px-1 pb-2">
                        <span className="text-[11px] font-extrabold uppercase tracking-wider text-muted-foreground">
                          ✦ Chọn Vùng Đất Teyvat
                        </span>
                        <span className="rounded-full border border-[#D3BC8E]/70 bg-[#1B2642] px-2 py-0.5 text-[10px] font-extrabold text-[#ECE5D8]">
                          7 Vùng Đất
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
                                'flex w-full items-center justify-between gap-2.5 rounded-xl border px-3 py-2 text-left text-xs font-bold transition',
                                isPicked
                                  ? 'border-primary bg-primary/10 text-foreground shadow-2xs ring-1 ring-primary/25'
                                  : 'border-slate-200/80 bg-slate-50/70 text-foreground hover:border-primary/50 hover:bg-slate-100 dark:border-slate-700/80 dark:bg-slate-900/60 dark:hover:bg-slate-800'
                              )}
                            >
                              <span className="flex min-w-0 items-center gap-2">
                                <span className="flex shrink-0 items-center -space-x-1">
                                  <span className={cn('h-4 w-4 rounded-full ring-1 ring-white dark:ring-slate-900', p.dot)} />
                                  <span className={cn('h-4 w-4 rounded-full ring-1 ring-white dark:ring-slate-900', p.dot2)} />
                                </span>
                                <span className="truncate">{p.label}</span>
                              </span>
                              {isPicked && <Check className="h-3.5 w-3.5 shrink-0 text-primary stroke-[3]" />}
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
                aria-label={darkMode ? 'Chế độ Sáng / Tối: Tối' : 'Chế độ Sáng / Tối: Sáng'}
                title="Chế độ Sáng / Tối"
                className="taskbar-pill-amber flex h-8 items-center justify-center gap-1 whitespace-nowrap rounded-xl px-2.5 text-xs font-bold transition"
              >
                <CartoonIcon name={darkMode ? 'sun' : 'crescent-moon'} size={16} />
              </button>
            </div>

            <button
              type="button"
              onClick={() => (isAuthenticated ? setWardrobeOpen(true) : navigate('student'))}
              className="btn-amber-contrast hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-1.5 text-xs font-extrabold transition sm:inline-flex"
            >
              {isAuthenticated ? (
                <>
                  <CartoonHeroAvatar
                    gender={wardrobe.gender ?? 'boy'}
                    hatId={wardrobe.hatId}
                    outfitId={wardrobe.outfitId}
                    weaponId={wardrobe.weaponId}
                    auraId={wardrobe.auraId}
                    size={22}
                  />
                  <span>Avatar 💎</span>
                </>
              ) : (
                <>
                  <CartoonIcon name="crown" size={16} />
                  <span>Vào học</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </>
              )}
            </button>
          </div>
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
            initial={{ opacity: 0, y: 8, scale: 0.992 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.994 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
        {/* Only show large Hero Identity Header in Game tab (hidden on Home/Student/Theory/Exam to keep learning space clean & spacious!) */}
        {isAuthenticated &&
          !isInBattle &&
          view === 'game' && (
            <HeroIdentityHeaderCard
              activeTab={view}
              wardrobe={wardrobe}
              diamonds={wardrobeDiamonds}
              onOpenWardrobe={() => setWardrobeOpen(true)}
            />
          )}
        {view === 'home' && (
          <div className="space-y-6">
            <HomeLanding
              isAuthenticated={isAuthenticated}
              onGoStudent={() => navigate('student')}
              onGoAdmin={() => navigate('admin')}
              onGoGame={() => navigate('game')}
              onGoForum={() => navigate('forum')}
              onGoMathVerse={() => navigate('mathverse')}
            />
            <div className="mx-auto max-w-6xl px-4 pb-6 sm:px-6">
              <HomeLeaderboardSection
                onOpenArena={() => navigate(isAuthenticated ? 'game' : 'student')}
              />
            </div>
          </div>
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
        {view === 'exam' && isAuthenticated && (
          <Suspense fallback={<PageSkeleton />}>
            <ExamRoomView onFocusModeChange={setExamFocusMode} />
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
              wardrobe={wardrobe}
              diamonds={wardrobeDiamonds}
              onOpenWardrobe={() => setWardrobeOpen(true)}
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
            <GameView
              onGoStudent={() => navigate('student')}
              wardrobe={wardrobe}
              diamonds={wardrobeDiamonds}
              onOpenWardrobe={() => setWardrobeOpen(true)}
              onBattleModeChange={handleBattleModeChange}
            />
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
          'border-t border-[#D3BC8E]/45 bg-[#FFFDF7] pb-24 pt-8 text-xs text-muted-foreground dark:border-[#D3BC8E]/30 dark:bg-[#0B1020] md:pb-8',
          view !== 'home' && 'mt-6'
        )}
      >
        <div className="mx-auto grid max-w-[1320px] gap-6 px-5 sm:px-6 md:grid-cols-3 md:items-start">
          {/* Cột 1: Thương hiệu */}
          <div className="space-y-3">
            <div className="flex items-center gap-3.5">
              <img
                src={brandLogoUrl}
                alt="Toán Thầy Tùng"
                loading="eager"
                className="h-14 w-14 shrink-0 rounded-full bg-[#FCF9EC] object-cover shadow-md ring-2 ring-amber-500/75"
              />
              <div>
                <div className="font-display text-base font-black tracking-tight text-foreground">
                  TOÁN <span className="text-primary">THẦY TÙNG</span>
                </div>
                <div className="text-xs font-semibold text-muted-foreground">
                  Toán THCS 6–9 &amp; Ôn thi vào 10 (SGK KNTT)
                </div>
              </div>
            </div>
            <p className="max-w-sm text-[11px] leading-relaxed text-muted-foreground">
              Không gian học Toán trực quan kết hợp Video 16:9, Infographic, Phòng Lý thuyết chẩn đoán, Phòng Luyện thi Azota &amp; Đấu trường 4 Ải.
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <a
                href="tel:0346081166"
                className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1.5 text-[11px] font-extrabold text-emerald-700 transition hover:bg-emerald-500 hover:text-white dark:text-emerald-300"
              >
                📞 SĐT: 0346081166
              </a>
              <a
                href="https://zalo.me/0346081166"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-sky-500/40 bg-sky-500/10 px-3 py-1.5 text-[11px] font-extrabold text-sky-700 transition hover:bg-sky-500 hover:text-white dark:text-sky-300"
              >
                💬 Zalo: Thầy Tùng
              </a>
              <a
                href="https://www.facebook.com/dang.tung.572106/?locale=vi_VN"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-blue-600/40 bg-blue-600/10 px-3 py-1.5 text-[11px] font-extrabold text-blue-700 transition hover:bg-blue-600 hover:text-white dark:text-blue-300"
              >
                📘 Facebook Thầy Tùng
              </a>
            </div>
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
      <WardrobeShopModal
        open={wardrobeOpen}
        onClose={() => setWardrobeOpen(false)}
        wardrobe={wardrobe}
        diamonds={wardrobeDiamonds}
        onWardrobeChange={(nextWardrobe, nextDiamonds) => {
          setWardrobe(nextWardrobe);
          if (typeof nextDiamonds === 'number') {
            setWardrobeDiamonds(nextDiamonds);
          }
        }}
      />
    </div>
    </MotionConfig>
  );
}
