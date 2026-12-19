-- Big Update v13.0: Theo dõi +10 XP hoàn thành Video (mỗi video tối đa 1 lần)
ALTER TABLE video_progress ADD COLUMN xp_awarded INTEGER NOT NULL DEFAULT 0;
