-- Migration 0073: Add supercar_id column to student_wardrobe for 10 2D Anime Supercars collection
ALTER TABLE student_wardrobe ADD COLUMN supercar_id TEXT NOT NULL DEFAULT 'car_none';
