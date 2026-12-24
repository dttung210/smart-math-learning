-- v50.0 Plan 3 Stage 3.2: Toan 9 KNTT Balance (+132 published questions: 52E / 48M / 32H)

-- Plan 3 - Stage 3.2 (Part 1, v50.0): Grade 9 (Toán 9 - KNTT HK1: Chương I..V) Balance Expansion
-- Adds 52 verified SGK Toán 9 KNTT questions across CHP_KNTT_9_01..05
-- Distribution: C01 (12E/2M/0H=14), C02 (0E/5M/6H=11), C03 (0E/4M/5H=9), C04 (0E/0M/4H=4), C05 (3E/11M/0H=14)
-- Totals: 15 easy + 22 medium + 15 hard = 52 rows | Balanced correct_opt: 13 A, 13 B, 13 C, 13 D

-- ============================================================================
-- Chương I. PHƯƠNG TRÌNH VÀ HỆ HAI PHƯƠNG TRÌNH BẬC NHẤT HAI ẨN (CHP_KNTT_9_01) — 12E + 2M + 0H = 14
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g9_v50_c01_01', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_01', 'Chương I. PHƯƠNG TRÌNH VÀ HỆ HAI PHƯƠNG TRÌNH BẬC NHẤT HAI ẨN', 'practice', 'easy', 'v50_g9_c01_linear_2var_coefficients',
 'Xác định các hệ số $a, b, c$ của phương trình bậc nhất hai ẩn $4x - 7y = 11$ (dạng $ax + by = c$):',
 '$a = 4,\; b = -7,\; c = 11$', '$a = 4,\; b = 7,\; c = 11$', '$a = -7,\; b = 4,\; c = 11$', '$a = 4,\; b = -7,\; c = -11$', 'A',
 'So sánh $4x - 7y = 11$ với dạng chuẩn $ax + by = c$ ta được $a = 4,\; b = -7$ và $c = 11$.', 'published'),

('g9_v50_c01_02', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_01', 'Chương I. PHƯƠNG TRÌNH VÀ HỆ HAI PHƯƠNG TRÌNH BẬC NHẤT HAI ẨN', 'practice', 'easy', 'v50_g9_c01_check_solution_pair',
 'Cặp số nào sau đây là một nghiệm của phương trình $5x + 3y = 14$?',
 '$(2; 1)$', '$(3; -1)$', '$(1; 3)$', '$(-1; 5)$', 'C',
 'Thay $x = 1,\; y = 3$ vào vế trái ta được $5 \cdot 1 + 3 \cdot 3 = 14$, đúng bằng vế phải nên $(1; 3)$ là nghiệm.', 'published'),

('g9_v50_c01_03', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_01', 'Chương I. PHƯƠNG TRÌNH VÀ HỆ HAI PHƯƠNG TRÌNH BẬC NHẤT HAI ẨN', 'practice', 'easy', 'v50_g9_c01_express_y_by_x',
 'Tất cả các nghiệm của phương trình $2x + y = 9$ được biểu diễn bởi công thức nào sau đây?',
 '$(x; 2x - 9)$ với $x \in \mathbb{R}$', '$(x; 9 - 2x)$ với $x \in \mathbb{R}$', '$(x; 9 + 2x)$ với $x \in \mathbb{R}$', '$(9 - 2y; y)$ với $y \in \mathbb{R}$', 'B',
 'Từ phương trình $2x + y = 9$, chuyển vế ta rút được $y = 9 - 2x$ với $x \in \mathbb{R}$ tùy ý.', 'published'),

('g9_v50_c01_04', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_01', 'Chương I. PHƯƠNG TRÌNH VÀ HỆ HAI PHƯƠNG TRÌNH BẬC NHẤT HAI ẨN', 'practice', 'easy', 'v50_g9_c01_find_ordinate_on_line',
 'Biết điểm $M(2; y_0)$ thuộc đường thẳng biểu diễn tập nghiệm của phương trình $3x - y = 5$. Giá trị của $y_0$ bằng:',
 '$-1$', '$11$', '$2$', '$1$', 'D',
 'Thay $x = 2,\; y = y_0$ vào phương trình $3x - y = 5$ ta có $3 \cdot 2 - y_0 = 5 \Rightarrow y_0 = 1$.', 'published'),

('g9_v50_c01_05', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_01', 'Chương I. PHƯƠNG TRÌNH VÀ HỆ HAI PHƯƠNG TRÌNH BẬC NHẤT HAI ẨN', 'practice', 'easy', 'v50_g9_c01_horizontal_line_graph',
 'Trên mặt phẳng tọa độ $Oxy$, tập nghiệm của phương trình $0x + 4y = 12$ được biểu diễn bởi đường thẳng nào?',
 'Đường thẳng $y = 3$ song song với trục hoành $Ox$', 'Đường thẳng $x = 3$ song song với trục tung $Oy$', 'Đường thẳng $y = 4$ song song với trục hoành $Ox$', 'Đường thẳng $y = -3$ song song với trục hoành $Ox$', 'A',
 'Phương trình $0x + 4y = 12$ tương đương $y = 3$ với mọi $x \in \mathbb{R}$, đồ thị là đường thẳng song song với $Ox$ và cắt $Oy$ tại $(0; 3)$.', 'published'),

('g9_v50_c01_06', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_01', 'Chương I. PHƯƠNG TRÌNH VÀ HỆ HAI PHƯƠNG TRÌNH BẬC NHẤT HAI ẨN', 'practice', 'easy', 'v50_g9_c01_vertical_line_point',
 'Đường thẳng biểu diễn tập nghiệm của phương trình $3x + 0y = -6$ đi qua điểm nào sau đây?',
 '$(5; -2)$', '$(-2; 5)$', '$(2; 0)$', '$(0; -2)$', 'B',
 'Phương trình $3x + 0y = -6 \Leftrightarrow x = -2$ với mọi $y \in \mathbb{R}$, nên đường thẳng đi qua điểm $(-2; 5)$.', 'published'),

('g9_v50_c01_07', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_01', 'Chương I. PHƯƠNG TRÌNH VÀ HỆ HAI PHƯƠNG TRÌNH BẬC NHẤT HAI ẨN', 'practice', 'easy', 'v50_g9_c01_pair_satisfies_system',
 'Cặp số $(2; -1)$ là nghiệm của hệ phương trình nào dưới đây?',
 '$\begin{cases} x - 2y = 0 \\ 3x - y = 7 \end{cases}$', '$\begin{cases} x + y = 3 \\ 2x + y = 3 \end{cases}$', '$\begin{cases} x + 2y = 0 \\ 3x - y = 7 \end{cases}$', '$\begin{cases} 2x + y = 5 \\ x - y = 3 \end{cases}$', 'C',
 'Thay $x = 2,\; y = -1$ vào hệ $\begin{cases} x + 2y = 0 \\ 3x - y = 7 \end{cases}$ ta được $2 + 2(-1) = 0$ và $3 \cdot 2 - (-1) = 7$ (đều đúng).', 'published'),

('g9_v50_c01_08', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_01', 'Chương I. PHƯƠNG TRÌNH VÀ HỆ HAI PHƯƠNG TRÌNH BẬC NHẤT HAI ẨN', 'practice', 'easy', 'v50_g9_c01_find_param_from_solution',
 'Biết phương trình $ax - 2y = 8$ nhận cặp số $(3; 2)$ làm một nghiệm. Giá trị của $a$ là:',
 '$2$', '$3$', '$-4$', '$4$', 'D',
 'Thay $x = 3,\; y = 2$ vào phương trình ta có $3a - 2 \cdot 2 = 8 \Rightarrow 3a = 12 \Rightarrow a = 4$.', 'published'),

('g9_v50_c01_09', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_01', 'Chương I. PHƯƠNG TRÌNH VÀ HỆ HAI PHƯƠNG TRÌNH BẬC NHẤT HAI ẨN', 'practice', 'easy', 'v50_g9_c01_solve_sys_add_basic',
 'Nghiệm của hệ phương trình $\begin{cases} x + y = 9 \\ x - y = 3 \end{cases}$ là:',
 '$(6; 3)$', '$(3; 6)$', '$(7; 2)$', '$(5; 4)$', 'A',
 'Cộng vế theo vế hai phương trình: $2x = 12 \Rightarrow x = 6$, suy ra $y = 9 - 6 = 3$.', 'published'),

('g9_v50_c01_10', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_01', 'Chương I. PHƯƠNG TRÌNH VÀ HỆ HAI PHƯƠNG TRÌNH BẬC NHẤT HAI ẨN', 'practice', 'easy', 'v50_g9_c01_solve_sys_sub_basic',
 'Giải hệ phương trình $\begin{cases} y = 2x - 1 \\ x + y = 8 \end{cases}$ ta thu được nghiệm $(x; y)$ là:',
 '$(5; 3)$', '$(3; 5)$', '$(4; 4)$', '$(2; 6)$', 'B',
 'Thế $y = 2x - 1$ vào phương trình thứ hai: $x + (2x - 1) = 8 \Rightarrow 3x = 9 \Rightarrow x = 3$, suy ra $y = 5$.', 'published'),

('g9_v50_c01_11', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_01', 'Chương I. PHƯƠNG TRÌNH VÀ HỆ HAI PHƯƠNG TRÌNH BẬC NHẤT HAI ẨN', 'practice', 'easy', 'v50_g9_c01_model_stationery_eq',
 'Bạn Minh mua $x$ quyển vở giá $12\,000$ đồng mỗi quyển và $y$ chiếc bút chì giá $5\,000$ đồng mỗi chiếc, trả hết tổng cộng $79\,000$ đồng. Phương trình bậc nhất hai ẩn biểu thị mối liên hệ giữa $x$ và $y$ là:',
 '$5x + 12y = 79$', '$12x - 5y = 79$', '$12x + 5y = 79$', '$17(x + y) = 79$', 'C',
 'Tổng số tiền là $12\,000x + 5\,000y = 79\,000$, chia cả hai vế cho $1\,000$ ta được $12x + 5y = 79$.', 'published'),

('g9_v50_c01_12', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_01', 'Chương I. PHƯƠNG TRÌNH VÀ HỆ HAI PHƯƠNG TRÌNH BẬC NHẤT HAI ẨN', 'practice', 'easy', 'v50_g9_c01_no_solution_system',
 'Số nghiệm của hệ phương trình $\begin{cases} x + 2y = 5 \\ x + 2y = 8 \end{cases}$ là:',
 '$1$', '$2$', 'Vô số nghiệm', '$0$ (vô nghiệm)', 'D',
 'Hai phương trình có cùng vế trái $x + 2y$ nhưng vế phải khác nhau ($5 \ne 8$), nên hệ phương trình vô nghiệm.', 'published'),

('g9_v50_c01_13', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_01', 'Chương I. PHƯƠNG TRÌNH VÀ HỆ HAI PHƯƠNG TRÌNH BẬC NHẤT HAI ẨN', 'practice', 'medium', 'v50_g9_c01_sys_elimination_eval',
 'Gọi $(x_0; y_0)$ là nghiệm của hệ phương trình $\begin{cases} 3x + 2y = 13 \\ 2x - 5y = -4 \end{cases}$. Giá trị của biểu thức $4x_0 - 3y_0$ bằng:',
 '$6$', '$18$', '$10$', '$2$', 'A',
 'Nhân phương trình đầu với $5$, phương trình sau với $2$ rồi cộng lại: $19x = 57 \Rightarrow x_0 = 3$, suy ra $y_0 = 2$. Vậy $4x_0 - 3y_0 = 4 \cdot 3 - 3 \cdot 2 = 6$.', 'published'),

('g9_v50_c01_14', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_01', 'Chương I. PHƯƠNG TRÌNH VÀ HỆ HAI PHƯƠNG TRÌNH BẬC NHẤT HAI ẨN', 'practice', 'medium', 'v50_g9_c01_farm_fruit_revenue',
 'Một trang trại bán hai loại trái cây là cam sành và bưởi da xanh. Ngày thứ nhất bán $4\text{ kg}$ cam và $3\text{ kg}$ bưởi thu được $330\,000$ đồng; ngày thứ hai bán $5\text{ kg}$ cam và $2\text{ kg}$ bưởi thu được $325\,000$ đồng. Giá mỗi ki-lô-gam bưởi da xanh là:',
 '$45\,000$ đồng', '$50\,000$ đồng', '$55\,000$ đồng', '$60\,000$ đồng', 'B',
 'Gọi giá mỗi $\text{kg}$ cam, bưởi là $x, y$ (nghìn đồng). Hệ $\begin{cases} 4x + 3y = 330 \\ 5x + 2y = 325 \end{cases} \Rightarrow 7y = 350 \Rightarrow y = 50$ (tức $50\,000$ đồng).', 'published');

-- ============================================================================
-- Chương II. PHƯƠNG TRÌNH VÀ BẤT PHƯƠNG TRÌNH BẬC NHẤT MỘT ẨN (CHP_KNTT_9_02) — 0E + 5M + 6H = 11
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g9_v50_c02_01', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_02', 'Chương II. PHƯƠNG TRÌNH VÀ BẤT PHƯƠNG TRÌNH BẬC NHẤT MỘT ẨN', 'practice', 'medium', 'v50_g9_c02_factor_common_sum_roots',
 'Tổng các nghiệm của phương trình $x(2x - 5) - 3(2x - 5) = 0$ bằng:',
 '$\frac{1}{2}$', '$-\frac{11}{2}$', '$\frac{11}{2}$', '$8$', 'C',
 'Đặt nhân tử chung: $(2x - 5)(x - 3) = 0 \Leftrightarrow x = \frac{5}{2}$ hoặc $x = 3$. Tổng các nghiệm là $\frac{5}{2} + 3 = \frac{11}{2}$.', 'published'),

('g9_v50_c02_02', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_02', 'Chương II. PHƯƠNG TRÌNH VÀ BẤT PHƯƠNG TRÌNH BẬC NHẤT MỘT ẨN', 'practice', 'medium', 'v50_g9_c02_rational_eq_lcd',
 'Nghiệm của phương trình $\frac{2}{x - 2} + \frac{3}{x + 2} = \frac{13}{x^2 - 4}$ là:',
 '$x = 2$', '$x = -3$', '$x = 5$', '$x = 3$', 'D',
 'ĐKXĐ: $x \ne \pm 2$. Quy đồng khử mẫu: $2(x + 2) + 3(x - 2) = 13 \Leftrightarrow 5x - 2 = 13 \Leftrightarrow x = 3$ (thỏa mãn ĐKXĐ).', 'published'),

('g9_v50_c02_03', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_02', 'Chương II. PHƯƠNG TRÌNH VÀ BẤT PHƯƠNG TRÌNH BẬC NHẤT MỘT ẨN', 'practice', 'medium', 'v50_g9_c02_ineq_negative_mult',
 'Cho hai số thực $a, b$ thỏa mãn $a < b$. Khẳng định nào sau đây luôn đúng?',
 '$-3a + 5 > -3b + 5$', '$-3a + 5 < -3b + 5$', '$3a - 5 > 3b - 5$', '$-3a - 5 < -3b - 5$', 'A',
 'Nhân hai vế của $a < b$ với $-3 < 0$ phải đổi chiều thành $-3a > -3b$, rồi cộng hai vế với $5$ được $-3a + 5 > -3b + 5$.', 'published'),

('g9_v50_c02_04', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_02', 'Chương II. PHƯƠNG TRÌNH VÀ BẤT PHƯƠNG TRÌNH BẬC NHẤT MỘT ẨN', 'practice', 'medium', 'v50_g9_c02_linear_ineq_fractions',
 'Tập nghiệm của bất phương trình $\frac{2x - 1}{3} - \frac{x + 2}{2} \le 1$ là:',
 '$x \le 10$', '$x \le 14$', '$x \ge 14$', '$x \le 2$', 'B',
 'Nhân hai vế với $6 > 0$: $2(2x - 1) - 3(x + 2) \le 6 \Leftrightarrow 4x - 2 - 3x - 6 \le 6 \Leftrightarrow x \le 14$.', 'published'),

('g9_v50_c02_05', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_02', 'Chương II. PHƯƠNG TRÌNH VÀ BẤT PHƯƠNG TRÌNH BẬC NHẤT MỘT ẨN', 'practice', 'medium', 'v50_g9_c02_smallest_int_solution',
 'Nghiệm nguyên nhỏ nhất của bất phương trình $5(x - 1) - 2x > 7$ là:',
 '$3$', '$4$', '$5$', '$6$', 'C',
 'Thu gọn bất phương trình: $5x - 5 - 2x > 7 \Leftrightarrow 3x > 12 \Leftrightarrow x > 4$. Vậy nghiệm nguyên nhỏ nhất là $5$.', 'published'),

('g9_v50_c02_06', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_02', 'Chương II. PHƯƠNG TRÌNH VÀ BẤT PHƯƠNG TRÌNH BẬC NHẤT MỘT ẨN', 'practice', 'hard', 'v50_g9_c02_rational_eq_extraneous_root',
 'Phương trình $\frac{x}{x - 3} + \frac{3}{x + 3} = \frac{18}{x^2 - 9}$ có nghiệm là:',
 '$x = 3$ và $x = -9$', '$x = 3$', 'Vô nghiệm', '$x = -9$', 'D',
 'ĐKXĐ: $x \ne \pm 3$. Quy đồng khử mẫu được $x^2 + 6x - 27 = 0 \Leftrightarrow (x - 3)(x + 9) = 0$. Loại $x = 3$, nhận nghiệm duy nhất $x = -9$.', 'published'),

('g9_v50_c02_07', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_02', 'Chương II. PHƯƠNG TRÌNH VÀ BẤT PHƯƠNG TRÌNH BẬC NHẤT MỘT ẨN', 'practice', 'hard', 'v50_g9_c02_diff_squares_product_roots',
 'Tích tất cả các nghiệm của phương trình $(3x - 2)^2 - (x + 4)^2 = 0$ bằng:',
 '$-\frac{3}{2}$', '$\frac{3}{2}$', '$-3$', '$-\frac{5}{2}$', 'A',
 'Phân tích hiệu hai bình phương: $[(3x - 2) + (x + 4)][(3x - 2) - (x + 4)] = 0 \Leftrightarrow (4x + 2)(2x - 6) = 0 \Leftrightarrow x = -\frac{1}{2}$ hoặc $x = 3$. Tích hai nghiệm bằng $-\frac{3}{2}$.', 'published'),

('g9_v50_c02_08', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_02', 'Chương II. PHƯƠNG TRÌNH VÀ BẤT PHƯƠNG TRÌNH BẬC NHẤT MỘT ẨN', 'practice', 'hard', 'v50_g9_c02_exam_score_ineq',
 'Trong kỳ thi tuyển sinh vào lớp 10, môn Ngữ văn và Tiếng Anh tính hệ số $1$, môn Toán tính hệ số $2$. Bạn Nam đạt $7{,}5$ điểm Ngữ văn và $8{,}0$ điểm Tiếng Anh. Để tổng điểm xét tuyển đạt ít nhất $32{,}5$ điểm, điểm môn Toán tối thiểu bạn Nam cần đạt là:',
 '$8{,}0$', '$8{,}5$', '$9{,}0$', '$8{,}25$', 'B',
 'Gọi điểm môn Toán là $x$. Ta có $7{,}5 + 8{,}0 + 2x \ge 32{,}5 \Leftrightarrow 2x \ge 17 \Leftrightarrow x \ge 8{,}5$. Vậy điểm Toán tối thiểu là $8{,}5$.', 'published'),

('g9_v50_c02_09', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_02', 'Chương II. PHƯƠNG TRÌNH VÀ BẤT PHƯƠNG TRÌNH BẬC NHẤT MỘT ẨN', 'practice', 'hard', 'v50_g9_c02_yearbook_budget_ineq',
 'Một xưởng in báo giá in kỷ yếu gồm chi phí dàn trang cố định $1\,200\,000$ đồng và $35\,000$ đồng cho mỗi cuốn in thêm. Với ngân sách tối đa $5\,000\,000$ đồng, số cuốn kỷ yếu nhiều nhất có thể đặt in là:',
 '$107$ cuốn', '$109$ cuốn', '$108$ cuốn', '$110$ cuốn', 'C',
 'Gọi số cuốn kỷ yếu là $n$ ($n \in \mathbb{N}^*$). Ta có $1\,200 + 35n \le 5\,000 \Leftrightarrow 35n \le 3\,800 \Leftrightarrow n \le 108{,}57\ldots$, nên nhiều nhất là $108$ cuốn.', 'published'),

('g9_v50_c02_10', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_02', 'Chương II. PHƯƠNG TRÌNH VÀ BẤT PHƯƠNG TRÌNH BẬC NHẤT MỘT ẨN', 'practice', 'hard', 'v50_g9_c02_param_linear_ineq_match',
 'Tìm giá trị của tham số $m$ để bất phương trình $2x - 3m + 1 \ge 0$ có tập nghiệm là $x \ge 4$:',
 '$m = 2$', '$m = 4$', '$m = \frac{7}{3}$', '$m = 3$', 'D',
 'Ta có $2x - 3m + 1 \ge 0 \Leftrightarrow x \ge \frac{3m - 1}{2}$. Để tập nghiệm là $x \ge 4$ thì $\frac{3m - 1}{2} = 4 \Leftrightarrow 3m - 1 = 8 \Leftrightarrow m = 3$.', 'published'),

('g9_v50_c02_11', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_02', 'Chương II. PHƯƠNG TRÌNH VÀ BẤT PHƯƠNG TRÌNH BẬC NHẤT MỘT ẨN', 'practice', 'hard', 'v50_g9_c02_sum_squares_min_ineq',
 'Cho hai số thực $a, b$ thỏa mãn $a + b = 6$. Giá trị nhỏ nhất của biểu thức $P = a^2 + b^2$ bằng:',
 '$18$', '$12$', '$36$', '$9$', 'A',
 'Ta có $2(a^2 + b^2) = (a + b)^2 + (a - b)^2 = 36 + (a - b)^2 \ge 36 \Rightarrow a^2 + b^2 \ge 18$, dấu bằng xảy ra khi $a = b = 3$.', 'published');

-- ============================================================================
-- Chương III. CĂN BẬC HAI VÀ CĂN BẬC BA (CHP_KNTT_9_03) — 0E + 4M + 5H = 9
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g9_v50_c03_01', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_03', 'Chương III. CĂN BẬC HAI VÀ CĂN BẬC BA', 'practice', 'medium', 'v50_g9_c03_domain_denom_sqrt',
 'Điều kiện xác định của biểu thức $\frac{1}{\sqrt{5 - 2x}}$ là:',
 '$x \le \frac{5}{2}$', '$x < \frac{5}{2}$', '$x > \frac{5}{2}$', '$x \ne \frac{5}{2}$', 'B',
 'Biểu thức có căn bậc hai nằm ở mẫu nên xác định khi $5 - 2x > 0 \Leftrightarrow 2x < 5 \Leftrightarrow x < \frac{5}{2}$.', 'published'),

('g9_v50_c03_02', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_03', 'Chương III. CĂN BẬC HAI VÀ CĂN BẬC BA', 'practice', 'medium', 'v50_g9_c03_sqrt_square_abs_eval',
 'Rút gọn biểu thức $A = \sqrt{(3 - \sqrt{11})^2} + 3$ ta được kết quả là:',
 '$6 - \sqrt{11}$', '$-\sqrt{11}$', '$\sqrt{11}$', '$6 + \sqrt{11}$', 'C',
 'Vì $3 = \sqrt{9} < \sqrt{11}$ nên $\sqrt{(3 - \sqrt{11})^2} = |3 - \sqrt{11}| = \sqrt{11} - 3$. Suy ra $A = (\sqrt{11} - 3) + 3 = \sqrt{11}$.', 'published'),

('g9_v50_c03_03', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_03', 'Chương III. CĂN BẬC HAI VÀ CĂN BẬC BA', 'practice', 'medium', 'v50_g9_c03_combine_like_radicals',
 'Giá trị rút gọn của biểu thức $B = 2\sqrt{27} - \sqrt{48} + \sqrt{12}$ là:',
 '$2\sqrt{3}$', '$8\sqrt{3}$', '$6\sqrt{3}$', '$4\sqrt{3}$', 'D',
 'Đưa thừa số ra ngoài dấu căn: $B = 2 \cdot 3\sqrt{3} - 4\sqrt{3} + 2\sqrt{3} = (6 - 4 + 2)\sqrt{3} = 4\sqrt{3}$.', 'published'),

('g9_v50_c03_04', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_03', 'Chương III. CĂN BẬC HAI VÀ CĂN BẬC BA', 'practice', 'medium', 'v50_g9_c03_cube_root_arithmetic',
 'Giá trị của biểu thức $C = \sqrt[3]{-64} + 2\sqrt[3]{125} - \sqrt[3]{27}$ bằng:',
 '$3$', '$11$', '$-3$', '$7$', 'A',
 'Ta có $\sqrt[3]{-64} = -4,\; \sqrt[3]{125} = 5,\; \sqrt[3]{27} = 3$, nên $C = -4 + 2 \cdot 5 - 3 = 3$.', 'published'),

('g9_v50_c03_05', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_03', 'Chương III. CĂN BẬC HAI VÀ CĂN BẬC BA', 'practice', 'hard', 'v50_g9_c03_rationalize_conjugate',
 'Rút gọn biểu thức $M = \frac{4}{\sqrt{7} - \sqrt{3}} - \sqrt{28}$ ta được:',
 '$\sqrt{7} - \sqrt{3}$', '$\sqrt{3} - \sqrt{7}$', '$\sqrt{3} + \sqrt{7}$', '$-\sqrt{3} - \sqrt{7}$', 'B',
 'Trục căn thức ở mẫu: $\frac{4(\sqrt{7} + \sqrt{3})}{7 - 3} = \sqrt{7} + \sqrt{3}$ và $\sqrt{28} = 2\sqrt{7}$. Do đó $M = (\sqrt{7} + \sqrt{3}) - 2\sqrt{7} = \sqrt{3} - \sqrt{7}$.', 'published'),

('g9_v50_c03_06', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_03', 'Chương III. CĂN BẬC HAI VÀ CĂN BẬC BA', 'practice', 'hard', 'v50_g9_c03_nested_radical_perfect_sq',
 'Giá trị của biểu thức $N = \sqrt{11 - 4\sqrt{7}} - \sqrt{7}$ bằng:',
 '$2$', '$2 - 2\sqrt{7}$', '$-2$', '$2\sqrt{7} - 2$', 'C',
 'Ta có $11 - 4\sqrt{7} = 7 - 4\sqrt{7} + 4 = (\sqrt{7} - 2)^2$. Vì $\sqrt{7} > 2$ nên $N = (\sqrt{7} - 2) - \sqrt{7} = -2$.', 'published'),

('g9_v50_c03_07', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_03', 'Chương III. CĂN BẬC HAI VÀ CĂN BẬC BA', 'practice', 'hard', 'v50_g9_c03_simplify_algebraic_radical',
 'Với $x > 0$ và $x \ne 4$, biểu thức $Q = \frac{x + 2\sqrt{x}}{x - 4} - \frac{1}{\sqrt{x} - 2}$ rút gọn thành:',
 '$\frac{\sqrt{x} + 1}{\sqrt{x} - 2}$', '$\frac{\sqrt{x} - 1}{\sqrt{x} + 2}$', '$\frac{\sqrt{x}}{\sqrt{x} - 2}$', '$\frac{\sqrt{x} - 1}{\sqrt{x} - 2}$', 'D',
 'Phân tích $x + 2\sqrt{x} = \sqrt{x}(\sqrt{x} + 2)$ và $x - 4 = (\sqrt{x} - 2)(\sqrt{x} + 2)$, rút gọn được $Q = \frac{\sqrt{x}}{\sqrt{x} - 2} - \frac{1}{\sqrt{x} - 2} = \frac{\sqrt{x} - 1}{\sqrt{x} - 2}$.', 'published'),

('g9_v50_c03_08', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_03', 'Chương III. CĂN BẬC HAI VÀ CĂN BẬC BA', 'practice', 'hard', 'v50_g9_c03_radical_linear_equation',
 'Nghiệm của phương trình $\sqrt{4x - 8} - \sqrt{x - 2} = 3$ là:',
 '$x = 11$', '$x = 5$', '$x = 9$', '$x = 13$', 'A',
 'ĐKXĐ: $x \ge 2$. Biến đổi $2\sqrt{x - 2} - \sqrt{x - 2} = 3 \Leftrightarrow \sqrt{x - 2} = 3 \Leftrightarrow x - 2 = 9 \Leftrightarrow x = 11$ (thỏa mãn).', 'published'),

('g9_v50_c03_09', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_03', 'Chương III. CĂN BẬC HAI VÀ CĂN BẬC BA', 'practice', 'hard', 'v50_g9_c03_tsunami_speed_sqrt',
 'Tốc độ $v\text{ (m/s)}$ của sóng thần tại vùng biển có độ sâu $d\text{ (m)}$ được ước tính theo công thức $v = \sqrt{9{,}8 \cdot d}$. Ở vùng biển sâu $2\,000\text{ m}$, tốc độ sóng thần xấp xỉ bằng:',
 '$120\text{ m/s}$', '$140\text{ m/s}$', '$160\text{ m/s}$', '$196\text{ m/s}$', 'B',
 'Thay $d = 2\,000$ vào công thức ta được $v = \sqrt{9{,}8 \cdot 2\,000} = \sqrt{19\,600} = 140\text{ m/s}$.', 'published');

-- ============================================================================
-- Chương IV. HỆ THỨC LƯỢNG TRONG TAM GIÁC VUÔNG (CHP_KNTT_9_04) — 0E + 0M + 4H = 4
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g9_v50_c04_01', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_04', 'Chương IV. HỆ THỨC LƯỢNG TRONG TAM GIÁC VUÔNG', 'practice', 'hard', 'v50_g9_c04_tan_perimeter_hypotenuse',
 'Cho tam giác $ABC$ vuông tại $A$, biết $\tan B = \frac{3}{4}$ và chu vi tam giác $ABC$ bằng $36\text{ cm}$. Độ dài cạnh huyền $BC$ bằng:',
 '$12\text{ cm}$', '$18\text{ cm}$', '$15\text{ cm}$', '$20\text{ cm}$', 'C',
 'Vì $\tan B = \frac{AC}{AB} = \frac{3}{4}$, đặt $AC = 3k,\; AB = 4k$ ($k > 0$) thì $BC = \sqrt{(3k)^2 + (4k)^2} = 5k$. Chu vi $12k = 36 \Rightarrow k = 3$, suy ra $BC = 15\text{ cm}$.', 'published'),

('g9_v50_c04_02', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_04', 'Chương IV. HỆ THỨC LƯỢNG TRONG TAM GIÁC VUÔNG', 'practice', 'hard', 'v50_g9_c04_complementary_trig_identity',
 'Giá trị của biểu thức $E = \sin^2 22^\circ + \sin^2 68^\circ + \tan 35^\circ \cdot \tan 55^\circ - \frac{\sin 40^\circ}{\cos 50^\circ}$ bằng:',
 '$0$', '$2$', '$3$', '$1$', 'D',
 'Dùng tỉ số lượng giác hai góc phụ nhau: $\sin 68^\circ = \cos 22^\circ$, $\tan 55^\circ = \cot 35^\circ$, $\cos 50^\circ = \sin 40^\circ$. Suy ra $E = 1 + 1 - 1 = 1$.', 'published'),

('g9_v50_c04_03', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_04', 'Chương IV. HỆ THỨC LƯỢNG TRONG TAM GIÁC VUÔNG', 'practice', 'hard', 'v50_g9_c04_tower_height_two_angles',
 'Từ hai điểm $A, B$ thẳng hàng với chân tháp $C$ (cùng một phía so với $C$, $B$ nằm giữa $A$ và $C$) cách nhau $AB = 40\text{ m}$, người ta đo được góc nâng nhìn lên đỉnh tháp $D$ tại $A$ và $B$ lần lượt là $30^\circ$ và $45^\circ$. Chiều cao $CD$ của tháp (làm tròn đến hàng phần mười) là:',
 '$54{,}6\text{ m}$', '$48{,}5\text{ m}$', '$69{,}3\text{ m}$', '$27{,}3\text{ m}$', 'A',
 'Đặt $CD = h$. Ta có $CB = h\cot 45^\circ = h$, $CA = h\cot 30^\circ = h\sqrt{3}$. Suy ra $AB = h(\sqrt{3} - 1) = 40 \Rightarrow h = 20(\sqrt{3} + 1) \approx 54{,}6\text{ m}$.', 'published'),

('g9_v50_c04_04', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_04', 'Chương IV. HỆ THỨC LƯỢNG TRONG TAM GIÁC VUÔNG', 'practice', 'hard', 'v50_g9_c04_depression_angles_car',
 'Một người đứng trên sân thượng tòa nhà cao $30\text{ m}$ nhìn thấy một ô tô dưới mặt đất với góc hạ $30^\circ$. Sau $5$ giây, ô tô tiến thẳng về phía chân tòa nhà đến vị trí mà người đó nhìn thấy với góc hạ $60^\circ$. Quãng đường ô tô đi được trong $5$ giây đó bằng:',
 '$10\sqrt{3}\text{ m}$', '$20\sqrt{3}\text{ m}$', '$30\sqrt{3}\text{ m}$', '$15\sqrt{3}\text{ m}$', 'B',
 'Khoảng cách ban đầu và lúc sau từ ô tô đến chân tòa nhà lần lượt là $30\cot 30^\circ = 30\sqrt{3}\text{ m}$ và $30\cot 60^\circ = 10\sqrt{3}\text{ m}$. Quãng đường đi được là $30\sqrt{3} - 10\sqrt{3} = 20\sqrt{3}\text{ m}$.', 'published');

-- ============================================================================
-- Chương V. ĐƯỜNG TRÒN (CHP_KNTT_9_05) — 3E + 11M + 0H = 14
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g9_v50_c05_01', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_05', 'Chương V. ĐƯỜNG TRÒN', 'practice', 'easy', 'v50_g9_c05_point_circle_position',
 'Cho đường tròn $(O; 5\text{ cm})$ và điểm $M$ thỏa mãn $OM = 7\text{ cm}$. Khi đó điểm $M$:',
 'Nằm bên trong đường tròn $(O; 5\text{ cm})$', 'Nằm trên đường tròn $(O; 5\text{ cm})$', 'Nằm bên ngoài đường tròn $(O; 5\text{ cm})$', 'Trùng với tâm $O$', 'C',
 'Vì khoảng cách $OM = 7\text{ cm} > R = 5\text{ cm}$ nên điểm $M$ nằm bên ngoài đường tròn $(O; 5\text{ cm})$.', 'published'),

('g9_v50_c05_02', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_05', 'Chương V. ĐƯỜNG TRÒN', 'practice', 'easy', 'v50_g9_c05_circle_symmetry_count',
 'Khẳng định nào sau đây đúng về tính đối xứng của một đường tròn?',
 'Có vô số tâm đối xứng và đúng $1$ trục đối xứng', 'Có đúng $1$ tâm đối xứng và $2$ trục đối xứng', 'Không có tâm đối xứng nhưng có vô số trục đối xứng', 'Có đúng $1$ tâm đối xứng và vô số trục đối xứng', 'D',
 'Đường tròn có đúng $1$ tâm đối xứng là tâm của nó và có vô số trục đối xứng là mọi đường thẳng đi qua tâm.', 'published'),

('g9_v50_c05_03', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_05', 'Chương V. ĐƯỜNG TRÒN', 'practice', 'easy', 'v50_g9_c05_major_arc_measure',
 'Cho hai điểm $A, B$ thuộc đường tròn $(O)$ sao cho góc ở tâm $\widehat{AOB} = 70^\circ$. Số đo của cung lớn $AB$ bằng:',
 '$290^\circ$', '$110^\circ$', '$220^\circ$', '$140^\circ$', 'A',
 'Số đo cung nhỏ $AB$ bằng góc ở tâm $\widehat{AOB} = 70^\circ$, nên số đo cung lớn $AB$ là $360^\circ - 70^\circ = 290^\circ$.', 'published'),

('g9_v50_c05_04', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_05', 'Chương V. ĐƯỜNG TRÒN', 'practice', 'medium', 'v50_g9_c05_chord_distance_pythagoras',
 'Cho đường tròn $(O; 10\text{ cm})$ có dây $AB = 16\text{ cm}$. Khoảng cách từ tâm $O$ đến dây $AB$ bằng:',
 '$8\text{ cm}$', '$6\text{ cm}$', '$4\text{ cm}$', '$12\text{ cm}$', 'B',
 'Gọi $H$ là trung điểm $AB$ thì $OH \perp AB$ và $AH = 8\text{ cm}$. Theo định lí Pythagore trong $\triangle OHA$ vuông tại $H$: $OH = \sqrt{10^2 - 8^2} = 6\text{ cm}$.', 'published'),

('g9_v50_c05_05', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_05', 'Chương V. ĐƯỜNG TRÒN', 'practice', 'medium', 'v50_g9_c05_arc_length_formula',
 'Độ dài cung $120^\circ$ của đường tròn có bán kính $R = 9\text{ cm}$ bằng:',
 '$3\pi\text{ cm}$', '$9\pi\text{ cm}$', '$6\pi\text{ cm}$', '$12\pi\text{ cm}$', 'C',
 'Áp dụng công thức độ dài cung tròn: $l = \frac{n}{180}\pi R = \frac{120}{180}\pi \cdot 9 = 6\pi\text{ cm}$.', 'published'),

('g9_v50_c05_06', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_05', 'Chương V. ĐƯỜNG TRÒN', 'practice', 'medium', 'v50_g9_c05_paper_fan_sector_area',
 'Một chiếc quạt giấy khi mở hết cỡ tạo thành hình quạt tròn có bán kính $12\text{ cm}$ và góc ở tâm $150^\circ$. Diện tích phần mặt quạt bằng:',
 '$30\pi\text{ cm}^2$', '$45\pi\text{ cm}^2$', '$72\pi\text{ cm}^2$', '$60\pi\text{ cm}^2$', 'D',
 'Diện tích hình quạt tròn là $S = \frac{n}{360}\pi R^2 = \frac{150}{360}\pi \cdot 12^2 = 60\pi\text{ cm}^2$.', 'published'),

('g9_v50_c05_07', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_05', 'Chương V. ĐƯỜNG TRÒN', 'practice', 'medium', 'v50_g9_c05_dvd_annulus_area',
 'Một chiếc đĩa DVD có dạng hình vành khuyên với bán kính vòng ngoài $R = 6\text{ cm}$ và bán kính lỗ tròn ở tâm $r = 2\text{ cm}$. Diện tích mặt đĩa hình vành khuyên bằng:',
 '$32\pi\text{ cm}^2$', '$16\pi\text{ cm}^2$', '$40\pi\text{ cm}^2$', '$28\pi\text{ cm}^2$', 'A',
 'Diện tích hình vành khuyên là $S = \pi(R^2 - r^2) = \pi(6^2 - 2^2) = 32\pi\text{ cm}^2$.', 'published'),

('g9_v50_c05_08', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_05', 'Chương V. ĐƯỜNG TRÒN', 'practice', 'medium', 'v50_g9_c05_line_circle_common_points',
 'Cho đường tròn $(O; 6\text{ cm})$ và đường thẳng $d$ cách tâm $O$ một khoảng bằng $4{,}5\text{ cm}$. Số điểm chung của đường thẳng $d$ và đường tròn $(O)$ là:',
 '$1$', '$2$', '$0$', 'Vô số', 'B',
 'Vì khoảng cách từ tâm $O$ đến $d$ là $4{,}5\text{ cm} < R = 6\text{ cm}$ nên đường thẳng $d$ cắt đường tròn $(O)$ tại $2$ điểm phân biệt.', 'published'),

('g9_v50_c05_09', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_05', 'Chương V. ĐƯỜNG TRÒN', 'practice', 'medium', 'v50_g9_c05_tangent_segment_length',
 'Từ điểm $M$ nằm ngoài đường tròn $(O; 5\text{ cm})$ sao cho $OM = 13\text{ cm}$, kẻ tiếp tuyến $MA$ đến $(O)$ ($A$ là tiếp điểm). Độ dài đoạn thẳng $MA$ bằng:',
 '$8\text{ cm}$', '$10\text{ cm}$', '$12\text{ cm}$', '$\sqrt{194}\text{ cm}$', 'C',
 'Vì $MA$ là tiếp tuyến tại $A$ nên $OA \perp MA$. Áp dụng định lí Pythagore trong $\triangle OAM$ vuông tại $A$: $MA = \sqrt{13^2 - 5^2} = 12\text{ cm}$.', 'published'),

('g9_v50_c05_10', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_05', 'Chương V. ĐƯỜNG TRÒN', 'practice', 'medium', 'v50_g9_c05_two_tangents_central_angle',
 'Từ điểm $P$ nằm ngoài đường tròn $(O)$, kẻ hai tiếp tuyến $PA, PB$ đến $(O)$ ($A, B$ là hai tiếp điểm) sao cho $\widehat{APB} = 64^\circ$. Số đo góc $\widehat{AOB}$ bằng:',
 '$64^\circ$', '$128^\circ$', '$90^\circ$', '$116^\circ$', 'D',
 'Trong tứ giác $OAPB$ có $\widehat{OAP} = \widehat{OBP} = 90^\circ$, nên $\widehat{AOB} = 180^\circ - \widehat{APB} = 180^\circ - 64^\circ = 116^\circ$.', 'published'),

('g9_v50_c05_11', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_05', 'Chương V. ĐƯỜNG TRÒN', 'practice', 'medium', 'v50_g9_c05_two_tangents_equilateral_perim',
 'Từ điểm $S$ nằm ngoài đường tròn $(O)$, kẻ hai tiếp tuyến $SA, SB$ ($A, B$ là các tiếp điểm) biết $SA = 9\text{ cm}$ và $\widehat{ASB} = 60^\circ$. Chu vi tam giác $SAB$ bằng:',
 '$27\text{ cm}$', '$18\text{ cm}$', '$36\text{ cm}$', '$24\text{ cm}$', 'A',
 'Theo tính chất hai tiếp tuyến cắt nhau, $SA = SB = 9\text{ cm}$. Tam giác $SAB$ cân tại $S$ có $\widehat{ASB} = 60^\circ$ nên là tam giác đều, chu vi bằng $3 \cdot 9 = 27\text{ cm}$.', 'published'),

('g9_v50_c05_12', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_05', 'Chương V. ĐƯỜNG TRÒN', 'practice', 'medium', 'v50_g9_c05_two_circles_intersecting',
 'Cho hai đường tròn $(O; 8\text{ cm})$ và $(O''; 5\text{ cm})$ có khoảng cách hai tâm $OO'' = 10\text{ cm}$. Vị trí tương đối của hai đường tròn là:',
 'Tiếp xúc ngoài', 'Cắt nhau', 'Ở ngoài nhau', 'Đựng nhau', 'B',
 'Ta có $R - r = 8 - 5 = 3\text{ cm}$ và $R + r = 8 + 5 = 13\text{ cm}$. Vì $3 < 10 < 13$ nên hai đường tròn cắt nhau.', 'published'),

('g9_v50_c05_13', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_05', 'Chương V. ĐƯỜNG TRÒN', 'practice', 'medium', 'v50_g9_c05_two_circles_internal_tangent',
 'Hai đường tròn $(O; 9\text{ cm})$ và $(O''; 4\text{ cm})$ tiếp xúc trong với nhau. Khoảng cách giữa hai tâm $OO''$ bằng:',
 '$13\text{ cm}$', '$36\text{ cm}$', '$5\text{ cm}$', '$6{,}5\text{ cm}$', 'C',
 'Khi hai đường tròn tiếp xúc trong, khoảng cách giữa hai tâm bằng hiệu hai bán kính: $OO'' = R - r = 9 - 4 = 5\text{ cm}$.', 'published'),

('g9_v50_c05_14', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_05', 'Chương V. ĐƯỜNG TRÒN', 'practice', 'medium', 'v50_g9_c05_find_angle_from_arc_length',
 'Trên đường tròn có bán kính $R = 15\text{ cm}$, một cung tròn có độ dài bằng $5\pi\text{ cm}$. Số đo góc ở tâm chắn cung đó bằng:',
 '$30^\circ$', '$45^\circ$', '$90^\circ$', '$60^\circ$', 'D',
 'Từ công thức $l = \frac{n}{180}\pi R$, suy ra $n = \frac{180 \cdot l}{\pi R} = \frac{180 \cdot 5\pi}{15\pi} = 60^\circ$.', 'published');

-- Plan 3 - Stage 3.2 (Part 2, v50): Grade 9 (Toán 9 - KNTT HK2: Chương VI..X) Balance Pack
-- Adds 80 verified SGK Toán 9 KNTT questions across CHP_KNTT_9_07..11
-- Distribution: 37 easy + 26 medium + 17 hard = 80 rows
--   CHP_KNTT_9_07:  8 easy +  0 medium + 2 hard = 10
--   CHP_KNTT_9_08:  0 easy + 13 medium + 6 hard = 19
--   CHP_KNTT_9_09: 19 easy +  1 medium + 1 hard = 21
--   CHP_KNTT_9_10:  0 easy + 10 medium + 5 hard = 15
--   CHP_KNTT_9_11: 10 easy +  2 medium + 3 hard = 15
-- Balanced correct_opt: 20 A, 20 B, 20 C, 20 D

-- ============================================================================
-- Chương VI. HÀM SỐ $y = ax^2$ ($a \ne 0$). PHƯƠNG TRÌNH BẬC HAI MỘT ẨN (CHP_KNTT_9_07)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g9_v50_c07_01', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_07', 'Chương VI. HÀM SỐ $y = ax^2$ ($a \ne 0$). PHƯƠNG TRÌNH BẬC HAI MỘT ẨN', 'practice', 'easy', 'v50_g9_c07_parabola_eval_neg',
 'Cho hàm số $y = \frac{1}{2}x^2$. Giá trị của $y$ tại $x = -4$ là:',
 '$8$', '$-8$', '$16$', '$-4$', 'A',
 'Thay $x = -4$ vào hàm số $y = \frac{1}{2}x^2$, ta được $y = \frac{1}{2} \cdot (-4)^2 = \frac{1}{2} \cdot 16 = 8$.', 'published'),

('g9_v50_c07_02', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_07', 'Chương VI. HÀM SỐ $y = ax^2$ ($a \ne 0$). PHƯƠNG TRÌNH BẬC HAI MỘT ẨN', 'practice', 'easy', 'v50_g9_c07_parabola_point_check',
 'Điểm nào sau đây thuộc đồ thị hàm số $y = -3x^2$?',
 '$A(2; 12)$', '$B(3; -27)$', '$C(-1; 3)$', '$D(-2; -6)$', 'B',
 'Với $x = 3$, ta có $y = -3 \cdot 3^2 = -27$, nên điểm $B(3; -27)$ thuộc đồ thị hàm số.', 'published'),

('g9_v50_c07_03', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_07', 'Chương VI. HÀM SỐ $y = ax^2$ ($a \ne 0$). PHƯƠNG TRÌNH BẬC HAI MỘT ẨN', 'practice', 'easy', 'v50_g9_c07_parabola_position_ox',
 'Đồ thị hàm số $y = \frac{3}{4}x^2$ có đặc điểm nào sau đây?',
 'Nằm hoàn toàn phía dưới trục hoành $Ox$', 'Nhận trục hoành $Ox$ làm trục đối xứng', 'Nằm phía trên trục hoành $Ox$ và đi qua gốc tọa độ $O(0; 0)$', 'Không đi qua gốc tọa độ $O(0; 0)$', 'C',
 'Vì $a = \frac{3}{4} > 0$ nên parabol $y = \frac{3}{4}x^2$ nhận $Oy$ làm trục đối xứng, đi qua $O(0;0)$ và nằm phía trên trục hoành $Ox$.', 'published'),

('g9_v50_c07_04', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_07', 'Chương VI. HÀM SỐ $y = ax^2$ ($a \ne 0$). PHƯƠNG TRÌNH BẬC HAI MỘT ẨN', 'practice', 'easy', 'v50_g9_c07_quad_coefficients',
 'Các hệ số $a,\; b,\; c$ của phương trình bậc hai $2x^2 - 7x + 5 = 0$ lần lượt là:',
 '$a = 2;\; b = 7;\; c = 5$', '$a = 2;\; b = 5;\; c = -7$', '$a = -7;\; b = 2;\; c = 5$', '$a = 2;\; b = -7;\; c = 5$', 'D',
 'So sánh với dạng chuẩn $ax^2 + bx + c = 0$, ta xác định được $a = 2,\; b = -7,\; c = 5$.', 'published'),

('g9_v50_c07_05', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_07', 'Chương VI. HÀM SỐ $y = ax^2$ ($a \ne 0$). PHƯƠNG TRÌNH BẬC HAI MỘT ẨN', 'practice', 'easy', 'v50_g9_c07_quad_discriminant',
 'Biệt thức $\Delta$ của phương trình $3x^2 - 5x - 2 = 0$ bằng:',
 '$49$', '$1$', '$-1$', '$37$', 'A',
 'Ta có $\Delta = b^2 - 4ac = (-5)^2 - 4 \cdot 3 \cdot (-2) = 25 + 24 = 49$.', 'published'),

('g9_v50_c07_06', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_07', 'Chương VI. HÀM SỐ $y = ax^2$ ($a \ne 0$). PHƯƠNG TRÌNH BẬC HAI MỘT ẨN', 'practice', 'easy', 'v50_g9_c07_quad_mental_sum_zero',
 'Phương trình $4x^2 - 9x + 5 = 0$ có hai nghiệm là:',
 '$x_1 = -1;\; x_2 = \frac{5}{4}$', '$x_1 = 1;\; x_2 = \frac{5}{4}$', '$x_1 = 1;\; x_2 = -\frac{5}{4}$', '$x_1 = -1;\; x_2 = -\frac{5}{4}$', 'B',
 'Vì $a + b + c = 4 + (-9) + 5 = 0$ nên phương trình có hai nghiệm $x_1 = 1$ và $x_2 = \frac{c}{a} = \frac{5}{4}$.', 'published'),

('g9_v50_c07_07', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_07', 'Chương VI. HÀM SỐ $y = ax^2$ ($a \ne 0$). PHƯƠNG TRÌNH BẬC HAI MỘT ẨN', 'practice', 'easy', 'v50_g9_c07_viete_sum_product',
 'Gọi $x_1, x_2$ là hai nghiệm của phương trình $x^2 - 6x + 8 = 0$. Tổng $x_1 + x_2$ và tích $x_1 x_2$ lần lượt bằng:',
 '$-6$ và $8$', '$6$ và $-8$', '$6$ và $8$', '$8$ và $6$', 'C',
 'Phương trình có $\Delta'' = 9 - 8 = 1 > 0$. Theo định lí Viète: $x_1 + x_2 = -\frac{b}{a} = 6$ và $x_1 x_2 = \frac{c}{a} = 8$.', 'published'),

('g9_v50_c07_08', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_07', 'Chương VI. HÀM SỐ $y = ax^2$ ($a \ne 0$). PHƯƠNG TRÌNH BẬC HAI MỘT ẨN', 'practice', 'easy', 'v50_g9_c07_quad_incomplete_roots',
 'Tập nghiệm của phương trình $x^2 - 12 = 0$ là:',
 '$\{2\sqrt{3}\}$', '$\{-6;\; 6\}$', '$\{-3\sqrt{2};\; 3\sqrt{2}\}$', '$\{-2\sqrt{3};\; 2\sqrt{3}\}$', 'D',
 'Ta có $x^2 = 12 \Leftrightarrow x = \pm\sqrt{12} = \pm 2\sqrt{3}$, nên tập nghiệm là $\{-2\sqrt{3};\; 2\sqrt{3}\}$.', 'published'),

('g9_v50_c07_09', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_07', 'Chương VI. HÀM SỐ $y = ax^2$ ($a \ne 0$). PHƯƠNG TRÌNH BẬC HAI MỘT ẨN', 'practice', 'hard', 'v50_g9_c07_param_root_diff',
 'Tìm giá trị của tham số $m$ để phương trình $x^2 - 2(m - 1)x + m^2 - 3m = 0$ có hai nghiệm phân biệt $x_1, x_2$ thỏa mãn $|x_1 - x_2| = 4$:',
 '$m = 3$', '$m = 5$', '$m = 1$', '$m = -3$', 'A',
 'Ta có $\Delta'' = (m - 1)^2 - (m^2 - 3m) = m + 1 > 0 \Leftrightarrow m > -1$. Từ $(x_1 - x_2)^2 = (x_1 + x_2)^2 - 4x_1 x_2 = 4\Delta'' = 4(m + 1) = 16 \Rightarrow m = 3$ (thỏa mãn).', 'published'),

('g9_v50_c07_10', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_07', 'Chương VI. HÀM SỐ $y = ax^2$ ($a \ne 0$). PHƯƠNG TRÌNH BẬC HAI MỘT ẨN', 'practice', 'hard', 'v50_g9_c07_word_joint_work',
 'Hai đội công nhân cùng lát gạch sân trường thì sau $12$ ngày hoàn thành công việc. Nếu làm riêng thì đội thứ nhất hoàn thành sớm hơn đội thứ hai $10$ ngày. Hỏi nếu làm riêng, đội thứ nhất cần bao nhiêu ngày để hoàn thành công việc?',
 '$18$ ngày', '$20$ ngày', '$24$ ngày', '$30$ ngày', 'B',
 'Gọi thời gian đội thứ nhất làm riêng là $x$ ngày ($x > 12$). Ta có $\frac{1}{x} + \frac{1}{x + 10} = \frac{1}{12} \Leftrightarrow x^2 - 14x - 120 = 0 \Rightarrow x = 20$ ngày.', 'published');

-- ============================================================================
-- Chương VII. TẦN SỐ VÀ TẦN SỐ TƯƠNG ĐỐI (CHP_KNTT_9_08)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g9_v50_c08_01', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_08', 'Chương VII. TẦN SỐ VÀ TẦN SỐ TƯƠNG ĐỐI', 'practice', 'medium', 'v50_g9_c08_rel_freq_pct',
 'Khảo sát môn thể thao yêu thích của $40$ học sinh lớp 9A, có $14$ học sinh chọn môn cầu lông. Tần số tương đối của giá trị cầu lông là:',
 '$28\%$', '$32\%$', '$35\%$', '$40\%$', 'C',
 'Tần số tương đối là $f = \frac{14}{40} \cdot 100\% = 35\%$.', 'published'),

('g9_v50_c08_02', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_08', 'Chương VII. TẦN SỐ VÀ TẦN SỐ TƯƠNG ĐỐI', 'practice', 'medium', 'v50_g9_c08_find_sample_size',
 'Trong bảng thống kê số quyển sách đọc trong tháng của học sinh khối 9, giá trị $3$ quyển có tần số là $18$ và tần số tương đối là $22{,}5\%$. Tổng số học sinh được khảo sát là:',
 '$60$', '$72$', '$90$', '$80$', 'D',
 'Tổng số học sinh được khảo sát là $N = \frac{18}{22{,}5\%} = \frac{18}{0{,}225} = 80$ học sinh.', 'published'),

('g9_v50_c08_03', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_08', 'Chương VII. TẦN SỐ VÀ TẦN SỐ TƯƠNG ĐỐI', 'practice', 'medium', 'v50_g9_c08_pie_angle_from_pct',
 'Trên biểu đồ hình quạt tròn biểu diễn kết quả thi thử môn Toán vào lớp 10, hình quạt biểu thị nhóm đạt điểm Giỏi chiếm $15\%$. Số đo cung (góc ở tâm) của hình quạt này là:',
 '$54^\circ$', '$45^\circ$', '$60^\circ$', '$36^\circ$', 'A',
 'Góc ở tâm của hình quạt tương ứng là $15\% \cdot 360^\circ = 54^\circ$.', 'published'),

('g9_v50_c08_04', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_08', 'Chương VII. TẦN SỐ VÀ TẦN SỐ TƯƠNG ĐỐI', 'practice', 'medium', 'v50_g9_c08_freq_from_pie_angle',
 'Biểu đồ hình quạt tròn thống kê phương tiện đi học của $50$ học sinh cho thấy hình quạt biểu diễn nhóm đi xe đạp có góc ở tâm bằng $108^\circ$. Số học sinh đi xe đạp là:',
 '$12$', '$15$', '$18$', '$20$', 'B',
 'Tần số tương đối là $\frac{108^\circ}{360^\circ} = 30\%$, nên số học sinh đi xe đạp là $50 \cdot 30\% = 15$ học sinh.', 'published'),

('g9_v50_c08_05', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_08', 'Chương VII. TẦN SỐ VÀ TẦN SỐ TƯƠNG ĐỐI', 'practice', 'medium', 'v50_g9_c08_missing_rel_freq',
 'Bảng tần số tương đối về thời gian tự học mỗi tối của học sinh lớp 9B gồm bốn mức với các tần số tương đối lần lượt là $12\%$, $28\%$, $35\%$ và $x\%$. Giá trị của $x$ là:',
 '$15$', '$20$', '$25$', '$30$', 'C',
 'Vì tổng các tần số tương đối bằng $100\%$ nên $x = 100 - (12 + 28 + 35) = 25$.', 'published'),

('g9_v50_c08_06', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_08', 'Chương VII. TẦN SỐ VÀ TẦN SỐ TƯƠNG ĐỐI', 'practice', 'medium', 'v50_g9_c08_grouped_count_at_least',
 'Chiều cao ($\text{cm}$) của $36$ học sinh được ghép thành $4$ nhóm $[150; 155)$, $[155; 160)$, $[160; 165)$, $[165; 170)$ với tần số lần lượt là $5;\; 11;\; 13;\; 7$. Số học sinh có chiều cao từ $160\text{ cm}$ trở lên là:',
 '$13$', '$16$', '$18$', '$20$', 'D',
 'Các học sinh cao từ $160\text{ cm}$ trở lên thuộc hai nhóm $[160; 165)$ và $[165; 170)$, nên có $13 + 7 = 20$ học sinh.', 'published'),

('g9_v50_c08_07', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_08', 'Chương VII. TẦN SỐ VÀ TẦN SỐ TƯƠNG ĐỐI', 'practice', 'medium', 'v50_g9_c08_grouped_rel_freq',
 'Kiểm tra tuổi thọ (giờ) của $50$ bóng đèn LED, nhóm $[900; 1000)$ có tần số bằng $16$. Tần số tương đối ghép nhóm của nhóm $[900; 1000)$ là:',
 '$32\%$', '$16\%$', '$36\%$', '$28\%$', 'A',
 'Tần số tương đối ghép nhóm của nhóm $[900; 1000)$ là $\frac{16}{50} \cdot 100\% = 32\%$.', 'published'),

('g9_v50_c08_08', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_08', 'Chương VII. TẦN SỐ VÀ TẦN SỐ TƯƠNG ĐỐI', 'practice', 'medium', 'v50_g9_c08_group_width_calc',
 'Một mẫu số liệu về quãng đường chạy ($\text{km}$) có các giá trị từ $10$ đến dưới $50$ được chia thành $5$ nhóm có độ dài bằng nhau bắt đầu từ $[10; a)$. Độ dài mỗi nhóm và nhóm đầu tiên là:',
 'Độ dài $10$, nhóm $[10; 20)$', 'Độ dài $8$, nhóm $[10; 18)$', 'Độ dài $5$, nhóm $[10; 15)$', 'Độ dài $8$, nhóm $[10; 18]$', 'B',
 'Độ dài mỗi nhóm là $\frac{50 - 10}{5} = 8$, do đó nhóm đầu tiên là nửa khoảng $[10; 18)$.', 'published'),

('g9_v50_c08_09', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_08', 'Chương VII. TẦN SỐ VÀ TẦN SỐ TƯƠNG ĐỐI', 'practice', 'medium', 'v50_g9_c08_tally_half_open_interval',
 'Điểm kiểm tra của $16$ học sinh là: $5{,}5;\; 6;\; 7;\; 8{,}5;\; 9;\; 7{,}5;\; 6{,}5;\; 8;\; 7;\; 9{,}5;\; 8{,}5;\; 6;\; 7{,}5;\; 8;\; 9;\; 7{,}25$. Tần số của nhóm $[7; 9)$ là:',
 '$7$', '$8$', '$9$', '$11$', 'C',
 'Nhóm $[7; 9)$ gồm các giá trị $x$ thỏa $7 \le x < 9$: $7;\; 8{,}5;\; 7{,}5;\; 8;\; 7;\; 8{,}5;\; 7{,}5;\; 8;\; 7{,}25$, có $9$ giá trị (không tính $9$).', 'published'),

('g9_v50_c08_10', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_08', 'Chương VII. TẦN SỐ VÀ TẦN SỐ TƯƠNG ĐỐI', 'practice', 'medium', 'v50_g9_c08_diff_two_groups',
 'Khảo sát $120$ học sinh khối 9 về thời gian sử dụng điện thoại mỗi ngày, nhóm $[1; 2)$ giờ chiếm $42{,}5\%$ và nhóm $[2; 3)$ giờ chiếm $17{,}5\%$. Số học sinh ở nhóm $[1; 2)$ giờ nhiều hơn nhóm $[2; 3)$ giờ là:',
 '$24$ học sinh', '$25$ học sinh', '$36$ học sinh', '$30$ học sinh', 'D',
 'Hiệu tỉ lệ phần trăm là $42{,}5\% - 17{,}5\% = 25\%$, tương ứng $120 \cdot 25\% = 30$ học sinh.', 'published'),

('g9_v50_c08_11', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_08', 'Chương VII. TẦN SỐ VÀ TẦN SỐ TƯƠNG ĐỐI', 'practice', 'medium', 'v50_g9_c08_proportion_freq_relfreq',
 'Trong một bảng thống kê cân nặng học sinh, nhóm $[40; 45)$ có tần số là $18$ và tần số tương đối $24\%$. Biết nhóm $[45; 50)$ có tần số tương đối $36\%$, tần số của nhóm $[45; 50)$ là:',
 '$27$', '$24$', '$30$', '$32$', 'A',
 'Tổng số học sinh là $N = \frac{18}{24\%} = 75$, suy ra tần số nhóm $[45; 50)$ là $75 \cdot 36\% = 27$.', 'published'),

('g9_v50_c08_12', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_08', 'Chương VII. TẦN SỐ VÀ TẦN SỐ TƯƠNG ĐỐI', 'practice', 'medium', 'v50_g9_c08_cumulative_pct_below',
 'Thời gian hoàn thành đề thi thử (phút) của một nhóm thí sinh được ghi nhận theo $5$ nhóm $[40; 50)$, $[50; 60)$, $[60; 70)$, $[70; 80)$, $[80; 90)$ với tần số lần lượt là $4;\; 10;\; 14;\; 8;\; 4$. Tỉ lệ thí sinh hoàn thành bài thi dưới $60$ phút là:',
 '$25\%$', '$35\%$', '$40\%$', '$30\%$', 'B',
 'Tổng số thí sinh là $4 + 10 + 14 + 8 + 4 = 40$. Số thí sinh làm dưới $60$ phút là $4 + 10 = 14$, chiếm $\frac{14}{40} \cdot 100\% = 35\%$.', 'published'),

('g9_v50_c08_13', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_08', 'Chương VII. TẦN SỐ VÀ TẦN SỐ TƯƠNG ĐỐI', 'practice', 'medium', 'v50_g9_c08_pie_angle_diff',
 'Trong một cuộc khảo sát $500$ khách hàng về chất lượng dịch vụ, có $125$ người đánh giá Rất tốt và $75$ người đánh giá Trung bình. Khi vẽ biểu đồ hình quạt tròn, góc ở tâm của hình quạt Rất tốt lớn hơn hình quạt Trung bình bao nhiêu độ?',
 '$18^\circ$', '$27^\circ$', '$36^\circ$', '$54^\circ$', 'C',
 'Hiệu tần số là $125 - 75 = 50$, chiếm $\frac{50}{500} = 10\%$ tổng số, nên hiệu góc ở tâm là $10\% \cdot 360^\circ = 36^\circ$.', 'published'),

('g9_v50_c08_14', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_08', 'Chương VII. TẦN SỐ VÀ TẦN SỐ TƯƠNG ĐỐI', 'practice', 'hard', 'v50_g9_c08_two_unknowns_diff_pct',
 'Bảng tần số ghép nhóm thống kê điểm môn Văn của $60$ học sinh gồm $5$ nhóm có tần số lần lượt là $8;\; x;\; 18;\; y;\; 6$. Biết tần số tương đối của nhóm thứ hai lớn hơn nhóm thứ tư là $10\%$. Giá trị của $x$ và $y$ là:',
 '$x = 18;\; y = 10$', '$x = 16;\; y = 12$', '$x = 19;\; y = 9$', '$x = 17;\; y = 11$', 'D',
 'Ta có $x + y = 60 - (8 + 18 + 6) = 28$ và $x - y = 10\% \cdot 60 = 6$. Giải hệ thu được $x = 17,\; y = 11$.', 'published'),

('g9_v50_c08_15', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_08', 'Chương VII. TẦN SỐ VÀ TẦN SỐ TƯƠNG ĐỐI', 'practice', 'hard', 'v50_g9_c08_add_samples_target_pct',
 'Ban đầu, trong $40$ bài thi có $12$ bài thuộc nhóm điểm $[8; 10)$. Sau khi chấm bổ sung thêm $k$ bài thi nữa và cả $k$ bài này đều đạt điểm thuộc nhóm $[8; 10)$, tần số tương đối của nhóm $[8; 10)$ tăng lên thành $44\%$. Giá trị của $k$ là:',
 '$k = 10$', '$k = 8$', '$k = 12$', '$k = 14$', 'A',
 'Theo đề bài ta có $\frac{12 + k}{40 + k} = \frac{44}{100} = \frac{11}{25} \Leftrightarrow 25(12 + k) = 11(40 + k) \Leftrightarrow 14k = 140 \Leftrightarrow k = 10$.', 'published'),

('g9_v50_c08_16', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_08', 'Chương VII. TẦN SỐ VÀ TẦN SỐ TƯƠNG ĐỐI', 'practice', 'hard', 'v50_g9_c08_combine_two_classes',
 'Lớp 9A có $45$ học sinh, trong đó $20\%$ đạt điểm Toán thuộc nhóm $[8; 10)$. Lớp 9B có $55$ học sinh, trong đó $40\%$ đạt điểm Toán thuộc nhóm $[8; 10)$. Nếu gộp chung cả hai lớp thì tần số tương đối của nhóm $[8; 10)$ là:',
 '$30\%$', '$31\%$', '$32\%$', '$35\%$', 'B',
 'Số học sinh nhóm $[8; 10)$ là $45 \cdot 20\% + 55 \cdot 40\% = 9 + 22 = 31$ trên tổng $45 + 55 = 100$ học sinh, nên tần số tương đối là $31\%$.', 'published'),

('g9_v50_c08_17', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_08', 'Chương VII. TẦN SỐ VÀ TẦN SỐ TƯƠNG ĐỐI', 'practice', 'hard', 'v50_g9_c08_ratio_three_groups',
 'Thống kê cân nặng của một lô cam gồm $4$ nhóm khối lượng. Biết nhóm nhỏ nhất có $20$ quả và chiếm $25\%$ tổng số cam; ba nhóm còn lại có tần số tỉ lệ với $2 : 3 : 5$. Tần số của nhóm có nhiều cam nhất là:',
 '$18$', '$24$', '$30$', '$36$', 'C',
 'Tổng số cam là $\frac{20}{25\%} = 80$ quả, nên ba nhóm còn lại có $80 - 20 = 60$ quả. Nhóm lớn nhất ứng với $5$ phần nên có $60 \cdot \frac{5}{2 + 3 + 5} = 30$ quả.', 'published'),

('g9_v50_c08_18', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_08', 'Chương VII. TẦN SỐ VÀ TẦN SỐ TƯƠNG ĐỐI', 'practice', 'hard', 'v50_g9_c08_pie_algebraic_angles',
 'Một biểu đồ hình quạt tròn gồm $4$ hình quạt biểu diễn $4$ mức xếp loại Hạnh kiểm với số đo góc ở tâm lần lượt là $2x^\circ$, $3x^\circ$, $4x^\circ$ và $(3x + 36)^\circ$. Tần số tương đối của nhóm ứng với góc $4x^\circ$ là:',
 '$25\%$', '$27{,}5\%$', '$32{,}5\%$', '$30\%$', 'D',
 'Tổng góc ở tâm bằng $360^\circ \Rightarrow 12x + 36 = 360 \Leftrightarrow x = 27$. Góc $4x^\circ = 108^\circ$, ứng với tần số tương đối $\frac{108}{360} \cdot 100\% = 30\%$.', 'published'),

('g9_v50_c08_19', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_08', 'Chương VII. TẦN SỐ VÀ TẦN SỐ TƯƠNG ĐỐI', 'practice', 'hard', 'v50_g9_c08_min_sample_size_from_pcts',
 'Bảng tần số tương đối về kết quả chạy bền của một nhóm học sinh gồm bốn mức lần lượt là $15\%$, $22{,}5\%$, $35\%$ và $27{,}5\%$. Số học sinh ít nhất có thể có trong nhóm khảo sát này là:',
 '$40$', '$20$', '$80$', '$100$', 'A',
 'Đổi sang phân số tối giản: $15\% = \frac{3}{20},\; 22{,}5\% = \frac{9}{40},\; 35\% = \frac{7}{20},\; 27{,}5\% = \frac{11}{40}$. Để mọi tần số đều nguyên, $N$ phải chia hết cho $\text{BCNN}(20, 40) = 40$, nên $N_{\min} = 40$.', 'published');

-- ============================================================================
-- Chương VIII. XÁC SUẤT CỦA BIẾN CỐ TRONG MỘT SỐ MÔ HÌNH XÁC SUẤT ĐƠN GIẢN (CHP_KNTT_9_09)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g9_v50_c09_01', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_09', 'Chương VIII. XÁC SUẤT CỦA BIẾN CỐ TRONG MỘT SỐ MÔ HÌNH XÁC SUẤT ĐƠN GIẢN', 'practice', 'easy', 'v50_g9_c09_sample_space_one_die',
 'Gieo một con xúc xắc cân đối và đồng chất một lần. Số phần tử của không gian mẫu $\Omega$ là:',
 '$2$', '$6$', '$12$', '$36$', 'B',
 'Không gian mẫu là $\Omega = \{1;\; 2;\; 3;\; 4;\; 5;\; 6\}$, gồm $n(\Omega) = 6$ kết quả có thể xảy ra.', 'published'),

('g9_v50_c09_02', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_09', 'Chương VIII. XÁC SUẤT CỦA BIẾN CỐ TRONG MỘT SỐ MÔ HÌNH XÁC SUẤT ĐƠN GIẢN', 'practice', 'easy', 'v50_g9_c09_sample_space_two_coins',
 'Tung một đồng xu cân đối và đồng chất $2$ lần liên tiếp. Số kết quả có thể xảy ra của phép thử là:',
 '$2$', '$3$', '$4$', '$6$', 'C',
 'Không gian mẫu là $\Omega = \{SS;\; SN;\; NS;\; NN\}$, có $n(\Omega) = 4$ kết quả đồng khả năng.', 'published'),

('g9_v50_c09_03', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_09', 'Chương VIII. XÁC SUẤT CỦA BIẾN CỐ TRONG MỘT SỐ MÔ HÌNH XÁC SUẤT ĐƠN GIẢN', 'practice', 'easy', 'v50_g9_c09_die_even_prob',
 'Gieo một con xúc xắc cân đối và đồng chất một lần. Xác suất của biến cố $A$: \"Số chấm xuất hiện là số chẵn\" bằng:',
 '$\frac{1}{6}$', '$\frac{1}{3}$', '$\frac{2}{3}$', '$\frac{1}{2}$', 'D',
 'Có $3$ kết quả thuận lợi là $\{2;\; 4;\; 6\}$ trên tổng số $6$ kết quả đồng khả năng, nên $P(A) = \frac{3}{6} = \frac{1}{2}$.', 'published'),

('g9_v50_c09_04', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_09', 'Chương VIII. XÁC SUẤT CỦA BIẾN CỐ TRONG MỘT SỐ MÔ HÌNH XÁC SUẤT ĐƠN GIẢN', 'practice', 'easy', 'v50_g9_c09_die_greater_four',
 'Gieo một con xúc xắc cân đối và đồng chất một lần. Xác suất để mặt xuất hiện có số chấm lớn hơn $4$ là:',
 '$\frac{1}{3}$', '$\frac{1}{2}$', '$\frac{1}{6}$', '$\frac{2}{3}$', 'A',
 'Các kết quả thuận lợi là $5$ và $6$ ($2$ kết quả), nên xác suất là $\frac{2}{6} = \frac{1}{3}$.', 'published'),

('g9_v50_c09_05', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_09', 'Chương VIII. XÁC SUẤT CỦA BIẾN CỐ TRONG MỘT SỐ MÔ HÌNH XÁC SUẤT ĐƠN GIẢN', 'practice', 'easy', 'v50_g9_c09_bag_marble_blue',
 'Một hộp kín đựng $5$ viên bi đỏ, $3$ viên bi xanh và $2$ viên bi vàng có cùng kích thước và khối lượng. Lấy ngẫu nhiên $1$ viên bi từ hộp. Xác suất lấy được viên bi màu xanh là:',
 '$\frac{1}{2}$', '$\frac{3}{10}$', '$\frac{1}{5}$', '$\frac{3}{7}$', 'B',
 'Tổng số bi là $5 + 3 + 2 = 10$, số bi xanh là $3$, nên xác suất lấy được bi xanh là $\frac{3}{10}$.', 'published'),

('g9_v50_c09_06', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_09', 'Chương VIII. XÁC SUẤT CỦA BIẾN CỐ TRONG MỘT SỐ MÔ HÌNH XÁC SUẤT ĐƠN GIẢN', 'practice', 'easy', 'v50_g9_c09_card_multiple_of_3',
 'Rút ngẫu nhiên một thẻ từ hộp gồm $12$ tấm thẻ giống nhau được đánh số từ $1$ đến $12$. Xác suất để rút được thẻ ghi số chia hết cho $3$ là:',
 '$\frac{1}{4}$', '$\frac{1}{6}$', '$\frac{1}{3}$', '$\frac{5}{12}$', 'C',
 'Các số chia hết cho $3$ từ $1$ đến $12$ là $3;\; 6;\; 9;\; 12$ ($4$ thẻ), nên xác suất là $\frac{4}{12} = \frac{1}{3}$.', 'published'),

('g9_v50_c09_07', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_09', 'Chương VIII. XÁC SUẤT CỦA BIẾN CỐ TRONG MỘT SỐ MÔ HÌNH XÁC SUẤT ĐƠN GIẢN', 'practice', 'easy', 'v50_g9_c09_spinner_prime_8',
 'Một đĩa tròn được chia thành $8$ hình quạt bằng nhau và ghi các số từ $1$ đến $8$. Quay đĩa một lần và xem mũi tên chỉ vào ô nào. Xác suất để mũi tên chỉ vào ô ghi số nguyên tố là:',
 '$\frac{3}{8}$', '$\frac{5}{8}$', '$\frac{1}{4}$', '$\frac{1}{2}$', 'D',
 'Trong các số từ $1$ đến $8$, có $4$ số nguyên tố là $2;\; 3;\; 5;\; 7$, nên xác suất bằng $\frac{4}{8} = \frac{1}{2}$.', 'published'),

('g9_v50_c09_08', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_09', 'Chương VIII. XÁC SUẤT CỦA BIẾN CỐ TRONG MỘT SỐ MÔ HÌNH XÁC SUẤT ĐƠN GIẢN', 'practice', 'easy', 'v50_g9_c09_impossible_event_zero',
 'Gieo một con xúc xắc $6$ mặt cân đối một lần. Xác suất của biến cố $B$: \"Số chấm xuất hiện bằng $7$\" là:',
 '$0$', '$\frac{1}{6}$', '$\frac{1}{7}$', '$1$', 'A',
 'Mặt xúc xắc chỉ có từ $1$ đến $6$ chấm nên biến cố $B$ là biến cố không thể, do đó $P(B) = 0$.', 'published'),

('g9_v50_c09_09', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_09', 'Chương VIII. XÁC SUẤT CỦA BIẾN CỐ TRONG MỘT SỐ MÔ HÌNH XÁC SUẤT ĐƠN GIẢN', 'practice', 'easy', 'v50_g9_c09_certain_event_one',
 'Một túi chỉ chứa $6$ quả bóng màu đỏ giống hệt nhau. Lấy ngẫu nhiên $1$ quả bóng trong túi. Xác suất của biến cố \"Lấy được quả bóng màu đỏ\" là:',
 '$\frac{1}{6}$', '$1$', '$0$', '$\frac{5}{6}$', 'B',
 'Mọi quả bóng trong túi đều màu đỏ nên đây là biến cố chắc chắn, xác suất bằng $1$.', 'published'),

('g9_v50_c09_10', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_09', 'Chương VIII. XÁC SUẤT CỦA BIẾN CỐ TRONG MỘT SỐ MÔ HÌNH XÁC SUẤT ĐƠN GIẢN', 'practice', 'easy', 'v50_g9_c09_class_pick_girl',
 'Lớp 9C có $36$ học sinh, gồm $15$ nam và $21$ nữ. Cô giáo gọi ngẫu nhiên $1$ học sinh lên bảng giải bài tập. Xác suất để học sinh được gọi là nữ bằng:',
 '$\frac{5}{12}$', '$\frac{7}{15}$', '$\frac{7}{12}$', '$\frac{3}{5}$', 'C',
 'Xác suất gọi được học sinh nữ là $\frac{21}{36} = \frac{7}{12}$.', 'published'),

('g9_v50_c09_11', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_09', 'Chương VIII. XÁC SUẤT CỦA BIẾN CỐ TRONG MỘT SỐ MÔ HÌNH XÁC SUẤT ĐƠN GIẢN', 'practice', 'easy', 'v50_g9_c09_two_coins_both_heads',
 'Tung một đồng xu cân đối hai lần liên tiếp. Xác suất để cả hai lần đều xuất hiện mặt ngửa là:',
 '$\frac{1}{2}$', '$\frac{3}{4}$', '$\frac{1}{3}$', '$\frac{1}{4}$', 'D',
 'Trong $4$ kết quả đồng khả năng $\{SS;\; SN;\; NS;\; NN\}$, chỉ có $1$ kết quả thuận lợi là $NN$, nên xác suất là $\frac{1}{4}$.', 'published'),

('g9_v50_c09_12', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_09', 'Chương VIII. XÁC SUẤT CỦA BIẾN CỐ TRONG MỘT SỐ MÔ HÌNH XÁC SUẤT ĐƠN GIẢN', 'practice', 'easy', 'v50_g9_c09_two_coins_one_each',
 'Tung đồng thời hai đồng xu cân đối và đồng chất. Xác suất để thu được đúng một mặt sấp và một mặt ngửa là:',
 '$\frac{1}{2}$', '$\frac{1}{4}$', '$\frac{3}{4}$', '$\frac{1}{3}$', 'A',
 'Có $2$ kết quả thuận lợi là $SN$ và $NS$ trong $4$ kết quả đồng khả năng, nên xác suất bằng $\frac{2}{4} = \frac{1}{2}$.', 'published'),

('g9_v50_c09_13', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_09', 'Chương VIII. XÁC SUẤT CỦA BIẾN CỐ TRONG MỘT SỐ MÔ HÌNH XÁC SUẤT ĐƠN GIẢN', 'practice', 'easy', 'v50_g9_c09_letter_tile_vowel',
 'Viết từng chữ cái của từ $\text{TOANHOC}$ lên $7$ tấm thẻ giống nhau rồi bỏ vào hộp. Rút ngẫu nhiên $1$ thẻ. Xác suất rút được thẻ ghi nguyên âm ($A$ hoặc $O$) là:',
 '$\frac{2}{7}$', '$\frac{3}{7}$', '$\frac{4}{7}$', '$\frac{1}{7}$', 'B',
 'Trong $7$ chữ cái $T, O, A, N, H, O, C$ có $3$ nguyên âm ($O, A, O$), nên xác suất bằng $\frac{3}{7}$.', 'published'),

('g9_v50_c09_14', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_09', 'Chương VIII. XÁC SUẤT CỦA BIẾN CỐ TRONG MỘT SỐ MÔ HÌNH XÁC SUẤT ĐƠN GIẢN', 'practice', 'easy', 'v50_g9_c09_card_perfect_square_20',
 'Chọn ngẫu nhiên một số tự nhiên từ $1$ đến $20$. Xác suất để số được chọn là số chính phương bằng:',
 '$\frac{3}{20}$', '$\frac{1}{4}$', '$\frac{1}{5}$', '$\frac{3}{10}$', 'C',
 'Từ $1$ đến $20$ có $4$ số chính phương là $1;\; 4;\; 9;\; 16$, nên xác suất là $\frac{4}{20} = \frac{1}{5}$.', 'published'),

('g9_v50_c09_15', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_09', 'Chương VIII. XÁC SUẤT CỦA BIẾN CỐ TRONG MỘT SỐ MÔ HÌNH XÁC SUẤT ĐƠN GIẢN', 'practice', 'easy', 'v50_g9_c09_calendar_31_days',
 'Chọn ngẫu nhiên một tháng trong $12$ tháng của năm dương lịch. Xác suất để tháng được chọn có đúng $31$ ngày là:',
 '$\frac{1}{2}$', '$\frac{5}{12}$', '$\frac{2}{3}$', '$\frac{7}{12}$', 'D',
 'Một năm có $7$ tháng gồm $31$ ngày (tháng $1, 3, 5, 7, 8, 10, 12$), nên xác suất là $\frac{7}{12}$.', 'published'),

('g9_v50_c09_16', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_09', 'Chương VIII. XÁC SUẤT CỦA BIẾN CỐ TRONG MỘT SỐ MÔ HÌNH XÁC SUẤT ĐƠN GIẢN', 'practice', 'easy', 'v50_g9_c09_quality_non_defective',
 'Một hộp có $25$ chiếc bút bi giống hệt nhau, trong đó có $3$ chiếc bị hỏng ngòi. Lấy ngẫu nhiên $1$ chiếc bút từ hộp. Xác suất lấy được chiếc bút viết tốt là:',
 '$\frac{22}{25}$', '$\frac{3}{25}$', '$\frac{21}{25}$', '$\frac{4}{5}$', 'A',
 'Số bút viết tốt là $25 - 3 = 22$ chiếc, nên xác suất lấy được bút tốt là $\frac{22}{25}$.', 'published'),

('g9_v50_c09_17', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_09', 'Chương VIII. XÁC SUẤT CỦA BIẾN CỐ TRONG MỘT SỐ MÔ HÌNH XÁC SUẤT ĐƠN GIẢN', 'practice', 'easy', 'v50_g9_c09_sample_space_two_dice',
 'Gieo một con xúc xắc cân đối và đồng chất $2$ lần liên tiếp (ghi lại cặp số chấm xuất hiện theo thứ tự). Số phần tử của không gian mẫu là:',
 '$12$', '$36$', '$18$', '$21$', 'B',
 'Mỗi lần gieo có $6$ kết quả, nên gieo $2$ lần liên tiếp có $6 \cdot 6 = 36$ cặp kết quả $(i; j)$.', 'published'),

('g9_v50_c09_18', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_09', 'Chương VIII. XÁC SUẤT CỦA BIẾN CỐ TRONG MỘT SỐ MÔ HÌNH XÁC SUẤT ĐƠN GIẢN', 'practice', 'easy', 'v50_g9_c09_two_digit_div5',
 'Viết các số tự nhiên từ $10$ đến $29$ lên $20$ tấm thẻ giống nhau. Rút ngẫu nhiên $1$ thẻ. Xác suất rút được thẻ ghi số chia hết cho $5$ là:',
 '$\frac{1}{4}$', '$\frac{3}{20}$', '$\frac{1}{5}$', '$\frac{1}{10}$', 'C',
 'Từ $10$ đến $29$ có $4$ số chia hết cho $5$ là $10;\; 15;\; 20;\; 25$, nên xác suất là $\frac{4}{20} = \frac{1}{5}$.', 'published'),

('g9_v50_c09_19', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_09', 'Chương VIII. XÁC SUẤT CỦA BIẾN CỐ TRONG MỘT SỐ MÔ HÌNH XÁC SUẤT ĐƠN GIẢN', 'practice', 'easy', 'v50_g9_c09_raffle_any_prize',
 'Trong một thùng phiếu bốc thăm trúng thưởng có $15$ lá phiếu giống nhau, gồm $1$ phiếu giải Nhất, $2$ phiếu giải Nhì, $3$ phiếu giải Ba và các phiếu còn lại không trúng thưởng. Rút ngẫu nhiên $1$ phiếu, xác suất trúng thưởng là:',
 '$\frac{1}{5}$', '$\frac{1}{3}$', '$\frac{3}{5}$', '$\frac{2}{5}$', 'D',
 'Tổng số phiếu trúng thưởng là $1 + 2 + 3 = 6$ phiếu, nên xác suất trúng thưởng là $\frac{6}{15} = \frac{2}{5}$.', 'published'),

('g9_v50_c09_20', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_09', 'Chương VIII. XÁC SUẤT CỦA BIẾN CỐ TRONG MỘT SỐ MÔ HÌNH XÁC SUẤT ĐƠN GIẢN', 'practice', 'medium', 'v50_g9_c09_two_dice_sum_8',
 'Gieo một con xúc xắc cân đối và đồng chất $2$ lần liên tiếp. Xác suất của biến cố \"Tổng số chấm xuất hiện ở hai lần gieo bằng $8$\" là:',
 '$\frac{5}{36}$', '$\frac{1}{6}$', '$\frac{1}{9}$', '$\frac{7}{36}$', 'A',
 'Có $36$ kết quả đồng khả năng; các cặp có tổng bằng $8$ là $(2;6), (3;5), (4;4), (5;3), (6;2)$ ($5$ kết quả), nên xác suất là $\frac{5}{36}$.', 'published'),

('g9_v50_c09_21', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_09', 'Chương VIII. XÁC SUẤT CỦA BIẾN CỐ TRONG MỘT SỐ MÔ HÌNH XÁC SUẤT ĐƠN GIẢN', 'practice', 'hard', 'v50_g9_c09_two_dice_prod_div6',
 'Gieo một con xúc xắc cân đối hai lần liên tiếp, gọi $a$ và $b$ lần lượt là số chấm xuất hiện ở lần thứ nhất và lần thứ hai. Xác suất để tích $ab$ chia hết cho $6$ là:',
 '$\frac{1}{3}$', '$\frac{5}{12}$', '$\frac{11}{36}$', '$\frac{7}{18}$', 'B',
 'Trong $36$ cặp $(a; b)$, các cặp có $ab \vdots 6$ gồm: $a = 6$ hoặc $b = 6$ ($11$ cặp), cùng các cặp $(2;3), (3;2), (3;4), (4;3)$ ($4$ cặp). Tổng cộng $15$ cặp, nên xác suất là $\frac{15}{36} = \frac{5}{12}$.', 'published');

-- ============================================================================
-- Chương IX. ĐƯỜNG TRÒN NGOẠI TIẾP VÀ ĐƯỜNG TRÒN NỘI TIẾP (CHP_KNTT_9_10)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g9_v50_c10_01', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_10', 'Chương IX. ĐƯỜNG TRÒN NGOẠI TIẾP VÀ ĐƯỜNG TRÒN NỘI TIẾP', 'practice', 'medium', 'v50_g9_c10_right_tri_circumradius',
 'Cho tam giác $ABC$ vuông tại $A$ có $AB = 6\text{ cm}$ và $AC = 8\text{ cm}$. Bán kính đường tròn ngoại tiếp tam giác $ABC$ bằng:',
 '$4\text{ cm}$', '$10\text{ cm}$', '$5\text{ cm}$', '$7\text{ cm}$', 'C',
 'Cạnh huyền $BC = \sqrt{6^2 + 8^2} = 10\text{ cm}$. Bán kính đường tròn ngoại tiếp tam giác vuông là $R = \frac{BC}{2} = 5\text{ cm}$.', 'published'),

('g9_v50_c10_02', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_10', 'Chương IX. ĐƯỜNG TRÒN NGOẠI TIẾP VÀ ĐƯỜNG TRÒN NỘI TIẾP', 'practice', 'medium', 'v50_g9_c10_right_tri_inradius',
 'Tam giác $MNP$ vuông tại $M$ có hai cạnh góc vuông $MN = 9\text{ cm}$ và $MP = 12\text{ cm}$. Bán kính đường tròn nội tiếp tam giác $MNP$ bằng:',
 '$2\text{ cm}$', '$4\text{ cm}$', '$2{,}5\text{ cm}$', '$3\text{ cm}$', 'D',
 'Ta có $NP = \sqrt{9^2 + 12^2} = 15\text{ cm}$. Bán kính đường tròn nội tiếp tam giác vuông là $r = \frac{MN + MP - NP}{2} = \frac{9 + 12 - 15}{2} = 3\text{ cm}$.', 'published'),

('g9_v50_c10_03', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_10', 'Chương IX. ĐƯỜNG TRÒN NGOẠI TIẾP VÀ ĐƯỜNG TRÒN NỘI TIẾP', 'practice', 'medium', 'v50_g9_c10_equilat_circumradius',
 'Cho tam giác đều $ABC$ có cạnh bằng $6\sqrt{3}\text{ cm}$. Bán kính đường tròn ngoại tiếp tam giác $ABC$ là:',
 '$6\text{ cm}$', '$3\text{ cm}$', '$3\sqrt{3}\text{ cm}$', '$9\text{ cm}$', 'A',
 'Bán kính đường tròn ngoại tiếp tam giác đều cạnh $a$ là $R = \frac{a\sqrt{3}}{3} = \frac{6\sqrt{3} \cdot \sqrt{3}}{3} = 6\text{ cm}$.', 'published'),

('g9_v50_c10_04', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_10', 'Chương IX. ĐƯỜNG TRÒN NGOẠI TIẾP VÀ ĐƯỜNG TRÒN NỘI TIẾP', 'practice', 'medium', 'v50_g9_c10_equilat_inradius',
 'Bán kính đường tròn nội tiếp của một tam giác đều có cạnh bằng $12\text{ cm}$ là:',
 '$4\sqrt{3}\text{ cm}$', '$2\sqrt{3}\text{ cm}$', '$6\text{ cm}$', '$3\sqrt{3}\text{ cm}$', 'B',
 'Bán kính đường tròn nội tiếp tam giác đều cạnh $a$ là $r = \frac{a\sqrt{3}}{6} = \frac{12\sqrt{3}}{6} = 2\sqrt{3}\text{ cm}$.', 'published'),

('g9_v50_c10_05', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_10', 'Chương IX. ĐƯỜNG TRÒN NGOẠI TIẾP VÀ ĐƯỜNG TRÒN NỘI TIẾP', 'practice', 'medium', 'v50_g9_c10_cyclic_quad_opp_angle',
 'Cho tứ giác $ABCD$ nội tiếp đường tròn $(O)$ biết $\widehat{BAD} = 72^\circ$. Số đo góc $\widehat{BCD}$ bằng:',
 '$72^\circ$', '$98^\circ$', '$108^\circ$', '$118^\circ$', 'C',
 'Trong tứ giác nội tiếp, tổng hai góc đối bằng $180^\circ$, suy ra $\widehat{BCD} = 180^\circ - 72^\circ = 108^\circ$.', 'published'),

('g9_v50_c10_06', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_10', 'Chương IX. ĐƯỜNG TRÒN NGOẠI TIẾP VÀ ĐƯỜNG TRÒN NỘI TIẾP', 'practice', 'medium', 'v50_g9_c10_cyclic_quad_ratio_angles',
 'Cho tứ giác $ABCD$ nội tiếp đường tròn biết $\widehat{C} = 3\widehat{A}$. Số đo góc $\widehat{C}$ là:',
 '$45^\circ$', '$120^\circ$', '$150^\circ$', '$135^\circ$', 'D',
 'Vì $\widehat{A} + \widehat{C} = 180^\circ$ và $\widehat{C} = 3\widehat{A}$ nên $4\widehat{A} = 180^\circ \Rightarrow \widehat{A} = 45^\circ,\; \widehat{C} = 135^\circ$.', 'published'),

('g9_v50_c10_07', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_10', 'Chương IX. ĐƯỜNG TRÒN NGOẠI TIẾP VÀ ĐƯỜNG TRÒN NỘI TIẾP', 'practice', 'medium', 'v50_g9_c10_reg_hexagon_perimeter',
 'Một lục giác đều nội tiếp đường tròn bán kính $R = 7\text{ cm}$. Chu vi của lục giác đều đó bằng:',
 '$42\text{ cm}$', '$21\text{ cm}$', '$42\sqrt{3}\text{ cm}$', '$28\text{ cm}$', 'A',
 'Lục giác đều nội tiếp đường tròn $(O; R)$ có độ dài mỗi cạnh bằng bán kính $R = 7\text{ cm}$, nên chu vi là $6 \cdot 7 = 42\text{ cm}$.', 'published'),

('g9_v50_c10_08', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_10', 'Chương IX. ĐƯỜNG TRÒN NGOẠI TIẾP VÀ ĐƯỜNG TRÒN NỘI TIẾP', 'practice', 'medium', 'v50_g9_c10_inscribed_square_area',
 'Một hình vuông nội tiếp đường tròn có bán kính $R = 5\sqrt{2}\text{ cm}$. Diện tích của hình vuông đó là:',
 '$50\text{ cm}^2$', '$100\text{ cm}^2$', '$200\text{ cm}^2$', '$50\sqrt{2}\text{ cm}^2$', 'B',
 'Độ dài cạnh hình vuông nội tiếp $(O; R)$ là $a = R\sqrt{2} = 5\sqrt{2} \cdot \sqrt{2} = 10\text{ cm}$, nên diện tích là $10^2 = 100\text{ cm}^2$.', 'published'),

('g9_v50_c10_09', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_10', 'Chương IX. ĐƯỜNG TRÒN NGOẠI TIẾP VÀ ĐƯỜNG TRÒN NỘI TIẾP', 'practice', 'medium', 'v50_g9_c10_reg_pentagon_rotation',
 'Phép quay thuận chiều tâm $O$ biến ngũ giác đều $ABCDE$ (tâm $O$) thành chính nó có góc quay dương nhỏ nhất bằng:',
 '$60^\circ$', '$108^\circ$', '$72^\circ$', '$90^\circ$', 'C',
 'Ngũ giác đều có $5$ đỉnh cách đều nhau trên đường tròn tâm $O$, nên góc quay dương nhỏ nhất biến nó thành chính nó là $\frac{360^\circ}{5} = 72^\circ$.', 'published'),

('g9_v50_c10_10', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_10', 'Chương IX. ĐƯỜNG TRÒN NGOẠI TIẾP VÀ ĐƯỜNG TRÒN NỘI TIẾP', 'practice', 'medium', 'v50_g9_c10_cyclic_quad_ext_angle',
 'Cho tứ giác $ABCD$ nội tiếp đường tròn $(O)$. Trên tia đối của tia $CD$ lấy điểm $E$ sao cho $\widehat{BCE} = 84^\circ$. Số đo góc $\widehat{BAD}$ bằng:',
 '$96^\circ$', '$42^\circ$', '$106^\circ$', '$84^\circ$', 'D',
 'Ta có $\widehat{BCD} = 180^\circ - \widehat{BCE} = 96^\circ$. Vì $ABCD$ nội tiếp nên $\widehat{BAD} = 180^\circ - \widehat{BCD} = 84^\circ$.', 'published'),

('g9_v50_c10_11', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_10', 'Chương IX. ĐƯỜNG TRÒN NGOẠI TIẾP VÀ ĐƯỜNG TRÒN NỘI TIẾP', 'practice', 'hard', 'v50_g9_c10_cyclic_trapezoid_area',
 'Hình thang cân $ABCD$ ($AB \parallel CD$) nội tiếp đường tròn $(O; 5\text{ cm})$ với $AB = 6\text{ cm}$, $CD = 8\text{ cm}$ và tâm $O$ nằm trong hình thang. Diện tích hình thang $ABCD$ là:',
 '$49\text{ cm}^2$', '$35\text{ cm}^2$', '$42\text{ cm}^2$', '$56\text{ cm}^2$', 'A',
 'Khoảng cách từ $O$ đến $AB$ là $\sqrt{5^2 - 3^2} = 4\text{ cm}$, đến $CD$ là $\sqrt{5^2 - 4^2} = 3\text{ cm}$. Vì $O$ nằm giữa hai đáy nên chiều cao $h = 4 + 3 = 7\text{ cm}$ và $S = \frac{(6 + 8) \cdot 7}{2} = 49\text{ cm}^2$.', 'published'),

('g9_v50_c10_12', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_10', 'Chương IX. ĐƯỜNG TRÒN NGOẠI TIẾP VÀ ĐƯỜNG TRÒN NỘI TIẾP', 'practice', 'hard', 'v50_g9_c10_isosceles_inradius',
 'Cho tam giác cân $ABC$ có $AB = AC = 10\text{ cm}$ và đáy $BC = 12\text{ cm}$. Bán kính đường tròn nội tiếp tam giác $ABC$ bằng:',
 '$2{,}5\text{ cm}$', '$3\text{ cm}$', '$3{,}5\text{ cm}$', '$4\text{ cm}$', 'B',
 'Đường cao $AH = \sqrt{10^2 - 6^2} = 8\text{ cm} \Rightarrow S_{ABC} = \frac{1}{2} \cdot 12 \cdot 8 = 48\text{ cm}^2$. Nửa chu vi $p = 16\text{ cm}$, nên $r = \frac{S}{p} = \frac{48}{16} = 3\text{ cm}$.', 'published'),

('g9_v50_c10_13', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_10', 'Chương IX. ĐƯỜNG TRÒN NGOẠI TIẾP VÀ ĐƯỜNG TRÒN NỘI TIẾP', 'practice', 'hard', 'v50_g9_c10_equilat_annulus_area',
 'Cho tam giác đều $ABC$ có cạnh bằng $6\text{ cm}$. Diện tích hình vành khuyên giới hạn bởi đường tròn ngoại tiếp và đường tròn nội tiếp tam giác $ABC$ là:',
 '$6\pi\text{ cm}^2$', '$12\pi\text{ cm}^2$', '$9\pi\text{ cm}^2$', '$15\pi\text{ cm}^2$', 'C',
 'Ta có $R = \frac{6\sqrt{3}}{3} = 2\sqrt{3}\text{ cm}$ và $r = \frac{R}{2} = \sqrt{3}\text{ cm}$. Diện tích hình vành khuyên là $\pi(R^2 - r^2) = \pi(12 - 3) = 9\pi\text{ cm}^2$.', 'published'),

('g9_v50_c10_14', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_10', 'Chương IX. ĐƯỜNG TRÒN NGOẠI TIẾP VÀ ĐƯỜNG TRÒN NỘI TIẾP', 'practice', 'hard', 'v50_g9_c10_reg_octagon_area',
 'Một bát giác đều nội tiếp đường tròn bán kính $R = 4\text{ cm}$. Diện tích của bát giác đều đó bằng:',
 '$16\sqrt{2}\text{ cm}^2$', '$24\sqrt{2}\text{ cm}^2$', '$64\sqrt{2}\text{ cm}^2$', '$32\sqrt{2}\text{ cm}^2$', 'D',
 'Bát giác đều chia thành $8$ tam giác cân bằng nhau có cạnh bên $R = 4\text{ cm}$ và góc ở đỉnh $\frac{360^\circ}{8} = 45^\circ$. Mỗi tam giác có đường cao $4\sin 45^\circ = 2\sqrt{2}\text{ cm}$ nên $S = 8 \cdot \frac{1}{2} \cdot 4 \cdot 2\sqrt{2} = 32\sqrt{2}\text{ cm}^2$.', 'published'),

('g9_v50_c10_15', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_10', 'Chương IX. ĐƯỜNG TRÒN NGOẠI TIẾP VÀ ĐƯỜNG TRÒN NỘI TIẾP', 'practice', 'hard', 'v50_g9_c10_cyclic_quad_diameter_angle',
 'Cho tứ giác $ABCD$ nội tiếp đường tròn $(O)$ đường kính $AD$. Biết $\widehat{CAD} = 35^\circ$, số đo góc $\widehat{ABC}$ bằng:',
 '$125^\circ$', '$115^\circ$', '$145^\circ$', '$135^\circ$', 'A',
 'Vì $AD$ là đường kính nên $\widehat{ACD} = 90^\circ \Rightarrow \widehat{ADC} = 90^\circ - 35^\circ = 55^\circ$. Do $ABCD$ nội tiếp nên $\widehat{ABC} = 180^\circ - 55^\circ = 125^\circ$.', 'published');

-- ============================================================================
-- Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN (CHP_KNTT_9_11)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g9_v50_c11_01', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'easy', 'v50_g9_c11_cyl_lateral_area',
 'Một lon nước ngọt hình trụ có bán kính đáy $R = 4\text{ cm}$ và chiều cao $h = 9\text{ cm}$. Diện tích xung quanh của lon nước là:',
 '$36\pi\text{ cm}^2$', '$72\pi\text{ cm}^2$', '$144\pi\text{ cm}^2$', '$104\pi\text{ cm}^2$', 'B',
 'Diện tích xung quanh hình trụ là $S_{xq} = 2\pi Rh = 2\pi \cdot 4 \cdot 9 = 72\pi\text{ cm}^2$.', 'published'),

('g9_v50_c11_02', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'easy', 'v50_g9_c11_cyl_volume',
 'Một cốc thủy tinh dạng hình trụ có bán kính đáy $R = 5\text{ cm}$ và chiều cao $h = 8\text{ cm}$. Thể tích của hình trụ đó là:',
 '$80\pi\text{ cm}^3$', '$160\pi\text{ cm}^3$', '$200\pi\text{ cm}^3$', '$400\pi\text{ cm}^3$', 'C',
 'Thể tích hình trụ là $V = \pi R^2 h = \pi \cdot 5^2 \cdot 8 = 200\pi\text{ cm}^3$.', 'published'),

('g9_v50_c11_03', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'easy', 'v50_g9_c11_cyl_total_area',
 'Một hộp sữa bột hình trụ kín hai đáy có bán kính đáy $R = 3\text{ cm}$ và chiều cao $h = 7\text{ cm}$. Diện tích toàn phần của hình trụ là:',
 '$42\pi\text{ cm}^2$', '$51\pi\text{ cm}^2$', '$63\pi\text{ cm}^2$', '$60\pi\text{ cm}^2$', 'D',
 'Diện tích toàn phần hình trụ là $S_{tp} = 2\pi Rh + 2\pi R^2 = 42\pi + 18\pi = 60\pi\text{ cm}^2$.', 'published'),

('g9_v50_c11_04', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'easy', 'v50_g9_c11_cone_slant_height',
 'Một chiếc nón sinh nhật dạng hình nón có bán kính đáy $R = 6\text{ cm}$ và chiều cao $h = 8\text{ cm}$. Độ dài đường sinh $l$ của hình nón là:',
 '$10\text{ cm}$', '$14\text{ cm}$', '$2\sqrt{7}\text{ cm}$', '$12\text{ cm}$', 'A',
 'Độ dài đường sinh hình nón là $l = \sqrt{R^2 + h^2} = \sqrt{6^2 + 8^2} = 10\text{ cm}$.', 'published'),

('g9_v50_c11_05', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'easy', 'v50_g9_c11_cone_lateral_area',
 'Một chiếc nón lá dạng hình nón có bán kính đáy $R = 5\text{ dm}$ và độ dài đường sinh $l = 13\text{ dm}$. Diện tích xung quanh của chiếc nón là:',
 '$130\pi\text{ dm}^2$', '$65\pi\text{ dm}^2$', '$60\pi\text{ dm}^2$', '$90\pi\text{ dm}^2$', 'B',
 'Diện tích xung quanh hình nón là $S_{xq} = \pi Rl = \pi \cdot 5 \cdot 13 = 65\pi\text{ dm}^2$.', 'published'),

('g9_v50_c11_06', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'easy', 'v50_g9_c11_cone_volume',
 'Một phễu lọc cà phê dạng hình nón có bán kính đáy $R = 4\text{ cm}$ và chiều cao $h = 9\text{ cm}$. Thể tích của hình nón là:',
 '$144\pi\text{ cm}^3$', '$36\pi\text{ cm}^3$', '$48\pi\text{ cm}^3$', '$72\pi\text{ cm}^3$', 'C',
 'Thể tích hình nón là $V = \frac{1}{3}\pi R^2 h = \frac{1}{3}\pi \cdot 4^2 \cdot 9 = 48\pi\text{ cm}^3$.', 'published'),

('g9_v50_c11_07', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'easy', 'v50_g9_c11_sphere_surface_area',
 'Một quả bóng đá dạng hình cầu có bán kính $R = 5\text{ dm}$ (mô hình trưng bày). Diện tích mặt cầu đó bằng:',
 '$25\pi\text{ dm}^2$', '$50\pi\text{ dm}^2$', '$200\pi\text{ dm}^2$', '$100\pi\text{ dm}^2$', 'D',
 'Diện tích mặt cầu là $S = 4\pi R^2 = 4\pi \cdot 5^2 = 100\pi\text{ dm}^2$.', 'published'),

('g9_v50_c11_08', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'easy', 'v50_g9_c11_sphere_volume',
 'Một quả cầu pha lê đặc có bán kính $R = 6\text{ cm}$. Thể tích của quả cầu là:',
 '$288\pi\text{ cm}^3$', '$144\pi\text{ cm}^3$', '$216\pi\text{ cm}^3$', '$864\pi\text{ cm}^3$', 'A',
 'Thể tích hình cầu là $V = \frac{4}{3}\pi R^3 = \frac{4}{3}\pi \cdot 6^3 = 288\pi\text{ cm}^3$.', 'published'),

('g9_v50_c11_09', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'easy', 'v50_g9_c11_rotate_rect_cylinder',
 'Khi quay hình chữ nhật $ABCD$ có $AB = 4\text{ cm}$, $AD = 7\text{ cm}$ một vòng quanh cạnh $AD$ cố định, ta thu được hình trụ có:',
 'Bán kính đáy $7\text{ cm}$ và chiều cao $4\text{ cm}$', 'Bán kính đáy $4\text{ cm}$ và chiều cao $7\text{ cm}$', 'Đường kính đáy $4\text{ cm}$ và chiều cao $7\text{ cm}$', 'Bán kính đáy $2\text{ cm}$ và chiều cao $7\text{ cm}$', 'B',
 'Quay quanh cạnh $AD$ nên chiều cao $h = AD = 7\text{ cm}$ và bán kính đáy $R = AB = 4\text{ cm}$.', 'published'),

('g9_v50_c11_10', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'easy', 'v50_g9_c11_sphere_area_from_diam',
 'Một quả địa cầu có đường kính $14\text{ cm}$. Diện tích bề mặt của quả địa cầu đó là:',
 '$784\pi\text{ cm}^2$', '$98\pi\text{ cm}^2$', '$196\pi\text{ cm}^2$', '$56\pi\text{ cm}^2$', 'C',
 'Bán kính quả địa cầu là $R = \frac{14}{2} = 7\text{ cm}$, nên diện tích mặt cầu là $S = 4\pi \cdot 7^2 = 196\pi\text{ cm}^2$.', 'published'),

('g9_v50_c11_11', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'medium', 'v50_g9_c11_cone_total_area_from_rh',
 'Một khối gỗ hình nón có bán kính đáy $R = 9\text{ cm}$ và chiều cao $h = 12\text{ cm}$. Diện tích toàn phần của khối nón đó là:',
 '$135\pi\text{ cm}^2$', '$189\pi\text{ cm}^2$', '$270\pi\text{ cm}^2$', '$216\pi\text{ cm}^2$', 'D',
 'Đường sinh $l = \sqrt{9^2 + 12^2} = 15\text{ cm}$. Diện tích toàn phần $S_{tp} = \pi Rl + \pi R^2 = 135\pi + 81\pi = 216\pi\text{ cm}^2$.', 'published'),

('g9_v50_c11_12', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'medium', 'v50_g9_c11_cyl_vol_from_lateral',
 'Một ống trụ tròn có chiều cao $h = 10\text{ cm}$ và diện tích xung quanh bằng $120\pi\text{ cm}^2$. Thể tích của hình trụ đó là:',
 '$360\pi\text{ cm}^3$', '$180\pi\text{ cm}^3$', '$600\pi\text{ cm}^3$', '$720\pi\text{ cm}^3$', 'A',
 'Từ $2\pi R \cdot 10 = 120\pi \Rightarrow R = 6\text{ cm}$. Suy ra thể tích $V = \pi R^2 h = \pi \cdot 6^2 \cdot 10 = 360\pi\text{ cm}^3$.', 'published'),

('g9_v50_c11_13', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'hard', 'v50_g9_c11_composite_cyl_cone_vol',
 'Một bồn chứa ngũ cốc gồm phần thân hình trụ có bán kính đáy $3\text{ m}$, chiều cao $8\text{ m}$ và phần mái hình nón có cùng bán kính đáy, chiều cao $4\text{ m}$. Tổng thể tích của bồn chứa là:',
 '$76\pi\text{ m}^3$', '$84\pi\text{ m}^3$', '$96\pi\text{ m}^3$', '$108\pi\text{ m}^3$', 'B',
 'Thể tích phần trụ là $\pi \cdot 3^2 \cdot 8 = 72\pi\text{ m}^3$, phần nón là $\frac{1}{3}\pi \cdot 3^2 \cdot 4 = 12\pi\text{ m}^3$, tổng cộng $84\pi\text{ m}^3$.', 'published'),

('g9_v50_c11_14', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'hard', 'v50_g9_c11_melt_sphere_count',
 'Người ta nung chảy một khối cầu kim loại đặc bán kính $R = 6\text{ cm}$ để đúc thành các viên bi hình cầu đặc có bán kính $r = 2\text{ cm}$ (không hao hụt). Số viên bi tối đa đúc được là:',
 '$9$ viên', '$18$ viên', '$27$ viên', '$36$ viên', 'C',
 'Số viên bi đúc được là $n = \frac{\frac{4}{3}\pi R^3}{\frac{4}{3}\pi r^3} = \left(\frac{6}{2}\right)^3 = 27$ viên.', 'published'),

('g9_v50_c11_15', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'hard', 'v50_g9_c11_water_rise_spheres',
 'Một bình hình trụ có bán kính đáy $R = 6\text{ cm}$ đang chứa nước. Người ta thả chìm hoàn toàn $3$ viên bi đặc hình cầu giống nhau có bán kính $r = 3\text{ cm}$ vào bình (nước không tràn ra ngoài). Mực nước trong bình dâng thêm một đoạn bằng:',
 '$1\text{ cm}$', '$2\text{ cm}$', '$4\text{ cm}$', '$3\text{ cm}$', 'D',
 'Tổng thể tích $3$ viên bi là $3 \cdot \frac{4}{3}\pi \cdot 3^3 = 108\pi\text{ cm}^3$. Mực nước dâng thêm $\Delta h = \frac{108\pi}{\pi \cdot 6^2} = 3\text{ cm}$.', 'published');
