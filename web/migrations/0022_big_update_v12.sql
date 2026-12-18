-- Big Update v12.0: Ghim Lời Giải Chuẩn trên Diễn đàn, Thông báo Ghim toàn lớp & Chuyên cần học sinh
ALTER TABLE forum_posts ADD COLUMN pinned_comment_id TEXT NOT NULL DEFAULT '';
ALTER TABLE users ADD COLUMN last_seen_at TEXT NOT NULL DEFAULT '';

CREATE TABLE IF NOT EXISTS class_announcements (
  id TEXT PRIMARY KEY,
  content TEXT NOT NULL,
  tone TEXT NOT NULL DEFAULT 'teal',
  active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
