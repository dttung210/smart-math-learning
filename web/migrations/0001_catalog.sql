-- Starter schema. Use local/dev before production. No real users or videos seeded.
PRAGMA foreign_keys = ON;
CREATE TABLE courses (
  id TEXT PRIMARY KEY, title TEXT NOT NULL, sort_order INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'draft' CHECK(status IN ('draft','published','hidden')),
  drive_folder_id TEXT UNIQUE, updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE chapters (
  id TEXT PRIMARY KEY, course_id TEXT NOT NULL REFERENCES courses(id), title TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0, status TEXT NOT NULL DEFAULT 'draft' CHECK(status IN ('draft','published','hidden')),
  drive_folder_id TEXT UNIQUE, updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE lessons (
  id TEXT PRIMARY KEY, chapter_id TEXT NOT NULL REFERENCES chapters(id), title TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0, status TEXT NOT NULL DEFAULT 'draft' CHECK(status IN ('draft','published','hidden')),
  drive_folder_id TEXT UNIQUE, updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE topics (
  id TEXT PRIMARY KEY, lesson_id TEXT NOT NULL REFERENCES lessons(id), title TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0, status TEXT NOT NULL DEFAULT 'draft' CHECK(status IN ('draft','published','hidden')),
  drive_folder_id TEXT UNIQUE, updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE videos (
  id TEXT PRIMARY KEY, topic_id TEXT NOT NULL REFERENCES topics(id), title TEXT NOT NULL,
  drive_file_id TEXT NOT NULL UNIQUE, resource_key TEXT, duration_seconds INTEGER CHECK(duration_seconds IS NULL OR duration_seconds >= 0),
  sort_order INTEGER NOT NULL DEFAULT 0, status TEXT NOT NULL DEFAULT 'draft' CHECK(status IN ('draft','published','hidden')),
  share_verified_at TEXT, updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CHECK(status <> 'published' OR share_verified_at IS NOT NULL)
);
CREATE INDEX chapters_parent ON chapters(course_id, status, sort_order);
CREATE INDEX lessons_parent ON lessons(chapter_id, status, sort_order);
CREATE INDEX topics_parent ON topics(lesson_id, status, sort_order);
CREATE INDEX videos_parent ON videos(topic_id, status, sort_order);
CREATE TABLE admin_sessions (
  token_hash TEXT PRIMARY KEY, google_sub TEXT NOT NULL, expires_at INTEGER NOT NULL, revoked_at INTEGER
);
CREATE INDEX admin_sessions_expiry ON admin_sessions(expires_at);
CREATE TABLE audit_events (
  id TEXT PRIMARY KEY, actor_sub TEXT NOT NULL, action TEXT NOT NULL,
  entity_id TEXT, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE settings (key TEXT PRIMARY KEY, value TEXT NOT NULL);
-- Never store OAuth secrets or raw tokens here. Student accounts are not implemented in phase 1.
