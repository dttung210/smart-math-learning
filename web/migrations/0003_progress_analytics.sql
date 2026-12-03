-- Migration 0003: Student video progress sync and last login analytics
PRAGMA foreign_keys = ON;

ALTER TABLE users ADD COLUMN last_login_at TEXT;

CREATE TABLE IF NOT EXISTS video_progress (
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  video_id TEXT NOT NULL REFERENCES videos(id) ON DELETE CASCADE,
  watched INTEGER NOT NULL DEFAULT 0,
  last_opened_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id, video_id)
);

CREATE INDEX IF NOT EXISTS idx_video_progress_user ON video_progress(user_id, last_opened_at DESC);
