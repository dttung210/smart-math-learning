-- Big Update v14.0: Chiều sâu 3 Cấp độ Thử thách, Vương Miện Chương & Nhiệm Vụ Ẩn trong Chặng
ALTER TABLE game_campaign_progress ADD COLUMN tier_unlocked INTEGER NOT NULL DEFAULT 1;
ALTER TABLE game_campaign_progress ADD COLUMN crown_earned INTEGER NOT NULL DEFAULT 0;
ALTER TABLE game_campaign_progress ADD COLUMN secret_quests_done TEXT NOT NULL DEFAULT '[]';
