-- Plan 4 - Stage 4.2 (v47.0): Grade 9 (Toán 9 - KNTT HK2: Chương VI..X) Question Bank Expansion
-- Adds 100 verified SGK Toán 9 KNTT questions across CHP_KNTT_9_07..11
-- Distribution per chapter: 2 easy + 6 medium + 12 hard = 20 (total: 10 easy, 30 medium, 60 hard)
-- Balanced correct_opt: 25 A, 25 B, 25 C, 25 D (5 A, 5 B, 5 C, 5 D per chapter)
-- Audited & merged by qbank-verifier from 0044a (60 rows) + 0044b (40 rows)

-- ============================================================================
-- Chương VI. HÀM SỐ y = ax^2 (a != 0). PHƯƠNG TRÌNH BẬC HAI MỘT ẨN (CHP_KNTT_9_07)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g9_v47_c07_01', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_07', 'Chương VI. HÀM SỐ $y = ax^2$ ($a \ne 0$). PHƯƠNG TRÌNH BẬC HAI MỘT ẨN', 'practice', 'easy', 'v47_CHP_KNTT_9_07_easy_01',
 'Cho parabol $(P): y = -2x^2$. Điểm đối xứng với điểm $M(-3; -18)$ qua trục tung $Oy$ (và cùng thuộc $(P)$) có tọa độ là:',
 '$(3; -18)$', '$(3; 18)$', '$(-3; 18)$', '$(18; -3)$', 'A',
 'Đồ thị hàm số $y = ax^2$ nhận trục tung $Oy$ làm trục đối xứng. Điểm đối xứng với $M(-3; -18)$ qua $Oy$ đổi dấu hoành độ và giữ nguyên tung độ nên là $(3; -18)$.', 'published'),

('g9_v47_c07_02', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_07', 'Chương VI. HÀM SỐ $y = ax^2$ ($a \ne 0$). PHƯƠNG TRÌNH BẬC HAI MỘT ẨN', 'practice', 'easy', 'v47_CHP_KNTT_9_07_easy_02',
 'Trong các phương trình sau, phương trình nào **không phải** là phương trình bậc hai một ẩn $x$?',
 '$x^2 - 5 = 0$', '$0x^2 + 3x - 1 = 0$', '$-4x^2 + 7x = 0$', '$\frac{1}{3}x^2 - x + 2 = 0$', 'B',
 'Phương trình bậc hai một ẩn có dạng $ax^2 + bx + c = 0$ với $a \ne 0$. Ở $0x^2 + 3x - 1 = 0$, hệ số $a = 0$ nên không phải phương trình bậc hai.', 'published'),

('g9_v47_c07_03', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_07', 'Chương VI. HÀM SỐ $y = ax^2$ ($a \ne 0$). PHƯƠNG TRÌNH BẬC HAI MỘT ẨN', 'practice', 'medium', 'v47_CHP_KNTT_9_07_medium_01',
 'Cho hàm số $y = (m - 2)x^2$ ($m \ne 2$). Biết đồ thị hàm số đi qua điểm $A(2; -12)$, giá trị của $m$ là:',
 '$m = 1$', '$m = -3$', '$m = -1$', '$m = 5$', 'C',
 'Thay $x = 2,\; y = -12$ vào $y = (m - 2)x^2$ ta được $4(m - 2) = -12 \Rightarrow m - 2 = -3 \Rightarrow m = -1$ (thỏa mãn $m \ne 2$).', 'published'),

('g9_v47_c07_04', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_07', 'Chương VI. HÀM SỐ $y = ax^2$ ($a \ne 0$). PHƯƠNG TRÌNH BẬC HAI MỘT ẨN', 'practice', 'medium', 'v47_CHP_KNTT_9_07_medium_02',
 'Nhẩm nhanh nghiệm của phương trình $5x^2 + 12x + 7 = 0$, ta thu được hai nghiệm là:',
 '$x_1 = 1;\; x_2 = \frac{7}{5}$', '$x_1 = -1;\; x_2 = \frac{7}{5}$', '$x_1 = 1;\; x_2 = -\frac{7}{5}$', '$x_1 = -1;\; x_2 = -\frac{7}{5}$', 'D',
 'Ta có $a - b + c = 5 - 12 + 7 = 0$ nên phương trình có hai nghiệm $x_1 = -1$ và $x_2 = -\frac{c}{a} = -\frac{7}{5}$.', 'published'),

('g9_v47_c07_05', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_07', 'Chương VI. HÀM SỐ $y = ax^2$ ($a \ne 0$). PHƯƠNG TRÌNH BẬC HAI MỘT ẨN', 'practice', 'medium', 'v47_CHP_KNTT_9_07_medium_03',
 'Phương trình $x^2 - 8x + 11 = 0$ có biệt thức thu gọn $\Delta''$ và số nghiệm lần lượt là:',
 '$\Delta'' = 5$, có $2$ nghiệm phân biệt', '$\Delta'' = 20$, có $2$ nghiệm phân biệt', '$\Delta'' = 5$, vô nghiệm', '$\Delta'' = -5$, vô nghiệm', 'A',
 'Với $a = 1,\; b'' = -4,\; c = 11$, ta có $\Delta'' = (-4)^2 - 1 \cdot 11 = 5 > 0$, nên phương trình có $2$ nghiệm phân biệt.', 'published'),

('g9_v47_c07_06', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_07', 'Chương VI. HÀM SỐ $y = ax^2$ ($a \ne 0$). PHƯƠNG TRÌNH BẬC HAI MỘT ẨN', 'practice', 'medium', 'v47_CHP_KNTT_9_07_medium_04',
 'Hai số $u$ và $v$ có tổng $u + v = 9$ và tích $uv = 14$. Khi đó $u$ và $v$ là hai nghiệm của phương trình nào sau đây?',
 '$x^2 + 9x + 14 = 0$', '$x^2 - 9x + 14 = 0$', '$x^2 - 14x + 9 = 0$', '$x^2 - 9x - 14 = 0$', 'B',
 'Hai số có tổng $S = 9$ và tích $P = 14$ (thỏa $S^2 - 4P = 25 \ge 0$) là hai nghiệm của phương trình $x^2 - Sx + P = 0$, tức $x^2 - 9x + 14 = 0$.', 'published'),

('g9_v47_c07_07', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_07', 'Chương VI. HÀM SỐ $y = ax^2$ ($a \ne 0$). PHƯƠNG TRÌNH BẬC HAI MỘT ẨN', 'practice', 'medium', 'v47_CHP_KNTT_9_07_medium_05',
 'Quãng đường rơi tự do $s$ (mét) của một vật theo thời gian $t$ (giây) được cho bởi công thức $s = 5t^2$. Nếu thả vật từ độ cao $180\text{ m}$ (bỏ qua sức cản không khí), sau bao nhiêu giây vật chạm đất?',
 '$5$ giây', '$9$ giây', '$6$ giây', '$36$ giây', 'C',
 'Thay $s = 180$ vào $s = 5t^2$ ta được $5t^2 = 180 \Rightarrow t^2 = 36$. Vì $t > 0$ nên $t = 6$ giây.', 'published'),

('g9_v47_c07_08', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_07', 'Chương VI. HÀM SỐ $y = ax^2$ ($a \ne 0$). PHƯƠNG TRÌNH BẬC HAI MỘT ẨN', 'practice', 'medium', 'v47_CHP_KNTT_9_07_medium_06',
 'Đường thẳng $d: y = -x + 6$ cắt parabol $(P): y = x^2$ tại hai điểm phân biệt có tọa độ là:',
 '$(-2; 4)$ và $(3; 9)$', '$(2; 4)$ và $(3; 9)$', '$(2; -4)$ và $(-3; 9)$', '$(2; 4)$ và $(-3; 9)$', 'D',
 'Phương trình hoành độ giao điểm: $x^2 + x - 6 = 0 \Leftrightarrow (x - 2)(x + 3) = 0 \Leftrightarrow x = 2 \Rightarrow y = 4$ hoặc $x = -3 \Rightarrow y = 9$.', 'published'),

('g9_v47_c07_09', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_07', 'Chương VI. HÀM SỐ $y = ax^2$ ($a \ne 0$). PHƯƠNG TRÌNH BẬC HAI MỘT ẨN', 'practice', 'hard', 'v47_CHP_KNTT_9_07_hard_01',
 'Tìm tất cả các giá trị của tham số $m$ để phương trình $x^2 - 2mx + m^2 - m + 1 = 0$ có hai nghiệm $x_1, x_2$ thỏa mãn $x_1^2 + x_2^2 = 10$:',
 '$m = 2$', '$m = 2$ hoặc $m = -3$', '$m = -3$', '$m = 3$', 'A',
 'Điều kiện có nghiệm: $\Delta'' = m^2 - (m^2 - m + 1) = m - 1 \ge 0 \Leftrightarrow m \ge 1$. Theo Viète: $x_1^2 + x_2^2 = 4m^2 - 2(m^2 - m + 1) = 10 \Leftrightarrow m^2 + m - 6 = 0 \Leftrightarrow m = 2$ (nhận) hoặc $m = -3$ (loại).', 'published'),

('g9_v47_c07_10', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_07', 'Chương VI. HÀM SỐ $y = ax^2$ ($a \ne 0$). PHƯƠNG TRÌNH BẬC HAI MỘT ẨN', 'practice', 'hard', 'v47_CHP_KNTT_9_07_hard_02',
 'Tìm giá trị của tham số $m$ để phương trình $(m - 1)x^2 - 2mx + m + 2 = 0$ có nghiệm kép:',
 '$m = 1$ hoặc $m = 2$', '$m = 2$', '$m = -2$', '$m = 1$', 'B',
 'Điều kiện phương trình bậc hai: $m - 1 \ne 0 \Leftrightarrow m \ne 1$. Có nghiệm kép khi $\Delta'' = m^2 - (m - 1)(m + 2) = -m + 2 = 0 \Leftrightarrow m = 2$ (thỏa mãn).', 'published'),

('g9_v47_c07_11', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_07', 'Chương VI. HÀM SỐ $y = ax^2$ ($a \ne 0$). PHƯƠNG TRÌNH BẬC HAI MỘT ẨN', 'practice', 'hard', 'v47_CHP_KNTT_9_07_hard_03',
 'Tìm giá trị của tham số $m$ để đường thẳng $d: y = 4x - m$ tiếp xúc với parabol $(P): y = 2x^2$:',
 '$m = -2$', '$m = 4$', '$m = 2$', '$m = 1$', 'C',
 'Phương trình hoành độ giao điểm: $2x^2 - 4x + m = 0$. Đường thẳng $d$ tiếp xúc $(P)$ khi $\Delta'' = (-2)^2 - 2m = 4 - 2m = 0 \Leftrightarrow m = 2$.', 'published'),

('g9_v47_c07_12', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_07', 'Chương VI. HÀM SỐ $y = ax^2$ ($a \ne 0$). PHƯƠNG TRÌNH BẬC HAI MỘT ẨN', 'practice', 'hard', 'v47_CHP_KNTT_9_07_hard_04',
 'Gọi $x_1, x_2$ là hai nghiệm của phương trình $x^2 - 7x + 5 = 0$. Không giải phương trình, giá trị của biểu thức $M = \frac{x_1}{x_2} + \frac{x_2}{x_1}$ bằng:',
 '$\frac{49}{5}$', '$\frac{59}{5}$', '$\frac{29}{5}$', '$\frac{39}{5}$', 'D',
 'Ta có $\Delta = 29 > 0$, theo Viète: $x_1 + x_2 = 7,\; x_1x_2 = 5$. Suy ra $M = \frac{x_1^2 + x_2^2}{x_1x_2} = \frac{(x_1 + x_2)^2 - 2x_1x_2}{x_1x_2} = \frac{49 - 10}{5} = \frac{39}{5}$.', 'published'),

('g9_v47_c07_13', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_07', 'Chương VI. HÀM SỐ $y = ax^2$ ($a \ne 0$). PHƯƠNG TRÌNH BẬC HAI MỘT ẨN', 'practice', 'hard', 'v47_CHP_KNTT_9_07_hard_05',
 'Gọi $x_1, x_2$ là hai nghiệm của phương trình $x^2 - 4x + 1 = 0$. Giá trị của biểu thức $P = x_1^3 + x_2^3$ bằng:',
 '$52$', '$64$', '$76$', '$48$', 'A',
 'Ta có $\Delta'' = 3 > 0$, theo Viète: $x_1 + x_2 = 4,\; x_1x_2 = 1$. Do đó $x_1^3 + x_2^3 = (x_1 + x_2)^3 - 3x_1x_2(x_1 + x_2) = 64 - 12 = 52$.', 'published'),

('g9_v47_c07_14', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_07', 'Chương VI. HÀM SỐ $y = ax^2$ ($a \ne 0$). PHƯƠNG TRÌNH BẬC HAI MỘT ẨN', 'practice', 'hard', 'v47_CHP_KNTT_9_07_hard_06',
 'Tìm giá trị của tham số $m$ để phương trình $x^2 - (m + 1)x + m - 2 = 0$ có hai nghiệm $x_1, x_2$ thỏa mãn $\frac{1}{x_1} + \frac{1}{x_2} = 2$:',
 '$m = 3$', '$m = 5$', '$m = -5$', '$m = 2$', 'B',
 'Ta có $\Delta = (m - 1)^2 + 8 > 0$ với mọi $m$ và $x_1x_2 \ne 0 \Leftrightarrow m \ne 2$. Từ $\frac{x_1 + x_2}{x_1x_2} = \frac{m + 1}{m - 2} = 2 \Rightarrow m + 1 = 2m - 4 \Leftrightarrow m = 5$ (nhận).', 'published'),

('g9_v47_c07_15', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_07', 'Chương VI. HÀM SỐ $y = ax^2$ ($a \ne 0$). PHƯƠNG TRÌNH BẬC HAI MỘT ẨN', 'practice', 'hard', 'v47_CHP_KNTT_9_07_hard_07',
 'Cho parabol $(P): y = x^2$ và đường thẳng $d: y = 2x + m$. Tìm $m$ để $d$ cắt $(P)$ tại hai điểm phân biệt có hoành độ $x_1, x_2$ thỏa mãn $x_1^2 + x_2^2 = 14$:',
 '$m = -5$', '$m = 3$', '$m = 5$', '$m = 9$', 'C',
 'Phương trình hoành độ giao điểm $x^2 - 2x - m = 0$ có $\Delta'' = 1 + m > 0 \Leftrightarrow m > -1$. Ta có $x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1x_2 = 4 + 2m = 14 \Leftrightarrow m = 5$ (thỏa mãn).', 'published'),

('g9_v47_c07_16', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_07', 'Chương VI. HÀM SỐ $y = ax^2$ ($a \ne 0$). PHƯƠNG TRÌNH BẬC HAI MỘT ẨN', 'practice', 'hard', 'v47_CHP_KNTT_9_07_hard_08',
 'Theo kế hoạch, một xưởng may phải may xong $360$ bộ đồng phục trong một số ngày quy định. Thực tế mỗi ngày xưởng may vượt mức $6$ bộ nên hoàn thành sớm hơn kế hoạch $2$ ngày. Theo kế hoạch, mỗi ngày xưởng may bao nhiêu bộ đồng phục?',
 '$24$ bộ', '$36$ bộ', '$28$ bộ', '$30$ bộ', 'D',
 'Gọi số bộ may mỗi ngày theo kế hoạch là $x$ ($x > 0$). Ta có $\frac{360}{x} - \frac{360}{x + 6} = 2 \Leftrightarrow x^2 + 6x - 1080 = 0 \Leftrightarrow (x - 30)(x + 36) = 0 \Rightarrow x = 30$ bộ.', 'published'),

('g9_v47_c07_17', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_07', 'Chương VI. HÀM SỐ $y = ax^2$ ($a \ne 0$). PHƯƠNG TRÌNH BẬC HAI MỘT ẨN', 'practice', 'hard', 'v47_CHP_KNTT_9_07_hard_09',
 'Một mảnh vườn hình chữ nhật có chiều dài $20\text{ m}$ và chiều rộng $14\text{ m}$. Người ta làm một lối đi rộng $x$ ($\text{m}$) chạy xung quanh mép trong của mảnh vườn; phần đất còn lại ở chính giữa dùng để trồng hoa có diện tích $160\text{ m}^2$. Độ rộng $x$ của lối đi là:',
 '$2\text{ m}$', '$3\text{ m}$', '$4\text{ m}$', '$2\text{ m}$ hoặc $15\text{ m}$', 'A',
 'Điều kiện $0 < x < 7$. Ta có $(20 - 2x)(14 - 2x) = 160 \Leftrightarrow x^2 - 17x + 30 = 0 \Leftrightarrow x = 2$ (nhận) hoặc $x = 15$ (loại). Vậy lối đi rộng $2\text{ m}$.', 'published'),

('g9_v47_c07_18', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_07', 'Chương VI. HÀM SỐ $y = ax^2$ ($a \ne 0$). PHƯƠNG TRÌNH BẬC HAI MỘT ẨN', 'practice', 'hard', 'v47_CHP_KNTT_9_07_hard_10',
 'Một ca nô xuôi dòng từ bến $A$ đến bến $B$ dài $48\text{ km}$, rồi lập tức ngược dòng từ $B$ về $A$. Tổng thời gian cả đi lẫn về là $5$ giờ. Biết vận tốc dòng nước là $4\text{ km/h}$, vận tốc riêng của ca nô khi nước yên lặng là:',
 '$16\text{ km/h}$', '$20\text{ km/h}$', '$24\text{ km/h}$', '$18\text{ km/h}$', 'B',
 'Gọi vận tốc riêng của ca nô là $x$ ($\text{km/h},\; x > 4$). Ta có $\frac{48}{x + 4} + \frac{48}{x - 4} = 5 \Leftrightarrow 5x^2 - 96x - 80 = 0 \Leftrightarrow (x - 20)(5x + 4) = 0 \Rightarrow x = 20\text{ km/h}$.', 'published'),

('g9_v47_c07_19', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_07', 'Chương VI. HÀM SỐ $y = ax^2$ ($a \ne 0$). PHƯƠNG TRÌNH BẬC HAI MỘT ẨN', 'practice', 'hard', 'v47_CHP_KNTT_9_07_hard_11',
 'Tìm tất cả các giá trị của tham số $m$ để phương trình $x^2 - 2(m + 1)x + m^2 - 4 = 0$ có hai nghiệm dương phân biệt:',
 '$m > -1$', '$m > -\frac{5}{2}$', '$m > 2$', '$m > 2$ hoặc $m < -2$', 'C',
 'Phương trình có hai nghiệm dương phân biệt khi $\Delta'' = 2m + 5 > 0 \Leftrightarrow m > -\frac{5}{2}$, $S = 2(m + 1) > 0 \Leftrightarrow m > -1$ và $P = m^2 - 4 > 0 \Leftrightarrow m > 2$ hoặc $m < -2$. Kết hợp lại được $m > 2$.', 'published'),

('g9_v47_c07_20', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_07', 'Chương VI. HÀM SỐ $y = ax^2$ ($a \ne 0$). PHƯƠNG TRÌNH BẬC HAI MỘT ẨN', 'practice', 'hard', 'v47_CHP_KNTT_9_07_hard_12',
 'Cho phương trình $x^2 - 5x + 2 = 0$ có hai nghiệm $x_1, x_2$. Phương trình bậc hai nhận $y_1 = x_1 + 1$ và $y_2 = x_2 + 1$ làm hai nghiệm là:',
 '$y^2 - 7y + 3 = 0$', '$y^2 + 7y + 8 = 0$', '$y^2 - 6y + 8 = 0$', '$y^2 - 7y + 8 = 0$', 'D',
 'Theo Viète: $x_1 + x_2 = 5,\; x_1x_2 = 2$. Suy ra $y_1 + y_2 = (x_1 + x_2) + 2 = 7$ và $y_1y_2 = x_1x_2 + x_1 + x_2 + 1 = 8$. Vậy phương trình cần lập là $y^2 - 7y + 8 = 0$.', 'published');

-- ============================================================================
-- Chương VII. TẦN SỐ VÀ TẦN SỐ TƯƠNG ĐỐI (CHP_KNTT_9_08)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g9_v47_c08_01', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_08', 'Chương VII. TẦN SỐ VÀ TẦN SỐ TƯƠNG ĐỐI', 'practice', 'easy', 'v47_CHP_KNTT_9_08_easy_01',
 'Thống kê số lỗi chính tả trong bài kiểm tra của $10$ học sinh thu được dãy số liệu: $0;\; 1;\; 2;\; 1;\; 0;\; 3;\; 1;\; 2;\; 1;\; 0$. Tần số của giá trị $1$ là:',
 '$3$', '$4$', '$2$', '$10$', 'B',
 'Giá trị $1$ xuất hiện $4$ lần trong dãy số liệu, nên tần số của giá trị $1$ bằng $4$.', 'published'),

('g9_v47_c08_02', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_08', 'Chương VII. TẦN SỐ VÀ TẦN SỐ TƯƠNG ĐỐI', 'practice', 'easy', 'v47_CHP_KNTT_9_08_easy_02',
 'Tổng các tần số tương đối của tất cả các giá trị trong một mẫu dữ liệu luôn bằng:',
 'Cỡ mẫu $N$', '$360^\circ$', '$100\%$', '$50\%$', 'C',
 'Vì tổng các tần số bằng cỡ mẫu $N$ nên tổng các tần số tương đối $f_1 + f_2 + \dots + f_k = \frac{n_1 + \dots + n_k}{N} \cdot 100\% = 100\%$.', 'published'),

('g9_v47_c08_03', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_08', 'Chương VII. TẦN SỐ VÀ TẦN SỐ TƯƠNG ĐỐI', 'practice', 'medium', 'v47_CHP_KNTT_9_08_medium_01',
 'Trong đợt khám sức khỏe của $50$ học sinh lớp 9, có $12$ học sinh bị cận thị. Tần số tương đối của học sinh bị cận thị là:',
 '$12\%$', '$20\%$', '$76\%$', '$24\%$', 'D',
 'Tần số tương đối của học sinh bị cận thị là $f = \frac{12}{50} \cdot 100\% = 24\%$.', 'published'),

('g9_v47_c08_04', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_08', 'Chương VII. TẦN SỐ VÀ TẦN SỐ TƯƠNG ĐỐI', 'practice', 'medium', 'v47_CHP_KNTT_9_08_medium_02',
 'Trong bảng tần số ghép nhóm về thời gian hoàn thành bài thi (phút) với các nhóm $[20; 30)$, $[30; 40)$, $[40; 50)$, $[50; 60)$, độ rộng của mỗi nhóm là:',
 '$10$ phút', '$4$ phút', '$20$ phút', '$40$ phút', 'A',
 'Độ rộng của nhóm $[a; b)$ bằng $b - a$. Với mỗi nhóm trên, độ rộng là $30 - 20 = 10$ phút.', 'published'),

('g9_v47_c08_05', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_08', 'Chương VII. TẦN SỐ VÀ TẦN SỐ TƯƠNG ĐỐI', 'practice', 'medium', 'v47_CHP_KNTT_9_08_medium_03',
 'Cân nặng (đơn vị: $\text{kg}$) của các học sinh được ghép thành các nhóm $[40; 45)$, $[45; 50)$, $[50; 55)$, $[55; 60)$. Giá trị nào sau đây thuộc nhóm $[45; 50)$?',
 '$50\text{ kg}$', '$45\text{ kg}$', '$44{,}9\text{ kg}$', '$50{,}5\text{ kg}$', 'B',
 'Nhóm $[45; 50)$ gồm các giá trị $x$ thỏa mãn $45 \le x < 50$, nên $45\text{ kg}$ thuộc nhóm này còn $50\text{ kg}$ thuộc nhóm $[50; 55)$.', 'published'),

('g9_v47_c08_06', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_08', 'Chương VII. TẦN SỐ VÀ TẦN SỐ TƯƠNG ĐỐI', 'practice', 'medium', 'v47_CHP_KNTT_9_08_medium_04',
 'Khi vẽ biểu đồ hình quạt tròn biểu diễn bảng tần số tương đối, nhóm dữ liệu có tần số tương đối $25\%$ tương ứng với hình quạt có góc ở tâm bằng:',
 '$45^\circ$', '$72^\circ$', '$90^\circ$', '$108^\circ$', 'C',
 'Số đo góc ở tâm tương ứng với tần số tương đối $25\%$ là $25\% \cdot 360^\circ = 90^\circ$.', 'published'),

('g9_v47_c08_07', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_08', 'Chương VII. TẦN SỐ VÀ TẦN SỐ TƯƠNG ĐỐI', 'practice', 'medium', 'v47_CHP_KNTT_9_08_medium_05',
 'Khảo sát phương tiện đi học của $200$ học sinh khối 9, thấy nhóm đi xe đạp có tần số tương đối là $42\%$. Số học sinh đi xe đạp là:',
 '$42$ học sinh', '$80$ học sinh', '$88$ học sinh', '$84$ học sinh', 'D',
 'Số học sinh đi xe đạp là $n = 200 \cdot 42\% = 84$ học sinh.', 'published'),

('g9_v47_c08_08', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_08', 'Chương VII. TẦN SỐ VÀ TẦN SỐ TƯƠNG ĐỐI', 'practice', 'medium', 'v47_CHP_KNTT_9_08_medium_06',
 'Biểu đồ tần số dạng cột ghi nhận số sách đọc trong tháng của $40$ học sinh: $1$ quyển ($6$ học sinh), $2$ quyển ($16$ học sinh), $3$ quyển ($12$ học sinh), $4$ quyển ($6$ học sinh). Tỉ lệ học sinh đọc từ $3$ quyển sách trở lên là:',
 '$45\%$', '$30\%$', '$55\%$', '$40\%$', 'A',
 'Số học sinh đọc từ $3$ quyển trở lên là $12 + 6 = 18$ học sinh. Tỉ lệ tương ứng là $\frac{18}{40} \cdot 100\% = 45\%$.', 'published'),

('g9_v47_c08_09', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_08', 'Chương VII. TẦN SỐ VÀ TẦN SỐ TƯƠNG ĐỐI', 'practice', 'hard', 'v47_CHP_KNTT_9_08_hard_01',
 'Một bảng tần số gồm $4$ giá trị có tần số tương đối của $3$ giá trị đầu lần lượt là $15\%$, $25\%$ và $35\%$. Biết tần số của giá trị thứ tư bằng $30$, cỡ mẫu $N$ của bảng thống kê là:',
 '$100$', '$120$', '$150$', '$90$', 'B',
 'Tần số tương đối của giá trị thứ tư là $100\% - (15\% + 25\% + 35\%) = 25\%$. Do đó cỡ mẫu $N = \frac{30}{25\%} = 120$.', 'published'),

('g9_v47_c08_10', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_08', 'Chương VII. TẦN SỐ VÀ TẦN SỐ TƯƠNG ĐỐI', 'practice', 'hard', 'v47_CHP_KNTT_9_08_hard_02',
 'Bảng tần số ghép nhóm về điểm thi Toán của $60$ học sinh gồm $4$ nhóm: $[5; 6)$ có $9$ học sinh, $[6; 7)$ có tần số tương đối $30\%$, $[7; 8)$ có $21$ học sinh, còn lại thuộc nhóm $[8; 10)$. Tần số tương đối của nhóm $[8; 10)$ là:',
 '$15\%$', '$25\%$', '$20\%$', '$12\%$', 'C',
 'Nhóm $[6; 7)$ có $60 \cdot 30\% = 18$ học sinh. Nhóm $[8; 10)$ có $60 - (9 + 18 + 21) = 12$ học sinh, ứng với tần số tương đối $\frac{12}{60} \cdot 100\% = 20\%$.', 'published'),

('g9_v47_c08_11', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_08', 'Chương VII. TẦN SỐ VÀ TẦN SỐ TƯƠNG ĐỐI', 'practice', 'hard', 'v47_CHP_KNTT_9_08_hard_03',
 'Trên biểu đồ hình quạt tròn biểu diễn kết quả khảo sát $180$ người về loại trái cây yêu thích, góc ở tâm của nhóm chọn Cam là $140^\circ$ và nhóm chọn Táo là $80^\circ$. Số người chọn Cam nhiều hơn số người chọn Táo là:',
 '$60$ người', '$40$ người', '$20$ người', '$30$ người', 'D',
 'Hiệu số đo hai góc ở tâm là $140^\circ - 80^\circ = 60^\circ$. Số người chọn Cam nhiều hơn Táo là $180 \cdot \frac{60^\circ}{360^\circ} = 30$ người.', 'published'),

('g9_v47_c08_12', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_08', 'Chương VII. TẦN SỐ VÀ TẦN SỐ TƯƠNG ĐỐI', 'practice', 'hard', 'v47_CHP_KNTT_9_08_hard_04',
 'Một biểu đồ hình quạt tròn biểu diễn kết quả xếp loại rèn luyện của học sinh khối 9. Biết hình quạt biểu diễn loại Khá có góc ở tâm bằng $126^\circ$ và ứng với $63$ học sinh. Tổng số học sinh khối 9 được khảo sát là:',
 '$180$ học sinh', '$150$ học sinh', '$200$ học sinh', '$160$ học sinh', 'A',
 'Tần số tương đối của loại Khá là $\frac{126^\circ}{360^\circ} = \frac{7}{20} = 35\%$. Tổng số học sinh là $N = \frac{63}{35\%} = 180$ học sinh.', 'published'),

('g9_v47_c08_13', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_08', 'Chương VII. TẦN SỐ VÀ TẦN SỐ TƯƠNG ĐỐI', 'practice', 'hard', 'v47_CHP_KNTT_9_08_hard_05',
 'Kiểm tra chiều dài (đơn vị: $\text{mm}$) của $80$ chi tiết máy thu được bảng ghép nhóm: $[48; 49)$ có $6$ chi tiết; $[49; 50)$ có $28$ chi tiết; $[50; 51)$ có $36$ chi tiết; $[51; 52)$ có $10$ chi tiết. Một chi tiết đạt chuẩn nếu chiều dài thuộc $[49; 51)$ ($\text{mm}$). Tỉ lệ chi tiết máy đạt chuẩn là:',
 '$75\%$', '$80\%$', '$85\%$', '$64\%$', 'B',
 'Số chi tiết đạt chuẩn thuộc hai nhóm $[49; 50)$ và $[50; 51)$ là $28 + 36 = 64$. Tỉ lệ đạt chuẩn là $\frac{64}{80} \cdot 100\% = 80\%$.', 'published'),

('g9_v47_c08_14', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_08', 'Chương VII. TẦN SỐ VÀ TẦN SỐ TƯƠNG ĐỐI', 'practice', 'hard', 'v47_CHP_KNTT_9_08_hard_06',
 'Một lớp có $40$ học sinh, trong đó nhóm điểm Toán $[8; 10)$ có tần số tương đối là $25\%$. Sau khi có thêm $10$ học sinh mới chuyển vào lớp (trong đó $5$ học sinh đạt điểm thuộc nhóm $[8; 10)$), tần số tương đối mới của nhóm $[8; 10)$ là:',
 '$37{,}5\%$', '$25\%$', '$30\%$', '$35\%$', 'C',
 'Ban đầu nhóm $[8; 10)$ có $40 \cdot 25\% = 10$ học sinh. Sau khi thêm, nhóm này có $15$ học sinh trên tổng số $50$ học sinh, nên tần số tương đối mới là $\frac{15}{50} \cdot 100\% = 30\%$.', 'published'),

('g9_v47_c08_15', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_08', 'Chương VII. TẦN SỐ VÀ TẦN SỐ TƯƠNG ĐỐI', 'practice', 'hard', 'v47_CHP_KNTT_9_08_hard_07',
 'Trong bảng tần số gồm $4$ nhóm $A, B, C, D$ của $100$ sản phẩm, biết nhóm $A$ có $22$ sản phẩm, nhóm $B$ có $18$ sản phẩm và tần số của nhóm $C$ gấp $2$ lần tần số của nhóm $D$. Tần số tương đối của nhóm $C$ là:',
 '$20\%$', '$30\%$', '$45\%$', '$40\%$', 'D',
 'Tổng tần số hai nhóm $C$ và $D$ là $100 - (22 + 18) = 60$. Vì $n_C = 2n_D$ nên $n_D = 20,\; n_C = 40$, suy ra tần số tương đối của nhóm $C$ là $\frac{40}{100} \cdot 100\% = 40\%$.', 'published'),

('g9_v47_c08_16', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_08', 'Chương VII. TẦN SỐ VÀ TẦN SỐ TƯƠNG ĐỐI', 'practice', 'hard', 'v47_CHP_KNTT_9_08_hard_08',
 'Trong bảng tần số tương đối ghép nhóm về thời gian chạy $100\text{ m}$ (giây) của $50$ học sinh: $[12; 14)$ chiếm $16\%$, $[14; 16)$ chiếm $44\%$, $[16; 18)$ chiếm $28\%$, $[18; 20)$ chiếm $12\%$. Biết học sinh chạy dưới $16$ giây được xếp loại Tốt, số học sinh đạt loại Tốt là:',
 '$30$ học sinh', '$22$ học sinh', '$28$ học sinh', '$32$ học sinh', 'A',
 'Tần số tương đối của học sinh chạy dưới $16$ giây là $16\% + 44\% = 60\%$. Số học sinh đạt loại Tốt là $50 \cdot 60\% = 30$ học sinh.', 'published'),

('g9_v47_c08_17', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_08', 'Chương VII. TẦN SỐ VÀ TẦN SỐ TƯƠNG ĐỐI', 'practice', 'hard', 'v47_CHP_KNTT_9_08_hard_09',
 'Khi thống kê thời gian tự học của $25$ học sinh, một bạn lập bảng tần số tương đối với $4$ nhóm lần lượt là $20\%$, $32\%$, $35\%$ và $13\%$. Nhận xét nào sau đây **đúng**?',
 'Bảng hoàn toàn hợp lệ vì tổng các tần số tương đối bằng $100\%$.', 'Bảng có lỗi tính toán vì với $N = 25$, tần số ứng với $35\%$ không phải số nguyên.', 'Chỉ cần sửa $13\%$ thành $12\%$ thì bảng sẽ hợp lệ.', 'Tổng số học sinh được thống kê thực tế phải là $100$.', 'B',
 'Với cỡ mẫu $N = 25$, tần số ứng với $35\%$ là $25 \cdot 35\% = 8{,}75$ (không nguyên) nên bảng đã bị tính sai dù tổng vẫn bằng $100\%$.', 'published'),

('g9_v47_c08_18', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_08', 'Chương VII. TẦN SỐ VÀ TẦN SỐ TƯƠNG ĐỐI', 'practice', 'hard', 'v47_CHP_KNTT_9_08_hard_10',
 'Lớp 9A có $40$ học sinh, trong đó $14$ bạn đạt điểm Giỏi Toán. Lớp 9B có $45$ học sinh, trong đó $18$ bạn đạt điểm Giỏi Toán. Tần số tương đối học sinh đạt điểm Giỏi Toán của lớp 9B cao hơn lớp 9A bao nhiêu phần trăm?',
 '$4\%$', '$10\%$', '$5\%$', '$8\%$', 'C',
 'Tần số tương đối ở lớp 9A là $\frac{14}{40} \cdot 100\% = 35\%$, ở lớp 9B là $\frac{18}{45} \cdot 100\% = 40\%$. Vậy lớp 9B cao hơn lớp 9A là $40\% - 35\% = 5\%$.', 'published'),

('g9_v47_c08_19', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_08', 'Chương VII. TẦN SỐ VÀ TẦN SỐ TƯƠNG ĐỐI', 'practice', 'hard', 'v47_CHP_KNTT_9_08_hard_11',
 'Khảo sát mức tiêu thụ điện ($\text{kWh}$) của một khu dân cư, nhóm $[100; 200)$ có $36$ hộ và được biểu diễn trên biểu đồ hình quạt tròn với góc ở tâm $72^\circ$. Biết nhóm $[200; 300)$ có tần số tương đối là $45\%$, số hộ thuộc nhóm $[200; 300)$ là:',
 '$72$ hộ', '$90$ hộ', '$64$ hộ', '$81$ hộ', 'D',
 'Tần số tương đối nhóm $[100; 200)$ là $\frac{72^\circ}{360^\circ} = 20\%$, suy ra cỡ mẫu $N = \frac{36}{20\%} = 180$ hộ. Số hộ nhóm $[200; 300)$ là $180 \cdot 45\% = 81$ hộ.', 'published'),

('g9_v47_c08_20', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_08', 'Chương VII. TẦN SỐ VÀ TẦN SỐ TƯƠNG ĐỐI', 'practice', 'hard', 'v47_CHP_KNTT_9_08_hard_12',
 'Cho dãy số liệu về chiều cao ($\text{cm}$) của $16$ cây giống: $18;\; 21;\; 25;\; 19;\; 24;\; 20;\; 27;\; 22;\; 17;\; 25;\; 23;\; 29;\; 20;\; 24;\; 26;\; 21$. Nếu ghép thành các nhóm $[15; 20)$, $[20; 25)$, $[25; 30)$, tần số tương đối của nhóm $[20; 25)$ là:',
 '$50\%$', '$62{,}5\%$', '$43{,}75\%$', '$37{,}5\%$', 'A',
 'Các giá trị thuộc $[20; 25)$ ($20 \le x < 25$) là $21;\; 24;\; 20;\; 22;\; 23;\; 20;\; 24;\; 21$ (gồm $8$ giá trị; lưu ý $25$ thuộc nhóm $[25; 30)$). Vậy tần số tương đối là $\frac{8}{16} \cdot 100\% = 50\%$.', 'published');

-- ============================================================================
-- Chương VIII. XÁC SUẤT CỦA BIẾN CỐ TRONG MỘT SỐ MÔ HÌNH XÁC SUẤT ĐƠN GIẢN (CHP_KNTT_9_09)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g9_v47_c09_01', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_09', 'Chương VIII. XÁC SUẤT CỦA BIẾN CỐ TRONG MỘT SỐ MÔ HÌNH XÁC SUẤT ĐƠN GIẢN', 'practice', 'easy', 'v47_CHP_KNTT_9_09_easy_01',
 'Tung một đồng xu cân đối và đồng chất $2$ lần liên tiếp (mỗi lần có thể ra mặt sấp $S$ hoặc mặt ngửa $N$). Số phần tử của không gian mẫu $n(\Omega)$ là:',
 '$2$', '$3$', '$4$', '$6$', 'C',
 'Không gian mẫu là $\Omega = \{SS;\; SN;\; NS;\; NN\}$, gồm $4$ kết quả đồng khả năng, nên $n(\Omega) = 4$.', 'published'),

('g9_v47_c09_02', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_09', 'Chương VIII. XÁC SUẤT CỦA BIẾN CỐ TRONG MỘT SỐ MÔ HÌNH XÁC SUẤT ĐƠN GIẢN', 'practice', 'easy', 'v47_CHP_KNTT_9_09_easy_02',
 'Gieo đồng thời hai con xúc xắc cân đối và đồng chất. Số phần tử của không gian mẫu $n(\Omega)$ bằng:',
 '$12$', '$18$', '$24$', '$36$', 'D',
 'Mỗi con xúc xắc có $6$ mặt đồng khả năng nên số cặp kết quả $(a; b)$ của không gian mẫu là $6 \cdot 6 = 36$.', 'published'),

('g9_v47_c09_03', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_09', 'Chương VIII. XÁC SUẤT CỦA BIẾN CỐ TRONG MỘT SỐ MÔ HÌNH XÁC SUẤT ĐƠN GIẢN', 'practice', 'medium', 'v47_CHP_KNTT_9_09_medium_01',
 'Tung một đồng xu cân đối và đồng chất $2$ lần liên tiếp. Xác suất của biến cố “Có ít nhất một lần xuất hiện mặt ngửa” là:',
 '$\frac{3}{4}$', '$\frac{1}{2}$', '$\frac{1}{4}$', '$\frac{2}{3}$', 'A',
 'Không gian mẫu $\Omega = \{SS;\; SN;\; NS;\; NN\}$ có $4$ kết quả. Có $3$ kết quả thuận lợi là $SN, NS, NN$, nên $P = \frac{3}{4}$.', 'published'),

('g9_v47_c09_04', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_09', 'Chương VIII. XÁC SUẤT CỦA BIẾN CỐ TRONG MỘT SỐ MÔ HÌNH XÁC SUẤT ĐƠN GIẢN', 'practice', 'medium', 'v47_CHP_KNTT_9_09_medium_02',
 'Gieo đồng thời hai con xúc xắc cân đối và đồng chất. Xác suất của biến cố “Số chấm xuất hiện trên hai con xúc xắc bằng nhau” là:',
 '$\frac{1}{12}$', '$\frac{1}{6}$', '$\frac{1}{36}$', '$\frac{1}{3}$', 'B',
 'Có $6$ kết quả thuận lợi là $(1;1), (2;2), (3;3), (4;4), (5;5), (6;6)$ trong tổng số $36$ kết quả đồng khả năng. Xác suất là $\frac{6}{36} = \frac{1}{6}$.', 'published'),

('g9_v47_c09_05', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_09', 'Chương VIII. XÁC SUẤT CỦA BIẾN CỐ TRONG MỘT SỐ MÔ HÌNH XÁC SUẤT ĐƠN GIẢN', 'practice', 'medium', 'v47_CHP_KNTT_9_09_medium_03',
 'Một đĩa tròn được chia thành $4$ hình quạt bằng nhau, ghi các số $1, 2, 3, 4$. Quay đĩa $2$ lần liên tiếp và ghi lại cặp số mà kim chỉ vào (giả sử kim không dừng trên vạch chia). Xác suất để tổng hai số quay được bằng $5$ là:',
 '$\frac{1}{8}$', '$\frac{3}{16}$', '$\frac{1}{4}$', '$\frac{5}{16}$', 'C',
 'Không gian mẫu có $4 \cdot 4 = 16$ cặp số. Có $4$ cặp có tổng bằng $5$ là $(1;4), (2;3), (3;2), (4;1)$, nên xác suất là $\frac{4}{16} = \frac{1}{4}$.', 'published'),

('g9_v47_c09_06', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_09', 'Chương VIII. XÁC SUẤT CỦA BIẾN CỐ TRONG MỘT SỐ MÔ HÌNH XÁC SUẤT ĐƠN GIẢN', 'practice', 'medium', 'v47_CHP_KNTT_9_09_medium_04',
 'Một hộp đựng $5$ tấm thẻ cùng loại đánh số từ $1$ đến $5$. Rút ngẫu nhiên $1$ thẻ, ghi lại số rồi trả thẻ vào hộp, sau đó rút tiếp $1$ thẻ nữa. Số phần tử của không gian mẫu là:',
 '$10$', '$15$', '$20$', '$25$', 'D',
 'Do rút có hoàn lại nên mỗi lần rút có $5$ khả năng; số cặp kết quả theo thứ tự là $5 \cdot 5 = 25$.', 'published'),

('g9_v47_c09_07', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_09', 'Chương VIII. XÁC SUẤT CỦA BIẾN CỐ TRONG MỘT SỐ MÔ HÌNH XÁC SUẤT ĐƠN GIẢN', 'practice', 'medium', 'v47_CHP_KNTT_9_09_medium_05',
 'Một túi đựng $4$ quả bóng cùng kích thước đánh số $1, 2, 3, 4$. Lấy ngẫu nhiên đồng thời $2$ quả bóng từ túi. Xác suất để tổng hai số ghi trên hai quả bóng bằng $5$ là:',
 '$\frac{1}{3}$', '$\frac{1}{6}$', '$\frac{1}{2}$', '$\frac{1}{4}$', 'A',
 'Không gian mẫu gồm $6$ cặp: $\{1;2\}, \{1;3\}, \{1;4\}, \{2;3\}, \{2;4\}, \{3;4\}$. Có $2$ cặp có tổng bằng $5$ là $\{1;4\}$ và $\{2;3\}$, nên $P = \frac{2}{6} = \frac{1}{3}$.', 'published'),

('g9_v47_c09_08', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_09', 'Chương VIII. XÁC SUẤT CỦA BIẾN CỐ TRONG MỘT SỐ MÔ HÌNH XÁC SUẤT ĐƠN GIẢN', 'practice', 'medium', 'v47_CHP_KNTT_9_09_medium_06',
 'Một quán ăn phục vụ $3$ món chính (phở, bún, cơm) và $4$ loại đồ uống (trà đá, nước cam, sữa đậu nành, cà phê). Một khách hàng chọn ngẫu nhiên $1$ món chính và $1$ đồ uống. Xác suất để khách chọn đúng phở và nước cam là:',
 '$\frac{1}{7}$', '$\frac{1}{12}$', '$\frac{2}{7}$', '$\frac{1}{6}$', 'B',
 'Số cách chọn $1$ món chính và $1$ đồ uống là $3 \cdot 4 = 12$ kết quả đồng khả năng. Chỉ có $1$ kết quả thuận lợi nên xác suất là $\frac{1}{12}$.', 'published'),

('g9_v47_c09_09', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_09', 'Chương VIII. XÁC SUẤT CỦA BIẾN CỐ TRONG MỘT SỐ MÔ HÌNH XÁC SUẤT ĐƠN GIẢN', 'practice', 'hard', 'v47_CHP_KNTT_9_09_hard_01',
 'Gieo đồng thời hai con xúc xắc cân đối và đồng chất. Xác suất của biến cố “Tổng số chấm trên hai con xúc xắc là một số nguyên tố” là:',
 '$\frac{1}{3}$', '$\frac{13}{36}$', '$\frac{5}{12}$', '$\frac{1}{2}$', 'C',
 'Các tổng là số nguyên tố gồm: $2$ ($1$ cặp), $3$ ($2$ cặp), $5$ ($4$ cặp), $7$ ($6$ cặp), $11$ ($2$ cặp), tổng cộng $15$ cặp. Xác suất là $\frac{15}{36} = \frac{5}{12}$.', 'published'),

('g9_v47_c09_10', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_09', 'Chương VIII. XÁC SUẤT CỦA BIẾN CỐ TRONG MỘT SỐ MÔ HÌNH XÁC SUẤT ĐƠN GIẢN', 'practice', 'hard', 'v47_CHP_KNTT_9_09_hard_02',
 'Gieo đồng thời hai con xúc xắc cân đối và đồng chất. Xác suất của biến cố “Tổng số chấm trên hai con xúc xắc chia hết cho $4$” là:',
 '$\frac{1}{6}$', '$\frac{2}{9}$', '$\frac{5}{18}$', '$\frac{1}{4}$', 'D',
 'Tổng hai mặt chia hết cho $4$ khi tổng bằng $4$ ($3$ cặp), $8$ ($5$ cặp) hoặc $12$ ($1$ cặp), gồm $9$ kết quả thuận lợi. Xác suất là $\frac{9}{36} = \frac{1}{4}$.', 'published'),

('g9_v47_c09_11', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_09', 'Chương VIII. XÁC SUẤT CỦA BIẾN CỐ TRONG MỘT SỐ MÔ HÌNH XÁC SUẤT ĐƠN GIẢN', 'practice', 'hard', 'v47_CHP_KNTT_9_09_hard_03',
 'Một hộp chứa $3$ viên bi đỏ và $2$ viên bi xanh có cùng kích thước và khối lượng. Lấy ngẫu nhiên đồng thời $2$ viên bi từ hộp. Xác suất để lấy được $2$ viên bi cùng màu là:',
 '$\frac{2}{5}$', '$\frac{3}{5}$', '$\frac{3}{10}$', '$\frac{1}{2}$', 'A',
 'Đánh số $Đ_1, Đ_2, Đ_3, X_1, X_2$. Có $10$ cặp $2$ viên bi có thể lấy; trong đó $3$ cặp đỏ và $1$ cặp xanh (tổng $4$ cặp cùng màu). Xác suất là $\frac{4}{10} = \frac{2}{5}$.', 'published'),

('g9_v47_c09_12', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_09', 'Chương VIII. XÁC SUẤT CỦA BIẾN CỐ TRONG MỘT SỐ MÔ HÌNH XÁC SUẤT ĐƠN GIẢN', 'practice', 'hard', 'v47_CHP_KNTT_9_09_hard_04',
 'Một hộp có $3$ viên bi trắng và $2$ viên bi đen giống hệt nhau. Lấy ngẫu nhiên $1$ viên bi, xem màu rồi bỏ lại vào hộp, sau đó lấy tiếp $1$ viên bi nữa. Xác suất để hai viên bi lấy ra khác màu là:',
 '$\frac{6}{25}$', '$\frac{12}{25}$', '$\frac{3}{5}$', '$\frac{13}{25}$', 'B',
 'Không gian mẫu có $5 \cdot 5 = 25$ kết quả. Số kết quả khác màu gồm $3 \cdot 2 = 6$ cặp (trắng, đen) và $2 \cdot 3 = 6$ cặp (đen, trắng), tổng $12$ kết quả. Xác suất là $\frac{12}{25}$.', 'published'),

('g9_v47_c09_13', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_09', 'Chương VIII. XÁC SUẤT CỦA BIẾN CỐ TRONG MỘT SỐ MÔ HÌNH XÁC SUẤT ĐƠN GIẢN', 'practice', 'hard', 'v47_CHP_KNTT_9_09_hard_05',
 'Từ tập hợp các chữ số $\{1; 2; 3; 4; 5\}$, viết ngẫu nhiên một số tự nhiên có $2$ chữ số khác nhau. Xác suất để số được viết là số chẵn là:',
 '$\frac{1}{2}$', '$\frac{3}{5}$', '$\frac{2}{5}$', '$\frac{8}{25}$', 'C',
 'Số các số tự nhiên có $2$ chữ số khác nhau lập được là $5 \cdot 4 = 20$. Số chẵn có tận cùng là $2$ hoặc $4$ gồm $2 \cdot 4 = 8$ số. Xác suất là $\frac{8}{20} = \frac{2}{5}$.', 'published'),

('g9_v47_c09_14', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_09', 'Chương VIII. XÁC SUẤT CỦA BIẾN CỐ TRONG MỘT SỐ MÔ HÌNH XÁC SUẤT ĐƠN GIẢN', 'practice', 'hard', 'v47_CHP_KNTT_9_09_hard_06',
 'Từ $4$ tấm thẻ ghi các chữ số $1, 2, 3, 5$, rút lần lượt $2$ thẻ (không hoàn lại) rồi ghép theo thứ tự rút để tạo thành một số tự nhiên có $2$ chữ số. Xác suất để số tạo thành chia hết cho $3$ là:',
 '$\frac{1}{6}$', '$\frac{1}{4}$', '$\frac{1}{2}$', '$\frac{1}{3}$', 'D',
 'Có $4 \cdot 3 = 12$ số tạo thành. Các số chia hết cho $3$ (tổng chữ số chia hết cho $3$) là $12, 21, 15, 51$ (gồm $4$ số). Xác suất là $\frac{4}{12} = \frac{1}{3}$.', 'published'),

('g9_v47_c09_15', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_09', 'Chương VIII. XÁC SUẤT CỦA BIẾN CỐ TRONG MỘT SỐ MÔ HÌNH XÁC SUẤT ĐƠN GIẢN', 'practice', 'hard', 'v47_CHP_KNTT_9_09_hard_07',
 'Gieo đồng thời hai con xúc xắc cân đối và đồng chất. Xác suất của biến cố “Hiệu số chấm giữa hai con xúc xắc bằng $2$” (tức $|a - b| = 2$) là:',
 '$\frac{2}{9}$', '$\frac{1}{9}$', '$\frac{1}{6}$', '$\frac{5}{18}$', 'A',
 'Các cặp thỏa mãn $|a - b| = 2$ là $(1;3), (2;4), (3;5), (4;6)$ và $4$ cặp đảo ngược $(3;1), (4;2), (5;3), (6;4)$, gồm $8$ kết quả. Xác suất là $\frac{8}{36} = \frac{2}{9}$.', 'published'),

('g9_v47_c09_16', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_09', 'Chương VIII. XÁC SUẤT CỦA BIẾN CỐ TRONG MỘT SỐ MÔ HÌNH XÁC SUẤT ĐƠN GIẢN', 'practice', 'hard', 'v47_CHP_KNTT_9_09_hard_08',
 'Tung một đồng xu cân đối và đồng chất $3$ lần liên tiếp. Xác suất để có **ít nhất một lần** xuất hiện mặt sấp là:',
 '$\frac{3}{4}$', '$\frac{7}{8}$', '$\frac{5}{8}$', '$\frac{1}{8}$', 'B',
 'Không gian mẫu có $2 \cdot 2 \cdot 2 = 8$ kết quả. Duy nhất $1$ kết quả không có mặt sấp là $NNN$, nên có $8 - 1 = 7$ kết quả thuận lợi. Xác suất là $\frac{7}{8}$.', 'published'),

('g9_v47_c09_17', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_09', 'Chương VIII. XÁC SUẤT CỦA BIẾN CỐ TRONG MỘT SỐ MÔ HÌNH XÁC SUẤT ĐƠN GIẢN', 'practice', 'hard', 'v47_CHP_KNTT_9_09_hard_09',
 'Một đĩa tròn chia thành $5$ hình quạt bằng nhau ghi các số $1, 2, 3, 4, 5$. Quay đĩa $2$ lần liên tiếp. Xác suất để tích hai số quay được là một số chẵn là:',
 '$\frac{9}{25}$', '$\frac{12}{25}$', '$\frac{16}{25}$', '$\frac{3}{5}$', 'C',
 'Không gian mẫu có $5 \cdot 5 = 25$ kết quả. Tích là số lẻ khi cả $2$ lần đều ra số lẻ ($3 \cdot 3 = 9$ kết quả), nên có $25 - 9 = 16$ kết quả cho tích chẵn. Xác suất là $\frac{16}{25}$.', 'published'),

('g9_v47_c09_18', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_09', 'Chương VIII. XÁC SUẤT CỦA BIẾN CỐ TRONG MỘT SỐ MÔ HÌNH XÁC SUẤT ĐƠN GIẢN', 'practice', 'hard', 'v47_CHP_KNTT_9_09_hard_10',
 'Trong một câu lạc bộ có $4$ bạn An, Bình, Chi, Dũng. Chọn ngẫu nhiên đồng thời $2$ bạn đi dự hội thảo. Xác suất để bạn An được chọn là:',
 '$\frac{1}{4}$', '$\frac{1}{3}$', '$\frac{2}{3}$', '$\frac{1}{2}$', 'D',
 'Có $6$ cặp $2$ bạn có thể chọn là $\{A;B\}, \{A;C\}, \{A;D\}, \{B;C\}, \{B;D\}, \{C;D\}$. Trong đó có $3$ cặp chứa bạn An, nên xác suất là $\frac{3}{6} = \frac{1}{2}$.', 'published'),

('g9_v47_c09_19', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_09', 'Chương VIII. XÁC SUẤT CỦA BIẾN CỐ TRONG MỘT SỐ MÔ HÌNH XÁC SUẤT ĐƠN GIẢN', 'practice', 'hard', 'v47_CHP_KNTT_9_09_hard_11',
 'Một hộp chứa $4$ viên bi đỏ và $x$ viên bi xanh có cùng kích thước ($x$ là số nguyên dương). Rút ngẫu nhiên $1$ viên bi từ hộp, biết xác suất rút được viên bi xanh bằng $\frac{3}{5}$. Giá trị của $x$ là:',
 '$6$', '$5$', '$8$', '$10$', 'A',
 'Xác suất rút được bi xanh là $\frac{x}{x + 4} = \frac{3}{5} \Leftrightarrow 5x = 3x + 12 \Leftrightarrow 2x = 12 \Leftrightarrow x = 6$.', 'published'),

('g9_v47_c09_20', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_09', 'Chương VIII. XÁC SUẤT CỦA BIẾN CỐ TRONG MỘT SỐ MÔ HÌNH XÁC SUẤT ĐƠN GIẢN', 'practice', 'hard', 'v47_CHP_KNTT_9_09_hard_12',
 'Gieo đồng thời hai con xúc xắc cân đối và đồng chất. Xác suất của biến cố “Có ít nhất một con xúc xắc xuất hiện mặt $6$ chấm” là:',
 '$\frac{1}{3}$', '$\frac{11}{36}$', '$\frac{1}{6}$', '$\frac{5}{18}$', 'B',
 'Số kết quả không có mặt $6$ chấm nào là $5 \cdot 5 = 25$. Số kết quả có ít nhất một mặt $6$ chấm là $36 - 25 = 11$, nên xác suất là $\frac{11}{36}$.', 'published');

-- ============================================================================
-- Chương IX. ĐƯỜNG TRÒN NGOẠI TIẾP VÀ ĐƯỜNG TRÒN NỘI TIẾP (CHP_KNTT_9_10)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g9_v47_c10_01', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_10', 'Chương IX. ĐƯỜNG TRÒN NGOẠI TIẾP VÀ ĐƯỜNG TRÒN NỘI TIẾP', 'practice', 'easy', 'v47_CHP_KNTT_9_10_easy_01',
 'Tâm đường tròn nội tiếp của một tam giác là giao điểm của ba đường nào trong tam giác đó?',
 'Ba đường phân giác trong', 'Ba đường trung trực', 'Ba đường trung tuyến', 'Ba đường cao', 'A',
 'Tâm đường tròn nội tiếp tam giác cách đều ba cạnh nên là giao điểm của ba đường phân giác trong (còn giao điểm ba đường trung trực là tâm đường tròn ngoại tiếp).', 'published'),

('g9_v47_c10_02', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_10', 'Chương IX. ĐƯỜNG TRÒN NGOẠI TIẾP VÀ ĐƯỜNG TRÒN NỘI TIẾP', 'practice', 'easy', 'v47_CHP_KNTT_9_10_easy_02',
 'Trong các loại tứ giác sau đây, tứ giác nào **luôn** nội tiếp được trong một đường tròn?',
 'Hình bình hành', 'Hình thang cân', 'Hình thoi', 'Hình thang vuông', 'B',
 'Hình thang cân có hai góc đối bù nhau (tổng bằng $180^\circ$) nên luôn nội tiếp được đường tròn; hình bình hành và hình thoi nói chung không có tính chất này.', 'published'),

('g9_v47_c10_03', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_10', 'Chương IX. ĐƯỜNG TRÒN NGOẠI TIẾP VÀ ĐƯỜNG TRÒN NỘI TIẾP', 'practice', 'medium', 'v47_CHP_KNTT_9_10_medium_01',
 'Khẳng định nào sau đây là **sai**?',
 'Mọi hình chữ nhật đều nội tiếp được một đường tròn.', 'Tâm đường tròn ngoại tiếp tam giác vuông là trung điểm của cạnh huyền.', 'Mọi hình thoi đều nội tiếp được một đường tròn.', 'Trong một tứ giác nội tiếp, tổng số đo hai góc đối diện bằng $180^\circ$.', 'C',
 'Hình thoi có hai góc đối bằng nhau nên chỉ nội tiếp được đường tròn khi hai góc đối đó đều bằng $90^\circ$ (tức là hình vuông).', 'published'),

('g9_v47_c10_04', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_10', 'Chương IX. ĐƯỜNG TRÒN NGOẠI TIẾP VÀ ĐƯỜNG TRÒN NỘI TIẾP', 'practice', 'medium', 'v47_CHP_KNTT_9_10_medium_02',
 'Cho tam giác $ABC$ vuông tại $A$ có $AB = 5\text{ cm}$ và $AC = 12\text{ cm}$. Bán kính đường tròn ngoại tiếp tam giác $ABC$ bằng:',
 '$13\text{ cm}$', '$6\text{ cm}$', '$8{,}5\text{ cm}$', '$6{,}5\text{ cm}$', 'D',
 'Cạnh huyền $BC = \sqrt{AB^2 + AC^2} = \sqrt{5^2 + 12^2} = 13\text{ cm}$. Bán kính đường tròn ngoại tiếp tam giác vuông là $R = \frac{BC}{2} = 6{,}5\text{ cm}$.', 'published'),

('g9_v47_c10_05', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_10', 'Chương IX. ĐƯỜNG TRÒN NGOẠI TIẾP VÀ ĐƯỜNG TRÒN NỘI TIẾP', 'practice', 'medium', 'v47_CHP_KNTT_9_10_medium_03',
 'Cho tứ giác $ABCD$ nội tiếp đường tròn $(O)$ có $\widehat{B} = 75^\circ$. Số đo góc ngoài tại đỉnh $D$ của tứ giác $ABCD$ bằng:',
 '$75^\circ$', '$105^\circ$', '$150^\circ$', '$90^\circ$', 'A',
 'Trong tứ giác nội tiếp, góc ngoài tại một đỉnh bằng góc trong tại đỉnh đối diện nên góc ngoài tại đỉnh $D$ bằng $\widehat{B} = 75^\circ$.', 'published'),

('g9_v47_c10_06', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_10', 'Chương IX. ĐƯỜNG TRÒN NGOẠI TIẾP VÀ ĐƯỜNG TRÒN NỘI TIẾP', 'practice', 'medium', 'v47_CHP_KNTT_9_10_medium_04',
 'Cho tam giác đều $ABC$ có độ dài cạnh bằng $9\text{ cm}$. Bán kính đường tròn nội tiếp tam giác $ABC$ bằng:',
 '$3\sqrt{3}\text{ cm}$', '$\frac{3\sqrt{3}}{2}\text{ cm}$', '$\frac{9\sqrt{3}}{2}\text{ cm}$', '$3\text{ cm}$', 'B',
 'Bán kính đường tròn nội tiếp tam giác đều cạnh $a$ là $r = \frac{a\sqrt{3}}{6} = \frac{9\sqrt{3}}{6} = \frac{3\sqrt{3}}{2}\text{ cm}$.', 'published'),

('g9_v47_c10_07', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_10', 'Chương IX. ĐƯỜNG TRÒN NGOẠI TIẾP VÀ ĐƯỜNG TRÒN NỘI TIẾP', 'practice', 'medium', 'v47_CHP_KNTT_9_10_medium_05',
 'Một chiếc khay trang trí hình lục giác đều được đặt nội tiếp trong một khung tròn bán kính $R = 12\text{ cm}$ (sáu đỉnh của khay chạm vào vành khung tròn). Chu vi của chiếc khay hình lục giác đều đó là:',
 '$36\text{ cm}$', '$60\text{ cm}$', '$72\text{ cm}$', '$72\sqrt{3}\text{ cm}$', 'C',
 'Lục giác đều nội tiếp đường tròn bán kính $R$ có độ dài mỗi cạnh bằng $R = 12\text{ cm}$. Vậy chu vi chiếc khay là $6 \cdot 12 = 72\text{ cm}$.', 'published'),

('g9_v47_c10_08', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_10', 'Chương IX. ĐƯỜNG TRÒN NGOẠI TIẾP VÀ ĐƯỜNG TRÒN NỘI TIẾP', 'practice', 'medium', 'v47_CHP_KNTT_9_10_medium_06',
 'Phép quay thuận chiều tâm $O$ (tâm đường tròn ngoại tiếp ngũ giác đều $ABCDE$) biến ngũ giác đều thành chính nó có góc quay dương nhỏ nhất bằng:',
 '$60^\circ$', '$108^\circ$', '$45^\circ$', '$72^\circ$', 'D',
 'Góc quay dương nhỏ nhất giữ nguyên đa giác đều $n$ cạnh là $\frac{360^\circ}{n}$. Với ngũ giác đều ($n = 5$), góc quay đó là $\frac{360^\circ}{5} = 72^\circ$.', 'published'),

('g9_v47_c10_09', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_10', 'Chương IX. ĐƯỜNG TRÒN NGOẠI TIẾP VÀ ĐƯỜNG TRÒN NỘI TIẾP', 'practice', 'hard', 'v47_CHP_KNTT_9_10_hard_01',
 'Cho tam giác $ABC$ vuông tại $A$ có $AB = 9\text{ cm}$ và $AC = 12\text{ cm}$. Tổng bán kính đường tròn ngoại tiếp $R$ và bán kính đường tròn nội tiếp $r$ của tam giác $ABC$ bằng:',
 '$9\text{ cm}$', '$10{,}5\text{ cm}$', '$12\text{ cm}$', '$15\text{ cm}$', 'B',
 'Ta có $BC = \sqrt{9^2 + 12^2} = 15\text{ cm}$, nên $R = \frac{15}{2} = 7{,}5\text{ cm}$ và $r = \frac{9 + 12 - 15}{2} = 3\text{ cm}$. Tổng $R + r = 10{,}5\text{ cm}$ (mẹo: $R + r = \frac{AB + AC}{2}$).', 'published'),

('g9_v47_c10_10', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_10', 'Chương IX. ĐƯỜNG TRÒN NGOẠI TIẾP VÀ ĐƯỜNG TRÒN NỘI TIẾP', 'practice', 'hard', 'v47_CHP_KNTT_9_10_hard_02',
 'Tam giác $MNP$ vuông tại $M$ có hai cạnh góc vuông là $MN = 8\text{ cm}$ và $MP = 15\text{ cm}$. Bán kính đường tròn nội tiếp $r$ của tam giác $MNP$ bằng:',
 '$3\text{ cm}$', '$4\text{ cm}$', '$8{,}5\text{ cm}$', '$6\text{ cm}$', 'A',
 'Cạnh huyền $NP = \sqrt{8^2 + 15^2} = 17\text{ cm}$. Áp dụng công thức bán kính nội tiếp tam giác vuông: $r = \frac{MN + MP - NP}{2} = \frac{8 + 15 - 17}{2} = 3\text{ cm}$.', 'published'),

('g9_v47_c10_11', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_10', 'Chương IX. ĐƯỜNG TRÒN NGOẠI TIẾP VÀ ĐƯỜNG TRÒN NỘI TIẾP', 'practice', 'hard', 'v47_CHP_KNTT_9_10_hard_03',
 'Cho tam giác đều $ABC$ nội tiếp đường tròn bán kính $R = 6\text{ cm}$. Diện tích của tam giác đều $ABC$ bằng:',
 '$9\sqrt{3}\text{ cm}^2$', '$18\sqrt{3}\text{ cm}^2$', '$36\sqrt{3}\text{ cm}^2$', '$27\sqrt{3}\text{ cm}^2$', 'D',
 'Từ $R = \frac{a\sqrt{3}}{3} = 6 \Rightarrow a = 6\sqrt{3}\text{ cm}$. Diện tích tam giác đều là $S = \frac{a^2\sqrt{3}}{4} = \frac{(6\sqrt{3})^2\sqrt{3}}{4} = 27\sqrt{3}\text{ cm}^2$.', 'published'),

('g9_v47_c10_12', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_10', 'Chương IX. ĐƯỜNG TRÒN NGOẠI TIẾP VÀ ĐƯỜNG TRÒN NỘI TIẾP', 'practice', 'hard', 'v47_CHP_KNTT_9_10_hard_04',
 'Cho tứ giác $ABCD$ nội tiếp đường tròn $(O)$ thỏa mãn $\widehat{A} - \widehat{C} = 40^\circ$ và $\widehat{B} = 3\widehat{D}$. Hiệu số đo $\widehat{B} - \widehat{A}$ bằng:',
 '$15^\circ$', '$35^\circ$', '$25^\circ$', '$20^\circ$', 'C',
 'Vì $\widehat{A} + \widehat{C} = 180^\circ$ và $\widehat{A} - \widehat{C} = 40^\circ$ nên $\widehat{A} = 110^\circ$. Từ $\widehat{B} + \widehat{D} = 180^\circ$ và $\widehat{B} = 3\widehat{D}$ suy ra $\widehat{B} = 135^\circ$. Vậy $\widehat{B} - \widehat{A} = 25^\circ$.', 'published'),

('g9_v47_c10_13', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_10', 'Chương IX. ĐƯỜNG TRÒN NGOẠI TIẾP VÀ ĐƯỜNG TRÒN NỘI TIẾP', 'practice', 'hard', 'v47_CHP_KNTT_9_10_hard_05',
 'Một kỹ sư thiết kế mặt bàn gỗ hình vuông nội tiếp vừa khít bên trong một khung thép tròn có bán kính $R = 50\text{ cm}$. Độ dài cạnh của mặt bàn hình vuông đó là:',
 '$50\sqrt{2}\text{ cm}$', '$100\text{ cm}$', '$50\text{ cm}$', '$100\sqrt{2}\text{ cm}$', 'A',
 'Đường chéo hình vuông nội tiếp bằng đường kính $2R = 100\text{ cm}$. Suy ra cạnh hình vuông là $a = \frac{100}{\sqrt{2}} = 50\sqrt{2}\text{ cm}$.', 'published'),

('g9_v47_c10_14', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_10', 'Chương IX. ĐƯỜNG TRÒN NGOẠI TIẾP VÀ ĐƯỜNG TRÒN NỘI TIẾP', 'practice', 'hard', 'v47_CHP_KNTT_9_10_hard_06',
 'Cho tam giác đều $ABC$ có đường tròn ngoại tiếp bán kính $R$ và đường tròn nội tiếp bán kính $r$. Tỉ số giữa diện tích hình tròn ngoại tiếp và diện tích hình tròn nội tiếp tam giác $ABC$ bằng:',
 '$2$', '$4$', '$3$', '$6$', 'B',
 'Trong tam giác đều ta có $R = \frac{a\sqrt{3}}{3}$ và $r = \frac{a\sqrt{3}}{6}$, nên $R = 2r$. Tỉ số diện tích hai hình tròn là $\frac{\pi R^2}{\pi r^2} = \left(\frac{R}{r}\right)^2 = 4$.', 'published'),

('g9_v47_c10_15', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_10', 'Chương IX. ĐƯỜNG TRÒN NGOẠI TIẾP VÀ ĐƯỜNG TRÒN NỘI TIẾP', 'practice', 'hard', 'v47_CHP_KNTT_9_10_hard_07',
 'Cho hình thang cân $ABCD$ ($AB \parallel CD$) nội tiếp đường tròn $(O)$ thỏa mãn $\widehat{A} = 2\widehat{C} + 30^\circ$. Hiệu số đo $\widehat{B} - \widehat{D}$ bằng:',
 '$50^\circ$', '$60^\circ$', '$80^\circ$', '$100^\circ$', 'C',
 'Do $ABCD$ nội tiếp nên $\widehat{A} + \widehat{C} = 180^\circ \Rightarrow 3\widehat{C} + 30^\circ = 180^\circ \Rightarrow \widehat{C} = 50^\circ$ và $\widehat{A} = 130^\circ$. Vì $ABCD$ là hình thang cân ($AB \parallel CD$) nên $\widehat{B} = \widehat{A} = 130^\circ,\; \widehat{D} = \widehat{C} = 50^\circ$, suy ra $\widehat{B} - \widehat{D} = 80^\circ$.', 'published'),

('g9_v47_c10_16', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_10', 'Chương IX. ĐƯỜNG TRÒN NGOẠI TIẾP VÀ ĐƯỜNG TRÒN NỘI TIẾP', 'practice', 'hard', 'v47_CHP_KNTT_9_10_hard_08',
 'Cho tam giác nhọn $ABC$ có hai đường cao $BD$ và $CE$ cắt nhau tại $H$ ($D \in AC,\; E \in AB$). Tứ giác $ADHE$ nội tiếp đường tròn có đường kính là đoạn thẳng nào sau đây?',
 '$BC$', '$DE$', '$AB$', '$AH$', 'D',
 'Ta có $\widehat{ADH} = 90^\circ$ và $\widehat{AEH} = 90^\circ$ nên cả $D$ và $E$ đều nằm trên đường tròn đường kính $AH$. Vậy tứ giác $ADHE$ nội tiếp đường tròn đường kính $AH$.', 'published'),

('g9_v47_c10_17', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_10', 'Chương IX. ĐƯỜNG TRÒN NGOẠI TIẾP VÀ ĐƯỜNG TRÒN NỘI TIẾP', 'practice', 'hard', 'v47_CHP_KNTT_9_10_hard_09',
 'Cho bát giác đều (đa giác đều $8$ cạnh) có tâm $O$. Phép quay ngược chiều tâm $O$ với góc quay nào sau đây **không** biến bát giác đều thành chính nó?',
 '$60^\circ$', '$45^\circ$', '$135^\circ$', '$225^\circ$', 'A',
 'Góc quay giữ nguyên bát giác đều phải là bội của $\frac{360^\circ}{8} = 45^\circ$. Vì $60^\circ$ không chia hết cho $45^\circ$ nên phép quay $60^\circ$ không biến bát giác đều thành chính nó.', 'published'),

('g9_v47_c10_18', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_10', 'Chương IX. ĐƯỜNG TRÒN NGOẠI TIẾP VÀ ĐƯỜNG TRÒN NỘI TIẾP', 'practice', 'hard', 'v47_CHP_KNTT_9_10_hard_10',
 'Một khuôn làm bánh có đáy là hình lục giác đều nội tiếp đường tròn bán kính $R = 6\text{ cm}$. Để cắt một miếng giấy nến hình tròn đặt vừa khít **bên trong** (tiếp xúc với cả $6$ cạnh) đáy khuôn, bán kính của miếng giấy nến đó phải bằng:',
 '$3\text{ cm}$', '$3\sqrt{3}\text{ cm}$', '$6\text{ cm}$', '$2\sqrt{3}\text{ cm}$', 'B',
 'Lục giác đều nội tiếp $(O; 6\text{ cm})$ gồm $6$ tam giác đều cạnh $6\text{ cm}$. Bán kính đường tròn nội tiếp lục giác đều bằng chiều cao tam giác đều cạnh $6\text{ cm}$: $r = \frac{6\sqrt{3}}{2} = 3\sqrt{3}\text{ cm}$.', 'published'),

('g9_v47_c10_19', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_10', 'Chương IX. ĐƯỜNG TRÒN NGOẠI TIẾP VÀ ĐƯỜNG TRÒN NỘI TIẾP', 'practice', 'hard', 'v47_CHP_KNTT_9_10_hard_11',
 'Một đa giác đều có số đo mỗi góc trong bằng $144^\circ$. Phép quay thuận chiều tâm $O$ nhỏ nhất (khác $0^\circ$) biến đa giác đều đó thành chính nó có góc quay bằng:',
 '$45^\circ$', '$30^\circ$', '$36^\circ$', '$72^\circ$', 'C',
 'Từ $\frac{(n - 2)\cdot 180^\circ}{n} = 144^\circ \Rightarrow 36n = 360 \Rightarrow n = 10$. Góc quay dương nhỏ nhất là $\frac{360^\circ}{10} = 36^\circ$ (mẹo: bằng góc ngoài $180^\circ - 144^\circ = 36^\circ$).', 'published'),

('g9_v47_c10_20', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_10', 'Chương IX. ĐƯỜNG TRÒN NGOẠI TIẾP VÀ ĐƯỜNG TRÒN NỘI TIẾP', 'practice', 'hard', 'v47_CHP_KNTT_9_10_hard_12',
 'Cho hình chữ nhật $ABCD$ có $AB = 6\text{ cm}$ và $BC = 8\text{ cm}$ nội tiếp đường tròn $(O)$. Phần diện tích nằm bên trong hình tròn $(O)$ nhưng bên ngoài hình chữ nhật $ABCD$ bằng:',
 '$(100\pi - 48)\text{ cm}^2$', '$(25\pi - 24)\text{ cm}^2$', '$(50\pi - 48)\text{ cm}^2$', '$(25\pi - 48)\text{ cm}^2$', 'D',
 'Đường kính hình tròn bằng đường chéo $AC = \sqrt{6^2 + 8^2} = 10\text{ cm} \Rightarrow R = 5\text{ cm}$. Diện tích phần cần tìm là $\pi R^2 - AB \cdot BC = (25\pi - 48)\text{ cm}^2$.', 'published');

-- ============================================================================
-- Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN (CHP_KNTT_9_11)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g9_v47_c11_01', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'easy', 'v47_CHP_KNTT_9_11_easy_01',
 'Công thức tính diện tích xung quanh $S_{xq}$ của hình trụ có bán kính đáy $R$ và chiều cao $h$ là:',
 '$S_{xq} = \pi R h$', '$S_{xq} = 2\pi R h$', '$S_{xq} = \pi R^2 h$', '$S_{xq} = 2\pi R^2 h$', 'B',
 'Diện tích xung quanh hình trụ bằng chu vi đáy nhân chiều cao: $S_{xq} = 2\pi R h$.', 'published'),

('g9_v47_c11_02', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'easy', 'v47_CHP_KNTT_9_11_easy_02',
 'Công thức tính diện tích mặt cầu $S$ có bán kính $R$ là:',
 '$S = 4\pi R^2$', '$S = \frac{4}{3}\pi R^2$', '$S = 2\pi R^2$', '$S = 4\pi R^3$', 'A',
 'Diện tích mặt cầu bán kính $R$ là $S = 4\pi R^2$ (còn $V = \frac{4}{3}\pi R^3$ là thể tích hình cầu).', 'published'),

('g9_v47_c11_03', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'medium', 'v47_CHP_KNTT_9_11_medium_01',
 'Một chiếc nón lá hình nón có bán kính đáy $R = 20\text{ cm}$ và độ dài đường sinh $l = 30\text{ cm}$. Diện tích lá cần dùng để phủ kín mặt xung quanh của chiếc nón (không tính phần chồng mép) là:',
 '$300\pi\text{ cm}^2$', '$1200\pi\text{ cm}^2$', '$600\pi\text{ cm}^2$', '$1000\pi\text{ cm}^2$', 'C',
 'Diện tích xung quanh hình nón là $S_{xq} = \pi R l = \pi \cdot 20 \cdot 30 = 600\pi\text{ cm}^2$.', 'published'),

('g9_v47_c11_04', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'medium', 'v47_CHP_KNTT_9_11_medium_02',
 'Một hình nón có bán kính đáy $R = 3\text{ cm}$ và chiều cao $h = 4\text{ cm}$. Diện tích toàn phần của hình nón đó bằng:',
 '$15\pi\text{ cm}^2$', '$12\pi\text{ cm}^2$', '$21\pi\text{ cm}^2$', '$24\pi\text{ cm}^2$', 'D',
 'Độ dài đường sinh $l = \sqrt{3^2 + 4^2} = 5\text{ cm}$. Diện tích toàn phần $S_{tp} = \pi R(l + R) = \pi \cdot 3 \cdot (5 + 3) = 24\pi\text{ cm}^2$.', 'published'),

('g9_v47_c11_05', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'medium', 'v47_CHP_KNTT_9_11_medium_03',
 'Một bồn chứa nước inox hình trụ đứng có **đường kính** đáy $2\text{ m}$ và chiều cao $3\text{ m}$. Thể tích của bồn chứa nước đó bằng:',
 '$12\pi\text{ m}^3$', '$3\pi\text{ m}^3$', '$6\pi\text{ m}^3$', '$4\pi\text{ m}^3$', 'B',
 'Chú ý đường kính đáy là $2\text{ m}$ nên bán kính $R = \frac{2}{2} = 1\text{ m}$. Thể tích bồn là $V = \pi R^2 h = \pi \cdot 1^2 \cdot 3 = 3\pi\text{ m}^3$.', 'published'),

('g9_v47_c11_06', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'medium', 'v47_CHP_KNTT_9_11_medium_04',
 'Nếu tăng bán kính của một hình cầu lên $2$ lần thì thể tích của hình cầu đó tăng lên bao nhiêu lần?',
 '$8$ lần', '$2$ lần', '$4$ lần', '$6$ lần', 'A',
 'Thể tích hình cầu tỉ lệ với $R^3$: $V'' = \frac{4}{3}\pi (2R)^3 = 8 \cdot \frac{4}{3}\pi R^3 = 8V$. Nhiều học sinh dễ nhầm với diện tích mặt cầu (tăng $4$ lần).', 'published'),

('g9_v47_c11_07', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'medium', 'v47_CHP_KNTT_9_11_medium_05',
 'Một lon sữa đặc hình trụ kín hai đáy có bán kính đáy $R = 3\text{ cm}$ và chiều cao $h = 8\text{ cm}$. Diện tích toàn phần của lon sữa đó bằng:',
 '$48\pi\text{ cm}^2$', '$57\pi\text{ cm}^2$', '$66\pi\text{ cm}^2$', '$72\pi\text{ cm}^2$', 'C',
 'Diện tích toàn phần hình trụ: $S_{tp} = 2\pi R(h + R) = 2\pi \cdot 3 \cdot (8 + 3) = 66\pi\text{ cm}^2$.', 'published'),

('g9_v47_c11_08', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'medium', 'v47_CHP_KNTT_9_11_medium_06',
 'Một quả bóng đá tiêu chuẩn dạng hình cầu có đường kính bằng $22\text{ cm}$. Diện tích bề mặt của quả bóng đó bằng:',
 '$121\pi\text{ cm}^2$', '$242\pi\text{ cm}^2$', '$1936\pi\text{ cm}^2$', '$484\pi\text{ cm}^2$', 'D',
 'Bán kính quả bóng là $R = \frac{22}{2} = 11\text{ cm}$. Diện tích mặt cầu là $S = 4\pi R^2 = 4\pi \cdot 11^2 = 484\pi\text{ cm}^2$.', 'published'),

('g9_v47_c11_09', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'hard', 'v47_CHP_KNTT_9_11_hard_01',
 'Một hình trụ có diện tích xung quanh bằng $120\pi\text{ cm}^2$ và chiều cao $h = 10\text{ cm}$. Thể tích của hình trụ đó bằng:',
 '$360\pi\text{ cm}^3$', '$1440\pi\text{ cm}^3$', '$180\pi\text{ cm}^3$', '$720\pi\text{ cm}^3$', 'A',
 'Từ $S_{xq} = 2\pi R h = 120\pi \Rightarrow 2\pi R \cdot 10 = 120\pi \Rightarrow R = 6\text{ cm}$. Suy ra thể tích $V = \pi R^2 h = \pi \cdot 6^2 \cdot 10 = 360\pi\text{ cm}^3$.', 'published'),

('g9_v47_c11_10', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'hard', 'v47_CHP_KNTT_9_11_hard_02',
 'Một chiếc mũ sinh nhật hình nón có diện tích xung quanh bằng $65\pi\text{ cm}^2$ và bán kính đáy $R = 5\text{ cm}$. Chiều cao của chiếc mũ sinh nhật đó là:',
 '$13\text{ cm}$', '$12\text{ cm}$', '$10\text{ cm}$', '$8\text{ cm}$', 'B',
 'Từ $S_{xq} = \pi R l = 65\pi \Rightarrow 5l = 65 \Rightarrow l = 13\text{ cm}$. Chiều cao hình nón là $h = \sqrt{l^2 - R^2} = \sqrt{13^2 - 5^2} = 12\text{ cm}$.', 'published'),

('g9_v47_c11_11', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'hard', 'v47_CHP_KNTT_9_11_hard_03',
 'Một hình nón có thể tích bằng $320\pi\text{ cm}^3$ và chiều cao $h = 15\text{ cm}$. Diện tích xung quanh của hình nón đó bằng:',
 '$120\pi\text{ cm}^2$', '$200\pi\text{ cm}^2$', '$136\pi\text{ cm}^2$', '$272\pi\text{ cm}^2$', 'C',
 'Từ $V = \frac{1}{3}\pi R^2 \cdot 15 = 320\pi \Rightarrow R^2 = 64 \Rightarrow R = 8\text{ cm}$. Đường sinh $l = \sqrt{8^2 + 15^2} = 17\text{ cm}$, nên $S_{xq} = \pi \cdot 8 \cdot 17 = 136\pi\text{ cm}^2$.', 'published'),

('g9_v47_c11_12', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'hard', 'v47_CHP_KNTT_9_11_hard_04',
 'Nếu tăng bán kính đáy của một hình trụ lên $3$ lần và giảm chiều cao của nó đi $2$ lần thì thể tích của hình trụ mới thay đổi như thế nào so với thể tích ban đầu?',
 'Tăng $1{,}5$ lần', 'Tăng $6$ lần', 'Tăng $3$ lần', 'Tăng $4{,}5$ lần', 'D',
 'Thể tích mới là $V'' = \pi (3R)^2 \cdot \frac{h}{2} = \frac{9}{2}\pi R^2 h = 4{,}5V$. Vậy thể tích hình trụ tăng $4{,}5$ lần.', 'published'),

('g9_v47_c11_13', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'hard', 'v47_CHP_KNTT_9_11_hard_05',
 'Một tháp chứa ngũ cốc gồm phần thân hình trụ có bán kính đáy $R = 3\text{ m}$, chiều cao $h_1 = 6\text{ m}$ và phần mái hình nón đặt khít lên trên có cùng bán kính đáy $R = 3\text{ m}$, chiều cao $h_2 = 4\text{ m}$. Tổng thể tích của tháp chứa ngũ cốc là:',
 '$66\pi\text{ m}^3$', '$90\pi\text{ m}^3$', '$78\pi\text{ m}^3$', '$58\pi\text{ m}^3$', 'A',
 'Thể tích phần trụ $V_1 = \pi \cdot 3^2 \cdot 6 = 54\pi\text{ m}^3$; thể tích phần nón $V_2 = \frac{1}{3}\pi \cdot 3^2 \cdot 4 = 12\pi\text{ m}^3$. Tổng $V = 54\pi + 12\pi = 66\pi\text{ m}^3$.', 'published'),

('g9_v47_c11_14', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'hard', 'v47_CHP_KNTT_9_11_hard_06',
 'Một đài thiên văn có phần tường thân hình trụ bán kính $R = 4\text{ m}$, chiều cao $h = 5\text{ m}$ và phần mái vòm là một nửa hình cầu có cùng bán kính $R = 4\text{ m}$ úp khít lên trên. Tổng diện tích bề mặt bên ngoài cần sơn (gồm mặt xung quanh phần trụ và bề mặt mái vòm) là:',
 '$104\pi\text{ m}^2$', '$72\pi\text{ m}^2$', '$56\pi\text{ m}^2$', '$88\pi\text{ m}^2$', 'B',
 'Diện tích xung quanh trụ: $S_1 = 2\pi \cdot 4 \cdot 5 = 40\pi\text{ m}^2$; diện tích nửa mặt cầu: $S_2 = \frac{1}{2} \cdot 4\pi \cdot 4^2 = 32\pi\text{ m}^2$. Tổng $S = 72\pi\text{ m}^2$.', 'published'),

('g9_v47_c11_15', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'hard', 'v47_CHP_KNTT_9_11_hard_07',
 'Một quả cầu đặc bằng kim loại có thể tích bằng $288\pi\text{ cm}^3$. Khi cắt quả cầu bằng một mặt phẳng đi qua tâm, diện tích của mặt cắt (hình tròn lớn) bằng:',
 '$144\pi\text{ cm}^2$', '$72\pi\text{ cm}^2$', '$36\pi\text{ cm}^2$', '$12\pi\text{ cm}^2$', 'C',
 'Từ $\frac{4}{3}\pi R^3 = 288\pi \Rightarrow R^3 = 216 \Rightarrow R = 6\text{ cm}$. Diện tích mặt cắt qua tâm là $S = \pi R^2 = 36\pi\text{ cm}^2$.', 'published'),

('g9_v47_c11_16', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'hard', 'v47_CHP_KNTT_9_11_hard_08',
 'Một hình trụ và một hình nón có cùng bán kính đáy và cùng chiều cao. Biết hiệu thể tích giữa hình trụ và hình nón bằng $48\pi\text{ cm}^3$. Thể tích của hình nón bằng:',
 '$16\pi\text{ cm}^3$', '$36\pi\text{ cm}^3$', '$72\pi\text{ cm}^3$', '$24\pi\text{ cm}^3$', 'D',
 'Vì cùng đáy và cùng chiều cao nên $V_{\text{trụ}} = 3V_{\text{nón}}$. Ta có $V_{\text{trụ}} - V_{\text{nón}} = 2V_{\text{nón}} = 48\pi \Rightarrow V_{\text{nón}} = 24\pi\text{ cm}^3$.', 'published'),

('g9_v47_c11_17', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'hard', 'v47_CHP_KNTT_9_11_hard_09',
 'Khi quay hình chữ nhật $ABCD$ có $AB = 4\text{ cm}$ và $AD = 7\text{ cm}$ một vòng quanh cạnh cố định $AD$, ta thu được một hình trụ. Diện tích toàn phần của hình trụ đó là:',
 '$88\pi\text{ cm}^2$', '$154\pi\text{ cm}^2$', '$56\pi\text{ cm}^2$', '$72\pi\text{ cm}^2$', 'A',
 'Quay quanh cạnh $AD$ nên hình trụ có chiều cao $h = AD = 7\text{ cm}$ và bán kính đáy $R = AB = 4\text{ cm}$. Diện tích toàn phần $S_{tp} = 2\pi \cdot 4 \cdot (7 + 4) = 88\pi\text{ cm}^2$.', 'published'),

('g9_v47_c11_18', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'hard', 'v47_CHP_KNTT_9_11_hard_10',
 'Khi quay tam giác $ABC$ vuông tại $A$ có $AB = 6\text{ cm}$ và $AC = 8\text{ cm}$ một vòng quanh cạnh góc vuông $AC$, ta thu được một hình nón. Thể tích của hình nón đó bằng:',
 '$128\pi\text{ cm}^3$', '$96\pi\text{ cm}^3$', '$288\pi\text{ cm}^3$', '$192\pi\text{ cm}^3$', 'B',
 'Quay quanh cạnh $AC$ nên hình nón có chiều cao $h = AC = 8\text{ cm}$ và bán kính đáy $R = AB = 6\text{ cm}$. Thể tích $V = \frac{1}{3}\pi \cdot 6^2 \cdot 8 = 96\pi\text{ cm}^3$.', 'published'),

('g9_v47_c11_19', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'hard', 'v47_CHP_KNTT_9_11_hard_11',
 'Một xưởng đúc nấu chảy $8$ viên bi chì đặc hình cầu giống nhau, mỗi viên có bán kính $r = 3\text{ cm}$, để đúc thành một khối trụ đặc có bán kính đáy $R = 6\text{ cm}$ (coi hao hụt không đáng kể). Chiều cao của khối trụ đúc được là:',
 '$6\text{ cm}$', '$12\text{ cm}$', '$8\text{ cm}$', '$4\text{ cm}$', 'C',
 'Tổng thể tích $8$ viên bi: $V = 8 \cdot \frac{4}{3}\pi \cdot 3^3 = 288\pi\text{ cm}^3$. Thể tích khối trụ là $\pi \cdot 6^2 \cdot h = 36\pi h$, suy ra $h = \frac{288}{36} = 8\text{ cm}$.', 'published'),

('g9_v47_c11_20', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'hard', 'v47_CHP_KNTT_9_11_hard_12',
 'Một hình cầu bán kính $R = 5\text{ cm}$ nội tiếp bên trong một hình trụ (mặt cầu tiếp xúc với hai mặt đáy và mặt xung quanh của hình trụ). Diện tích xung quanh của hình trụ đó bằng:',
 '$50\pi\text{ cm}^2$', '$150\pi\text{ cm}^2$', '$200\pi\text{ cm}^2$', '$100\pi\text{ cm}^2$', 'D',
 'Hình trụ ngoại tiếp hình cầu có bán kính đáy $R = 5\text{ cm}$ và chiều cao $h = 2R = 10\text{ cm}$. Diện tích xung quanh $S_{xq} = 2\pi R h = 2\pi \cdot 5 \cdot 10 = 100\pi\text{ cm}^2$.', 'published');
