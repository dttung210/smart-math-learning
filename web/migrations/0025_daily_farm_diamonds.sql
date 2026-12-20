ALTER TABLE game_student_wallet ADD COLUMN daily_farm_date TEXT;
ALTER TABLE game_student_wallet ADD COLUMN daily_farm_count INTEGER NOT NULL DEFAULT 0;
