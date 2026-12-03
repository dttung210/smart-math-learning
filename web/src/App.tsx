import { useState } from 'react';
import { BookOpen, GraduationCap, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { StudentPublicView } from '@/components/StudentPublicView';
import { AdminDashboard } from '@/components/AdminDashboard';

export default function App() {
  const isLocalHost =
    window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost';

  const [mode, setMode] = useState<'student' | 'admin'>(() =>
    isLocalHost && window.location.pathname.startsWith('/admin') ? 'admin' : 'student'
  );

  function switchMode(next: 'student' | 'admin') {
    setMode(next);
    const targetPath = next === 'admin' ? '/admin' : '/';
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5">
          <button
            type="button"
            onClick={() => switchMode('student')}
            className="flex items-center gap-3 text-left"
          >
            <span className="rounded-xl bg-blue-600 p-2.5 text-white">
              <GraduationCap className="h-6 w-6" />
            </span>
            <span>
              <strong className="block tracking-tight text-slate-900">SMART MATH LEARNING</strong>
              <small className="text-slate-500">Thư viện video lý thuyết Toán học</small>
            </span>
          </button>

          {isLocalHost && (
            <nav className="flex gap-2" aria-label="Điều hướng cục bộ">
              <Button
                variant={mode === 'student' ? 'default' : 'outline'}
                className={mode === 'student' ? 'bg-blue-600 hover:bg-blue-700' : ''}
                onClick={() => switchMode('student')}
              >
                <BookOpen className="mr-1.5 h-4 w-4" /> Xem trang Học sinh
              </Button>
              <Button
                variant={mode === 'admin' ? 'default' : 'outline'}
                className={mode === 'admin' ? 'bg-slate-900 hover:bg-slate-800' : ''}
                onClick={() => switchMode('admin')}
              >
                <Settings className="mr-1.5 h-4 w-4" /> Quản trị cục bộ
              </Button>
            </nav>
          )}
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6">
        {mode === 'admin' && isLocalHost ? <AdminDashboard /> : <StudentPublicView />}
      </main>

      <footer className="border-t border-slate-200 bg-white py-4 text-center text-xs text-slate-500">
        SMART MATH LEARNING · Thư viện video lý thuyết Toán học
      </footer>
    </div>
  );
}
