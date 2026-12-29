-- v141.0: Add exam_category ('chapter' | 'semester' | 'general') and chapter_label to azota_exams
ALTER TABLE azota_exams ADD COLUMN exam_category TEXT NOT NULL DEFAULT 'general';
ALTER TABLE azota_exams ADD COLUMN chapter_label TEXT DEFAULT '';

CREATE INDEX IF NOT EXISTS idx_azota_exams_mode_cat_grade
  ON azota_exams (status, exam_mode, exam_category, grade);
