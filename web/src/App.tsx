import { Suspense, lazy, useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { BookOpen, Gamepad2, Home, Moon, Settings, Sparkles, Sun, Users } from 'lucide-react';
import { HomeLanding } from '@/components/HomeLanding';
import { cn } from '@/lib/utils';

const StudentPortal = lazy(() =>
  import('@/components/StudentPortal').then((m) => ({ default: m.StudentPortal }))
);
const AdminDashboard = lazy(() =>
  import('@/components/AdminDashboard').then((m) => ({ default: m.AdminDashboard }))
);
const ForumView = lazy(() =>
  import('@/components/ForumView').then((m) => ({ default: m.ForumView }))
);
const GameView = lazy(() =>
  import('@/components/GameView').then((m) => ({ default: m.GameView }))
);

type AppView = 'home' | 'student' | 'forum' | 'game' | 'admin';

const NAV_ITEMS: Array<{
  id: AppView;
  label: string;
  mobileLabel: string;
  icon: typeof Home;
}> = [
  { id: 'home', label: 'Trang chủ', mobileLabel: 'Trang chủ', icon: Home },
  { id: 'student', label: 'Học sinh', mobileLabel: 'Học sinh', icon: BookOpen },
  { id: 'game', label: 'Trò chơi', mobileLabel: 'Trò chơi', icon: Gamepad2 },
  { id: 'forum', label: 'Diễn đàn', mobileLabel: 'Diễn đàn', icon: Users },
  { id: 'admin', label: 'Giáo viên', mobileLabel: 'Giáo viên', icon: Settings },
];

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

export default function App() {
  const [view, setView] = useState<AppView>(() => {
    const p = window.location.pathname;
    if (p.startsWith('/admin')) return 'admin';
    if (p.startsWith('/forum')) return 'forum';
    if (p.startsWith('/game')) return 'game';
    if (p.startsWith('/student')) return 'student';
    return 'home';
  });

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem('sml_theme') === 'dark';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  useEffect(() => {
    const onPop = () => {
      const p = window.location.pathname;
      if (p.startsWith('/admin')) setView('admin');
      else if (p.startsWith('/forum')) setView('forum');
      else if (p.startsWith('/game')) setView('game');
      else if (p.startsWith('/student')) setView('student');
      else setView('home');
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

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
    setView(next);
    const path =
      next === 'admin'
        ? '/admin'
        : next === 'forum'
          ? '/forum'
          : next === 'game'
            ? '/game'
            : next === 'student'
              ? '/student'
              : '/';
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <div className="flex min-h-screen flex-col text-slate-900 transition-colors dark:text-slate-100">
      {/* Unified App Shell Header (Desktop full bar; Mobile compact brand + theme toggle) */}
      <header className="app-glass sticky top-0 z-40 border-b border-teal-900/10 shadow-[0_4px_24px_-12px_rgba(13,148,136,0.18)] dark:border-teal-300/10">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
          <button
            type="button"
            onClick={() => navigate('home')}
            className="group flex min-w-0 items-center gap-3 text-left"
          >
            <div className="relative">
              <img
                src="/logo-toan-thay-tung.jpg"
                alt="Toán Thầy Tùng"
                className="h-10 w-10 rounded-2xl object-cover shadow-md ring-2 ring-teal-500/35 transition-transform duration-200 group-hover:scale-105"
              />
              <span className="absolute -bottom-0.5 -right-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-emerald-500 ring-2 ring-white dark:ring-[#08191a]">
                <Sparkles className="h-2 w-2 text-white" />
              </span>
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <strong className="truncate text-sm font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-base">
                  TOÁN <span className="text-teal-600 dark:text-teal-400">THẦY TÙNG</span>
                </strong>
                <span className="hidden rounded-md bg-teal-600/10 px-1.5 py-0.5 text-[10px] font-bold text-teal-700 dark:bg-teal-400/15 dark:text-teal-300 sm:inline-block">
                  APP 6.0
                </span>
              </div>
              <small className="block truncate text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Video • Infographic • Trò chơi VioEdu • Hỏi đáp
              </small>
            </div>
          </button>

          <div className="flex items-center gap-2.5">
            {/* Single Adaptive Navigation: Desktop Glass Segmented Rail <-> Mobile Fixed Bottom Dock */}
            <nav
              aria-label="Điều hướng chính"
              className="app-glass fixed inset-x-0 bottom-0 z-50 grid grid-cols-5 border-t border-teal-900/10 px-1.5 py-1.5 shadow-[0_-6px_28px_-10px_rgba(15,23,42,0.18)] dark:border-teal-300/10 md:static md:flex md:items-center md:gap-1 md:rounded-2xl md:border md:border-teal-900/10 md:bg-slate-100/75 md:p-1 md:shadow-none dark:md:border-teal-400/15 dark:md:bg-[#071819]/90"
            >
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = view === item.id;
                const activeBg =
                  item.id === 'game'
                    ? 'bg-gradient-to-r from-amber-500 to-teal-600'
                    : item.id === 'admin'
                      ? 'bg-slate-900 dark:bg-teal-600'
                      : 'bg-teal-600';
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigate(item.id)}
                    className={cn(
                      'relative flex flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1.5 text-[10px] font-bold transition-colors md:flex-row md:gap-1.5 md:px-3.5 md:py-2 md:text-xs lg:text-sm',
                      isActive
                        ? 'text-white md:text-white'
                        : 'text-slate-500 hover:text-teal-700 dark:text-slate-400 dark:hover:text-teal-300'
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="appNavPill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className={cn('absolute inset-0 -z-10 rounded-xl shadow-sm', activeBg)}
                      />
                    )}
                    <Icon className="h-4 w-4 shrink-0 md:h-4 md:w-4" />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={toggleDarkMode}
              aria-label={darkMode ? 'Chuyển sang chế độ sáng' : 'Chuyển sang chế độ ban đêm'}
              title={darkMode ? 'Chế độ sáng' : 'Chế độ ban đêm dịu mắt'}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-teal-900/10 bg-white/80 text-slate-600 shadow-xs transition-all hover:scale-105 hover:border-teal-400 hover:text-teal-700 dark:border-teal-300/15 dark:bg-[#0B2223] dark:text-amber-300 dark:hover:border-teal-500"
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[1440px] flex-1 px-3 pb-24 pt-4 sm:px-6 sm:pt-6 md:pb-8">
        {view === 'home' && (
          <HomeLanding
            onGoStudent={() => navigate('student')}
            onGoAdmin={() => navigate('admin')}
            onGoGame={() => navigate('game')}
            onGoForum={() => navigate('forum')}
          />
        )}
        {view === 'student' && (
          <Suspense fallback={<PageSkeleton />}>
            <StudentPortal />
          </Suspense>
        )}
        {view === 'forum' && (
          <Suspense fallback={<PageSkeleton />}>
            <ForumView onGoStudent={() => navigate('student')} onGoAdmin={() => navigate('admin')} />
          </Suspense>
        )}
        {view === 'game' && (
          <Suspense fallback={<PageSkeleton />}>
            <GameView onGoStudent={() => navigate('student')} />
          </Suspense>
        )}
        {view === 'admin' && (
          <Suspense fallback={<PageSkeleton />}>
            <AdminDashboard />
          </Suspense>
        )}
      </main>

      <footer className="hidden border-t border-teal-900/10 bg-white/60 py-4 text-center text-xs text-slate-500 backdrop-blur-sm dark:border-teal-300/10 dark:bg-[#081A1B]/60 dark:text-slate-400 md:block">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-center gap-2 px-6">
          <span className="inline-block h-2 w-2 rounded-full bg-teal-500" />
          <span className="font-bold text-slate-700 dark:text-slate-200">TOÁN THẦY TÙNG</span>
          <span>&bull;</span>
          <span>Nền tảng học Toán bài bản, trực quan &amp; miễn phí hoàn toàn cho học sinh lớp học</span>
        </div>
      </footer>
    </div>
  );
}
