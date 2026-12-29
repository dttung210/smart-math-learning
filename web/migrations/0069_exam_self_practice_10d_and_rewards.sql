-- v158.0: Exam & Theory Lab diamond rewards tracking (expires_at already exists on azota_submissions)
ALTER TABLE azota_submissions ADD COLUMN diamonds_awarded INTEGER NOT NULL DEFAULT 0;
ALTER TABLE theory_lab_results ADD COLUMN diamonds_awarded INTEGER NOT NULL DEFAULT 0;
