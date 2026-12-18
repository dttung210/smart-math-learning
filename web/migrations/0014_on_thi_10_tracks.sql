-- Migration 0014: Ensure "Ôn thi vào 10" has two structured tracks:
-- 1. Kiến thức vào 10 cơ bản
-- 2. Các chủ đề Ôn thi vào 10
INSERT OR IGNORE INTO courses (id, title, description, cover_theme, sort_order, status)
VALUES ('CRS_NC_ONTHI10', 'Ôn thi vào 10', 'Tổng ôn chuyên đề trọng tâm & luyện đề tuyển sinh vào lớp 10.', 'purple', 15, 'published');

INSERT OR IGNORE INTO chapters (id, course_id, title, sort_order, status)
VALUES ('CHP_NC_ONTHI10_ROOT', 'CRS_NC_ONTHI10', 'Kiến thức vào 10 cơ bản', 1, 'published');

UPDATE chapters
SET title = 'Kiến thức vào 10 cơ bản', sort_order = 1, status = 'published'
WHERE id = 'CHP_NC_ONTHI10_ROOT' AND course_id = 'CRS_NC_ONTHI10';

INSERT OR IGNORE INTO lessons (id, chapter_id, title, sort_order, status)
VALUES ('LSN_NC_ONTHI10_ROOT', 'CHP_NC_ONTHI10_ROOT', 'Kiến thức vào 10 cơ bản', 1, 'published');

UPDATE lessons
SET title = 'Kiến thức vào 10 cơ bản', sort_order = 1, status = 'published'
WHERE id = 'LSN_NC_ONTHI10_ROOT' AND chapter_id = 'CHP_NC_ONTHI10_ROOT';

INSERT OR IGNORE INTO chapters (id, course_id, title, sort_order, status)
VALUES ('CHP_NC_ONTHI10_EXAM', 'CRS_NC_ONTHI10', 'Các chủ đề Ôn thi vào 10', 2, 'published');

INSERT OR IGNORE INTO lessons (id, chapter_id, title, sort_order, status)
VALUES ('LSN_NC_ONTHI10_EXAM', 'CHP_NC_ONTHI10_EXAM', 'Các chủ đề Ôn thi vào 10', 1, 'published');
