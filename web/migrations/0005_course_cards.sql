-- Migration 0005: Course card description and cover theme for Student Course Grid
ALTER TABLE courses ADD COLUMN description TEXT;
ALTER TABLE courses ADD COLUMN cover_theme TEXT NOT NULL DEFAULT 'teal';
