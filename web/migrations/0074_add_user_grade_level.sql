-- Migration 0074: Add official grade_level (6, 7, 8, 9) to users for strict Grade Leaderboard & 1-click Teacher Class Assignment
ALTER TABLE users ADD COLUMN grade_level INTEGER NOT NULL DEFAULT 0;

-- Backfill grade_level from each student's most recent active course enrollment
UPDATE users
SET grade_level = COALESCE(
  (
    SELECT
      CASE
        WHEN c.id LIKE '%_6' OR c.title LIKE '%Toán 6%' THEN 6
        WHEN c.id LIKE '%_7' OR c.title LIKE '%Toán 7%' THEN 7
        WHEN c.id LIKE '%_8' OR c.title LIKE '%Toán 8%' THEN 8
        WHEN c.id LIKE '%_9' OR c.title LIKE '%Toán 9%' THEN 9
        ELSE 0
      END
    FROM enrollments e
    JOIN courses c ON c.id = e.course_id
    WHERE e.user_id = users.id AND e.status = 'active'
    ORDER BY e.created_at DESC
    LIMIT 1
  ),
  0
)
WHERE role = 'student';
