-- 0015_game_modes_vault.sql
-- Track wrong answers vault, Speed Blitz high score, best combo, and achievement badges per student
ALTER TABLE game_student_wallet ADD COLUMN wrong_q_ids TEXT NOT NULL DEFAULT '[]';
ALTER TABLE game_student_wallet ADD COLUMN best_blitz_score INTEGER NOT NULL DEFAULT 0;
ALTER TABLE game_student_wallet ADD COLUMN best_combo INTEGER NOT NULL DEFAULT 0;
ALTER TABLE game_student_wallet ADD COLUMN unlocked_badges TEXT NOT NULL DEFAULT '[]';
