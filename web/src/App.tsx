import { Suspense, lazy, useEffect, useState } from 'react';
import { BookOpen, GraduationCap, Home, Moon, Settings, Sun } from 'lucide-react';
import { HomeLanding } from '@/components/HomeLanding';
import { cn } from '@/lib/utils';

const StudentPortal = lazy(() =>
  import('@/components/StudentPortal').then((m) => ({ default: m.StudentPortal }))
);
const AdminDashboard = lazy(() =>
  import('@/components/AdminDashboard').then((m) => ({ default: m.AdminDashboard }))
);

function PageSkeleton() {
  return (
    <div className="space-y-5 animate-pulse">
      <div className="h-20 rounded-2xl bg-slate-200/70 dark:bg-slate-800/70" />
      <div className="grid gap-5 md:grid-cols-2">
        <div className="h-64 rounded-2xl bg-slate-200/70 dark:bg-slate-800/70" />
        <div className="h-64 rounded-2xl bg-slate-200/70 dark:bg-slate-800/70" />
      </div>
    </div>
  );
}

export default function App() {
  const [view, setView] = useState<'home' | 'student' | 'admin'>(() => {
    const p = window.location.pathname;
    if (p.startsWith('/admin')) return 'admin';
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

  function toggleDarkMode() {
    setDarkMode((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem('sml_theme', next ? 'dark' : 'light');
      } catch {}
      return next;
    });
  }

  function navigate(next: 'home' | 'student' | 'admin') {
    setView(next);
    const path = next === 'admin' ? '/admin' : next === 'student' ? '/student' : '/';
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <header className="sticky top-0 z-40 border-b border-teal-100/80 bg-white/85 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/85">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <button
            type="button"
            onClick={() => navigate('home')}
            className="group flex items-center gap-3 text-left"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-teal-700 text-white shadow-sm shadow-teal-600/25 transition-transform group-hover:scale-105">
              <GraduationCap className="h-5 w-5" />
            </span>
            <span>
              <strong className="block text-sm font-bold tracking-tight text-slate-900 dark:text-white sm:text-base">
                SMART MATH <span className="text-teal-600 dark:text-teal-400">LEARNING</span>
              </strong>
              <small className="block text-xs text-slate-500 dark:text-slate-400">Thư viện video lý thuyết Toán học</small>
            </span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <nav
              className="flex flex-wrap items-center gap-1 rounded-full bg-slate-100/90 p-1 ring-1 ring-slate-200/70 dark:bg-slate-800/90 dark:ring-slate-700"
              aria-label="Điều hướng chính"
            >
              <button
                type="button"
                onClick={() => navigate('home')}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all sm:text-sm',
                  view === 'home'
                    ? 'bg-teal-600 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-white/80 hover:text-teal-700 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-teal-300'
                )}
              >
                <Home className="h-4 w-4" /> Trang chủ
              </button>
              <button
                type="button"
                onClick={() => navigate('student')}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all sm:text-sm',
                  view === 'student'
                    ? 'bg-teal-600 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-white/80 hover:text-teal-700 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-teal-300'
                )}
              >
                <BookOpen className="h-4 w-4" /> Học sinh
              </button>
              <button
                type="button"
                onClick={() => navigate('admin')}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all sm:text-sm',
                  view === 'admin'
                    ? 'bg-teal-900 text-white shadow-sm dark:bg-teal-700'
                    : 'text-slate-600 hover:bg-white/80 hover:text-teal-800 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-teal-300'
                )}
              >
                <Settings className="h-4 w-4" /> Giáo viên
              </button>
            </nav>

            <button
              type="button"
              onClick={toggleDarkMode}
              aria-label={darkMode ? 'Chuyển sang chế độ sáng' : 'Chuyển sang chế độ ban đêm'}
              title={darkMode ? 'Chế độ sáng' : 'Chế độ ban đêm dịu mắt'}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition-colors hover:border-teal-300 hover:text-teal-700 dark:border-slate-700 dark:bg-slate-800 dark:text-amber-300 dark:hover:border-teal-600"
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:py-8">
        {view === 'home' && <HomeLanding onGoStudent={() => navigate('student')} onGoAdmin={() => navigate('admin')} />}
        {view === 'student' && (
          <Suspense fallback={<PageSkeleton />}>
            <StudentPortal />
          </Suspense>
        )}
        {view === 'admin' && (
          <Suspense fallback={<PageSkeleton />}>
            <AdminDashboard />
          </Suspense>
        )}
      </main>

      <footer className="border-t border-teal-100/80 bg-white py-5 text-center text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-2 px-4">
          <span className="inline-block h-2 w-2 rounded-full bg-teal-500" />
          <span className="font-semibold text-slate-700 dark:text-slate-200">SMART MATH LEARNING</span>
          <span>&bull;</span>
          <span>Cloudflare Workers &amp; D1 + Google Drive</span>
        </div>
      </footer>
    </div>
  );
}
