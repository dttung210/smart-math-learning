-- Idempotent seed: Toán 6, 7, 8, 9 – Nâng cao
-- Mỗi lớp nâng cao có sẵn 1 chapter/lesson ẩn trong UI làm container để thầy chỉ cần nhập Tên chủ đề & Video.

INSERT OR IGNORE INTO courses (id, title, sort_order, status) VALUES ('CRS_NC_6', 'Toán 6 – Nâng cao', 11, 'published');
INSERT OR IGNORE INTO chapters (id, course_id, title, sort_order, status) VALUES ('CHP_NC_6_ROOT', 'CRS_NC_6', 'Chuyên đề nâng cao', 1, 'published');
INSERT OR IGNORE INTO lessons (id, chapter_id, title, sort_order, status) VALUES ('LSN_NC_6_ROOT', 'CHP_NC_6_ROOT', 'Chuyên đề nâng cao', 1, 'published');

INSERT OR IGNORE INTO courses (id, title, sort_order, status) VALUES ('CRS_NC_7', 'Toán 7 – Nâng cao', 12, 'published');
INSERT OR IGNORE INTO chapters (id, course_id, title, sort_order, status) VALUES ('CHP_NC_7_ROOT', 'CRS_NC_7', 'Chuyên đề nâng cao', 1, 'published');
INSERT OR IGNORE INTO lessons (id, chapter_id, title, sort_order, status) VALUES ('LSN_NC_7_ROOT', 'CHP_NC_7_ROOT', 'Chuyên đề nâng cao', 1, 'published');

INSERT OR IGNORE INTO courses (id, title, sort_order, status) VALUES ('CRS_NC_8', 'Toán 8 – Nâng cao', 13, 'published');
INSERT OR IGNORE INTO chapters (id, course_id, title, sort_order, status) VALUES ('CHP_NC_8_ROOT', 'CRS_NC_8', 'Chuyên đề nâng cao', 1, 'published');
INSERT OR IGNORE INTO lessons (id, chapter_id, title, sort_order, status) VALUES ('LSN_NC_8_ROOT', 'CHP_NC_8_ROOT', 'Chuyên đề nâng cao', 1, 'published');

INSERT OR IGNORE INTO courses (id, title, sort_order, status) VALUES ('CRS_NC_9', 'Toán 9 – Nâng cao', 14, 'published');
INSERT OR IGNORE INTO chapters (id, course_id, title, sort_order, status) VALUES ('CHP_NC_9_ROOT', 'CRS_NC_9', 'Chuyên đề nâng cao', 1, 'published');
INSERT OR IGNORE INTO lessons (id, chapter_id, title, sort_order, status) VALUES ('LSN_NC_9_ROOT', 'CHP_NC_9_ROOT', 'Chuyên đề nâng cao', 1, 'published');
