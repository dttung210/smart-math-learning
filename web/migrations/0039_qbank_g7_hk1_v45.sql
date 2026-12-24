-- Plan 2 - Stage 2.1 (v45.0): Grade 7 (Toán 7 - KNTT HK1: Chương I..V) Question Bank Expansion
-- Adds 100 verified SGK Toán 7 KNTT questions across CHP_KNTT_7_01..05
-- Distribution per chapter: 2 easy + 6 medium + 12 hard = 20 (total: 10 easy, 30 medium, 60 hard)
-- Balanced correct_opt: 25 A, 25 B, 25 C, 25 D (5 A, 5 B, 5 C, 5 D per chapter)
-- Audited & merged by qbank-verifier from 0039a (60 rows) + 0039b (40 rows)

-- ============================================================================
-- Chương I. SỐ HỮU TỈ (CHP_KNTT_7_01)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g7_v45_c01_01', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_01', 'Chương I. SỐ HỮU TỈ', 'practice', 'easy', 'v45_CHP_KNTT_7_01_easy_01',
 'Trong các cách viết sau, cách viết nào **sai**?',
 '$-2{,}5 \in \mathbb{Z}$', '$-2{,}5 \in \mathbb{Q}$', '$\frac{-6}{3} \in \mathbb{Z}$', '$0 \in \mathbb{Q}$', 'A',
 'Số $-2{,}5 = -\frac{5}{2}$ không phải là số nguyên nên $-2{,}5 \notin \mathbb{Z}$; còn $\frac{-6}{3} = -2 \in \mathbb{Z}$.', 'published'),

('g7_v45_c01_02', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_01', 'Chương I. SỐ HỮU TỈ', 'practice', 'easy', 'v45_CHP_KNTT_7_01_easy_02',
 'Số đối của số hữu tỉ $-\frac{7}{9}$ là:',
 '$-\frac{9}{7}$', '$\frac{7}{9}$', '$\frac{9}{7}$', '$-\frac{7}{9}$', 'B',
 'Hai số hữu tỉ đối nhau có tổng bằng $0$, nên số đối của $-\frac{7}{9}$ là $\frac{7}{9}$.', 'published'),

('g7_v45_c01_03', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_01', 'Chương I. SỐ HỮU TỈ', 'practice', 'medium', 'v45_CHP_KNTT_7_01_medium_01',
 'Tính hợp lí giá trị biểu thức $A = \frac{4}{9} \cdot \left(-\frac{5}{13}\right) + \frac{4}{9} \cdot \left(-\frac{8}{13}\right) + \frac{13}{9}$:',
 '$-1$', '$\frac{17}{9}$', '$1$', '$\frac{5}{9}$', 'C',
 'Đặt thừa số chung: $A = \frac{4}{9} \cdot \left(-\frac{5}{13} - \frac{8}{13}\right) + \frac{13}{9} = \frac{4}{9} \cdot (-1) + \frac{13}{9} = \frac{9}{9} = 1$.', 'published'),

('g7_v45_c01_04', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_01', 'Chương I. SỐ HỮU TỈ', 'practice', 'medium', 'v45_CHP_KNTT_7_01_medium_02',
 'Giá trị của biểu thức $B = (-2)^4 - 2^4 + \left(-\frac{1}{2}\right)^2 \cdot 8$ bằng:',
 '$-30$', '$-2$', '$34$', '$2$', 'D',
 'Ta có $(-2)^4 = 16$, $2^4 = 16$ và $\left(-\frac{1}{2}\right)^2 = \frac{1}{4}$, nên $B = 16 - 16 + \frac{1}{4} \cdot 8 = 2$.', 'published'),

('g7_v45_c01_05', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_01', 'Chương I. SỐ HỮU TỈ', 'practice', 'medium', 'v45_CHP_KNTT_7_01_medium_03',
 'Tìm số hữu tỉ $x$ thỏa mãn $\frac{2}{3} - \frac{5}{6}x = \frac{3}{2}$:',
 '$x = -1$', '$x = 1$', '$x = -\frac{13}{5}$', '$x = \frac{5}{6}$', 'A',
 'Chuyển vế ta được $\frac{5}{6}x = \frac{2}{3} - \frac{3}{2} = -\frac{5}{6} \Rightarrow x = -1$.', 'published'),

('g7_v45_c01_06', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_01', 'Chương I. SỐ HỮU TỈ', 'practice', 'medium', 'v45_CHP_KNTT_7_01_medium_04',
 'Giá trị của biểu thức $\left(\frac{1}{3}\right)^5 \cdot 9^3$ bằng:',
 '$1$', '$3$', '$9$', '$\frac{1}{3}$', 'B',
 'Đưa về cùng cơ số $3$: $\left(\frac{1}{3}\right)^5 \cdot (3^2)^3 = \frac{3^6}{3^5} = 3$.', 'published'),

('g7_v45_c01_07', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_01', 'Chương I. SỐ HỮU TỈ', 'practice', 'medium', 'v45_CHP_KNTT_7_01_medium_05',
 'Một cửa hàng nhập về $120\text{ kg}$ gạo. Ngày thứ nhất bán được $\frac{2}{5}$ số gạo, ngày thứ hai bán được $\frac{3}{8}$ số gạo ban đầu. Hỏi sau hai ngày cửa hàng còn lại bao nhiêu ki-lô-gam gạo?',
 '$24\text{ kg}$', '$30\text{ kg}$', '$27\text{ kg}$', '$36\text{ kg}$', 'C',
 'Phần gạo còn lại chiếm $1 - \frac{2}{5} - \frac{3}{8} = \frac{9}{40}$ lượng gạo ban đầu, tức là $120 \cdot \frac{9}{40} = 27\text{ kg}$.', 'published'),

('g7_v45_c01_08', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_01', 'Chương I. SỐ HỮU TỈ', 'practice', 'medium', 'v45_CHP_KNTT_7_01_medium_06',
 'Sắp xếp các số hữu tỉ $-\frac{5}{6};\; -\frac{3}{4};\; 0;\; \frac{2}{3};\; 0{,}6$ theo thứ tự tăng dần:',
 '$-\frac{3}{4};\; -\frac{5}{6};\; 0;\; 0{,}6;\; \frac{2}{3}$', '$-\frac{5}{6};\; -\frac{3}{4};\; 0;\; \frac{2}{3};\; 0{,}6$', '$-\frac{3}{4};\; -\frac{5}{6};\; 0;\; \frac{2}{3};\; 0{,}6$', '$-\frac{5}{6};\; -\frac{3}{4};\; 0;\; 0{,}6;\; \frac{2}{3}$', 'D',
 'Quy đồng so sánh: $-\frac{5}{6} = -\frac{10}{12} < -\frac{9}{12} = -\frac{3}{4} < 0 < \frac{3}{5} = \frac{9}{15} < \frac{10}{15} = \frac{2}{3}$.', 'published'),

('g7_v45_c01_09', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_01', 'Chương I. SỐ HỮU TỈ', 'practice', 'hard', 'v45_CHP_KNTT_7_01_hard_01',
 'Tổng tất cả các số hữu tỉ $x$ thỏa mãn $\left(x - \frac{1}{2}\right)^2 = \frac{9}{16}$ bằng:',
 '$1$', '$\frac{5}{4}$', '$\frac{1}{2}$', '$-\frac{1}{4}$', 'A',
 'Do số mũ chẵn nên $x - \frac{1}{2} = \frac{3}{4} \Rightarrow x = \frac{5}{4}$ hoặc $x - \frac{1}{2} = -\frac{3}{4} \Rightarrow x = -\frac{1}{4}$. Tổng hai nghiệm là $\frac{5}{4} + \left(-\frac{1}{4}\right) = 1$.', 'published'),

('g7_v45_c01_10', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_01', 'Chương I. SỐ HỮU TỈ', 'practice', 'hard', 'v45_CHP_KNTT_7_01_hard_02',
 'Giá trị của biểu thức $M = \frac{4^5 \cdot 9^4 - 2 \cdot 6^9}{2^{10} \cdot 3^8 + 6^8 \cdot 20}$ bằng:',
 '$\frac{1}{3}$', '$-\frac{1}{3}$', '$-\frac{2}{3}$', '$-\frac{1}{6}$', 'B',
 'Đưa về cơ số $2$ và $3$: tử số là $2^{10} \cdot 3^8(1 - 3) = -2 \cdot 2^{10} \cdot 3^8$, mẫu số là $2^{10} \cdot 3^8(1 + 5) = 6 \cdot 2^{10} \cdot 3^8$, nên $M = -\frac{2}{6} = -\frac{1}{3}$.', 'published'),

('g7_v45_c01_11', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_01', 'Chương I. SỐ HỮU TỈ', 'practice', 'hard', 'v45_CHP_KNTT_7_01_hard_03',
 'So sánh hai số hữu tỉ $A = \left(\frac{1}{16}\right)^{10}$ và $B = \left(\frac{1}{8}\right)^{13}$. Khẳng định nào đúng?',
 '$A > B$', '$A = B$', '$A < B$', '$A = 2B$', 'C',
 'Ta có $A = \left(\frac{1}{2}\right)^{40}$ và $B = \left(\frac{1}{2}\right)^{39}$. Vì $0 < \frac{1}{2} < 1$ và $40 > 39$ nên $A < B$.', 'published'),

('g7_v45_c01_12', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_01', 'Chương I. SỐ HỮU TỈ', 'practice', 'hard', 'v45_CHP_KNTT_7_01_hard_04',
 'Tìm số hữu tỉ $x$ thỏa mãn $\left(3x + \frac{1}{2}\right)^3 = -\frac{1}{27}$:',
 '$x = -\frac{1}{18}$', '$x = \frac{5}{18}$', '$x = -\frac{5}{6}$', '$x = -\frac{5}{18}$', 'D',
 'Vì $-\frac{1}{27} = \left(-\frac{1}{3}\right)^3$ nên $3x + \frac{1}{2} = -\frac{1}{3} \Rightarrow 3x = -\frac{5}{6} \Rightarrow x = -\frac{5}{18}$.', 'published'),

('g7_v45_c01_13', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_01', 'Chương I. SỐ HỮU TỈ', 'practice', 'hard', 'v45_CHP_KNTT_7_01_hard_05',
 'Giá trị của tổng $S = \frac{2}{1 \cdot 3} + \frac{2}{3 \cdot 5} + \frac{2}{5 \cdot 7} + \dots + \frac{2}{19 \cdot 21}$ bằng:',
 '$\frac{20}{21}$', '$\frac{10}{21}$', '$\frac{19}{21}$', '$\frac{22}{21}$', 'A',
 'Áp dụng $\frac{2}{k(k+2)} = \frac{1}{k} - \frac{1}{k+2}$, ta có $S = 1 - \frac{1}{3} + \frac{1}{3} - \frac{1}{5} + \dots + \frac{1}{19} - \frac{1}{21} = 1 - \frac{1}{21} = \frac{20}{21}$.', 'published'),

('g7_v45_c01_14', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_01', 'Chương I. SỐ HỮU TỈ', 'practice', 'hard', 'v45_CHP_KNTT_7_01_hard_06',
 'Tìm số tự nhiên $x$ thỏa mãn $2^{x + 3} - 2^x = 112$:',
 '$x = 3$', '$x = 4$', '$x = 5$', '$x = 2$', 'B',
 'Đặt $2^x$ làm thừa số chung: $2^x \cdot (2^3 - 1) = 112 \Rightarrow 7 \cdot 2^x = 112 \Rightarrow 2^x = 16 = 2^4 \Rightarrow x = 4$.', 'published'),

('g7_v45_c01_15', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_01', 'Chương I. SỐ HỮU TỈ', 'practice', 'hard', 'v45_CHP_KNTT_7_01_hard_07',
 'Một cửa hàng điện máy nhập một chiếc quạt với giá $600\,000\text{ đồng}$ và định giá bán tăng thêm $\frac{1}{4}$ so với giá nhập. Trong tuần lễ khai trương, cửa hàng giảm $\frac{1}{10}$ trên giá bán đó. Hỏi sau khi giảm giá, cửa hàng còn lãi bao nhiêu tiền trên mỗi chiếc quạt?',
 '$90\,000\text{ đồng}$', '$60\,000\text{ đồng}$', '$75\,000\text{ đồng}$', '$85\,000\text{ đồng}$', 'C',
 'Giá bán ban đầu là $600\,000 \cdot \frac{5}{4} = 750\,000\text{ đồng}$. Sau giảm giá còn $750\,000 \cdot \frac{9}{10} = 675\,000\text{ đồng}$, nên lãi $675\,000 - 600\,000 = 75\,000\text{ đồng}$.', 'published'),

('g7_v45_c01_16', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_01', 'Chương I. SỐ HỮU TỈ', 'practice', 'hard', 'v45_CHP_KNTT_7_01_hard_08',
 'Giá trị của biểu thức $P = \left(\frac{3}{4} - \frac{5}{6}\right)^2 : \frac{1}{36} - \left(-\frac{1}{2}\right)^3 \cdot 16$ bằng:',
 '$-\frac{7}{4}$', '$\frac{7}{4}$', '$\frac{5}{4}$', '$\frac{9}{4}$', 'D',
 'Ta có $\left(-\frac{1}{12}\right)^2 : \frac{1}{36} = \frac{1}{144} \cdot 36 = \frac{1}{4}$ và $-\left(-\frac{1}{8}\right) \cdot 16 = 2$, nên $P = \frac{1}{4} + 2 = \frac{9}{4}$.', 'published'),

('g7_v45_c01_17', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_01', 'Chương I. SỐ HỮU TỈ', 'practice', 'hard', 'v45_CHP_KNTT_7_01_hard_09',
 'Có bao nhiêu số hữu tỉ $x$ thỏa mãn $\left(x^2 + \frac{1}{4}\right)\left(2x - \frac{3}{5}\right)\left(x + \frac{2}{3}\right) = 0$?',
 '$2$', '$3$', '$4$', '$1$', 'A',
 'Vì $x^2 + \frac{1}{4} \ge \frac{1}{4} > 0$ với mọi $x \in \mathbb{Q}$ nên chỉ có hai nghiệm là $x = \frac{3}{10}$ và $x = -\frac{2}{3}$.', 'published'),

('g7_v45_c01_18', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_01', 'Chương I. SỐ HỮU TỈ', 'practice', 'hard', 'v45_CHP_KNTT_7_01_hard_10',
 'Một bể nước trống có hai vòi chảy vào và một vòi tháo ra. Vòi thứ nhất chảy một mình đầy bể trong $4$ giờ, vòi thứ hai chảy một mình đầy bể trong $6$ giờ, vòi thứ ba tháo một mình cạn bể đầy trong $12$ giờ. Nếu mở cả ba vòi cùng lúc thì sau bao lâu đầy bể?',
 '$2$ giờ', '$3$ giờ', '$4$ giờ', '$2{,}5$ giờ', 'B',
 'Trong $1$ giờ, lượng nước chảy vào bể tăng thêm $\frac{1}{4} + \frac{1}{6} - \frac{1}{12} = \frac{4}{12} = \frac{1}{3}$ bể, nên bể đầy sau $1 : \frac{1}{3} = 3$ giờ.', 'published'),

('g7_v45_c01_19', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_01', 'Chương I. SỐ HỮU TỈ', 'practice', 'hard', 'v45_CHP_KNTT_7_01_hard_11',
 'Có bao nhiêu số nguyên $x$ thỏa mãn $-\frac{15}{4} < x \le \frac{11}{3}$?',
 '$6$', '$8$', '$7$', '$5$', 'C',
 'Vì $-\frac{15}{4} = -3{,}75$ và $\frac{11}{3} = 3\frac{2}{3}$ nên $x \in \{-3;\; -2;\; -1;\; 0;\; 1;\; 2;\; 3\}$, gồm $7$ số nguyên.', 'published'),

('g7_v45_c01_20', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_01', 'Chương I. SỐ HỮU TỈ', 'practice', 'hard', 'v45_CHP_KNTT_7_01_hard_12',
 'Tìm số hữu tỉ $x$ thỏa mãn $\frac{x - 10}{30} + \frac{x - 14}{43} + \frac{x - 5}{95} + \frac{x - 148}{8} = 0$:',
 '$x = 95$', '$x = 148$', '$x = 0$', '$x = 100$', 'D',
 'Tách hằng số $(-3 - 2 - 1 + 6 = 0)$ để tạo tử chung $x - 100$: $(x - 100)\left(\frac{1}{30} + \frac{1}{43} + \frac{1}{95} + \frac{1}{8}\right) = 0 \Rightarrow x = 100$.', 'published');

-- ============================================================================
-- Chương II. SỐ THỰC (CHP_KNTT_7_02)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g7_v45_c02_01', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_02', 'Chương II. SỐ THỰC', 'practice', 'easy', 'v45_CHP_KNTT_7_02_easy_01',
 'Trong các số sau đây, số nào là **số vô tỉ**?',
 '$\sqrt{7}$', '$\sqrt{9}$', '$0{,}(25)$', '$-\frac{11}{4}$', 'A',
 'Vì $7$ không phải là số chính phương nên $\sqrt{7}$ là số thập phân vô hạn không tuần hoàn (số vô tỉ); các số còn lại đều là số hữu tỉ ($\sqrt{9} = 3$).', 'published'),

('g7_v45_c02_02', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_02', 'Chương II. SỐ THỰC', 'practice', 'easy', 'v45_CHP_KNTT_7_02_easy_02',
 'Căn bậc hai số học của $81$ là:',
 '$-9$', '$9$', '$9$ và $-9$', '$81^2$', 'B',
 'Căn bậc hai số học của số $a \ge 0$ là số không âm $x$ sao cho $x^2 = a$. Vì $9 \ge 0$ và $9^2 = 81$ nên $\sqrt{81} = 9$.', 'published'),

('g7_v45_c02_03', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_02', 'Chương II. SỐ THỰC', 'practice', 'medium', 'v45_CHP_KNTT_7_02_medium_01',
 'Làm tròn số $48\,372$ với độ chính xác $d = 50$ ta được kết quả là:',
 '$48\,370$', '$48\,300$', '$48\,400$', '$48\,000$', 'C',
 'Độ chính xác $d = 50$ tương ứng làm tròn đến hàng trăm. Chữ số hàng chục là $7 \ge 5$ nên $48\,372 \approx 48\,400$.', 'published'),

('g7_v45_c02_04', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_02', 'Chương II. SỐ THỰC', 'practice', 'medium', 'v45_CHP_KNTT_7_02_medium_02',
 'Phân số nào sau đây viết được dưới dạng **số thập phân hữu hạn**?',
 '$\frac{7}{12}$', '$\frac{5}{14}$', '$\frac{11}{30}$', '$\frac{9}{24}$', 'D',
 'Rút gọn $\frac{9}{24} = \frac{3}{8}$ có mẫu $8 = 2^3$ chỉ chứa ước nguyên tố $2$ nên viết được thành số thập phân hữu hạn ($0{,}375$); ba phân số còn lại ở dạng tối giản đều có mẫu chứa ước nguyên tố $3$ hoặc $7$.', 'published'),

('g7_v45_c02_05', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_02', 'Chương II. SỐ THỰC', 'practice', 'medium', 'v45_CHP_KNTT_7_02_medium_03',
 'Giá trị của biểu thức $A = |-3{,}5| + |2{,}1 - 4{,}6| - |-1|$ bằng:',
 '$5$', '$0$', '$7$', '$-5$', 'A',
 'Ta có $|-3{,}5| = 3{,}5$, $|2{,}1 - 4{,}6| = |-2{,}5| = 2{,}5$ và $|-1| = 1$, nên $A = 3{,}5 + 2{,}5 - 1 = 5$.', 'published'),

('g7_v45_c02_06', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_02', 'Chương II. SỐ THỰC', 'practice', 'medium', 'v45_CHP_KNTT_7_02_medium_04',
 'Một mảnh vườn hình vuông có diện tích $225\text{ m}^2$. Người ta chừa một lối đi rộng $2\text{ m}$ ở cổng và rào kín phần chu vi còn lại. Chiều dài hàng rào cần làm là:',
 '$60\text{ m}$', '$58\text{ m}$', '$56\text{ m}$', '$13\text{ m}$', 'B',
 'Cạnh mảnh vườn là $\sqrt{225} = 15\text{ m}$, chu vi là $4 \cdot 15 = 60\text{ m}$. Chiều dài hàng rào là $60 - 2 = 58\text{ m}$.', 'published'),

('g7_v45_c02_07', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_02', 'Chương II. SỐ THỰC', 'practice', 'medium', 'v45_CHP_KNTT_7_02_medium_05',
 'Trong các khẳng định sau, khẳng định nào **đúng**?',
 '$\sqrt{20} < 4$', '$-\sqrt{12} < -4$', '$5 < \sqrt{29} < 6$', '$\sqrt{9 + 16} = \sqrt{9} + \sqrt{16}$', 'C',
 'Vì $25 < 29 < 36$ nên $\sqrt{25} < \sqrt{29} < \sqrt{36}$, tức là $5 < \sqrt{29} < 6$.', 'published'),

('g7_v45_c02_08', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_02', 'Chương II. SỐ THỰC', 'practice', 'medium', 'v45_CHP_KNTT_7_02_medium_06',
 'Làm tròn số $\pi \approx 3{,}1415926\dots$ với độ chính xác $d = 0{,}005$ ta được:',
 '$3{,}142$', '$3{,}1416$', '$3{,}1$', '$3{,}14$', 'D',
 'Độ chính xác $d = 0{,}005$ tương ứng làm tròn đến hàng phần trăm. Chữ số hàng phần nghìn là $1 < 5$ nên $\pi \approx 3{,}14$.', 'published'),

('g7_v45_c02_09', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_02', 'Chương II. SỐ THỰC', 'practice', 'hard', 'v45_CHP_KNTT_7_02_hard_01',
 'Giá trị của biểu thức $B = 2\sqrt{0{,}25} - \sqrt{\frac{49}{4}} + \left|-\frac{5}{2}\right|$ bằng:',
 '$0$', '$2$', '$-5$', '$1$', 'A',
 'Ta có $\sqrt{0{,}25} = 0{,}5$, $\sqrt{\frac{49}{4}} = \frac{7}{2}$ và $\left|-\frac{5}{2}\right| = \frac{5}{2}$, suy ra $B = 2 \cdot 0{,}5 - \frac{7}{2} + \frac{5}{2} = 1 - 1 = 0$.', 'published'),

('g7_v45_c02_10', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_02', 'Chương II. SỐ THỰC', 'practice', 'hard', 'v45_CHP_KNTT_7_02_hard_02',
 'Tích tất cả các giá trị thực của $x$ thỏa mãn $|2x - 3| = 7$ bằng:',
 '$10$', '$-10$', '$3$', '$-5$', 'B',
 'Ta có $2x - 3 = 7 \Rightarrow x = 5$ hoặc $2x - 3 = -7 \Rightarrow x = -2$. Tích hai nghiệm là $5 \cdot (-2) = -10$.', 'published'),

('g7_v45_c02_11', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_02', 'Chương II. SỐ THỰC', 'practice', 'hard', 'v45_CHP_KNTT_7_02_hard_03',
 'Có bao nhiêu số thực $x$ thỏa mãn $\left|3x + \frac{1}{2}\right| + 4 = 2$?',
 '$2$', '$1$', '$0$', '$3$', 'C',
 'Chuyển vế ta được $\left|3x + \frac{1}{2}\right| = -2$. Vì giá trị tuyệt đối luôn không âm nên không có giá trị $x$ nào thỏa mãn.', 'published'),

('g7_v45_c02_12', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_02', 'Chương II. SỐ THỰC', 'practice', 'hard', 'v45_CHP_KNTT_7_02_hard_04',
 'Giá trị lớn nhất của biểu thức $C = 12 - 3|x + 4|$ trên tập số thực $\mathbb{R}$ là:',
 '$12$ đạt được khi $x = 4$', '$9$ đạt được khi $x = -4$', '$12$ đạt được khi $x = 0$', '$12$ đạt được khi $x = -4$', 'D',
 'Vì $|x + 4| \ge 0$ với mọi $x \in \mathbb{R}$ nên $C = 12 - 3|x + 4| \le 12$. Dấu bằng xảy ra khi $x + 4 = 0 \Leftrightarrow x = -4$.', 'published'),

('g7_v45_c02_13', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_02', 'Chương II. SỐ THỰC', 'practice', 'hard', 'v45_CHP_KNTT_7_02_hard_05',
 'Giá trị của tổng $0{,}(4) + 0{,}(5) + 0{,}(18)$ viết dưới dạng phân số tối giản là:',
 '$\frac{13}{11}$', '$\frac{11}{9}$', '$\frac{12}{11}$', '$\frac{109}{99}$', 'A',
 'Đổi sang phân số: $0{,}(4) = \frac{4}{9}$, $0{,}(5) = \frac{5}{9}$, $0{,}(18) = \frac{18}{99} = \frac{2}{11}$. Tổng bằng $\frac{4}{9} + \frac{5}{9} + \frac{2}{11} = 1 + \frac{2}{11} = \frac{13}{11}$.', 'published'),

('g7_v45_c02_14', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_02', 'Chương II. SỐ THỰC', 'practice', 'hard', 'v45_CHP_KNTT_7_02_hard_06',
 'Tìm số thực $x$ thỏa mãn $3\sqrt{x} - 5 = 7$:',
 '$x = 4$', '$x = 16$', '$x = 8$', '$x = 2$', 'B',
 'Điều kiện $x \ge 0$. Ta có $3\sqrt{x} = 12 \Rightarrow \sqrt{x} = 4 \Rightarrow x = 4^2 = 16$.', 'published'),

('g7_v45_c02_15', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_02', 'Chương II. SỐ THỰC', 'practice', 'hard', 'v45_CHP_KNTT_7_02_hard_07',
 'Một màn hình điện tử hình vuông có diện tích $900\text{ cm}^2$. Nếu tăng mỗi cạnh của màn hình thêm $5\text{ cm}$ thì diện tích màn hình mới là:',
 '$925\text{ cm}^2$', '$1050\text{ cm}^2$', '$1225\text{ cm}^2$', '$1200\text{ cm}^2$', 'C',
 'Cạnh ban đầu là $\sqrt{900} = 30\text{ cm}$, cạnh mới là $30 + 5 = 35\text{ cm}$, nên diện tích mới là $35^2 = 1225\text{ cm}^2$.', 'published'),

('g7_v45_c02_16', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_02', 'Chương II. SỐ THỰC', 'practice', 'hard', 'v45_CHP_KNTT_7_02_hard_08',
 'Giá trị nhỏ nhất của biểu thức $D = \left|x - \frac{1}{3}\right| + \left|y + \frac{2}{3}\right| - 5$ với $x, y \in \mathbb{R}$ bằng:',
 '$5$', '$0$', '$-4$', '$-5$', 'D',
 'Vì $\left|x - \frac{1}{3}\right| \ge 0$ và $\left|y + \frac{2}{3}\right| \ge 0$ nên $D \ge -5$. Dấu bằng xảy ra khi $x = \frac{1}{3}$ và $y = -\frac{2}{3}$.', 'published'),

('g7_v45_c02_17', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_02', 'Chương II. SỐ THỰC', 'practice', 'hard', 'v45_CHP_KNTT_7_02_hard_09',
 'Tìm tất cả các số thực $x$ thỏa mãn $\frac{5}{2} - \left|x + \frac{1}{2}\right| = 1$:',
 '$x = 1$ hoặc $x = -2$', '$x = -1$ hoặc $x = 2$', '$x = 1$', '$x = 2$ hoặc $x = -2$', 'A',
 'Ta có $\left|x + \frac{1}{2}\right| = \frac{5}{2} - 1 = \frac{3}{2}$, suy ra $x + \frac{1}{2} = \frac{3}{2} \Rightarrow x = 1$ hoặc $x + \frac{1}{2} = -\frac{3}{2} \Rightarrow x = -2$.', 'published'),

('g7_v45_c02_18', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_02', 'Chương II. SỐ THỰC', 'practice', 'hard', 'v45_CHP_KNTT_7_02_hard_10',
 'Có bao nhiêu số nguyên dương $n$ thỏa mãn $2 < \sqrt{n} < 4$?',
 '$10$', '$11$', '$12$', '$13$', 'B',
 'Ta có $\sqrt{4} < \sqrt{n} < \sqrt{16} \Leftrightarrow 4 < n < 16$, nên $n \in \{5;\; 6;\; \dots;\; 15\}$, gồm $15 - 5 + 1 = 11$ số.', 'published'),

('g7_v45_c02_19', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_02', 'Chương II. SỐ THỰC', 'practice', 'hard', 'v45_CHP_KNTT_7_02_hard_11',
 'Một chuyến hàng nặng $2\,748\text{ kg}$. Nếu làm tròn khối lượng chuyến hàng với độ chính xác $d = 500$ (đơn vị $\text{kg}$) thì kết quả thu được là:',
 '$2\,700\text{ kg}$', '$2\,750\text{ kg}$', '$3\,000\text{ kg}$', '$2\,500\text{ kg}$', 'C',
 'Độ chính xác $d = 500$ tương ứng làm tròn đến hàng nghìn. Chữ số hàng trăm là $7 \ge 5$ nên $2\,748 \approx 3\,000\text{ kg}$.', 'published'),

('g7_v45_c02_20', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_02', 'Chương II. SỐ THỰC', 'practice', 'hard', 'v45_CHP_KNTT_7_02_hard_12',
 'Giá trị của biểu thức $E = \sqrt{1^3 + 2^3 + 3^3 + 4^3} - \sqrt{64}$ bằng:',
 '$6$', '$4$', '$3$', '$2$', 'D',
 'Ta có $1^3 + 2^3 + 3^3 + 4^3 = 1 + 8 + 27 + 64 = 100$, suy ra $E = \sqrt{100} - \sqrt{64} = 10 - 8 = 2$.', 'published');

-- ============================================================================
-- Chương III. GÓC VÀ ĐƯỜNG THẲNG SONG SONG (CHP_KNTT_7_03)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g7_v45_c03_01', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_03', 'Chương III. GÓC VÀ ĐƯỜNG THẲNG SONG SONG', 'practice', 'easy', 'v45_CHP_KNTT_7_03_easy_01',
 'Hai đường thẳng $xx''$ và $yy''$ cắt nhau tại $O$. Biết $\widehat{xOy} = 52^\circ$, số đo góc đối đỉnh $\widehat{x''Oy''}$ bằng:',
 '$52^\circ$', '$128^\circ$', '$38^\circ$', '$104^\circ$', 'A',
 'Hai góc đối đỉnh thì bằng nhau nên $\widehat{x''Oy''} = \widehat{xOy} = 52^\circ$.', 'published'),

('g7_v45_c03_02', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_03', 'Chương III. GÓC VÀ ĐƯỜNG THẲNG SONG SONG', 'practice', 'easy', 'v45_CHP_KNTT_7_03_easy_02',
 'Theo tiên đề Euclid về đường thẳng song song, qua một điểm $M$ nằm ngoài đường thẳng $a$ có:',
 'vô số đường thẳng song song với $a$', 'chỉ có một đường thẳng song song với $a$', 'hai đường thẳng song song với $a$', 'không có đường thẳng nào song song với $a$', 'B',
 'Tiên đề Euclid khẳng định: Qua một điểm ở ngoài một đường thẳng, chỉ có một đường thẳng song song với đường thẳng đó.', 'published'),

('g7_v45_c03_03', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_03', 'Chương III. GÓC VÀ ĐƯỜNG THẲNG SONG SONG', 'practice', 'medium', 'v45_CHP_KNTT_7_03_medium_01',
 'Cho hai góc kề bù $\widehat{xOy}$ và $\widehat{yOz}$. Biết $\widehat{xOy} = 68^\circ$, số đo góc $\widehat{yOz}$ bằng:',
 '$22^\circ$', '$68^\circ$', '$112^\circ$', '$122^\circ$', 'C',
 'Vì hai góc kề bù có tổng bằng $180^\circ$ nên $\widehat{yOz} = 180^\circ - 68^\circ = 112^\circ$.', 'published'),

('g7_v45_c03_04', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_03', 'Chương III. GÓC VÀ ĐƯỜNG THẲNG SONG SONG', 'practice', 'medium', 'v45_CHP_KNTT_7_03_medium_02',
 'Cho tia $Oz$ là tia phân giác của góc $\widehat{xOy}$. Biết $\widehat{xOz} = 37^\circ$, số đo góc $\widehat{xOy}$ là:',
 '$18{,}5^\circ$', '$53^\circ$', '$143^\circ$', '$74^\circ$', 'D',
 'Vì $Oz$ là tia phân giác của $\widehat{xOy}$ nên $\widehat{xOy} = 2\widehat{xOz} = 2 \cdot 37^\circ = 74^\circ$.', 'published'),

('g7_v45_c03_05', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_03', 'Chương III. GÓC VÀ ĐƯỜNG THẲNG SONG SONG', 'practice', 'medium', 'v45_CHP_KNTT_7_03_medium_03',
 'Đường thẳng $c$ cắt hai đường thẳng $a$ và $b$ tạo thành một cặp góc so le trong đều bằng $65^\circ$. Khi đó:',
 '$a \parallel b$', '$a \perp b$', '$a$ cắt $b$', '$a \parallel c$', 'A',
 'Theo dấu hiệu nhận biết hai đường thẳng song song, có một cặp góc so le trong bằng nhau thì $a \parallel b$.', 'published'),

('g7_v45_c03_06', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_03', 'Chương III. GÓC VÀ ĐƯỜNG THẲNG SONG SONG', 'practice', 'medium', 'v45_CHP_KNTT_7_03_medium_04',
 'Xét định lí: "Nếu một đường thẳng vuông góc với một trong hai đường thẳng song song thì nó cũng vuông góc với đường thẳng kia." Phần **kết luận** của định lí là:',
 'Một đường thẳng vuông góc với một trong hai đường thẳng song song', 'Đường thẳng đó cũng vuông góc với đường thẳng kia', 'Hai đường thẳng song song với nhau', 'Hai đường thẳng cùng vuông góc với đường thẳng thứ ba', 'B',
 'Trong định lí dạng "Nếu $A$ thì $B$", phần sau từ "thì" là kết luận: đường thẳng đó cũng vuông góc với đường thẳng kia.', 'published'),

('g7_v45_c03_07', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_03', 'Chương III. GÓC VÀ ĐƯỜNG THẲNG SONG SONG', 'practice', 'medium', 'v45_CHP_KNTT_7_03_medium_05',
 'Khẳng định nào sau đây là **sai**?',
 'Hai góc đối đỉnh thì bằng nhau', 'Hai góc kề bù có tổng số đo bằng $180^\circ$', 'Hai góc bằng nhau thì đối đỉnh', 'Hai đường thẳng phân biệt cùng song song với đường thẳng thứ ba thì song song với nhau', 'C',
 'Hai góc bằng nhau chưa chắc đối đỉnh (ví dụ hai góc tạo bởi tia phân giác của một góc bằng nhau nhưng không đối đỉnh).', 'published'),

('g7_v45_c03_08', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_03', 'Chương III. GÓC VÀ ĐƯỜNG THẲNG SONG SONG', 'practice', 'medium', 'v45_CHP_KNTT_7_03_medium_06',
 'Đường thẳng $c$ cắt hai đường thẳng song song $a$ và $b$ tại $A$ và $B$. Biết một góc nhọn tạo thành tại $A$ bằng $42^\circ$, số đo của góc tù tạo thành tại $B$ là:',
 '$42^\circ$', '$48^\circ$', '$128^\circ$', '$138^\circ$', 'D',
 'Do $a \parallel b$, góc nhọn tại $B$ bằng $42^\circ$ (đồng vị), nên góc tù kề bù với nó tại $B$ bằng $180^\circ - 42^\circ = 138^\circ$.', 'published'),

('g7_v45_c03_09', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_03', 'Chương III. GÓC VÀ ĐƯỜNG THẲNG SONG SONG', 'practice', 'hard', 'v45_CHP_KNTT_7_03_hard_01',
 'Cho hai góc kề bù $\widehat{AOB}$ và $\widehat{BOC}$ sao cho $\widehat{AOB} - \widehat{BOC} = 40^\circ$. Gọi $Om$ là tia phân giác của góc $\widehat{AOB}$. Số đo góc $\widehat{mOC}$ bằng:',
 '$125^\circ$', '$110^\circ$', '$135^\circ$', '$55^\circ$', 'A',
 'Từ $\widehat{AOB} + \widehat{BOC} = 180^\circ$ và $\widehat{AOB} - \widehat{BOC} = 40^\circ$, ta được $\widehat{AOB} = 110^\circ$, $\widehat{BOC} = 70^\circ$. Khi đó $\widehat{mOB} = 55^\circ$, suy ra $\widehat{mOC} = 55^\circ + 70^\circ = 125^\circ$.', 'published'),

('g7_v45_c03_10', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_03', 'Chương III. GÓC VÀ ĐƯỜNG THẲNG SONG SONG', 'practice', 'hard', 'v45_CHP_KNTT_7_03_hard_02',
 'Cho hai đường thẳng song song $xx'' \parallel yy''$. Lấy $A \in xx''$, $C \in yy''$ và điểm $B$ nằm giữa hai đường thẳng đó sao cho $\widehat{xAB} = 44^\circ$ và $\widehat{ABC} = 95^\circ$ (hai tia $Ax, Cy$ nằm cùng phía đối với đường gấp khúc $ABC$). Số đo góc $\widehat{yCB}$ bằng:',
 '$49^\circ$', '$51^\circ$', '$44^\circ$', '$139^\circ$', 'B',
 'Kẻ tia $Bz \parallel Ax \parallel Cy$ nằm trong góc $\widehat{ABC}$. Theo cặp góc so le trong, $\widehat{ABz} = 44^\circ$, nên $\widehat{CBz} = 95^\circ - 44^\circ = 51^\circ$, suy ra $\widehat{yCB} = \widehat{CBz} = 51^\circ$.', 'published'),

('g7_v45_c03_11', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_03', 'Chương III. GÓC VÀ ĐƯỜNG THẲNG SONG SONG', 'practice', 'hard', 'v45_CHP_KNTT_7_03_hard_03',
 'Cho hai đường thẳng song song $a \parallel b$. Lấy $A \in a$, $C \in b$ và điểm $B$ nằm giữa $a$ và $b$ sao cho đường gấp khúc $ABC$ tạo với hai tia cùng chiều $Ax$ (trên $a$) và $Cy$ (trên $b$) các góc $\widehat{xAB} = 135^\circ$, $\widehat{ABC} = 85^\circ$ (tia $Ax, Cy$ nằm về phía trong góc $\widehat{ABC}$). Số đo góc $\widehat{yCB}$ bằng:',
 '$130^\circ$', '$40^\circ$', '$140^\circ$', '$145^\circ$', 'C',
 'Kẻ tia $Bz \parallel Ax \parallel Cy$ nằm trong góc $\widehat{ABC}$. Theo hai góc trong cùng phía, $\widehat{ABz} = 180^\circ - 135^\circ = 45^\circ \Rightarrow \widehat{CBz} = 85^\circ - 45^\circ = 40^\circ$, suy ra $\widehat{yCB} = 180^\circ - 40^\circ = 140^\circ$.', 'published'),

('g7_v45_c03_12', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_03', 'Chương III. GÓC VÀ ĐƯỜNG THẲNG SONG SONG', 'practice', 'hard', 'v45_CHP_KNTT_7_03_hard_04',
 'Đường thẳng $c$ cắt hai đường thẳng song song $a$ và $b$ tạo thành cặp góc trong cùng phía có số đo là $(4x - 10)^\circ$ và $(2x + 10)^\circ$. Số đo góc nhỏ hơn trong hai góc đó là:',
 '$30^\circ$', '$110^\circ$', '$80^\circ$', '$70^\circ$', 'D',
 'Hai góc trong cùng phía bù nhau nên $(4x - 10) + (2x + 10) = 180 \Rightarrow 6x = 180 \Rightarrow x = 30$. Hai góc là $110^\circ$ và $70^\circ$, góc nhỏ hơn là $70^\circ$.', 'published'),

('g7_v45_c03_13', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_03', 'Chương III. GÓC VÀ ĐƯỜNG THẲNG SONG SONG', 'practice', 'hard', 'v45_CHP_KNTT_7_03_hard_05',
 'Hai đường thẳng $xx''$ và $yy''$ cắt nhau tại $O$ tạo thành $\widehat{xOy} = 76^\circ$. Gọi $Om$ là tia phân giác của $\widehat{xOy}$ và $On$ là tia phân giác của góc đối đỉnh $\widehat{x''Oy''}$. Số đo góc $\widehat{mOn}$ bằng:',
 '$180^\circ$', '$76^\circ$', '$90^\circ$', '$142^\circ$', 'A',
 'Ta có $\widehat{mOy} = \widehat{x''On} = 76^\circ : 2 = 38^\circ$ và $\widehat{yOx''} = 180^\circ - 76^\circ = 104^\circ$, nên $\widehat{mOn} = 38^\circ + 104^\circ + 38^\circ = 180^\circ$ ($Om, On$ đối nhau).', 'published'),

('g7_v45_c03_14', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_03', 'Chương III. GÓC VÀ ĐƯỜNG THẲNG SONG SONG', 'practice', 'hard', 'v45_CHP_KNTT_7_03_hard_06',
 'Đường thẳng $c$ cắt hai đường thẳng song song $a$ và $b$ tại $A$ và $B$. Vẽ hai tia phân giác $Am$ và $Bn$ của một cặp góc đồng vị tại $A$ và $B$. Khẳng định nào sau đây đúng?',
 '$Am \perp Bn$', '$Am \parallel Bn$', '$Am$ cắt $Bn$ tạo góc $45^\circ$', 'Không đủ dữ kiện để kết luận', 'B',
 'Vì hai góc đồng vị bằng nhau nên hai nửa góc tạo bởi $Am, Bn$ với đường thẳng $c$ (cũng ở vị trí đồng vị) bằng nhau, suy ra $Am \parallel Bn$.', 'published'),

('g7_v45_c03_15', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_03', 'Chương III. GÓC VÀ ĐƯỜNG THẲNG SONG SONG', 'practice', 'hard', 'v45_CHP_KNTT_7_03_hard_07',
 'Một đường ống dẫn nước gồm $3$ đoạn nối tiếp $AB, BC, CD$ sao cho $AB \parallel CD$ (hai tia $BA$ và $CD$ nằm cùng phía đối với $BC$) và $\widehat{ABC} = 124^\circ$. Tại $C$, người thợ gắn một thanh giằng $Cm$ là tia phân giác của góc $\widehat{BCD}$. Số đo góc $\widehat{BCm}$ bằng:',
 '$56^\circ$', '$62^\circ$', '$28^\circ$', '$34^\circ$', 'C',
 'Do $AB \parallel CD$, hai góc trong cùng phía $\widehat{ABC}$ và $\widehat{BCD}$ bù nhau nên $\widehat{BCD} = 180^\circ - 124^\circ = 56^\circ$. Vì $Cm$ là phân giác nên $\widehat{BCm} = 56^\circ : 2 = 28^\circ$.', 'published'),

('g7_v45_c03_16', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_03', 'Chương III. GÓC VÀ ĐƯỜNG THẲNG SONG SONG', 'practice', 'hard', 'v45_CHP_KNTT_7_03_hard_08',
 'Cho hai đường thẳng song song $a \parallel b$. Một đường thẳng $d$ cắt $a$ tại $D$ và cắt $b$ tại $C$ tạo với $a$ góc nhọn bằng $54^\circ$. Vẽ tia phân giác của góc tù tạo bởi $d$ và $b$ tại $C$. Góc tạo bởi tia phân giác đó với đường thẳng $b$ bằng:',
 '$27^\circ$', '$54^\circ$', '$126^\circ$', '$63^\circ$', 'D',
 'Do $a \parallel b$, góc nhọn tại $C$ bằng $54^\circ$ (so le trong), nên góc tù kề bù tại $C$ là $180^\circ - 54^\circ = 126^\circ$. Tia phân giác chia góc tù thành hai góc bằng $126^\circ : 2 = 63^\circ$.', 'published'),

('g7_v45_c03_17', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_03', 'Chương III. GÓC VÀ ĐƯỜNG THẲNG SONG SONG', 'practice', 'hard', 'v45_CHP_KNTT_7_03_hard_09',
 'Trên cùng một nửa mặt phẳng bờ chứa tia $Ox$, vẽ hai tia $Oy$ và $Oz$ sao cho $\widehat{xOy} = 48^\circ$ và $\widehat{xOz} = 124^\circ$. Gọi $Om, On$ lần lượt là tia phân giác của $\widehat{xOy}$ và $\widehat{yOz}$. Số đo góc $\widehat{mOn}$ bằng:',
 '$62^\circ$', '$38^\circ$', '$76^\circ$', '$86^\circ$', 'A',
 'Ta có $\widehat{yOz} = 124^\circ - 48^\circ = 76^\circ$. Do đó $\widehat{mOy} = 24^\circ$, $\widehat{yOn} = 38^\circ$, suy ra $\widehat{mOn} = 24^\circ + 38^\circ = 62^\circ$.', 'published'),

('g7_v45_c03_18', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_03', 'Chương III. GÓC VÀ ĐƯỜNG THẲNG SONG SONG', 'practice', 'hard', 'v45_CHP_KNTT_7_03_hard_10',
 'Đường thẳng $c$ cắt hai đường thẳng $a$ và $b$ tại $A$ và $B$ tạo thành một cặp góc so le trong có số đo là $(5x - 18)^\circ$ và $(3x + 26)^\circ$. Để $a \parallel b$ thì số đo mỗi góc so le trong đó phải bằng:',
 '$22^\circ$', '$92^\circ$', '$88^\circ$', '$102^\circ$', 'B',
 'Để $a \parallel b$ thì $5x - 18 = 3x + 26 \Rightarrow 2x = 44 \Rightarrow x = 22$. Khi đó số đo mỗi góc là $5 \cdot 22 - 18 = 92^\circ$.', 'published'),

('g7_v45_c03_19', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_03', 'Chương III. GÓC VÀ ĐƯỜNG THẲNG SONG SONG', 'practice', 'hard', 'v45_CHP_KNTT_7_03_hard_11',
 'Cho bốn đường thẳng phân biệt $a, b, c, d$ trong cùng một mặt phẳng thỏa mãn $a \perp c$, $b \perp c$ và $d \parallel a$. Khẳng định nào sau đây **sai**?',
 '$a \parallel b$', '$d \parallel b$', '$d \parallel c$', '$d \perp c$', 'C',
 'Vì $a \perp c$ và $b \perp c$ nên $a \parallel b$; lại có $d \parallel a$ nên $d \parallel b$ và $d \perp c$. Vậy khẳng định $d \parallel c$ là sai.', 'published'),

('g7_v45_c03_20', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_03', 'Chương III. GÓC VÀ ĐƯỜNG THẲNG SONG SONG', 'practice', 'hard', 'v45_CHP_KNTT_7_03_hard_12',
 'Cho hai tia song song cùng chiều $Ax \parallel Cy$ (nằm cùng phía đối với $AC$) và điểm $B$ nằm giữa hai đường thẳng chứa $Ax, Cy$ sao cho $\widehat{xAB} = 34^\circ$ và $\widehat{yCB} = 56^\circ$ (góc $\widehat{ABC}$ hướng về phía tia $Ax, Cy$). Khi đó hai đường thẳng $BA$ và $BC$:',
 'song song với nhau', 'trùng nhau', 'cắt nhau tạo góc $60^\circ$', 'vuông góc với nhau', 'D',
 'Kẻ tia $Bz \parallel Ax \parallel Cy$ nằm trong góc $\widehat{ABC}$. Theo các cặp góc so le trong, $\widehat{ABz} = 34^\circ$ và $\widehat{CBz} = 56^\circ$, nên $\widehat{ABC} = 34^\circ + 56^\circ = 90^\circ$, tức là $BA \perp BC$.', 'published');

-- ============================================================================
-- Chương IV. TAM GIÁC BẰNG NHAU (CHP_KNTT_7_04)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g7_v45_c04_01', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_04', 'Chương IV. TAM GIÁC BẰNG NHAU', 'practice', 'easy', 'v45_CHP_KNTT_7_04_easy_01',
 'Cho $\triangle ABC$ có $\widehat{A} = 48^\circ$ và $\widehat{B} = 67^\circ$. Số đo góc $\widehat{C}$ bằng:',
 '$65^\circ$', '$75^\circ$', '$55^\circ$', '$115^\circ$', 'A',
 'Tổng ba góc trong một tam giác bằng $180^\circ$, nên $\widehat{C} = 180^\circ - (48^\circ + 67^\circ) = 180^\circ - 115^\circ = 65^\circ$.', 'published'),

('g7_v45_c04_02', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_04', 'Chương IV. TAM GIÁC BẰNG NHAU', 'practice', 'easy', 'v45_CHP_KNTT_7_04_easy_02',
 'Cho $\triangle MNP$ có $\widehat{M} = 54^\circ$ và $\widehat{N} = 68^\circ$. Số đo góc ngoài tại đỉnh $P$ của $\triangle MNP$ bằng:',
 '$58^\circ$', '$122^\circ$', '$112^\circ$', '$132^\circ$', 'B',
 'Góc ngoài của tam giác bằng tổng hai góc trong không kề với nó, nên góc ngoài tại đỉnh $P$ bằng $\widehat{M} + \widehat{N} = 54^\circ + 68^\circ = 122^\circ$.', 'published'),

('g7_v45_c04_03', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_04', 'Chương IV. TAM GIÁC BẰNG NHAU', 'practice', 'medium', 'v45_CHP_KNTT_7_04_medium_01',
 'Cho $\triangle ABC$ và $\triangle DEF$ có $AB = EF$, $BC = FD$ và $CA = DE$. Cách viết kí hiệu hai tam giác bằng nhau nào sau đây đúng thứ tự đỉnh tương ứng?',
 '$\triangle ABC = \triangle DEF$', '$\triangle ABC = \triangle FED$', '$\triangle ABC = \triangle EFD$', '$\triangle ABC = \triangle DFE$', 'C',
 'Các đỉnh tương ứng là $A \leftrightarrow E$ (đối diện $BC = FD$), $B \leftrightarrow F$ (đối diện $CA = DE$) và $C \leftrightarrow D$ (đối diện $AB = EF$), nên $\triangle ABC = \triangle EFD$.', 'published'),

('g7_v45_c04_04', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_04', 'Chương IV. TAM GIÁC BẰNG NHAU', 'practice', 'medium', 'v45_CHP_KNTT_7_04_medium_02',
 'Xét $\triangle ABC$ và $\triangle MNP$ đã có $AB = MN$ và $BC = NP$. Điều kiện nào sau đây không đủ để kết luận $\triangle ABC = \triangle MNP$?',
 '$AC = MP$', '$\widehat{B} = \widehat{N}$', '$\widehat{A} = \widehat{M} = 90^\circ$', '$\widehat{A} = \widehat{M} = 40^\circ$', 'D',
 'Với $\widehat{A} = \widehat{M} = 40^\circ$, góc bằng nhau không xen giữa hai cạnh đã biết (trường hợp c.c.g không kết luận được hai tam giác bằng nhau); ba trường hợp còn lại lần lượt là c.c.c, c.g.c và cạnh huyền – cạnh góc vuông.', 'published'),

('g7_v45_c04_05', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_04', 'Chương IV. TAM GIÁC BẰNG NHAU', 'practice', 'medium', 'v45_CHP_KNTT_7_04_medium_03',
 'Một chiếc ê-ke học sinh có dạng tam giác vuông cân $ABC$ (vuông cân tại $A$). Tia phân giác của góc $\widehat{B}$ cắt cạnh $AC$ tại $D$. Số đo góc $\widehat{ADB}$ bằng:',
 '$45^\circ$', '$67{,}5^\circ$', '$72{,}5^\circ$', '$62{,}5^\circ$', 'B',
 'Vì $\triangle ABC$ vuông cân tại $A$ nên $\widehat{B} = 45^\circ \Rightarrow \widehat{ABD} = 22{,}5^\circ$. Trong $\triangle ABD$ vuông tại $A$, ta có $\widehat{ADB} = 90^\circ - 22{,}5^\circ = 67{,}5^\circ$.', 'published'),

('g7_v45_c04_06', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_04', 'Chương IV. TAM GIÁC BẰNG NHAU', 'practice', 'medium', 'v45_CHP_KNTT_7_04_medium_04',
 'Cho $\triangle ABC$ có số đo các góc $\widehat{A}, \widehat{B}, \widehat{C}$ lần lượt tỉ lệ với $2;\; 3;\; 4$. Số đo góc lớn nhất của $\triangle ABC$ là:',
 '$80^\circ$', '$60^\circ$', '$90^\circ$', '$72^\circ$', 'A',
 'Tổng số phần bằng nhau là $2 + 3 + 4 = 9$ phần, ứng với $180^\circ$, nên mỗi phần bằng $20^\circ$. Góc lớn nhất là $\widehat{C} = 4 \cdot 20^\circ = 80^\circ$.', 'published'),

('g7_v45_c04_07', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_04', 'Chương IV. TAM GIÁC BẰNG NHAU', 'practice', 'medium', 'v45_CHP_KNTT_7_04_medium_05',
 'Cho $\triangle ABC$ vuông tại $A$ và $\triangle DEF$ vuông tại $D$ có $AB = DE = 5\text{ cm}$ và $BC = EF = 13\text{ cm}$. Khẳng định nào sau đây là đúng?',
 '$\triangle ABC = \triangle DEF$ theo trường hợp cạnh – góc – cạnh',
 '$\triangle ABC = \triangle DEF$ theo trường hợp cạnh huyền – góc nhọn',
 'Chưa đủ điều kiện để kết luận $\triangle ABC = \triangle DEF$',
 '$\triangle ABC = \triangle DEF$ theo trường hợp cạnh huyền – cạnh góc vuông', 'D',
 'Hai tam giác vuông có cạnh huyền $BC = EF = 13\text{ cm}$ và một cạnh góc vuông $AB = DE = 5\text{ cm}$, nên bằng nhau theo trường hợp cạnh huyền – cạnh góc vuông.', 'published'),

('g7_v45_c04_08', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_04', 'Chương IV. TAM GIÁC BẰNG NHAU', 'practice', 'medium', 'v45_CHP_KNTT_7_04_medium_06',
 'Hai trạm y tế $A$ và $B$ nằm cách nhau một khoảng cố định. Người ta muốn xây một kho thuốc $K$ sao cho khoảng cách từ $K$ đến $A$ và từ $K$ đến $B$ bằng nhau. Điểm $K$ phải nằm trên đường nào sau đây?',
 'Đường thẳng đi qua $A$ và vuông góc với $AB$',
 'Đường thẳng đi qua $B$ và song song với $AB$',
 'Đường trung trực của đoạn thẳng $AB$',
 'Bất kì điểm nào nằm trên đoạn thẳng $AB$', 'C',
 'Theo tính chất đường trung trực, điểm cách đều hai đầu mút $A$ và $B$ của đoạn thẳng $AB$ thì nằm trên đường trung trực của đoạn thẳng $AB$.', 'published'),

('g7_v45_c04_09', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_04', 'Chương IV. TAM GIÁC BẰNG NHAU', 'practice', 'hard', 'v45_CHP_KNTT_7_04_hard_01',
 'Cho $\triangle ABC$ có $\widehat{A} = 70^\circ$. Hai tia phân giác trong của góc $\widehat{B}$ và góc $\widehat{C}$ cắt nhau tại $I$. Số đo góc $\widehat{BIC}$ bằng:',
 '$110^\circ$', '$125^\circ$', '$135^\circ$', '$115^\circ$', 'B',
 'Ta có $\widehat{B} + \widehat{C} = 180^\circ - 70^\circ = 110^\circ$, suy ra $\widehat{IBC} + \widehat{ICB} = \frac{110^\circ}{2} = 55^\circ$. Do đó $\widehat{BIC} = 180^\circ - 55^\circ = 125^\circ$.', 'published'),

('g7_v45_c04_10', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_04', 'Chương IV. TAM GIÁC BẰNG NHAU', 'practice', 'hard', 'v45_CHP_KNTT_7_04_hard_02',
 'Một tam giác cân có một góc bằng $104^\circ$. Số đo mỗi góc còn lại của tam giác đó là:',
 '$38^\circ$', '$52^\circ$', '$76^\circ$', '$104^\circ$', 'A',
 'Vì $104^\circ > 90^\circ$ nên góc $104^\circ$ phải là góc ở đỉnh (nếu là góc ở đáy thì tổng hai góc đáy là $208^\circ > 180^\circ$, vô lí). Mỗi góc ở đáy bằng $\frac{180^\circ - 104^\circ}{2} = 38^\circ$.', 'published'),

('g7_v45_c04_11', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_04', 'Chương IV. TAM GIÁC BẰNG NHAU', 'practice', 'hard', 'v45_CHP_KNTT_7_04_hard_03',
 'Cho $\triangle ABC$ có $\widehat{B} = 74^\circ$ và $\widehat{C} = 36^\circ$. Gọi $Ax$ là tia đối của tia $AB$ và $At$ là tia phân giác của góc ngoài $\widehat{CAx}$. Số đo góc $\widehat{CAt}$ bằng:',
 '$35^\circ$', '$70^\circ$', '$65^\circ$', '$55^\circ$', 'D',
 'Góc ngoài $\widehat{CAx} = \widehat{B} + \widehat{C} = 74^\circ + 36^\circ = 110^\circ$. Vì $At$ là tia phân giác của $\widehat{CAx}$ nên $\widehat{CAt} = \frac{110^\circ}{2} = 55^\circ$.', 'published'),

('g7_v45_c04_12', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_04', 'Chương IV. TAM GIÁC BẰNG NHAU', 'practice', 'hard', 'v45_CHP_KNTT_7_04_hard_04',
 'Cho $\triangle ABC$ có $\widehat{A} = 80^\circ$ và $\widehat{B} = 50^\circ$. Kẻ $AH \perp BC$ ($H \in BC$). Biết $BH = 4{,}5\text{ cm}$, độ dài cạnh $BC$ bằng:',
 '$4{,}5\text{ cm}$', '$8\text{ cm}$', '$9\text{ cm}$', '$10\text{ cm}$', 'C',
 'Ta có $\widehat{C} = 180^\circ - 80^\circ - 50^\circ = 50^\circ = \widehat{B}$ nên $\triangle ABC$ cân tại $A$ ($AB = AC$). Suy ra $\triangle AHB = \triangle AHC$ (cạnh huyền – cạnh góc vuông) $\Rightarrow CH = BH = 4{,}5\text{ cm} \Rightarrow BC = 9\text{ cm}$.', 'published'),

('g7_v45_c04_13', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_04', 'Chương IV. TAM GIÁC BẰNG NHAU', 'practice', 'hard', 'v45_CHP_KNTT_7_04_hard_05',
 'Cho hai đoạn thẳng $AB$ và $CD$ cắt nhau tại trung điểm $O$ của mỗi đoạn thẳng. Biết $\widehat{OAC} = 42^\circ$ và $\widehat{AOC} = 78^\circ$. Số đo góc $\widehat{OBD}$ bằng:',
 '$42^\circ$', '$60^\circ$', '$78^\circ$', '$102^\circ$', 'A',
 'Ta có $\triangle OAC = \triangle OBD$ (c.g.c) vì $OA = OB$, $\widehat{AOC} = \widehat{BOD}$ (đối đỉnh) và $OC = OD$. Suy ra hai góc tương ứng bằng nhau: $\widehat{OBD} = \widehat{OAC} = 42^\circ$.', 'published'),

('g7_v45_c04_14', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_04', 'Chương IV. TAM GIÁC BẰNG NHAU', 'practice', 'hard', 'v45_CHP_KNTT_7_04_hard_06',
 'Cho $\triangle ABC$ vuông tại $A$ có $\widehat{C} = 32^\circ$. Đường trung trực của đoạn thẳng $BC$ cắt cạnh $AC$ tại $M$. Số đo góc $\widehat{ABM}$ bằng:',
 '$32^\circ$', '$58^\circ$', '$34^\circ$', '$26^\circ$', 'D',
 'Trong $\triangle ABC$ vuông tại $A$, $\widehat{ABC} = 90^\circ - 32^\circ = 58^\circ$. Vì $M$ thuộc trung trực của $BC$ nên $MB = MC \Rightarrow \widehat{MBC} = \widehat{C} = 32^\circ$, suy ra $\widehat{ABM} = 58^\circ - 32^\circ = 26^\circ$.', 'published'),

('g7_v45_c04_15', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_04', 'Chương IV. TAM GIÁC BẰNG NHAU', 'practice', 'hard', 'v45_CHP_KNTT_7_04_hard_07',
 'Cho tam giác đều $ABC$. Trên tia đối của tia $CB$ lấy điểm $D$ sao cho $CD = CB$. Số đo góc $\widehat{BAD}$ bằng:',
 '$75^\circ$', '$90^\circ$', '$80^\circ$', '$105^\circ$', 'B',
 'Vì $CD = CB = CA$ nên $\triangle ACD$ cân tại $C$ với $\widehat{ACD} = 180^\circ - 60^\circ = 120^\circ \Rightarrow \widehat{CAD} = 30^\circ$. Do đó $\widehat{BAD} = \widehat{BAC} + \widehat{CAD} = 60^\circ + 30^\circ = 90^\circ$.', 'published'),

('g7_v45_c04_16', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_04', 'Chương IV. TAM GIÁC BẰNG NHAU', 'practice', 'hard', 'v45_CHP_KNTT_7_04_hard_08',
 'Để đo khoảng cách giữa hai điểm $A$ và $B$ bị ngăn cách bởi một hồ nước, người ta chọn điểm $O$ ở ngoài hồ rồi lấy điểm $C$ trên tia đối của tia $OA$ sao cho $OC = OA$, lấy điểm $D$ trên tia đối của tia $OB$ sao cho $OD = OB$. Khi đo được $CD = 68\text{ m}$ thì khoảng cách $AB$ bằng:',
 '$34\text{ m}$', '$136\text{ m}$', '$68\text{ m}$', '$58\text{ m}$', 'C',
 'Xét $\triangle OAB$ và $\triangle OCD$ có $OA = OC$, $\widehat{AOB} = \widehat{COD}$ (đối đỉnh), $OB = OD \Rightarrow \triangle OAB = \triangle OCD$ (c.g.c), suy ra $AB = CD = 68\text{ m}$.', 'published'),

('g7_v45_c04_17', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_04', 'Chương IV. TAM GIÁC BẰNG NHAU', 'practice', 'hard', 'v45_CHP_KNTT_7_04_hard_09',
 'Cho $\triangle ABC$ có $BC = 15\text{ cm}$. Đường trung trực của cạnh $AB$ và đường trung trực của cạnh $AC$ lần lượt cắt cạnh $BC$ tại $M$ và $N$ (với $M$ nằm giữa $B$ và $N$). Chu vi của $\triangle AMN$ bằng:',
 '$30\text{ cm}$', '$7{,}5\text{ cm}$', '$20\text{ cm}$', '$15\text{ cm}$', 'D',
 'Vì $M$ thuộc trung trực của $AB$ nên $MA = MB$; $N$ thuộc trung trực của $AC$ nên $NA = NC$. Chu vi $\triangle AMN = MA + MN + NA = MB + MN + NC = BC = 15\text{ cm}$.', 'published'),

('g7_v45_c04_18', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_04', 'Chương IV. TAM GIÁC BẰNG NHAU', 'practice', 'hard', 'v45_CHP_KNTT_7_04_hard_10',
 'Cho góc nhọn $\widehat{xOy}$ có tia phân giác $Oz$. Từ điểm $M$ trên tia $Oz$, kẻ $MA \perp Ox$ ($A \in Ox$) và $MB \perp Oy$ ($B \in Oy$). Biết $OA = 8\text{ cm}$ và $MA = 5\text{ cm}$, tổng độ dài $OB + MB$ bằng:',
 '$13\text{ cm}$', '$16\text{ cm}$', '$10\text{ cm}$', '$15\text{ cm}$', 'A',
 'Hai tam giác vuông $\triangle OAM$ và $\triangle OBM$ bằng nhau theo trường hợp cạnh huyền – góc nhọn ($OM$ chung, $\widehat{AOM} = \widehat{BOM}$), suy ra $OB = OA = 8\text{ cm}$ và $MB = MA = 5\text{ cm}$, nên $OB + MB = 13\text{ cm}$.', 'published'),

('g7_v45_c04_19', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_04', 'Chương IV. TAM GIÁC BẰNG NHAU', 'practice', 'hard', 'v45_CHP_KNTT_7_04_hard_11',
 'Cho $\triangle ABC$ có $\widehat{B} = 72^\circ$ và $\widehat{C} = 34^\circ$. Kẻ $AH \perp BC$ ($H \in BC$) và tia phân giác $AD$ của góc $\widehat{BAC}$ ($D \in BC$). Số đo góc $\widehat{HAD}$ bằng:',
 '$38^\circ$', '$18^\circ$', '$19^\circ$', '$21^\circ$', 'C',
 'Ta có $\widehat{BAC} = 180^\circ - 72^\circ - 34^\circ = 74^\circ \Rightarrow \widehat{BAD} = 37^\circ$. Trong $\triangle ABH$ vuông tại $H$, $\widehat{BAH} = 90^\circ - 72^\circ = 18^\circ$, suy ra $\widehat{HAD} = 37^\circ - 18^\circ = 19^\circ$.', 'published'),

('g7_v45_c04_20', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_04', 'Chương IV. TAM GIÁC BẰNG NHAU', 'practice', 'hard', 'v45_CHP_KNTT_7_04_hard_12',
 'Cho $\triangle ABC$ cân tại $A$ có $\widehat{A} = 40^\circ$. Trên tia đối của tia $CB$ lấy điểm $D$ sao cho $CD = CA$, trên tia đối của tia $BC$ lấy điểm $E$ sao cho $BE = BA$. Số đo góc $\widehat{DAE}$ bằng:',
 '$100^\circ$', '$110^\circ$', '$120^\circ$', '$140^\circ$', 'B',
 'Ta có $\widehat{ABC} = \widehat{ACB} = \frac{180^\circ - 40^\circ}{2} = 70^\circ$. Vì $\triangle ABE$ cân tại $B$ có góc ngoài $\widehat{ABC} = 70^\circ$ nên $\widehat{BAE} = 35^\circ$; tương tự $\widehat{CAD} = 35^\circ$. Vậy $\widehat{DAE} = 35^\circ + 40^\circ + 35^\circ = 110^\circ$.', 'published');

-- ============================================================================
-- Chương V. THU THẬP VÀ BIỂU DIỄN DỮ LIỆU (CHP_KNTT_7_05)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g7_v45_c05_01', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_05', 'Chương V. THU THẬP VÀ BIỂU DIỄN DỮ LIỆU', 'practice', 'easy', 'v45_CHP_KNTT_7_05_easy_01',
 'Trong các dữ liệu thu thập được về học sinh lớp 7A dưới đây, dữ liệu nào là dữ liệu không phải là số (định tính)?',
 'Cân nặng của các bạn học sinh (đơn vị: $\text{kg}$)',
 'Số quyển sách mỗi bạn đọc trong tháng',
 'Tên các môn học yêu thích của học sinh',
 'Thời gian chạy $100\text{ m}$ của mỗi bạn (đơn vị: giây)', 'C',
 'Tên các môn học yêu thích là dữ liệu không phải là số (định tính); ba phương án còn lại đều biểu diễn bằng số liệu (định lượng).', 'published'),

('g7_v45_c05_02', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_05', 'Chương V. THU THẬP VÀ BIỂU DIỄN DỮ LIỆU', 'practice', 'easy', 'v45_CHP_KNTT_7_05_easy_02',
 'Trong biểu đồ hình quạt tròn, một hình quạt có góc ở tâm bằng $90^\circ$ biểu diễn bao nhiêu phần trăm tổng số đối tượng?',
 '$10\%$', '$20\%$', '$30\%$', '$25\%$', 'D',
 'Cả hình tròn ứng với góc $360^\circ$ ($100\%$), nên góc ở tâm $90^\circ$ ứng với $\frac{90^\circ}{360^\circ} \cdot 100\% = 25\%$.', 'published'),

('g7_v45_c05_03', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_05', 'Chương V. THU THẬP VÀ BIỂU DIỄN DỮ LIỆU', 'practice', 'medium', 'v45_CHP_KNTT_7_05_medium_01',
 'Kết quả thống kê tỉ lệ phần trăm phương tiện đến trường của học sinh lớp 7C gồm $4$ nhóm: Đi bộ $30\%$, Xe đạp $45\%$, Xe buýt $15\%$, Bố mẹ đưa đón $20\%$. Nhận xét nào sau đây là đúng?',
 'Dữ liệu không hợp lí vì tổng các tỉ lệ phần trăm bằng $110\%$ (vượt quá $100\%$)',
 'Dữ liệu hoàn toàn hợp lí vì tất cả các số liệu đều dương',
 'Dữ liệu không hợp lí vì nhóm Xe đạp chiếm tỉ lệ lớn nhất',
 'Dữ liệu hợp lí nếu lớp 7C có đúng $40$ học sinh', 'A',
 'Tổng tỉ lệ phần trăm của tất cả các nhóm phải đúng bằng $100\%$, nhưng ở đây $30\% + 45\% + 15\% + 20\% = 110\% \ne 100\%$ nên dữ liệu không hợp lí.', 'published'),

('g7_v45_c05_04', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_05', 'Chương V. THU THẬP VÀ BIỂU DIỄN DỮ LIỆU', 'practice', 'medium', 'v45_CHP_KNTT_7_05_medium_02',
 'Trên biểu đồ hình quạt tròn biểu diễn cơ cấu chi tiêu của một gia đình, khoản chi cho Ăn uống chiếm $45\%$. Góc ở tâm của hình quạt biểu diễn khoản chi này bằng:',
 '$144^\circ$', '$162^\circ$', '$150^\circ$', '$180^\circ$', 'B',
 'Góc ở tâm ứng với $45\%$ của hình tròn là $360^\circ \cdot 45\% = 360^\circ \cdot 0{,}45 = 162^\circ$.', 'published'),

('g7_v45_c05_05', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_05', 'Chương V. THU THẬP VÀ BIỂU DIỄN DỮ LIỆU', 'practice', 'medium', 'v45_CHP_KNTT_7_05_medium_03',
 'Biểu đồ đoạn thẳng ghi lại số lượng túi nilon một siêu thị sử dụng: tháng 3 dùng $5000$ túi, tháng 4 giảm còn $4200$ túi. Số túi nilon tháng 4 đã giảm bao nhiêu phần trăm so với tháng 3?',
 '$8\%$', '$19\%$', '$20\%$', '$16\%$', 'D',
 'Mức giảm tuyệt đối là $5000 - 4200 = 800$ túi, tương ứng tỉ lệ giảm là $\frac{800}{5000} \cdot 100\% = 16\%$.', 'published'),

('g7_v45_c05_06', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_05', 'Chương V. THU THẬP VÀ BIỂU DIỄN DỮ LIỆU', 'practice', 'medium', 'v45_CHP_KNTT_7_05_medium_04',
 'Để tìm hiểu món ăn sáng ưa thích của học sinh toàn trường THCS, bạn Nam chỉ đứng trước quầy bánh mì của căng-tin trường hỏi $50$ bạn đang mua bánh mì tại đó. Kết luận rút ra từ cuộc khảo sát này có hạn chế gì?',
 'Số lượng $50$ học sinh là quá nhiều để xử lí dữ liệu',
 'Dữ liệu thu được là dữ liệu số nên không thể biểu diễn bằng biểu đồ',
 'Mẫu khảo sát bị thiên lệch, không đảm bảo tính đại diện cho toàn trường',
 'Khảo sát hoàn toàn khách quan vì thực hiện trực tiếp tại trường', 'C',
 'Chỉ hỏi các bạn đang mua bánh mì khiến kết quả nghiêng hẳn về món bánh mì, không đại diện cho sở thích chung của học sinh toàn trường.', 'published'),

('g7_v45_c05_07', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_05', 'Chương V. THU THẬP VÀ BIỂU DIỄN DỮ LIỆU', 'practice', 'medium', 'v45_CHP_KNTT_7_05_medium_05',
 'Biểu đồ hình quạt tròn biểu diễn kết quả xếp loại học tập học kì I của khối 7 cho thấy có $18\%$ học sinh xếp loại Tốt, tương ứng với $45$ học sinh. Tổng số học sinh khối 7 là:',
 '$250$ học sinh', '$225$ học sinh', '$200$ học sinh', '$270$ học sinh', 'A',
 'Tổng số học sinh khối 7 là $45 : 18\% = 45 : 0{,}18 = 250$ học sinh.', 'published'),

('g7_v45_c05_08', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_05', 'Chương V. THU THẬP VÀ BIỂU DIỄN DỮ LIỆU', 'practice', 'medium', 'v45_CHP_KNTT_7_05_medium_06',
 'Để biểu diễn sự thay đổi dân số của Việt Nam qua từng năm từ $2015$ đến $2025$, loại biểu đồ nào sau đây thể hiện rõ nhất xu thế tăng hay giảm theo thời gian?',
 'Biểu đồ hình quạt tròn',
 'Biểu đồ đoạn thẳng',
 'Bảng phân loại dữ liệu định tính',
 'Biểu đồ tranh không ghi đơn vị', 'B',
 'Biểu đồ đoạn thẳng là lựa chọn phù hợp nhất để biểu diễn sự thay đổi và xu thế tăng, giảm của một đại lượng theo thời gian.', 'published'),

('g7_v45_c05_09', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_05', 'Chương V. THU THẬP VÀ BIỂU DIỄN DỮ LIỆU', 'practice', 'hard', 'v45_CHP_KNTT_7_05_hard_01',
 'Một thư viện có $600$ đầu sách gồm $4$ thể loại biểu diễn trên biểu đồ hình quạt tròn: Sách giáo khoa $35\%$, Truyện thiếu nhi $25\%$, Sách khoa học $22\%$, còn lại là Sách kĩ năng sống. Số đầu sách kĩ năng sống so với Sách khoa học:',
 'Nhiều hơn $24$ quyển', 'Ít hơn $18$ quyển', 'Nhiều hơn $12$ quyển', 'Ít hơn $24$ quyển', 'D',
 'Sách kĩ năng sống chiếm $100\% - (35\% + 25\% + 22\%) = 18\%$, ít hơn Sách khoa học là $22\% - 18\% = 4\%$, ứng với $600 \cdot 4\% = 24$ quyển.', 'published'),

('g7_v45_c05_10', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_05', 'Chương V. THU THẬP VÀ BIỂU DIỄN DỮ LIỆU', 'practice', 'hard', 'v45_CHP_KNTT_7_05_hard_02',
 'Trên biểu đồ hình quạt tròn thống kê các câu lạc bộ của học sinh khối 7, hình quạt CLB Bóng rổ có góc ở tâm $126^\circ$ và hình quạt CLB Cờ vua có góc ở tâm $72^\circ$. Biết CLB Bóng rổ nhiều hơn CLB Cờ vua $27$ học sinh. Tổng số học sinh tham gia khảo sát là:',
 '$150$ học sinh', '$200$ học sinh', '$180$ học sinh', '$160$ học sinh', 'C',
 'Hiệu góc ở tâm là $126^\circ - 72^\circ = 54^\circ$, chiếm $\frac{54^\circ}{360^\circ} = \frac{3}{20}$ tổng số học sinh. Vậy tổng số học sinh là $27 : \frac{3}{20} = 180$ học sinh.', 'published'),

('g7_v45_c05_11', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_05', 'Chương V. THU THẬP VÀ BIỂU DIỄN DỮ LIỆU', 'practice', 'hard', 'v45_CHP_KNTT_7_05_hard_03',
 'Biểu đồ đoạn thẳng biểu diễn số sản phẩm làm được của một tổ công nhân trong $5$ ngày đầu tuần: Thứ Hai $42$, Thứ Ba $48$, Thứ Tư $55$, Thứ Năm bị nhòe mực, Thứ Sáu $51$. Biết trung bình mỗi ngày trong $5$ ngày đó tổ làm được $50$ sản phẩm. Số sản phẩm ngày Thứ Năm là:',
 '$54$ sản phẩm', '$52$ sản phẩm', '$56$ sản phẩm', '$49$ sản phẩm', 'A',
 'Tổng số sản phẩm trong $5$ ngày là $50 \cdot 5 = 250$. Số sản phẩm ngày Thứ Năm là $250 - (42 + 48 + 55 + 51) = 250 - 196 = 54$ sản phẩm.', 'published'),

('g7_v45_c05_12', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_05', 'Chương V. THU THẬP VÀ BIỂU DIỄN DỮ LIỆU', 'practice', 'hard', 'v45_CHP_KNTT_7_05_hard_04',
 'Theo biểu đồ đoạn thẳng về lượng khách tham quan một bảo tàng: tháng 5 đón $2000$ lượt khách; tháng 6 tăng $20\%$ so với tháng 5; tháng 7 giảm $20\%$ so với tháng 6. Số lượt khách tham quan trong tháng 7 là:',
 '$2000$ lượt', '$1920$ lượt', '$1960$ lượt', '$1880$ lượt', 'B',
 'Số lượt khách tháng 6 là $2000 \cdot 120\% = 2400$ lượt. Số lượt khách tháng 7 là $2400 \cdot 80\% = 1920$ lượt (không phải $2000$ lượt vì hai mốc tính phần trăm khác nhau).', 'published'),

('g7_v45_c05_13', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_05', 'Chương V. THU THẬP VÀ BIỂU DIỄN DỮ LIỆU', 'practice', 'hard', 'v45_CHP_KNTT_7_05_hard_05',
 'Biểu đồ hình quạt tròn biểu diễn diện tích $3$ loại cây trồng trên một trang trại rộng $24\text{ ha}$: Cà phê ứng với góc ở tâm $150^\circ$, Hồ tiêu ứng với góc ở tâm $90^\circ$, phần còn lại trồng Cao su. Diện tích trồng Cao su là:',
 '$6\text{ ha}$', '$10\text{ ha}$', '$8\text{ ha}$', '$9\text{ ha}$', 'C',
 'Góc ở tâm phần Cao su là $360^\circ - 150^\circ - 90^\circ = 120^\circ$, chiếm $\frac{120^\circ}{360^\circ} = \frac{1}{3}$ diện tích trang trại, tức là $24 \cdot \frac{1}{3} = 8\text{ ha}$.', 'published'),

('g7_v45_c05_14', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_05', 'Chương V. THU THẬP VÀ BIỂU DIỄN DỮ LIỆU', 'practice', 'hard', 'v45_CHP_KNTT_7_05_hard_06',
 'Biểu đồ đoạn thẳng cho biết sản lượng lúa của một xã qua $4$ năm: năm $2021$ đạt $200$ tấn, năm $2022$ đạt $250$ tấn, năm $2023$ đạt $300$ tấn, năm $2024$ đạt $345$ tấn. Giai đoạn một năm nào có tỉ lệ phần trăm tăng cao nhất?',
 'Từ năm $2021$ đến năm $2022$',
 'Từ năm $2022$ đến năm $2023$',
 'Từ năm $2023$ đến năm $2024$',
 'Giai đoạn $2021$–$2022$ và $2022$–$2023$ có tỉ lệ tăng bằng nhau', 'A',
 'Tỉ lệ tăng các giai đoạn lần lượt là $\frac{50}{200} = 25\%$ ($2021$–$2022$), $\frac{50}{250} = 20\%$ ($2022$–$2023$) và $\frac{45}{300} = 15\%$ ($2023$–$2024$). Cao nhất là $2021$–$2022$.', 'published'),

('g7_v45_c05_15', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_05', 'Chương V. THU THẬP VÀ BIỂU DIỄN DỮ LIỆU', 'practice', 'hard', 'v45_CHP_KNTT_7_05_hard_07',
 'Biểu đồ hình quạt tròn biểu diễn mức độ yêu thích môn Toán của lớp 7D gồm $3$ nhóm: Rất thích $40\%$, Thích $45\%$, Bình thường $15\%$. Biết có $16$ học sinh ở mức Rất thích. Số học sinh mức Thích nhiều hơn số học sinh mức Bình thường bao nhiêu em?',
 '$8$ học sinh', '$10$ học sinh', '$14$ học sinh', '$12$ học sinh', 'D',
 'Sĩ số lớp 7D là $16 : 40\% = 40$ học sinh. Hiệu tỉ lệ giữa mức Thích và Bình thường là $45\% - 15\% = 30\%$, ứng với $40 \cdot 30\% = 12$ học sinh.', 'published'),

('g7_v45_c05_16', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_05', 'Chương V. THU THẬP VÀ BIỂU DIỄN DỮ LIỆU', 'practice', 'hard', 'v45_CHP_KNTT_7_05_hard_08',
 'Trên một biểu đồ đoạn thẳng có trục tung bắt đầu từ vạch $90$ (thay vì $0$), khoảng cách hiển thị từ vạch $90$ đến điểm $94$ cao gấp đôi khoảng cách từ vạch $90$ đến điểm $92$. Nhận xét nào sau đây là đúng?',
 'Giá trị $94$ lớn gấp đôi giá trị $92$',
 'Giá trị $94$ chỉ lớn hơn $92$ đúng $2$ đơn vị, không phải gấp đôi',
 'Biểu đồ đoạn thẳng không bao giờ được phép chọn gốc trục tung khác $0$',
 'Giá trị $94$ lớn hơn giá trị $92$ là $50\%$', 'B',
 'Khi trục tung không bắt đầu từ $0$, chiều cao hiển thị dễ gây ngộ nhận về tỉ lệ; thực tế $94 - 92 = 2$ đơn vị chứ $94$ không gấp đôi $92$.', 'published'),

('g7_v45_c05_17', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_05', 'Chương V. THU THẬP VÀ BIỂU DIỄN DỮ LIỆU', 'practice', 'hard', 'v45_CHP_KNTT_7_05_hard_09',
 'Biểu đồ đoạn thẳng ghi nhận lượng điện tiêu thụ $6$ tháng đầu năm của một hộ gia đình: Tháng 1 là $180\text{ kWh}$, Tháng 2 là $160\text{ kWh}$, Tháng 3 là $200\text{ kWh}$, Tháng 4 là $240\text{ kWh}$, Tháng 5 là $290\text{ kWh}$, Tháng 6 là $310\text{ kWh}$. Lượng điện trung bình mỗi tháng của quý II (tháng 4, 5, 6) nhiều hơn quý I (tháng 1, 2, 3) bao nhiêu $\text{kWh}$?',
 '$100\text{ kWh}$', '$300\text{ kWh}$', '$90\text{ kWh}$', '$110\text{ kWh}$', 'A',
 'Trung bình quý I là $\frac{180 + 160 + 200}{3} = 180\text{ kWh}$; trung bình quý II là $\frac{240 + 290 + 310}{3} = 280\text{ kWh}$. Chênh lệch là $280 - 180 = 100\text{ kWh}$.', 'published'),

('g7_v45_c05_18', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_05', 'Chương V. THU THẬP VÀ BIỂU DIỄN DỮ LIỆU', 'practice', 'hard', 'v45_CHP_KNTT_7_05_hard_10',
 'Trên một biểu đồ hình quạt tròn gồm $3$ hình quạt $A, B, C$, biết hình quạt $A$ chiếm $25\%$ và góc ở tâm của hình quạt $B$ gấp $2$ lần góc ở tâm của hình quạt $C$. Số đo góc ở tâm của hình quạt $B$ bằng:',
 '$90^\circ$', '$120^\circ$', '$150^\circ$', '$180^\circ$', 'D',
 'Góc ở tâm của $A$ là $360^\circ \cdot 25\% = 90^\circ$, nên tổng hai góc $B$ và $C$ là $360^\circ - 90^\circ = 270^\circ$. Vì $B = 2C$ nên góc $B$ bằng $\frac{2}{3} \cdot 270^\circ = 180^\circ$.', 'published'),

('g7_v45_c05_19', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_05', 'Chương V. THU THẬP VÀ BIỂU DIỄN DỮ LIỆU', 'practice', 'hard', 'v45_CHP_KNTT_7_05_hard_11',
 'Biểu đồ đoạn thẳng biểu diễn số quyển sách quyên góp của lớp 7E qua $4$ tuần: Tuần 1 được $24$ quyển, Tuần 2 được $36$ quyển, Tuần 3 được $45$ quyển, Tuần 4 được $45$ quyển. Số sách quyên góp trong hai tuần cuối (Tuần 3 và Tuần 4) chiếm bao nhiêu phần trăm tổng số sách cả $4$ tuần?',
 '$50\%$', '$60\%$', '$65\%$', '$55\%$', 'B',
 'Tổng số sách cả $4$ tuần là $24 + 36 + 45 + 45 = 150$ quyển; hai tuần cuối quyên góp $45 + 45 = 90$ quyển, chiếm $\frac{90}{150} \cdot 100\% = 60\%$.', 'published'),

('g7_v45_c05_20', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_05', 'Chương V. THU THẬP VÀ BIỂU DIỄN DỮ LIỆU', 'practice', 'hard', 'v45_CHP_KNTT_7_05_hard_12',
 'Biểu đồ hình quạt tròn của trường A ($400$ học sinh) cho thấy $30\%$ học sinh thích Bơi lội. Biểu đồ hình quạt tròn của trường B ($600$ học sinh) cho thấy $25\%$ học sinh thích Bơi lội. Khẳng định nào sau đây là đúng?',
 'Trường A có nhiều học sinh thích Bơi lội hơn trường B là $20$ học sinh',
 'Hai trường có số học sinh thích Bơi lội bằng nhau',
 'Trường B có nhiều học sinh thích Bơi lội hơn trường A là $30$ học sinh',
 'Trường A có nhiều học sinh thích Bơi lội hơn trường B là $5\%$ tổng số học sinh trường B', 'C',
 'Số học sinh thích Bơi lội ở trường A là $400 \cdot 30\% = 120$ em, ở trường B là $600 \cdot 25\% = 150$ em. Vậy trường B nhiều hơn trường A là $150 - 120 = 30$ học sinh.', 'published');
