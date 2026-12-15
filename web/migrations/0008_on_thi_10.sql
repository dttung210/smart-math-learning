-- Migration 0008: Add "Ôn thi vào 10" course (topic-only flat mode)
INSERT OR IGNORE INTO courses (id, title, description, cover_theme, sort_order, status)
VALUES ('CRS_NC_ONTHI10', 'Ôn thi vào 10', 'Tổng ôn chuyên đề trọng tâm & luyện đề tuyển sinh vào lớp 10.', 'purple', 15, 'published');

INSERT OR IGNORE INTO chapters (id, course_id, title, sort_order, status)
VALUES ('CHP_NC_ONTHI10_ROOT', 'CRS_NC_ONTHI10', 'Chuyên đề ôn thi vào 10', 1, 'published');

INSERT OR IGNORE INTO lessons (id, chapter_id, title, sort_order, status)
VALUES ('LSN_NC_ONTHI10_ROOT', 'CHP_NC_ONTHI10_ROOT', 'Chuyên đề ôn thi vào 10', 1, 'published');
