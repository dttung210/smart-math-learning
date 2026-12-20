ALTER TABLE game_student_wallet ADD COLUMN checkin_streak INTEGER NOT NULL DEFAULT 0;
ALTER TABLE game_student_wallet ADD COLUMN last_checkin_date TEXT;
