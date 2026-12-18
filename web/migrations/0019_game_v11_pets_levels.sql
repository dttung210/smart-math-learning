-- Big Update v11.0: Linh vật đồng hành (Pets) & hỗ trợ Level 1-100 (300 XP / Level)
ALTER TABLE game_student_wallet ADD COLUMN active_pet TEXT NOT NULL DEFAULT '';
ALTER TABLE game_student_wallet ADD COLUMN unlocked_pets TEXT NOT NULL DEFAULT '[]';
