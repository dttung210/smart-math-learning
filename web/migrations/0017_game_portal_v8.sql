-- 0017_game_portal_v8.sql
-- Support Survival Tower, Boss Battle, Daily Streak & Daily Quests in Web Game Portal v8.0
ALTER TABLE game_student_wallet ADD COLUMN best_tower_floor INTEGER NOT NULL DEFAULT 0;
ALTER TABLE game_student_wallet ADD COLUMN bosses_defeated INTEGER NOT NULL DEFAULT 0;
ALTER TABLE game_student_wallet ADD COLUMN daily_streak INTEGER NOT NULL DEFAULT 0;
ALTER TABLE game_student_wallet ADD COLUMN last_play_date TEXT NOT NULL DEFAULT '';
ALTER TABLE game_student_wallet ADD COLUMN daily_claimed_json TEXT NOT NULL DEFAULT '{}';
