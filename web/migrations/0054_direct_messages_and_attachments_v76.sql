-- 0054_direct_messages_and_attachments_v76.sql
-- Direct Messages (1-on-1 Teacher <-> Student) and File Attachments (Forum + DM) with 10-day auto-expiry

CREATE TABLE IF NOT EXISTS file_attachments (
  id TEXT PRIMARY KEY,
  scope TEXT NOT NULL CHECK(scope IN ('forum', 'dm')),
  target_id TEXT,
  student_id TEXT,
  owner_role TEXT NOT NULL CHECK(owner_role IN ('student', 'admin')),
  owner_id TEXT NOT NULL,
  file_name TEXT NOT NULL,
  mime_type TEXT NOT NULL,
  file_size INTEGER NOT NULL DEFAULT 0,
  data_base64 TEXT,
  drive_url TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  expires_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_file_attachments_expires ON file_attachments(expires_at);
CREATE INDEX IF NOT EXISTS idx_file_attachments_scope_target ON file_attachments(scope, target_id);
CREATE INDEX IF NOT EXISTS idx_file_attachments_student ON file_attachments(student_id);
CREATE INDEX IF NOT EXISTS idx_file_attachments_owner ON file_attachments(owner_role, owner_id);

CREATE TABLE IF NOT EXISTS direct_messages (
  id TEXT PRIMARY KEY,
  student_id TEXT NOT NULL,
  sender_role TEXT NOT NULL CHECK(sender_role IN ('student', 'admin')),
  sender_id TEXT NOT NULL,
  sender_name TEXT NOT NULL,
  message TEXT NOT NULL DEFAULT '',
  attachment_ids_json TEXT NOT NULL DEFAULT '[]',
  read_by_student INTEGER NOT NULL DEFAULT 0,
  read_by_admin INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  expires_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_direct_messages_student_created ON direct_messages(student_id, created_at ASC);
CREATE INDEX IF NOT EXISTS idx_direct_messages_expires ON direct_messages(expires_at);
CREATE INDEX IF NOT EXISTS idx_direct_messages_unread_admin ON direct_messages(read_by_admin, student_id);
CREATE INDEX IF NOT EXISTS idx_direct_messages_unread_student ON direct_messages(student_id, read_by_student);

ALTER TABLE forum_posts ADD COLUMN attachment_ids_json TEXT NOT NULL DEFAULT '[]';
ALTER TABLE forum_comments ADD COLUMN attachment_ids_json TEXT NOT NULL DEFAULT '[]';
