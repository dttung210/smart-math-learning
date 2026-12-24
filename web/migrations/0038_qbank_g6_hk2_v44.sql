-- Plan 1 - Stage 1.2 (v44.0): Grade 6 (Toán 6 - KNTT HK2: Chương VI..IX) Question Bank Expansion
-- Adds 80 verified SGK Toán 6 KNTT questions across CHP_KNTT_6_07..10
-- Distribution per chapter: 2 easy + 6 medium + 12 hard = 20 (total: 8 easy, 24 medium, 48 hard)
-- Balanced correct_opt: 20 A, 20 B, 20 C, 20 D (5 A, 5 B, 5 C, 5 D per chapter)
-- Audited & merged by qbank-verifier from 0038a (40 rows) + 0038b (40 rows)

-- ============================================================================
-- Chương VI. PHÂN SỐ (CHP_KNTT_6_07)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g6_v44_c07_01', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_07', 'Chương VI. PHÂN SỐ', 'practice', 'easy', 'v44_CHP_KNTT_6_07_easy_01',
 'Rút gọn phân số $\frac{-36}{48}$ đến phân số tối giản ta được:',
 '$-\frac{3}{4}$', '$-\frac{6}{8}$', '$\frac{3}{4}$', '$-\frac{9}{12}$', 'A',
 'Chia cả tử và mẫu cho $\text{ƯCLN}(36, 48) = 12$, ta được $\frac{-36}{48} = \frac{-36 : 12}{48 : 12} = -\frac{3}{4}$.', 'published'),

('g6_v44_c07_02', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_07', 'Chương VI. PHÂN SỐ', 'practice', 'easy', 'v44_CHP_KNTT_6_07_easy_02',
 'Mẫu chung nhỏ nhất (mẫu dương) của hai phân số $\frac{-5}{12}$ và $\frac{7}{18}$ là:',
 '$18$', '$36$', '$72$', '$216$', 'B',
 'Ta có $12 = 2^2 \cdot 3$ và $18 = 2 \cdot 3^2$, nên mẫu chung nhỏ nhất là $\text{BCNN}(12, 18) = 2^2 \cdot 3^2 = 36$.', 'published'),

('g6_v44_c07_03', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_07', 'Chương VI. PHÂN SỐ', 'practice', 'medium', 'v44_CHP_KNTT_6_07_medium_01',
 'Trong các phân số $\frac{-3}{4};\; \frac{-5}{6};\; \frac{-2}{3};\; \frac{-7}{12}$, phân số nào có giá trị lớn nhất?',
 '$\frac{-5}{6}$', '$\frac{-3}{4}$', '$\frac{-7}{12}$', '$\frac{-2}{3}$', 'C',
 'Quy đồng mẫu dương $12$: $\frac{-9}{12};\; \frac{-10}{12};\; \frac{-8}{12};\; \frac{-7}{12}$. Vì $-7 > -8 > -9 > -10$ nên $\frac{-7}{12}$ lớn nhất.', 'published'),

('g6_v44_c07_04', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_07', 'Chương VI. PHÂN SỐ', 'practice', 'medium', 'v44_CHP_KNTT_6_07_medium_02',
 'Tính nhanh giá trị biểu thức $M = \frac{-5}{9} + \frac{8}{15} + \frac{-4}{9} + \frac{7}{15} - \frac{3}{7}$:',
 '$\frac{3}{7}$', '$-\frac{10}{7}$', '$1\frac{4}{7}$', '$-\frac{3}{7}$', 'D',
 'Nhóm các phân số cùng mẫu: $M = \left(\frac{-5}{9} + \frac{-4}{9}\right) + \left(\frac{8}{15} + \frac{7}{15}\right) - \frac{3}{7} = (-1) + 1 - \frac{3}{7} = -\frac{3}{7}$.', 'published'),

('g6_v44_c07_05', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_07', 'Chương VI. PHÂN SỐ', 'practice', 'medium', 'v44_CHP_KNTT_6_07_medium_03',
 'Giá trị của biểu thức $N = 4\frac{3}{7} - \left(1\frac{2}{5} + 2\frac{3}{7}\right)$ bằng:',
 '$\frac{3}{5}$', '$3\frac{2}{5}$', '$\frac{7}{5}$', '$1\frac{3}{5}$', 'A',
 'Bỏ dấu ngoặc và nhóm hợp lí: $N = \left(4\frac{3}{7} - 2\frac{3}{7}\right) - 1\frac{2}{5} = 2 - \frac{7}{5} = \frac{3}{5}$.', 'published'),

('g6_v44_c07_06', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_07', 'Chương VI. PHÂN SỐ', 'practice', 'medium', 'v44_CHP_KNTT_6_07_medium_04',
 'Tìm $x$ biết $\frac{2}{3}x - \frac{1}{4} = \frac{5}{12}$:',
 '$x = \frac{2}{3}$', '$x = 1$', '$x = \frac{1}{4}$', '$x = \frac{4}{9}$', 'B',
 'Ta có $\frac{2}{3}x = \frac{5}{12} + \frac{1}{4} = \frac{5}{12} + \frac{3}{12} = \frac{8}{12} = \frac{2}{3}$, suy ra $x = \frac{2}{3} : \frac{2}{3} = 1$.', 'published'),

('g6_v44_c07_07', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_07', 'Chương VI. PHÂN SỐ', 'practice', 'medium', 'v44_CHP_KNTT_6_07_medium_05',
 'Giá trị của biểu thức $K = \frac{3}{4} + \frac{1}{4} : \frac{-2}{5}$ bằng:',
 '$-\frac{5}{2}$', '$-\frac{2}{5}$', '$\frac{1}{8}$', '$\frac{11}{8}$', 'C',
 'Thực hiện phép chia trước: $\frac{1}{4} : \frac{-2}{5} = \frac{1}{4} \cdot \frac{-5}{2} = \frac{-5}{8}$. Do đó $K = \frac{6}{8} + \frac{-5}{8} = \frac{1}{8}$.', 'published'),

('g6_v44_c07_08', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_07', 'Chương VI. PHÂN SỐ', 'practice', 'medium', 'v44_CHP_KNTT_6_07_medium_06',
 'Một mảnh vườn có diện tích $240\text{ m}^2$. Người ta dùng $\frac{3}{8}$ diện tích để trồng hoa, $\frac{2}{5}$ diện tích còn lại để trồng rau. Diện tích trồng rau là:',
 '$96\text{ m}^2$', '$90\text{ m}^2$', '$54\text{ m}^2$', '$60\text{ m}^2$', 'D',
 'Diện tích trồng hoa là $240 \cdot \frac{3}{8} = 90\text{ m}^2$; còn lại $240 - 90 = 150\text{ m}^2$. Diện tích trồng rau là $150 \cdot \frac{2}{5} = 60\text{ m}^2$.', 'published'),

('g6_v44_c07_09', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_07', 'Chương VI. PHÂN SỐ', 'practice', 'hard', 'v44_CHP_KNTT_6_07_hard_01',
 'Tính tổng $S = \frac{2}{1 \cdot 3} + \frac{2}{3 \cdot 5} + \frac{2}{5 \cdot 7} + \dots + \frac{2}{19 \cdot 21}$:',
 '$\frac{20}{21}$', '$\frac{10}{21}$', '$\frac{19}{21}$', '$\frac{22}{21}$', 'A',
 'Tách $\frac{2}{k(k+2)} = \frac{1}{k} - \frac{1}{k+2}$, ta được $S = \left(1 - \frac{1}{3}\right) + \left(\frac{1}{3} - \frac{1}{5}\right) + \dots + \left(\frac{1}{19} - \frac{1}{21}\right) = 1 - \frac{1}{21} = \frac{20}{21}$.', 'published'),

('g6_v44_c07_10', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_07', 'Chương VI. PHÂN SỐ', 'practice', 'hard', 'v44_CHP_KNTT_6_07_hard_02',
 'Có bao nhiêu số nguyên $n$ để phân số $A = \frac{n + 5}{n - 2}$ nhận giá trị là một số nguyên?',
 '$2$', '$4$', '$6$', '$3$', 'B',
 'Ta có $A = \frac{(n - 2) + 7}{n - 2} = 1 + \frac{7}{n - 2}$. Để $A \in \mathbb{Z}$ thì $n - 2 \in \text{Ư}(7) = \{-7;\; -1;\; 1;\; 7\} \Rightarrow n \in \{-5;\; 1;\; 3;\; 9\}$, có $4$ giá trị.', 'published'),

('g6_v44_c07_11', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_07', 'Chương VI. PHÂN SỐ', 'practice', 'hard', 'v44_CHP_KNTT_6_07_hard_03',
 'So sánh hai phân số $A = \frac{19}{37}$ và $B = \frac{23}{47}$. Khẳng định nào sau đây đúng?',
 '$A < B$', '$A = B$', '$A > B$', '$B > \frac{1}{2}$', 'C',
 'Dùng phân số trung gian $\frac{1}{2}$: $A = \frac{19}{37} > \frac{19}{38} = \frac{1}{2}$ và $B = \frac{23}{47} < \frac{23}{46} = \frac{1}{2}$, suy ra $A > B$.', 'published'),

('g6_v44_c07_12', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_07', 'Chương VI. PHÂN SỐ', 'practice', 'hard', 'v44_CHP_KNTT_6_07_hard_04',
 'Một ô tô đi từ tỉnh $A$ đến tỉnh $B$ trong $3$ giờ. Giờ thứ nhất ô tô đi được $\frac{2}{5}$ quãng đường, giờ thứ hai đi được $\frac{1}{3}$ quãng đường còn lại, giờ thứ ba đi nốt $60\text{ km}$ thì đến nơi. Quãng đường $AB$ dài:',
 '$180\text{ km}$', '$225\text{ km}$', '$120\text{ km}$', '$150\text{ km}$', 'D',
 'Giờ thứ hai đi được $\frac{1}{3} \cdot \left(1 - \frac{2}{5}\right) = \frac{1}{5}$ quãng đường. Giờ thứ ba ứng với $1 - \frac{2}{5} - \frac{1}{5} = \frac{2}{5}$ quãng đường, nên $AB = 60 : \frac{2}{5} = 150\text{ km}$.', 'published'),

('g6_v44_c07_13', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_07', 'Chương VI. PHÂN SỐ', 'practice', 'hard', 'v44_CHP_KNTT_6_07_hard_05',
 'Hai vòi nước cùng chảy vào một bể cạn. Nếu chảy riêng, vòi thứ nhất chảy đầy bể trong $6$ giờ, vòi thứ hai chảy đầy bể trong $4$ giờ. Hỏi cả hai vòi cùng chảy thì sau bao lâu sẽ đầy $\frac{5}{6}$ bể?',
 '$2$ giờ', '$2\frac{2}{5}$ giờ', '$3$ giờ', '$1\frac{1}{2}$ giờ', 'A',
 'Trong $1$ giờ hai vòi cùng chảy được $\frac{1}{6} + \frac{1}{4} = \frac{5}{12}$ bể. Thời gian để đầy $\frac{5}{6}$ bể là $\frac{5}{6} : \frac{5}{12} = 2$ giờ.', 'published'),

('g6_v44_c07_14', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_07', 'Chương VI. PHÂN SỐ', 'practice', 'hard', 'v44_CHP_KNTT_6_07_hard_06',
 'Tìm $x$ biết $\frac{3}{5} - \frac{2}{5} \cdot \left(x - \frac{1}{2}\right) = \frac{1}{10}$:',
 '$x = \frac{3}{4}$', '$x = \frac{7}{4}$', '$x = \frac{5}{4}$', '$x = \frac{9}{4}$', 'B',
 'Ta có $\frac{2}{5} \cdot \left(x - \frac{1}{2}\right) = \frac{3}{5} - \frac{1}{10} = \frac{1}{2} \Rightarrow x - \frac{1}{2} = \frac{1}{2} : \frac{2}{5} = \frac{5}{4} \Rightarrow x = \frac{5}{4} + \frac{1}{2} = \frac{7}{4}$.', 'published'),

('g6_v44_c07_15', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_07', 'Chương VI. PHÂN SỐ', 'practice', 'hard', 'v44_CHP_KNTT_6_07_hard_07',
 'Tính nhanh giá trị biểu thức $P = \frac{7}{13} \cdot \frac{-5}{11} + \frac{7}{13} \cdot \frac{-6}{11} + 1\frac{7}{13}$:',
 '$0$', '$\frac{14}{13}$', '$1$', '$\frac{6}{13}$', 'C',
 'Đặt thừa số chung: $P = \frac{7}{13} \cdot \left(\frac{-5}{11} + \frac{-6}{11}\right) + 1 + \frac{7}{13} = -\frac{7}{13} + 1 + \frac{7}{13} = 1$.', 'published'),

('g6_v44_c07_16', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_07', 'Chương VI. PHÂN SỐ', 'practice', 'hard', 'v44_CHP_KNTT_6_07_hard_08',
 'Tổng tất cả các số nguyên $n$ sao cho phân số $B = \frac{2n + 5}{n + 1}$ có giá trị là số nguyên bằng:',
 '$0$', '$4$', '$-2$', '$-4$', 'D',
 'Ta có $B = \frac{2(n + 1) + 3}{n + 1} = 2 + \frac{3}{n + 1}$. Để $B \in \mathbb{Z}$ thì $n + 1 \in \{-3;\; -1;\; 1;\; 3\} \Rightarrow n \in \{-4;\; -2;\; 0;\; 2\}$, tổng là $-4$.', 'published'),

('g6_v44_c07_17', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_07', 'Chương VI. PHÂN SỐ', 'practice', 'hard', 'v44_CHP_KNTT_6_07_hard_09',
 'Có bao nhiêu cặp số nguyên $(x;\; y)$ thỏa mãn $\frac{x - 1}{3} = \frac{4}{y + 2}$ và $x > 1$?',
 '$6$ cặp', '$12$ cặp', '$4$ cặp', '$5$ cặp', 'A',
 'Từ hai phân số bằng nhau ta có $(x - 1)(y + 2) = 12$. Vì $x > 1$ nên $x - 1 \in \{1;\; 2;\; 3;\; 4;\; 6;\; 12\}$, mỗi giá trị cho đúng $1$ giá trị $y$ nguyên, nên có $6$ cặp.', 'published'),

('g6_v44_c07_18', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_07', 'Chương VI. PHÂN SỐ', 'practice', 'hard', 'v44_CHP_KNTT_6_07_hard_10',
 'Tính giá trị của tích $Q = \left(1 - \frac{1}{2}\right) \cdot \left(1 - \frac{1}{3}\right) \cdot \left(1 - \frac{1}{4}\right) \cdot \dots \cdot \left(1 - \frac{1}{20}\right)$:',
 '$\frac{19}{20}$', '$\frac{1}{20}$', '$\frac{1}{19}$', '$\frac{1}{10}$', 'B',
 'Rút gọn từng thừa số: $Q = \frac{1}{2} \cdot \frac{2}{3} \cdot \frac{3}{4} \cdot \dots \cdot \frac{19}{20} = \frac{1}{20}$.', 'published'),

('g6_v44_c07_19', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_07', 'Chương VI. PHÂN SỐ', 'practice', 'hard', 'v44_CHP_KNTT_6_07_hard_11',
 'Bạn Lan đọc một quyển truyện trong $3$ ngày. Ngày thứ nhất Lan đọc $\frac{1}{4}$ số trang, ngày thứ hai đọc $\frac{2}{3}$ số trang còn lại. Biết ngày thứ hai Lan đọc nhiều hơn ngày thứ nhất $30$ trang. Quyển truyện có tất cả bao nhiêu trang?',
 '$90$ trang', '$160$ trang', '$120$ trang', '$150$ trang', 'C',
 'Ngày thứ hai Lan đọc $\frac{2}{3} \cdot \left(1 - \frac{1}{4}\right) = \frac{1}{2}$ số trang. Hiệu hai ngày là $\frac{1}{2} - \frac{1}{4} = \frac{1}{4}$ số trang, nên tổng số trang là $30 : \frac{1}{4} = 120$ trang.', 'published'),

('g6_v44_c07_20', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_07', 'Chương VI. PHÂN SỐ', 'practice', 'hard', 'v44_CHP_KNTT_6_07_hard_12',
 'Tính tổng $T = \frac{5}{2 \cdot 7} + \frac{5}{7 \cdot 12} + \frac{5}{12 \cdot 17} + \dots + \frac{5}{32 \cdot 37}$:',
 '$\frac{37}{74}$', '$\frac{35}{37}$', '$\frac{7}{74}$', '$\frac{35}{74}$', 'D',
 'Tách $\frac{5}{k(k+5)} = \frac{1}{k} - \frac{1}{k+5}$, suy ra $T = \frac{1}{2} - \frac{1}{37} = \frac{35}{74}$.', 'published');

-- ============================================================================
-- Chương VII. SỐ THẬP PHÂN (CHP_KNTT_6_08)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g6_v44_c08_01', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_08', 'Chương VII. SỐ THẬP PHÂN', 'practice', 'easy', 'v44_CHP_KNTT_6_08_easy_01',
 'Trong các số thập phân $-2{,}35;\; -2{,}53;\; -2{,}09;\; -1{,}98$, số nào nhỏ nhất?',
 '$-2{,}53$', '$-2{,}35$', '$-2{,}09$', '$-1{,}98$', 'A',
 'Vì $2{,}53 > 2{,}35 > 2{,}09 > 1{,}98$ nên giữa các số đối âm ta có $-2{,}53$ là số nhỏ nhất.', 'published'),

('g6_v44_c08_02', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_08', 'Chương VII. SỐ THẬP PHÂN', 'practice', 'easy', 'v44_CHP_KNTT_6_08_easy_02',
 'Làm tròn số $12{,}746$ đến hàng phần trăm ta được:',
 '$12{,}74$', '$12{,}75$', '$12{,}7$', '$12{,}8$', 'B',
 'Chữ số hàng phần nghìn là $6 \ge 5$ nên khi làm tròn đến hàng phần trăm ta cộng thêm $1$ vào hàng phần trăm, được $12{,}75$.', 'published'),

('g6_v44_c08_03', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_08', 'Chương VII. SỐ THẬP PHÂN', 'practice', 'medium', 'v44_CHP_KNTT_6_08_medium_01',
 'Tính nhanh giá trị biểu thức $A = (-14{,}75) + 6{,}4 + (-5{,}25) + 13{,}6$:',
 '$-40$', '$40$', '$0$', '$-1{,}5$', 'C',
 'Nhóm các số hợp lí: $A = [(-14{,}75) + (-5{,}25)] + (6{,}4 + 13{,}6) = (-20) + 20 = 0$.', 'published'),

('g6_v44_c08_04', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_08', 'Chương VII. SỐ THẬP PHÂN', 'practice', 'medium', 'v44_CHP_KNTT_6_08_medium_02',
 'Tính nhanh giá trị biểu thức $B = (-0{,}25) \cdot 17{,}3 \cdot (-4)$:',
 '$-17{,}3$', '$173$', '$-173$', '$17{,}3$', 'D',
 'Áp dụng tính chất giao hoán và kết hợp: $B = [(-0{,}25) \cdot (-4)] \cdot 17{,}3 = 1 \cdot 17{,}3 = 17{,}3$.', 'published'),

('g6_v44_c08_05', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_08', 'Chương VII. SỐ THẬP PHÂN', 'practice', 'medium', 'v44_CHP_KNTT_6_08_medium_03',
 'Làm tròn số $485{,}62$ đến hàng chục ta được:',
 '$490$', '$480$', '$485{,}6$', '$49$', 'A',
 'Chữ số hàng đơn vị là $5 \ge 5$ nên làm tròn đến hàng chục ta tăng hàng chục thêm $1$ và thay hàng đơn vị bằng $0$, được $490$.', 'published'),

('g6_v44_c08_06', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_08', 'Chương VII. SỐ THẬP PHÂN', 'practice', 'medium', 'v44_CHP_KNTT_6_08_medium_04',
 'Tỉ số phần trăm của $45\text{ cm}$ và $1{,}5\text{ m}$ là:',
 '$3\%$', '$30\%$', '$300\%$', '$45\%$', 'B',
 'Đổi $1{,}5\text{ m} = 150\text{ cm}$. Tỉ số phần trăm của $45\text{ cm}$ và $150\text{ cm}$ là $\frac{45}{150} \cdot 100\% = 30\%$.', 'published'),

('g6_v44_c08_07', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_08', 'Chương VII. SỐ THẬP PHÂN', 'practice', 'medium', 'v44_CHP_KNTT_6_08_medium_05',
 'Tìm $x$ biết $2{,}5 \cdot x - 1{,}75 = 3{,}25$:',
 '$x = 0{,}6$', '$x = 2{,}5$', '$x = 2$', '$x = 1{,}5$', 'C',
 'Ta có $2{,}5 \cdot x = 3{,}25 + 1{,}75 = 5$, suy ra $x = 5 : 2{,}5 = 2$.', 'published'),

('g6_v44_c08_08', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_08', 'Chương VII. SỐ THẬP PHÂN', 'practice', 'medium', 'v44_CHP_KNTT_6_08_medium_06',
 'Mẹ đi siêu thị mua $3$ hộp sữa giá $28\,900$ đồng/hộp và $2\text{ kg}$ táo giá $49\,500$ đồng/kg. Ước lượng tổng số tiền mẹ phải trả bằng cách làm tròn giá mỗi sản phẩm đến hàng nghìn trước khi tính, ta được:',
 '$185\,000$ đồng', '$186\,000$ đồng', '$190\,000$ đồng', '$187\,000$ đồng', 'D',
 'Làm tròn đến hàng nghìn: $28\,900 \approx 29\,000$ và $49\,500 \approx 50\,000$. Tổng ước lượng: $3 \cdot 29\,000 + 2 \cdot 50\,000 = 187\,000$ đồng.', 'published'),

('g6_v44_c08_09', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_08', 'Chương VII. SỐ THẬP PHÂN', 'practice', 'hard', 'v44_CHP_KNTT_6_08_hard_01',
 'Một chiếc áo khoác có giá niêm yết $600\,000$ đồng. Nhân dịp lễ, cửa hàng giảm giá $20\%$; khách có thẻ thành viên được giảm tiếp $10\%$ trên giá đã giảm. Khách có thẻ thành viên mua chiếc áo đó phải trả:',
 '$432\,000$ đồng', '$420\,000$ đồng', '$450\,000$ đồng', '$480\,000$ đồng', 'A',
 'Giá sau lần giảm $20\%$ là $600\,000 \cdot 80\% = 480\,000$ đồng. Giảm tiếp $10\%$ còn $480\,000 \cdot 90\% = 432\,000$ đồng.', 'published'),

('g6_v44_c08_10', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_08', 'Chương VII. SỐ THẬP PHÂN', 'practice', 'hard', 'v44_CHP_KNTT_6_08_hard_02',
 'Một siêu thị giảm giá một mặt hàng $10\%$, sau đó lại giảm tiếp $10\%$ trên giá đã giảm. Tổng cộng mặt hàng đó đã được giảm bao nhiêu phần trăm so với giá ban đầu?',
 '$20\%$', '$19\%$', '$18\%$', '$21\%$', 'B',
 'Giá sau hai lần giảm bằng $90\% \cdot 90\% = 81\%$ giá ban đầu, nên tổng cộng đã giảm $100\% - 81\% = 19\%$.', 'published'),

('g6_v44_c08_11', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_08', 'Chương VII. SỐ THẬP PHÂN', 'practice', 'hard', 'v44_CHP_KNTT_6_08_hard_03',
 'Một chiếc nồi chiên không dầu có giá niêm yết $1\,500\,000$ đồng (chưa gồm thuế VAT). Cửa hàng giảm giá $10\%$ trên giá niêm yết, sau đó tính thêm $8\%$ thuế VAT trên giá đã giảm. Số tiền khách hàng phải trả là:',
 '$1\,470\,000$ đồng', '$1\,450\,000$ đồng', '$1\,458\,000$ đồng', '$1\,468\,000$ đồng', 'C',
 'Giá sau giảm $10\%$ là $1\,500\,000 \cdot 90\% = 1\,350\,000$ đồng. Cộng thêm $8\%$ thuế VAT: $1\,350\,000 \cdot 108\% = 1\,458\,000$ đồng.', 'published'),

('g6_v44_c08_12', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_08', 'Chương VII. SỐ THẬP PHÂN', 'practice', 'hard', 'v44_CHP_KNTT_6_08_hard_04',
 'Một hóa đơn siêu thị ghi tổng số tiền khách phải trả là $440\,000$ đồng, trong đó đã bao gồm $10\%$ thuế VAT. Giá trị hàng hóa trước khi tính thuế VAT là:',
 '$396\,000$ đồng', '$430\,000$ đồng', '$404\,000$ đồng', '$400\,000$ đồng', 'D',
 'Tổng tiền thanh toán chiếm $100\% + 10\% = 110\%$ giá trước thuế, nên giá trước thuế là $440\,000 : 110\% = 400\,000$ đồng.', 'published'),

('g6_v44_c08_13', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_08', 'Chương VII. SỐ THẬP PHÂN', 'practice', 'hard', 'v44_CHP_KNTT_6_08_hard_05',
 'Sau hai lần giảm giá liên tiếp, lần thứ nhất giảm $20\%$ và lần thứ hai giảm $25\%$ trên giá đã giảm, một chiếc xe đạp có giá bán là $1\,800\,000$ đồng. Giá niêm yết ban đầu của chiếc xe đạp là:',
 '$3\,000\,000$ đồng', '$3\,272\,727$ đồng', '$2\,700\,000$ đồng', '$2\,610\,000$ đồng', 'A',
 'Giá bán chiếm $80\% \cdot 75\% = 60\%$ giá niêm yết. Vậy giá niêm yết ban đầu là $1\,800\,000 : 60\% = 3\,000\,000$ đồng.', 'published'),

('g6_v44_c08_14', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_08', 'Chương VII. SỐ THẬP PHÂN', 'practice', 'hard', 'v44_CHP_KNTT_6_08_hard_06',
 'Chú Minh gửi tiết kiệm $40\,000\,000$ đồng tại ngân hàng với lãi suất $6{,}4\%$ một năm. Hỏi sau $6$ tháng (nửa năm), tiền lãi chú Minh nhận được là bao nhiêu?',
 '$2\,560\,000$ đồng', '$1\,280\,000$ đồng', '$1\,200\,000$ đồng', '$640\,000$ đồng', 'B',
 'Tiền lãi cả năm là $40\,000\,000 \cdot 6{,}4\% = 2\,560\,000$ đồng. Tiền lãi sau $6$ tháng là $2\,560\,000 : 2 = 1\,280\,000$ đồng.', 'published'),

('g6_v44_c08_15', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_08', 'Chương VII. SỐ THẬP PHÂN', 'practice', 'hard', 'v44_CHP_KNTT_6_08_hard_07',
 'Cô Lan gửi một số tiền tiết kiệm kì hạn $1$ năm với lãi suất $5{,}5\%$/năm. Sau đúng $1$ năm, cô Lan rút toàn bộ cả gốc lẫn lãi được $84\,400\,000$ đồng. Số tiền gốc ban đầu cô Lan đã gửi là:',
 '$79\,758\,000$ đồng', '$78\,900\,000$ đồng', '$80\,000\,000$ đồng', '$82\,000\,000$ đồng', 'C',
 'Tổng tiền cả gốc và lãi chiếm $100\% + 5{,}5\% = 105{,}5\%$ tiền gốc. Số tiền gốc ban đầu là $84\,400\,000 : 105{,}5\% = 80\,000\,000$ đồng.', 'published'),

('g6_v44_c08_16', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_08', 'Chương VII. SỐ THẬP PHÂN', 'practice', 'hard', 'v44_CHP_KNTT_6_08_hard_08',
 'Tính nhanh giá trị biểu thức $C = 3{,}7 \cdot (-24{,}5) + 3{,}7 \cdot (-75{,}5) + 370$:',
 '$740$', '$-370$', '$37$', '$0$', 'D',
 'Đặt thừa số chung: $C = 3{,}7 \cdot (-24{,}5 - 75{,}5) + 370 = 3{,}7 \cdot (-100) + 370 = -370 + 370 = 0$.', 'published'),

('g6_v44_c08_17', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_08', 'Chương VII. SỐ THẬP PHÂN', 'practice', 'hard', 'v44_CHP_KNTT_6_08_hard_09',
 'Tìm $x$ biết $(3{,}2 - 0{,}5 \cdot x) : 0{,}4 = 5{,}5$:',
 '$x = 2$', '$x = 0{,}5$', '$x = 10{,}8$', '$x = 1{,}8$', 'A',
 'Ta có $3{,}2 - 0{,}5 \cdot x = 5{,}5 \cdot 0{,}4 = 2{,}2 \Rightarrow 0{,}5 \cdot x = 3{,}2 - 2{,}2 = 1 \Rightarrow x = 1 : 0{,}5 = 2$.', 'published'),

('g6_v44_c08_18', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_08', 'Chương VII. SỐ THẬP PHÂN', 'practice', 'hard', 'v44_CHP_KNTT_6_08_hard_10',
 'Giá một mặt hàng tăng thêm $25\%$, sau đó lại giảm đi $20\%$ trên giá mới. So với giá ban đầu, giá cuối cùng của mặt hàng đó thay đổi như thế nào?',
 'Tăng $5\%$', 'Không thay đổi', 'Giảm $5\%$', 'Giảm $4\%$', 'B',
 'Giá sau khi tăng $25\%$ bằng $125\%$ giá cũ; sau khi giảm $20\%$ còn $125\% \cdot 80\% = 100\%$ giá ban đầu, nên giá không thay đổi.', 'published'),

('g6_v44_c08_19', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_08', 'Chương VII. SỐ THẬP PHÂN', 'practice', 'hard', 'v44_CHP_KNTT_6_08_hard_11',
 'Biết một số thập phân $x$ khi làm tròn đến hàng phần mười thì được $7{,}4$. Số nào sau đây không thể là giá trị của $x$?',
 '$7{,}35$', '$7{,}449$', '$7{,}45$', '$7{,}38$', 'C',
 'Các số làm tròn đến hàng phần mười được $7{,}4$ phải thỏa mãn $7{,}35 \le x < 7{,}45$. Riêng $7{,}45$ làm tròn đến hàng phần mười được $7{,}5$.', 'published'),

('g6_v44_c08_20', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_08', 'Chương VII. SỐ THẬP PHÂN', 'practice', 'hard', 'v44_CHP_KNTT_6_08_hard_12',
 'Một cửa hàng nhập một chiếc máy xay sinh tố với giá $800\,000$ đồng và niêm yết giá bán $1\,200\,000$ đồng. Nhân dịp khuyến mãi, cửa hàng giảm giá $15\%$ trên giá niêm yết. Sau khi bán chiếc máy đó, cửa hàng lãi bao nhiêu phần trăm so với giá nhập?',
 '$35\%$', '$25\%$', '$22{,}5\%$', '$27{,}5\%$', 'D',
 'Giá bán thực tế là $1\,200\,000 \cdot 85\% = 1\,020\,000$ đồng, lãi $220\,000$ đồng. Tỉ số phần trăm lãi so với giá nhập là $\frac{220\,000}{800\,000} \cdot 100\% = 27{,}5\%$.', 'published');

-- ============================================================================
-- Chương VIII. NHỮNG HÌNH HÌNH HỌC CƠ BẢN (CHP_KNTT_6_09)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g6_v44_c09_01', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_09', 'Chương VIII. NHỮNG HÌNH HÌNH HỌC CƠ BẢN', 'practice', 'easy', 'v44_CHP_KNTT_6_09_easy_01',
 'Cho ba điểm $A, B, C$ thẳng hàng sao cho điểm $B$ nằm giữa hai điểm $A$ và $C$. Khẳng định nào sau đây đúng?',
 'Hai tia $BA$ và $BC$ là hai tia đối nhau.', 'Hai tia $AB$ và $CB$ là hai tia trùng nhau.', 'Hai tia $BA$ và $AC$ là hai tia đối nhau.', 'Hai tia $AB$ và $BC$ là hai tia đối nhau.', 'A',
 'Vì $B$ nằm giữa $A$ và $C$ nên hai tia $BA$ và $BC$ chung gốc $B$ và tạo thành đường thẳng $AC$, do đó chúng là hai tia đối nhau.', 'published'),

('g6_v44_c09_02', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_09', 'Chương VIII. NHỮNG HÌNH HÌNH HỌC CƠ BẢN', 'practice', 'easy', 'v44_CHP_KNTT_6_09_easy_02',
 'Trong các số đo góc sau đây: $45^\circ;\; 90^\circ;\; 110^\circ;\; 180^\circ$, số đo nào là số đo của một góc bẹt?',
 '$90^\circ$', '$180^\circ$', '$110^\circ$', '$45^\circ$', 'B',
 'Góc bẹt là góc có hai cạnh là hai tia đối nhau và có số đo bằng $180^\circ$.', 'published'),

('g6_v44_c09_03', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_09', 'Chương VIII. NHỮNG HÌNH HÌNH HỌC CƠ BẢN', 'practice', 'medium', 'v44_CHP_KNTT_6_09_medium_01',
 'Cho điểm $M$ là trung điểm của đoạn thẳng $AB$. Biết $AM = 4{,}5\text{ cm}$, độ dài đoạn thẳng $AB$ bằng:',
 '$2{,}25\text{ cm}$', '$8\text{ cm}$', '$9\text{ cm}$', '$9{,}5\text{ cm}$', 'C',
 'Vì $M$ là trung điểm của đoạn thẳng $AB$ nên $AB = 2 \cdot AM = 2 \cdot 4{,}5 = 9\text{ cm}$.', 'published'),

('g6_v44_c09_04', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_09', 'Chương VIII. NHỮNG HÌNH HÌNH HỌC CƠ BẢN', 'practice', 'medium', 'v44_CHP_KNTT_6_09_medium_02',
 'Trên một đường thẳng lấy $6$ điểm phân biệt $A, B, C, D, E, F$. Số đoạn thẳng tạo thành từ $6$ điểm đó là:',
 '$12$ đoạn thẳng', '$30$ đoạn thẳng', '$18$ đoạn thẳng', '$15$ đoạn thẳng', 'D',
 'Cứ $2$ điểm phân biệt tạo thành $1$ đoạn thẳng nên số đoạn thẳng là $\frac{6 \cdot 5}{2} = 15$ đoạn thẳng.', 'published'),

('g6_v44_c09_05', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_09', 'Chương VIII. NHỮNG HÌNH HÌNH HỌC CƠ BẢN', 'practice', 'medium', 'v44_CHP_KNTT_6_09_medium_03',
 'Vào lúc đúng $5$ giờ chiều, kim giờ và kim phút của chiếc đồng hồ tạo thành một góc có số đo bằng:',
 '$150^\circ$', '$120^\circ$', '$135^\circ$', '$160^\circ$', 'A',
 'Mỗi khoảng giữa hai số liên tiếp ứng với $360^\circ : 12 = 30^\circ$. Lúc $5$ giờ đúng, hai kim cách nhau $5$ khoảng nên tạo thành góc $5 \cdot 30^\circ = 150^\circ$.', 'published'),

('g6_v44_c09_06', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_09', 'Chương VIII. NHỮNG HÌNH HÌNH HỌC CƠ BẢN', 'practice', 'medium', 'v44_CHP_KNTT_6_09_medium_04',
 'Khẳng định nào sau đây là sai?',
 'Nếu $M$ nằm giữa $A, B$ và $MA = MB$ thì $M$ là trung điểm của đoạn thẳng $AB$.', 'Nếu điểm $M$ thỏa mãn $MA = MB$ thì $M$ luôn là trung điểm của đoạn thẳng $AB$.', 'Hai đường thẳng song song thì không có điểm chung nào.', 'Qua hai điểm phân biệt chỉ vẽ được duy nhất một đường thẳng.', 'B',
 'Điều kiện $MA = MB$ chưa đủ vì $M$ có thể không nằm trên đoạn thẳng $AB$ (khi $M, A, B$ không thẳng hàng); cần thêm điều kiện $M$ nằm giữa $A$ và $B$.', 'published'),

('g6_v44_c09_07', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_09', 'Chương VIII. NHỮNG HÌNH HÌNH HỌC CƠ BẢN', 'practice', 'medium', 'v44_CHP_KNTT_6_09_medium_05',
 'Trên tia $Ox$ lấy hai điểm $A$ và $B$ sao cho $OA = 5\text{ cm}$ và $OB = 12\text{ cm}$. Độ dài đoạn thẳng $AB$ bằng:',
 '$17\text{ cm}$', '$6\text{ cm}$', '$7\text{ cm}$', '$8\text{ cm}$', 'C',
 'Trên tia $Ox$, vì $OA < OB$ ($5 < 12$) nên điểm $A$ nằm giữa $O$ và $B$, suy ra $AB = OB - OA = 12 - 5 = 7\text{ cm}$.', 'published'),

('g6_v44_c09_08', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_09', 'Chương VIII. NHỮNG HÌNH HÌNH HỌC CƠ BẢN', 'practice', 'medium', 'v44_CHP_KNTT_6_09_medium_06',
 'Cho bốn góc có số đo lần lượt là $89^\circ;\; 90^\circ;\; 91^\circ;\; 179^\circ$. Trong bốn góc đó có bao nhiêu góc tù?',
 '$0$ góc', '$1$ góc', '$3$ góc', '$2$ góc', 'D',
 'Góc tù là góc có số đo lớn hơn $90^\circ$ và nhỏ hơn $180^\circ$, nên chỉ có $2$ góc tù là góc $91^\circ$ và góc $179^\circ$.', 'published'),

('g6_v44_c09_09', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_09', 'Chương VIII. NHỮNG HÌNH HÌNH HỌC CƠ BẢN', 'practice', 'hard', 'v44_CHP_KNTT_6_09_hard_01',
 'Trên tia $Ox$ lấy ba điểm $A, B, C$ sao cho $OA = 4\text{ cm}$, $OB = 10\text{ cm}$, $OC = 16\text{ cm}$. Gọi $M$ là trung điểm của $AB$ và $N$ là trung điểm của $BC$. Độ dài đoạn thẳng $MN$ bằng:',
 '$6\text{ cm}$', '$12\text{ cm}$', '$5\text{ cm}$', '$7\text{ cm}$', 'A',
 'Ta có $AB = 10 - 4 = 6\text{ cm}$, $BC = 16 - 10 = 6\text{ cm}$. Vì $B$ nằm giữa $A$ và $C$ nên $MN = MB + BN = \frac{AB}{2} + \frac{BC}{2} = 3 + 3 = 6\text{ cm}$.', 'published'),

('g6_v44_c09_10', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_09', 'Chương VIII. NHỮNG HÌNH HÌNH HỌC CƠ BẢN', 'practice', 'hard', 'v44_CHP_KNTT_6_09_hard_02',
 'Cho $8$ điểm phân biệt, trong đó có đúng $3$ điểm thẳng hàng, ngoài ra không có ba điểm nào khác thẳng hàng. Cứ qua hai điểm ta vẽ một đường thẳng. Số đường thẳng phân biệt vẽ được tất cả là:',
 '$28$ đường thẳng', '$26$ đường thẳng', '$25$ đường thẳng', '$27$ đường thẳng', 'B',
 'Nếu không có $3$ điểm nào thẳng hàng thì vẽ được $\frac{8 \cdot 7}{2} = 28$ đường thẳng. Vì $3$ điểm thẳng hàng làm $\frac{3 \cdot 2}{2} = 3$ đường trùng thành $1$, nên có $28 - 3 + 1 = 26$ đường thẳng.', 'published'),

('g6_v44_c09_11', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_09', 'Chương VIII. NHỮNG HÌNH HÌNH HỌC CƠ BẢN', 'practice', 'hard', 'v44_CHP_KNTT_6_09_hard_03',
 'Vào lúc $3$ giờ $30$ phút, góc nhỏ hơn tạo bởi kim giờ và kim phút của chiếc đồng hồ có số đo bằng:',
 '$90^\circ$', '$60^\circ$', '$75^\circ$', '$80^\circ$', 'C',
 'Lúc $3$ giờ $30$ phút, kim phút chỉ số $6$, còn kim giờ ở chính giữa số $3$ và số $4$ nên hai kim cách nhau $2{,}5$ khoảng. Số đo góc là $2{,}5 \cdot 30^\circ = 75^\circ$.', 'published'),

('g6_v44_c09_12', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_09', 'Chương VIII. NHỮNG HÌNH HÌNH HỌC CƠ BẢN', 'practice', 'hard', 'v44_CHP_KNTT_6_09_hard_04',
 'Cho đoạn thẳng $AB = 24\text{ cm}$. Gọi $M$ là trung điểm của $AB$, $N$ là trung điểm của $AM$ và $P$ là trung điểm của $NB$. Độ dài đoạn thẳng $MP$ bằng:',
 '$6\text{ cm}$', '$9\text{ cm}$', '$4{,}5\text{ cm}$', '$3\text{ cm}$', 'D',
 'Ta có $AM = MB = 12\text{ cm}$, $NM = \frac{AM}{2} = 6\text{ cm}$, suy ra $NB = 6 + 12 = 18\text{ cm}$ và $NP = 9\text{ cm}$. Vì $M$ nằm giữa $N$ và $P$ nên $MP = NP - NM = 9 - 6 = 3\text{ cm}$.', 'published'),

('g6_v44_c09_13', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_09', 'Chương VIII. NHỮNG HÌNH HÌNH HỌC CƠ BẢN', 'practice', 'hard', 'v44_CHP_KNTT_6_09_hard_05',
 'Cho $n$ điểm phân biệt trong đó không có ba điểm nào thẳng hàng. Biết rằng cứ qua hai điểm vẽ một đường thẳng thì vẽ được tất cả $45$ đường thẳng. Giá trị của $n$ là:',
 '$n = 10$', '$n = 9$', '$n = 11$', '$n = 15$', 'A',
 'Số đường thẳng qua $n$ điểm không có $3$ điểm thẳng hàng là $\frac{n(n - 1)}{2} = 45 \Rightarrow n(n - 1) = 90 = 10 \cdot 9$, suy ra $n = 10$.', 'published'),

('g6_v44_c09_14', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_09', 'Chương VIII. NHỮNG HÌNH HÌNH HỌC CƠ BẢN', 'practice', 'hard', 'v44_CHP_KNTT_6_09_hard_06',
 'Trên đường thẳng $xy$ lấy điểm $O$. Trên tia $Ox$ lấy điểm $A$ sao cho $OA = 5\text{ cm}$, trên tia $Oy$ lấy điểm $B$ sao cho $OB = 9\text{ cm}$. Gọi $M$ là trung điểm của đoạn thẳng $AB$. Độ dài đoạn thẳng $OM$ bằng:',
 '$7\text{ cm}$', '$2\text{ cm}$', '$4\text{ cm}$', '$3\text{ cm}$', 'B',
 'Vì $O$ nằm giữa $A$ và $B$ nên $AB = 5 + 9 = 14\text{ cm}$ và $AM = 7\text{ cm}$. Trên tia $AB$, vì $AO = 5\text{ cm} < AM = 7\text{ cm}$ nên $O$ nằm giữa $A$ và $M$, suy ra $OM = 7 - 5 = 2\text{ cm}$.', 'published'),

('g6_v44_c09_15', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_09', 'Chương VIII. NHỮNG HÌNH HÌNH HỌC CƠ BẢN', 'practice', 'hard', 'v44_CHP_KNTT_6_09_hard_07',
 'Cho $7$ đường thẳng phân biệt đôi một cắt nhau và không có ba đường thẳng nào cùng đi qua một điểm. Số giao điểm tạo thành tất cả là:',
 '$14$ giao điểm', '$42$ giao điểm', '$21$ giao điểm', '$28$ giao điểm', 'C',
 'Mỗi cặp đường thẳng cắt nhau tạo thành đúng $1$ giao điểm và không có $3$ đường cùng đi qua một điểm, nên số giao điểm là $\frac{7 \cdot 6}{2} = 21$ giao điểm.', 'published'),

('g6_v44_c09_16', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_09', 'Chương VIII. NHỮNG HÌNH HÌNH HỌC CƠ BẢN', 'practice', 'hard', 'v44_CHP_KNTT_6_09_hard_08',
 'Trên một con đường thẳng, người ta lắp đặt $16$ cột đèn cách đều nhau, biết khoảng cách giữa cột đèn thứ $3$ và cột đèn thứ $7$ là $100\text{ m}$. Khoảng cách từ cột đèn đầu tiên đến cột đèn cuối cùng là:',
 '$400\text{ m}$', '$350\text{ m}$', '$325\text{ m}$', '$375\text{ m}$', 'D',
 'Từ cột thứ $3$ đến cột thứ $7$ có $7 - 3 = 4$ khoảng nên mỗi khoảng dài $100 : 4 = 25\text{ m}$. Từ cột thứ $1$ đến cột thứ $16$ có $15$ khoảng, dài $15 \cdot 25 = 375\text{ m}$.', 'published'),

('g6_v44_c09_17', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_09', 'Chương VIII. NHỮNG HÌNH HÌNH HỌC CƠ BẢN', 'practice', 'hard', 'v44_CHP_KNTT_6_09_hard_09',
 'Vào lúc $9$ giờ $30$ phút, góc nhỏ hơn tạo bởi kim giờ và kim phút của chiếc đồng hồ có số đo bằng:',
 '$105^\circ$', '$90^\circ$', '$120^\circ$', '$115^\circ$', 'A',
 'Lúc $9$ giờ $30$ phút, kim phút chỉ số $6$, kim giờ ở chính giữa số $9$ và số $10$, nên hai kim cách nhau $3{,}5$ khoảng. Số đo góc là $3{,}5 \cdot 30^\circ = 105^\circ$.', 'published'),

('g6_v44_c09_18', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_09', 'Chương VIII. NHỮNG HÌNH HÌNH HỌC CƠ BẢN', 'practice', 'hard', 'v44_CHP_KNTT_6_09_hard_10',
 'Trên đường thẳng $xy$ lấy $5$ điểm phân biệt $A, B, C, D, E$. Hỏi có tất cả bao nhiêu tia phân biệt có gốc thuộc $5$ điểm đã cho và nằm trên đường thẳng $xy$?',
 '$5$ tia', '$10$ tia', '$20$ tia', '$15$ tia', 'B',
 'Mỗi điểm trên đường thẳng $xy$ là gốc chung của đúng $2$ tia đối nhau (một tia hướng về $x$, một tia hướng về $y$). Với $5$ điểm phân biệt có $5 \cdot 2 = 10$ tia.', 'published'),

('g6_v44_c09_19', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_09', 'Chương VIII. NHỮNG HÌNH HÌNH HỌC CƠ BẢN', 'practice', 'hard', 'v44_CHP_KNTT_6_09_hard_11',
 'Cho $10$ điểm phân biệt, trong đó có đúng $4$ điểm thẳng hàng, ngoài ra không có ba điểm nào khác thẳng hàng. Số đường thẳng phân biệt đi qua ít nhất $2$ trong $10$ điểm đó là:',
 '$45$ đường thẳng', '$39$ đường thẳng', '$40$ đường thẳng', '$41$ đường thẳng', 'C',
 'Số đường thẳng tối đa là $\frac{10 \cdot 9}{2} = 45$. Do $4$ điểm thẳng hàng làm $\frac{4 \cdot 3}{2} = 6$ đường trùng thành $1$, nên số đường thẳng phân biệt là $45 - 6 + 1 = 40$.', 'published'),

('g6_v44_c09_20', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_09', 'Chương VIII. NHỮNG HÌNH HÌNH HỌC CƠ BẢN', 'practice', 'hard', 'v44_CHP_KNTT_6_09_hard_12',
 'Cho điểm $C$ nằm giữa hai điểm $A$ và $B$. Gọi $M$ và $N$ lần lượt là trung điểm của $AC$ và $BC$. Biết $MN = 7{,}5\text{ cm}$, độ dài đoạn thẳng $AB$ bằng:',
 '$14\text{ cm}$', '$3{,}75\text{ cm}$', '$16\text{ cm}$', '$15\text{ cm}$', 'D',
 'Vì $C$ nằm giữa $A$ và $B$ nên $MN = MC + CN = \frac{AC}{2} + \frac{BC}{2} = \frac{AB}{2}$. Suy ra $AB = 2 \cdot MN = 2 \cdot 7{,}5 = 15\text{ cm}$.', 'published');

-- ============================================================================
-- Chương IX. DỮ LIỆU VÀ XÁC SUẤT THỰC NGHIỆM (CHP_KNTT_6_10)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g6_v44_c10_01', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_10', 'Chương IX. DỮ LIỆU VÀ XÁC SUẤT THỰC NGHIỆM', 'practice', 'easy', 'v44_CHP_KNTT_6_10_easy_01',
 'Trong các dãy dữ liệu sau đây, dãy dữ liệu nào là số liệu?',
 'Chiều cao (tính bằng $\text{cm}$) của các bạn tổ 1: $148;\; 152;\; 150;\; 155$.', 'Tên các môn học yêu thích: Toán, Ngữ văn, Tiếng Anh, Lịch sử.', 'Các phương tiện đi học: xe đạp, xe buýt, đi bộ, xe máy.', 'Xếp loại rèn luyện học kì I: Tốt, Khá, Đạt.', 'A',
 'Số liệu là dữ liệu được biểu diễn bằng các con số đo đạc hoặc đếm được, nên chỉ có dãy chiều cao (tính bằng $\text{cm}$) là số liệu.', 'published'),

('g6_v44_c10_02', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_10', 'Chương IX. DỮ LIỆU VÀ XÁC SUẤT THỰC NGHIỆM', 'practice', 'easy', 'v44_CHP_KNTT_6_10_easy_02',
 'Trong hộp có $5$ quả bóng màu đỏ giống nhau về kích thước. Lấy ngẫu nhiên $1$ quả bóng từ hộp. Sự kiện "Lấy được quả bóng màu xanh" là sự kiện:',
 'Chắc chắn xảy ra', 'Không thể xảy ra', 'Có thể xảy ra', 'Xảy ra với xác suất thực nghiệm bằng $1$', 'B',
 'Vì trong hộp chỉ có bóng màu đỏ, không có bóng màu xanh nên sự kiện lấy được bóng màu xanh là không thể xảy ra.', 'published'),

('g6_v44_c10_03', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_10', 'Chương IX. DỮ LIỆU VÀ XÁC SUẤT THỰC NGHIỆM', 'practice', 'medium', 'v44_CHP_KNTT_6_10_medium_01',
 'Lớp 6B có $40$ học sinh. Bảng kiểm đếm số học sinh tham gia $4$ câu lạc bộ (mỗi học sinh chỉ tham gia đúng $1$ câu lạc bộ) ghi nhận: Bóng đá ($14$), Cờ vua ($9$), Mỹ thuật ($11$), Âm nhạc ($8$). Dữ liệu trên chưa hợp lí vì:',
 'Số học sinh thích Bóng đá quá lớn.', 'Không có câu lạc bộ nào có trên $20$ học sinh.', 'Tổng số học sinh ở các câu lạc bộ là $42$, lớn hơn sĩ số $40$ của lớp.', 'Số học sinh tham gia Cờ vua là số lẻ.', 'C',
 'Mỗi học sinh chỉ tham gia đúng $1$ câu lạc bộ nên tổng phải bằng $40$, nhưng $14 + 9 + 11 + 8 = 42 \ne 40$, do đó dữ liệu không hợp lí.', 'published'),

('g6_v44_c10_04', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_10', 'Chương IX. DỮ LIỆU VÀ XÁC SUẤT THỰC NGHIỆM', 'practice', 'medium', 'v44_CHP_KNTT_6_10_medium_02',
 'Trong biểu đồ tranh thống kê số cây trồng của khối 6, mỗi biểu tượng cái cây ứng với $10$ cây, nửa biểu tượng ứng với $5$ cây. Lớp 6A có $3$ biểu tượng và $1$ nửa biểu tượng; lớp 6B có $4$ biểu tượng. Tổng số cây hai lớp đã trồng là:',
 '$70$ cây', '$80$ cây', '$65$ cây', '$75$ cây', 'D',
 'Lớp 6A trồng $3 \cdot 10 + 5 = 35$ cây; lớp 6B trồng $4 \cdot 10 = 40$ cây. Tổng số cây hai lớp đã trồng là $35 + 40 = 75$ cây.', 'published'),

('g6_v44_c10_05', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_10', 'Chương IX. DỮ LIỆU VÀ XÁC SUẤT THỰC NGHIỆM', 'practice', 'medium', 'v44_CHP_KNTT_6_10_medium_03',
 'Gieo một con xúc xắc $6$ mặt $80$ lần, thấy mặt $6$ chấm xuất hiện $16$ lần. Xác suất thực nghiệm xuất hiện mặt $6$ chấm bằng:',
 '$0{,}2$', '$0{,}16$', '$0{,}25$', '$0{,}8$', 'A',
 'Xác suất thực nghiệm xuất hiện mặt $6$ chấm là $P = \frac{16}{80} = \frac{1}{5} = 0{,}2$.', 'published'),

('g6_v44_c10_06', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_10', 'Chương IX. DỮ LIỆU VÀ XÁC SUẤT THỰC NGHIỆM', 'practice', 'medium', 'v44_CHP_KNTT_6_10_medium_04',
 'Biểu đồ cột biểu diễn số quyển vở bán được của một hiệu sách trong $4$ ngày: Thứ Hai ($45$ quyển), Thứ Ba ($38$ quyển), Thứ Tư ($62$ quyển), Thứ Năm ($55$ quyển). Ngày bán nhiều nhất hơn ngày bán ít nhất bao nhiêu quyển vở?',
 '$17$ quyển', '$24$ quyển', '$20$ quyển', '$26$ quyển', 'B',
 'Ngày bán nhiều nhất là Thứ Tư ($62$ quyển), ngày bán ít nhất là Thứ Ba ($38$ quyển), hơn nhau $62 - 38 = 24$ quyển.', 'published'),

('g6_v44_c10_07', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_10', 'Chương IX. DỮ LIỆU VÀ XÁC SUẤT THỰC NGHIỆM', 'practice', 'medium', 'v44_CHP_KNTT_6_10_medium_05',
 'Trong hộp có $10$ tấm thẻ ghi các số tự nhiên từ $1$ đến $10$. Rút ngẫu nhiên $1$ tấm thẻ. Có bao nhiêu kết quả thuận lợi cho sự kiện "Rút được thẻ ghi số nguyên tố"?',
 '$3$', '$5$', '$4$', '$6$', 'C',
 'Trong các số từ $1$ đến $10$, các số nguyên tố là $2;\; 3;\; 5;\; 7$ (số $1$ không phải số nguyên tố), nên có $4$ kết quả thuận lợi.', 'published'),

('g6_v44_c10_08', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_10', 'Chương IX. DỮ LIỆU VÀ XÁC SUẤT THỰC NGHIỆM', 'practice', 'medium', 'v44_CHP_KNTT_6_10_medium_06',
 'Một xạ thủ bắn $50$ phát đạn vào bia, biết xác suất thực nghiệm bắn trúng tâm bia là $0{,}64$. Số phát đạn bắn trúng tâm bia là:',
 '$30$ phát', '$36$ phát', '$28$ phát', '$32$ phát', 'D',
 'Số phát đạn bắn trúng tâm bia là $k = 50 \cdot 0{,}64 = 32$ phát.', 'published'),

('g6_v44_c10_09', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_10', 'Chương IX. DỮ LIỆU VÀ XÁC SUẤT THỰC NGHIỆM', 'practice', 'hard', 'v44_CHP_KNTT_6_10_hard_01',
 'Biểu đồ cột kép thống kê số học sinh giỏi Toán của hai lớp 6A và 6B qua hai học kì: Học kì I (6A: $12$ em, 6B: $15$ em); Học kì II (6A: $18$ em, 6B: $15$ em). So với học kì I, số học sinh giỏi Toán của lớp 6A ở học kì II tăng thêm bao nhiêu phần trăm?',
 '$50\%$', '$33{,}3\%$', '$60\%$', '$40\%$', 'A',
 'Số học sinh giỏi Toán lớp 6A tăng thêm $18 - 12 = 6$ em. Tỉ số phần trăm tăng thêm so với học kì I là $\frac{6}{12} \cdot 100\% = 50\%$.', 'published'),

('g6_v44_c10_10', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_10', 'Chương IX. DỮ LIỆU VÀ XÁC SUẤT THỰC NGHIỆM', 'practice', 'hard', 'v44_CHP_KNTT_6_10_hard_02',
 'Tung một đồng xu cân đối một số lần, người ta thấy mặt Ngửa xuất hiện $27$ lần và xác suất thực nghiệm xuất hiện mặt Ngửa bằng $0{,}45$. Hỏi người đó đã tung đồng xu tất cả bao nhiêu lần?',
 '$54$ lần', '$60$ lần', '$65$ lần', '$50$ lần', 'B',
 'Từ công thức $\frac{27}{n} = 0{,}45$, ta tìm được tổng số lần tung là $n = 27 : 0{,}45 = 60$ lần.', 'published'),

('g6_v44_c10_11', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_10', 'Chương IX. DỮ LIỆU VÀ XÁC SUẤT THỰC NGHIỆM', 'practice', 'hard', 'v44_CHP_KNTT_6_10_hard_03',
 'Bảng thống kê điểm kiểm tra Toán của nhóm $5$ bạn ghi lại: An ($8$), Bình ($7$), Chi ($9$), Dũng ($10$), còn điểm của Em bị nhòe. Biết điểm trung bình cộng của cả $5$ bạn là $8{,}4$. Điểm kiểm tra của Em là:',
 '$7$', '$9$', '$8$', '$8{,}5$', 'C',
 'Tổng điểm của $5$ bạn là $8{,}4 \cdot 5 = 42$. Tổng điểm $4$ bạn đầu là $8 + 7 + 9 + 10 = 34$, nên điểm của Em là $42 - 34 = 8$.', 'published'),

('g6_v44_c10_12', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_10', 'Chương IX. DỮ LIỆU VÀ XÁC SUẤT THỰC NGHIỆM', 'practice', 'hard', 'v44_CHP_KNTT_6_10_hard_04',
 'Trong một hộp có bóng đỏ và bóng xanh. Bạn Nam lấy ngẫu nhiên $1$ quả bóng, xem màu rồi trả lại hộp. Sau $n$ lần thực hiện, Nam thấy bóng đỏ xuất hiện $21$ lần và xác suất thực nghiệm lấy được bóng xanh là $0{,}65$. Giá trị của $n$ là:',
 '$50$', '$70$', '$40$', '$60$', 'D',
 'Xác suất thực nghiệm lấy được bóng đỏ là $1 - 0{,}65 = 0{,}35$. Do đó tổng số lần thử là $n = 21 : 0{,}35 = 60$.', 'published'),

('g6_v44_c10_13', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_10', 'Chương IX. DỮ LIỆU VÀ XÁC SUẤT THỰC NGHIỆM', 'practice', 'hard', 'v44_CHP_KNTT_6_10_hard_05',
 'Biểu đồ cột cho biết lượng mưa tại một địa phương: tháng $8$ là $320\text{ mm}$, tháng $9$ là $240\text{ mm}$. Lượng mưa tháng $9$ giảm bao nhiêu phần trăm so với tháng $8$?',
 '$25\%$', '$33{,}3\%$', '$20\%$', '$75\%$', 'A',
 'Lượng mưa giảm $320 - 240 = 80\text{ mm}$. Tỉ số phần trăm giảm so với tháng $8$ là $\frac{80}{320} \cdot 100\% = 25\%$.', 'published'),

('g6_v44_c10_14', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_10', 'Chương IX. DỮ LIỆU VÀ XÁC SUẤT THỰC NGHIỆM', 'practice', 'hard', 'v44_CHP_KNTT_6_10_hard_06',
 'Gieo một con xúc xắc $6$ mặt $50$ lần thu được bảng kết quả: mặt $1$ ($7$ lần), mặt $2$ ($9$ lần), mặt $3$ ($8$ lần), mặt $4$ ($10$ lần), mặt $5$ ($6$ lần), mặt $6$ ($10$ lần). Xác suất thực nghiệm xuất hiện mặt có số chấm lớn hơn $4$ bằng:',
 '$0{,}52$', '$0{,}32$', '$0{,}2$', '$0{,}4$', 'B',
 'Số chấm lớn hơn $4$ gồm mặt $5$ và mặt $6$, tổng số lần xuất hiện là $6 + 10 = 16$ lần. Xác suất thực nghiệm bằng $\frac{16}{50} = 0{,}32$.', 'published'),

('g6_v44_c10_15', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_10', 'Chương IX. DỮ LIỆU VÀ XÁC SUẤT THỰC NGHIỆM', 'practice', 'hard', 'v44_CHP_KNTT_6_10_hard_07',
 'Một xưởng may kiểm tra ngẫu nhiên $250$ chiếc áo thì phát hiện $10$ chiếc áo bị lỗi. Nếu xưởng sản xuất $3000$ chiếc áo cùng loại thì theo xác suất thực nghiệm đó, dự đoán có khoảng bao nhiêu chiếc áo không bị lỗi?',
 '$120$ chiếc', '$2850$ chiếc', '$2880$ chiếc', '$2900$ chiếc', 'C',
 'Xác suất thực nghiệm áo không bị lỗi là $\frac{250 - 10}{250} = \frac{240}{250} = 0{,}96$. Dự đoán số áo không bị lỗi là $3000 \cdot 0{,}96 = 2880$ chiếc.', 'published'),

('g6_v44_c10_16', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_10', 'Chương IX. DỮ LIỆU VÀ XÁC SUẤT THỰC NGHIỆM', 'practice', 'hard', 'v44_CHP_KNTT_6_10_hard_08',
 'Biểu đồ cột kép thống kê số học sinh nam và nữ của $3$ lớp khối 6: 6A ($22$ nam, $18$ nữ), 6B ($21$ nam, $19$ nữ), 6C ($23$ nam, $17$ nữ). Tỉ lệ phần trăm học sinh nữ so với tổng số học sinh của cả $3$ lớp là:',
 '$55\%$', '$40\%$', '$48\%$', '$45\%$', 'D',
 'Tổng số học sinh cả $3$ lớp là $40 + 40 + 40 = 120$ em; tổng số học sinh nữ là $18 + 19 + 17 = 54$ em. Tỉ lệ phần trăm học sinh nữ là $\frac{54}{120} \cdot 100\% = 45\%$.', 'published'),

('g6_v44_c10_17', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_10', 'Chương IX. DỮ LIỆU VÀ XÁC SUẤT THỰC NGHIỆM', 'practice', 'hard', 'v44_CHP_KNTT_6_10_hard_09',
 'Lan tung một đồng xu $40$ lần đầu thấy mặt Sấp xuất hiện $18$ lần. Ở đợt hai, Lan tung thêm $60$ lần nữa và thấy mặt Sấp xuất hiện $34$ lần. Xác suất thực nghiệm xuất hiện mặt Sấp trong cả $100$ lần tung đó là:',
 '$0{,}52$', '$0{,}48$', '$0{,}54$', '$0{,}5$', 'A',
 'Tổng số lần xuất hiện mặt Sấp là $18 + 34 = 52$ lần trên tổng số $40 + 60 = 100$ lần tung. Xác suất thực nghiệm bằng $\frac{52}{100} = 0{,}52$.', 'published'),

('g6_v44_c10_18', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_10', 'Chương IX. DỮ LIỆU VÀ XÁC SUẤT THỰC NGHIỆM', 'practice', 'hard', 'v44_CHP_KNTT_6_10_hard_10',
 'Một biểu đồ tranh biểu diễn số sách quyên góp của $3$ tổ: Tổ 1 có $5$ biểu tượng, Tổ 2 có $7$ biểu tượng, Tổ 3 có $4$ biểu tượng. Biết tổng số sách của cả $3$ tổ là $128$ quyển. Số sách Tổ 2 quyên góp nhiều hơn Tổ 3 bao nhiêu quyển?',
 '$16$ quyển', '$24$ quyển', '$32$ quyển', '$28$ quyển', 'B',
 'Tổng số biểu tượng là $5 + 7 + 4 = 16$, nên mỗi biểu tượng ứng với $128 : 16 = 8$ quyển sách. Tổ 2 nhiều hơn Tổ 3 là $(7 - 4) \cdot 8 = 24$ quyển.', 'published'),

('g6_v44_c10_19', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_10', 'Chương IX. DỮ LIỆU VÀ XÁC SUẤT THỰC NGHIỆM', 'practice', 'hard', 'v44_CHP_KNTT_6_10_hard_11',
 'Một cầu thủ tập đá phạt đền $30$ lần đầu, sút vào lưới $21$ lần. Cầu thủ đó muốn đá thêm $10$ lần nữa để xác suất thực nghiệm sút vào lưới trong cả $40$ lần đạt đúng $0{,}75$. Hỏi trong $10$ lần đá thêm, cầu thủ cần sút vào lưới bao nhiêu lần?',
 '$7$ lần', '$8$ lần', '$9$ lần', '$10$ lần', 'C',
 'Để đạt xác suất thực nghiệm $0{,}75$ sau $40$ lần đá, tổng số lần sút vào cần là $40 \cdot 0{,}75 = 30$ lần. Vậy trong $10$ lần đá thêm cần sút vào $30 - 21 = 9$ lần.', 'published'),

('g6_v44_c10_20', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_10', 'Chương IX. DỮ LIỆU VÀ XÁC SUẤT THỰC NGHIỆM', 'practice', 'hard', 'v44_CHP_KNTT_6_10_hard_12',
 'Thống kê số chai nhựa tái chế thu gom được của $4$ tổ lớp 6C: Tổ 1 ($36$ chai), Tổ 2 ($44$ chai), Tổ 3 ($52$ chai), Tổ 4 chưa ghi số liệu. Biết số chai Tổ 4 thu gom chiếm đúng $20\%$ tổng số chai của cả lớp. Số chai Tổ 4 thu gom được là:',
 '$26$ chai', '$30$ chai', '$36$ chai', '$33$ chai', 'D',
 'Tổng số chai của $3$ tổ đầu là $36 + 44 + 52 = 132$ chai, chiếm $100\% - 20\% = 80\%$ tổng số chai. Tổng số chai cả lớp là $132 : 0{,}8 = 165$ chai, nên Tổ 4 thu gom được $165 - 132 = 33$ chai.', 'published');
