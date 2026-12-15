-- Migration 0007: Dedicated Infographic images attached to each Lesson
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS lesson_infographics (
  id TEXT PRIMARY KEY,
  lesson_id TEXT NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  image_url TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_lesson_infographics_lesson ON lesson_infographics(lesson_id, sort_order);
