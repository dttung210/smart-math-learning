-- 0013_game_vioedu.sql
-- Completely isolated VioEdu-style Math Game database tables
CREATE TABLE IF NOT EXISTS game_questions (
  id TEXT PRIMARY KEY,
  grade INTEGER NOT NULL CHECK(grade IN (6, 7, 8, 9, 10)),
  course_id TEXT NOT NULL,
  chapter_id TEXT NOT NULL,
  chapter_title TEXT NOT NULL,
  question_type TEXT NOT NULL DEFAULT 'practice' CHECK(question_type IN ('practice', 'theory')),
  difficulty TEXT NOT NULL DEFAULT 'easy' CHECK(difficulty IN ('easy', 'medium', 'hard')),
  pattern_key TEXT NOT NULL,
  stem TEXT NOT NULL,
  opt_a TEXT NOT NULL,
  opt_b TEXT NOT NULL,
  opt_c TEXT NOT NULL,
  opt_d TEXT NOT NULL,
  correct_opt TEXT NOT NULL CHECK(correct_opt IN ('A', 'B', 'C', 'D')),
  explanation TEXT,
  image_url TEXT,
  status TEXT NOT NULL DEFAULT 'published' CHECK(status IN ('published', 'hidden')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS game_stage_attempts (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  grade INTEGER NOT NULL,
  chapter_id TEXT NOT NULL,
  score INTEGER NOT NULL,
  stars INTEGER NOT NULL DEFAULT 0,
  correct_count INTEGER NOT NULL,
  total_count INTEGER NOT NULL,
  time_ms INTEGER NOT NULL,
  xp_earned INTEGER NOT NULL,
  diamonds_earned INTEGER NOT NULL DEFAULT 0,
  join_order INTEGER NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(user_id, chapter_id)
);

CREATE TABLE IF NOT EXISTS game_student_wallet (
  user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  total_xp INTEGER NOT NULL DEFAULT 0,
  diamonds INTEGER NOT NULL DEFAULT 0,
  avatar_frame TEXT NOT NULL DEFAULT 'default',
  unlocked_frames TEXT NOT NULL DEFAULT '["default"]',
  recent_q_ids TEXT NOT NULL DEFAULT '[]',
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_game_q_chapter ON game_questions(grade, chapter_id, status);
CREATE INDEX IF NOT EXISTS idx_game_q_pattern ON game_questions(chapter_id, pattern_key);
CREATE INDEX IF NOT EXISTS idx_game_stage_rank ON game_stage_attempts(chapter_id, score DESC, time_ms ASC, join_order ASC);
CREATE INDEX IF NOT EXISTS idx_game_wallet_xp ON game_student_wallet(total_xp DESC, updated_at ASC);
