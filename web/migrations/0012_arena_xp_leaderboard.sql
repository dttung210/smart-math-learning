-- 0012_arena_xp_leaderboard.sql
-- Official 1st-attempt-only Chapter Theory Assessment & XP Leaderboard
CREATE TABLE IF NOT EXISTS chapter_arena_attempts (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  course_id TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  chapter_id TEXT NOT NULL REFERENCES chapters(id) ON DELETE CASCADE,
  score INTEGER NOT NULL,
  correct_count INTEGER NOT NULL,
  total_count INTEGER NOT NULL,
  time_ms INTEGER NOT NULL,
  xp_earned INTEGER NOT NULL,
  join_order INTEGER NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(user_id, chapter_id)
);

CREATE INDEX IF NOT EXISTS idx_arena_chapter_rank
  ON chapter_arena_attempts(chapter_id, score DESC, time_ms ASC, join_order ASC);
CREATE INDEX IF NOT EXISTS idx_arena_user
  ON chapter_arena_attempts(user_id);
