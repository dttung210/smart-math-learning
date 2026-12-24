-- v60.0: Independent 3-tier single-attempt ranked scoring for Game Campaign
CREATE TABLE IF NOT EXISTS game_ranked_attempts (
  user_id TEXT NOT NULL,
  chapter_id TEXT NOT NULL,
  stage_num INTEGER NOT NULL,
  tier INTEGER NOT NULL,
  correct_count INTEGER NOT NULL DEFAULT 0,
  total_count INTEGER NOT NULL DEFAULT 1,
  time_ms INTEGER NOT NULL DEFAULT 0,
  max_combo INTEGER NOT NULL DEFAULT 0,
  ranked_points INTEGER NOT NULL DEFAULT 0,
  passed INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id, chapter_id, stage_num, tier)
);

CREATE INDEX IF NOT EXISTS idx_game_ranked_attempts_user
  ON game_ranked_attempts(user_id, chapter_id, tier);

ALTER TABLE game_student_wallet ADD COLUMN ranked_score INTEGER NOT NULL DEFAULT 0;
