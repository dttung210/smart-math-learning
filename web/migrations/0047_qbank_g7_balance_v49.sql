-- v49.0 Plan 2 Stage 2.2: Toan 7 KNTT Balance (+112 published questions: 36E / 52M / 24H)

-- Plan 2 - Stage 2.2 (Part 1, v49.0): Grade 7 (Toán 7 - KNTT HK1: Chương I..V) Balance Expansion
-- Adds 56 verified SGK Toán 7 KNTT questions across CHP_KNTT_7_01..05
-- Distribution: C01 (2E/0M/4H=6), C02 (0E/9M/4H=13), C03 (7E/4M/1H=12), C04 (1E/7M/1H=9), C05 (6E/10M/0H=16)
-- Totals: 16 easy + 30 medium + 10 hard = 56 rows | Balanced correct_opt: 14 A, 14 B, 14 C, 14 D

-- ============================================================================
-- Chương I. SỐ HỮU TỈ (CHP_KNTT_7_01)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g7_v49_c01_01', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_01', 'Chương I. SỐ HỮU TỈ', 'practice', 'easy', 'v49_g7_c01_fansipan_temp_fraction',
 'Nhiệt kế điện tử trên đỉnh Fansipan sáng sớm đo được $-1{,}25^\circ\text{C}$. Viết số $-1{,}25$ dưới dạng phân số tối giản với mẫu dương ta được:',
 '$-\frac{5}{4}$', '$-\frac{4}{5}$', '$-\frac{125}{10}$', '$\frac{5}{4}$', 'A',
 'Ta có $-1{,}25 = -\frac{125}{100} = -\frac{5}{4}$.', 'published'),

('g7_v49_c01_02', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_01', 'Chương I. SỐ HỮU TỈ', 'practice', 'easy', 'v49_g7_c01_number_line_left_point',
 'Trên trục số, đoạn thẳng đơn vị từ $0$ đến $1$ được chia thành $5$ phần bằng nhau. Điểm $M$ nằm bên trái điểm $0$ và cách $0$ đúng $3$ phần bằng nhau đó. Điểm $M$ biểu diễn số hữu tỉ nào?',
 '$\frac{3}{5}$', '$-\frac{5}{3}$', '$-\frac{3}{5}$', '$-\frac{2}{5}$', 'C',
 'Mỗi phần bằng $\frac{1}{5}$ đơn vị; điểm $M$ nằm bên trái điểm $0$ và cách $0$ đúng $3$ phần nên $M$ biểu diễn số $-\frac{3}{5}$.', 'published'),

('g7_v49_c01_03', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_01', 'Chương I. SỐ HỮU TỈ', 'practice', 'hard', 'v49_g7_c01_hard_telescope_step3',
 'Giá trị của tổng $T = \frac{1}{1 \cdot 4} + \frac{1}{4 \cdot 7} + \frac{1}{7 \cdot 10} + \dots + \frac{1}{28 \cdot 31}$ bằng:',
 '$\frac{30}{31}$', '$\frac{10}{31}$', '$\frac{9}{31}$', '$\frac{11}{31}$', 'B',
 'Do $\frac{1}{k(k+3)} = \frac{1}{3}\left(\frac{1}{k} - \frac{1}{k+3}\right)$ nên $T = \frac{1}{3}\left(1 - \frac{1}{31}\right) = \frac{1}{3} \cdot \frac{30}{31} = \frac{10}{31}$.', 'published'),

('g7_v49_c01_04', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_01', 'Chương I. SỐ HỮU TỈ', 'practice', 'hard', 'v49_g7_c01_hard_even_power4_neg_root',
 'Tìm số hữu tỉ âm $x$ thỏa mãn $\left(2x - \frac{1}{3}\right)^4 = \frac{16}{81}$:',
 '$x = \frac{1}{2}$', '$x = -\frac{1}{3}$', '$x = -\frac{1}{2}$', '$x = -\frac{1}{6}$', 'D',
 'Vì $\frac{16}{81} = \left(\frac{2}{3}\right)^4 = \left(-\frac{2}{3}\right)^4$ nên $2x - \frac{1}{3} = \frac{2}{3}$ (cho $x = \frac{1}{2}$, loại) hoặc $2x - \frac{1}{3} = -\frac{2}{3} \Rightarrow x = -\frac{1}{6}$.', 'published'),

('g7_v49_c01_05', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_01', 'Chương I. SỐ HỮU TỈ', 'practice', 'hard', 'v49_g7_c01_hard_three_teams_road',
 'Ba đội công nhân cùng sửa một đoạn đường nông thôn. Đội I sửa được $\frac{1}{3}$ đoạn đường, đội II sửa được $\frac{3}{8}$ phần đường còn lại sau khi đội I làm, đội III sửa nốt $50\text{ m}$ cuối cùng. Đoạn đường đó dài bao nhiêu mét?',
 '$120\text{ m}$', '$150\text{ m}$', '$100\text{ m}$', '$144\text{ m}$', 'A',
 'Đội II sửa $\frac{3}{8} \cdot \left(1 - \frac{1}{3}\right) = \frac{1}{4}$ đoạn đường, nên đội III sửa $1 - \frac{1}{3} - \frac{1}{4} = \frac{5}{12}$ đoạn đường. Chiều dài cả đoạn đường là $50 : \frac{5}{12} = 120\text{ m}$.', 'published'),

('g7_v49_c01_06', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_01', 'Chương I. SỐ HỮU TỈ', 'practice', 'hard', 'v49_g7_c01_hard_power3_sum_eq',
 'Tìm số tự nhiên $n$ thỏa mãn $3^{n + 2} + 3^n = 270$:',
 '$n = 2$', '$n = 4$', '$n = 3$', '$n = 5$', 'C',
 'Đặt $3^n$ làm thừa số chung: $3^n \cdot (3^2 + 1) = 270 \Rightarrow 10 \cdot 3^n = 270 \Rightarrow 3^n = 27 = 3^3 \Rightarrow n = 3$.', 'published');

-- ============================================================================
-- Chương II. SỐ THỰC (CHP_KNTT_7_02)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g7_v49_c02_01', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_02', 'Chương II. SỐ THỰC', 'practice', 'medium', 'v49_g7_c02_repeating_decimal_7_12',
 'Viết phân số $\frac{7}{12}$ dưới dạng số thập phân vô hạn tuần hoàn ta được:',
 '$0{,}5(83)$', '$0{,}58(3)$', '$0{,}(583)$', '$0{,}583$', 'B',
 'Thực hiện phép chia $7 : 12 = 0{,}58333\dots = 0{,}58(3)$ (chu kì là $3$).', 'published'),

('g7_v49_c02_02', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_02', 'Chương II. SỐ THỰC', 'practice', 'medium', 'v49_g7_c02_square_tile_side',
 'Một viên gạch men lát nền hình vuông có diện tích $2025\text{ cm}^2$. Độ dài cạnh của viên gạch đó bằng:',
 '$35\text{ cm}$', '$55\text{ cm}$', '$40\text{ cm}$', '$45\text{ cm}$', 'D',
 'Độ dài cạnh viên gạch là căn bậc hai số học của diện tích: $\sqrt{2025} = 45\text{ cm}$ (vì $45^2 = 2025$).', 'published'),

('g7_v49_c02_03', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_02', 'Chương II. SỐ THỰC', 'practice', 'medium', 'v49_g7_c02_arith_sqrt_combo',
 'Giá trị của biểu thức $K = \sqrt{144} - 2\sqrt{25} + \sqrt{\frac{9}{16}}$ bằng:',
 '$\frac{11}{4}$', '$\frac{7}{4}$', '$\frac{9}{4}$', '$\frac{13}{4}$', 'A',
 'Ta có $\sqrt{144} = 12$, $\sqrt{25} = 5$, $\sqrt{\frac{9}{16}} = \frac{3}{4}$, nên $K = 12 - 2 \cdot 5 + \frac{3}{4} = 2 + \frac{3}{4} = \frac{11}{4}$.', 'published'),

('g7_v49_c02_04', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_02', 'Chương II. SỐ THỰC', 'practice', 'medium', 'v49_g7_c02_abs_distance_origin',
 'Trên trục số thực, khoảng cách từ điểm biểu diễn số $-4{,}75$ đến gốc $0$ bằng bao nhiêu?',
 '$-4{,}75$', '$4{,}5$', '$4{,}75$', '$5{,}25$', 'C',
 'Khoảng cách từ điểm $-4{,}75$ đến điểm $0$ trên trục số là giá trị tuyệt đối $|-4{,}75| = 4{,}75$.', 'published'),

('g7_v49_c02_05', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_02', 'Chương II. SỐ THỰC', 'practice', 'medium', 'v49_g7_c02_round_accuracy_50',
 'Làm tròn số $18\,462{,}735$ với độ chính xác $d = 50$ ta được kết quả là:',
 '$18\,460$', '$18\,500$', '$18\,400$', '$18\,000$', 'B',
 'Làm tròn với độ chính xác $d = 50$ là làm tròn đến hàng trăm; chữ số hàng chục là $6 \ge 5$ nên ta được $18\,500$.', 'published'),

('g7_v49_c02_06', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_02', 'Chương II. SỐ THỰC', 'practice', 'medium', 'v49_g7_c02_round_pi_accuracy_005',
 'Làm tròn số $\pi \approx 3{,}1415926\dots$ với độ chính xác $d = 0{,}005$ ta được:',
 '$3{,}1$', '$3{,}142$', '$3{,}15$', '$3{,}14$', 'D',
 'Độ chính xác $d = 0{,}005$ tương ứng làm tròn đến hàng phần trăm; chữ số hàng phần nghìn là $1 < 5$ nên kết quả là $3{,}14$.', 'published'),

('g7_v49_c02_07', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_02', 'Chương II. SỐ THỰC', 'practice', 'medium', 'v49_g7_c02_abs_equation_two_roots',
 'Tất cả các số thực $x$ thỏa mãn $|x - 2{,}5| = 4$ là:',
 '$x = 6{,}5$ hoặc $x = -1{,}5$', '$x = 6{,}5$ hoặc $x = 1{,}5$', '$x = -6{,}5$ hoặc $x = 1{,}5$', '$x = 6{,}5$', 'A',
 'Từ $|x - 2{,}5| = 4$ suy ra $x - 2{,}5 = 4 \Rightarrow x = 6{,}5$ hoặc $x - 2{,}5 = -4 \Rightarrow x = -1{,}5$.', 'published'),

('g7_v49_c02_08', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_02', 'Chương II. SỐ THỰC', 'practice', 'medium', 'v49_g7_c02_compare_sqrt50_7p1',
 'So sánh hai số thực $a = \sqrt{50}$ và $b = 7{,}1$. Khẳng định nào sau đây đúng?',
 '$a > b$', '$a = b$', '$a < b$', '$a = b + 0{,}1$', 'C',
 'Ta có $7{,}1^2 = 50{,}41 > 50 = (\sqrt{50})^2$, mà $7{,}1 > 0$ và $\sqrt{50} > 0$ nên $\sqrt{50} < 7{,}1$, tức $a < b$.', 'published'),

('g7_v49_c02_09', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_02', 'Chương II. SỐ THỰC', 'practice', 'medium', 'v49_g7_c02_garden_yard_side_diff',
 'Một mảnh vườn hình vuông có chu vi $48\text{ m}$ và một mảnh sân hình vuông khác có diện tích $169\text{ m}^2$. Cạnh của mảnh sân dài hơn cạnh của mảnh vườn bao nhiêu mét?',
 '$2\text{ m}$', '$1\text{ m}$', '$3\text{ m}$', '$4\text{ m}$', 'B',
 'Cạnh mảnh vườn là $48 : 4 = 12\text{ m}$; cạnh mảnh sân là $\sqrt{169} = 13\text{ m}$. Vậy cạnh mảnh sân dài hơn $13 - 12 = 1\text{ m}$.', 'published'),

('g7_v49_c02_10', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_02', 'Chương II. SỐ THỰC', 'practice', 'hard', 'v49_g7_c02_hard_abs_linear_pos_root',
 'Tìm số thực dương $x$ thỏa mãn $2\left|x + \frac{1}{3}\right| - \frac{5}{6} = \frac{1}{2}$:',
 '$x = 1$', '$x = \frac{2}{3}$', '$x = \frac{1}{2}$', '$x = \frac{1}{3}$', 'D',
 'Ta có $2\left|x + \frac{1}{3}\right| = \frac{4}{3} \Rightarrow \left|x + \frac{1}{3}\right| = \frac{2}{3}$, cho $x = \frac{1}{3}$ (nhận) hoặc $x = -1$ (loại vì $x > 0$).', 'published'),

('g7_v49_c02_11', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_02', 'Chương II. SỐ THỰC', 'practice', 'hard', 'v49_g7_c02_hard_min_abs_expr',
 'Giá trị nhỏ nhất của biểu thức $A = \left|2x - \frac{3}{4}\right| + 5{,}25$ với $x \in \mathbb{R}$ bằng:',
 '$5{,}25$', '$4{,}5$', '$6$', '$0$', 'A',
 'Vì $\left|2x - \frac{3}{4}\right| \ge 0$ với mọi $x \in \mathbb{R}$ nên $A \ge 5{,}25$; dấu bằng xảy ra khi $x = \frac{3}{8}$.', 'published'),

('g7_v49_c02_12', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_02', 'Chương II. SỐ THỰC', 'practice', 'hard', 'v49_g7_c02_hard_count_int_between_sqrts',
 'Có bao nhiêu số nguyên $x$ thỏa mãn $\sqrt{5} < x < \sqrt{50}$?',
 '$4$', '$6$', '$5$', '$7$', 'C',
 'Vì $2 = \sqrt{4} < \sqrt{5} < \sqrt{9} = 3$ và $7 = \sqrt{49} < \sqrt{50} < \sqrt{64} = 8$ nên $x \in \{3;\; 4;\; 5;\; 6;\; 7\}$, gồm $5$ số nguyên.', 'published'),

('g7_v49_c02_13', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_02', 'Chương II. SỐ THỰC', 'practice', 'hard', 'v49_g7_c02_hard_estimate_product_error',
 'Một học sinh ước lượng tích $P = 39{,}8 \cdot 5{,}12$ bằng cách làm tròn mỗi thừa số đến hàng đơn vị trước khi nhân. Kết quả ước lượng chênh lệch bao nhiêu so với tích đúng $203{,}776$?',
 '$4{,}776$', '$3{,}776$', '$2{,}776$', '$3{,}224$', 'B',
 'Làm tròn đến hàng đơn vị ta được $40 \cdot 5 = 200$. Độ chênh lệch là $|203{,}776 - 200| = 3{,}776$.', 'published');

-- ============================================================================
-- Chương III. GÓC VÀ ĐƯỜNG THẲNG SONG SONG (CHP_KNTT_7_03)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g7_v49_c03_01', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_03', 'Chương III. GÓC VÀ ĐƯỜNG THẲNG SONG SONG', 'practice', 'easy', 'v49_g7_c03_vertical_angles_cross',
 'Hai thanh gỗ thẳng bắt chéo nhau tại điểm $O$ tạo thành một góc có số đo $58^\circ$. Số đo góc đối đỉnh với góc đó bằng:',
 '$122^\circ$', '$32^\circ$', '$116^\circ$', '$58^\circ$', 'D',
 'Hai góc đối đỉnh thì bằng nhau, nên góc đối đỉnh với góc $58^\circ$ có số đo bằng $58^\circ$.', 'published'),

('g7_v49_c03_02', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_03', 'Chương III. GÓC VÀ ĐƯỜNG THẲNG SONG SONG', 'practice', 'easy', 'v49_g7_c03_supplementary_adjacent',
 'Cho hai góc kề bù $\widehat{xOy}$ và $\widehat{yOz}$ biết $\widehat{xOy} = 115^\circ$. Số đo góc $\widehat{yOz}$ bằng:',
 '$65^\circ$', '$75^\circ$', '$55^\circ$', '$115^\circ$', 'A',
 'Hai góc kề bù có tổng số đo bằng $180^\circ$, nên $\widehat{yOz} = 180^\circ - 115^\circ = 65^\circ$.', 'published'),

('g7_v49_c03_03', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_03', 'Chương III. GÓC VÀ ĐƯỜNG THẲNG SONG SONG', 'practice', 'easy', 'v49_g7_c03_angle_bisector_half',
 'Tia $Ot$ là tia phân giác của góc $\widehat{mOn} = 84^\circ$. Số đo góc $\widehat{mOt}$ bằng:',
 '$168^\circ$', '$44^\circ$', '$42^\circ$', '$96^\circ$', 'C',
 'Vì $Ot$ là tia phân giác của $\widehat{mOn}$ nên $\widehat{mOt} = \frac{1}{2}\widehat{mOn} = \frac{84^\circ}{2} = 42^\circ$.', 'published'),

('g7_v49_c03_04', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_03', 'Chương III. GÓC VÀ ĐƯỜNG THẲNG SONG SONG', 'practice', 'easy', 'v49_g7_c03_euclid_postulate_count',
 'Theo tiên đề Euclid, qua một điểm $M$ nằm ngoài đường thẳng $d$ cho trước, có bao nhiêu đường thẳng đi qua $M$ và song song với $d$?',
 'Vô số đường thẳng', 'Duy nhất một đường thẳng', 'Hai đường thẳng', 'Không có đường thẳng nào', 'B',
 'Tiên đề Euclid khẳng định: qua một điểm ở ngoài một đường thẳng, chỉ có một đường thẳng song song với đường thẳng đó.', 'published'),

('g7_v49_c03_05', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_03', 'Chương III. GÓC VÀ ĐƯỜNG THẲNG SONG SONG', 'practice', 'easy', 'v49_g7_c03_corresponding_angle_parallel',
 'Đường thẳng $c$ cắt hai đường thẳng song song $a$ và $b$. Biết một góc tạo bởi $c$ và $a$ có số đo $72^\circ$, số đo góc đồng vị với nó tại giao điểm của $c$ và $b$ là:',
 '$108^\circ$', '$18^\circ$', '$144^\circ$', '$72^\circ$', 'D',
 'Khi đường thẳng $c$ cắt hai đường thẳng song song $a$ và $b$, hai góc đồng vị luôn bằng nhau, nên số đo là $72^\circ$.', 'published'),

('g7_v49_c03_06', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_03', 'Chương III. GÓC VÀ ĐƯỜNG THẲNG SONG SONG', 'practice', 'easy', 'v49_g7_c03_alternate_interior_prop',
 'Nếu một đường thẳng cắt hai đường thẳng song song thì cặp góc so le trong có tính chất nào sau đây?',
 'Bằng nhau', 'Bù nhau', 'Phụ nhau', 'Có tổng bằng $90^\circ$', 'A',
 'Theo tính chất hai đường thẳng song song, một đường thẳng cắt hai đường thẳng song song tạo thành các cặp góc so le trong bằng nhau.', 'published'),

('g7_v49_c03_07', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_03', 'Chương III. GÓC VÀ ĐƯỜNG THẲNG SONG SONG', 'practice', 'easy', 'v49_g7_c03_theorem_conclusion_perp',
 'Xét định lí: "Nếu một đường thẳng vuông góc với một trong hai đường thẳng song song thì nó cũng vuông góc với đường thẳng kia." Phần **kết luận** của định lí là:',
 'Một đường thẳng vuông góc với một trong hai đường thẳng song song', 'Hai đường thẳng song song với nhau', 'Nó cũng vuông góc với đường thẳng kia', 'Ba đường thẳng cùng vuông góc với nhau', 'C',
 'Trong cấu trúc "Nếu ... thì ...", phần đứng sau từ "thì" là kết luận của định lí: "Nó cũng vuông góc với đường thẳng kia".', 'published'),

('g7_v49_c03_08', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_03', 'Chương III. GÓC VÀ ĐƯỜNG THẲNG SONG SONG', 'practice', 'medium', 'v49_g7_c03_intersecting_lines_3to1',
 'Cho hai đường thẳng $xx''$ và $yy''$ cắt nhau tại $O$ sao cho $\widehat{xOy} = 3\widehat{xOy''}$. Số đo góc $\widehat{x''Oy''}$ bằng:',
 '$45^\circ$', '$135^\circ$', '$120^\circ$', '$60^\circ$', 'B',
 'Vì $\widehat{xOy}$ và $\widehat{xOy''}$ kề bù nên $3\widehat{xOy''} + \widehat{xOy''} = 180^\circ \Rightarrow \widehat{xOy''} = 45^\circ$, suy ra $\widehat{x''Oy''} = \widehat{xOy} = 135^\circ$ (đối đỉnh).', 'published'),

('g7_v49_c03_09', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_03', 'Chương III. GÓC VÀ ĐƯỜNG THẲNG SONG SONG', 'practice', 'medium', 'v49_g7_c03_supp_and_bisector_sum',
 'Cho hai góc kề bù $\widehat{AOB}$ và $\widehat{BOC}$ với $\widehat{AOB} = 70^\circ$. Gọi $Om$ là tia phân giác của $\widehat{BOC}$. Số đo góc $\widehat{AOm}$ bằng:',
 '$110^\circ$', '$145^\circ$', '$55^\circ$', '$125^\circ$', 'D',
 'Ta có $\widehat{BOC} = 180^\circ - 70^\circ = 110^\circ \Rightarrow \widehat{BOm} = 55^\circ$. Vì tia $OB$ nằm giữa $OA$ và $Om$ nên $\widehat{AOm} = 70^\circ + 55^\circ = 125^\circ$.', 'published'),

('g7_v49_c03_10', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_03', 'Chương III. GÓC VÀ ĐƯỜNG THẲNG SONG SONG', 'practice', 'medium', 'v49_g7_c03_fence_cointerior_ratio',
 'Trên hàng rào gỗ, hai thanh dọc song song $a \parallel b$ bị một thanh chéo $c$ cắt qua tạo thành hai góc trong cùng phía có tỉ số là $2 : 3$. Số đo góc lớn hơn trong hai góc đó bằng:',
 '$108^\circ$', '$72^\circ$', '$120^\circ$', '$112^\circ$', 'A',
 'Hai góc trong cùng phía bù nhau nên tổng bằng $180^\circ$. Chia thành $2 + 3 = 5$ phần bằng nhau, góc lớn chiếm $3$ phần nên bằng $180^\circ \cdot \frac{3}{5} = 108^\circ$.', 'published'),

('g7_v49_c03_11', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_03', 'Chương III. GÓC VÀ ĐƯỜNG THẲNG SONG SONG', 'practice', 'medium', 'v49_g7_c03_two_perp_same_line_transversal',
 'Cho ba đường thẳng phân biệt $a, b, c$ thỏa mãn $a \perp c$ và $b \perp c$. Đường thẳng $d$ cắt $a$ tại $A$ và cắt $b$ tại $B$ sao cho một góc tạo bởi $d$ và $a$ bằng $124^\circ$. Số đo góc nhọn tạo bởi $d$ và $b$ bằng:',
 '$124^\circ$', '$66^\circ$', '$56^\circ$', '$34^\circ$', 'C',
 'Vì $a \perp c$ và $b \perp c$ nên $a \parallel b$. Góc đồng vị tại $B$ bằng $124^\circ$, suy ra góc nhọn kề bù với nó tại $B$ là $180^\circ - 124^\circ = 56^\circ$.', 'published'),

('g7_v49_c03_12', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_03', 'Chương III. GÓC VÀ ĐƯỜNG THẲNG SONG SONG', 'practice', 'hard', 'v49_g7_c03_hard_zigzag_auxiliary_parallel',
 'Cho hai tia song song cùng chiều $Ax \parallel Cy$ và điểm $B$ nằm giữa hai đường thẳng chứa hai tia đó sao cho $\widehat{xAB} = 38^\circ$, $\widehat{yCB} = 47^\circ$ (tia $Bz$ song song cùng chiều với $Ax$ nằm trong góc $\widehat{ABC}$). Số đo góc $\widehat{ABC}$ bằng:',
 '$95^\circ$', '$85^\circ$', '$75^\circ$', '$90^\circ$', 'B',
 'Kẻ $Bz \parallel Ax \parallel Cy$ nằm trong góc $\widehat{ABC}$. Theo tính chất góc so le trong, $\widehat{ABz} = \widehat{xAB} = 38^\circ$ và $\widehat{CBz} = \widehat{yCB} = 47^\circ$, nên $\widehat{ABC} = 38^\circ + 47^\circ = 85^\circ$.', 'published');

-- ============================================================================
-- Chương IV. TAM GIÁC BẰNG NHAU (CHP_KNTT_7_04)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g7_v49_c04_01', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_04', 'Chương IV. TAM GIÁC BẰNG NHAU', 'practice', 'easy', 'v49_g7_c04_traffic_sign_angle_sum',
 'Một biển báo giao thông có dạng tam giác $ABC$ với $\widehat{A} = 60^\circ$ và $\widehat{B} = 55^\circ$. Số đo góc $\widehat{C}$ của biển báo đó bằng:',
 '$75^\circ$', '$55^\circ$', '$60^\circ$', '$65^\circ$', 'D',
 'Tổng ba góc trong tam giác $ABC$ bằng $180^\circ$, nên $\widehat{C} = 180^\circ - 60^\circ - 55^\circ = 65^\circ$.', 'published'),

('g7_v49_c04_02', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_04', 'Chương IV. TAM GIÁC BẰNG NHAU', 'practice', 'medium', 'v49_g7_c04_congruent_tri_perimeter_side',
 'Cho $\triangle ABC = \triangle MNP$ biết $AB = 6\text{ cm}$, $BC = 8\text{ cm}$ và chu vi tam giác $MNP$ bằng $23\text{ cm}$. Độ dài cạnh $MP$ bằng:',
 '$9\text{ cm}$', '$7\text{ cm}$', '$8\text{ cm}$', '$10\text{ cm}$', 'A',
 'Vì $\triangle ABC = \triangle MNP$ nên $MN = AB = 6\text{ cm}$ và $NP = BC = 8\text{ cm}$. Suy ra $MP = 23 - 6 - 8 = 9\text{ cm}$.', 'published'),

('g7_v49_c04_03', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_04', 'Chương IV. TAM GIÁC BẰNG NHAU', 'practice', 'medium', 'v49_g7_c04_isosceles_base_angle',
 'Cho tam giác $DEF$ cân tại $D$ có góc ở đỉnh $\widehat{D} = 52^\circ$. Số đo góc ở đáy $\widehat{E}$ bằng:',
 '$52^\circ$', '$128^\circ$', '$64^\circ$', '$76^\circ$', 'C',
 'Tam giác $DEF$ cân tại $D$ nên $\widehat{E} = \widehat{F} = \frac{180^\circ - 52^\circ}{2} = 64^\circ$.', 'published'),

('g7_v49_c04_04', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_04', 'Chương IV. TAM GIÁC BẰNG NHAU', 'practice', 'medium', 'v49_g7_c04_exterior_angle_sum',
 'Cho tam giác $PQR$ có $\widehat{P} = 48^\circ$ và $\widehat{Q} = 67^\circ$. Số đo góc ngoài tại đỉnh $R$ của tam giác $PQR$ bằng:',
 '$65^\circ$', '$115^\circ$', '$105^\circ$', '$125^\circ$', 'B',
 'Góc ngoài của tam giác bằng tổng hai góc trong không kề với nó: $\widehat{P} + \widehat{Q} = 48^\circ + 67^\circ = 115^\circ$.', 'published'),

('g7_v49_c04_05', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_04', 'Chương IV. TAM GIÁC BẰNG NHAU', 'practice', 'medium', 'v49_g7_c04_perp_bisector_perimeter',
 'Điểm $M$ nằm trên đường trung trực của đoạn thẳng $AB$. Biết $MA = 7{,}5\text{ cm}$ và $AB = 9\text{ cm}$, chu vi tam giác $MAB$ bằng:',
 '$16{,}5\text{ cm}$', '$22{,}5\text{ cm}$', '$25{,}5\text{ cm}$', '$24\text{ cm}$', 'D',
 'Vì $M$ thuộc đường trung trực của $AB$ nên $MB = MA = 7{,}5\text{ cm}$. Chu vi $\triangle MAB$ là $7{,}5 + 7{,}5 + 9 = 24\text{ cm}$.', 'published'),

('g7_v49_c04_06', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_04', 'Chương IV. TAM GIÁC BẰNG NHAU', 'practice', 'medium', 'v49_g7_c04_right_tri_hyp_acute',
 'Cho $\triangle ABC$ vuông tại $A$ và $\triangle DEF$ vuông tại $D$ có $BC = EF$ và $\widehat{B} = \widehat{E}$. Hai tam giác vuông này bằng nhau theo trường hợp nào?',
 'Cạnh huyền – góc nhọn', 'Cạnh huyền – cạnh góc vuông', 'Cạnh – góc – cạnh', 'Cạnh – cạnh – cạnh', 'A',
 'Hai tam giác vuông có cạnh huyền $BC = EF$ và một cặp góc nhọn tương ứng $\widehat{B} = \widehat{E}$ nên bằng nhau theo trường hợp cạnh huyền – góc nhọn.', 'published'),

('g7_v49_c04_07', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_04', 'Chương IV. TAM GIÁC BẰNG NHAU', 'practice', 'medium', 'v49_g7_c04_midpoint_segments_sas',
 'Hai đoạn thẳng $AB$ và $CD$ cắt nhau tại trung điểm $O$ của mỗi đoạn. Khẳng định nào sau đây chắc chắn đúng?',
 '$AC = AB$', '$OA = OC$', '$\triangle OAC = \triangle OBD$ theo trường hợp c.g.c', '$\triangle OAC = \triangle ODB$ theo trường hợp c.c.c', 'C',
 'Xét $\triangle OAC$ và $\triangle OBD$ có $OA = OB$, $\widehat{AOC} = \widehat{BOD}$ (đối đỉnh), $OC = OD$ nên $\triangle OAC = \triangle OBD$ (c.g.c).', 'published'),

('g7_v49_c04_08', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_04', 'Chương IV. TAM GIÁC BẰNG NHAU', 'practice', 'medium', 'v49_g7_c04_isosceles_60_equilateral',
 'Cho tam giác $ABC$ cân tại $A$ có $\widehat{B} = 60^\circ$ và $BC = 11\text{ cm}$. Chu vi tam giác $ABC$ bằng:',
 '$22\text{ cm}$', '$33\text{ cm}$', '$44\text{ cm}$', '$30\text{ cm}$', 'B',
 'Tam giác cân có một góc bằng $60^\circ$ là tam giác đều, nên $AB = AC = BC = 11\text{ cm}$, suy ra chu vi bằng $3 \cdot 11 = 33\text{ cm}$.', 'published'),

('g7_v49_c04_09', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_04', 'Chương IV. TAM GIÁC BẰNG NHAU', 'practice', 'hard', 'v49_g7_c04_hard_isosceles_perp_bisector_angle',
 'Cho tam giác $ABC$ cân tại $A$ có $\widehat{A} = 40^\circ$. Đường trung trực của cạnh $AB$ cắt cạnh $AC$ tại điểm $D$. Số đo góc $\widehat{DBC}$ bằng:',
 '$40^\circ$', '$20^\circ$', '$35^\circ$', '$30^\circ$', 'D',
 'Ta có $\widehat{ABC} = \frac{180^\circ - 40^\circ}{2} = 70^\circ$. Do $D$ thuộc đường trung trực của $AB$ nên $DA = DB \Rightarrow \widehat{ABD} = \widehat{A} = 40^\circ$, suy ra $\widehat{DBC} = 70^\circ - 40^\circ = 30^\circ$.', 'published');

-- ============================================================================
-- Chương V. THU THẬP VÀ BIỂU DIỄN DỮ LIỆU (CHP_KNTT_7_05)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g7_v49_c05_01', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_05', 'Chương V. THU THẬP VÀ BIỂU DIỄN DỮ LIỆU', 'practice', 'easy', 'v49_g7_c05_identify_numerical_data',
 'Trong các dữ liệu thu thập từ học sinh lớp 7A sau đây, dữ liệu nào là **dữ liệu số**?',
 'Chiều cao của học sinh (đơn vị: cm)', 'Món ăn sáng yêu thích', 'Môn thể thao ưa thích', 'Màu sắc yêu thích', 'A',
 'Chiều cao đo bằng đơn vị cm nhận giá trị là các con số nên là dữ liệu số; các dữ liệu còn lại không là số.', 'published'),

('g7_v49_c05_02', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_05', 'Chương V. THU THẬP VÀ BIỂU DIỄN DỮ LIỆU', 'practice', 'easy', 'v49_g7_c05_choose_line_chart_temp',
 'Để biểu diễn sự thay đổi nhiệt độ trung bình của thành phố Đà Lạt qua $12$ tháng trong năm, loại biểu đồ nào thích hợp nhất?',
 'Biểu đồ hình quạt tròn', 'Biểu đồ tranh', 'Biểu đồ đoạn thẳng', 'Bảng liệt kê không có số', 'C',
 'Biểu đồ đoạn thẳng dùng để biểu diễn sự thay đổi của một đại lượng theo thời gian (qua các tháng trong năm).', 'published'),

('g7_v49_c05_03', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_05', 'Chương V. THU THẬP VÀ BIỂU DIỄN DỮ LIỆU', 'practice', 'easy', 'v49_g7_c05_pie_chart_total_percent',
 'Trong một biểu đồ hình quạt tròn biểu diễn cơ cấu các loại sách trong thư viện trường, tổng tỉ lệ phần trăm của tất cả các hình quạt luôn bằng:',
 '$360\%$', '$100\%$', '$180\%$', '$50\%$', 'B',
 'Hình tròn đại diện cho toàn thể dữ liệu ($100\%$), nên tổng tỉ lệ phần trăm của tất cả các hình quạt luôn bằng $100\%$.', 'published'),

('g7_v49_c05_04', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_05', 'Chương V. THU THẬP VÀ BIỂU DIỄN DỮ LIỆU', 'practice', 'easy', 'v49_g7_c05_classify_fruit_unordered',
 'Khảo sát $40$ học sinh lớp 7B về loại trái cây yêu thích nhất (xoài, cam, táo, dưa hấu). Dãy dữ liệu thu được thuộc loại nào?',
 'Dữ liệu số rời rạc', 'Dữ liệu số liên tục', 'Dữ liệu không là số, có thể sắp thứ tự', 'Dữ liệu không là số, không thể sắp thứ tự', 'D',
 'Tên các loại trái cây là dữ liệu không là số và không có thứ tự hơn kém tự nhiên nên thuộc loại không thể sắp thứ tự.', 'published'),

('g7_v49_c05_05', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_05', 'Chương V. THU THẬP VÀ BIỂU DIỄN DỮ LIỆU', 'practice', 'easy', 'v49_g7_c05_representative_sample_grade7',
 'Để khảo sát mức độ yêu thích môn Toán của toàn thể học sinh khối 7 một trường THCS, cách chọn mẫu nào sau đây đảm bảo **tính đại diện** nhất?',
 'Chọn ngẫu nhiên $10$ học sinh ở mỗi lớp trong toàn khối 7', 'Chỉ hỏi các bạn trong đội tuyển học sinh giỏi Toán khối 7', 'Chỉ hỏi các bạn nam ở lớp 7A', 'Chỉ hỏi $15$ bạn học sinh ngồi bàn đầu lớp 7B', 'A',
 'Chọn ngẫu nhiên một số học sinh ở tất cả các lớp trong khối giúp mẫu khách quan và đại diện cho toàn khối 7.', 'published'),

('g7_v49_c05_06', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_05', 'Chương V. THU THẬP VÀ BIỂU DIỄN DỮ LIỆU', 'practice', 'easy', 'v49_g7_c05_pie_chart_purpose',
 'Biểu đồ hình quạt tròn thường được sử dụng với mục đích chính nào sau đây?',
 'Theo dõi tốc độ tăng giảm liên tục theo từng giờ', 'Tìm giá trị trung bình của một dãy số', 'Biểu diễn tỉ lệ phần trăm của từng thành phần so với toàn thể', 'So sánh trực tiếp độ dài của các đoạn thẳng', 'C',
 'Biểu đồ hình quạt tròn trực quan hóa tỉ lệ phần trăm của mỗi thành phần trong một tổng thể $100\%$.', 'published'),

('g7_v49_c05_07', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_05', 'Chương V. THU THẬP VÀ BIỂU DIỄN DỮ LIỆU', 'practice', 'medium', 'v49_g7_c05_pie_club_football_count',
 'Biểu đồ hình quạt tròn biểu diễn tỉ lệ tham gia câu lạc bộ của $200$ học sinh khối 7 gồm: Bóng đá $35\%$, Cầu lông $25\%$, Cờ vua $15\%$, Mỹ thuật $25\%$. Số học sinh tham gia câu lạc bộ Bóng đá là:',
 '$60$ học sinh', '$70$ học sinh', '$75$ học sinh', '$50$ học sinh', 'B',
 'Số học sinh tham gia câu lạc bộ Bóng đá là $200 \cdot 35\% = 70$ học sinh.', 'published'),

('g7_v49_c05_08', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_05', 'Chương V. THU THẬP VÀ BIỂU DIỄN DỮ LIỆU', 'practice', 'medium', 'v49_g7_c05_pie_commute_remainder',
 'Trong biểu đồ hình quạt tròn biểu diễn phương tiện đi học của $160$ học sinh: xe đạp $45\%$, đi bộ $20\%$, xe buýt $15\%$, phần còn lại là phụ huynh đưa đón. Có bao nhiêu học sinh được phụ huynh đưa đón?',
 '$24$ học sinh', '$36$ học sinh', '$40$ học sinh', '$32$ học sinh', 'D',
 'Tỉ lệ học sinh được phụ huynh đưa đón là $100\% - 45\% - 20\% - 15\% = 20\%$, tương ứng $160 \cdot 20\% = 32$ học sinh.', 'published'),

('g7_v49_c05_09', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_05', 'Chương V. THU THẬP VÀ BIỂU DIỄN DỮ LIỆU', 'practice', 'medium', 'v49_g7_c05_line_rainfall_diff',
 'Biểu đồ đoạn thẳng ghi nhận lượng mưa tại một trạm khí tượng từ tháng 5 đến tháng 8 lần lượt là $120\text{ mm}$; $165\text{ mm}$; $210\text{ mm}$; $185\text{ mm}$. Lượng mưa tháng 7 nhiều hơn tháng 5 bao nhiêu mi-li-mét?',
 '$90\text{ mm}$', '$85\text{ mm}$', '$65\text{ mm}$', '$45\text{ mm}$', 'A',
 'Lượng mưa tháng 7 là $210\text{ mm}$ và tháng 5 là $120\text{ mm}$, nên tháng 7 nhiều hơn tháng 5 là $210 - 120 = 90\text{ mm}$.', 'published'),

('g7_v49_c05_10', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_05', 'Chương V. THU THẬP VÀ BIỂU DIỄN DỮ LIỆU', 'practice', 'medium', 'v49_g7_c05_line_bookstore_average',
 'Biểu đồ đoạn thẳng biểu diễn số quyển sách một cửa hàng bán được trong $5$ ngày đầu tuần: Thứ Hai $42$, Thứ Ba $38$, Thứ Tư $55$, Thứ Năm $49$, Thứ Sáu $66$. Trung bình mỗi ngày cửa hàng bán được bao nhiêu quyển sách?',
 '$48$ quyển', '$52$ quyển', '$50$ quyển', '$49$ quyển', 'C',
 'Tổng số sách bán trong $5$ ngày là $42 + 38 + 55 + 49 + 66 = 250$ quyển; trung bình mỗi ngày bán $250 : 5 = 50$ quyển.', 'published'),

('g7_v49_c05_11', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_05', 'Chương V. THU THẬP VÀ BIỂU DIỄN DỮ LIỆU', 'practice', 'medium', 'v49_g7_c05_pie_central_angle_30pct',
 'Trong một biểu đồ hình quạt tròn, hình quạt biểu diễn nhóm học sinh xếp loại Tốt chiếm $30\%$. Số đo góc ở tâm của hình quạt đó bằng:',
 '$120^\circ$', '$108^\circ$', '$90^\circ$', '$100^\circ$', 'B',
 'Cả hình tròn ứng với góc ở tâm $360^\circ$, nên $30\%$ ứng với góc ở tâm $360^\circ \cdot 30\% = 108^\circ$.', 'published'),

('g7_v49_c05_12', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_05', 'Chương V. THU THẬP VÀ BIỂU DIỄN DỮ LIỆU', 'practice', 'medium', 'v49_g7_c05_pie_green_day_total_from_diff',
 'Biểu đồ hình quạt tròn biểu diễn tỉ lệ khối lượng các loại rác tái chế thu gom trong Ngày hội Xanh: Giấy $44\%$, Nhựa $32\%$, Kim loại $14\%$, Khác $10\%$. Biết lượng giấy nhiều hơn lượng nhựa $18\text{ kg}$, tổng khối lượng rác thu gom được là:',
 '$120\text{ kg}$', '$180\text{ kg}$', '$140\text{ kg}$', '$150\text{ kg}$', 'D',
 'Hiệu tỉ lệ giữa giấy và nhựa là $44\% - 32\% = 12\%$, ứng với $18\text{ kg}$. Vậy tổng khối lượng rác là $18 : 12\% = 150\text{ kg}$.', 'published'),

('g7_v49_c05_13', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_05', 'Chương V. THU THẬP VÀ BIỂU DIỄN DỮ LIỆU', 'practice', 'medium', 'v49_g7_c05_line_museum_pct_increase',
 'Biểu đồ đoạn thẳng thống kê lượt khách tham quan bảo tàng trong năm: Quý I có $1\,200$ lượt, Quý II có $1\,500$ lượt, Quý III có $2\,100$ lượt, Quý IV có $1\,680$ lượt. Từ Quý II sang Quý III, số lượt khách tăng bao nhiêu phần trăm?',
 '$40\%$', '$30\%$', '$35\%$', '$28{,}6\%$', 'A',
 'Số lượt khách tăng thêm là $2\,100 - 1\,500 = 600$ lượt; tỉ lệ phần trăm tăng là $\frac{600}{1\,500} \cdot 100\% = 40\%$.', 'published'),

('g7_v49_c05_14', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_05', 'Chương V. THU THẬP VÀ BIỂU DIỄN DỮ LIỆU', 'practice', 'medium', 'v49_g7_c05_pie_compute_pct_electric_stove',
 'Khảo sát $80$ hộ gia đình về loại bếp nấu chính: $52$ hộ dùng bếp điện, $20$ hộ dùng bếp ga, $8$ hộ dùng loại khác. Khi vẽ biểu đồ hình quạt tròn, hình quạt biểu diễn số hộ dùng bếp điện chiếm tỉ lệ bao nhiêu?',
 '$60\%$', '$52\%$', '$65\%$', '$70\%$', 'C',
 'Tỉ lệ phần trăm số hộ dùng bếp điện là $\frac{52}{80} \cdot 100\% = 65\%$.', 'published'),

('g7_v49_c05_15', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_05', 'Chương V. THU THẬP VÀ BIỂU DIỄN DỮ LIỆU', 'practice', 'medium', 'v49_g7_c05_line_electricity_steepest_rise',
 'Biểu đồ đoạn thẳng ghi lại lượng điện tiêu thụ của một hộ gia đình trong $4$ tháng: Tháng 3 là $240\text{ kWh}$, Tháng 4 là $260\text{ kWh}$, Tháng 5 là $325\text{ kWh}$, Tháng 6 là $310\text{ kWh}$. Giữa hai tháng liên tiếp nào lượng điện có mức tăng lớn nhất?',
 'Từ Tháng 3 sang Tháng 4', 'Từ Tháng 4 sang Tháng 5', 'Từ Tháng 5 sang Tháng 6', 'Tăng đều nhau giữa các tháng', 'B',
 'Mức thay đổi lần lượt là $+20\text{ kWh}$ (T3–T4), $+65\text{ kWh}$ (T4–T5), $-15\text{ kWh}$ (T5–T6); tăng mạnh nhất là từ Tháng 4 sang Tháng 5.', 'published'),

('g7_v49_c05_16', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_05', 'Chương V. THU THẬP VÀ BIỂU DIỄN DỮ LIỆU', 'practice', 'medium', 'v49_g7_c05_pie_library_two_categories_sum',
 'Thư viện thống kê $300$ lượt mượn sách trong tuần bằng biểu đồ hình quạt tròn: Truyện thiếu nhi $40\%$, Khoa học tự nhiên $28\%$, Lịch sử $18\%$, Ngoại ngữ $14\%$. Tổng số lượt mượn sách Khoa học tự nhiên và Lịch sử là:',
 '$126$ lượt', '$144$ lượt', '$132$ lượt', '$138$ lượt', 'D',
 'Tổng tỉ lệ hai loại sách là $28\% + 18\% = 46\%$, tương ứng $300 \cdot 46\% = 138$ lượt mượn.', 'published');

-- Plan 2 - Stage 2.2 (Part 2, v49.0): Grade 7 (Toán 7 - KNTT HK2: Chương VI..X) Balance Expansion
-- Adds 56 verified SGK Toán 7 KNTT questions across CHP_KNTT_7_07..11
-- Distribution: C07 (2E/0M/4H=6), C08 (0E/0M/5H=5), C09 (1E/12M/0H=13), C10 (17E/0M/0H=17), C11 (0E/10M/5H=15)
-- Totals: 20 easy + 22 medium + 14 hard = 56 rows | Balanced correct_opt: 14 A, 14 B, 14 C, 14 D

-- ============================================================================
-- Chương VI. TỈ LỆ THỨC VÀ ĐẠI LƯỢNG TỈ LỆ (CHP_KNTT_7_07)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g7_v49_c07_01', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_07', 'Chương VI. TỈ LỆ THỨC VÀ ĐẠI LƯỢNG TỈ LỆ', 'practice', 'easy', 'v49_g7_c07_orange_juice_ratio',
 'Theo công thức pha nước cam, tỉ số giữa thể tích nước cốt cam và nước lọc là $2 : 5$. Nếu dùng $60\text{ ml}$ nước cốt cam thì cần bao nhiêu nước lọc?',
 '$150\text{ ml}$', '$120\text{ ml}$', '$24\text{ ml}$', '$300\text{ ml}$', 'A',
 'Gọi thể tích nước lọc là $x\text{ (ml)}$. Từ $\frac{60}{x} = \frac{2}{5}$ suy ra $x = \frac{60 \cdot 5}{2} = 150\text{ ml}$.', 'published'),

('g7_v49_c07_02', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_07', 'Chương VI. TỈ LỆ THỨC VÀ ĐẠI LƯỢNG TỈ LỆ', 'practice', 'easy', 'v49_g7_c07_direct_proportion_books',
 'Một thư viện đóng sách vào các thùng giống nhau, mỗi thùng xếp đúng $5$ quyển sách. Gọi $y$ là tổng số sách trong $x$ thùng ($y = 5x$). Khi $x = 12$ thì giá trị của $y$ bằng:',
 '$17$', '$60$', '$2{,}4$', '$48$', 'B',
 'Thay $x = 12$ vào công thức $y = 5x$ ta được $y = 5 \cdot 12 = 60$ quyển sách.', 'published'),

('g7_v49_c07_03', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_07', 'Chương VI. TỈ LỆ THỨC VÀ ĐẠI LƯỢNG TỈ LỆ', 'practice', 'hard', 'v49_g7_c07_carpenter_workshop_reallocate',
 'Một xưởng mộc giao cho $18$ thợ đóng xong một lô bàn học trong $14$ ngày (năng suất mỗi thợ như nhau). Sau khi làm chung được $4$ ngày, xưởng điều bớt $3$ thợ sang công trình khác. Số thợ còn lại cần làm thêm bao nhiêu ngày nữa để hoàn thành lô bàn học đó?',
 '$10$ ngày', '$14$ ngày', '$12$ ngày', '$15$ ngày', 'C',
 'Phần việc còn lại đủ cho $18$ thợ làm trong $14 - 4 = 10$ ngày. Còn $18 - 3 = 15$ thợ nên số ngày cần thêm là $\frac{18 \cdot 10}{15} = 12$ ngày.', 'published'),

('g7_v49_c07_04', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_07', 'Chương VI. TỈ LỆ THỨC VÀ ĐẠI LƯỢNG TỈ LỆ', 'practice', 'hard', 'v49_g7_c07_gearbox_three_gears_sum',
 'Trong một hộp số gồm ba bánh răng $X, Y, Z$ ăn khớp nối tiếp ($X$ khớp với $Y$, $Y$ khớp với $Z$) có số răng lần lượt là $24$, $36$ và $18$. Trong $1$ phút, tổng số vòng quay của cả ba bánh răng là $180$ vòng. Số vòng quay trong $1$ phút của bánh răng $Z$ là:',
 '$60$ vòng', '$40$ vòng', '$90$ vòng', '$80$ vòng', 'D',
 'Số răng và số vòng quay tỉ lệ nghịch nên $24x = 36y = 18z \Rightarrow \frac{x}{3} = \frac{y}{2} = \frac{z}{4} = \frac{180}{3 + 2 + 4} = 20 \Rightarrow z = 4 \cdot 20 = 80$ vòng.', 'published'),

('g7_v49_c07_05', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_07', 'Chương VI. TỈ LỆ THỨC VÀ ĐẠI LƯỢNG TỈ LỆ', 'practice', 'hard', 'v49_g7_c07_coop_bonus_inverse_defect',
 'Một hợp tác xã nông sản chia quỹ thưởng $135$ triệu đồng cho ba tổ sản xuất tỉ lệ nghịch với số ngày trễ tiến độ của từng tổ, lần lượt là $3$, $4$ và $6$ ngày. Tổ nhận nhiều nhất hơn tổ nhận ít nhất bao nhiêu tiền thưởng?',
 '$30$ triệu đồng', '$60$ triệu đồng', '$15$ triệu đồng', '$45$ triệu đồng', 'A',
 'Gọi tiền thưởng là $a, b, c$. Ta có $3a = 4b = 6c \Rightarrow \frac{a}{4} = \frac{b}{3} = \frac{c}{2} = \frac{135}{9} = 15$, nên $a - c = (4 - 2) \cdot 15 = 30$ triệu đồng.', 'published'),

('g7_v49_c07_06', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_07', 'Chương VI. TỈ LỆ THỨC VÀ ĐẠI LƯỢNG TỈ LỆ', 'practice', 'hard', 'v49_g7_c07_equal_ratios_square_sum',
 'Cho ba số thực dương $x, y, z$ thỏa mãn $\frac{x}{2} = \frac{y}{5} = \frac{z}{3}$ và $x^2 + z^2 - y^2 = -48$. Giá trị của tổng $x + y + z$ bằng:',
 '$10$', '$20$', '$30$', '$40$', 'B',
 'Đặt $x = 2k,\; y = 5k,\; z = 3k$ ($k > 0$). Ta có $(4 + 9 - 25)k^2 = -48 \Rightarrow -12k^2 = -48 \Rightarrow k = 2$, suy ra $x + y + z = 10k = 20$.', 'published');

-- ============================================================================
-- Chương VII. BIỂU THỨC ĐẠI SỐ VÀ ĐA THỨC MỘT BIẾN (CHP_KNTT_7_08)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g7_v49_c08_01', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_08', 'Chương VII. BIỂU THỨC ĐẠI SỐ VÀ ĐA THỨC MỘT BIẾN', 'practice', 'hard', 'v49_g7_c08_poly_divisible_param_m',
 'Tìm giá trị của hằng số $m$ sao cho đa thức $P(x) = 2x^3 - 5x^2 + 4x + m$ chia hết cho đa thức $Q(x) = x - 2$:',
 '$m = 4$', '$m = 2$', '$m = -4$', '$m = -2$', 'C',
 'Thực hiện phép chia $P(x)$ cho $x - 2$ được thương $2x^2 - x + 2$ và dư $m + 4$. Để chia hết thì $m + 4 = 0 \Rightarrow m = -4$.', 'published'),

('g7_v49_c08_02', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_08', 'Chương VII. BIỂU THỨC ĐẠI SỐ VÀ ĐA THỨC MỘT BIẾN', 'practice', 'hard', 'v49_g7_c08_garden_path_poly_area',
 'Một khu vườn hình chữ nhật có chiều dài hơn chiều rộng $8\text{ m}$. Người ta làm lối đi rộng $2\text{ m}$ dọc theo một cạnh dài và một cạnh rộng ở phía trong vườn nên diện tích trồng hoa giảm đi $60\text{ m}^2$. Chiều rộng ban đầu của khu vườn là:',
 '$10\text{ m}$', '$14\text{ m}$', '$16\text{ m}$', '$12\text{ m}$', 'D',
 'Gọi chiều rộng là $x\text{ (m)}$ ($x > 2$). Ta có $x(x + 8) - (x - 2)(x + 6) = 60 \Rightarrow (x^2 + 8x) - (x^2 + 4x - 12) = 60 \Rightarrow 4x = 48 \Rightarrow x = 12\text{ m}$.', 'published'),

('g7_v49_c08_03', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_08', 'Chương VII. BIỂU THỨC ĐẠI SỐ VÀ ĐA THỨC MỘT BIẾN', 'practice', 'hard', 'v49_g7_c08_eval_poly_trick_x12',
 'Giá trị của đa thức $F(x) = x^5 - 13x^4 + 13x^3 - 13x^2 + 13x - 7$ tại $x = 12$ bằng:',
 '$5$', '$-5$', '$19$', '$7$', 'A',
 'Tại $x = 12$ ta có $13 = x + 1$. Thay vào: $F(x) = x^5 - (x + 1)x^4 + (x + 1)x^3 - (x + 1)x^2 + (x + 1)x - 7 = x - 7 = 12 - 7 = 5$.', 'published'),

('g7_v49_c08_04', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_08', 'Chương VII. BIỂU THỨC ĐẠI SỐ VÀ ĐA THỨC MỘT BIẾN', 'practice', 'hard', 'v49_g7_c08_poly_product_match_coeffs',
 'Cho hai hằng số $a, b$ thỏa mãn đẳng thức $(x - 3)(2x^2 + ax + 5) = 2x^3 - 4x^2 + bx - 15$ với mọi $x$. Giá trị của $a - b$ bằng:',
 '$1$', '$3$', '$-1$', '$5$', 'B',
 'Khai triển vế trái được $2x^3 + (a - 6)x^2 + (5 - 3a)x - 15$. Đồng nhất hệ số: $a - 6 = -4 \Rightarrow a = 2$ và $b = 5 - 3 \cdot 2 = -1$, nên $a - b = 3$.', 'published'),

('g7_v49_c08_05', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_08', 'Chương VII. BIỂU THỨC ĐẠI SỐ VÀ ĐA THỨC MỘT BIẾN', 'practice', 'hard', 'v49_g7_c08_sum_roots_factored_poly',
 'Tổng tất cả các nghiệm của đa thức một biến $H(x) = (x^2 + 4)(2x - 7)(3x + 9)$ bằng:',
 '$\frac{13}{2}$', '$-\frac{1}{2}$', '$\frac{1}{2}$', '$\frac{5}{2}$', 'C',
 'Vì $x^2 + 4 > 0$ với mọi $x$ nên $H(x) = 0$ khi $2x - 7 = 0 \Rightarrow x = \frac{7}{2}$ hoặc $3x + 9 = 0 \Rightarrow x = -3$. Tổng các nghiệm là $\frac{7}{2} + (-3) = \frac{1}{2}$.', 'published');

-- ============================================================================
-- Chương VIII. LÀM QUEN VỚI BIẾN CỐ VÀ XÁC SUẤT CỦA BIẾN CỐ (CHP_KNTT_7_09)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g7_v49_c09_01', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_09', 'Chương VIII. LÀM QUEN VỚI BIẾN CỐ VÀ XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'easy', 'v49_g7_c09_coin_flip_certain_event',
 'Tung một đồng xu cân đối và đồng chất một lần. Biến cố “Đồng xu xuất hiện mặt sấp hoặc mặt ngửa” là:',
 'Biến cố không thể', 'Biến cố ngẫu nhiên', 'Biến cố có xác suất bằng $\frac{1}{2}$', 'Biến cố chắc chắn', 'D',
 'Đồng xu chỉ có hai mặt là sấp và ngửa nên khi tung chắc chắn xuất hiện một trong hai mặt đó.', 'published'),

('g7_v49_c09_02', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_09', 'Chương VIII. LÀM QUEN VỚI BIẾN CỐ VÀ XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'medium', 'v49_g7_c09_school_fair_mult4_card',
 'Hộp bốc thăm ở hội chợ trường có $15$ thẻ giống nhau ghi các số từ $1$ đến $15$. Rút ngẫu nhiên $1$ thẻ. Xác suất để rút được thẻ ghi **bội của $4$** là:',
 '$\frac{1}{5}$', '$\frac{4}{15}$', '$\frac{1}{3}$', '$\frac{2}{15}$', 'A',
 'Từ $1$ đến $15$ có $3$ bội của $4$ là $4;\; 8;\; 12$. Xác suất cần tìm là $\frac{3}{15} = \frac{1}{5}$.', 'published'),

('g7_v49_c09_03', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_09', 'Chương VIII. LÀM QUEN VỚI BIẾN CỐ VÀ XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'medium', 'v49_g7_c09_random_weekday_weekend',
 'Chọn ngẫu nhiên một ngày trong tuần (từ Thứ Hai đến Chủ Nhật). Xác suất để chọn được ngày cuối tuần (Thứ Bảy hoặc Chủ Nhật) là:',
 '$\frac{1}{7}$', '$\frac{2}{7}$', '$\frac{5}{7}$', '$\frac{3}{7}$', 'B',
 'Một tuần có $7$ ngày đồng khả năng, trong đó có $2$ ngày cuối tuần nên xác suất là $\frac{2}{7}$.', 'published'),

('g7_v49_c09_04', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_09', 'Chương VIII. LÀM QUEN VỚI BIẾN CỐ VÀ XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'medium', 'v49_g7_c09_pencil_box_purple_prob',
 'Một hộp bút có $5$ chiếc bút xanh, $3$ chiếc bút đỏ và $4$ chiếc bút tím có cùng kích thước. Lấy ngẫu nhiên $1$ chiếc bút. Xác suất để lấy được bút màu tím là:',
 '$\frac{1}{4}$', '$\frac{5}{12}$', '$\frac{1}{3}$', '$\frac{2}{3}$', 'C',
 'Tổng số bút là $5 + 3 + 4 = 12$ chiếc, trong đó có $4$ bút tím nên xác suất là $\frac{4}{12} = \frac{1}{3}$.', 'published'),

('g7_v49_c09_05', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_09', 'Chương VIII. LÀM QUEN VỚI BIẾN CỐ VÀ XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'medium', 'v49_g7_c09_supermarket_wheel_gt7',
 'Một vòng quay khuyến mãi chia thành $10$ hình quạt bằng nhau ghi các số từ $1$ đến $10$. Quay vòng quay một lần. Xác suất để kim chỉ vào ô ghi số **lớn hơn $7$** là:',
 '$\frac{2}{5}$', '$\frac{7}{10}$', '$\frac{1}{5}$', '$\frac{3}{10}$', 'D',
 'Các số lớn hơn $7$ trong tập từ $1$ đến $10$ là $8;\; 9;\; 10$ (gồm $3$ ô), nên xác suất là $\frac{3}{10}$.', 'published'),

('g7_v49_c09_06', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_09', 'Chương VIII. LÀM QUEN VỚI BIẾN CỐ VÀ XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'medium', 'v49_g7_c09_vietnam_letter_vowels',
 'Viết từng chữ cái của từ `VIETNAM` lên $7$ tấm thẻ giống nhau rồi bỏ vào hộp. Rút ngẫu nhiên $1$ thẻ. Xác suất để rút được thẻ ghi nguyên âm (`I`, `E`, `A`) là:',
 '$\frac{3}{7}$', '$\frac{4}{7}$', '$\frac{2}{7}$', '$\frac{1}{7}$', 'A',
 'Trong $7$ thẻ của từ `VIETNAM` có $3$ thẻ ghi nguyên âm là `I`, `E`, `A`, nên xác suất là $\frac{3}{7}$.', 'published'),

('g7_v49_c09_07', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_09', 'Chương VIII. LÀM QUEN VỚI BIẾN CỐ VÀ XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'medium', 'v49_g7_c09_die_roll_composite',
 'Gieo một con xúc xắc cân đối và đồng chất một lần. Xác suất của biến cố “Mặt xuất hiện có số chấm là **hợp số**” là:',
 '$\frac{1}{2}$', '$\frac{1}{3}$', '$\frac{2}{3}$', '$\frac{1}{6}$', 'B',
 'Trong $6$ mặt từ $1$ đến $6$ có $2$ hợp số là $4$ và $6$ ($1$ không phải hợp số), nên xác suất là $\frac{2}{6} = \frac{1}{3}$.', 'published'),

('g7_v49_c09_08', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_09', 'Chương VIII. LÀM QUEN VỚI BIẾN CỐ VÀ XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'medium', 'v49_g7_c09_calendar_month_31days',
 'Chọn ngẫu nhiên một tháng trong năm dương lịch. Xác suất của biến cố “Tháng được chọn có đúng $31$ ngày” là:',
 '$\frac{1}{2}$', '$\frac{5}{12}$', '$\frac{7}{12}$', '$\frac{2}{3}$', 'C',
 'Trong $12$ tháng có $7$ tháng gồm $31$ ngày (tháng $1;\; 3;\; 5;\; 7;\; 8;\; 10;\; 12$), nên xác suất là $\frac{7}{12}$.', 'published'),

('g7_v49_c09_09', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_09', 'Chương VIII. LÀM QUEN VỚI BIẾN CỐ VÀ XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'medium', 'v49_g7_c09_library_shelf_not_comic',
 'Một ngăn kệ thư viện có $9$ cuốn truyện tranh, $6$ cuốn sách khoa học và $5$ cuốn sách lịch sử cùng kích cỡ. Lấy ngẫu nhiên $1$ cuốn sách. Xác suất để lấy được cuốn sách **không phải** truyện tranh là:',
 '$\frac{9}{20}$', '$\frac{3}{10}$', '$\frac{1}{4}$', '$\frac{11}{20}$', 'D',
 'Tổng số sách là $9 + 6 + 5 = 20$ cuốn; số sách không phải truyện tranh là $6 + 5 = 11$ cuốn. Xác suất là $\frac{11}{20}$.', 'published'),

('g7_v49_c09_10', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_09', 'Chương VIII. LÀM QUEN VỚI BIẾN CỐ VÀ XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'medium', 'v49_g7_c09_cards_16_divisor16',
 'Hộp có $16$ tấm thẻ giống nhau đánh số từ $1$ đến $16$. Rút ngẫu nhiên $1$ thẻ. Xác suất để rút được thẻ ghi **ước của $16$** là:',
 '$\frac{5}{16}$', '$\frac{1}{4}$', '$\frac{3}{8}$', '$\frac{1}{2}$', 'A',
 'Các ước của $16$ trong tập từ $1$ đến $16$ là $1;\; 2;\; 4;\; 8;\; 16$ (gồm $5$ số), nên xác suất là $\frac{5}{16}$.', 'published'),

('g7_v49_c09_11', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_09', 'Chương VIII. LÀM QUEN VỚI BIẾN CỐ VÀ XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'medium', 'v49_g7_c09_badminton_club_captain',
 'Câu lạc bộ cầu lông của trường có $14$ học sinh nam và $10$ học sinh nữ. Chọn ngẫu nhiên $1$ bạn làm đội trưởng. Xác suất để chọn được một bạn **nữ** là:',
 '$\frac{7}{12}$', '$\frac{5}{12}$', '$\frac{5}{7}$', '$\frac{1}{2}$', 'B',
 'Tổng số thành viên là $14 + 10 = 24$ bạn, trong đó có $10$ bạn nữ nên xác suất là $\frac{10}{24} = \frac{5}{12}$.', 'published'),

('g7_v49_c09_12', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_09', 'Chương VIII. LÀM QUEN VỚI BIẾN CỐ VÀ XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'medium', 'v49_g7_c09_candy_bag_strawberry_apple',
 'Một túi kẹo có $8$ viên vị dâu, $7$ viên vị nho và $3$ viên vị táo có cùng kích thước. Lấy ngẫu nhiên $1$ viên kẹo. Xác suất để lấy được viên kẹo vị **dâu hoặc táo** là:',
 '$\frac{4}{9}$', '$\frac{7}{18}$', '$\frac{11}{18}$', '$\frac{5}{9}$', 'C',
 'Tổng số kẹo là $8 + 7 + 3 = 18$ viên; số viên vị dâu hoặc táo là $8 + 3 = 11$ viên, nên xác suất là $\frac{11}{18}$.', 'published'),

('g7_v49_c09_13', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_09', 'Chương VIII. LÀM QUEN VỚI BIẾN CỐ VÀ XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'medium', 'v49_g7_c09_single_digit_prime',
 'Chọn ngẫu nhiên một số trong tập hợp các số tự nhiên có một chữ số $\{0;\; 1;\; 2;\; \dots;\; 9\}$. Xác suất để số được chọn là **số nguyên tố** là:',
 '$\frac{1}{2}$', '$\frac{3}{10}$', '$\frac{4}{9}$', '$\frac{2}{5}$', 'D',
 'Tập hợp có $10$ số tự nhiên có một chữ số, trong đó có $4$ số nguyên tố là $2;\; 3;\; 5;\; 7$. Xác suất là $\frac{4}{10} = \frac{2}{5}$.', 'published');

-- ============================================================================
-- Chương IX. QUAN HỆ GIỮA CÁC YẾU TỐ TRONG MỘT TAM GIÁC (CHP_KNTT_7_10)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g7_v49_c10_01', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_10', 'Chương IX. QUAN HỆ GIỮA CÁC YẾU TỐ TRONG MỘT TAM GIÁC', 'practice', 'easy', 'v49_g7_c10_longest_side_from_angles',
 'Cho $\triangle DEF$ có $\widehat{D} = 50^\circ$, $\widehat{E} = 75^\circ$, $\widehat{F} = 55^\circ$. Cạnh lớn nhất của $\triangle DEF$ là:',
 '$DF$', '$DE$', '$EF$', '$DE$ và $EF$', 'A',
 'Vì $\widehat{E} = 75^\circ$ là góc lớn nhất nên cạnh đối diện với nó là $DF$ là cạnh lớn nhất của tam giác.', 'published'),

('g7_v49_c10_02', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_10', 'Chương IX. QUAN HỆ GIỮA CÁC YẾU TỐ TRONG MỘT TAM GIÁC', 'practice', 'easy', 'v49_g7_c10_smallest_angle_from_sides',
 'Cho $\triangle PQR$ có $PQ = 6\text{ cm}$, $QR = 8\text{ cm}$, $PR = 10\text{ cm}$. Góc nhỏ nhất của $\triangle PQR$ là:',
 '$\widehat{P}$', '$\widehat{R}$', '$\widehat{Q}$', '$\widehat{P}$ và $\widehat{Q}$', 'B',
 'Vì $PQ = 6\text{ cm}$ là cạnh nhỏ nhất nên góc đối diện với nó là $\widehat{R}$ là góc nhỏ nhất.', 'published'),

('g7_v49_c10_03', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_10', 'Chương IX. QUAN HỆ GIỮA CÁC YẾU TỐ TRONG MỘT TAM GIÁC', 'practice', 'easy', 'v49_g7_c10_obtuse_triangle_longest_side',
 'Trong một tam giác tù (tam giác có một góc lớn hơn $90^\circ$), cạnh lớn nhất của tam giác là cạnh nào?',
 'Cạnh đối diện với góc nhọn lớn nhất', 'Cạnh đối diện với góc nhọn nhỏ nhất', 'Cạnh đối diện với góc tù', 'Ba cạnh luôn bằng nhau', 'C',
 'Góc tù lớn hơn $90^\circ$ nên là góc lớn nhất trong tam giác; do đó cạnh đối diện với góc tù là cạnh lớn nhất.', 'published'),

('g7_v49_c10_04', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_10', 'Chương IX. QUAN HỆ GIỮA CÁC YẾU TỐ TRONG MỘT TAM GIÁC', 'practice', 'easy', 'v49_g7_c10_perp_shorter_than_oblique',
 'Từ điểm $A$ nằm ngoài đường thẳng $d$, kẻ đường vuông góc $AH$ ($H \in d$) và đường xiên $AM$ ($M \in d,\; M \ne H$). Khẳng định nào sau đây luôn **đúng**?',
 '$AH > AM$', '$AH = AM$', '$AH \ge AM$', '$AH < AM$', 'D',
 'Trong các đường vuông góc và đường xiên kẻ từ một điểm đến một đường thẳng, đường vuông góc luôn ngắn nhất nên $AH < AM$.', 'published'),

('g7_v49_c10_05', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_10', 'Chương IX. QUAN HỆ GIỮA CÁC YẾU TỐ TRONG MỘT TAM GIÁC', 'practice', 'easy', 'v49_g7_c10_shortest_path_house_to_road',
 'Từ cổng nhà (điểm $N$) muốn mở một lối đi thẳng ra trục đường chính (đường thẳng $d$) sao cho lối đi ngắn nhất, ta cần làm lối đi theo hướng nào?',
 'Vuông góc với đường thẳng $d$', 'Tạo với đường thẳng $d$ góc $45^\circ$', 'Tạo với đường thẳng $d$ góc $60^\circ$', 'Song song với đường thẳng $d$', 'A',
 'Khoảng cách ngắn nhất từ một điểm đến một đường thẳng là độ dài đoạn vuông góc hạ từ điểm đó xuống đường thẳng.', 'published'),

('g7_v49_c10_06', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_10', 'Chương IX. QUAN HỆ GIỮA CÁC YẾU TỐ TRONG MỘT TAM GIÁC', 'practice', 'easy', 'v49_g7_c10_triangle_inequality_valid_triple',
 'Bộ ba độ dài đoạn thẳng nào sau đây **có thể** là độ dài ba cạnh của một tam giác?',
 '$2\text{ cm};\; 3\text{ cm};\; 5\text{ cm}$', '$4\text{ cm};\; 5\text{ cm};\; 7\text{ cm}$', '$3\text{ cm};\; 4\text{ cm};\; 8\text{ cm}$', '$1\text{ cm};\; 5\text{ cm};\; 6\text{ cm}$', 'B',
 'Chỉ có bộ $4\text{ cm};\; 5\text{ cm};\; 7\text{ cm}$ thỏa mãn bất đẳng thức tam giác vì $4 + 5 = 9 > 7$.', 'published'),

('g7_v49_c10_07', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_10', 'Chương IX. QUAN HỆ GIỮA CÁC YẾU TỐ TRONG MỘT TAM GIÁC', 'practice', 'easy', 'v49_g7_c10_triangle_inequality_formula',
 'Với độ dài ba cạnh $a, b, c$ của một tam giác bất kì, khẳng định nào sau đây luôn **đúng**?',
 '$a + b = c$', '$a + b < c$', '$a + b > c$', '$a - b > c$', 'C',
 'Theo bất đẳng thức tam giác, tổng độ dài hai cạnh bất kì luôn lớn hơn độ dài cạnh còn lại: $a + b > c$.', 'published'),

('g7_v49_c10_08', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_10', 'Chương IX. QUAN HỆ GIỮA CÁC YẾU TỐ TRONG MỘT TAM GIÁC', 'practice', 'easy', 'v49_g7_c10_median_definition',
 'Trong $\triangle ABC$, đoạn thẳng nối đỉnh $A$ với trung điểm $M$ của cạnh đối diện $BC$ được gọi là:',
 'Đường cao của $\triangle ABC$', 'Đường phân giác của $\triangle ABC$', 'Đường trung trực của cạnh $BC$', 'Đường trung tuyến của $\triangle ABC$', 'D',
 'Đoạn thẳng nối một đỉnh của tam giác với trung điểm của cạnh đối diện gọi là đường trung tuyến của tam giác.', 'published'),

('g7_v49_c10_09', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_10', 'Chương IX. QUAN HỆ GIỮA CÁC YẾU TỐ TRONG MỘT TAM GIÁC', 'practice', 'easy', 'v49_g7_c10_centroid_ag_length',
 'Cho $\triangle ABC$ có đường trung tuyến $AM = 12\text{ cm}$ và trọng tâm $G$. Độ dài đoạn thẳng $AG$ bằng:',
 '$8\text{ cm}$', '$4\text{ cm}$', '$6\text{ cm}$', '$9\text{ cm}$', 'A',
 'Trọng tâm $G$ cách mỗi đỉnh một khoảng bằng $\frac{2}{3}$ độ dài đường trung tuyến đi qua đỉnh ấy: $AG = \frac{2}{3} \cdot 12 = 8\text{ cm}$.', 'published'),

('g7_v49_c10_10', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_10', 'Chương IX. QUAN HỆ GIỮA CÁC YẾU TỐ TRONG MỘT TAM GIÁC', 'practice', 'easy', 'v49_g7_c10_centroid_ratio_gm_am',
 'Gọi $G$ là trọng tâm của $\triangle ABC$ và $M$ là trung điểm của cạnh $BC$. Tỉ số $\frac{GM}{AM}$ bằng:',
 '$\frac{2}{3}$', '$\frac{1}{3}$', '$\frac{1}{2}$', '$2$', 'B',
 'Vì $AG = \frac{2}{3}AM$ nên phần còn lại $GM = AM - AG = \frac{1}{3}AM$, suy ra $\frac{GM}{AM} = \frac{1}{3}$.', 'published'),

('g7_v49_c10_11', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_10', 'Chương IX. QUAN HỆ GIỮA CÁC YẾU TỐ TRONG MỘT TAM GIÁC', 'practice', 'easy', 'v49_g7_c10_incenter_equidistant_sides',
 'Trong một tam giác, giao điểm của ba đường phân giác có tính chất nào sau đây?',
 'Cách đều ba đỉnh của tam giác', 'Chia mỗi đường trung tuyến theo tỉ lệ $2 : 1$', 'Cách đều ba cạnh của tam giác', 'Luôn nằm trên một cạnh của tam giác', 'C',
 'Ba đường phân giác của một tam giác đồng quy tại một điểm, điểm đó cách đều ba cạnh của tam giác.', 'published'),

('g7_v49_c10_12', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_10', 'Chương IX. QUAN HỆ GIỮA CÁC YẾU TỐ TRONG MỘT TAM GIÁC', 'practice', 'easy', 'v49_g7_c10_circumcenter_clinic_schools',
 'Ba trường học nằm tại ba đỉnh $A, B, C$ của một tam giác. Muốn đặt một trạm y tế cách đều cả ba trường học $A, B, C$, ta cần chọn vị trí là giao điểm của:',
 'Ba đường cao của $\triangle ABC$', 'Ba đường phân giác của $\triangle ABC$', 'Ba đường trung tuyến của $\triangle ABC$', 'Ba đường trung trực của $\triangle ABC$', 'D',
 'Giao điểm của ba đường trung trực trong một tam giác cách đều ba đỉnh của tam giác đó.', 'published'),

('g7_v49_c10_13', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_10', 'Chương IX. QUAN HỆ GIỮA CÁC YẾU TỐ TRONG MỘT TAM GIÁC', 'practice', 'easy', 'v49_g7_c10_orthocenter_definition',
 'Trong một tam giác, giao điểm của ba đường cao được gọi là:',
 'Trực tâm của tam giác', 'Trọng tâm của tam giác', 'Điểm cách đều ba đỉnh của tam giác', 'Điểm cách đều ba cạnh của tam giác', 'A',
 'Ba đường cao của một tam giác cùng đi qua một điểm, điểm đó được gọi là trực tâm của tam giác.', 'published'),

('g7_v49_c10_14', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_10', 'Chương IX. QUAN HỆ GIỮA CÁC YẾU TỐ TRONG MỘT TAM GIÁC', 'practice', 'easy', 'v49_g7_c10_orthocenter_right_triangle',
 'Cho $\triangle ABC$ vuông tại $A$. Trực tâm của $\triangle ABC$ nằm ở vị trí nào?',
 'Nằm bên trong $\triangle ABC$', 'Trùng với đỉnh $A$', 'Nằm bên ngoài $\triangle ABC$', 'Là trung điểm của cạnh $BC$', 'B',
 'Trong $\triangle ABC$ vuông tại $A$, hai cạnh góc vuông $AB$ và $AC$ chính là hai đường cao cắt nhau tại $A$, nên trực tâm trùng với đỉnh $A$.', 'published'),

('g7_v49_c10_15', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_10', 'Chương IX. QUAN HỆ GIỮA CÁC YẾU TỐ TRONG MỘT TAM GIÁC', 'practice', 'easy', 'v49_g7_c10_perp_bisector_point_dist',
 'Điểm $M$ nằm trên đường trung trực của đoạn thẳng $AB$. Biết $MA = 7\text{ cm}$, độ dài đoạn thẳng $MB$ bằng:',
 '$3{,}5\text{ cm}$', '$14\text{ cm}$', '$7\text{ cm}$', '$10\text{ cm}$', 'C',
 'Mọi điểm nằm trên đường trung trực của một đoạn thẳng thì cách đều hai mút của đoạn thẳng đó, nên $MB = MA = 7\text{ cm}$.', 'published'),

('g7_v49_c10_16', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_10', 'Chương IX. QUAN HỆ GIỮA CÁC YẾU TỐ TRONG MỘT TAM GIÁC', 'practice', 'easy', 'v49_g7_c10_angle_bisector_point_dist',
 'Điểm $K$ nằm trên tia phân giác của góc $\widehat{xOy}$. Biết khoảng cách từ $K$ đến tia $Ox$ bằng $5\text{ cm}$, khoảng cách từ $K$ đến tia $Oy$ bằng:',
 '$2{,}5\text{ cm}$', '$10\text{ cm}$', '$7{,}5\text{ cm}$', '$5\text{ cm}$', 'D',
 'Điểm nằm trên tia phân giác của một góc thì cách đều hai cạnh của góc đó, nên khoảng cách từ $K$ đến tia $Oy$ bằng $5\text{ cm}$.', 'published'),

('g7_v49_c10_17', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_10', 'Chương IX. QUAN HỆ GIỮA CÁC YẾU TỐ TRONG MỘT TAM GIÁC', 'practice', 'easy', 'v49_g7_c10_isosceles_base_perp_bisector',
 'Trong một tam giác cân, đường trung trực ứng với cạnh đáy có đặc điểm nào sau đây?',
 'Đi qua đỉnh đối diện với cạnh đáy', 'Song song với cạnh đáy', 'Không đi qua trung điểm cạnh đáy', 'Vuông góc với một cạnh bên', 'A',
 'Trong tam giác cân, đỉnh đối diện với cạnh đáy cách đều hai đầu mút của cạnh đáy nên nằm trên đường trung trực của cạnh đáy.', 'published');

-- ============================================================================
-- Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN (CHP_KNTT_7_11)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g7_v49_c11_01', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'medium', 'v49_g7_c11_gift_box_lateral_area',
 'Một hộp quà dạng hình hộp chữ nhật có chiều dài $14\text{ cm}$, chiều rộng $8\text{ cm}$ và chiều cao $6\text{ cm}$. Diện tích xung quanh của hộp quà đó là:',
 '$132\text{ cm}^2$', '$264\text{ cm}^2$', '$488\text{ cm}^2$', '$672\text{ cm}^2$', 'B',
 'Diện tích xung quanh hình hộp chữ nhật là $S_{\text{xq}} = 2(14 + 8) \cdot 6 = 44 \cdot 6 = 264\text{ cm}^2$.', 'published'),

('g7_v49_c11_02', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'medium', 'v49_g7_c11_cube_aquarium_liters',
 'Một bể cá cảnh dạng hình lập phương có độ dài cạnh bên trong là $4\text{ dm}$. Khi đổ đầy nước, bể chứa được bao nhiêu lít nước (biết $1\text{ dm}^3 = 1\text{ lít}$)?',
 '$16\text{ lít}$', '$96\text{ lít}$', '$64\text{ lít}$', '$48\text{ lít}$', 'C',
 'Thể tích lòng bể là $V = 4^3 = 64\text{ dm}^3$, tương ứng với $64\text{ lít}$ nước.', 'published'),

('g7_v49_c11_03', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'medium', 'v49_g7_c11_wood_cube_total_paint',
 'Cần sơn kín tất cả $6$ mặt ngoài của một khối gỗ hình lập phương có cạnh $7\text{ cm}$. Tổng diện tích bề mặt cần sơn là:',
 '$196\text{ cm}^2$', '$343\text{ cm}^2$', '$245\text{ cm}^2$', '$294\text{ cm}^2$', 'D',
 'Diện tích toàn phần của hình lập phương là $S_{\text{tp}} = 6 \cdot 7^2 = 6 \cdot 49 = 294\text{ cm}^2$.', 'published'),

('g7_v49_c11_04', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'medium', 'v49_g7_c11_stone_tri_prism_volume',
 'Một khối đá trang trí dạng hình lăng trụ đứng tam giác có mặt đáy là tam giác với cạnh đáy $10\text{ cm}$, chiều cao tương ứng $6\text{ cm}$, và chiều cao của lăng trụ là $15\text{ cm}$. Thể tích của khối đá đó là:',
 '$450\text{ cm}^3$', '$900\text{ cm}^3$', '$300\text{ cm}^3$', '$225\text{ cm}^3$', 'A',
 'Diện tích đáy là $S_{\text{đáy}} = \frac{1}{2} \cdot 10 \cdot 6 = 30\text{ cm}^2$, nên thể tích là $V = 30 \cdot 15 = 450\text{ cm}^3$.', 'published'),

('g7_v49_c11_05', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'medium', 'v49_g7_c11_desk_calendar_lateral_area',
 'Một cuốn lịch để bàn dạng hình lăng trụ đứng tam giác có ba cạnh đáy dài $12\text{ cm};\; 15\text{ cm};\; 15\text{ cm}$ và chiều dài (chiều cao lăng trụ) là $20\text{ cm}$. Diện tích xung quanh của cuốn lịch đó là:',
 '$420\text{ cm}^2$', '$840\text{ cm}^2$', '$600\text{ cm}^2$', '$900\text{ cm}^2$', 'B',
 'Chu vi đáy là $12 + 15 + 15 = 42\text{ cm}$, nên diện tích xung quanh là $S_{\text{xq}} = 42 \cdot 20 = 840\text{ cm}^2$.', 'published'),

('g7_v49_c11_06', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'medium', 'v49_g7_c11_water_trough_trapezoid_prism',
 'Một đoạn máng dẫn nước dạng hình lăng trụ đứng tứ giác có mặt cắt (đáy) là hình thang với hai đáy dài $8\text{ dm}$ và $12\text{ dm}$, chiều cao hình thang là $5\text{ dm}$. Biết đoạn máng dài $20\text{ dm}$, thể tích của đoạn máng là:',
 '$500\text{ dm}^3$', '$2000\text{ dm}^3$', '$1000\text{ dm}^3$', '$800\text{ dm}^3$', 'C',
 'Diện tích đáy hình thang là $S_{\text{đáy}} = \frac{(8 + 12) \cdot 5}{2} = 50\text{ dm}^2$, nên thể tích là $V = 50 \cdot 20 = 1000\text{ dm}^3$.', 'published'),

('g7_v49_c11_07', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'medium', 'v49_g7_c11_mini_pool_depth_from_vol',
 'Một bể bơi mini dạng hình hộp chữ nhật có chiều dài $6\text{ m}$, chiều rộng $4\text{ m}$ và chứa được tối đa $36\text{ m}^3$ nước. Chiều sâu (chiều cao) của bể bơi là:',
 '$2\text{ m}$', '$3\text{ m}$', '$1{,}2\text{ m}$', '$1{,}5\text{ m}$', 'D',
 'Diện tích đáy bể là $6 \cdot 4 = 24\text{ m}^2$, suy ra chiều sâu là $h = \frac{36}{24} = 1{,}5\text{ m}$.', 'published'),

('g7_v49_c11_08', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'medium', 'v49_g7_c11_paper_cube_vol_from_lateral',
 'Một hộp giấy hình lập phương có diện tích xung quanh bằng $100\text{ cm}^2$. Thể tích của hộp giấy đó bằng:',
 '$125\text{ cm}^3$', '$25\text{ cm}^3$', '$150\text{ cm}^3$', '$500\text{ cm}^3$', 'A',
 'Vì $S_{\text{xq}} = 4a^2 = 100$ nên $a^2 = 25 \Rightarrow a = 5\text{ cm}$. Thể tích hộp là $V = 5^3 = 125\text{ cm}^3$.', 'published'),

('g7_v49_c11_09', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'medium', 'v49_g7_c11_cake_box_rhombus_prism',
 'Một hộp bánh thiết kế dạng hình lăng trụ đứng tứ giác có đáy là hình thoi với độ dài hai đường chéo là $12\text{ cm}$ và $16\text{ cm}$, chiều cao hộp là $10\text{ cm}$. Thể tích của hộp bánh là:',
 '$1920\text{ cm}^3$', '$960\text{ cm}^3$', '$480\text{ cm}^3$', '$1200\text{ cm}^3$', 'B',
 'Diện tích đáy hình thoi là $S_{\text{đáy}} = \frac{1}{2} \cdot 12 \cdot 16 = 96\text{ cm}^2$, nên thể tích là $V = 96 \cdot 10 = 960\text{ cm}^3$.', 'published'),

('g7_v49_c11_10', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'medium', 'v49_g7_c11_quad_prism_v_e_f_count',
 'Một hình lăng trụ đứng tứ giác có số đỉnh, số cạnh và số mặt lần lượt là:',
 '$6$ đỉnh, $9$ cạnh, $5$ mặt', '$8$ đỉnh, $10$ cạnh, $6$ mặt', '$8$ đỉnh, $12$ cạnh, $6$ mặt', '$6$ đỉnh, $12$ cạnh, $6$ mặt', 'C',
 'Hình lăng trụ đứng tứ giác có $2$ đáy tứ giác và $4$ mặt bên hình chữ nhật, gồm $8$ đỉnh, $12$ cạnh và $6$ mặt.', 'published'),

('g7_v49_c11_11', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'hard', 'v49_g7_c11_classroom_paint_minus_doors',
 'Một phòng học dạng hình hộp chữ nhật có chiều dài $8\text{ m}$, chiều rộng $6\text{ m}$ và chiều cao $3{,}5\text{ m}$. Người ta sơn bốn bức tường xung quanh bên trong và trần nhà, trừ phần diện tích các cửa là $14\text{ m}^2$. Diện tích cần sơn là:',
 '$146\text{ m}^2$', '$84\text{ m}^2$', '$180\text{ m}^2$', '$132\text{ m}^2$', 'D',
 'Ta có $S_{\text{xq}} = 2(8 + 6) \cdot 3{,}5 = 98\text{ m}^2$ và $S_{\text{trần}} = 8 \cdot 6 = 48\text{ m}^2$. Diện tích cần sơn là $98 + 48 - 14 = 132\text{ m}^2$.', 'published'),

('g7_v49_c11_12', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'hard', 'v49_g7_c11_water_displacement_metal_block',
 'Một bể nước dạng hình hộp chữ nhật có đáy dài $50\text{ cm}$, rộng $30\text{ cm}$, đang chứa nước cao $20\text{ cm}$. Khi thả chìm hoàn toàn một khối kim loại vào bể, mực nước dâng lên đến độ cao $24\text{ cm}$ (nước không tràn). Thể tích của khối kim loại đó là:',
 '$6000\text{ cm}^3$', '$36000\text{ cm}^3$', '$30000\text{ cm}^3$', '$1500\text{ cm}^3$', 'A',
 'Mực nước dâng thêm $24 - 20 = 4\text{ cm}$. Thể tích khối kim loại bằng thể tích phần nước dâng lên: $V = 50 \cdot 30 \cdot 4 = 6000\text{ cm}^3$.', 'published'),

('g7_v49_c11_13', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'hard', 'v49_g7_c11_camping_tent_canvas_area',
 'Một chiếc lều cắm trại dạng hình lăng trụ đứng tam giác có mặt đầu là tam giác cân với cạnh đáy $3\text{ m}$, hai cạnh bên mỗi cạnh $2{,}5\text{ m}$, chiều cao tam giác là $2\text{ m}$ và chiều dài lều là $4\text{ m}$. Tổng diện tích vải bạt cần dùng để phủ kín hai mái bên và hai mặt đầu tam giác (không trải bạt mặt nền) là:',
 '$23\text{ m}^2$', '$26\text{ m}^2$', '$38\text{ m}^2$', '$32\text{ m}^2$', 'B',
 'Diện tích hai mái bên là $2 \cdot (2{,}5 \cdot 4) = 20\text{ m}^2$ và hai mặt đầu tam giác là $2 \cdot \left(\frac{1}{2} \cdot 3 \cdot 2\right) = 6\text{ m}^2$. Tổng diện tích bạt là $20 + 6 = 26\text{ m}^2$.', 'published'),

('g7_v49_c11_14', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'hard', 'v49_g7_c11_pack_milk_cubes_into_carton',
 'Một thùng carton dạng hình hộp chữ nhật có kích thước bên trong là dài $55\text{ cm}$, rộng $40\text{ cm}$, cao $32\text{ cm}$. Người ta xếp các hộp sữa hình lập phương cạnh $10\text{ cm}$ vào thùng. Xếp được tối đa bao nhiêu hộp sữa vào thùng đó?',
 '$70$ hộp', '$72$ hộp', '$60$ hộp', '$64$ hộp', 'C',
 'Theo các chiều dài, rộng, cao xếp được tối đa lần lượt $5$, $4$ và $3$ hộp (phần dư $5\text{ cm}$ và $2\text{ cm}$ không xếp thêm được). Tổng số hộp tối đa là $5 \cdot 4 \cdot 3 = 60$ hộp.', 'published'),

('g7_v49_c11_15', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'hard', 'v49_g7_c11_l_shaped_wooden_podium_vol',
 'Một bục gỗ dạng hình lăng trụ đứng cao $5\text{ dm}$ có mặt đáy hình chữ L được tạo ra bằng cách cắt bỏ một góc hình chữ nhật kích thước $4\text{ dm} \times 2\text{ dm}$ từ hình chữ nhật lớn kích thước $10\text{ dm} \times 6\text{ dm}$. Thể tích của bục gỗ đó là:',
 '$300\text{ dm}^3$', '$280\text{ dm}^3$', '$240\text{ dm}^3$', '$260\text{ dm}^3$', 'D',
 'Diện tích đáy chữ L là $10 \cdot 6 - 4 \cdot 2 = 52\text{ dm}^2$. Thể tích bục gỗ là $V = 52 \cdot 5 = 260\text{ dm}^3$.', 'published');
