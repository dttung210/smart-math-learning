-- 0011_flashcard_match.sql
-- Chapter-level Memory Match Flashcard Game & Student Best Time Leaderboard
CREATE TABLE IF NOT EXISTS chapter_flashcards (
  id TEXT PRIMARY KEY,
  chapter_id TEXT NOT NULL REFERENCES chapters(id) ON DELETE CASCADE,
  card_a TEXT NOT NULL,
  card_b TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS student_flashcard_scores (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  chapter_id TEXT NOT NULL REFERENCES chapters(id) ON DELETE CASCADE,
  best_time_ms INTEGER NOT NULL,
  best_flips INTEGER NOT NULL,
  attempts INTEGER NOT NULL DEFAULT 1,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(user_id, chapter_id)
);

CREATE INDEX IF NOT EXISTS idx_flashcards_chapter ON chapter_flashcards(chapter_id, sort_order);
CREATE INDEX IF NOT EXISTS idx_flashcard_scores_user ON student_flashcard_scores(user_id, chapter_id);
CREATE INDEX IF NOT EXISTS idx_flashcard_scores_chap ON student_flashcard_scores(chapter_id, best_time_ms ASC);
