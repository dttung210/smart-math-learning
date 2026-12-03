import { useState } from 'react';
import { BookOpen, GraduationCap, Home, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { HomeLanding } from '@/components/HomeLanding';
import { StudentPortal } from '@/components/StudentPortal';
import { AdminDashboard } from '@/components/AdminDashboard';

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
    <div className="flex min-h-screen flex-col bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5">
          <button type="button" onClick={() => navigate('home')} className="flex items-center gap-3 text-left">
            <span className="rounded-xl bg-blue-600 p-2.5 text-white">
              <GraduationCap className="h-6 w-6" />
            </span>
            <span>
              <strong className="block tracking-tight text-slate-900">SMART MATH LEARNING</strong>
              <small className="text-slate-500">Thư viện video lý thuyết Toán học</small>
            </span>
          </button>

          <nav className="flex flex-wrap gap-2" aria-label="Điều hướng chính">
            <Button variant={view === 'home' ? 'default' : 'outline'} size="sm" onClick={() => navigate('home')}>
              <Home className="mr-1.5 h-4 w-4" /> Trang chủ
            </Button>
            <Button
              variant={view === 'student' ? 'default' : 'outline'}
              size="sm"
              className={view === 'student' ? 'bg-blue-600 hover:bg-blue-700' : ''}
              onClick={() => navigate('student')}
            >
              <BookOpen className="mr-1.5 h-4 w-4" /> Học sinh
            </Button>
            <Button
              variant={view === 'admin' ? 'default' : 'outline'}
              size="sm"
              className={view === 'admin' ? 'bg-slate-900 hover:bg-slate-800' : ''}
              onClick={() => navigate('admin')}
            >
              <Settings className="mr-1.5 h-4 w-4" /> Giáo viên
            </Button>
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6">
        {view === 'home' && <HomeLanding onGoStudent={() => navigate('student')} onGoAdmin={() => navigate('admin')} />}
        {view === 'student' && <StudentPortal />}
        {view === 'admin' && <AdminDashboard />}
      </main>

      <footer className="border-t border-slate-200 bg-white py-4 text-center text-xs text-slate-500">
        SMART MATH LEARNING &bull; Cloudflare Workers &amp; D1 + Google Drive
      </footer>
    </div>
  );
}
