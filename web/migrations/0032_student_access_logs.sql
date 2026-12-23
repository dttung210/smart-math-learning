-- Plan B (v39.0): Lightweight 10-day student access & activity logs
CREATE TABLE IF NOT EXISTS student_access_logs (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  event_type TEXT NOT NULL,
  target_id TEXT,
  target_title TEXT,
  device_label TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_student_access_logs_user_time
  ON student_access_logs(user_id, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_student_access_logs_created
  ON student_access_logs(created_at);
