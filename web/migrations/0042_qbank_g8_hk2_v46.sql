-- Plan 3 - Stage 3.2 (v46.0): Grade 8 (Toán 8 - KNTT HK2: Chương VI..X) Question Bank Expansion
-- Adds 100 verified SGK Toán 8 KNTT questions across CHP_KNTT_8_07..11
-- Distribution per chapter: 2 easy + 6 medium + 12 hard = 20 (total: 10 easy, 30 medium, 60 hard)
-- Balanced correct_opt: 25 A, 25 B, 25 C, 25 D (5 A, 5 B, 5 C, 5 D per chapter)
-- Audited & merged by qbank-verifier from 0042a (60 rows) + 0042b (40 rows)

-- ============================================================================
-- Chương VI. PHÂN THỨC ĐẠI SỐ (CHP_KNTT_8_07)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g8_v46_c07_01', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_07', 'Chương VI. PHÂN THỨC ĐẠI SỐ', 'practice', 'easy', 'v46_CHP_KNTT_8_07_easy_01',
 'Điều kiện xác định của phân thức $\frac{2x - 5}{x^2 + 4}$ là:',
 '$x \ne 2$ và $x \ne -2$', 'Mọi giá trị của $x$', '$x \ne -4$', '$x \ne \frac{5}{2}$', 'B',
 'Vì $x^2 \ge 0$ với mọi $x$ nên $x^2 + 4 \ge 4 > 0$ với mọi $x$; mẫu thức luôn khác $0$ nên phân thức xác định với mọi $x$.', 'published'),

('g8_v46_c07_02', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_07', 'Chương VI. PHÂN THỨC ĐẠI SỐ', 'practice', 'easy', 'v46_CHP_KNTT_8_07_easy_02',
 'Phân thức nào sau đây bằng phân thức $\frac{3x}{x - 2}$ (với các mẫu thức đều khác $0$)?',
 '$\frac{3x(x + 2)}{x^2 - 4}$', '$\frac{3x + 2}{x}$', '$\frac{3x^2}{x^2 - 2}$', '$\frac{-3x}{x - 2}$', 'A',
 'Nhân cả tử và mẫu với $x + 2$: $\frac{3x(x + 2)}{(x - 2)(x + 2)} = \frac{3x(x + 2)}{x^2 - 4}$.', 'published'),

('g8_v46_c07_03', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_07', 'Chương VI. PHÂN THỨC ĐẠI SỐ', 'practice', 'medium', 'v46_CHP_KNTT_8_07_medium_01',
 'Điều kiện xác định của phân thức $\frac{x + 3}{x(2x - 6)}$ là:',
 '$x \ne 3$', '$x \ne 0$ và $x \ne -3$', '$x \ne 0$ và $x \ne 3$', '$x \ne 0$ và $x \ne 6$', 'C',
 'Phân thức xác định khi $x(2x - 6) \ne 0 \Leftrightarrow x \ne 0$ và $2x - 6 \ne 0 \Leftrightarrow x \ne 0$ và $x \ne 3$.', 'published'),

('g8_v46_c07_04', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_07', 'Chương VI. PHÂN THỨC ĐẠI SỐ', 'practice', 'medium', 'v46_CHP_KNTT_8_07_medium_02',
 'Giá trị của $x$ để phân thức $\frac{x^2 - 16}{x - 4}$ bằng $0$ là:',
 '$x = 4$ hoặc $x = -4$', '$x = 4$', '$x = 16$', '$x = -4$', 'D',
 'ĐKXĐ: $x \ne 4$. Tử bằng $0 \Leftrightarrow x^2 - 16 = 0 \Leftrightarrow x = 4$ (loại) hoặc $x = -4$ (thỏa mãn). Vậy $x = -4$.', 'published'),

('g8_v46_c07_05', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_07', 'Chương VI. PHÂN THỨC ĐẠI SỐ', 'practice', 'medium', 'v46_CHP_KNTT_8_07_medium_03',
 'Rút gọn phân thức $\frac{x^2 + 4x + 4}{x^2 - 4}$ (với $x \ne \pm 2$) ta được:',
 '$\frac{x + 2}{x - 2}$', '$\frac{x - 2}{x + 2}$', '$\frac{x + 4}{x - 4}$', '$-\frac{x + 2}{x - 2}$', 'A',
 'Áp dụng hằng đẳng thức: $\frac{x^2 + 4x + 4}{x^2 - 4} = \frac{(x + 2)^2}{(x - 2)(x + 2)} = \frac{x + 2}{x - 2}$.', 'published'),

('g8_v46_c07_06', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_07', 'Chương VI. PHÂN THỨC ĐẠI SỐ', 'practice', 'medium', 'v46_CHP_KNTT_8_07_medium_04',
 'Kết quả của phép tính $\frac{5x - 2}{x - 3} + \frac{2x + 7}{3 - x}$ (với $x \ne 3$) là:',
 '$\frac{7x + 5}{x - 3}$', '$3$', '$-3$', '$\frac{3x + 5}{x - 3}$', 'B',
 'Đổi dấu mẫu thứ hai: $\frac{5x - 2}{x - 3} - \frac{2x + 7}{x - 3} = \frac{3x - 9}{x - 3} = \frac{3(x - 3)}{x - 3} = 3$.', 'published'),

('g8_v46_c07_07', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_07', 'Chương VI. PHÂN THỨC ĐẠI SỐ', 'practice', 'medium', 'v46_CHP_KNTT_8_07_medium_05',
 'Kết quả của phép chia $\frac{4x^2 - 9}{x + 1} : \frac{2x - 3}{x^2 - 1}$ (với $x \ne \pm 1,\; x \ne \frac{3}{2}$) là:',
 '$(2x - 3)(x - 1)$', '$\frac{2x + 3}{x - 1}$', '$(2x + 3)(x + 1)$', '$(2x + 3)(x - 1)$', 'D',
 'Nhân nghịch đảo và phân tích nhân tử: $\frac{(2x - 3)(2x + 3)}{x + 1} \cdot \frac{(x - 1)(x + 1)}{2x - 3} = (2x + 3)(x - 1)$.', 'published'),

('g8_v46_c07_08', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_07', 'Chương VI. PHÂN THỨC ĐẠI SỐ', 'practice', 'medium', 'v46_CHP_KNTT_8_07_medium_06',
 'Một ô tô đi quãng đường $120\text{ km}$ với vận tốc dự định $x\text{ (km/h)}$ ($x > 10$). Nếu vận tốc giảm $10\text{ km/h}$ thì phân thức biểu thị thời gian ô tô đi hết quãng đường đó (tính theo giờ) là:',
 '$\frac{120}{x + 10}$', '$\frac{120}{x} - 10$', '$\frac{120}{x - 10}$', '$\frac{x - 10}{120}$', 'C',
 'Vận tốc sau khi giảm là $x - 10\text{ (km/h)}$, nên thời gian đi hết $120\text{ km}$ là $\frac{120}{x - 10}$ (giờ).', 'published'),

('g8_v46_c07_09', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_07', 'Chương VI. PHÂN THỨC ĐẠI SỐ', 'practice', 'hard', 'v46_CHP_KNTT_8_07_hard_01',
 'Cho biểu thức $A = \frac{x^2 - 2x - 3}{x^2 - 9}$. Khẳng định nào sau đây đúng khi tính giá trị của $A$ tại $x = 3$?',
 'Biểu thức $A$ không xác định tại $x = 3$', '$A = \frac{2}{3}$', '$A = 0$', '$A = \frac{1}{3}$', 'A',
 'ĐKXĐ của $A$ là $x^2 - 9 \ne 0 \Leftrightarrow x \ne \pm 3$. Do đó tại $x = 3$ biểu thức $A$ không xác định (không được thay vào dạng rút gọn $\frac{x + 1}{x + 3}$).', 'published'),

('g8_v46_c07_10', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_07', 'Chương VI. PHÂN THỨC ĐẠI SỐ', 'practice', 'hard', 'v46_CHP_KNTT_8_07_hard_02',
 'Rút gọn biểu thức $B = \frac{x^3 - 8}{x^2 + 2x + 4} \cdot \frac{3x + 6}{x^2 - 4}$ (với $x \ne \pm 2$) ta được:',
 '$x - 2$', '$3$', '$\frac{3}{x - 2}$', '$3(x + 2)$', 'B',
 'Phân tích $x^3 - 8 = (x - 2)(x^2 + 2x + 4)$ và $x^2 - 4 = (x - 2)(x + 2)$, rút gọn nhân tử chung được $B = 3$.', 'published'),

('g8_v46_c07_11', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_07', 'Chương VI. PHÂN THỨC ĐẠI SỐ', 'practice', 'hard', 'v46_CHP_KNTT_8_07_hard_03',
 'Rút gọn biểu thức $C = \frac{2}{x - 2} + \frac{3}{x + 2} - \frac{4x - 4}{x^2 - 4}$ (với $x \ne \pm 2$) ta được:',
 '$\frac{1}{x + 2}$', '$\frac{x - 2}{x + 2}$', '$\frac{1}{x - 2}$', '$\frac{9x - 6}{x^2 - 4}$', 'C',
 'Quy đồng mẫu $(x - 2)(x + 2)$, tử thức là $2(x + 2) + 3(x - 2) - (4x - 4) = x + 2$, rút gọn còn $\frac{1}{x - 2}$.', 'published'),

('g8_v46_c07_12', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_07', 'Chương VI. PHÂN THỨC ĐẠI SỐ', 'practice', 'hard', 'v46_CHP_KNTT_8_07_hard_04',
 'Có tất cả bao nhiêu số nguyên $x$ để phân thức $P = \frac{2x + 7}{x - 1}$ nhận giá trị là một số nguyên?',
 '$3$', '$4$', '$2$', '$6$', 'D',
 'Ta có $P = 2 + \frac{9}{x - 1} \in \mathbb{Z} \Leftrightarrow x - 1 \in \text{Ư}(9) = \{\pm 1;\; \pm 3;\; \pm 9\}$, cho $6$ giá trị nguyên của $x$.', 'published'),

('g8_v46_c07_13', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_07', 'Chương VI. PHÂN THỨC ĐẠI SỐ', 'practice', 'hard', 'v46_CHP_KNTT_8_07_hard_05',
 'Cho biểu thức $Q = \left(\frac{x}{x + 3} + \frac{3}{x - 3}\right) : \frac{x^2 + 9}{2x^2 - 18}$ (với $x \ne \pm 3$). Giá trị của $Q$ tại $x = 2026$ là:',
 '$1$', '$2$', '$2026$', '$\frac{2}{2029}$', 'B',
 'Trong ngoặc quy đồng được $\frac{x(x - 3) + 3(x + 3)}{x^2 - 9} = \frac{x^2 + 9}{x^2 - 9}$. Nhân nghịch đảo với $\frac{2(x^2 - 9)}{x^2 + 9}$ được $Q = 2$ với mọi $x \ne \pm 3$.', 'published'),

('g8_v46_c07_14', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_07', 'Chương VI. PHÂN THỨC ĐẠI SỐ', 'practice', 'hard', 'v46_CHP_KNTT_8_07_hard_06',
 'Giá trị của biểu thức $S = \frac{2}{x(x + 2)} + \frac{2}{(x + 2)(x + 4)} + \frac{2}{(x + 4)(x + 6)}$ tại $x = 2$ là:',
 '$\frac{3}{8}$', '$\frac{3}{4}$', '$\frac{1}{4}$', '$\frac{5}{8}$', 'A',
 'Tách $\frac{2}{k(k + 2)} = \frac{1}{k} - \frac{1}{k + 2}$, ta rút gọn $S = \frac{1}{x} - \frac{1}{x + 6}$. Tại $x = 2$, $S = \frac{1}{2} - \frac{1}{8} = \frac{3}{8}$.', 'published'),

('g8_v46_c07_15', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_07', 'Chương VI. PHÂN THỨC ĐẠI SỐ', 'practice', 'hard', 'v46_CHP_KNTT_8_07_hard_07',
 'Tổng tất cả các giá trị nguyên của $x$ để phân thức $M = \frac{x^2 - 2x + 5}{x - 2}$ nhận giá trị nguyên là:',
 '$4$', '$10$', '$0$', '$8$', 'D',
 'Ta có $M = x + \frac{5}{x - 2} \in \mathbb{Z} \Leftrightarrow x - 2 \in \{-5;\; -1;\; 1;\; 5\} \Leftrightarrow x \in \{-3;\; 1;\; 3;\; 7\}$, có tổng bằng $8$.', 'published'),

('g8_v46_c07_16', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_07', 'Chương VI. PHÂN THỨC ĐẠI SỐ', 'practice', 'hard', 'v46_CHP_KNTT_8_07_hard_08',
 'Một đội máy xúc phải đào $400\text{ m}^3$ đất. Khi làm việc, năng suất thực tế là $x + 5\text{ (m}^3/\text{ngày)}$, nhiều hơn năng suất dự định $5\text{ m}^3/\text{ngày}$ ($x > 0$). Phân thức biểu thị số ngày hoàn thành **sớm hơn** dự định là:',
 '$\frac{400}{x(x + 5)}$', '$\frac{2000}{x(x - 5)}$', '$\frac{2000}{x(x + 5)}$', '$\frac{400}{5}$', 'C',
 'Thời gian dự định là $\frac{400}{x}$ ngày, thực tế là $\frac{400}{x + 5}$ ngày. Hiệu số ngày là $\frac{400}{x} - \frac{400}{x + 5} = \frac{2000}{x(x + 5)}$.', 'published'),

('g8_v46_c07_17', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_07', 'Chương VI. PHÂN THỨC ĐẠI SỐ', 'practice', 'hard', 'v46_CHP_KNTT_8_07_hard_09',
 'Giá trị của $x$ để phân thức $K = \frac{x^2 - 5x + 6}{x^2 - 4}$ nhận giá trị bằng $0$ là:',
 '$x = 3$', '$x = 2$ hoặc $x = 3$', '$x = 2$', '$x = -3$', 'A',
 'ĐKXĐ: $x \ne \pm 2$. Phân tích tử: $x^2 - 5x + 6 = (x - 2)(x - 3) = 0 \Leftrightarrow x = 2$ (loại) hoặc $x = 3$ (thỏa mãn).', 'published'),

('g8_v46_c07_18', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_07', 'Chương VI. PHÂN THỨC ĐẠI SỐ', 'practice', 'hard', 'v46_CHP_KNTT_8_07_hard_10',
 'Đa thức $P$ thỏa mãn đẳng thức $\frac{P}{x^2 - 1} = \frac{x + 2}{x - 1}$ (với $x \ne \pm 1$) là:',
 '$x^2 + x - 2$', '$x^2 + 3x - 2$', '$x^2 + 3x + 2$', '$x^2 - 3x + 2$', 'C',
 'Nhân cả tử và mẫu vế phải với $x + 1$: $\frac{(x + 2)(x + 1)}{(x - 1)(x + 1)} = \frac{x^2 + 3x + 2}{x^2 - 1}$, suy ra $P = x^2 + 3x + 2$.', 'published'),

('g8_v46_c07_19', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_07', 'Chương VI. PHÂN THỨC ĐẠI SỐ', 'practice', 'hard', 'v46_CHP_KNTT_8_07_hard_11',
 'Cho $x + \frac{1}{x} = 4$ (với $x \ne 0$). Giá trị của biểu thức $N = x^2 + \frac{1}{x^2}$ bằng:',
 '$16$', '$14$', '$18$', '$12$', 'B',
 'Áp dụng hằng đẳng thức: $x^2 + \frac{1}{x^2} = \left(x + \frac{1}{x}\right)^2 - 2 = 4^2 - 2 = 14$.', 'published'),

('g8_v46_c07_20', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_07', 'Chương VI. PHÂN THỨC ĐẠI SỐ', 'practice', 'hard', 'v46_CHP_KNTT_8_07_hard_12',
 'Rút gọn biểu thức $D = \frac{x^2 - xy}{x^2 - y^2} - \frac{y}{x + y}$ (với $x \ne \pm y$) ta được:',
 '$\frac{x + y}{x - y}$', '$1$', '$\frac{x}{x + y}$', '$\frac{x - y}{x + y}$', 'D',
 'Rút gọn phân thức đầu: $\frac{x(x - y)}{(x - y)(x + y)} = \frac{x}{x + y}$, sau đó trừ $\frac{y}{x + y}$ được $\frac{x - y}{x + y}$.', 'published');

-- ============================================================================
-- Chương VII. PHƯƠNG TRÌNH BẬC NHẤT VÀ HÀM SỐ BẬC NHẤT (CHP_KNTT_8_08)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g8_v46_c08_01', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_08', 'Chương VII. PHƯƠNG TRÌNH BẬC NHẤT VÀ HÀM SỐ BẬC NHẤT', 'practice', 'easy', 'v46_CHP_KNTT_8_08_easy_01',
 'Trong các hàm số sau, hàm số nào là hàm số bậc nhất?',
 '$y = 5 - 2x$', '$y = 3x^2 + 1$', '$y = \frac{4}{x} - 2$', '$y = 0x + 7$', 'A',
 'Hàm số bậc nhất có dạng $y = ax + b$ với $a \ne 0$. Ở hàm số $y = 5 - 2x$ có $a = -2 \ne 0$ và $b = 5$.', 'published'),

('g8_v46_c08_02', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_08', 'Chương VII. PHƯƠNG TRÌNH BẬC NHẤT VÀ HÀM SỐ BẬC NHẤT', 'practice', 'easy', 'v46_CHP_KNTT_8_08_easy_02',
 'Hệ số góc của đường thẳng $y = -3x + 5$ là:',
 '$5$', '$3$', '$-3$', '$\frac{5}{3}$', 'C',
 'Đường thẳng $y = ax + b$ ($a \ne 0$) có hệ số góc là $a$, nên đường thẳng $y = -3x + 5$ có hệ số góc bằng $-3$.', 'published'),

('g8_v46_c08_03', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_08', 'Chương VII. PHƯƠNG TRÌNH BẬC NHẤT VÀ HÀM SỐ BẬC NHẤT', 'practice', 'medium', 'v46_CHP_KNTT_8_08_medium_01',
 'Nghiệm của phương trình $\frac{x - 1}{2} + \frac{x + 1}{3} = 4$ là:',
 '$x = 4$', '$x = 5$', '$x = 3$', '$x = \frac{23}{5}$', 'B',
 'Quy đồng mẫu chung $6$: $3(x - 1) + 2(x + 1) = 24 \Leftrightarrow 5x - 1 = 24 \Leftrightarrow x = 5$.', 'published'),

('g8_v46_c08_04', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_08', 'Chương VII. PHƯƠNG TRÌNH BẬC NHẤT VÀ HÀM SỐ BẬC NHẤT', 'practice', 'medium', 'v46_CHP_KNTT_8_08_medium_02',
 'Điều kiện của tham số $m$ để hàm số $y = (3m - 6)x + 2m + 1$ là hàm số bậc nhất là:',
 '$m \ne -\frac{1}{2}$', '$m > 2$', '$m \ne -2$', '$m \ne 2$', 'D',
 'Hàm số là bậc nhất khi và chỉ khi hệ số $a = 3m - 6 \ne 0 \Leftrightarrow m \ne 2$.', 'published'),

('g8_v46_c08_05', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_08', 'Chương VII. PHƯƠNG TRÌNH BẬC NHẤT VÀ HÀM SỐ BẬC NHẤT', 'practice', 'medium', 'v46_CHP_KNTT_8_08_medium_03',
 'Đường thẳng $y = (m + 1)x - 3$ song song với đường thẳng $y = 4x + 5$ khi:',
 '$m = 4$', '$m \ne 3$', '$m = 3$', '$m = -5$', 'C',
 'Hai đường thẳng song song khi $a = a''$ và $b \ne b''$. Vì $-3 \ne 5$ nên cần $m + 1 = 4 \Leftrightarrow m = 3$.', 'published'),

('g8_v46_c08_06', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_08', 'Chương VII. PHƯƠNG TRÌNH BẬC NHẤT VÀ HÀM SỐ BẬC NHẤT', 'practice', 'medium', 'v46_CHP_KNTT_8_08_medium_04',
 'Giá trị của tham số $m$ để phương trình $2mx - 5 = x + 3m$ nhận $x = 2$ làm nghiệm là:',
 '$m = 7$', '$m = 3$', '$m = -7$', '$m = 1$', 'A',
 'Thay $x = 2$ vào phương trình ta được $4m - 5 = 2 + 3m \Leftrightarrow m = 7$.', 'published'),

('g8_v46_c08_07', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_08', 'Chương VII. PHƯƠNG TRÌNH BẬC NHẤT VÀ HÀM SỐ BẬC NHẤT', 'practice', 'medium', 'v46_CHP_KNTT_8_08_medium_05',
 'Một gói cước internet có phí thuê bao cố định $150$ nghìn đồng/tháng và phụ phí $10$ nghìn đồng cho mỗi GB dung lượng vượt gói. Tháng này gia đình bạn Nam trả tổng cộng $230$ nghìn đồng. Số GB dung lượng đã dùng vượt gói là:',
 '$7\text{ GB}$', '$8\text{ GB}$', '$9\text{ GB}$', '$10\text{ GB}$', 'B',
 'Gọi số GB vượt gói là $x$ ($x \ge 0$). Ta có $150 + 10x = 230 \Leftrightarrow 10x = 80 \Leftrightarrow x = 8\text{ (GB)}$.', 'published'),

('g8_v46_c08_08', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_08', 'Chương VII. PHƯƠNG TRÌNH BẬC NHẤT VÀ HÀM SỐ BẬC NHẤT', 'practice', 'medium', 'v46_CHP_KNTT_8_08_medium_06',
 'Biết đồ thị hàm số $y = ax - 4$ đi qua điểm $M(2;\; 2)$. Hệ số góc $a$ của đường thẳng đó là:',
 '$a = 1$', '$a = -3$', '$a = 2$', '$a = 3$', 'D',
 'Thay tọa độ $M(2;\; 2)$ vào hàm số: $2 = 2a - 4 \Leftrightarrow 2a = 6 \Leftrightarrow a = 3$.', 'published'),

('g8_v46_c08_09', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_08', 'Chương VII. PHƯƠNG TRÌNH BẬC NHẤT VÀ HÀM SỐ BẬC NHẤT', 'practice', 'hard', 'v46_CHP_KNTT_8_08_hard_01',
 'Tìm tất cả các giá trị của $m$ để hai đường thẳng $y = (m - 1)x + m$ và $y = 2x + 3$ **song song** với nhau:',
 '$m = 3$', '$m \ne 3$', 'Không có giá trị nào của $m$', '$m = 2$', 'C',
 'Để song song cần $m - 1 = 2$ và $m \ne 3$. Từ $m - 1 = 2$ suy ra $m = 3$, vi phạm $m \ne 3$ (khi đó hai đường thẳng trùng nhau).', 'published'),

('g8_v46_c08_10', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_08', 'Chương VII. PHƯƠNG TRÌNH BẬC NHẤT VÀ HÀM SỐ BẬC NHẤT', 'practice', 'hard', 'v46_CHP_KNTT_8_08_hard_02',
 'Tìm giá trị của tham số $m$ để phương trình $(m^2 - 4)x = m - 2$ có **vô số nghiệm**:',
 '$m = 2$', '$m = -2$', '$m = 2$ hoặc $m = -2$', '$m \ne \pm 2$', 'A',
 'Phương trình $Ax = B$ vô số nghiệm khi $A = 0$ và $B = 0$, tức $m^2 - 4 = 0$ và $m - 2 = 0 \Leftrightarrow m = 2$.', 'published'),

('g8_v46_c08_11', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_08', 'Chương VII. PHƯƠNG TRÌNH BẬC NHẤT VÀ HÀM SỐ BẬC NHẤT', 'practice', 'hard', 'v46_CHP_KNTT_8_08_hard_03',
 'Một ca nô đi xuôi dòng từ bến $A$ đến bến $B$ mất $4$ giờ và ngược dòng từ $B$ về $A$ mất $5$ giờ. Biết vận tốc dòng nước là $2\text{ km/h}$. Khoảng cách giữa hai bến $A$ và $B$ là:',
 '$60\text{ km}$', '$72\text{ km}$', '$90\text{ km}$', '$80\text{ km}$', 'D',
 'Gọi vận tốc ca nô khi nước lặng là $v\text{ (km/h)}$ ($v > 2$). Ta có $4(v + 2) = 5(v - 2) \Leftrightarrow v = 18$, suy ra $AB = 4(18 + 2) = 80\text{ km}$.', 'published'),

('g8_v46_c08_12', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_08', 'Chương VII. PHƯƠNG TRÌNH BẬC NHẤT VÀ HÀM SỐ BẬC NHẤT', 'practice', 'hard', 'v46_CHP_KNTT_8_08_hard_04',
 'Nhân dịp khai trương, một cửa hàng giảm giá $20\%$ cho một chiếc ba lô, sau đó giảm thêm $10\%$ trên giá đã giảm cho khách hàng thân thiết. Bạn Minh là khách hàng thân thiết đã mua chiếc ba lô với giá $360\,000\text{ đồng}$. Giá niêm yết ban đầu của chiếc ba lô là:',
 '$480\,000\text{ đồng}$', '$500\,000\text{ đồng}$', '$468\,000\text{ đồng}$', '$520\,000\text{ đồng}$', 'B',
 'Gọi giá niêm yết là $x$ (đồng). Sau hai lần giảm, giá còn $x \cdot 0{,}8 \cdot 0{,}9 = 0{,}72x$. Giải $0{,}72x = 360\,000 \Rightarrow x = 500\,000\text{ đồng}$.', 'published'),

('g8_v46_c08_13', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_08', 'Chương VII. PHƯƠNG TRÌNH BẬC NHẤT VÀ HÀM SỐ BẬC NHẤT', 'practice', 'hard', 'v46_CHP_KNTT_8_08_hard_05',
 'Theo kế hoạch, một tổ sản xuất mỗi ngày phải làm $30$ sản phẩm. Khi thực hiện, mỗi ngày tổ làm được $40$ sản phẩm nên đã hoàn thành trước kế hoạch $3$ ngày và còn làm thêm được $20$ sản phẩm. Số sản phẩm tổ phải làm theo kế hoạch là:',
 '$420$ sản phẩm', '$360$ sản phẩm', '$440$ sản phẩm', '$480$ sản phẩm', 'A',
 'Gọi số ngày kế hoạch là $x$ ($x > 3$). Ta có $40(x - 3) = 30x + 20 \Leftrightarrow x = 14$. Số sản phẩm kế hoạch là $30 \cdot 14 = 420$.', 'published'),

('g8_v46_c08_14', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_08', 'Chương VII. PHƯƠNG TRÌNH BẬC NHẤT VÀ HÀM SỐ BẬC NHẤT', 'practice', 'hard', 'v46_CHP_KNTT_8_08_hard_06',
 'Tìm giá trị dương của $m$ để đường thẳng $y = 2x - 2m$ tạo với hai trục tọa độ $Ox,\; Oy$ một tam giác có diện tích bằng $16$ (đvdt):',
 '$m = 8$', '$m = 2$', '$m = 4$', '$m = 16$', 'C',
 'Với $m > 0$, đường thẳng cắt $Ox$ tại $A(m;\; 0)$ và $Oy$ tại $B(0;\; -2m)$ nên $S_{OAB} = \frac{1}{2} \cdot m \cdot 2m = m^2 = 16 \Rightarrow m = 4$.', 'published'),

('g8_v46_c08_15', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_08', 'Chương VII. PHƯƠNG TRÌNH BẬC NHẤT VÀ HÀM SỐ BẬC NHẤT', 'practice', 'hard', 'v46_CHP_KNTT_8_08_hard_07',
 'Giá trị của $m$ để ba đường thẳng $d_1: y = x + 1$, $d_2: y = 2x - 3$ và $d_3: y = mx + 9$ đồng quy tại một điểm là:',
 '$m = 1$', '$m = -1$', '$m = -2$', '$m = 2$', 'B',
 'Giao điểm của $d_1$ và $d_2$ thỏa mãn $x + 1 = 2x - 3 \Rightarrow x = 4,\; y = 5$. Thay $(4;\; 5)$ vào $d_3$: $5 = 4m + 9 \Leftrightarrow m = -1$.', 'published'),

('g8_v46_c08_16', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_08', 'Chương VII. PHƯƠNG TRÌNH BẬC NHẤT VÀ HÀM SỐ BẬC NHẤT', 'practice', 'hard', 'v46_CHP_KNTT_8_08_hard_08',
 'Giá trị của $m$ để hai đường thẳng $y = (m - 1)x + 2m - 3$ và $y = 2x + m + 1$ cắt nhau tại một điểm trên trục tung $Oy$ là:',
 '$m = 3$', '$m = -4$', '$m = 2$', '$m = 4$', 'D',
 'Hai đường thẳng cắt nhau trên $Oy$ khi $a \ne a''$ ($m \ne 3,\; m \ne 1$) và $b = b'' \Leftrightarrow 2m - 3 = m + 1 \Leftrightarrow m = 4$ (thỏa mãn).', 'published'),

('g8_v46_c08_17', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_08', 'Chương VII. PHƯƠNG TRÌNH BẬC NHẤT VÀ HÀM SỐ BẬC NHẤT', 'practice', 'hard', 'v46_CHP_KNTT_8_08_hard_09',
 'Nghiệm của phương trình $\frac{x - 10}{2016} + \frac{x - 12}{2014} = \frac{x - 14}{2012} + \frac{x - 16}{2010}$ là:',
 '$x = 2025$', '$x = 2026$', '$x = 2024$', '$x = 0$', 'B',
 'Trừ $1$ ở mỗi phân thức được $(x - 2026)\left(\frac{1}{2016} + \frac{1}{2014} - \frac{1}{2012} - \frac{1}{2010}\right) = 0$. Biểu thức trong ngoặc khác $0$ nên $x = 2026$.', 'published'),

('g8_v46_c08_18', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_08', 'Chương VII. PHƯƠNG TRÌNH BẬC NHẤT VÀ HÀM SỐ BẬC NHẤT', 'practice', 'hard', 'v46_CHP_KNTT_8_08_hard_10',
 'Một hãng taxi quy định giá mở cửa cho $1\text{ km}$ đầu tiên là $15$ nghìn đồng, từ ki-lô-mét thứ $2$ trở đi giá $12$ nghìn đồng/km. Bạn Lan trả tổng cộng $135$ nghìn đồng. Quãng đường bạn Lan đã đi là:',
 '$11\text{ km}$', '$10\text{ km}$', '$12\text{ km}$', '$9\text{ km}$', 'A',
 'Gọi quãng đường là $x\text{ (km)}$ ($x > 1$). Ta có $15 + 12(x - 1) = 135 \Leftrightarrow x - 1 = 10 \Leftrightarrow x = 11\text{ (km)}$.', 'published'),

('g8_v46_c08_19', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_08', 'Chương VII. PHƯƠNG TRÌNH BẬC NHẤT VÀ HÀM SỐ BẬC NHẤT', 'practice', 'hard', 'v46_CHP_KNTT_8_08_hard_11',
 'Diện tích tam giác tạo bởi hai đường thẳng $y = x + 2$, $y = -x + 6$ và trục hoành $Ox$ là:',
 '$8$ (đvdt)', '$12$ (đvdt)', '$32$ (đvdt)', '$16$ (đvdt)', 'D',
 'Hai đường thẳng cắt $Ox$ tại $A(-2;\; 0),\; B(6;\; 0)$ ($AB = 8$) và cắt nhau tại $C(2;\; 4)$. Diện tích $S = \frac{1}{2} \cdot AB \cdot y_C = \frac{1}{2} \cdot 8 \cdot 4 = 16$ (đvdt).', 'published'),

('g8_v46_c08_20', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_08', 'Chương VII. PHƯƠNG TRÌNH BẬC NHẤT VÀ HÀM SỐ BẬC NHẤT', 'practice', 'hard', 'v46_CHP_KNTT_8_08_hard_12',
 'Hai ô tô khởi hành cùng lúc từ hai tỉnh $A$ và $B$ cách nhau $270\text{ km}$, đi ngược chiều nhau và gặp nhau sau $3$ giờ. Biết vận tốc ô tô đi từ $A$ lớn hơn vận tốc ô tô đi từ $B$ là $10\text{ km/h}$. Vận tốc của ô tô đi từ $A$ là:',
 '$40\text{ km/h}$', '$45\text{ km/h}$', '$50\text{ km/h}$', '$55\text{ km/h}$', 'C',
 'Gọi vận tốc xe từ $A$ là $x\text{ (km/h)}$ ($x > 10$), xe từ $B$ là $x - 10$. Ta có $3(x + x - 10) = 270 \Leftrightarrow 2x - 10 = 90 \Leftrightarrow x = 50\text{ km/h}$.', 'published');

-- ============================================================================
-- Chương VIII. MỞ ĐẦU VỀ TÍNH XÁC SUẤT CỦA BIẾN CỐ (CHP_KNTT_8_09)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g8_v46_c09_01', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_09', 'Chương VIII. MỞ ĐẦU VỀ TÍNH XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'easy', 'v46_CHP_KNTT_8_09_easy_01',
 'Gieo một con xúc xắc cân đối và đồng chất một lần. Xác suất của biến cố “Số chấm xuất hiện lớn hơn $6$” bằng:',
 '$1$', '$\frac{1}{6}$', '$\frac{5}{6}$', '$0$', 'D',
 'Con xúc xắc chỉ có các mặt từ $1$ đến $6$ chấm nên không có kết quả thuận lợi nào; xác suất bằng $0$.', 'published'),

('g8_v46_c09_02', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_09', 'Chương VIII. MỞ ĐẦU VỀ TÍNH XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'easy', 'v46_CHP_KNTT_8_09_easy_02',
 'Một hộp có $10$ tấm thẻ cùng loại được đánh số từ $1$ đến $10$. Rút ngẫu nhiên $1$ thẻ. Số kết quả thuận lợi cho biến cố “Rút được thẻ ghi số chẵn” là:',
 '$4$', '$5$', '$6$', '$10$', 'B',
 'Các số chẵn từ $1$ đến $10$ là $2;\; 4;\; 6;\; 8;\; 10$, gồm $5$ kết quả thuận lợi.', 'published'),

('g8_v46_c09_03', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_09', 'Chương VIII. MỞ ĐẦU VỀ TÍNH XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'medium', 'v46_CHP_KNTT_8_09_medium_01',
 'Một hộp có $12$ chiếc thẻ cùng loại được đánh số từ $1$ đến $12$. Rút ngẫu nhiên $1$ thẻ. Xác suất để rút được thẻ ghi số chính phương là:',
 '$\frac{1}{4}$', '$\frac{1}{6}$', '$\frac{1}{3}$', '$\frac{5}{12}$', 'A',
 'Các số chính phương từ $1$ đến $12$ là $1;\; 4;\; 9$ (lưu ý $1 = 1^2$), có $3$ kết quả thuận lợi nên xác suất là $\frac{3}{12} = \frac{1}{4}$.', 'published'),

('g8_v46_c09_04', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_09', 'Chương VIII. MỞ ĐẦU VỀ TÍNH XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'medium', 'v46_CHP_KNTT_8_09_medium_02',
 'Bạn Hà tung một đồng xu cân đối $80$ lần thì thấy có $36$ lần xuất hiện mặt ngửa. Xác suất thực nghiệm của biến cố “Xuất hiện mặt sấp” là:',
 '$0{,}45$', '$0{,}5$', '$0{,}55$', '$0{,}6$', 'C',
 'Số lần xuất hiện mặt sấp là $80 - 36 = 44$, nên xác suất thực nghiệm là $\frac{44}{80} = 0{,}55$.', 'published'),

('g8_v46_c09_05', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_09', 'Chương VIII. MỞ ĐẦU VỀ TÍNH XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'medium', 'v46_CHP_KNTT_8_09_medium_03',
 'Câu lạc bộ Toán học có $14$ bạn nam và $16$ bạn nữ. Chọn ngẫu nhiên $1$ bạn làm nhóm trưởng. Xác suất để chọn được một bạn nam là:',
 '$\frac{8}{15}$', '$\frac{7}{15}$', '$\frac{7}{8}$', '$\frac{14}{16}$', 'B',
 'Tổng số thành viên là $14 + 16 = 30$. Xác suất chọn được bạn nam là $\frac{14}{30} = \frac{7}{15}$.', 'published'),

('g8_v46_c09_06', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_09', 'Chương VIII. MỞ ĐẦU VỀ TÍNH XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'medium', 'v46_CHP_KNTT_8_09_medium_04',
 'Một nhà máy kiểm tra ngẫu nhiên $400$ bóng đèn và thấy có $12$ bóng bị hỏng. Ước lượng xác suất để một bóng đèn bất kì của nhà máy bị hỏng là:',
 '$0{,}97$', '$0{,}3$', '$0{,}04$', '$0{,}03$', 'D',
 'Xác suất thực nghiệm là $\frac{12}{400} = 0{,}03$, được dùng để ước lượng xác suất bóng đèn bị hỏng.', 'published'),

('g8_v46_c09_07', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_09', 'Chương VIII. MỞ ĐẦU VỀ TÍNH XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'medium', 'v46_CHP_KNTT_8_09_medium_05',
 'Một túi đựng $6$ viên bi đỏ, $5$ viên bi xanh và $9$ viên bi vàng có cùng kích thước. Lấy ngẫu nhiên $1$ viên bi. Xác suất để lấy được viên bi **không phải màu đỏ** là:',
 '$\frac{7}{10}$', '$\frac{3}{10}$', '$\frac{9}{20}$', '$\frac{11}{20}$', 'A',
 'Tổng số bi là $6 + 5 + 9 = 20$; số bi không phải màu đỏ là $5 + 9 = 14$, nên xác suất là $\frac{14}{20} = \frac{7}{10}$.', 'published'),

('g8_v46_c09_08', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_09', 'Chương VIII. MỞ ĐẦU VỀ TÍNH XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'medium', 'v46_CHP_KNTT_8_09_medium_06',
 'Gieo một con xúc xắc cân đối và đồng chất một lần. Xác suất của biến cố “Số chấm xuất hiện là ước của $6$” là:',
 '$\frac{1}{2}$', '$\frac{1}{3}$', '$\frac{2}{3}$', '$\frac{5}{6}$', 'C',
 'Các ước của $6$ là $1;\; 2;\; 3;\; 6$ (gồm $4$ kết quả thuận lợi), nên xác suất là $\frac{4}{6} = \frac{2}{3}$.', 'published'),

('g8_v46_c09_09', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_09', 'Chương VIII. MỞ ĐẦU VỀ TÍNH XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'hard', 'v46_CHP_KNTT_8_09_hard_01',
 'Để ước lượng số cá trong một cái ao, người ta bắt lên $60$ con cá, đánh dấu rồi thả lại ao. Một tuần sau, người ta bắt ngẫu nhiên $50$ con cá thì thấy có $6$ con có đánh dấu. Ước lượng số cá trong ao khoảng:',
 '$300$ con', '$500$ con', '$600$ con', '$450$ con', 'B',
 'Gọi số cá trong ao là $N$. Ta có $\frac{60}{N} \approx \frac{6}{50} \Rightarrow N \approx \frac{60 \cdot 50}{6} = 500$ (con).', 'published'),

('g8_v46_c09_10', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_09', 'Chương VIII. MỞ ĐẦU VỀ TÍNH XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'hard', 'v46_CHP_KNTT_8_09_hard_02',
 'Kiểm tra ngẫu nhiên $200$ sản phẩm của một lô hàng lớn thì thấy có $8$ sản phẩm không đạt chuẩn. Nếu lô hàng đó có $5\,000$ sản phẩm thì ước lượng số sản phẩm **đạt chuẩn** trong lô hàng là:',
 '$200$ sản phẩm', '$4\,600$ sản phẩm', '$4\,900$ sản phẩm', '$4\,800$ sản phẩm', 'D',
 'Xác suất thực nghiệm sản phẩm đạt chuẩn là $\frac{200 - 8}{200} = 0{,}96$, nên số sản phẩm đạt chuẩn ước lượng là $5\,000 \cdot 0{,}96 = 4\,800$.', 'published'),

('g8_v46_c09_11', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_09', 'Chương VIII. MỞ ĐẦU VỀ TÍNH XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'hard', 'v46_CHP_KNTT_8_09_hard_03',
 'Một hộp có $8$ viên bi trắng và $12$ viên bi đen cùng kích thước. Cần **thêm** vào hộp bao nhiêu viên bi trắng để xác suất lấy ngẫu nhiên $1$ viên bi trắng bằng $\frac{1}{2}$?',
 '$4$ viên', '$2$ viên', '$6$ viên', '$8$ viên', 'A',
 'Gọi số bi trắng cần thêm là $x$ ($x \in \mathbb{N}^*$). Ta có $\frac{8 + x}{20 + x} = \frac{1}{2} \Leftrightarrow 16 + 2x = 20 + x \Leftrightarrow x = 4$.', 'published'),

('g8_v46_c09_12', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_09', 'Chương VIII. MỞ ĐẦU VỀ TÍNH XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'hard', 'v46_CHP_KNTT_8_09_hard_04',
 'Một túi có $9$ quả bóng đỏ và $15$ quả bóng xanh cùng kích thước. Cần **lấy bớt** ra bao nhiêu quả bóng xanh để xác suất lấy ngẫu nhiên $1$ quả bóng đỏ trong số bóng còn lại bằng $\frac{3}{5}$?',
 '$6$ quả', '$5$ quả', '$9$ quả', '$10$ quả', 'C',
 'Gọi số bóng xanh cần bớt là $x$. Ta có $\frac{9}{24 - x} = \frac{3}{5} \Leftrightarrow 24 - x = 15 \Leftrightarrow x = 9$ (quả).', 'published'),

('g8_v46_c09_13', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_09', 'Chương VIII. MỞ ĐẦU VỀ TÍNH XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'hard', 'v46_CHP_KNTT_8_09_hard_05',
 'Viết ngẫu nhiên một số tự nhiên có hai chữ số. Xác suất để số được viết chia hết cho $6$ là:',
 '$\frac{1}{5}$', '$\frac{7}{45}$', '$\frac{8}{45}$', '$\frac{1}{6}$', 'D',
 'Có $90$ số có hai chữ số. Các số chia hết cho $6$ từ $12$ đến $96$ gồm $\frac{96 - 12}{6} + 1 = 15$ số, nên xác suất là $\frac{15}{90} = \frac{1}{6}$.', 'published'),

('g8_v46_c09_14', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_09', 'Chương VIII. MỞ ĐẦU VỀ TÍNH XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'hard', 'v46_CHP_KNTT_8_09_hard_06',
 'Một hộp gồm $30$ chiếc thẻ cùng loại đánh số từ $1$ đến $30$. Rút ngẫu nhiên $1$ thẻ. Xác suất để rút được thẻ ghi số chia hết cho $2$ **hoặc** chia hết cho $5$ là:',
 '$\frac{7}{10}$', '$\frac{3}{5}$', '$\frac{1}{2}$', '$\frac{1}{10}$', 'B',
 'Từ $1$ đến $30$ có $15$ số chia hết cho $2$, $6$ số chia hết cho $5$ và $3$ số chia hết cho cả $2$ và $5$. Số kết quả thuận lợi là $15 + 6 - 3 = 18$, xác suất là $\frac{18}{30} = \frac{3}{5}$.', 'published'),

('g8_v46_c09_15', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_09', 'Chương VIII. MỞ ĐẦU VỀ TÍNH XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'hard', 'v46_CHP_KNTT_8_09_hard_07',
 'Một đĩa tròn được chia thành $12$ hình quạt bằng nhau ghi các số từ $1$ đến $12$. Quay kim ngẫu nhiên một lần. Xác suất để kim dừng ở ô ghi số **nguyên tố** là:',
 '$\frac{1}{2}$', '$\frac{1}{3}$', '$\frac{5}{12}$', '$\frac{7}{12}$', 'C',
 'Các số nguyên tố từ $1$ đến $12$ là $2;\; 3;\; 5;\; 7;\; 11$ (số $1$ không phải số nguyên tố), có $5$ kết quả thuận lợi nên xác suất là $\frac{5}{12}$.', 'published'),

('g8_v46_c09_16', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_09', 'Chương VIII. MỞ ĐẦU VỀ TÍNH XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'hard', 'v46_CHP_KNTT_8_09_hard_08',
 'Một hộp có $40$ viên bi gồm ba màu: đỏ, xanh và vàng. Biết khi lấy ngẫu nhiên $1$ viên bi, xác suất lấy được bi đỏ là $\frac{1}{4}$ và xác suất lấy được bi xanh là $\frac{2}{5}$. Số viên bi **màu vàng** trong hộp là:',
 '$14$ viên', '$16$ viên', '$12$ viên', '$10$ viên', 'A',
 'Số bi đỏ là $40 \cdot \frac{1}{4} = 10$, số bi xanh là $40 \cdot \frac{2}{5} = 16$, nên số bi vàng là $40 - 10 - 16 = 14$ (viên).', 'published'),

('g8_v46_c09_17', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_09', 'Chương VIII. MỞ ĐẦU VỀ TÍNH XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'hard', 'v46_CHP_KNTT_8_09_hard_09',
 'Trong một hộp chỉ có bi trắng và bi đen có cùng kích thước, biết số bi đen gấp $3$ lần số bi trắng. Lấy ngẫu nhiên $1$ viên bi từ hộp. Xác suất để lấy được viên bi trắng là:',
 '$\frac{1}{3}$', '$\frac{2}{3}$', '$\frac{3}{4}$', '$\frac{1}{4}$', 'D',
 'Gọi số bi trắng là $x$ ($x \in \mathbb{N}^*$) thì số bi đen là $3x$, tổng số bi là $4x$. Xác suất lấy được bi trắng là $\frac{x}{4x} = \frac{1}{4}$.', 'published'),

('g8_v46_c09_18', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_09', 'Chương VIII. MỞ ĐẦU VỀ TÍNH XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'hard', 'v46_CHP_KNTT_8_09_hard_10',
 'Trong một đợt bắn cung, xác suất thực nghiệm bắn trúng hồng tâm của vận động viên An là $0{,}75$. Biết An đã bắn trượt $15$ mũi tên. Tổng số mũi tên An đã bắn là:',
 '$45$ mũi tên', '$60$ mũi tên', '$50$ mũi tên', '$75$ mũi tên', 'B',
 'Xác suất thực nghiệm bắn trượt là $1 - 0{,}75 = 0{,}25$. Tổng số mũi tên đã bắn là $15 : 0{,}25 = 60$ (mũi tên).', 'published'),

('g8_v46_c09_19', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_09', 'Chương VIII. MỞ ĐẦU VỀ TÍNH XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'hard', 'v46_CHP_KNTT_8_09_hard_11',
 'Viết ngẫu nhiên một số tự nhiên có hai chữ số. Xác suất để số được viết có **tổng hai chữ số bằng $8$** là:',
 '$\frac{1}{10}$', '$\frac{7}{90}$', '$\frac{4}{45}$', '$\frac{2}{25}$', 'C',
 'Có $90$ số có hai chữ số; các số có tổng hai chữ số bằng $8$ là $17;\; 26;\; 35;\; 44;\; 53;\; 62;\; 71;\; 80$ (gồm $8$ số). Xác suất là $\frac{8}{90} = \frac{4}{45}$.', 'published'),

('g8_v46_c09_20', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_09', 'Chương VIII. MỞ ĐẦU VỀ TÍNH XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'hard', 'v46_CHP_KNTT_8_09_hard_12',
 'Một lớp học có $16$ học sinh nam và $10$ học sinh nữ. Nếu có thêm $x$ học sinh nữ chuyển vào lớp để khi chọn ngẫu nhiên $1$ học sinh thì xác suất chọn được học sinh nữ bằng $\frac{3}{7}$, giá trị của $x$ là:',
 '$2$ học sinh', '$4$ học sinh', '$6$ học sinh', '$3$ học sinh', 'A',
 'Gọi số học sinh nữ chuyển thêm là $x$ ($x \in \mathbb{N}^*$). Ta có $\frac{10 + x}{26 + x} = \frac{3}{7} \Leftrightarrow 70 + 7x = 78 + 3x \Leftrightarrow x = 2$.', 'published');

-- ============================================================================
-- Chương IX. TAM GIÁC ĐỒNG DẠNG (CHP_KNTT_8_10)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g8_v46_c10_01', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_10', 'Chương IX. TAM GIÁC ĐỒNG DẠNG', 'practice', 'easy', 'v46_CHP_KNTT_8_10_easy_01',
 'Nếu $\triangle ABC \backsim \triangle MNP$ theo tỉ số đồng dạng $k$ thì đẳng thức nào sau đây **luôn đúng**?',
 '$\frac{AB}{MN} = \frac{BC}{NP} = \frac{CA}{PM} = k$', '$\frac{AB}{MP} = \frac{BC}{MN} = \frac{CA}{NP} = k$', '$\frac{MN}{AB} = \frac{NP}{BC} = \frac{PM}{CA} = k$', '$\frac{AB}{MN} = \frac{BC}{NP} = k^2$', 'A',
 'Theo định nghĩa hai tam giác đồng dạng theo đúng thứ tự đỉnh tương ứng: $\frac{AB}{MN} = \frac{BC}{NP} = \frac{CA}{PM} = k$.', 'published'),

('g8_v46_c10_02', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_10', 'Chương IX. TAM GIÁC ĐỒNG DẠNG', 'practice', 'easy', 'v46_CHP_KNTT_8_10_easy_02',
 'Cho tam giác $ABC$ vuông tại $A$ có $AB = 9\text{ cm}$ và $AC = 12\text{ cm}$. Độ dài cạnh huyền $BC$ bằng:',
 '$14\text{ cm}$', '$15\text{ cm}$', '$21\text{ cm}$', '$18\text{ cm}$', 'B',
 'Áp dụng định lí Pythagore: $BC = \sqrt{AB^2 + AC^2} = \sqrt{9^2 + 12^2} = \sqrt{225} = 15\text{ cm}$.', 'published'),

('g8_v46_c10_03', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_10', 'Chương IX. TAM GIÁC ĐỒNG DẠNG', 'practice', 'medium', 'v46_CHP_KNTT_8_10_medium_01',
 'Cho $\triangle ABC \backsim \triangle A''B''C''$ theo tỉ số đồng dạng $k = \frac{3}{5}$. Tỉ số chu vi và tỉ số diện tích của $\triangle ABC$ so với $\triangle A''B''C''$ lần lượt là:',
 '$\frac{9}{25}$ và $\frac{3}{5}$', '$\frac{3}{5}$ và $\frac{6}{10}$', '$\frac{3}{5}$ và $\frac{9}{25}$', '$\frac{5}{3}$ và $\frac{25}{9}$', 'C',
 'Tỉ số chu vi bằng tỉ số đồng dạng $k = \frac{3}{5}$, còn tỉ số diện tích bằng $k^2 = \left(\frac{3}{5}\right)^2 = \frac{9}{25}$.', 'published'),

('g8_v46_c10_04', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_10', 'Chương IX. TAM GIÁC ĐỒNG DẠNG', 'practice', 'medium', 'v46_CHP_KNTT_8_10_medium_02',
 'Trong các bộ ba độ dài đoạn thẳng sau, bộ ba nào **không phải** là độ dài ba cạnh của một tam giác vuông?',
 '$5\text{ cm};\; 12\text{ cm};\; 13\text{ cm}$', '$8\text{ cm};\; 15\text{ cm};\; 17\text{ cm}$', '$7\text{ cm};\; 24\text{ cm};\; 25\text{ cm}$', '$6\text{ cm};\; 9\text{ cm};\; 12\text{ cm}$', 'D',
 'Kiểm tra định lí Pythagore đảo: $5^2 + 12^2 = 13^2$, $8^2 + 15^2 = 17^2$, $7^2 + 24^2 = 25^2$, nhưng $6^2 + 9^2 = 117 \ne 12^2 = 144$.', 'published'),

('g8_v46_c10_05', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_10', 'Chương IX. TAM GIÁC ĐỒNG DẠNG', 'practice', 'medium', 'v46_CHP_KNTT_8_10_medium_03',
 'Cho $\triangle ABC$ có $\widehat{A} = 65^\circ,\; \widehat{B} = 45^\circ$ và $\triangle DEF$ có $\widehat{D} = 65^\circ,\; \widehat{F} = 70^\circ$. Khẳng định nào sau đây đúng?',
 '$\triangle ABC \backsim \triangle DEF$ (g.g)', '$\triangle ABC \backsim \triangle DFE$ (g.g)', '$\triangle ABC \backsim \triangle EDF$ (g.g)', 'Hai tam giác không đồng dạng vì $\widehat{B} \ne \widehat{F}$', 'A',
 'Trong $\triangle ABC$ có $\widehat{C} = 180^\circ - 65^\circ - 45^\circ = 70^\circ = \widehat{F}$; lại có $\widehat{A} = \widehat{D} = 65^\circ$ nên $\triangle ABC \backsim \triangle DEF$ (g.g).', 'published'),

('g8_v46_c10_06', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_10', 'Chương IX. TAM GIÁC ĐỒNG DẠNG', 'practice', 'medium', 'v46_CHP_KNTT_8_10_medium_04',
 'Cùng một thời điểm trong ngày, một cây cọc thẳng đứng cao $1{,}5\text{ m}$ có bóng trên mặt đất dài $2\text{ m}$, còn một cột cờ thẳng đứng có bóng dài $12\text{ m}$. Chiều cao của cột cờ là:',
 '$8\text{ m}$', '$9\text{ m}$', '$16\text{ m}$', '$10{,}5\text{ m}$', 'B',
 'Các tia nắng song song tạo ra hai tam giác vuông đồng dạng: $\frac{h}{1{,}5} = \frac{12}{2} = 6 \Rightarrow h = 9\text{ m}$.', 'published'),

('g8_v46_c10_07', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_10', 'Chương IX. TAM GIÁC ĐỒNG DẠNG', 'practice', 'medium', 'v46_CHP_KNTT_8_10_medium_05',
 'Một màn hình máy tính hình chữ nhật có chiều rộng $24\text{ cm}$ và chiều dài $32\text{ cm}$. Độ dài đường chéo của màn hình đó là:',
 '$28\text{ cm}$', '$36\text{ cm}$', '$40\text{ cm}$', '$56\text{ cm}$', 'C',
 'Áp dụng định lí Pythagore cho tam giác vuông tạo bởi hai cạnh và đường chéo: $d = \sqrt{24^2 + 32^2} = \sqrt{1600} = 40\text{ cm}$.', 'published'),

('g8_v46_c10_08', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_10', 'Chương IX. TAM GIÁC ĐỒNG DẠNG', 'practice', 'medium', 'v46_CHP_KNTT_8_10_medium_06',
 'Cho hình chữ nhật $A''B''C''D''$ là hình đồng dạng phối cảnh tâm $O$ của hình chữ nhật $ABCD$ với tỉ số đồng dạng $k = \frac{3}{2}$. Biết $AB = 8\text{ cm}$ và $BC = 6\text{ cm}$. Chu vi của hình chữ nhật $A''B''C''D''$ là:',
 '$28\text{ cm}$', '$36\text{ cm}$', '$63\text{ cm}$', '$42\text{ cm}$', 'D',
 'Chu vi hình chữ nhật $ABCD$ là $2(8 + 6) = 28\text{ cm}$. Do tỉ số chu vi bằng tỉ số đồng dạng nên chu vi $A''B''C''D''$ bằng $28 \cdot \frac{3}{2} = 42\text{ cm}$.', 'published'),

('g8_v46_c10_09', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_10', 'Chương IX. TAM GIÁC ĐỒNG DẠNG', 'practice', 'hard', 'v46_CHP_KNTT_8_10_hard_01',
 'Cho $\triangle ABC \backsim \triangle MNP$ theo tỉ số đồng dạng $k = \frac{3}{4}$. Biết diện tích $\triangle MNP$ lớn hơn diện tích $\triangle ABC$ là $28\text{ cm}^2$. Diện tích $\triangle ABC$ bằng:',
 '$36\text{ cm}^2$', '$64\text{ cm}^2$', '$84\text{ cm}^2$', '$48\text{ cm}^2$', 'A',
 'Ta có $\frac{S_{ABC}}{S_{MNP}} = k^2 = \frac{9}{16}$. Hiệu $16 - 9 = 7$ phần ứng với $28\text{ cm}^2$ nên $1$ phần là $4\text{ cm}^2$, suy ra $S_{ABC} = 9 \cdot 4 = 36\text{ cm}^2$.', 'published'),

('g8_v46_c10_10', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_10', 'Chương IX. TAM GIÁC ĐỒNG DẠNG', 'practice', 'hard', 'v46_CHP_KNTT_8_10_hard_02',
 'Cho $\triangle ABC$ có $AB = 6\text{ cm},\; AC = 9\text{ cm},\; BC = 12\text{ cm}$. Trên cạnh $AB$ lấy điểm $M$ sao cho $AM = 3\text{ cm}$, trên cạnh $AC$ lấy điểm $N$ sao cho $AN = 2\text{ cm}$. Độ dài đoạn thẳng $MN$ bằng:',
 '$6\text{ cm}$', '$4\text{ cm}$', '$3\text{ cm}$', 'Không tính được vì $MN$ không song song với $BC$', 'B',
 'Ta có $\frac{AM}{AC} = \frac{3}{9} = \frac{1}{3}$, $\frac{AN}{AB} = \frac{2}{6} = \frac{1}{3}$ và $\widehat{A}$ chung nên $\triangle AMN \backsim \triangle ACB$ (c.g.c), suy ra $MN = \frac{1}{3}BC = 4\text{ cm}$.', 'published'),

('g8_v46_c10_11', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_10', 'Chương IX. TAM GIÁC ĐỒNG DẠNG', 'practice', 'hard', 'v46_CHP_KNTT_8_10_hard_03',
 'Cho $\triangle ABC$ vuông tại $A$ có $AB = 15\text{ cm},\; AC = 20\text{ cm}$, đường cao $AH$ ($H \in BC$). Độ dài đường cao $AH$ và đoạn $BH$ lần lượt là:',
 '$AH = 12\text{ cm},\; BH = 16\text{ cm}$', '$AH = 9\text{ cm},\; BH = 12\text{ cm}$', '$AH = 12\text{ cm},\; BH = 9\text{ cm}$', '$AH = 10\text{ cm},\; BH = 9\text{ cm}$', 'C',
 'Pythagore cho $BC = \sqrt{15^2 + 20^2} = 25\text{ cm}$. Từ $\triangle HBA \backsim \triangle ABC$ (g.g) suy ra $AH = \frac{AB \cdot AC}{BC} = 12\text{ cm}$ và $BH = \frac{AB^2}{BC} = 9\text{ cm}$.', 'published'),

('g8_v46_c10_12', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_10', 'Chương IX. TAM GIÁC ĐỒNG DẠNG', 'practice', 'hard', 'v46_CHP_KNTT_8_10_hard_04',
 'Một chiếc thang dài $10\text{ m}$ dựa vào tường thẳng đứng, đầu thang chạm tường ở độ cao $8\text{ m}$ so với mặt đất. Nếu đầu thang trượt xuống dọc theo tường thêm $2\text{ m}$ thì chân thang dịch chuyển ra xa chân tường thêm bao nhiêu mét?',
 '$1\text{ m}$', '$8\text{ m}$', '$4\text{ m}$', '$2\text{ m}$', 'D',
 'Ban đầu chân thang cách tường $\sqrt{10^2 - 8^2} = 6\text{ m}$; sau khi đầu thang tụt xuống còn $6\text{ m}$, chân thang cách tường $\sqrt{10^2 - 6^2} = 8\text{ m}$, dịch chuyển thêm $8 - 6 = 2\text{ m}$.', 'published'),

('g8_v46_c10_13', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_10', 'Chương IX. TAM GIÁC ĐỒNG DẠNG', 'practice', 'hard', 'v46_CHP_KNTT_8_10_hard_05',
 'Để đo chiều cao một tòa nhà, bạn Minh đặt gương phẳng nằm ngang trên mặt đất cách chân tòa nhà $18\text{ m}$, rồi đứng lùi lại cách gương $1{,}5\text{ m}$ thì nhìn thấy đỉnh tòa nhà trong gương. Biết mắt bạn Minh cách mặt đất $1{,}6\text{ m}$, chiều cao tòa nhà là:',
 '$19{,}2\text{ m}$', '$18\text{ m}$', '$20{,}8\text{ m}$', '$16{,}875\text{ m}$', 'A',
 'Hai tam giác vuông tạo bởi tia tới và tia phản xạ đồng dạng (g.g), nên $\frac{H}{1{,}6} = \frac{18}{1{,}5} = 12 \Rightarrow H = 19{,}2\text{ m}$.', 'published'),

('g8_v46_c10_14', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_10', 'Chương IX. TAM GIÁC ĐỒNG DẠNG', 'practice', 'hard', 'v46_CHP_KNTT_8_10_hard_06',
 'Cho $\triangle ABC$ có diện tích bằng $75\text{ cm}^2$. Trên cạnh $AB$ lấy điểm $M$ sao cho $AM = \frac{2}{5}AB$. Qua $M$ kẻ đường thẳng song song với $BC$ cắt $AC$ tại $N$. Diện tích tứ giác $BMNC$ bằng:',
 '$12\text{ cm}^2$', '$63\text{ cm}^2$', '$45\text{ cm}^2$', '$30\text{ cm}^2$', 'B',
 'Vì $MN \parallel BC$ nên $\triangle AMN \backsim \triangle ABC$ với $k = \frac{2}{5}$, suy ra $S_{AMN} = \frac{4}{25} \cdot 75 = 12\text{ cm}^2$ và $S_{BMNC} = 75 - 12 = 63\text{ cm}^2$.', 'published'),

('g8_v46_c10_15', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_10', 'Chương IX. TAM GIÁC ĐỒNG DẠNG', 'practice', 'hard', 'v46_CHP_KNTT_8_10_hard_07',
 'Hai ô tô cùng xuất phát từ ngã tư $O$ một lúc: xe thứ nhất đi về hướng Đông với vận tốc $36\text{ km/h}$, xe thứ hai đi về hướng Nam với vận tốc $48\text{ km/h}$. Hỏi sau bao lâu thì hai xe cách nhau đúng $150\text{ km}$ (theo đường chim bay)?',
 '$1{,}5\text{ giờ}$', '$2\text{ giờ}$', '$2{,}5\text{ giờ}$', '$3\text{ giờ}$', 'C',
 'Sau $t$ giờ, khoảng cách hai xe là $\sqrt{(36t)^2 + (48t)^2} = t\sqrt{36^2 + 48^2} = 60t\text{ (km)}$. Do $60t = 150$ nên $t = 2{,}5\text{ giờ}$.', 'published'),

('g8_v46_c10_16', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_10', 'Chương IX. TAM GIÁC ĐỒNG DẠNG', 'practice', 'hard', 'v46_CHP_KNTT_8_10_hard_08',
 'Cho hình thang $ABCD$ ($AB \parallel CD$) có hai đường chéo $AC$ và $BD$ cắt nhau tại $O$. Biết $AB = 6\text{ cm},\; CD = 10\text{ cm}$ và $AO = 4{,}5\text{ cm}$. Độ dài đường chéo $AC$ là:',
 '$7{,}5\text{ cm}$', '$9\text{ cm}$', '$10{,}5\text{ cm}$', '$12\text{ cm}$', 'D',
 'Do $AB \parallel CD$ nên $\triangle OAB \backsim \triangle OCD$ (g.g), suy ra $\frac{OA}{OC} = \frac{6}{10} = \frac{3}{5} \Rightarrow OC = 7{,}5\text{ cm}$ và $AC = 4{,}5 + 7{,}5 = 12\text{ cm}$.', 'published'),

('g8_v46_c10_17', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_10', 'Chương IX. TAM GIÁC ĐỒNG DẠNG', 'practice', 'hard', 'v46_CHP_KNTT_8_10_hard_09',
 'Cho $\triangle ABC$ có độ dài ba cạnh là $6\text{ cm},\; 8\text{ cm},\; 10\text{ cm}$. Biết $\triangle DEF \backsim \triangle ABC$ và chu vi $\triangle DEF$ bằng $60\text{ cm}$. Diện tích của $\triangle DEF$ bằng:',
 '$150\text{ cm}^2$', '$60\text{ cm}^2$', '$120\text{ cm}^2$', '$300\text{ cm}^2$', 'A',
 'Vì $6^2 + 8^2 = 10^2$ nên $\triangle ABC$ vuông, có $S_{ABC} = \frac{1}{2} \cdot 6 \cdot 8 = 24\text{ cm}^2$ và chu vi $24\text{ cm}$. Tỉ số $k = \frac{60}{24} = \frac{5}{2} \Rightarrow S_{DEF} = \frac{25}{4} \cdot 24 = 150\text{ cm}^2$.', 'published'),

('g8_v46_c10_18', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_10', 'Chương IX. TAM GIÁC ĐỒNG DẠNG', 'practice', 'hard', 'v46_CHP_KNTT_8_10_hard_10',
 'Một cột đèn đường cao $6\text{ m}$ dựng thẳng đứng trên mặt đất. Một người cao $1{,}5\text{ m}$ đứng cách chân cột đèn $9\text{ m}$. Độ dài bóng của người đó trên mặt đất do ánh sáng từ đỉnh cột đèn chiếu xuống là:',
 '$2{,}25\text{ m}$', '$3\text{ m}$', '$4\text{ m}$', '$4{,}5\text{ m}$', 'B',
 'Gọi độ dài bóng là $x\text{ (m)}$. Theo tam giác đồng dạng: $\frac{x}{x + 9} = \frac{1{,}5}{6} = \frac{1}{4} \Rightarrow 4x = x + 9 \Rightarrow x = 3\text{ m}$.', 'published'),

('g8_v46_c10_19', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_10', 'Chương IX. TAM GIÁC ĐỒNG DẠNG', 'practice', 'hard', 'v46_CHP_KNTT_8_10_hard_11',
 'Cho tam giác $ABC$ có $AB = 13\text{ cm},\; AC = 13\text{ cm}$ và $BC = 10\text{ cm}$. Diện tích của tam giác $ABC$ bằng:',
 '$65\text{ cm}^2$', '$120\text{ cm}^2$', '$60\text{ cm}^2$', '$50\text{ cm}^2$', 'C',
 'Kẻ đường cao $AH \perp BC$; vì $\triangle ABC$ cân tại $A$ nên $BH = 5\text{ cm}$. Pythagore cho $AH = \sqrt{13^2 - 5^2} = 12\text{ cm}$, suy ra $S_{ABC} = \frac{1}{2} \cdot 10 \cdot 12 = 60\text{ cm}^2$.', 'published'),

('g8_v46_c10_20', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_10', 'Chương IX. TAM GIÁC ĐỒNG DẠNG', 'practice', 'hard', 'v46_CHP_KNTT_8_10_hard_12',
 'Cho hình chữ nhật $ABCD$ có $AB = 12\text{ cm},\; BC = 9\text{ cm}$. Kẻ $AH \perp BD$ tại $H$. Độ dài đoạn thẳng $DH$ là:',
 '$9{,}6\text{ cm}$', '$7{,}2\text{ cm}$', '$6\text{ cm}$', '$5{,}4\text{ cm}$', 'D',
 'Ta có $BD = \sqrt{12^2 + 9^2} = 15\text{ cm}$. Vì $\triangle DHA \backsim \triangle DAB$ (g.g) nên $\frac{DH}{DA} = \frac{DA}{DB} \Rightarrow DH = \frac{9^2}{15} = 5{,}4\text{ cm}$.', 'published');

-- ============================================================================
-- Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN (CHP_KNTT_8_11)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g8_v46_c11_01', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'easy', 'v46_CHP_KNTT_8_11_easy_01',
 'Khẳng định nào sau đây **đúng** về hình chóp tam giác đều?',
 'Mặt đáy là tam giác đều và $3$ mặt bên là các tam giác cân bằng nhau', 'Mặt đáy là tam giác cân và $3$ mặt bên là các tam giác đều', 'Hình chóp tam giác đều có tất cả $4$ đỉnh và $4$ cạnh', 'Mọi hình chóp tam giác đều đều có cạnh bên bằng cạnh đáy', 'A',
 'Hình chóp tam giác đều có đáy là tam giác đều, $3$ mặt bên là các tam giác cân bằng nhau chung đỉnh, gồm $4$ đỉnh và $6$ cạnh.', 'published'),

('g8_v46_c11_02', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'easy', 'v46_CHP_KNTT_8_11_easy_02',
 'Trong một hình chóp tứ giác đều $S.ABCD$, **trung đoạn** của hình chóp là:',
 'Đoạn thẳng nối đỉnh $S$ với tâm $O$ của hình vuông đáy $ABCD$', 'Đường cao kẻ từ đỉnh $S$ của mỗi mặt bên xuống cạnh đáy tương ứng', 'Độ dài một cạnh bên $SA$ của hình chóp', 'Độ dài đường chéo $AC$ của mặt đáy', 'B',
 'Trung đoạn $d$ là đường cao kẻ từ đỉnh $S$ của mỗi mặt bên (tam giác cân), còn đoạn $SO$ là đường cao $h$ của hình chóp.', 'published'),

('g8_v46_c11_03', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'medium', 'v46_CHP_KNTT_8_11_medium_01',
 'Một hình chóp tam giác đều có chu vi đáy bằng $24\text{ cm}$ và độ dài trung đoạn bằng $10\text{ cm}$. Diện tích xung quanh của hình chóp đó là:',
 '$240\text{ cm}^2$', '$80\text{ cm}^2$', '$120\text{ cm}^2$', '$60\text{ cm}^2$', 'C',
 'Nửa chu vi đáy là $p = \frac{24}{2} = 12\text{ cm}$. Diện tích xung quanh là $S_{xq} = p \cdot d = 12 \cdot 10 = 120\text{ cm}^2$.', 'published'),

('g8_v46_c11_04', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'medium', 'v46_CHP_KNTT_8_11_medium_02',
 'Thể tích của một hình chóp tứ giác đều có cạnh đáy $8\text{ cm}$ và chiều cao $9\text{ cm}$ là:',
 '$576\text{ cm}^3$', '$288\text{ cm}^3$', '$144\text{ cm}^3$', '$192\text{ cm}^3$', 'D',
 'Diện tích đáy là $S_{\text{đáy}} = 8^2 = 64\text{ cm}^2$. Thể tích hình chóp là $V = \frac{1}{3} S_{\text{đáy}} \cdot h = \frac{1}{3} \cdot 64 \cdot 9 = 192\text{ cm}^3$.', 'published'),

('g8_v46_c11_05', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'medium', 'v46_CHP_KNTT_8_11_medium_03',
 'Một hình chóp tứ giác đều có cạnh đáy $6\text{ cm}$, chiều cao $4\text{ cm}$ và trung đoạn $5\text{ cm}$. Diện tích toàn phần của hình chóp đó bằng:',
 '$96\text{ cm}^2$', '$84\text{ cm}^2$', '$60\text{ cm}^2$', '$156\text{ cm}^2$', 'A',
 'Tính diện tích xung quanh phải dùng trung đoạn $d = 5\text{ cm}$: $S_{xq} = p \cdot d = 12 \cdot 5 = 60\text{ cm}^2$; suy ra $S_{tp} = 60 + 6^2 = 96\text{ cm}^2$.', 'published'),

('g8_v46_c11_06', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'medium', 'v46_CHP_KNTT_8_11_medium_04',
 'Một chiếc đèn lồng dạng hình chóp tam giác đều có diện tích xung quanh bằng $135\text{ cm}^2$ và cạnh đáy bằng $10\text{ cm}$. Độ dài trung đoạn của chiếc đèn lồng là:',
 '$4{,}5\text{ cm}$', '$9\text{ cm}$', '$13{,}5\text{ cm}$', '$6\text{ cm}$', 'B',
 'Nửa chu vi đáy là $p = \frac{3 \cdot 10}{2} = 15\text{ cm}$. Từ $S_{xq} = p \cdot d$ suy ra $d = \frac{135}{15} = 9\text{ cm}$.', 'published'),

('g8_v46_c11_07', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'medium', 'v46_CHP_KNTT_8_11_medium_05',
 'Một khối đồ chơi dạng hình chóp tứ giác đều có thể tích bằng $150\text{ cm}^3$ và chiều cao bằng $18\text{ cm}$. Độ dài cạnh đáy của hình chóp là:',
 '$25\text{ cm}$', '$10\text{ cm}$', '$5\text{ cm}$', '$6\text{ cm}$', 'C',
 'Diện tích đáy là $S_{\text{đáy}} = \frac{3V}{h} = \frac{3 \cdot 150}{18} = 25\text{ cm}^2$, nên cạnh hình vuông đáy bằng $\sqrt{25} = 5\text{ cm}$.', 'published'),

('g8_v46_c11_08', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'medium', 'v46_CHP_KNTT_8_11_medium_06',
 'Một mô hình kim tự tháp kính dạng hình chóp tứ giác đều có cạnh đáy $35\text{ cm}$ và chiều cao $21\text{ cm}$. Thể tích của mô hình đó là:',
 '$25\,725\text{ cm}^3$', '$245\text{ cm}^3$', '$7\,350\text{ cm}^3$', '$8\,575\text{ cm}^3$', 'D',
 'Thể tích mô hình là $V = \frac{1}{3} \cdot 35^2 \cdot 21 = 1225 \cdot 7 = 8\,575\text{ cm}^3$.', 'published'),

('g8_v46_c11_09', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'hard', 'v46_CHP_KNTT_8_11_hard_01',
 'Một hình chóp tứ giác đều có cạnh đáy $16\text{ cm}$ và chiều cao $15\text{ cm}$. Diện tích xung quanh của hình chóp đó là:',
 '$544\text{ cm}^2$', '$480\text{ cm}^2$', '$800\text{ cm}^2$', '$272\text{ cm}^2$', 'A',
 'Nửa cạnh đáy bằng $8\text{ cm}$. Pythagore cho trung đoạn $d = \sqrt{15^2 + 8^2} = 17\text{ cm}$; suy ra $S_{xq} = p \cdot d = 32 \cdot 17 = 544\text{ cm}^2$.', 'published'),

('g8_v46_c11_10', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'hard', 'v46_CHP_KNTT_8_11_hard_02',
 'Một hình chóp tứ giác đều có cạnh đáy $12\text{ cm}$ và trung đoạn $10\text{ cm}$. Thể tích của hình chóp đó bằng:',
 '$480\text{ cm}^3$', '$384\text{ cm}^3$', '$1\,152\text{ cm}^3$', '$288\text{ cm}^3$', 'B',
 'Nửa cạnh đáy bằng $6\text{ cm}$. Chiều cao là $h = \sqrt{10^2 - 6^2} = 8\text{ cm}$, nên $V = \frac{1}{3} \cdot 12^2 \cdot 8 = 384\text{ cm}^3$.', 'published'),

('g8_v46_c11_11', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'hard', 'v46_CHP_KNTT_8_11_hard_03',
 'Một hình chóp tam giác đều có cạnh đáy bằng $10\text{ cm}$ và cạnh bên bằng $13\text{ cm}$. Diện tích xung quanh của hình chóp đó là:',
 '$195\text{ cm}^2$', '$360\text{ cm}^2$', '$180\text{ cm}^2$', '$60\text{ cm}^2$', 'C',
 'Mỗi mặt bên là tam giác cân cạnh bên $13\text{ cm}$, đáy $10\text{ cm}$ nên trung đoạn $d = \sqrt{13^2 - 5^2} = 12\text{ cm}$; suy ra $S_{xq} = 15 \cdot 12 = 180\text{ cm}^2$.', 'published'),

('g8_v46_c11_12', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'hard', 'v46_CHP_KNTT_8_11_hard_04',
 'Một hình chóp tứ giác đều có cạnh đáy bằng $16\text{ cm}$ và cạnh bên bằng $17\text{ cm}$. Diện tích toàn phần của hình chóp đó là:',
 '$480\text{ cm}^2$', '$800\text{ cm}^2$', '$544\text{ cm}^2$', '$736\text{ cm}^2$', 'D',
 'Trung đoạn $d = \sqrt{17^2 - 8^2} = 15\text{ cm}$. Suy ra $S_{xq} = 32 \cdot 15 = 480\text{ cm}^2$ và $S_{tp} = 480 + 16^2 = 736\text{ cm}^2$.', 'published'),

('g8_v46_c11_13', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'hard', 'v46_CHP_KNTT_8_11_hard_05',
 'Một chiếc lều cắm trại dạng hình chóp tứ giác đều (không có đáy vải) có cạnh đáy $3\text{ m}$ và chiều cao $2\text{ m}$. Biết giá vải bạt là $80\,000\text{ đồng/m}^2$ và cần mua thêm $10\%$ cho mép may. Tổng tiền mua vải làm $4$ mặt bên lều là:',
 '$1\,320\,000\text{ đồng}$', '$1\,200\,000\text{ đồng}$', '$1\,056\,000\text{ đồng}$', '$2\,112\,000\text{ đồng}$', 'A',
 'Trung đoạn $d = \sqrt{1{,}5^2 + 2^2} = 2{,}5\text{ m} \Rightarrow S_{xq} = 6 \cdot 2{,}5 = 15\text{ m}^2$. Tiền vải: $15 \cdot 1{,}1 \cdot 80\,000 = 1\,320\,000\text{ đồng}$.', 'published'),

('g8_v46_c11_14', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'hard', 'v46_CHP_KNTT_8_11_hard_06',
 'Một hình chóp tứ giác đều có cạnh đáy $10\text{ cm}$ và diện tích xung quanh bằng $260\text{ cm}^2$. Thể tích của hình chóp đó bằng:',
 '$1\,200\text{ cm}^3$', '$400\text{ cm}^3$', '$433\text{ cm}^3$', '$300\text{ cm}^3$', 'B',
 'Từ $p = 20\text{ cm}$ suy ra trung đoạn $d = \frac{260}{20} = 13\text{ cm}$, chiều cao $h = \sqrt{13^2 - 5^2} = 12\text{ cm}$, nên $V = \frac{1}{3} \cdot 10^2 \cdot 12 = 400\text{ cm}^3$.', 'published'),

('g8_v46_c11_15', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'hard', 'v46_CHP_KNTT_8_11_hard_07',
 'Một hình chóp tứ giác đều có cạnh đáy $16\text{ cm}$ và thể tích bằng $512\text{ cm}^3$. Diện tích xung quanh của hình chóp đó là:',
 '$192\text{ cm}^2$', '$576\text{ cm}^2$', '$320\text{ cm}^2$', '$640\text{ cm}^2$', 'C',
 'Chiều cao là $h = \frac{3 \cdot 512}{16^2} = 6\text{ cm}$. Trung đoạn $d = \sqrt{8^2 + 6^2} = 10\text{ cm}$, suy ra $S_{xq} = 32 \cdot 10 = 320\text{ cm}^2$.', 'published'),

('g8_v46_c11_16', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'hard', 'v46_CHP_KNTT_8_11_hard_08',
 'Nếu tăng độ dài cạnh đáy của một hình chóp tứ giác đều lên gấp $2$ lần và giảm chiều cao của nó đi một nửa thì thể tích của hình chóp đó thay đổi như thế nào?',
 'Không thay đổi', 'Tăng lên $4$ lần', 'Giảm đi một nửa', 'Tăng lên $2$ lần', 'D',
 'Thể tích mới là $V'' = \frac{1}{3}(2a)^2 \cdot \frac{h}{2} = 2 \cdot \left(\frac{1}{3}a^2h\right) = 2V$, tức là tăng lên $2$ lần.', 'published'),

('g8_v46_c11_17', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'hard', 'v46_CHP_KNTT_8_11_hard_09',
 'Một chiếc đèn lồng trang trí được tạo thành bằng cách ghép sát đáy hai hình chóp tứ giác đều giống hệt nhau có cạnh đáy $12\text{ cm}$ và chiều cao mỗi hình chóp là $8\text{ cm}$. Tổng diện tích giấy màu cần dùng để dán kín mặt ngoài chiếc đèn lồng là:',
 '$480\text{ cm}^2$', '$240\text{ cm}^2$', '$624\text{ cm}^2$', '$384\text{ cm}^2$', 'A',
 'Trung đoạn mỗi chóp là $d = \sqrt{6^2 + 8^2} = 10\text{ cm} \Rightarrow S_{xq} = 24 \cdot 10 = 240\text{ cm}^2$. Mặt ngoài gồm hai phần xung quanh nên tổng diện tích là $2 \cdot 240 = 480\text{ cm}^2$.', 'published'),

('g8_v46_c11_18', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'hard', 'v46_CHP_KNTT_8_11_hard_10',
 'Một bình chứa dạng hình hộp chữ nhật có đáy là hình vuông cạnh $10\text{ cm}$ và chiều cao $15\text{ cm}$ đang rỗng. Người ta dùng một chiếc phễu dạng hình chóp tứ giác đều có cạnh đáy $10\text{ cm}$ và chiều cao $9\text{ cm}$ múc đầy nước đổ vào bình. Cần đổ đúng bao nhiêu lần phễu đầy nước thì bình đầy?',
 '$3$ lần', '$5$ lần', '$4$ lần', '$6$ lần', 'B',
 'Thể tích bình là $10^2 \cdot 15 = 1\,500\text{ cm}^3$; thể tích phễu là $\frac{1}{3} \cdot 10^2 \cdot 9 = 300\text{ cm}^3$. Số lần đổ là $1\,500 : 300 = 5$ lần.', 'published'),

('g8_v46_c11_19', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'hard', 'v46_CHP_KNTT_8_11_hard_11',
 'Một cột mốc trang trí gồm phần dưới là hình lập phương cạnh $6\text{ dm}$ và phần mái phía trên là hình chóp tứ giác đều có đáy trùng với mặt trên hình lập phương. Biết tổng chiều cao cả cột mốc là $10\text{ dm}$, thể tích cả cột mốc bằng:',
 '$336\text{ dm}^3$', '$360\text{ dm}^3$', '$264\text{ dm}^3$', '$252\text{ dm}^3$', 'C',
 'Chiều cao phần chóp là $h = 10 - 6 = 4\text{ dm}$. Tổng thể tích là $V = 6^3 + \frac{1}{3} \cdot 6^2 \cdot 4 = 216 + 48 = 264\text{ dm}^3$.', 'published'),

('g8_v46_c11_20', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'hard', 'v46_CHP_KNTT_8_11_hard_12',
 'Một hình chóp tứ giác đều có cạnh đáy $14\text{ cm}$ và diện tích toàn phần bằng $896\text{ cm}^2$. Thể tích của hình chóp đó bằng:',
 '$4\,704\text{ cm}^3$', '$1\,633\text{ cm}^3$', '$1\,372\text{ cm}^3$', '$1\,568\text{ cm}^3$', 'D',
 'Ta có $S_{xq} = 896 - 14^2 = 700\text{ cm}^2 \Rightarrow d = \frac{700}{28} = 25\text{ cm}$. Suy ra $h = \sqrt{25^2 - 7^2} = 24\text{ cm}$ và $V = \frac{1}{3} \cdot 196 \cdot 24 = 1\,568\text{ cm}^3$.', 'published');
