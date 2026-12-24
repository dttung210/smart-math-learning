-- Plan 3.2 (v43.0): Grade 6 (Toán 6 - KNTT) Question Bank Expansion
-- Adds 54 verified SGK Toán 6 KNTT questions across all 9 curriculum chapters
-- Distribution per chapter: 1 easy + 2 medium + 3 hard (total: 9 easy, 18 medium, 27 hard)
-- Balanced correct_opt: 14 A, 14 B, 13 C, 13 D

-- ============================================================================
-- Chương I. TẬP HỢP CÁC SỐ TỰ NHIÊN (CHP_KNTT_6_01)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g6_v43_c01_01', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_01', 'Chương I. TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'easy', 'v43_CHP_KNTT_6_01_easy_01',
 'Cho tập hợp $A = \{x \in \mathbb{N} \mid 4 \le x < 9\}$. Số phần tử của tập hợp $A$ là:',
 '$5$', '$4$', '$6$', '$3$', 'A',
 'Liệt kê các phần tử: $A = \{4;\; 5;\; 6;\; 7;\; 8\}$, nên tập hợp $A$ có $5$ phần tử.', 'published'),

('g6_v43_c01_02', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_01', 'Chương I. TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'medium', 'v43_CHP_KNTT_6_01_medium_01',
 'Giá trị của biểu thức $A = 2^4 \cdot 5 - [131 - (13 - 4)^2]$ bằng:',
 '$20$', '$30$', '$40$', '$50$', 'B',
 '$A = 16 \cdot 5 - (131 - 9^2) = 80 - (131 - 81) = 80 - 50 = 30$.', 'published'),

('g6_v43_c01_03', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_01', 'Chương I. TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'medium', 'v43_CHP_KNTT_6_01_medium_02',
 'Tìm số tự nhiên $x$ thỏa mãn $3^{x - 1} = 81$:',
 '$x = 3$', '$x = 4$', '$x = 5$', '$x = 6$', 'C',
 'Ta có $81 = 3^4$, suy ra $3^{x - 1} = 3^4 \Rightarrow x - 1 = 4 \Rightarrow x = 5$.', 'published'),

('g6_v43_c01_04', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_01', 'Chương I. TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'hard', 'v43_CHP_KNTT_6_01_hard_01',
 'Một đoàn khách gồm $215$ người cần thuê xe ô tô loại $29$ chỗ ngồi (không tính tài xế) để đi tham quan. Hỏi cần thuê ít nhất bao nhiêu xe để chở hết đoàn khách đó?',
 '$6$ xe', '$7$ xe', '$9$ xe', '$8$ xe', 'D',
 'Ta có $215 = 29 \cdot 7 + 12$ (dư $12$ người). Vì còn dư $12$ người nên cần thêm $1$ xe nữa, tổng cộng ít nhất $7 + 1 = 8$ xe.', 'published'),

('g6_v43_c01_05', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_01', 'Chương I. TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'hard', 'v43_CHP_KNTT_6_01_hard_02',
 'Bạn Minh mang $200\,000$ đồng đi nhà sách mua $8$ quyển vở giá $12\,000$ đồng/quyển và $4$ chiếc bút bi giá $6\,500$ đồng/chiếc. Số tiền còn lại bạn Minh dùng để mua các hộp bút màu giá $26\,000$ đồng/hộp. Bạn Minh mua được nhiều nhất bao nhiêu hộp bút màu?',
 '$3$ hộp', '$2$ hộp', '$4$ hộp', '$5$ hộp', 'A',
 'Số tiền mua vở và bút bi: $8 \cdot 12\,000 + 4 \cdot 6\,500 = 96\,000 + 26\,000 = 122\,000$ đồng. Số tiền còn lại: $200\,000 - 122\,000 = 78\,000$ đồng. Mua được nhiều nhất $78\,000 : 26\,000 = 3$ hộp.', 'published'),

('g6_v43_c01_06', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_01', 'Chương I. TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'hard', 'v43_CHP_KNTT_6_01_hard_03',
 'Tính tổng $S = 1 + 2 + 2^2 + 2^3 + \dots + 2^7$. Giá trị của $S$ bằng:',
 '$254$', '$255$', '$256$', '$511$', 'B',
 'Nhân hai vế với $2$: $2S = 2 + 2^2 + 2^3 + \dots + 2^8$. Lấy $2S - S$ ta được $S = 2^8 - 1 = 256 - 1 = 255$.', 'published');

-- ============================================================================
-- Chương II. TÍNH CHIA HẾT TRONG TẬP HỢP CÁC SỐ TỰ NHIÊN (CHP_KNTT_6_02)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g6_v43_c02_01', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_02', 'Chương II. TÍNH CHIA HẾT TRONG TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'easy', 'v43_CHP_KNTT_6_02_easy_01',
 'Trong các số sau đây, số nào là số nguyên tố?',
 '$51$', '$57$', '$53$', '$63$', 'C',
 'Ta có $51 = 3 \cdot 17$, $57 = 3 \cdot 19$, $63 = 9 \cdot 7$ đều là hợp số; chỉ có $53$ là số nguyên tố.', 'published'),

('g6_v43_c02_02', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_02', 'Chương II. TÍNH CHIA HẾT TRONG TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'medium', 'v43_CHP_KNTT_6_02_medium_01',
 'Tìm chữ số $a$ để số $\overline{47a0}$ chia hết cho cả $2, 3, 5$ và $9$:',
 '$a = 1$', '$a = 4$', '$a = 9$', '$a = 7$', 'D',
 'Số $\overline{47a0}$ tận cùng bằng $0$ nên chia hết cho $2$ và $5$. Để chia hết cho $9$ (cũng chia hết cho $3$) thì $4 + 7 + a + 0 = 11 + a \vdots 9 \Rightarrow a = 7$.', 'published'),

('g6_v43_c02_03', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_02', 'Chương II. TÍNH CHIA HẾT TRONG TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'medium', 'v43_CHP_KNTT_6_02_medium_02',
 'Phân tích số $180$ ra thừa số nguyên tố ta được kết quả đúng là:',
 '$2^2 \cdot 3^2 \cdot 5$', '$2^3 \cdot 3 \cdot 5$', '$2^2 \cdot 3 \cdot 5^2$', '$4 \cdot 9 \cdot 5$', 'A',
 'Ta có $180 = 18 \cdot 10 = (2 \cdot 3^2) \cdot (2 \cdot 5) = 2^2 \cdot 3^2 \cdot 5$.', 'published'),

('g6_v43_c02_04', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_02', 'Chương II. TÍNH CHIA HẾT TRONG TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'hard', 'v43_CHP_KNTT_6_02_hard_01',
 'Cô giáo muốn chia $72$ quyển vở và $48$ chiếc bút bi thành các phần thưởng như nhau sao cho số quyển vở và số bút bi ở mỗi phần thưởng đều bằng nhau. Hỏi có thể chia được nhiều nhất bao nhiêu phần thưởng?',
 '$16$ phần thưởng', '$24$ phần thưởng', '$12$ phần thưởng', '$36$ phần thưởng', 'B',
 'Số phần thưởng nhiều nhất là $\text{ƯCLN}(72, 48)$. Ta có $72 = 2^3 \cdot 3^2$, $48 = 2^4 \cdot 3 \Rightarrow \text{ƯCLN}(72, 48) = 2^3 \cdot 3 = 24$.', 'published'),

('g6_v43_c02_05', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_02', 'Chương II. TÍNH CHIA HẾT TRONG TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'hard', 'v43_CHP_KNTT_6_02_hard_02',
 'Số học sinh khối 6 của một trường khi xếp hàng $10$, hàng $12$, hàng $15$ đều vừa đủ. Biết số học sinh trong khoảng từ $150$ đến $200$ em. Số học sinh khối 6 của trường đó là:',
 '$150$ học sinh', '$160$ học sinh', '$180$ học sinh', '$190$ học sinh', 'C',
 'Số học sinh là bội chung của $10, 12, 15$. Ta có $\text{BCNN}(10, 12, 15) = 60$. Trong khoảng từ $150$ đến $200$, bội của $60$ duy nhất là $180$.', 'published'),

('g6_v43_c02_06', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_02', 'Chương II. TÍNH CHIA HẾT TRONG TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'hard', 'v43_CHP_KNTT_6_02_hard_03',
 'Hai bạn An và Bình cùng trực nhật vào ngày thứ Hai. Biết cứ $6$ ngày An trực nhật một lần, cứ $8$ ngày Bình trực nhật một lần. Hỏi sau ít nhất bao nhiêu ngày thì hai bạn lại cùng trực nhật vào một ngày?',
 '$14$ ngày', '$16$ ngày', '$48$ ngày', '$24$ ngày', 'D',
 'Số ngày ít nhất là $\text{BCNN}(6, 8) = 24$ ngày.', 'published');

-- ============================================================================
-- Chương III. SỐ NGUYÊN (CHP_KNTT_6_03)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g6_v43_c03_01', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_03', 'Chương III. SỐ NGUYÊN', 'practice', 'easy', 'v43_CHP_KNTT_6_03_easy_01',
 'Sắp xếp các số nguyên $-7;\; 4;\; -12;\; 0;\; 9$ theo thứ tự tăng dần ta được:',
 '$-12;\; -7;\; 0;\; 4;\; 9$', '$-7;\; -12;\; 0;\; 4;\; 9$', '$0;\; 4;\; -7;\; 9;\; -12$', '$9;\; 4;\; 0;\; -7;\; -12$', 'A',
 'Trên trục số nằm ngang, các số tăng dần từ trái sang phải: $-12 < -7 < 0 < 4 < 9$.', 'published'),

('g6_v43_c03_02', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_03', 'Chương III. SỐ NGUYÊN', 'practice', 'medium', 'v43_CHP_KNTT_6_03_medium_01',
 'Tính hợp lí giá trị biểu thức $M = (-25) \cdot 37 + (-25) \cdot 63$:',
 '$2500$', '$-2500$', '$-250$', '$-2400$', 'B',
 'Áp dụng tính chất phân phối: $M = (-25) \cdot (37 + 63) = (-25) \cdot 100 = -2500$.', 'published'),

('g6_v43_c03_03', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_03', 'Chương III. SỐ NGUYÊN', 'practice', 'medium', 'v43_CHP_KNTT_6_03_medium_02',
 'Tìm số nguyên $x$ thỏa mãn $3x - (-15) = -12$:',
 '$x = 9$', '$x = -1$', '$x = -9$', '$x = 1$', 'C',
 'Ta có $3x + 15 = -12 \Rightarrow 3x = -12 - 15 = -27 \Rightarrow x = -9$.', 'published'),

('g6_v43_c03_04', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_03', 'Chương III. SỐ NGUYÊN', 'practice', 'hard', 'v43_CHP_KNTT_6_03_hard_01',
 'Một tàu ngầm đang ở độ sâu $-120\text{ m}$ so với mực nước biển. Tàu tiếp tục lặn xuống thêm $45\text{ m}$, sau đó nổi lên $60\text{ m}$. Vị trí mới của tàu ngầm so với mực nước biển là:',
 '$-225\text{ m}$', '$-135\text{ m}$', '$-15\text{ m}$', '$-105\text{ m}$', 'D',
 'Vị trí mới của tàu ngầm là: $-120 - 45 + 60 = -165 + 60 = -105\text{ m}$.', 'published'),

('g6_v43_c03_05', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_03', 'Chương III. SỐ NGUYÊN', 'practice', 'hard', 'v43_CHP_KNTT_6_03_hard_02',
 'Trong một cuộc thi gồm $20$ câu hỏi, mỗi câu trả lời đúng được $+5$ điểm, mỗi câu trả lời sai bị $-2$ điểm (không bỏ trống câu nào). Bạn Lan trả lời đúng $14$ câu và sai $6$ câu. Tổng số điểm của bạn Lan là:',
 '$58$ điểm', '$82$ điểm', '$64$ điểm', '$52$ điểm', 'A',
 'Tổng số điểm của bạn Lan: $14 \cdot 5 + 6 \cdot (-2) = 70 - 12 = 58$ điểm.', 'published'),

('g6_v43_c03_06', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_03', 'Chương III. SỐ NGUYÊN', 'practice', 'hard', 'v43_CHP_KNTT_6_03_hard_03',
 'Tổng tất cả các số nguyên $x$ thỏa mãn $-8 \le x < 6$ bằng:',
 '$-15$', '$-21$', '$-13$', '$-27$', 'B',
 'Các cặp số đối nhau từ $-5$ đến $5$ có tổng bằng $0$. Tổng còn lại là $(-8) + (-7) + (-6) = -21$.', 'published');

-- ============================================================================
-- Chương IV. MỘT SỐ HÌNH PHẲNG TRONG THỰC TIỄN (CHP_KNTT_6_04)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g6_v43_c04_01', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_04', 'Chương IV. MỘT SỐ HÌNH PHẲNG TRONG THỰC TIỄN', 'practice', 'easy', 'v43_CHP_KNTT_6_04_easy_01',
 'Chu vi của một hình lục giác đều có độ dài mỗi cạnh bằng $7\text{ cm}$ là:',
 '$28\text{ cm}$', '$35\text{ cm}$', '$42\text{ cm}$', '$49\text{ cm}$', 'C',
 'Hình lục giác đều có $6$ cạnh bằng nhau nên chu vi là $6 \cdot 7 = 42\text{ cm}$.', 'published'),

('g6_v43_c04_02', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_04', 'Chương IV. MỘT SỐ HÌNH PHẲNG TRONG THỰC TIỄN', 'practice', 'medium', 'v43_CHP_KNTT_6_04_medium_01',
 'Một hình thang cân có độ dài hai đáy lần lượt là $8\text{ cm}$ và $14\text{ cm}$, chiều cao bằng $6\text{ cm}$. Diện tích của hình thang cân đó là:',
 '$132\text{ cm}^2$', '$48\text{ cm}^2$', '$84\text{ cm}^2$', '$66\text{ cm}^2$', 'D',
 'Diện tích hình thang cân: $S = \frac{(8 + 14) \cdot 6}{2} = \frac{22 \cdot 6}{2} = 66\text{ cm}^2$.', 'published'),

('g6_v43_c04_03', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_04', 'Chương IV. MỘT SỐ HÌNH PHẲNG TRONG THỰC TIỄN', 'practice', 'medium', 'v43_CHP_KNTT_6_04_medium_02',
 'Một hình bình hành có diện tích bằng $96\text{ cm}^2$ và độ dài một cạnh đáy bằng $12\text{ cm}$. Chiều cao ứng với cạnh đáy đó bằng:',
 '$8\text{ cm}$', '$16\text{ cm}$', '$6\text{ cm}$', '$12\text{ cm}$', 'A',
 'Từ $S = a \cdot h$ suy ra $h = \frac{S}{a} = \frac{96}{12} = 8\text{ cm}$.', 'published'),

('g6_v43_c04_04', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_04', 'Chương IV. MỘT SỐ HÌNH PHẲNG TRONG THỰC TIỄN', 'practice', 'hard', 'v43_CHP_KNTT_6_04_hard_01',
 'Một mảnh vườn hình chữ nhật có chiều dài $20\text{ m}$, chiều rộng $12\text{ m}$. Người ta làm một lối đi rộng $2\text{ m}$ chạy dọc theo chiều dài mảnh vườn. Diện tích phần đất còn lại để trồng cây là:',
 '$216\text{ m}^2$', '$200\text{ m}^2$', '$180\text{ m}^2$', '$220\text{ m}^2$', 'B',
 'Diện tích mảnh vườn là $20 \cdot 12 = 240\text{ m}^2$. Diện tích lối đi là $20 \cdot 2 = 40\text{ m}^2$. Phần trồng cây còn lại: $240 - 40 = 200\text{ m}^2$.', 'published'),

('g6_v43_c04_05', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_04', 'Chương IV. MỘT SỐ HÌNH PHẲNG TRONG THỰC TIỄN', 'practice', 'hard', 'v43_CHP_KNTT_6_04_hard_02',
 'Một căn phòng hình chữ nhật dài $8\text{ m}$, rộng $5\text{ m}$ được lát kín bằng các viên gạch hình vuông cạnh $50\text{ cm}$ (coi mạch vữa không đáng kể). Hỏi cần ít nhất bao nhiêu viên gạch?',
 '$80$ viên', '$120$ viên', '$160$ viên', '$200$ viên', 'C',
 'Đổi $8\text{ m} = 800\text{ cm}$, $5\text{ m} = 500\text{ cm}$. Diện tích phòng là $400\,000\text{ cm}^2$, diện tích mỗi viên gạch là $50 \cdot 50 = 2500\text{ cm}^2$. Số viên gạch: $400\,000 : 2500 = 160$ viên.', 'published'),

('g6_v43_c04_06', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_04', 'Chương IV. MỘT SỐ HÌNH PHẲNG TRONG THỰC TIỄN', 'practice', 'hard', 'v43_CHP_KNTT_6_04_hard_03',
 'Bác Năm rào xung quanh một khu đất hình thang cân có hai đáy dài $15\text{ m}$ và $25\text{ m}$, hai cạnh bên mỗi cạnh dài $10\text{ m}$, nhưng chừa lại một lối ra vào rộng $3\text{ m}$. Chiều dài hàng rào bác Năm cần làm là:',
 '$60\text{ m}$', '$47\text{ m}$', '$54\text{ m}$', '$57\text{ m}$', 'D',
 'Chu vi khu đất là $15 + 25 + 10 + 10 = 60\text{ m}$. Trừ lối ra vào rộng $3\text{ m}$, chiều dài hàng rào cần làm là $60 - 3 = 57\text{ m}$.', 'published');

-- ============================================================================
-- Chương V. TÍNH ĐỐI XỨNG CỦA HÌNH PHẲNG TRONG TỰ NHIÊN (CHP_KNTT_6_05)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g6_v43_c05_01', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_05', 'Chương V. TÍNH ĐỐI XỨNG CỦA HÌNH PHẲNG TRONG TỰ NHIÊN', 'practice', 'easy', 'v43_CHP_KNTT_6_05_easy_01',
 'Hình chữ nhật (không phải hình vuông) có bao nhiêu trục đối xứng?',
 '$2$ trục đối xứng', '$4$ trục đối xứng', '$1$ trục đối xứng', 'Không có trục đối xứng', 'A',
 'Hình chữ nhật (không phải hình vuông) có đúng $2$ trục đối xứng là hai đường thẳng đi qua trung điểm các cặp cạnh đối diện.', 'published'),

('g6_v43_c05_02', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_05', 'Chương V. TÍNH ĐỐI XỨNG CỦA HÌNH PHẲNG TRONG TỰ NHIÊN', 'practice', 'medium', 'v43_CHP_KNTT_6_05_medium_01',
 'Trong các hình sau đây, hình nào có tâm đối xứng nhưng KHÔNG có trục đối xứng?',
 'Hình thang cân', 'Hình bình hành (tổng quát)', 'Hình thoi', 'Tam giác đều', 'B',
 'Hình bình hành tổng quát có tâm đối xứng (giao điểm hai đường chéo) nhưng không có trục đối xứng.', 'published'),

('g6_v43_c05_03', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_05', 'Chương V. TÍNH ĐỐI XỨNG CỦA HÌNH PHẲNG TRONG TỰ NHIÊN', 'practice', 'medium', 'v43_CHP_KNTT_6_05_medium_02',
 'Trong các chữ cái in hoa kiểu cân đối sau: $\text{H},\; \text{M},\; \text{N},\; \text{A}$, chữ cái nào vừa có trục đối xứng vừa có tâm đối xứng?',
 'Chữ $\text{M}$', 'Chữ $\text{N}$', 'Chữ $\text{H}$', 'Chữ $\text{A}$', 'C',
 'Chữ $\text{H}$ có $2$ trục đối xứng (ngang và dọc) và $1$ tâm đối xứng. Chữ $\text{M}, \text{A}$ chỉ có trục đối xứng; chữ $\text{N}$ chỉ có tâm đối xứng.', 'published'),

('g6_v43_c05_04', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_05', 'Chương V. TÍNH ĐỐI XỨNG CỦA HÌNH PHẲNG TRONG TỰ NHIÊN', 'practice', 'hard', 'v43_CHP_KNTT_6_05_hard_01',
 'Gấp đôi một tờ giấy hình chữ nhật hai lần liên tiếp theo hai đường gấp vuông góc nhau. Tại đỉnh gấp chung (tâm tờ giấy), cắt một nhát kéo thẳng đi qua hai điểm cách đỉnh gấp lần lượt $3\text{ cm}$ và $4\text{ cm}$ trên hai mép gấp. Khi mở tờ giấy ra, lỗ thủng ở giữa có dạng hình gì và diện tích bằng bao nhiêu?',
 'Hình chữ nhật, diện tích $12\text{ cm}^2$', 'Hình thoi, diện tích $12\text{ cm}^2$', 'Hình vuông, diện tích $24\text{ cm}^2$', 'Hình thoi, diện tích $24\text{ cm}^2$', 'D',
 'Do tính đối xứng qua hai đường gấp vuông góc, lỗ thủng là hình thoi có hai đường chéo dài $2 \cdot 3 = 6\text{ cm}$ và $2 \cdot 4 = 8\text{ cm}$, diện tích $S = \frac{6 \cdot 8}{2} = 24\text{ cm}^2$.', 'published'),

('g6_v43_c05_05', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_05', 'Chương V. TÍNH ĐỐI XỨNG CỦA HÌNH PHẲNG TRONG TỰ NHIÊN', 'practice', 'hard', 'v43_CHP_KNTT_6_05_hard_02',
 'Xét bộ $5$ chữ cái in hoa kiểu cân đối: $\text{O},\; \text{S},\; \text{T},\; \text{X},\; \text{Z}$. Có đúng bao nhiêu chữ cái trong bộ đó có tâm đối xứng?',
 '$4$ chữ cái', '$3$ chữ cái', '$2$ chữ cái', '$5$ chữ cái', 'A',
 'Các chữ cái có tâm đối xứng là $\text{O},\; \text{S},\; \text{X},\; \text{Z}$ ($4$ chữ cái); chữ $\text{T}$ chỉ có trục đối xứng.', 'published'),

('g6_v43_c05_06', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_05', 'Chương V. TÍNH ĐỐI XỨNG CỦA HÌNH PHẲNG TRONG TỰ NHIÊN', 'practice', 'hard', 'v43_CHP_KNTT_6_05_hard_03',
 'Trên trục số, biết điểm $I$ biểu diễn số nguyên $-2$ là tâm đối xứng của đoạn thẳng $AB$. Nếu điểm $A$ biểu diễn số nguyên $5$ thì điểm $B$ biểu diễn số nguyên nào?',
 '$-7$', '$-9$', '$-5$', '$-11$', 'B',
 'Khoảng cách từ $I(-2)$ đến $A(5)$ là $5 - (-2) = 7$ đơn vị. Vì $I$ là tâm đối xứng của $AB$ nên $B$ biểu diễn số $-2 - 7 = -9$.', 'published');

-- ============================================================================
-- Chương VI. PHÂN SỐ (CHP_KNTT_6_07)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g6_v43_c07_01', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_07', 'Chương VI. PHÂN SỐ', 'practice', 'easy', 'v43_CHP_KNTT_6_07_easy_01',
 'Viết hỗn số $3\frac{2}{5}$ dưới dạng phân số ta được:',
 '$\frac{11}{5}$', '$\frac{15}{5}$', '$\frac{17}{5}$', '$\frac{13}{5}$', 'C',
 'Ta có $3\frac{2}{5} = \frac{3 \cdot 5 + 2}{5} = \frac{17}{5}$.', 'published'),

('g6_v43_c07_02', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_07', 'Chương VI. PHÂN SỐ', 'practice', 'medium', 'v43_CHP_KNTT_6_07_medium_01',
 'Tìm số nguyên $x$ thỏa mãn $\frac{x}{12} = \frac{-5}{4}$:',
 '$x = 15$', '$x = -12$', '$x = -20$', '$x = -15$', 'D',
 'Từ hai phân số bằng nhau ta có $4x = -5 \cdot 12 = -60 \Rightarrow x = -15$.', 'published'),

('g6_v43_c07_03', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_07', 'Chương VI. PHÂN SỐ', 'practice', 'medium', 'v43_CHP_KNTT_6_07_medium_02',
 'Tính giá trị biểu thức $P = \frac{5}{7} \cdot \frac{-3}{11} + \frac{5}{7} \cdot \frac{-8}{11}$:',
 '$-\frac{5}{7}$', '$\frac{5}{7}$', '$-\frac{5}{11}$', '$-\frac{11}{7}$', 'A',
 '$P = \frac{5}{7} \cdot \left(\frac{-3}{11} + \frac{-8}{11}\right) = \frac{5}{7} \cdot (-1) = -\frac{5}{7}$.', 'published'),

('g6_v43_c07_04', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_07', 'Chương VI. PHÂN SỐ', 'practice', 'hard', 'v43_CHP_KNTT_6_07_hard_01',
 'Một lớp học có $45$ học sinh. Kết quả xếp loại cuối kì có $\frac{2}{9}$ số học sinh đạt loại Tốt, $\frac{2}{5}$ số học sinh đạt loại Khá, còn lại là loại Đạt. Số học sinh xếp loại Đạt của lớp đó là:',
 '$15$ học sinh', '$17$ học sinh', '$18$ học sinh', '$20$ học sinh', 'B',
 'Số học sinh loại Tốt: $45 \cdot \frac{2}{9} = 10$; loại Khá: $45 \cdot \frac{2}{5} = 18$. Số học sinh loại Đạt: $45 - 10 - 18 = 17$ học sinh.', 'published'),

('g6_v43_c07_05', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_07', 'Chương VI. PHÂN SỐ', 'practice', 'hard', 'v43_CHP_KNTT_6_07_hard_02',
 'Bạn Nam đọc một cuốn sách trong $3$ ngày. Ngày thứ nhất đọc $\frac{1}{3}$ số trang, ngày thứ hai đọc $\frac{2}{5}$ số trang, ngày thứ ba đọc nốt $32$ trang còn lại. Cuốn sách đó có tất cả bao nhiêu trang?',
 '$90$ trang', '$105$ trang', '$120$ trang', '$150$ trang', 'C',
 'Phân số chỉ số trang ngày thứ ba đọc là $1 - \frac{1}{3} - \frac{2}{5} = \frac{4}{15}$. Tổng số trang sách: $32 : \frac{4}{15} = 120$ trang.', 'published'),

('g6_v43_c07_06', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_07', 'Chương VI. PHÂN SỐ', 'practice', 'hard', 'v43_CHP_KNTT_6_07_hard_03',
 'Tính tổng $A = \frac{1}{1 \cdot 2} + \frac{1}{2 \cdot 3} + \frac{1}{3 \cdot 4} + \dots + \frac{1}{9 \cdot 10}$. Giá trị của $A$ là:',
 '$\frac{8}{9}$', '$\frac{10}{11}$', '$\frac{1}{10}$', '$\frac{9}{10}$', 'D',
 'Tách mỗi số hạng: $\frac{1}{n(n+1)} = \frac{1}{n} - \frac{1}{n+1}$, suy ra $A = 1 - \frac{1}{10} = \frac{9}{10}$.', 'published');

-- ============================================================================
-- Chương VII. SỐ THẬP PHÂN (CHP_KNTT_6_08)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g6_v43_c08_01', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_08', 'Chương VII. SỐ THẬP PHÂN', 'practice', 'easy', 'v43_CHP_KNTT_6_08_easy_01',
 'Làm tròn số $34{,}568$ đến hàng phần mười ta được:',
 '$34{,}6$', '$34{,}5$', '$34{,}57$', '$35$', 'A',
 'Chữ số ở hàng phần trăm là $6 \ge 5$ nên khi làm tròn đến hàng phần mười ta cộng thêm $1$ vào hàng phần mười, được $34{,}6$.', 'published'),

('g6_v43_c08_02', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_08', 'Chương VII. SỐ THẬP PHÂN', 'practice', 'medium', 'v43_CHP_KNTT_6_08_medium_01',
 'Tính giá trị biểu thức $B = (-1{,}25) \cdot 4{,}8 + (-1{,}25) \cdot 5{,}2$:',
 '$12{,}5$', '$-12{,}5$', '$-125$', '$-1{,}25$', 'B',
 'Đặt thừa số chung: $B = (-1{,}25) \cdot (4{,}8 + 5{,}2) = (-1{,}25) \cdot 10 = -12{,}5$.', 'published'),

('g6_v43_c08_03', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_08', 'Chương VII. SỐ THẬP PHÂN', 'practice', 'medium', 'v43_CHP_KNTT_6_08_medium_02',
 'Tỉ số phần trăm của $18$ và $40$ là:',
 '$40\%$', '$42\%$', '$45\%$', '$48\%$', 'C',
 'Tỉ số phần trăm của $18$ và $40$ là $\frac{18}{40} \cdot 100\% = 0{,}45 \cdot 100\% = 45\%$.', 'published'),

('g6_v43_c08_04', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_08', 'Chương VII. SỐ THẬP PHÂN', 'practice', 'hard', 'v43_CHP_KNTT_6_08_hard_01',
 'Một chiếc ba lô có giá niêm yết $350\,000$ đồng. Nhân dịp khai giảng, cửa hàng giảm giá $20\%$. Hỏi bạn Hùng mua chiếc ba lô đó phải trả bao nhiêu tiền?',
 '$330\,000$ đồng', '$300\,000$ đồng', '$270\,000$ đồng', '$280\,000$ đồng', 'D',
 'Số tiền được giảm là $350\,000 \cdot 20\% = 70\,000$ đồng. Số tiền phải trả: $350\,000 - 70\,000 = 280\,000$ đồng.', 'published'),

('g6_v43_c08_05', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_08', 'Chương VII. SỐ THẬP PHÂN', 'practice', 'hard', 'v43_CHP_KNTT_6_08_hard_02',
 'Sau khi được giảm giá $15\%$, một đôi giày thể thao có giá bán là $425\,000$ đồng. Giá gốc ban đầu của đôi giày trước khi giảm giá là:',
 '$500\,000$ đồng', '$485\,000$ đồng', '$488\,750$ đồng', '$520\,000$ đồng', 'A',
 'Giá bán chiếm $100\% - 15\% = 85\%$ giá gốc. Giá gốc của đôi giày là $425\,000 : 85\% = 500\,000$ đồng.', 'published'),

('g6_v43_c08_06', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_08', 'Chương VII. SỐ THẬP PHÂN', 'practice', 'hard', 'v43_CHP_KNTT_6_08_hard_03',
 'Bác Hoa gửi tiết kiệm $50\,000\,000$ đồng tại ngân hàng với lãi suất $6\%$ một năm. Hỏi sau $1$ năm, bác Hoa nhận được tổng cộng cả tiền gốc lẫn tiền lãi là bao nhiêu?',
 '$50\,300\,000$ đồng', '$53\,000\,000$ đồng', '$56\,000\,000$ đồng', '$52\,500\,000$ đồng', 'B',
 'Tiền lãi sau $1$ năm là $50\,000\,000 \cdot 6\% = 3\,000\,000$ đồng. Tổng tiền nhận được: $50\,000\,000 + 3\,000\,000 = 53\,000\,000$ đồng.', 'published');

-- ============================================================================
-- Chương VIII. NHỮNG HÌNH HÌNH HỌC CƠ BẢN (CHP_KNTT_6_09)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g6_v43_c09_01', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_09', 'Chương VIII. NHỮNG HÌNH HÌNH HỌC CƠ BẢN', 'practice', 'easy', 'v43_CHP_KNTT_6_09_easy_01',
 'Góc có số đo bằng $135^\circ$ là loại góc nào sau đây?',
 'Góc nhọn', 'Góc vuông', 'Góc tù', 'Góc bẹt', 'C',
 'Vì $90^\circ < 135^\circ < 180^\circ$ nên góc có số đo $135^\circ$ là góc tù.', 'published'),

('g6_v43_c09_02', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_09', 'Chương VIII. NHỮNG HÌNH HÌNH HỌC CƠ BẢN', 'practice', 'medium', 'v43_CHP_KNTT_6_09_medium_01',
 'Trên tia $Ox$ lấy hai điểm $A$ và $B$ sao cho $OA = 3\text{ cm}$, $OB = 9\text{ cm}$. Gọi $M$ là trung điểm của đoạn thẳng $AB$. Độ dài đoạn thẳng $OM$ bằng:',
 '$3\text{ cm}$', '$4{,}5\text{ cm}$', '$7{,}5\text{ cm}$', '$6\text{ cm}$', 'D',
 'Trên tia $Ox$, vì $OA < OB$ nên $A$ nằm giữa $O$ và $B$, suy ra $AB = 9 - 3 = 6\text{ cm}$, $AM = 3\text{ cm}$. Do đó $OM = OA + AM = 3 + 3 = 6\text{ cm}$.', 'published'),

('g6_v43_c09_03', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_09', 'Chương VIII. NHỮNG HÌNH HÌNH HỌC CƠ BẢN', 'practice', 'medium', 'v43_CHP_KNTT_6_09_medium_02',
 'Cho $5$ điểm phân biệt trong đó không có ba điểm nào thẳng hàng. Cứ qua hai điểm ta vẽ một đường thẳng. Số đường thẳng vẽ được tất cả là:',
 '$10$ đường thẳng', '$20$ đường thẳng', '$5$ đường thẳng', '$15$ đường thẳng', 'A',
 'Số đường thẳng qua $n$ điểm không có $3$ điểm thẳng hàng là $\frac{n(n - 1)}{2} = \frac{5 \cdot 4}{2} = 10$ đường thẳng.', 'published'),

('g6_v43_c09_04', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_09', 'Chương VIII. NHỮNG HÌNH HÌNH HỌC CƠ BẢN', 'practice', 'hard', 'v43_CHP_KNTT_6_09_hard_01',
 'Vào lúc đúng $4$ giờ chiều, góc tạo bởi kim giờ và kim phút của chiếc đồng hồ có số đo bằng bao nhiêu độ?',
 '$90^\circ$', '$120^\circ$', '$150^\circ$', '$100^\circ$', 'B',
 'Mỗi khoảng giữa hai số liên tiếp ứng với $360^\circ : 12 = 30^\circ$. Lúc $4$ giờ đúng, hai kim cách nhau $4$ khoảng nên tạo thành góc $4 \cdot 30^\circ = 120^\circ$.', 'published'),

('g6_v43_c09_05', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_09', 'Chương VIII. NHỮNG HÌNH HÌNH HỌC CƠ BẢN', 'practice', 'hard', 'v43_CHP_KNTT_6_09_hard_02',
 'Trên đường thẳng $xy$ lấy điểm $O$. Trên tia $Ox$ lấy điểm $A$ sao cho $OA = 6\text{ cm}$, trên tia $Oy$ lấy điểm $B$ sao cho $OB = 10\text{ cm}$. Gọi $I$ và $K$ lần lượt là trung điểm của $OA$ và $OB$. Độ dài đoạn thẳng $IK$ bằng:',
 '$2\text{ cm}$', '$16\text{ cm}$', '$8\text{ cm}$', '$4\text{ cm}$', 'C',
 'Ta có $OI = \frac{OA}{2} = 3\text{ cm}$, $OK = \frac{OB}{2} = 5\text{ cm}$. Vì $I, K$ thuộc hai tia đối nhau $Ox, Oy$ nên $O$ nằm giữa $I$ và $K$, suy ra $IK = 3 + 5 = 8\text{ cm}$.', 'published'),

('g6_v43_c09_06', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_09', 'Chương VIII. NHỮNG HÌNH HÌNH HỌC CƠ BẢN', 'practice', 'hard', 'v43_CHP_KNTT_6_09_hard_03',
 'Trên một đoạn đường thẳng dài $120\text{ m}$, người ta trồng cây xanh cách đều nhau $15\text{ m}$, biết ở cả hai đầu đường đều có trồng cây. Hỏi trên đoạn đường đó có tất cả bao nhiêu cây xanh?',
 '$8$ cây', '$7$ cây', '$10$ cây', '$9$ cây', 'D',
 'Số khoảng cách giữa các cây là $120 : 15 = 8$ khoảng. Vì hai đầu đường đều có cây nên tổng số cây là $8 + 1 = 9$ cây.', 'published');

-- ============================================================================
-- Chương IX. DỮ LIỆU VÀ XÁC SUẤT THỰC NGHIỆM (CHP_KNTT_6_10)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g6_v43_c10_01', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_10', 'Chương IX. DỮ LIỆU VÀ XÁC SUẤT THỰC NGHIỆM', 'practice', 'easy', 'v43_CHP_KNTT_6_10_easy_01',
 'Gieo một con xúc xắc $6$ mặt cân đối một lần. Tập hợp các kết quả có thể xảy ra đối với số chấm xuất hiện là:',
 '$\{1;\; 2;\; 3;\; 4;\; 5;\; 6\}$', '$\{0;\; 1;\; 2;\; 3;\; 4;\; 5\}$', '$\{1;\; 2;\; 3;\; 4;\; 5\}$', '$\{2;\; 4;\; 6\}$', 'A',
 'Con xúc xắc $6$ mặt có số chấm từ $1$ đến $6$ nên tập hợp các kết quả có thể là $\{1;\; 2;\; 3;\; 4;\; 5;\; 6\}$.', 'published'),

('g6_v43_c10_02', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_10', 'Chương IX. DỮ LIỆU VÀ XÁC SUẤT THỰC NGHIỆM', 'practice', 'medium', 'v43_CHP_KNTT_6_10_medium_01',
 'Tung một đồng xu cân đối $50$ lần, thấy mặt Ngửa xuất hiện $28$ lần. Xác suất thực nghiệm xuất hiện mặt Sấp là:',
 '$0{,}56$', '$0{,}44$', '$0{,}22$', '$0{,}28$', 'B',
 'Số lần xuất hiện mặt Sấp là $50 - 28 = 22$ lần. Xác suất thực nghiệm xuất hiện mặt Sấp bằng $\frac{22}{50} = 0{,}44$.', 'published'),

('g6_v43_c10_03', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_10', 'Chương IX. DỮ LIỆU VÀ XÁC SUẤT THỰC NGHIỆM', 'practice', 'medium', 'v43_CHP_KNTT_6_10_medium_02',
 'Trong một biểu đồ tranh, mỗi biểu tượng ngôi sao ứng với $5$ quyển sách. Nếu tổ 1 có $6$ ngôi sao và tổ 2 có $4$ ngôi sao thì tổ 1 quyên góp nhiều hơn tổ 2 bao nhiêu quyển sách?',
 '$2$ quyển', '$5$ quyển', '$10$ quyển', '$20$ quyển', 'C',
 'Tổ 1 nhiều hơn tổ 2 là $6 - 4 = 2$ ngôi sao, tương ứng với $2 \cdot 5 = 10$ quyển sách.', 'published'),

('g6_v43_c10_04', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_10', 'Chương IX. DỮ LIỆU VÀ XÁC SUẤT THỰC NGHIỆM', 'practice', 'hard', 'v43_CHP_KNTT_6_10_hard_01',
 'Trong hộp có một số quả bóng màu xanh, đỏ và vàng. An lấy ngẫu nhiên $1$ quả bóng, ghi lại màu rồi trả lại hộp. Sau $40$ lần thực hiện, An ghi được $15$ lần bóng xanh, $13$ lần bóng đỏ, còn lại là bóng vàng. Xác suất thực nghiệm lấy được bóng màu vàng bằng:',
 '$0{,}375$', '$0{,}325$', '$0{,}25$', '$0{,}3$', 'D',
 'Số lần lấy được bóng vàng là $40 - 15 - 13 = 12$ lần. Xác suất thực nghiệm bằng $\frac{12}{40} = 0{,}3$.', 'published'),

('g6_v43_c10_05', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_10', 'Chương IX. DỮ LIỆU VÀ XÁC SUẤT THỰC NGHIỆM', 'practice', 'hard', 'v43_CHP_KNTT_6_10_hard_02',
 'Khảo sát môn thể thao yêu thích của $40$ học sinh lớp 6A thu được: $16$ em thích bóng đá, $10$ em thích cầu lông, $8$ em thích bơi lội và $6$ em thích bóng rổ. Tỉ lệ phần trăm học sinh thích bóng đá so với cả lớp là:',
 '$40\%$', '$35\%$', '$25\%$', '$45\%$', 'A',
 'Tỉ lệ phần trăm học sinh thích bóng đá so với cả lớp là $\frac{16}{40} \cdot 100\% = 40\%$.', 'published'),

('g6_v43_c10_06', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_10', 'Chương IX. DỮ LIỆU VÀ XÁC SUẤT THỰC NGHIỆM', 'practice', 'hard', 'v43_CHP_KNTT_6_10_hard_03',
 'Gieo một con xúc xắc $6$ mặt $60$ lần và ghi lại số lần xuất hiện của từng mặt: mặt $1$ ($8$ lần), mặt $2$ ($11$ lần), mặt $3$ ($10$ lần), mặt $4$ ($9$ lần), mặt $5$ ($12$ lần), mặt $6$ ($10$ lần). Xác suất thực nghiệm xuất hiện mặt có số chấm là số chẵn bằng:',
 '$0{,}45$', '$0{,}5$', '$0{,}55$', '$0{,}4$', 'B',
 'Tổng số lần xuất hiện các mặt chẵn ($2, 4, 6$) là $11 + 9 + 10 = 30$ lần. Xác suất thực nghiệm bằng $\frac{30}{60} = 0{,}5$.', 'published');
