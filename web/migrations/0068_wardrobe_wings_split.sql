-- v153.0: Add separate wing_id column to student_wardrobe so Wings & Surrounding Effects are independent slots
ALTER TABLE student_wardrobe ADD COLUMN wing_id TEXT NOT NULL DEFAULT 'wing_none';
