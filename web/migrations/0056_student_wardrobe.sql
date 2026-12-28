-- 0056_student_wardrobe.sql
-- Student Cartoon Avatar Gender Lock & Diamond Wardrobe Shop
CREATE TABLE IF NOT EXISTS student_wardrobe (
  student_id TEXT PRIMARY KEY,
  gender TEXT,
  gender_locked INTEGER NOT NULL DEFAULT 0,
  hat_id TEXT NOT NULL DEFAULT 'hat_none',
  outfit_id TEXT NOT NULL DEFAULT 'outfit_boy_uniform',
  weapon_id TEXT NOT NULL DEFAULT 'weapon_wood_sword',
  aura_id TEXT NOT NULL DEFAULT 'aura_none',
  owned_items_json TEXT NOT NULL DEFAULT '[]',
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);
