import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { cn } from '@/lib/utils';

export const DEFAULT_COURSE_COVER = '/images/grade-default-editorial.jpg';

export interface CourseCoverPreset {
  id: string;
  label: string;
  url: string;
}

export const COURSE_COVER_PRESETS: CourseCoverPreset[] = [
  { id: 'grade-6', label: 'Toán 6 — Số học & Hình phẳng', url: '/images/grade-6-editorial.jpg' },
  { id: 'grade-7', label: 'Toán 7 — Tỉ lệ thức & Tam giác', url: '/images/grade-7-editorial.jpg' },
  { id: 'grade-8', label: 'Toán 8 — Hằng đẳng thức & Đồng dạng', url: '/images/grade-8-editorial.jpg' },
  { id: 'grade-9', label: 'Toán 9 — Căn bậc hai & Đường tròn', url: '/images/grade-9-editorial.jpg' },
  { id: 'grade-10', label: 'Ôn thi vào 10 — Tổng ôn chuyên đề', url: '/images/grade-10-editorial.jpg' },
  { id: 'grade-default', label: 'Khóa học Toán tổng quát (Mặc định)', url: '/images/grade-default-editorial.jpg' },
  { id: 'home-hero', label: 'Học viện Toán Thầy Tùng', url: '/images/home-hero-editorial.jpg' },
  { id: 'home-classroom', label: 'Phòng học Video & Infographic', url: '/images/home-classroom-editorial.jpg' },
];

/**
 * Resolves the cover image for any course safely:
 * 1. Explicit `course.cover_image` (preset path or uploaded image data URL)
 * 2. Grade/title detection for 6, 7, 8, 9, and 10 ("Ôn thi vào 10")
 * 3. Guaranteed fallback to DEFAULT_COURSE_COVER
 */
export function resolveCourseCoverImage(course: {
  cover_image?: string | null;
  title?: string;
  grade?: string | number;
}): string {
  const custom = (course.cover_image || '').trim();
  if (custom) return custom;

  const gradeText = course.grade !== undefined && course.grade !== null ? String(course.grade).trim() : '';
  const combined = `${gradeText} ${course.title || ''}`.toLowerCase();

  if (
    gradeText === '10' ||
    combined.includes('vào 10') ||
    combined.includes('lớp 10') ||
    combined.includes('toán 10')
  ) {
    return '/images/grade-10-editorial.jpg';
  }
  if (gradeText === '9' || /\b9\b/.test(combined) || combined.includes('lớp 9') || combined.includes('toán 9')) {
    return '/images/grade-9-editorial.jpg';
  }
  if (gradeText === '8' || /\b8\b/.test(combined) || combined.includes('lớp 8') || combined.includes('toán 8')) {
    return '/images/grade-8-editorial.jpg';
  }
  if (gradeText === '7' || /\b7\b/.test(combined) || combined.includes('lớp 7') || combined.includes('toán 7')) {
    return '/images/grade-7-editorial.jpg';
  }
  if (gradeText === '6' || /\b6\b/.test(combined) || combined.includes('lớp 6') || combined.includes('toán 6')) {
    return '/images/grade-6-editorial.jpg';
  }

  return DEFAULT_COURSE_COVER;
}

export function TealReveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.26, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function TealGlassCard({
  children,
  className,
  hoverLift = true,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & {
  hoverLift?: boolean;
}) {
  return (
    <div
      {...props}
      className={cn(
        'teal-glass-card',
        hoverLift && 'hover:-translate-y-0.5',
        className
      )}
    >
      {children}
    </div>
  );
}

export function TealSectionHeader({
  badge,
  title,
  description,
  rightSlot,
  className,
}: {
  badge?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  rightSlot?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn('flex flex-wrap items-end justify-between gap-4', className)}>
      <div className="min-w-0 space-y-1.5">
        {badge && (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-500/30 bg-teal-500/10 px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-teal-800 dark:border-teal-400/30 dark:bg-teal-400/10 dark:text-teal-200">
            {badge}
          </span>
        )}
        <h2 className="font-display text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
          {title}
        </h2>
        {description && (
          <p className="max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {description}
          </p>
        )}
      </div>
      {rightSlot && <div className="flex shrink-0 flex-wrap items-center gap-2.5">{rightSlot}</div>}
    </div>
  );
}
