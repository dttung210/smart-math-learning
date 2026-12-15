-- Migration 0006: Assign distinct cover colors to existing KNTT and Advanced courses
UPDATE courses SET cover_theme = 'sky'     WHERE id = 'CRS_KNTT_6' AND cover_theme = 'teal';
UPDATE courses SET cover_theme = 'teal'    WHERE id = 'CRS_KNTT_7';
UPDATE courses SET cover_theme = 'emerald' WHERE id = 'CRS_KNTT_8' AND cover_theme = 'teal';
UPDATE courses SET cover_theme = 'indigo'  WHERE id = 'CRS_KNTT_9' AND cover_theme = 'teal';

UPDATE courses SET cover_theme = 'amber'   WHERE id = 'CRS_NC_6' AND cover_theme = 'teal';
UPDATE courses SET cover_theme = 'orange'  WHERE id = 'CRS_NC_7' AND cover_theme = 'teal';
UPDATE courses SET cover_theme = 'rose'    WHERE id = 'CRS_NC_8' AND cover_theme = 'teal';
UPDATE courses SET cover_theme = 'purple'  WHERE id = 'CRS_NC_9' AND cover_theme = 'teal';
