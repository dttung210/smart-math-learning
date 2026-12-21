-- v27.0: Phòng Lý Thuyết Chẩn Đoán & Đề Xuất Video Học Lại
CREATE TABLE IF NOT EXISTS theory_lab_results (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  chapter_id TEXT NOT NULL,
  score INTEGER NOT NULL DEFAULT 0,
  total INTEGER NOT NULL DEFAULT 0,
  pct INTEGER NOT NULL DEFAULT 0,
  passed INTEGER NOT NULL DEFAULT 0,
  wrong_count INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(user_id, chapter_id)
);

CREATE INDEX IF NOT EXISTS idx_theory_lab_user ON theory_lab_results(user_id);
