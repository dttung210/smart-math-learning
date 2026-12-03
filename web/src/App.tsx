import { useState } from 'react';
import { BookOpen, GraduationCap, Home, Settings } from 'lucide-react';
import { HomeLanding } from '@/components/HomeLanding';
import { StudentPortal } from '@/components/StudentPortal';
import { AdminDashboard } from '@/components/AdminDashboard';
import { cn } from '@/lib/utils';

export default function App() {
  const [view, setView] = useState<'home' | 'student' | 'admin'>(() => {
    const p = window.location.pathname;
    if (p.startsWith('/admin')) return 'admin';
    if (p.startsWith('/student')) return 'student';
    return 'home';
  });

  function navigate(next: 'home' | 'student' | 'admin') {
    setView(next);
    const path = next === 'admin' ? '/admin' : next === 'student' ? '/student' : '/';
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-40 border-b border-teal-100/80 bg-white/85 backdrop-blur-md">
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
              <strong className="block text-sm font-bold tracking-tight text-slate-900 sm:text-base">
                SMART MATH <span className="text-teal-600">LEARNING</span>
              </strong>
              <small className="block text-xs text-slate-500">Thư viện video lý thuyết Toán học</small>
            </span>
          </button>

          <nav
            className="flex flex-wrap items-center gap-1 rounded-full bg-slate-100/90 p-1 ring-1 ring-slate-200/70"
            aria-label="Điều hướng chính"
          >
            <button
              type="button"
              onClick={() => navigate('home')}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all sm:text-sm',
                view === 'home'
                  ? 'bg-teal-600 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-white/80 hover:text-teal-700'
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
                  : 'text-slate-600 hover:bg-white/80 hover:text-teal-700'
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
                  ? 'bg-teal-900 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-white/80 hover:text-teal-800'
              )}
            >
              <Settings className="h-4 w-4" /> Giáo viên
            </button>
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:py-8">
        {view === 'home' && <HomeLanding onGoStudent={() => navigate('student')} onGoAdmin={() => navigate('admin')} />}
        {view === 'student' && <StudentPortal />}
        {view === 'admin' && <AdminDashboard />}
      </main>

      <footer className="border-t border-teal-100/80 bg-white py-5 text-center text-xs text-slate-500">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-2 px-4">
          <span className="inline-block h-2 w-2 rounded-full bg-teal-500" />
          <span className="font-semibold text-slate-700">SMART MATH LEARNING</span>
          <span>&bull;</span>
          <span>Cloudflare Workers &amp; D1 + Google Drive</span>
        </div>
      </footer>
    </div>
  );
}
