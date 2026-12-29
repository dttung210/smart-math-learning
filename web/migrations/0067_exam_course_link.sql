-- v145.0: Link azota_exams to dynamic Teacher-managed courses (classes)
ALTER TABLE azota_exams ADD COLUMN course_id TEXT DEFAULT '';

CREATE INDEX IF NOT EXISTS idx_azota_exams_course_id ON azota_exams (course_id);

-- Backfill existing Grade 6-9 exams to their matching KNTT courses
UPDATE azota_exams SET course_id = 'CRS_KNTT_6' WHERE (course_id IS NULL OR course_id = '') AND grade LIKE '%6%';
UPDATE azota_exams SET course_id = 'CRS_KNTT_7' WHERE (course_id IS NULL OR course_id = '') AND grade LIKE '%7%';
UPDATE azota_exams SET course_id = 'CRS_KNTT_8' WHERE (course_id IS NULL OR course_id = '') AND grade LIKE '%8%';
UPDATE azota_exams SET course_id = 'CRS_KNTT_9' WHERE (course_id IS NULL OR course_id = '') AND grade LIKE '%9%';
