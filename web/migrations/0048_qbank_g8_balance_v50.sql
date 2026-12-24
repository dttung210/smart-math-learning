-- v50.0 Plan 3 Stage 3.1: Toan 8 KNTT Balance (+100 published questions: 38E / 44M / 18H)

-- Plan 3 - Stage 3.1 (Part 1, v50.0): Grade 8 (Toán 8 - KNTT HK1: Chương I..V) Balance Expansion
-- Adds 44 verified SGK Toán 8 KNTT questions across CHP_KNTT_8_01..05
-- Distribution: C01 (5E/0M/4H=9), C02 (2E/0M/2H=4), C03 (3E/6M/4H=13), C04 (2E/1M/2H=5), C05 (2E/10M/1H=13)
-- Totals: 14 easy + 17 medium + 13 hard = 44 rows | Balanced correct_opt: 11 A, 11 B, 11 C, 11 D

-- ============================================================================
-- Chương I. ĐA THỨC (CHP_KNTT_8_01) — 5 easy + 0 medium + 4 hard = 9
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g8_v50_c01_01', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_01', 'Chương I. ĐA THỨC', 'practice', 'easy', 'v50_g8_c01_monomial_like_terms',
 'Trong các đơn thức sau, đơn thức nào đồng dạng với đơn thức $-5x^3y^2$?',
 '$\frac{2}{7}x^3y^2$', '$-5x^2y^3$', '$3x^3y^2z$', '$-5x^3y$', 'A',
 'Hai đơn thức đồng dạng có hệ số khác $0$ và có cùng phần biến là $x^3y^2$, nên $\frac{2}{7}x^3y^2$ đồng dạng với $-5x^3y^2$.', 'published'),

('g8_v50_c01_02', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_01', 'Chương I. ĐA THỨC', 'practice', 'easy', 'v50_g8_c01_monomial_simplify_product',
 'Thu gọn đơn thức $M = (-3x^2y) \cdot (4xy^3)$ ta được:',
 '$-12x^2y^3$', '$-12x^3y^4$', '$12x^3y^4$', '$-7x^3y^4$', 'B',
 'Nhân các hệ số và cộng số mũ của từng biến: $(-3 \cdot 4)(x^2 \cdot x)(y \cdot y^3) = -12x^3y^4$.', 'published'),

('g8_v50_c01_03', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_01', 'Chương I. ĐA THỨC', 'practice', 'easy', 'v50_g8_c01_poly_stationery_cost',
 'Một cửa hàng bán mỗi quyển vở giá $x$ nghìn đồng và mỗi chiếc bút bi giá $y$ nghìn đồng. Đa thức biểu thị tổng số tiền (nghìn đồng) bạn Linh phải trả khi mua $6$ quyển vở và $4$ chiếc bút bi là:',
 '$10xy$', '$4x + 6y$', '$6x + 4y$', '$6x - 4y$', 'C',
 'Tiền mua $6$ quyển vở là $6x$ (nghìn đồng) và $4$ chiếc bút bi là $4y$ (nghìn đồng), nên tổng số tiền là $6x + 4y$.', 'published'),

('g8_v50_c01_04', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_01', 'Chương I. ĐA THỨC', 'practice', 'easy', 'v50_g8_c01_monomial_div_simple',
 'Kết quả của phép chia đơn thức $15x^5y^3$ cho đơn thức $-3x^2y$ là:',
 '$-5x^3y^3$', '$5x^3y^2$', '$-5x^7y^4$', '$-5x^3y^2$', 'D',
 'Chia hệ số và trừ số mũ từng biến: $(15 : (-3)) \cdot x^{5 - 2} \cdot y^{3 - 1} = -5x^3y^2$.', 'published'),

('g8_v50_c01_05', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_01', 'Chương I. ĐA THỨC', 'practice', 'easy', 'v50_g8_c01_poly_degree_basic',
 'Đa thức $B = 2x^4 - 5x^2y^3 + 7xy - 9$ có bậc bằng:',
 '$5$', '$4$', '$9$', '$3$', 'A',
 'Bậc của các hạng tử lần lượt là $4,\; 2 + 3 = 5,\; 1 + 1 = 2,\; 0$. Bậc cao nhất là $5$ nên đa thức $B$ có bậc $5$.', 'published'),

('g8_v50_c01_06', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_01', 'Chương I. ĐA THỨC', 'practice', 'hard', 'v50_g8_c01_hard_find_poly_equation',
 'Tìm đa thức $M$ thỏa mãn $M + (3x^2y - 2xy^2 + 5) = 2x(xy - y^2) + 4x^2y - 1$:',
 '$3x^2y - 4xy^2 - 6$', '$3x^2y - 6$', '$x^2y - 4xy^2 - 6$', '$3x^2y + 4$', 'B',
 'Thu gọn vế phải được $6x^2y - 2xy^2 - 1$, suy ra $M = (6x^2y - 2xy^2 - 1) - (3x^2y - 2xy^2 + 5) = 3x^2y - 6$.', 'published'),

('g8_v50_c01_07', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_01', 'Chương I. ĐA THỨC', 'practice', 'hard', 'v50_g8_c01_hard_x2_coeff_in_product',
 'Hệ số của hạng tử $x^2$ trong đa thức thu gọn của tích $(2x^2 - 3x + 4)(3x - 5)$ là:',
 '$-1$', '$-10$', '$-19$', '$19$', 'C',
 'Các tích tạo ra $x^2$ là $2x^2 \cdot (-5) + (-3x) \cdot 3x = -10x^2 - 9x^2 = -19x^2$, nên hệ số của $x^2$ là $-19$.', 'published'),

('g8_v50_c01_08', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_01', 'Chương I. ĐA THỨC', 'practice', 'hard', 'v50_g8_c01_hard_picture_frame_area',
 'Một bức tranh hình chữ nhật có chiều dài $5x + 3\text{ (cm)}$ và chiều rộng $3x + 1\text{ (cm)}$ ($x > 0$) được lồng vào một khung gỗ đều nhau rộng $2\text{ cm}$ bao quanh cả bốn cạnh. Đa thức biểu thị diện tích phần khung gỗ (không tính phần tranh) là:',
 '$16x + 16\text{ (cm}^2)$', '$32x + 16\text{ (cm}^2)$', '$32x + 24\text{ (cm}^2)$', '$32x + 32\text{ (cm}^2)$', 'D',
 'Kích thước phủ bì gồm khung là $5x + 7$ và $3x + 5$. Diện tích phần khung là $(5x + 7)(3x + 5) - (5x + 3)(3x + 1) = (15x^2 + 46x + 35) - (15x^2 + 14x + 3) = 32x + 32\text{ (cm}^2)$.', 'published'),

('g8_v50_c01_09', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_01', 'Chương I. ĐA THỨC', 'practice', 'hard', 'v50_g8_c01_hard_div_independent_eval',
 'Giá trị của biểu thức $P = (18x^4y^3 - 12x^3y^4 + 6x^2y^2) : (6x^2y^2) - x(3xy - 2y^2)$ tại $x = -2026$ và $y = 2025$ là:',
 '$1$', '$-1$', '$0$', '$6$', 'A',
 'Thực hiện phép chia rồi trừ: $P = (3x^2y - 2xy^2 + 1) - (3x^2y - 2xy^2) = 1$, không phụ thuộc vào giá trị của $x$ và $y$.', 'published');

-- ============================================================================
-- Chương II. HẰNG ĐẲNG THỨC ĐÁNG NHỚ VÀ ỨNG DỤNG (CHP_KNTT_8_02) — 2E + 0M + 2H = 4
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g8_v50_c02_01', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_02', 'Chương II. HẰNG ĐẲNG THỨC ĐÁNG NHỚ VÀ ỨNG DỤNG', 'practice', 'easy', 'v50_g8_c02_diff_squares_factor',
 'Viết biểu thức $25x^2 - 16y^2$ dưới dạng tích ta được:',
 '$(25x - 16y)(25x + 16y)$', '$(5x - 4y)(5x + 4y)$', '$(5x - 4y)^2$', '$(5x - 8y)(5x + 8y)$', 'B',
 'Áp dụng hiệu hai bình phương: $25x^2 - 16y^2 = (5x)^2 - (4y)^2 = (5x - 4y)(5x + 4y)$.', 'published'),

('g8_v50_c02_02', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_02', 'Chương II. HẰNG ĐẲNG THỨC ĐÁNG NHỚ VÀ ỨNG DỤNG', 'practice', 'easy', 'v50_g8_c02_common_factor_basic',
 'Phân tích đa thức $6x^3y - 9x^2y^2$ thành nhân tử bằng cách đặt nhân tử chung ta được:',
 '$3xy(2x^2 - 3y)$', '$3x^2y(2x - 9y)$', '$3x^2y(2x - 3y)$', '$6x^2y(x - 3y)$', 'C',
 'Đặt nhân tử chung lớn nhất là $3x^2y$, ta được $6x^3y - 9x^2y^2 = 3x^2y(2x - 3y)$.', 'published'),

('g8_v50_c02_03', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_02', 'Chương II. HẰNG ĐẲNG THỨC ĐÁNG NHỚ VÀ ỨNG DỤNG', 'practice', 'hard', 'v50_g8_c02_hard_cube_diff_eval',
 'Cho hai số $x, y$ thỏa mãn $x - y = 4$ và $xy = 5$. Giá trị của biểu thức $x^3 - y^3$ bằng:',
 '$4$', '$64$', '$84$', '$124$', 'D',
 'Ta có $x^3 - y^3 = (x - y)^3 + 3xy(x - y) = 4^3 + 3 \cdot 5 \cdot 4 = 64 + 60 = 124$.', 'published'),

('g8_v50_c02_04', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_02', 'Chương II. HẰNG ĐẲNG THỨC ĐÁNG NHỚ VÀ ỨNG DỤNG', 'practice', 'hard', 'v50_g8_c02_hard_group_square_diff',
 'Phân tích đa thức $x^2 - 4x + 4 - 9y^2$ thành nhân tử ta được:',
 '$(x - 2 - 3y)(x - 2 + 3y)$', '$(x - 2 - 9y)(x - 2 + 9y)$', '$(x + 2 - 3y)(x + 2 + 3y)$', '$(x - 2 - 3y)^2$', 'A',
 'Nhóm ba hạng tử đầu thành bình phương rồi dùng hiệu hai bình phương: $(x - 2)^2 - (3y)^2 = (x - 2 - 3y)(x - 2 + 3y)$.', 'published');

-- ============================================================================
-- Chương III. TỨ GIÁC (CHP_KNTT_8_03) — 3 easy + 6 medium + 4 hard = 13
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g8_v50_c03_01', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_03', 'Chương III. TỨ GIÁC', 'practice', 'easy', 'v50_g8_c03_quad_fourth_angle',
 'Cho tứ giác $MNPQ$ có $\widehat{M} = 85^\circ$, $\widehat{N} = 110^\circ$ và $\widehat{P} = 75^\circ$. Số đo góc $\widehat{Q}$ bằng:',
 '$80^\circ$', '$90^\circ$', '$100^\circ$', '$95^\circ$', 'B',
 'Tổng bốn góc trong tứ giác bằng $360^\circ$, nên $\widehat{Q} = 360^\circ - (85^\circ + 110^\circ + 75^\circ) = 90^\circ$.', 'published'),

('g8_v50_c03_02', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_03', 'Chương III. TỨ GIÁC', 'practice', 'easy', 'v50_g8_c03_parallelogram_adj_angle',
 'Cho hình bình hành $ABCD$ có $\widehat{A} = 65^\circ$. Số đo góc $\widehat{B}$ bằng:',
 '$65^\circ$', '$125^\circ$', '$115^\circ$', '$105^\circ$', 'C',
 'Trong hình bình hành, hai góc kề một cạnh bù nhau nên $\widehat{B} = 180^\circ - \widehat{A} = 180^\circ - 65^\circ = 115^\circ$.', 'published'),

('g8_v50_c03_03', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_03', 'Chương III. TỨ GIÁC', 'practice', 'easy', 'v50_g8_c03_rhombus_diagonal_prop',
 'Trong hình thoi $ABCD$, hai đường chéo $AC$ và $BD$ có tính chất nào sau đây?',
 'Luôn bằng nhau và song song với nhau', 'Bằng nhau và cắt nhau tại trung điểm của mỗi đường', 'Vuông góc với nhau và luôn bằng độ dài cạnh hình thoi', 'Vuông góc với nhau và cắt nhau tại trung điểm của mỗi đường', 'D',
 'Trong hình thoi, hai đường chéo vuông góc với nhau, cắt nhau tại trung điểm của mỗi đường và là đường phân giác của các góc.', 'published'),

('g8_v50_c03_04', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_03', 'Chương III. TỨ GIÁC', 'practice', 'medium', 'v50_g8_c03_isosceles_trap_angle',
 'Cho hình thang cân $ABCD$ ($AB \parallel CD$) có $\widehat{C} = 52^\circ$. Số đo góc $\widehat{A}$ bằng:',
 '$128^\circ$', '$52^\circ$', '$138^\circ$', '$118^\circ$', 'A',
 'Hình thang cân có $\widehat{D} = \widehat{C} = 52^\circ$; vì $AB \parallel CD$ nên $\widehat{A} = 180^\circ - \widehat{D} = 128^\circ$.', 'published'),

('g8_v50_c03_05', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_03', 'Chương III. TỨ GIÁC', 'practice', 'medium', 'v50_g8_c03_parallelogram_gate_sides',
 'Một khung cửa sắt dạng hình bình hành có chu vi bằng $72\text{ dm}$ và độ dài hai cạnh kề hơn kém nhau $6\text{ dm}$. Độ dài cạnh dài hơn của khung cửa là:',
 '$15\text{ dm}$', '$21\text{ dm}$', '$39\text{ dm}$', '$18\text{ dm}$', 'B',
 'Nửa chu vi (tổng hai cạnh kề) là $72 : 2 = 36\text{ dm}$, nên cạnh dài hơn có độ dài $\frac{36 + 6}{2} = 21\text{ dm}$.', 'published'),

('g8_v50_c03_06', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_03', 'Chương III. TỨ GIÁC', 'practice', 'medium', 'v50_g8_c03_rect_diagonal_angle',
 'Cho hình chữ nhật $ABCD$ có hai đường chéo cắt nhau tại $O$ và $\widehat{OCD} = 32^\circ$. Số đo góc $\widehat{AOD}$ bằng:',
 '$116^\circ$', '$58^\circ$', '$64^\circ$', '$32^\circ$', 'C',
 'Vì $OC = OD$ nên $\triangle OCD$ cân tại $O$, suy ra $\widehat{ODC} = 32^\circ$. Góc ngoài $\widehat{AOD} = \widehat{OCD} + \widehat{ODC} = 64^\circ$.', 'published'),

('g8_v50_c03_07', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_03', 'Chương III. TỨ GIÁC', 'practice', 'medium', 'v50_g8_c03_right_tri_hypotenuse_from_median',
 'Cho tam giác $DEF$ vuông tại $D$ có đường trung tuyến $DM = 7{,}5\text{ cm}$ ($M \in EF$). Độ dài cạnh huyền $EF$ bằng:',
 '$3{,}75\text{ cm}$', '$7{,}5\text{ cm}$', '$12\text{ cm}$', '$15\text{ cm}$', 'D',
 'Trong tam giác vuông, đường trung tuyến ứng với cạnh huyền bằng nửa cạnh huyền, nên $EF = 2DM = 2 \cdot 7{,}5 = 15\text{ cm}$.', 'published'),

('g8_v50_c03_08', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_03', 'Chương III. TỨ GIÁC', 'practice', 'medium', 'v50_g8_c03_rhombus_flowerbed_diag',
 'Một bồn hoa hình thoi có diện tích $24\text{ m}^2$ và độ dài một đường chéo là $8\text{ m}$. Độ dài đường chéo còn lại của bồn hoa bằng:',
 '$6\text{ m}$', '$3\text{ m}$', '$12\text{ m}$', '$4\text{ m}$', 'A',
 'Từ công thức diện tích hình thoi $S = \frac{1}{2}d_1d_2$, ta có $d_2 = \frac{2S}{d_1} = \frac{2 \cdot 24}{8} = 6\text{ m}$.', 'published'),

('g8_v50_c03_09', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_03', 'Chương III. TỨ GIÁC', 'practice', 'medium', 'v50_g8_c03_parallelogram_half_diags_sum',
 'Cho hình bình hành $ABCD$ có hai đường chéo $AC$ và $BD$ cắt nhau tại $O$. Biết $AC = 16\text{ cm}$ và $BD = 12\text{ cm}$, tổng độ dài $OA + OB$ bằng:',
 '$28\text{ cm}$', '$14\text{ cm}$', '$10\text{ cm}$', '$7\text{ cm}$', 'B',
 'Hai đường chéo hình bình hành cắt nhau tại trung điểm mỗi đường nên $OA = 8\text{ cm}$ và $OB = 6\text{ cm}$, suy ra $OA + OB = 14\text{ cm}$.', 'published'),

('g8_v50_c03_10', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_03', 'Chương III. TỨ GIÁC', 'practice', 'hard', 'v50_g8_c03_hard_rect_bisector_perim',
 'Cho hình chữ nhật $ABCD$ có tia phân giác của góc $A$ cắt cạnh $CD$ tại $E$ sao cho $DE = 5\text{ cm}$ và $EC = 3\text{ cm}$. Chu vi của hình chữ nhật $ABCD$ bằng:',
 '$16\text{ cm}$', '$22\text{ cm}$', '$26\text{ cm}$', '$32\text{ cm}$', 'C',
 'Tam giác $ADE$ vuông tại $D$ và có $\widehat{DAE} = 45^\circ$ nên vuông cân, suy ra $AD = DE = 5\text{ cm}$; cạnh $CD = 5 + 3 = 8\text{ cm}$, nên chu vi là $2(5 + 8) = 26\text{ cm}$.', 'published'),

('g8_v50_c03_11', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_03', 'Chương III. TỨ GIÁC', 'practice', 'hard', 'v50_g8_c03_hard_quad_linear_angles',
 'Cho tứ giác $ABCD$ có $\widehat{A} = 2\widehat{D}$, $\widehat{B} = \widehat{D} + 30^\circ$ và $\widehat{C} = \widehat{D} + 50^\circ$. Số đo góc $\widehat{A}$ bằng:',
 '$56^\circ$', '$86^\circ$', '$106^\circ$', '$112^\circ$', 'D',
 'Ta có $2\widehat{D} + (\widehat{D} + 30^\circ) + (\widehat{D} + 50^\circ) + \widehat{D} = 360^\circ \Rightarrow 5\widehat{D} = 280^\circ \Rightarrow \widehat{D} = 56^\circ$, nên $\widehat{A} = 112^\circ$.', 'published'),

('g8_v50_c03_12', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_03', 'Chương III. TỨ GIÁC', 'practice', 'hard', 'v50_g8_c03_hard_rhombus_altitude_midpt',
 'Cho hình thoi $ABCD$. Kẻ đường cao $AH$ xuống cạnh $BC$ ($H \in BC$) sao cho $H$ là trung điểm của cạnh $BC$. Số đo góc tù $\widehat{A}$ của hình thoi bằng:',
 '$120^\circ$', '$135^\circ$', '$150^\circ$', '$105^\circ$', 'A',
 'Đường cao $AH$ đồng thời là trung trực của $BC$ nên $AB = AC = BC$, suy ra $\triangle ABC$ đều và $\widehat{B} = 60^\circ$. Vậy $\widehat{A} = 180^\circ - 60^\circ = 120^\circ$.', 'published'),

('g8_v50_c03_13', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_03', 'Chương III. TỨ GIÁC', 'practice', 'hard', 'v50_g8_c03_hard_square_diag_isosceles',
 'Cho hình vuông $ABCD$. Trên đường chéo $BD$ lấy điểm $E$ sao cho $BE = BA$. Số đo góc $\widehat{DAE}$ bằng:',
 '$15^\circ$', '$22{,}5^\circ$', '$30^\circ$', '$67{,}5^\circ$', 'B',
 'Tam giác $BAE$ cân tại $B$ có $\widehat{ABE} = 45^\circ$ nên $\widehat{BAE} = \frac{180^\circ - 45^\circ}{2} = 67{,}5^\circ$, suy ra $\widehat{DAE} = 90^\circ - 67{,}5^\circ = 22{,}5^\circ$.', 'published');

-- ============================================================================
-- Chương IV. ĐỊNH LÍ THALÈS (CHP_KNTT_8_04) — 2 easy + 1 medium + 2 hard = 5
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g8_v50_c04_01', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_04', 'Chương IV. ĐỊNH LÍ THALÈS', 'practice', 'easy', 'v50_g8_c04_midsegment_length',
 'Cho tam giác $PQR$ có cạnh $QR = 16\text{ cm}$. Gọi $E, F$ lần lượt là trung điểm của hai cạnh $PQ$ và $PR$. Độ dài đoạn thẳng $EF$ bằng:',
 '$32\text{ cm}$', '$16\text{ cm}$', '$8\text{ cm}$', '$4\text{ cm}$', 'C',
 'Đoạn thẳng $EF$ là đường trung bình của $\triangle PQR$ nên $EF = \frac{1}{2}QR = \frac{16}{2} = 8\text{ cm}$.', 'published'),

('g8_v50_c04_02', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_04', 'Chương IV. ĐỊNH LÍ THALÈS', 'practice', 'easy', 'v50_g8_c04_proportional_fourth_seg',
 'Biết hai đoạn thẳng $AB$ và $CD$ tỉ lệ với hai đoạn thẳng $EF$ và $GH$. Cho $AB = 6\text{ cm}$, $CD = 9\text{ cm}$ và $EF = 10\text{ cm}$, độ dài đoạn thẳng $GH$ bằng:',
 '$12\text{ cm}$', '$13\text{ cm}$', '$18\text{ cm}$', '$15\text{ cm}$', 'D',
 'Từ tỉ lệ thức $\frac{AB}{CD} = \frac{EF}{GH} \Rightarrow \frac{6}{9} = \frac{10}{GH}$, suy ra $GH = \frac{9 \cdot 10}{6} = 15\text{ cm}$.', 'published'),

('g8_v50_c04_03', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_04', 'Chương IV. ĐỊNH LÍ THALÈS', 'practice', 'medium', 'v50_g8_c04_bisector_split_side',
 'Cho tam giác $ABC$ có $AB = 9\text{ cm}$, $AC = 15\text{ cm}$ và $BC = 16\text{ cm}$. Đường phân giác trong $AD$ ($D \in BC$) chia cạnh $BC$ thành hai đoạn thẳng. Độ dài đoạn thẳng $BD$ bằng:',
 '$6\text{ cm}$', '$10\text{ cm}$', '$8\text{ cm}$', '$9{,}6\text{ cm}$', 'A',
 'Theo tính chất đường phân giác: $\frac{BD}{CD} = \frac{AB}{AC} = \frac{9}{15} = \frac{3}{5}$, nên $BD = \frac{3}{3 + 5} \cdot 16 = 6\text{ cm}$.', 'published'),

('g8_v50_c04_04', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_04', 'Chương IV. ĐỊNH LÍ THALÈS', 'practice', 'hard', 'v50_g8_c04_hard_streetlamp_shadow',
 'Một cột đèn đường $AB$ cao $6\text{ m}$ dựng thẳng đứng trên mặt đường phẳng. Bạn An cao $1{,}5\text{ m}$ đứng thẳng cách chân cột đèn $9\text{ m}$ tại vị trí $D$ (tạo đoạn $DE = 1{,}5\text{ m} \parallel AB$). Tia sáng từ đỉnh đèn $B$ qua đỉnh đầu $E$ cắt mặt đường tại $C$. Độ dài bóng $DC$ của bạn An trên mặt đường bằng:',
 '$2{,}25\text{ m}$', '$3\text{ m}$', '$4{,}5\text{ m}$', '$6\text{ m}$', 'B',
 'Đặt $DC = x\text{ (m)}$. Theo hệ quả định lí Thalès trong $\triangle CAB$ có $DE \parallel AB$: $\frac{x}{x + 9} = \frac{1{,}5}{6} = \frac{1}{4} \Rightarrow 4x = x + 9 \Rightarrow x = 3\text{ m}$.', 'published'),

('g8_v50_c04_05', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_04', 'Chương IV. ĐỊNH LÍ THALÈS', 'practice', 'hard', 'v50_g8_c04_hard_parallelogram_midpt_diag',
 'Cho hình bình hành $ABCD$ có đường chéo $AC = 18\text{ cm}$. Gọi $M$ là trung điểm của cạnh $AB$; đoạn thẳng $DM$ cắt đường chéo $AC$ tại $I$. Độ dài đoạn thẳng $AI$ bằng:',
 '$9\text{ cm}$', '$4{,}5\text{ cm}$', '$6\text{ cm}$', '$12\text{ cm}$', 'C',
 'Vì $AM \parallel CD$ nên theo hệ quả định lí Thalès, $\frac{IA}{IC} = \frac{AM}{CD} = \frac{1}{2}$, suy ra $AI = \frac{1}{3}AC = \frac{18}{3} = 6\text{ cm}$.', 'published');

-- ============================================================================
-- Chương V. DỮ LIỆU VÀ BIỂU ĐỒ (CHP_KNTT_8_05) — 2 easy + 10 medium + 1 hard = 13
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g8_v50_c05_01', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_05', 'Chương V. DỮ LIỆU VÀ BIỂU ĐỒ', 'practice', 'easy', 'v50_g8_c05_continuous_data_id',
 'Trong các dãy dữ liệu sau, dãy dữ liệu nào là **số liệu liên tục**?',
 'Số học sinh vắng mặt mỗi ngày trong tháng của lớp 8A', 'Số bàn thắng ghi được trong từng trận của giải bóng đá trường', 'Số chiếc xe đạp gửi ở nhà xe trường vào các buổi sáng', 'Chiều cao (tính bằng cm) của các cây bạch đàn trong vườn ươm', 'D',
 'Chiều cao là đại lượng đo được và nhận giá trị trong một khoảng liên tục; ba dãy còn lại đều đếm được nên là số liệu rời rạc.', 'published'),

('g8_v50_c05_02', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_05', 'Chương V. DỮ LIỆU VÀ BIỂU ĐỒ', 'practice', 'easy', 'v50_g8_c05_line_chart_water_level',
 'Để theo dõi xu hướng thay đổi của mực nước sông Hồng tại một trạm thủy văn vào lúc $7$ giờ sáng trong $10$ ngày liên tiếp, loại biểu đồ thích hợp nhất là:',
 'Biểu đồ đoạn thẳng', 'Biểu đồ hình quạt tròn', 'Biểu đồ tranh', 'Biểu đồ cột kép', 'A',
 'Biểu đồ đoạn thẳng thích hợp nhất để biểu diễn sự biến thiên (xu hướng tăng, giảm) của một đại lượng theo thời gian.', 'published'),

('g8_v50_c05_03', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_05', 'Chương V. DỮ LIỆU VÀ BIỂU ĐỒ', 'practice', 'medium', 'v50_g8_c05_unordered_categorical_data',
 'Trong các dãy dữ liệu sau, dãy dữ liệu nào là **dữ liệu không phải là số và không thể sắp thứ tự**?',
 'Xếp loại rèn luyện học kì I (Tốt, Khá, Đạt, Chưa đạt) của tổ 2', 'Tên các nhạc cụ truyền thống mà học sinh câu lạc bộ âm nhạc đăng kí học', 'Mức độ ưu tiên của các công việc (Rất gấp, Gấp, Bình thường)', 'Số giờ tự học trong tuần của các bạn lớp 8D', 'B',
 'Tên các nhạc cụ không phải là số và không có thứ tự hơn kém; xếp loại và mức độ ưu tiên sắp thứ tự được, còn số giờ là số liệu.', 'published'),

('g8_v50_c05_04', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_05', 'Chương V. DỮ LIỆU VÀ BIỂU ĐỒ', 'practice', 'medium', 'v50_g8_c05_pie_percent_to_angle',
 'Trên biểu đồ hình quạt tròn biểu diễn cơ cấu chi tiêu hằng tháng của một gia đình, mục tiền ăn uống chiếm $35\%$ tổng chi tiêu. Số đo góc ở tâm của hình quạt biểu diễn mục tiền ăn uống bằng:',
 '$105^\circ$', '$116^\circ$', '$126^\circ$', '$140^\circ$', 'C',
 'Số đo góc ở tâm tương ứng với $35\%$ là $360^\circ \cdot 35\% = 126^\circ$.', 'published'),

('g8_v50_c05_05', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_05', 'Chương V. DỮ LIỆU VÀ BIỂU ĐỒ', 'practice', 'medium', 'v50_g8_c05_pie_angle_to_percent',
 'Trên biểu đồ hình quạt tròn thống kê diện tích trồng các loại hoa ở một nông trại, hình quạt biểu diễn hoa hồng có góc ở tâm bằng $54^\circ$. Diện tích trồng hoa hồng chiếm bao nhiêu phần trăm tổng diện tích nông trại?',
 '$12\%$', '$18\%$', '$20\%$', '$15\%$', 'D',
 'Tỉ lệ phần trăm của hoa hồng là $\frac{54^\circ}{360^\circ} \cdot 100\% = 15\%$.', 'published'),

('g8_v50_c05_06', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_05', 'Chương V. DỮ LIỆU VÀ BIỂU ĐỒ', 'practice', 'medium', 'v50_g8_c05_pie_remaining_sport_count',
 'Khảo sát $200$ học sinh khối 8 về môn thể thao yêu thích (mỗi bạn chọn đúng một môn): Bóng đá $42\%$, Cầu lông $28\%$, Bơi lội $18\%$, phần còn lại chọn Bóng rổ. Số học sinh chọn môn Bóng rổ là:',
 '$24$ học sinh', '$12$ học sinh', '$36$ học sinh', '$28$ học sinh', 'A',
 'Tỉ lệ chọn Bóng rổ là $100\% - (42\% + 28\% + 18\%) = 12\%$, nên số học sinh chọn Bóng rổ là $200 \cdot 12\% = 24$ học sinh.', 'published'),

('g8_v50_c05_07', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_05', 'Chương V. DỮ LIỆU VÀ BIỂU ĐỒ', 'practice', 'medium', 'v50_g8_c05_invalid_percent_sum',
 'Một bảng thống kê kết quả khảo sát $100$ người dân về loại trái cây yêu thích nhất (mỗi người chỉ chọn một loại) ghi: Cam $38\%$, Táo $27\%$, Xoài $24\%$, Chuối $16\%$. Dữ liệu trong bảng chưa hợp lí vì:',
 'Không có mục "Loại khác"', 'Tổng các tỉ lệ phần trăm bằng $105\%$, khác $100\%$', 'Số người chọn Cam không chia hết cho $5$', 'Tên trái cây không phải là số liệu', 'B',
 'Tổng tỉ lệ phần trăm các mục phải đúng bằng $100\%$, nhưng ở đây $38\% + 27\% + 24\% + 16\% = 105\% \ne 100\%$.', 'published'),

('g8_v50_c05_08', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_05', 'Chương V. DỮ LIỆU VÀ BIỂU ĐỒ', 'practice', 'medium', 'v50_g8_c05_rainfall_percent_increase',
 'Theo biểu đồ đoạn thẳng thống kê lượng mưa tại một địa phương, tháng 5 đạt $125\text{ mm}$ và tháng 6 đạt $160\text{ mm}$. So với tháng 5, lượng mưa tháng 6 tăng thêm bao nhiêu phần trăm?',
 '$21{,}875\%$', '$35\%$', '$28\%$', '$25\%$', 'C',
 'Tỉ lệ tăng thêm so với tháng 5 là $\frac{160 - 125}{125} \cdot 100\% = \frac{35}{125} \cdot 100\% = 28\%$.', 'published'),

('g8_v50_c05_09', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_05', 'Chương V. DỮ LIỆU VÀ BIỂU ĐỒ', 'practice', 'medium', 'v50_g8_c05_double_bar_tree_planting',
 'Biểu đồ cột kép ghi lại số cây xanh trồng được của hai chi đội 8A và 8B trong $3$ đợt: Đợt 1 ($18$ và $15$ cây), Đợt 2 ($22$ và $26$ cây), Đợt 3 ($25$ và $19$ cây). Tổng số cây chi đội 8A trồng nhiều hơn chi đội 8B là:',
 '$3$ cây', '$7$ cây', '$6$ cây', '$5$ cây', 'D',
 'Chi đội 8A trồng $18 + 22 + 25 = 65$ cây, chi đội 8B trồng $15 + 26 + 19 = 60$ cây, nên 8A trồng nhiều hơn $65 - 60 = 5$ cây.', 'published'),

('g8_v50_c05_10', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_05', 'Chương V. DỮ LIỆU VÀ BIỂU ĐỒ', 'practice', 'medium', 'v50_g8_c05_pictogram_milk_boxes',
 'Trên một biểu đồ tranh thống kê số thùng sữa bán ra của một cửa hàng, mỗi biểu tượng hộp sữa nguyên ứng với $20$ thùng và nửa biểu tượng ứng với $10$ thùng. Thứ Bảy có $4$ biểu tượng nguyên và $1$ nửa biểu tượng; Chủ Nhật có $5$ biểu tượng nguyên. Tổng số thùng sữa cửa hàng bán được trong hai ngày cuối tuần là:',
 '$190$ thùng', '$180$ thùng', '$200$ thùng', '$170$ thùng', 'A',
 'Thứ Bảy bán $4 \cdot 20 + 10 = 90$ thùng và Chủ Nhật bán $5 \cdot 20 = 100$ thùng, nên tổng cộng là $90 + 100 = 190$ thùng.', 'published'),

('g8_v50_c05_11', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_05', 'Chương V. DỮ LIỆU VÀ BIỂU ĐỒ', 'practice', 'medium', 'v50_g8_c05_bar_weekly_pens_avg',
 'Biểu đồ cột ghi nhận số cây bút bán ra của một hiệu sách trong $4$ tuần của tháng 10 lần lượt là $135,\; 160,\; 145,\; 180$ chiếc. Trung bình mỗi tuần hiệu sách bán được bao nhiêu chiếc bút?',
 '$150$ chiếc', '$155$ chiếc', '$160$ chiếc', '$152$ chiếc', 'B',
 'Số bút bán được trung bình mỗi tuần là $\frac{135 + 160 + 145 + 180}{4} = \frac{620}{4} = 155$ chiếc.', 'published'),

('g8_v50_c05_12', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_05', 'Chương V. DỮ LIỆU VÀ BIỂU ĐỒ', 'practice', 'medium', 'v50_g8_c05_representative_sample_comics',
 'Để tìm hiểu tỉ lệ học sinh toàn trường THCS thích đọc truyện tranh, cách thu thập dữ liệu nào sau đây đảm bảo tính đại diện tốt nhất?',
 'Chỉ hỏi tất cả các bạn đang ngồi trong thư viện trường', 'Chỉ hỏi các bạn thuộc câu lạc bộ Văn học của trường', 'Chọn ngẫu nhiên mỗi lớp từ khối 6 đến khối 9 khoảng $10$ học sinh để khảo sát', 'Chỉ hỏi các bạn nam của lớp 8A', 'C',
 'Chọn ngẫu nhiên học sinh ở tất cả các lớp thuộc cả bốn khối giúp mẫu khảo sát đại diện khách quan cho toàn trường.', 'published'),

('g8_v50_c05_13', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_05', 'Chương V. DỮ LIỆU VÀ BIỂU ĐỒ', 'practice', 'hard', 'v50_g8_c05_hard_two_pies_longan_growth',
 'Năm $2023$, tổng sản lượng trái cây của một hợp tác xã là $400$ tấn, trong đó nhãn chiếm $30\%$ trên biểu đồ hình quạt tròn. Năm $2024$, tổng sản lượng tăng lên $500$ tấn và nhãn chiếm $36\%$. So với năm $2023$, sản lượng nhãn năm $2024$ đã tăng thêm bao nhiêu phần trăm?',
 '$6\%$', '$20\%$', '$25\%$', '$50\%$', 'D',
 'Sản lượng nhãn năm $2023$ là $400 \cdot 30\% = 120$ tấn và năm $2024$ là $500 \cdot 36\% = 180$ tấn, nên tăng thêm $\frac{180 - 120}{120} \cdot 100\% = 50\%$.', 'published');

-- Plan 3 - Stage 3.1 (Part 2, v50.0): Grade 8 (Toán 8 - KNTT HK2: Chương VI..X) Balance Expansion
-- Adds 56 verified SGK Toán 8 KNTT questions across CHP_KNTT_8_07..11
-- Distribution: C07 (0E/0M/1H=1), C08 (0E/0M/4H=4), C09 (5E/12M/0H=17), C10 (13E/5M/0H=18), C11 (6E/10M/0H=16)
-- Totals: 24 easy + 27 medium + 5 hard = 56 rows | Balanced correct_opt: 14 A, 14 B, 14 C, 14 D

-- ============================================================================
-- Chương VI. PHÂN THỨC ĐẠI SỐ (CHP_KNTT_8_07)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g8_v50_c07_01', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_07', 'Chương VI. PHÂN THỨC ĐẠI SỐ', 'practice', 'hard', 'v50_g8_c07_hard_rational_simplify_int_sum',
 'Cho biểu thức $A = \left(\frac{x}{x^2 - 9} + \frac{1}{x + 3}\right) : \frac{2x - 3}{x - 3}$ (với $x \ne \pm 3,\; x \ne \frac{3}{2}$). Tổng tất cả các giá trị nguyên của $x$ để $A$ nhận giá trị là một số nguyên bằng:',
 '$-3$', '$0$', '$-6$', '$6$', 'C',
 'Quy đồng trong ngoặc và nhân nghịch đảo ta được $A = \frac{2x - 3}{(x - 3)(x + 3)} \cdot \frac{x - 3}{2x - 3} = \frac{1}{x + 3}$. Để $A \in \mathbb{Z}$ thì $x + 3 \in \{-1;\; 1\} \Leftrightarrow x \in \{-4;\; -2\}$ (thỏa mãn ĐKXĐ), có tổng bằng $-6$.', 'published');

-- ============================================================================
-- Chương VII. PHƯƠNG TRÌNH BẬC NHẤT VÀ HÀM SỐ BẬC NHẤT (CHP_KNTT_8_08)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g8_v50_c08_01', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_08', 'Chương VII. PHƯƠNG TRÌNH BẬC NHẤT VÀ HÀM SỐ BẬC NHẤT', 'practice', 'hard', 'v50_g8_c08_hard_line_axes_triangle_area',
 'Tìm giá trị dương của tham số $m$ để đường thẳng $(d): y = 2x + m$ cắt hai trục tọa độ $Ox,\; Oy$ lần lượt tại $A,\; B$ sao cho diện tích tam giác $OAB$ bằng $16$ (đơn vị diện tích):',
 '$m = 8$', '$m = 4$', '$m = 16$', '$m = 6$', 'A',
 'Đường thẳng $(d)$ cắt $Oy$ tại $B(0;\; m)$ và cắt $Ox$ tại $A\left(-\frac{m}{2};\; 0\right)$ nên $OB = m,\; OA = \frac{m}{2}$ (vì $m > 0$). Ta có $S_{OAB} = \frac{1}{2} \cdot \frac{m}{2} \cdot m = \frac{m^2}{4} = 16 \Rightarrow m^2 = 64 \Rightarrow m = 8$.', 'published'),

('g8_v50_c08_02', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_08', 'Chương VII. PHƯƠNG TRÌNH BẬC NHẤT VÀ HÀM SỐ BẬC NHẤT', 'practice', 'hard', 'v50_g8_c08_hard_canoe_river_distance',
 'Một ca nô đi xuôi dòng từ bến $A$ đến bến $B$ hết $3$ giờ và đi ngược dòng từ $B$ về $A$ hết $4$ giờ. Biết vận tốc dòng nước là $3\text{ km/h}$ và vận tốc riêng của ca nô không đổi. Độ dài quãng đường sông $AB$ là:',
 '$60\text{ km}$', '$84\text{ km}$', '$64\text{ km}$', '$72\text{ km}$', 'D',
 'Gọi vận tốc riêng của ca nô là $x\text{ (km/h)}$ ($x > 3$). Ta có phương trình $3(x + 3) = 4(x - 3) \Leftrightarrow x = 21$. Vậy quãng đường $AB = 3(21 + 3) = 72\text{ km}$.', 'published'),

('g8_v50_c08_03', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_08', 'Chương VII. PHƯƠNG TRÌNH BẬC NHẤT VÀ HÀM SỐ BẬC NHẤT', 'practice', 'hard', 'v50_g8_c08_hard_three_lines_concurrent',
 'Tìm giá trị của tham số $m$ để ba đường thẳng $(d_1): y = 2x - 1$, $(d_2): y = -x + 5$ và $(d_3): y = mx + 7$ đồng quy tại một điểm:',
 '$m = 2$', '$m = -2$', '$m = -5$', '$m = 3$', 'B',
 'Hoành độ giao điểm của $(d_1)$ và $(d_2)$ thỏa mãn $2x - 1 = -x + 5 \Leftrightarrow x = 2$, suy ra $y = 3$. Thay tọa độ $(2;\; 3)$ vào $(d_3)$: $3 = 2m + 7 \Leftrightarrow m = -2$.', 'published'),

('g8_v50_c08_04', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_08', 'Chương VII. PHƯƠNG TRÌNH BẬC NHẤT VÀ HÀM SỐ BẬC NHẤT', 'practice', 'hard', 'v50_g8_c08_hard_salt_solution_dilution',
 'Trong phòng thí nghiệm có $400\text{ g}$ dung dịch nước muối nồng độ $15\%$. Cần đổ thêm bao nhiêu gam nước tinh khiết vào dung dịch đó để thu được dung dịch nước muối nồng độ $10\%$?',
 '$150\text{ g}$', '$200\text{ g}$', '$250\text{ g}$', '$100\text{ g}$', 'B',
 'Lượng muối nguyên chất là $400 \cdot 15\% = 60\text{ g}$. Gọi lượng nước cần thêm là $x\text{ (g)}$ ($x > 0$), ta có $\frac{60}{400 + x} = \frac{10}{100} \Leftrightarrow 400 + x = 600 \Leftrightarrow x = 200\text{ g}$.', 'published');

-- ============================================================================
-- Chương VIII. MỞ ĐẦU VỀ TÍNH XÁC SUẤT CỦA BIẾN CỐ (CHP_KNTT_8_09)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g8_v50_c09_01', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_09', 'Chương VIII. MỞ ĐẦU VỀ TÍNH XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'easy', 'v50_g8_c09_easy_dice_possible_outcomes',
 'Gieo một con xúc xắc cân đối và đồng chất $6$ mặt một lần. Số kết quả có thể xảy ra đối với mặt xuất hiện của con xúc xắc là:',
 '$3$', '$12$', '$1$', '$6$', 'D',
 'Các kết quả có thể xảy ra là mặt $1,\; 2,\; 3,\; 4,\; 5,\; 6$ chấm, nên có tất cả $6$ kết quả có thể.', 'published'),

('g8_v50_c09_02', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_09', 'Chương VIII. MỞ ĐẦU VỀ TÍNH XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'easy', 'v50_g8_c09_easy_card_even_favorable',
 'Một hộp đựng $10$ tấm thẻ cùng loại được đánh số từ $1$ đến $10$. Rút ngẫu nhiên $1$ thẻ từ hộp. Số kết quả thuận lợi cho biến cố “Thẻ rút được ghi số chẵn” là:',
 '$5$', '$4$', '$6$', '$2$', 'A',
 'Các số chẵn từ $1$ đến $10$ gồm $2,\; 4,\; 6,\; 8,\; 10$, nên có $5$ kết quả thuận lợi.', 'published'),

('g8_v50_c09_03', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_09', 'Chương VIII. MỞ ĐẦU VỀ TÍNH XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'easy', 'v50_g8_c09_easy_coin_toss_prob',
 'Tung một đồng xu cân đối và đồng chất một lần. Xác suất của biến cố “Đồng xu xuất hiện mặt ngửa” bằng:',
 '$\frac{1}{4}$', '$1$', '$\frac{1}{2}$', '$0$', 'C',
 'Có $2$ kết quả đồng khả năng (sấp, ngửa) và $1$ kết quả thuận lợi, nên xác suất bằng $\frac{1}{2}$.', 'published'),

('g8_v50_c09_04', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_09', 'Chương VIII. MỞ ĐẦU VỀ TÍNH XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'easy', 'v50_g8_c09_easy_bag_red_marble_prob',
 'Trong một túi vải có $3$ viên bi màu đỏ và $5$ viên bi màu xanh có cùng kích thước, khối lượng. Lấy ngẫu nhiên $1$ viên bi từ túi. Xác suất lấy được viên bi màu đỏ là:',
 '$\frac{3}{8}$', '$\frac{3}{5}$', '$\frac{5}{8}$', '$\frac{1}{3}$', 'A',
 'Tổng số viên bi là $3 + 5 = 8$, trong đó có $3$ viên bi đỏ, nên xác suất cần tìm là $\frac{3}{8}$.', 'published'),

('g8_v50_c09_05', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_09', 'Chương VIII. MỞ ĐẦU VỀ TÍNH XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'easy', 'v50_g8_c09_easy_archery_empirical_prob',
 'Một vận động viên bắn cung thực hiện $50$ phát bắn và có $35$ phát trúng hồng tâm. Xác suất thực nghiệm của biến cố “Phát bắn trúng hồng tâm” là:',
 '$0{,}3$', '$0{,}35$', '$0{,}7$', '$0{,}75$', 'C',
 'Xác suất thực nghiệm của biến cố bằng tỉ số $\frac{35}{50} = \frac{7}{10} = 0{,}7$.', 'published'),

('g8_v50_c09_06', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_09', 'Chương VIII. MỞ ĐẦU VỀ TÍNH XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'medium', 'v50_g8_c09_med_cards_prime_1_15',
 'Một hộp có $15$ tấm thẻ giống nhau ghi các số tự nhiên từ $1$ đến $15$. Rút ngẫu nhiên $1$ thẻ. Xác suất của biến cố “Số ghi trên thẻ là số nguyên tố” bằng:',
 '$\frac{7}{15}$', '$\frac{2}{5}$', '$\frac{1}{3}$', '$\frac{8}{15}$', 'B',
 'Các số nguyên tố từ $1$ đến $15$ là $2,\; 3,\; 5,\; 7,\; 11,\; 13$ (gồm $6$ số). Xác suất là $\frac{6}{15} = \frac{2}{5}$.', 'published'),

('g8_v50_c09_07', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_09', 'Chương VIII. MỞ ĐẦU VỀ TÍNH XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'medium', 'v50_g8_c09_med_spinner_div3_1_12',
 'Một vòng quay may mắn chia thành $12$ hình quạt bằng nhau, ghi các số từ $1$ đến $12$. Quay kim một lần. Xác suất để kim chỉ vào ô ghi số chia hết cho $3$ là:',
 '$\frac{1}{4}$', '$\frac{5}{12}$', '$\frac{1}{6}$', '$\frac{1}{3}$', 'D',
 'Các ô ghi số chia hết cho $3$ gồm $3,\; 6,\; 9,\; 12$ ($4$ ô). Xác suất là $\frac{4}{12} = \frac{1}{3}$.', 'published'),

('g8_v50_c09_08', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_09', 'Chương VIII. MỞ ĐẦU VỀ TÍNH XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'medium', 'v50_g8_c09_med_calendar_31days',
 'Chọn ngẫu nhiên một tháng trong năm dương lịch ($12$ tháng). Xác suất của biến cố “Tháng được chọn có đúng $31$ ngày” là:',
 '$\frac{1}{2}$', '$\frac{5}{12}$', '$\frac{2}{3}$', '$\frac{7}{12}$', 'D',
 'Một năm có $7$ tháng gồm $31$ ngày (tháng $1,\; 3,\; 5,\; 7,\; 8,\; 10,\; 12$), nên xác suất bằng $\frac{7}{12}$.', 'published'),

('g8_v50_c09_09', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_09', 'Chương VIII. MỞ ĐẦU VỀ TÍNH XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'medium', 'v50_g8_c09_med_word_mathematics_vowel',
 'Viết từng chữ cái của từ `MATHEMATICS` lên $11$ tấm thẻ giống nhau rồi bỏ vào hộp. Rút ngẫu nhiên $1$ thẻ. Xác suất rút được thẻ ghi chữ cái là nguyên âm (gồm A, E, I) bằng:',
 '$\frac{3}{11}$', '$\frac{4}{11}$', '$\frac{5}{11}$', '$\frac{7}{11}$', 'B',
 'Từ `MATHEMATICS` có $11$ chữ cái, trong đó có $4$ nguyên âm (hai chữ A, một chữ E và một chữ I). Xác suất là $\frac{4}{11}$.', 'published'),

('g8_v50_c09_10', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_09', 'Chương VIII. MỞ ĐẦU VỀ TÍNH XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'medium', 'v50_g8_c09_med_class_not_in_club',
 'Lớp 8A có $40$ học sinh, trong đó có $18$ học sinh tham gia câu lạc bộ Toán và số còn lại không tham gia. Chọn ngẫu nhiên $1$ học sinh của lớp. Xác suất chọn được học sinh **không** tham gia câu lạc bộ Toán là:',
 '$\frac{9}{20}$', '$\frac{13}{20}$', '$\frac{11}{20}$', '$\frac{1}{2}$', 'C',
 'Số học sinh không tham gia câu lạc bộ Toán là $40 - 18 = 22$. Xác suất cần tìm là $\frac{22}{40} = \frac{11}{20}$.', 'published'),

('g8_v50_c09_11', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_09', 'Chương VIII. MỞ ĐẦU VỀ TÍNH XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'medium', 'v50_g8_c09_med_dice_divisor_of_6',
 'Gieo một con xúc xắc cân đối $6$ mặt một lần. Xác suất của biến cố “Số chấm xuất hiện là ước của $6$” là:',
 '$\frac{2}{3}$', '$\frac{1}{2}$', '$\frac{1}{3}$', '$\frac{5}{6}$', 'A',
 'Các mặt có số chấm là ước của $6$ gồm $1,\; 2,\; 3,\; 6$ ($4$ mặt). Xác suất là $\frac{4}{6} = \frac{2}{3}$.', 'published'),

('g8_v50_c09_12', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_09', 'Chương VIII. MỞ ĐẦU VỀ TÍNH XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'medium', 'v50_g8_c09_med_led_defect_estimate',
 'Kiểm tra ngẫu nhiên $250$ bóng đèn LED tại một nhà máy thì thấy có $15$ bóng bị lỗi. Dùng xác suất thực nghiệm để ước lượng: trong lô hàng $2\,000$ bóng đèn cùng loại có khoảng bao nhiêu bóng bị lỗi?',
 '$150$ bóng', '$80$ bóng', '$120$ bóng', '$100$ bóng', 'C',
 'Xác suất thực nghiệm bóng lỗi là $\frac{15}{250} = 0{,}06$. Số bóng lỗi ước lượng trong $2\,000$ bóng là $2\,000 \cdot 0{,}06 = 120$ bóng.', 'published'),

('g8_v50_c09_13', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_09', 'Chương VIII. MỞ ĐẦU VỀ TÍNH XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'medium', 'v50_g8_c09_med_candy_jar_not_lemon',
 'Một lọ thủy tinh đựng $6$ viên kẹo dâu, $9$ viên kẹo cam và $5$ viên kẹo chanh có kích thước như nhau. Lấy ngẫu nhiên $1$ viên kẹo từ lọ. Xác suất lấy được viên kẹo **không phải** vị chanh là:',
 '$\frac{3}{4}$', '$\frac{1}{4}$', '$\frac{9}{20}$', '$\frac{7}{10}$', 'A',
 'Tổng số viên kẹo là $6 + 9 + 5 = 20$; số viên không phải vị chanh là $6 + 9 = 15$. Xác suất là $\frac{15}{20} = \frac{3}{4}$.', 'published'),

('g8_v50_c09_14', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_09', 'Chương VIII. MỞ ĐẦU VỀ TÍNH XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'medium', 'v50_g8_c09_med_cards_square_1_20',
 'Một hộp đựng $20$ tấm thẻ giống nhau được đánh số từ $1$ đến $20$. Rút ngẫu nhiên $1$ thẻ. Xác suất của biến cố “Số ghi trên thẻ là số chính phương” là:',
 '$\frac{3}{20}$', '$\frac{1}{4}$', '$\frac{3}{10}$', '$\frac{1}{5}$', 'D',
 'Các số chính phương từ $1$ đến $20$ là $1,\; 4,\; 9,\; 16$ ($4$ số). Xác suất là $\frac{4}{20} = \frac{1}{5}$.', 'published'),

('g8_v50_c09_15', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_09', 'Chương VIII. MỞ ĐẦU VỀ TÍNH XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'medium', 'v50_g8_c09_med_tomato_seed_germination',
 'Một nông trại gieo thử $400$ hạt giống cà chua thì thấy có $368$ hạt nảy mầm. Nếu gieo $1\,500$ hạt giống cùng loại, dự đoán số hạt nảy mầm là khoảng bao nhiêu?',
 '$1\,350$ hạt', '$1\,380$ hạt', '$1\,420$ hạt', '$1\,280$ hạt', 'B',
 'Xác suất thực nghiệm hạt nảy mầm là $\frac{368}{400} = 0{,}92$. Dự đoán số hạt nảy mầm là $1\,500 \cdot 0{,}92 = 1\,380$ hạt.', 'published'),

('g8_v50_c09_16', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_09', 'Chương VIII. MỞ ĐẦU VỀ TÍNH XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'medium', 'v50_g8_c09_med_tickets_10_29_div5',
 'Trong một trò chơi bốc thăm, hộp chứa $20$ phiếu ghi các số tự nhiên liên tiếp từ $10$ đến $29$ (mỗi số $1$ phiếu). Rút ngẫu nhiên $1$ phiếu. Xác suất rút được phiếu ghi số chia hết cho $5$ bằng:',
 '$\frac{1}{4}$', '$\frac{1}{5}$', '$\frac{3}{20}$', '$\frac{3}{10}$', 'B',
 'Các số chia hết cho $5$ từ $10$ đến $29$ là $10,\; 15,\; 20,\; 25$ ($4$ phiếu). Xác suất là $\frac{4}{20} = \frac{1}{5}$.', 'published'),

('g8_v50_c09_17', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_09', 'Chương VIII. MỞ ĐẦU VỀ TÍNH XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'medium', 'v50_g8_c09_med_traffic_light_red_emp',
 'Ghi nhận trạng thái đèn giao thông tại một ngã tư trong $120$ lần đi qua, anh Minh gặp đèn xanh $54$ lần, đèn vàng $6$ lần và số lần còn lại là đèn đỏ. Xác suất thực nghiệm của biến cố “Gặp đèn đỏ” là:',
 '$0{,}45$', '$0{,}55$', '$0{,}4$', '$0{,}5$', 'D',
 'Số lần gặp đèn đỏ là $120 - 54 - 6 = 60$ lần. Xác suất thực nghiệm là $\frac{60}{120} = 0{,}5$.', 'published');

-- ============================================================================
-- Chương IX. TAM GIÁC ĐỒNG DẠNG (CHP_KNTT_8_10)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g8_v50_c10_01', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_10', 'Chương IX. TAM GIÁC ĐỒNG DẠNG', 'practice', 'easy', 'v50_g8_c10_easy_similar_ratio_side',
 'Cho $\triangle ABC \backsim \triangle DEF$ theo tỉ số đồng dạng $k = \frac{2}{3}$. Biết $AB = 6\text{ cm}$, độ dài cạnh $DE$ bằng:',
 '$9\text{ cm}$', '$4\text{ cm}$', '$12\text{ cm}$', '$8\text{ cm}$', 'A',
 'Vì $\triangle ABC \backsim \triangle DEF$ với tỉ số $k = \frac{2}{3}$ nên $\frac{AB}{DE} = \frac{2}{3} \Rightarrow DE = 6 \cdot \frac{3}{2} = 9\text{ cm}$.', 'published'),

('g8_v50_c10_02', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_10', 'Chương IX. TAM GIÁC ĐỒNG DẠNG', 'practice', 'easy', 'v50_g8_c10_easy_similar_angle_corresp',
 'Cho $\triangle MNP \backsim \triangle XYZ$. Biết $\widehat{M} = 55^\circ$ và $\widehat{N} = 75^\circ$. Số đo góc $\widehat{Z}$ bằng:',
 '$55^\circ$', '$75^\circ$', '$50^\circ$', '$60^\circ$', 'C',
 'Trong $\triangle MNP$ ta có $\widehat{P} = 180^\circ - 55^\circ - 75^\circ = 50^\circ$. Vì $\triangle MNP \backsim \triangle XYZ$ nên $\widehat{Z} = \widehat{P} = 50^\circ$.', 'published'),

('g8_v50_c10_03', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_10', 'Chương IX. TAM GIÁC ĐỒNG DẠNG', 'practice', 'easy', 'v50_g8_c10_easy_similar_perimeter_ratio',
 'Cho $\triangle ABC \backsim \triangle A''B''C''$ theo tỉ số đồng dạng $k = \frac{3}{5}$. Biết chu vi $\triangle ABC$ bằng $24\text{ cm}$, chu vi $\triangle A''B''C''$ bằng:',
 '$40\text{ cm}$', '$14{,}4\text{ cm}$', '$36\text{ cm}$', '$45\text{ cm}$', 'A',
 'Tỉ số chu vi bằng tỉ số đồng dạng: $\frac{P_{ABC}}{P_{A''B''C''}} = \frac{3}{5} \Rightarrow P_{A''B''C''} = 24 \cdot \frac{5}{3} = 40\text{ cm}$.', 'published'),

('g8_v50_c10_04', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_10', 'Chương IX. TAM GIÁC ĐỒNG DẠNG', 'practice', 'easy', 'v50_g8_c10_easy_pythagore_hyp_6_8',
 'Một tam giác vuông có độ dài hai cạnh góc vuông lần lượt là $6\text{ cm}$ và $8\text{ cm}$. Độ dài cạnh huyền của tam giác vuông đó là:',
 '$14\text{ cm}$', '$12\text{ cm}$', '$10\text{ cm}$', '$9\text{ cm}$', 'C',
 'Áp dụng định lí Pythagore, bình phương cạnh huyền bằng $6^2 + 8^2 = 36 + 64 = 100 = 10^2$, nên cạnh huyền dài $10\text{ cm}$.', 'published'),

('g8_v50_c10_05', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_10', 'Chương IX. TAM GIÁC ĐỒNG DẠNG', 'practice', 'easy', 'v50_g8_c10_easy_pythagore_leg_13_5',
 'Cho $\triangle ABC$ vuông tại $A$ có cạnh huyền $BC = 13\text{ cm}$ và cạnh góc vuông $AB = 5\text{ cm}$. Độ dài cạnh $AC$ bằng:',
 '$8\text{ cm}$', '$12\text{ cm}$', '$10\text{ cm}$', '$11\text{ cm}$', 'B',
 'Theo định lí Pythagore: $AC^2 = BC^2 - AB^2 = 13^2 - 5^2 = 169 - 25 = 144 = 12^2$, suy ra $AC = 12\text{ cm}$.', 'published'),

('g8_v50_c10_06', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_10', 'Chương IX. TAM GIÁC ĐỒNG DẠNG', 'practice', 'easy', 'v50_g8_c10_easy_pythagore_converse_9_12_15',
 'Bộ ba độ dài đoạn thẳng nào sau đây là độ dài ba cạnh của một tam giác vuông?',
 '$4\text{ cm},\; 5\text{ cm},\; 6\text{ cm}$', '$5\text{ cm},\; 7\text{ cm},\; 9\text{ cm}$', '$6\text{ cm},\; 9\text{ cm},\; 12\text{ cm}$', '$9\text{ cm},\; 12\text{ cm},\; 15\text{ cm}$', 'D',
 'Vì $9^2 + 12^2 = 81 + 144 = 225 = 15^2$ nên theo định lí Pythagore đảo, bộ ba $9\text{ cm},\; 12\text{ cm},\; 15\text{ cm}$ là ba cạnh của một tam giác vuông.', 'published'),

('g8_v50_c10_07', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_10', 'Chương IX. TAM GIÁC ĐỒNG DẠNG', 'practice', 'easy', 'v50_g8_c10_easy_parallel_line_similar',
 'Cho $\triangle ABC$, một đường thẳng song song với cạnh $BC$ cắt hai cạnh $AB,\; AC$ lần lượt tại $M$ và $N$. Khẳng định nào sau đây là đúng?',
 '$\triangle AMN \backsim \triangle ACB$', '$\triangle AMB \backsim \triangle ANC$', '$\triangle AMN = \triangle ABC$', '$\triangle AMN \backsim \triangle ABC$', 'D',
 'Một đường thẳng song song với một cạnh của tam giác và cắt hai cạnh còn lại tạo thành một tam giác mới đồng dạng với tam giác đã cho: $\triangle AMN \backsim \triangle ABC$.', 'published'),

('g8_v50_c10_08', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_10', 'Chương IX. TAM GIÁC ĐỒNG DẠNG', 'practice', 'easy', 'v50_g8_c10_easy_aa_criterion_identify',
 'Hai tam giác $\triangle ABC$ và $\triangle DEF$ có $\widehat{A} = \widehat{D} = 60^\circ$ và $\widehat{B} = \widehat{E} = 45^\circ$. Hai tam giác đó đồng dạng theo trường hợp nào?',
 'Cạnh - góc - cạnh (c.g.c)', 'Góc - góc (g.g)', 'Cạnh - cạnh - cạnh (c.c.c)', 'Cạnh huyền - cạnh góc vuông', 'B',
 'Hai tam giác có hai cặp góc tương ứng bằng nhau nên đồng dạng theo trường hợp góc - góc (g.g).', 'published'),

('g8_v50_c10_09', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_10', 'Chương IX. TAM GIÁC ĐỒNG DẠNG', 'practice', 'easy', 'v50_g8_c10_easy_sss_check_ratio',
 'Cho $\triangle ABC$ có độ dài ba cạnh là $3\text{ cm},\; 4\text{ cm},\; 5\text{ cm}$. Bộ ba độ dài nào sau đây có thể là độ dài ba cạnh của một tam giác đồng dạng với $\triangle ABC$?',
 '$5\text{ cm},\; 6\text{ cm},\; 7\text{ cm}$', '$6\text{ cm},\; 8\text{ cm},\; 12\text{ cm}$', '$6\text{ cm},\; 8\text{ cm},\; 10\text{ cm}$', '$4\text{ cm},\; 5\text{ cm},\; 6\text{ cm}$', 'C',
 'Ta có $\frac{3}{6} = \frac{4}{8} = \frac{5}{10} = \frac{1}{2}$, nên tam giác có các cạnh $6\text{ cm},\; 8\text{ cm},\; 10\text{ cm}$ đồng dạng với $\triangle ABC$ theo trường hợp c.c.c.', 'published'),

('g8_v50_c10_10', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_10', 'Chương IX. TAM GIÁC ĐỒNG DẠNG', 'practice', 'easy', 'v50_g8_c10_easy_right_tri_acute_angle',
 'Hai tam giác vuông $\triangle ABC$ (vuông tại $A$) và $\triangle DEF$ (vuông tại $D$) đồng dạng với nhau nếu có thêm điều kiện nào sau đây?',
 '$\widehat{B} = \widehat{E}$', '$AB = DE$', '$BC = EF$', '$AB + AC = DE + DF$', 'A',
 'Hai tam giác vuông có một cặp góc nhọn bằng nhau ($\widehat{B} = \widehat{E}$) thì đồng dạng với nhau theo trường hợp g.g.', 'published'),

('g8_v50_c10_11', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_10', 'Chương IX. TAM GIÁC ĐỒNG DẠNG', 'practice', 'easy', 'v50_g8_c10_easy_congruent_ratio_k1',
 'Nếu $\triangle ABC = \triangle MNP$ thì $\triangle ABC \backsim \triangle MNP$ theo tỉ số đồng dạng $k$ bằng bao nhiêu?',
 '$k = 2$', '$k = \frac{1}{2}$', '$k = 1$', '$k = 0$', 'C',
 'Hai tam giác bằng nhau có các cạnh tương ứng bằng nhau nên tỉ số đồng dạng bằng $1$.', 'published'),

('g8_v50_c10_12', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_10', 'Chương IX. TAM GIÁC ĐỒNG DẠNG', 'practice', 'easy', 'v50_g8_c10_easy_photo_enlarge_scale2',
 'Một bức ảnh hình chữ nhật kích thước $10\text{ cm} \times 15\text{ cm}$ được phóng to thành hình đồng dạng với tỉ số phóng to $k = 2$. Kích thước của bức ảnh sau khi phóng to là:',
 '$20\text{ cm} \times 30\text{ cm}$', '$12\text{ cm} \times 17\text{ cm}$', '$20\text{ cm} \times 15\text{ cm}$', '$15\text{ cm} \times 25\text{ cm}$', 'A',
 'Phóng to theo tỉ số $k = 2$ nên mỗi kích thước nhân $2$: $10 \cdot 2 = 20\text{ cm}$ và $15 \cdot 2 = 30\text{ cm}$.', 'published'),

('g8_v50_c10_13', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_10', 'Chương IX. TAM GIÁC ĐỒNG DẠNG', 'practice', 'easy', 'v50_g8_c10_easy_ladder_wall_5_3',
 'Một chiếc thang dài $5\text{ m}$ tựa vào bức tường thẳng đứng, chân thang cách chân tường $3\text{ m}$. Đầu trên của thang chạm vào tường ở độ cao bao nhiêu mét so với mặt đất?',
 '$2\text{ m}$', '$3{,}5\text{ m}$', '$4{,}5\text{ m}$', '$4\text{ m}$', 'D',
 'Thang, tường và mặt đất tạo thành tam giác vuông có cạnh huyền $5\text{ m}$ và một cạnh góc vuông $3\text{ m}$. Theo định lí Pythagore: $h^2 = 5^2 - 3^2 = 16 = 4^2 \Rightarrow h = 4\text{ m}$.', 'published'),

('g8_v50_c10_14', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_10', 'Chương IX. TAM GIÁC ĐỒNG DẠNG', 'practice', 'medium', 'v50_g8_c10_med_building_shadow_height',
 'Cùng một thời điểm nắng chiếu, một cột cờ cao $4\text{ m}$ đổ bóng trên mặt đất dài $2{,}5\text{ m}$, còn một tòa nhà gần đó đổ bóng dài $15\text{ m}$. Chiều cao của tòa nhà là:',
 '$20\text{ m}$', '$24\text{ m}$', '$28\text{ m}$', '$18\text{ m}$', 'B',
 'Hai tam giác vuông tạo bởi vật và bóng đồng dạng (g.g) nên $\frac{h}{4} = \frac{15}{2{,}5} = 6 \Rightarrow h = 4 \cdot 6 = 24\text{ m}$.', 'published'),

('g8_v50_c10_15', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_10', 'Chương IX. TAM GIÁC ĐỒNG DẠNG', 'practice', 'medium', 'v50_g8_c10_med_similar_area_ratio_sq',
 'Cho $\triangle ABC \backsim \triangle DEF$ theo tỉ số đồng dạng $k = \frac{2}{3}$. Biết diện tích $\triangle ABC$ bằng $20\text{ cm}^2$, diện tích $\triangle DEF$ bằng:',
 '$30\text{ cm}^2$', '$45\text{ cm}^2$', '$40\text{ cm}^2$', '$60\text{ cm}^2$', 'B',
 'Tỉ số diện tích bằng bình phương tỉ số đồng dạng: $\frac{S_{ABC}}{S_{DEF}} = \left(\frac{2}{3}\right)^2 = \frac{4}{9} \Rightarrow S_{DEF} = 20 \cdot \frac{9}{4} = 45\text{ cm}^2$.', 'published'),

('g8_v50_c10_16', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_10', 'Chương IX. TAM GIÁC ĐỒNG DẠNG', 'practice', 'medium', 'v50_g8_c10_med_parallel_segment_mn',
 'Cho $\triangle ABC$ có $BC = 18\text{ cm}$. Trên cạnh $AB$ lấy điểm $M$ sao cho $AM = 4\text{ cm}$ và $MB = 8\text{ cm}$. Kẻ $MN \parallel BC$ ($N \in AC$). Độ dài đoạn thẳng $MN$ bằng:',
 '$9\text{ cm}$', '$12\text{ cm}$', '$4{,}5\text{ cm}$', '$6\text{ cm}$', 'D',
 'Ta có $AB = AM + MB = 12\text{ cm}$. Vì $MN \parallel BC$ nên $\triangle AMN \backsim \triangle ABC \Rightarrow \frac{MN}{18} = \frac{4}{12} = \frac{1}{3} \Rightarrow MN = 6\text{ cm}$.', 'published'),

('g8_v50_c10_17', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_10', 'Chương IX. TAM GIÁC ĐỒNG DẠNG', 'practice', 'medium', 'v50_g8_c10_med_right_tri_altitude_ah',
 'Cho $\triangle ABC$ vuông tại $A$ có $AB = 15\text{ cm},\; AC = 20\text{ cm}$ và đường cao $AH$ ($H \in BC$). Độ dài đường cao $AH$ bằng:',
 '$12\text{ cm}$', '$10\text{ cm}$', '$14\text{ cm}$', '$12{,}5\text{ cm}$', 'A',
 'Theo định lí Pythagore: $BC^2 = 15^2 + 20^2 = 625 = 25^2 \Rightarrow BC = 25\text{ cm}$. Vì $\triangle HBA \backsim \triangle ABC$ nên $AH = \frac{AB \cdot AC}{BC} = \frac{15 \cdot 20}{25} = 12\text{ cm}$.', 'published'),

('g8_v50_c10_18', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_10', 'Chương IX. TAM GIÁC ĐỒNG DẠNG', 'practice', 'medium', 'v50_g8_c10_med_river_width_similar',
 'Để đo chiều rộng $AB$ của một khúc sông, người ta dựng hai tam giác vuông $\triangle ABC$ (vuông tại $B$) và $\triangle DEC$ (vuông tại $E$) sao cho $C$ nằm giữa $B,\; E$ và $A,\; C,\; D$ thẳng hàng. Biết $BC = 24\text{ m},\; CE = 8\text{ m},\; DE = 11\text{ m}$. Chiều rộng $AB$ bằng:',
 '$27\text{ m}$', '$36\text{ m}$', '$33\text{ m}$', '$22\text{ m}$', 'C',
 'Ta có $\triangle ABC \backsim \triangle DEC$ (g.g vì $\widehat{B} = \widehat{E} = 90^\circ$ và $\widehat{ACB} = \widehat{DCE}$ đối đỉnh) nên $\frac{AB}{11} = \frac{24}{8} = 3 \Rightarrow AB = 33\text{ m}$.', 'published');

-- ============================================================================
-- Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN (CHP_KNTT_8_11)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g8_v50_c11_01', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'easy', 'v50_g8_c11_easy_tri_pyramid_faces_edges',
 'Hình chóp tam giác đều có tất cả bao nhiêu mặt và bao nhiêu cạnh?',
 '$4$ mặt và $6$ cạnh', '$3$ mặt và $6$ cạnh', '$4$ mặt và $8$ cạnh', '$5$ mặt và $6$ cạnh', 'A',
 'Hình chóp tam giác đều gồm $1$ mặt đáy, $3$ mặt bên (tổng $4$ mặt) và $3$ cạnh đáy, $3$ cạnh bên (tổng $6$ cạnh).', 'published'),

('g8_v50_c11_02', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'easy', 'v50_g8_c11_easy_quad_pyramid_base_shape',
 'Mặt đáy của hình chóp tứ giác đều là hình gì?',
 'Hình chữ nhật', 'Hình thoi', 'Hình vuông', 'Hình bình hành', 'C',
 'Theo định nghĩa, hình chóp tứ giác đều có mặt đáy là hình vuông.', 'published'),

('g8_v50_c11_03', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'easy', 'v50_g8_c11_easy_quad_pyramid_lateral_shape',
 'Các mặt bên của hình chóp tứ giác đều là những hình gì?',
 'Các tam giác vuông bằng nhau', 'Các tam giác cân bằng nhau', 'Các hình chữ nhật bằng nhau', 'Các hình thang cân bằng nhau', 'B',
 'Hình chóp tứ giác đều có $4$ mặt bên là $4$ tam giác cân bằng nhau có chung đỉnh.', 'published'),

('g8_v50_c11_04', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'easy', 'v50_g8_c11_easy_quad_pyramid_vertices_edges',
 'Hình chóp tứ giác đều có tất cả bao nhiêu đỉnh và bao nhiêu cạnh bên?',
 '$4$ đỉnh và $4$ cạnh bên', '$5$ đỉnh và $8$ cạnh bên', '$6$ đỉnh và $4$ cạnh bên', '$5$ đỉnh và $4$ cạnh bên', 'D',
 'Hình chóp tứ giác đều có $1$ đỉnh chóp, $4$ đỉnh đáy (tổng $5$ đỉnh) và $4$ cạnh bên nối đỉnh chóp tới $4$ đỉnh đáy.', 'published'),

('g8_v50_c11_05', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'easy', 'v50_g8_c11_easy_pyramid_volume_formula',
 'Thể tích $V$ của một hình chóp đều có diện tích đáy $S$ và chiều cao $h$ được tính theo công thức nào sau đây?',
 '$V = S \cdot h$', '$V = \frac{1}{2} S \cdot h$', '$V = 3 S \cdot h$', '$V = \frac{1}{3} S \cdot h$', 'D',
 'Thể tích hình chóp đều bằng một phần ba tích diện tích đáy với chiều cao: $V = \frac{1}{3} S \cdot h$.', 'published'),

('g8_v50_c11_06', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'easy', 'v50_g8_c11_easy_tri_pyramid_vol_direct',
 'Một hình chóp tam giác đều có diện tích đáy bằng $24\text{ cm}^2$ và chiều cao bằng $7\text{ cm}$. Thể tích của hình chóp đó là:',
 '$168\text{ cm}^3$', '$56\text{ cm}^3$', '$84\text{ cm}^3$', '$48\text{ cm}^3$', 'B',
 'Thể tích hình chóp tam giác đều là $V = \frac{1}{3} \cdot 24 \cdot 7 = 56\text{ cm}^3$.', 'published'),

('g8_v50_c11_07', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'medium', 'v50_g8_c11_med_camping_tent_sxq',
 'Một chiếc lều cắm trại có dạng hình chóp tứ giác đều với cạnh đáy $4\text{ m}$ và trung đoạn bằng $3{,}5\text{ m}$. Diện tích vải bạt cần dùng để làm bốn mặt bên của lều (không tính mép gấp) là:',
 '$56\text{ m}^2$', '$14\text{ m}^2$', '$28\text{ m}^2$', '$44\text{ m}^2$', 'C',
 'Nửa chu vi đáy là $p = \frac{4 \cdot 4}{2} = 8\text{ m}$. Diện tích xung quanh lều là $S_{xq} = p \cdot d = 8 \cdot 3{,}5 = 28\text{ m}^2$.', 'published'),

('g8_v50_c11_08', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'medium', 'v50_g8_c11_med_gift_box_stp',
 'Một hộp quà lưu niệm có dạng hình chóp tứ giác đều cạnh đáy $10\text{ cm}$ và trung đoạn $12\text{ cm}$. Diện tích toàn phần của hộp quà đó bằng:',
 '$340\text{ cm}^2$', '$240\text{ cm}^2$', '$480\text{ cm}^2$', '$320\text{ cm}^2$', 'A',
 'Ta có $S_{xq} = \frac{1}{2} \cdot (4 \cdot 10) \cdot 12 = 240\text{ cm}^2$ và $S_{\text{đáy}} = 10^2 = 100\text{ cm}^2$. Vậy $S_{tp} = 240 + 100 = 340\text{ cm}^2$.', 'published'),

('g8_v50_c11_09', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'medium', 'v50_g8_c11_med_crystal_pyramid_vol',
 'Một khối pha lê trang trí có dạng hình chóp tứ giác đều với cạnh đáy $6\text{ cm}$ và chiều cao $10\text{ cm}$. Thể tích của khối pha lê đó là:',
 '$360\text{ cm}^3$', '$180\text{ cm}^3$', '$120\text{ cm}^3$', '$60\text{ cm}^3$', 'C',
 'Diện tích đáy là $6^2 = 36\text{ cm}^2$. Thể tích khối pha lê là $V = \frac{1}{3} \cdot 36 \cdot 10 = 120\text{ cm}^3$.', 'published'),

('g8_v50_c11_10', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'medium', 'v50_g8_c11_med_rubik_tri_pyramid_sxq',
 'Một khối đồ chơi dạng hình chóp tam giác đều có cạnh đáy $8\text{ cm}$ và trung đoạn $9\text{ cm}$. Diện tích xung quanh của khối đồ chơi đó bằng:',
 '$108\text{ cm}^2$', '$216\text{ cm}^2$', '$72\text{ cm}^2$', '$144\text{ cm}^2$', 'A',
 'Nửa chu vi đáy là $p = \frac{3 \cdot 8}{2} = 12\text{ cm}$. Diện tích xung quanh là $S_{xq} = 12 \cdot 9 = 108\text{ cm}^2$.', 'published'),

('g8_v50_c11_11', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'medium', 'v50_g8_c11_med_quad_pyramid_find_height',
 'Một hình chóp tứ giác đều có thể tích bằng $200\text{ cm}^3$ và cạnh đáy bằng $10\text{ cm}$. Chiều cao của hình chóp đó là:',
 '$2\text{ cm}$', '$8\text{ cm}$', '$12\text{ cm}$', '$6\text{ cm}$', 'D',
 'Diện tích đáy là $10^2 = 100\text{ cm}^2$. Chiều cao hình chóp là $h = \frac{3V}{S_{\text{đáy}}} = \frac{3 \cdot 200}{100} = 6\text{ cm}$.', 'published'),

('g8_v50_c11_12', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'medium', 'v50_g8_c11_med_inverted_tank_base_edge',
 'Một chậu cây trang trí dạng hình chóp tứ giác đều đặt ngược có chiều cao $9\text{ dm}$ và sức chứa tối đa $192\text{ dm}^3$ đất. Độ dài cạnh đáy hình vuông của miệng chậu là:',
 '$6\text{ dm}$', '$8\text{ dm}$', '$16\text{ dm}$', '$12\text{ dm}$', 'B',
 'Diện tích đáy là $S_{\text{đáy}} = \frac{3V}{h} = \frac{3 \cdot 192}{9} = 64\text{ dm}^2$. Vì $64 = 8^2$ nên cạnh đáy hình vuông bằng $8\text{ dm}$.', 'published'),

('g8_v50_c11_13', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'medium', 'v50_g8_c11_med_gazebo_roof_slant',
 'Một mái chòi hình chóp tứ giác đều có cạnh đáy $6\text{ m}$ và chiều cao $4\text{ m}$. Độ dài trung đoạn của mái chòi đó bằng:',
 '$7\text{ m}$', '$5\text{ m}$', '$4{,}5\text{ m}$', '$6\text{ m}$', 'B',
 'Nửa cạnh đáy bằng $\frac{6}{2} = 3\text{ m}$. Theo định lí Pythagore: $d^2 = 4^2 + 3^2 = 25 = 5^2$, nên trung đoạn $d = 5\text{ m}$.', 'published'),

('g8_v50_c11_14', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'medium', 'v50_g8_c11_med_pyramid_height_from_slant',
 'Một hình chóp tứ giác đều có cạnh đáy $10\text{ cm}$ và trung đoạn $13\text{ cm}$. Chiều cao của hình chóp đó bằng:',
 '$8\text{ cm}$', '$11\text{ cm}$', '$10\text{ cm}$', '$12\text{ cm}$', 'D',
 'Nửa cạnh đáy bằng $\frac{10}{2} = 5\text{ cm}$. Theo định lí Pythagore: $h^2 = 13^2 - 5^2 = 144 = 12^2$, suy ra chiều cao $h = 12\text{ cm}$.', 'published'),

('g8_v50_c11_15', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'medium', 'v50_g8_c11_med_lantern_tri_find_slant',
 'Một chiếc đèn lồng dạng hình chóp tam giác đều có diện tích xung quanh bằng $135\text{ cm}^2$ và cạnh đáy bằng $9\text{ cm}$. Độ dài trung đoạn của hình chóp đó là:',
 '$10\text{ cm}$', '$15\text{ cm}$', '$5\text{ cm}$', '$12\text{ cm}$', 'A',
 'Nửa chu vi đáy là $p = \frac{3 \cdot 9}{2} = 13{,}5\text{ cm}$. Độ dài trung đoạn là $d = \frac{S_{xq}}{p} = \frac{135}{13{,}5} = 10\text{ cm}$.', 'published'),

('g8_v50_c11_16', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'medium', 'v50_g8_c11_med_tower_roof_paint_cost',
 'Người ta sơn mặt ngoài (bốn mặt bên) của một tháp mái hình chóp tứ giác đều có cạnh đáy $5\text{ m}$ và trung đoạn $6\text{ m}$. Biết chi phí sơn là $45\,000\text{ đồng/m}^2$. Tổng số tiền sơn cần trả là:',
 '$5\,400\,000\text{ đồng}$', '$1\,350\,000\text{ đồng}$', '$2\,700\,000\text{ đồng}$', '$3\,150\,000\text{ đồng}$', 'C',
 'Diện tích xung quanh là $S_{xq} = \frac{1}{2} \cdot (4 \cdot 5) \cdot 6 = 60\text{ m}^2$. Tổng tiền sơn là $60 \cdot 45\,000 = 2\,700\,000\text{ đồng}$.', 'published');
