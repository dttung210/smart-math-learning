-- Migration 0059: Support 2-file Exam & Answer Key uploads, Self-Practice vs Teacher-Graded modes in Azota Exam Room
ALTER TABLE azota_exams ADD COLUMN exam_mode TEXT NOT NULL DEFAULT 'teacher_graded';
ALTER TABLE azota_exams ADD COLUMN exam_file_name TEXT NOT NULL DEFAULT '';
ALTER TABLE azota_exams ADD COLUMN exam_file_mime TEXT NOT NULL DEFAULT '';
ALTER TABLE azota_exams ADD COLUMN exam_file_data TEXT NOT NULL DEFAULT '';
ALTER TABLE azota_exams ADD COLUMN answer_file_name TEXT NOT NULL DEFAULT '';
ALTER TABLE azota_exams ADD COLUMN answer_file_mime TEXT NOT NULL DEFAULT '';
ALTER TABLE azota_exams ADD COLUMN answer_file_data TEXT NOT NULL DEFAULT '';
