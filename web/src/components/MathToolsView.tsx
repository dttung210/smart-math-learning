import { useState } from 'react';
import { motion } from 'motion/react';
import {
  AppWindow,
  Box,
  Calculator,
  Compass,
  ExternalLink,
  Maximize2,
  Minimize2,
  Sparkles,
} from 'lucide-react';
import visualGeogebra3dUrl from '@/assets/visual-geogebra-3d.jpg';
import visualClassroomUrl from '@/assets/visual-classroom.jpg';
import visualCalculatorUrl from '@/assets/visual-calculator.jpg';
import { LiquidMorphOrb, MagicGlassCard, type GlassZoneTone } from '@/components/ui/nexus-primitives';
import { cn } from '@/lib/utils';

interface MathToolItem {
  id: 'geogebra3d' | 'geogebra2d' | 'vinacal';
  title: string;
  shortLabel: string;
  badge: string;
  desc: string;
  url: string;
  image: string;
  tone: GlassZoneTone;
  icon: typeof Box;
  embeddable: boolean;
}

const MATH_TOOLS: MathToolItem[] = [
  {
    id: 'geogebra3d',
    title: 'GeoGebra 3D — Hình học Không gian',
    shortLabel: 'GeoGebra 3D',
    badge: 'HÌNH HỌC 3D',
    desc: 'Dựng hình chóp, hình trụ, hình nón, mặt cầu và xoay 360° trực quan trong không gian Oxyz.',
    url: 'https://www.geogebra.org/classic#3d',
    image: visualGeogebra3dUrl,
    tone: 'violet',
    icon: Box,
    embeddable: true,
  },
  {
    id: 'geogebra2d',
    title: 'GeoGebra 2D — Hình phẳng & Đồ thị',
    shortLabel: 'GeoGebra 2D',
    badge: 'HÌNH PHẲNG • ĐỒ THỊ',
    desc: 'Vẽ đường tròn, tam giác đồng dạng, tiếp tuyến và đồ thị hàm số y = ax + b, y = ax² chuẩn xác.',
    url: 'https://www.geogebra.org/classic',
    image: visualClassroomUrl,
    tone: 'cyan',
    icon: Compass,
    embeddable: true,
  },
  {
    id: 'vinacal',
    title: 'Giả lập Máy tính Vinacal',
    shortLabel: 'Máy tính Vinacal',
    badge: 'MÁY TÍNH KHOA HỌC',
    desc: 'Bấm máy tính khoa học trực tiếp ở cửa sổ nổi gọn cạnh bài học hoặc mở toàn màn hình.',
    url: 'https://vinacalapp.pages.dev/',
    image: visualCalculatorUrl,
    tone: 'amber',
    icon: Calculator,
    embeddable: false,
  },
];

export function MathToolsView() {
  const [activeToolId, setActiveToolId] = useState<MathToolItem['id']>('geogebra3d');
  const [fullscreen, setFullscreen] = useState(false);

  const activeTool = MATH_TOOLS.find((t) => t.id === activeToolId) || MATH_TOOLS[0];

  function openCalculatorPopup(url: string) {
    const w = 460;
    const h = 760;
    const left = Math.max(0, window.screenX + window.outerWidth - w - 32);
    const top = Math.max(0, window.screenY + 60);
    const popup = window.open(
      url,
      'vinacal_calculator_popup',
      `width=${w},height=${h},left=${left},top=${top},resizable=yes,scrollbars=yes`
    );
    if (!popup) {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6 pb-6">
      {/* HERO HEADER */}
      <section className="studio-header nexus-featured-card relative overflow-hidden rounded-[2rem] border-2 border-cyan-400/40 p-5 text-white shadow-2xl sm:p-8">
        <div aria-hidden="true" className="math-grid-bg pointer-events-none absolute inset-0 opacity-65" />
        <LiquidMorphOrb size="lg" className="absolute -right-14 -top-14 opacity-60" />

        <div className="relative flex flex-wrap items-center justify-between gap-4">
          <div className="max-w-2xl space-y-2.5">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-amber-200 backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" />
              <span>Phòng Thực Hành Trực Quan • 3 Công Cụ Đỉnh Cao</span>
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl">
              Công Cụ Toán Học Trực Tuyến
            </h1>
            <p className="text-xs leading-relaxed text-white/85 sm:text-sm">
              Vẽ hình không gian với <strong>GeoGebra 3D</strong>, dựng đồ thị &amp; hình phẳng với{' '}
              <strong>GeoGebra 2D</strong> và bấm tính nhanh với <strong>Giả lập Máy tính Vinacal</strong> ngay trên một màn hình!
            </p>
          </div>

          <a
            href={activeTool.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-yellow-400 px-5 text-xs font-extrabold text-slate-950 shadow-lg transition hover:-translate-y-0.5 hover:bg-yellow-300"
          >
            Mở {activeTool.shortLabel} toàn màn hình <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </section>

      {/* 3 VISUAL TOOL LAUNCHER CARDS */}
      <div className="grid gap-4 md:grid-cols-3">
        {MATH_TOOLS.map((tool) => {
          const Icon = tool.icon;
          const selected = tool.id === activeToolId;
          return (
            <MagicGlassCard
              key={tool.id}
              tone={tool.tone}
              featured={selected}
              className="flex flex-col justify-between p-4"
            >
              <div>
                <div className="relative overflow-hidden rounded-2xl border border-border/80 bg-slate-950">
                  <img
                    src={tool.image}
                    alt={tool.title}
                    className="aspect-[16/9] w-full object-cover transition duration-300 hover:scale-105"
                  />
                  <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-slate-950/75 px-2.5 py-0.5 text-[10px] font-extrabold text-cyan-200 ring-1 ring-white/25 backdrop-blur-md">
                    <Icon className="h-3 w-3" /> {tool.badge}
                  </span>
                </div>
                <h2 className="mt-3 text-base font-extrabold text-foreground">{tool.title}</h2>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{tool.desc}</p>
              </div>

              <div className="mt-4 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveToolId(tool.id)}
                  className={cn(
                    'flex-1 rounded-full py-2 text-xs font-extrabold transition',
                    selected
                      ? 'nexus-glow-btn bg-primary text-primary-foreground'
                      : 'border-2 border-border bg-muted/70 text-foreground hover:border-primary'
                  )}
                >
                  {selected ? '✓ Đang mở bên dưới' : `Mở ${tool.shortLabel}`}
                </button>
                <a
                  href={tool.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`Mở ${tool.shortLabel} trong tab mới`}
                  aria-label={`Mở ${tool.shortLabel} trong tab mới`}
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-border bg-card text-foreground transition hover:border-primary hover:text-primary"
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </MagicGlassCard>
          );
        })}
      </div>

      {/* LIVE EMBEDDED INTERACTIVE WORKSPACE */}
      <motion.section
        layout
        className={cn(
          'nexus-glass overflow-hidden rounded-3xl',
          activeTool.tone === 'violet'
            ? 'zone-violet'
            : activeTool.tone === 'amber'
              ? 'zone-amber'
              : 'zone-cyan',
          fullscreen && 'fixed inset-2 z-50 flex flex-col rounded-2xl sm:inset-4'
        )}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/80 bg-muted/60 px-4 py-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {MATH_TOOLS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveToolId(t.id)}
                className={cn(
                  'rounded-full px-3 py-1.5 text-xs font-extrabold transition',
                  t.id === activeToolId
                    ? 'bg-primary text-primary-foreground shadow-xs'
                    : 'bg-card/80 text-muted-foreground hover:text-foreground'
                )}
              >
                {t.shortLabel}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setFullscreen((v) => !v)}
              className="inline-flex h-8 items-center gap-1.5 rounded-full border border-border bg-card px-3 text-xs font-bold text-foreground transition hover:border-primary"
            >
              {fullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
              <span>{fullscreen ? 'Thu gọn' : 'Phóng to'}</span>
            </button>
            <a
              href={activeTool.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-8 items-center gap-1.5 rounded-full bg-primary px-3 text-xs font-extrabold text-primary-foreground transition hover:brightness-110"
            >
              Tab mới <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className={cn('relative w-full bg-white dark:bg-slate-950', fullscreen ? 'flex-1' : 'h-[74vh] min-h-[540px]')}>
          {activeTool.embeddable ? (
            <iframe
              key={activeTool.url}
              src={activeTool.url}
              title={activeTool.title}
              className="h-full w-full border-0"
              allow="fullscreen; clipboard-read; clipboard-write"
              loading="lazy"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-950 via-[#0a1c2a] to-slate-900 p-6 text-center text-white sm:p-10">
              <div className="max-w-lg space-y-5">
                <div className="mx-auto overflow-hidden rounded-3xl border-2 border-amber-400/60 shadow-[0_0_40px_-8px_rgba(251,191,36,0.45)]">
                  <img
                    src={activeTool.image}
                    alt={activeTool.title}
                    className="aspect-[16/9] w-full object-cover"
                  />
                </div>
                <div className="space-y-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 px-3 py-1 text-[11px] font-extrabold text-amber-300 ring-1 ring-amber-400/40">
                    <Calculator className="h-3.5 w-3.5" /> Máy tính Khoa học Trực tuyến
                  </span>
                  <h3 className="text-xl font-extrabold text-white sm:text-2xl">{activeTool.title}</h3>
                  <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
                    Ứng dụng <strong>Vinacal</strong> yêu cầu mở ở cửa sổ riêng để bàn phím máy tính hiển thị sắc nét và bấm mượt nhất. Em có thể mở dạng <strong>Cửa sổ nổi đặt cạnh bài học</strong> hoặc <strong>Tab mới toàn màn hình</strong>!
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => openCalculatorPopup(activeTool.url)}
                    className="nexus-glow-btn inline-flex h-12 items-center gap-2 rounded-full bg-amber-400 px-6 text-sm font-extrabold text-slate-950 shadow-lg transition hover:-translate-y-0.5 hover:bg-amber-300"
                  >
                    <AppWindow className="h-4 w-4" /> Mở Cửa sổ nổi cạnh bài học
                  </button>
                  <a
                    href={activeTool.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center gap-2 rounded-full border-2 border-white/30 bg-white/10 px-5 text-sm font-extrabold text-white transition hover:bg-white/20"
                  >
                    Mở Tab mới <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </motion.section>
    </div>
  );
}
