-- 0052_forum_pin_hashtags_v57.sql
-- Add pinned post flag and hashtags column to forum_posts
ALTER TABLE forum_posts ADD COLUMN is_pinned INTEGER NOT NULL DEFAULT 0;
ALTER TABLE forum_posts ADD COLUMN hashtags TEXT NOT NULL DEFAULT '';
CREATE INDEX IF NOT EXISTS idx_forum_posts_pinned_created ON forum_posts(is_pinned DESC, created_at DESC);
