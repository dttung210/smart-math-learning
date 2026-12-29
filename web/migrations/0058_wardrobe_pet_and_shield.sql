-- Migration 0058: Add shield_id and pet_id columns to student_wardrobe for modular shields & battle pets
ALTER TABLE student_wardrobe ADD COLUMN shield_id TEXT NOT NULL DEFAULT 'shield_none';
ALTER TABLE student_wardrobe ADD COLUMN pet_id TEXT NOT NULL DEFAULT 'pet_slime_math';
