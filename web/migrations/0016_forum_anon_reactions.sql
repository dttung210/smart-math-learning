-- 0016_forum_anon_reactions.sql
-- Add anonymous posting toggle, post reaction types, and comment likes to Forum
ALTER TABLE forum_posts ADD COLUMN is_anonymous INTEGER NOT NULL DEFAULT 0;
ALTER TABLE forum_comments ADD COLUMN is_anonymous INTEGER NOT NULL DEFAULT 0;
ALTER TABLE forum_likes ADD COLUMN reaction TEXT NOT NULL DEFAULT 'like';

CREATE TABLE IF NOT EXISTS forum_comment_likes (
  comment_id TEXT NOT NULL REFERENCES forum_comments(id) ON DELETE CASCADE,
  user_id TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (comment_id, user_id)
);
