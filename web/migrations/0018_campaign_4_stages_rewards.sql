-- 0018_campaign_4_stages_rewards.sql
-- 4-Stage Linked Campaign per Chapter + VIP Titles + Chapter Medals + Real-Class Reward Redemptions
ALTER TABLE game_student_wallet ADD COLUMN vip_title TEXT NOT NULL DEFAULT '';
ALTER TABLE game_student_wallet ADD COLUMN unlocked_titles TEXT NOT NULL DEFAULT '[]';
ALTER TABLE game_student_wallet ADD COLUMN chapter_medals INTEGER NOT NULL DEFAULT 0;

CREATE TABLE IF NOT EXISTS game_campaign_progress (
  user_id TEXT NOT NULL,
  chapter_id TEXT NOT NULL,
  grade INTEGER NOT NULL,
  stage1_done INTEGER NOT NULL DEFAULT 0,
  stage2_done INTEGER NOT NULL DEFAULT 0,
  stage3_done INTEGER NOT NULL DEFAULT 0,
  stage4_done INTEGER NOT NULL DEFAULT 0,
  medal_earned INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id, chapter_id)
);

CREATE TABLE IF NOT EXISTS game_reward_redemptions (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  reward_id TEXT NOT NULL,
  reward_name TEXT NOT NULL,
  cost_diamonds INTEGER NOT NULL,
  voucher_code TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_game_rewards_user ON game_reward_redemptions(user_id, created_at DESC);
