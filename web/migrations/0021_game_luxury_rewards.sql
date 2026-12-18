-- v11.1: Giao diện Nền Hồ Sơ Cao Cấp (Premium Profile Banners 800 - 3000 Kim cương)
ALTER TABLE game_student_wallet ADD COLUMN active_banner TEXT NOT NULL DEFAULT 'default';
ALTER TABLE game_student_wallet ADD COLUMN unlocked_banners TEXT NOT NULL DEFAULT '["default"]';
