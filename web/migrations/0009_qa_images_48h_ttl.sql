-- 0009_qa_images_48h_ttl.sql
-- Add image attachment support and 48-hour real-time auto-expiry for 1-on-1 Q&A
ALTER TABLE student_questions ADD COLUMN question_image TEXT;
ALTER TABLE student_questions ADD COLUMN answer_image TEXT;
ALTER TABLE student_questions ADD COLUMN expires_at TEXT;

UPDATE student_questions
SET expires_at = datetime(COALESCE(answered_at, created_at), '+48 hours')
WHERE expires_at IS NULL;

CREATE INDEX IF NOT EXISTS idx_questions_expires ON student_questions(expires_at);
