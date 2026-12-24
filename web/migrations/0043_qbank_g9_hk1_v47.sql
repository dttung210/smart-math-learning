-- Plan 4 - Stage 4.1 (v47.0): Grade 9 (Toán 9 - KNTT HK1: Chương I..V) Question Bank Expansion
-- Adds 100 verified SGK Toán 9 KNTT questions across CHP_KNTT_9_01..05
-- Distribution per chapter: 2 easy + 6 medium + 12 hard = 20 (total: 10 easy, 30 medium, 60 hard)
-- Balanced correct_opt: 25 A, 25 B, 25 C, 25 D (5 A, 5 B, 5 C, 5 D per chapter)
-- Audited & merged by qbank-verifier from 0043a (60 rows) + 0043b (40 rows)

-- ============================================================================
-- Chương I. PHƯƠNG TRÌNH VÀ HỆ HAI PHƯƠNG TRÌNH BẬC NHẤT HAI ẨN (CHP_KNTT_9_01)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g9_v47_c01_01', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_01', 'Chương I. PHƯƠNG TRÌNH VÀ HỆ HAI PHƯƠNG TRÌNH BẬC NHẤT HAI ẨN', 'practice', 'easy', 'v47_CHP_KNTT_9_01_easy_01',
 'Trong các phương trình sau, phương trình nào **không phải** là phương trình bậc nhất hai ẩn $x, y$?',
 '$0x + 0y = 5$', '$2x - 0y = 6$', '$0x + 3y = -9$', '$\frac{1}{2}x - y = 4$', 'A',
 'Phương trình bậc nhất hai ẩn có dạng $ax + by = c$ với $a \ne 0$ hoặc $b \ne 0$. Ở $0x + 0y = 5$, cả $a = 0$ và $b = 0$ nên không phải phương trình bậc nhất hai ẩn.', 'published'),

('g9_v47_c01_02', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_01', 'Chương I. PHƯƠNG TRÌNH VÀ HỆ HAI PHƯƠNG TRÌNH BẬC NHẤT HAI ẨN', 'practice', 'easy', 'v47_CHP_KNTT_9_01_easy_02',
 'Cặp số nào sau đây là một nghiệm của phương trình $3x - 2y = 7$?',
 '$(1; 2)$', '$(3; 1)$', '$(2; -1)$', '$(-1; 2)$', 'B',
 'Thay $x = 3,\; y = 1$ vào vế trái ta được $3 \cdot 3 - 2 \cdot 1 = 7$, đúng bằng vế phải nên $(3; 1)$ là nghiệm.', 'published'),

('g9_v47_c01_03', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_01', 'Chương I. PHƯƠNG TRÌNH VÀ HỆ HAI PHƯƠNG TRÌNH BẬC NHẤT HAI ẨN', 'practice', 'medium', 'v47_CHP_KNTT_9_01_medium_01',
 'Nghiệm $(x; y)$ của hệ phương trình $\begin{cases} 2x + 3y = 12 \\ 4x - 3y = 6 \end{cases}$ là:',
 '$(2; 3)$', '$(3; -2)$', '$(3; 2)$', '$(-3; 2)$', 'C',
 'Cộng hai phương trình theo vế: $6x = 18 \Rightarrow x = 3$. Thay vào phương trình đầu: $6 + 3y = 12 \Rightarrow y = 2$.', 'published'),

('g9_v47_c01_04', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_01', 'Chương I. PHƯƠNG TRÌNH VÀ HỆ HAI PHƯƠNG TRÌNH BẬC NHẤT HAI ẨN', 'practice', 'medium', 'v47_CHP_KNTT_9_01_medium_02',
 'Biết $(x_0; y_0)$ là nghiệm của hệ phương trình $\begin{cases} x - 2y = -5 \\ 3x + y = 6 \end{cases}$. Giá trị của $2x_0 + y_0$ bằng:',
 '$3$', '$4$', '$7$', '$5$', 'D',
 'Từ phương trình đầu rút $x = 2y - 5$ thế vào phương trình sau: $3(2y - 5) + y = 6 \Rightarrow y_0 = 3,\; x_0 = 1$. Vậy $2x_0 + y_0 = 2 \cdot 1 + 3 = 5$.', 'published'),

('g9_v47_c01_05', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_01', 'Chương I. PHƯƠNG TRÌNH VÀ HỆ HAI PHƯƠNG TRÌNH BẬC NHẤT HAI ẨN', 'practice', 'medium', 'v47_CHP_KNTT_9_01_medium_03',
 'Từ hệ phương trình $\begin{cases} 3x + 5y = 19 \\ 5x + 3y = 21 \end{cases}$, tính nhanh giá trị của tổng $x + y$:',
 '$5$', '$4$', '$8$', '$10$', 'A',
 'Cộng vế theo vế hai phương trình ta được $8x + 8y = 40 \Rightarrow 8(x + y) = 40 \Rightarrow x + y = 5$.', 'published'),

('g9_v47_c01_06', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_01', 'Chương I. PHƯƠNG TRÌNH VÀ HỆ HAI PHƯƠNG TRÌNH BẬC NHẤT HAI ẨN', 'practice', 'medium', 'v47_CHP_KNTT_9_01_medium_04',
 'Hệ phương trình $\begin{cases} 2x - y = 4 \\ -4x + 2y = -8 \end{cases}$ có bao nhiêu nghiệm?',
 'Vô nghiệm', 'Vô số nghiệm', 'Nghiệm duy nhất $(2; 0)$', 'Đúng hai nghiệm', 'B',
 'Nhân hai vế phương trình thứ nhất với $-2$ ta được đúng phương trình thứ hai, nên hai đường thẳng trùng nhau và hệ có vô số nghiệm.', 'published'),

('g9_v47_c01_07', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_01', 'Chương I. PHƯƠNG TRÌNH VÀ HỆ HAI PHƯƠNG TRÌNH BẬC NHẤT HAI ẨN', 'practice', 'medium', 'v47_CHP_KNTT_9_01_medium_05',
 'Một rạp chiếu phim bán hai loại vé người lớn và trẻ em. Gia đình anh Nam mua $2$ vé người lớn và $3$ vé trẻ em hết $310\,000$ đồng; gia đình chị Hoa mua $3$ vé người lớn và $2$ vé trẻ em hết $340\,000$ đồng. Giá một vé người lớn là:',
 '$50\,000$ đồng', '$70\,000$ đồng', '$80\,000$ đồng', '$90\,000$ đồng', 'C',
 'Gọi giá vé người lớn, trẻ em là $x, y$ (nghìn đồng). Hệ $\begin{cases} 2x + 3y = 310 \\ 3x + 2y = 340 \end{cases} \Rightarrow x + y = 130,\; x - y = 30 \Rightarrow x = 80$ (tức $80\,000$ đồng).', 'published'),

('g9_v47_c01_08', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_01', 'Chương I. PHƯƠNG TRÌNH VÀ HỆ HAI PHƯƠNG TRÌNH BẬC NHẤT HAI ẨN', 'practice', 'medium', 'v47_CHP_KNTT_9_01_medium_06',
 'Đường thẳng $y = ax + b$ đi qua hai điểm $A(1; 5)$ và $B(-2; -1)$. Giá trị của tích $a \cdot b$ bằng:',
 '$5$', '$-6$', '$8$', '$6$', 'D',
 'Thay tọa độ $A, B$ vào $y = ax + b$ ta có hệ $\begin{cases} a + b = 5 \\ -2a + b = -1 \end{cases} \Rightarrow 3a = 6 \Rightarrow a = 2,\; b = 3$. Vậy $a \cdot b = 6$.', 'published'),

('g9_v47_c01_09', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_01', 'Chương I. PHƯƠNG TRÌNH VÀ HỆ HAI PHƯƠNG TRÌNH BẬC NHẤT HAI ẨN', 'practice', 'hard', 'v47_CHP_KNTT_9_01_hard_01',
 'Nghiệm $(x; y)$ của hệ phương trình $\begin{cases} \frac{3}{x - 1} + \frac{2}{y + 2} = 5 \\ \frac{2}{x - 1} - \frac{1}{y + 2} = 1 \end{cases}$ thỏa mãn giá trị $x \cdot y$ bằng:',
 '$-2$', '$2$', '$-1$', '$1$', 'A',
 'Đặt $u = \frac{1}{x - 1},\; v = \frac{1}{y + 2}$ ($x \ne 1,\; y \ne -2$). Ta có $\begin{cases} 3u + 2v = 5 \\ 2u - v = 1 \end{cases} \Rightarrow u = 1,\; v = 1 \Rightarrow x = 2,\; y = -1$, nên $xy = -2$.', 'published'),

('g9_v47_c01_10', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_01', 'Chương I. PHƯƠNG TRÌNH VÀ HỆ HAI PHƯƠNG TRÌNH BẬC NHẤT HAI ẨN', 'practice', 'hard', 'v47_CHP_KNTT_9_01_hard_02',
 'Hệ phương trình $\begin{cases} 2|x - 1| + y = 5 \\ |x - 1| - 2y = 0 \end{cases}$ có tất cả bao nhiêu nghiệm $(x; y)$?',
 '$1$', '$2$', '$0$', '$4$', 'B',
 'Từ phương trình sau có $|x - 1| = 2y$, thế vào phương trình đầu được $5y = 5 \Rightarrow y = 1$ và $|x - 1| = 2 \Leftrightarrow x \in \{3; -1\}$. Vậy hệ có $2$ nghiệm là $(3; 1)$ và $(-1; 1)$.', 'published'),

('g9_v47_c01_11', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_01', 'Chương I. PHƯƠNG TRÌNH VÀ HỆ HAI PHƯƠNG TRÌNH BẬC NHẤT HAI ẨN', 'practice', 'hard', 'v47_CHP_KNTT_9_01_hard_03',
 'Tìm giá trị của tham số $m$ để hệ phương trình $\begin{cases} mx + 3y = 6 \\ 2x + (m - 1)y = 4 \end{cases}$ có vô số nghiệm:',
 '$m = -2$', '$m = 2$', '$m = 3$', '$m = 3$ hoặc $m = -2$', 'C',
 'Hệ có vô số nghiệm khi $\frac{m}{2} = \frac{3}{m - 1} = \frac{6}{4} = \frac{3}{2} \Leftrightarrow m = 3$. Lưu ý $m = -2$ làm $\frac{m}{2} = \frac{3}{m - 1} = -1 \ne \frac{3}{2}$ nên hệ vô nghiệm.', 'published'),

('g9_v47_c01_12', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_01', 'Chương I. PHƯƠNG TRÌNH VÀ HỆ HAI PHƯƠNG TRÌNH BẬC NHẤT HAI ẨN', 'practice', 'hard', 'v47_CHP_KNTT_9_01_hard_04',
 'Tìm giá trị của tham số $m$ để hệ phương trình $\begin{cases} mx + y = 5 \\ x + my = 5 \end{cases}$ có nghiệm duy nhất $(x; y)$ thỏa mãn $x + y = 2$:',
 '$m = 3$', '$m = 5$', '$m = -4$', '$m = 4$', 'D',
 'Cộng vế theo vế: $(m + 1)(x + y) = 10$. Với $x + y = 2$ ta có $2(m + 1) = 10 \Rightarrow m = 4$ (thỏa mãn $m \ne \pm 1$, khi đó $x = y = 1$).', 'published'),

('g9_v47_c01_13', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_01', 'Chương I. PHƯƠNG TRÌNH VÀ HỆ HAI PHƯƠNG TRÌNH BẬC NHẤT HAI ẨN', 'practice', 'hard', 'v47_CHP_KNTT_9_01_hard_05',
 'Với những giá trị nào của tham số $m$ thì hệ phương trình $\begin{cases} x + y = 7 \\ 2x - y = 3m - 1 \end{cases}$ có nghiệm duy nhất $(x; y)$ thỏa mãn $x > 0$ và $y > 0$?',
 '$-2 < m < 5$', '$m > -2$', '$m < 5$', '$-5 < m < 2$', 'A',
 'Cộng hai phương trình: $3x = 3m + 6 \Rightarrow x = m + 2$, suy ra $y = 7 - x = 5 - m$. Điều kiện $x > 0,\; y > 0 \Leftrightarrow m + 2 > 0$ và $5 - m > 0 \Leftrightarrow -2 < m < 5$.', 'published'),

('g9_v47_c01_14', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_01', 'Chương I. PHƯƠNG TRÌNH VÀ HỆ HAI PHƯƠNG TRÌNH BẬC NHẤT HAI ẨN', 'practice', 'hard', 'v47_CHP_KNTT_9_01_hard_06',
 'Bác Hùng mua một chiếc nồi chiên không dầu và một máy xay sinh tố có tổng giá niêm yết $3\,000\,000$ đồng. Do khuyến mãi, nồi chiên giảm $20\%$ và máy xay giảm $15\%$ nên bác chỉ trả tổng cộng $2\,450\,000$ đồng. Giá niêm yết của nồi chiên không dầu là:',
 '$1\,000\,000$ đồng', '$2\,000\,000$ đồng', '$1\,800\,000$ đồng', '$2\,200\,000$ đồng', 'B',
 'Gọi giá niêm yết nồi chiên, máy xay là $x, y$ (nghìn đồng). Hệ $\begin{cases} x + y = 3000 \\ 0{,}8x + 0{,}85y = 2450 \end{cases} \Rightarrow 0{,}05y = 50 \Rightarrow y = 1000,\; x = 2000$ (tức $2\,000\,000$ đồng).', 'published'),

('g9_v47_c01_15', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_01', 'Chương I. PHƯƠNG TRÌNH VÀ HỆ HAI PHƯƠNG TRÌNH BẬC NHẤT HAI ẨN', 'practice', 'hard', 'v47_CHP_KNTT_9_01_hard_07',
 'Hai đội công nhân cùng làm một đoạn đường thì sau $6$ ngày hoàn thành. Nếu đội I làm riêng trong $4$ ngày rồi nghỉ, đội II làm tiếp $9$ ngày nữa thì xong toàn bộ đoạn đường. Nếu làm riêng một mình, đội I hoàn thành đoạn đường trong bao nhiêu ngày?',
 '$15$ ngày', '$12$ ngày', '$10$ ngày', '$8$ ngày', 'C',
 'Gọi thời gian làm riêng của đội I, II là $x, y$ (ngày). Hệ $\begin{cases} \frac{6}{x} + \frac{6}{y} = 1 \\ \frac{4}{x} + \frac{9}{y} = 1 \end{cases} \Rightarrow \frac{10}{x} = 1 \Rightarrow x = 10$ ngày.', 'published'),

('g9_v47_c01_16', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_01', 'Chương I. PHƯƠNG TRÌNH VÀ HỆ HAI PHƯƠNG TRÌNH BẬC NHẤT HAI ẨN', 'practice', 'hard', 'v47_CHP_KNTT_9_01_hard_08',
 'Quãng đường $AB$ dài $180\text{ km}$. Lúc $7$ giờ, một ô tô đi từ $A$ đến $B$ và một xe máy đi từ $B$ đến $A$, hai xe gặp nhau lúc $9$ giờ. Biết vận tốc ô tô lớn hơn vận tốc xe máy $20\text{ km/h}$, vận tốc của ô tô là:',
 '$35\text{ km/h}$', '$50\text{ km/h}$', '$60\text{ km/h}$', '$55\text{ km/h}$', 'D',
 'Thời gian đến lúc gặp nhau là $9 - 7 = 2$ giờ. Gọi vận tốc ô tô, xe máy là $x, y$ ($\text{km/h}$). Ta có $2(x + y) = 180 \Rightarrow x + y = 90$ và $x - y = 20$, suy ra $x = 55\text{ km/h}$.', 'published'),

('g9_v47_c01_17', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_01', 'Chương I. PHƯƠNG TRÌNH VÀ HỆ HAI PHƯƠNG TRÌNH BẬC NHẤT HAI ẨN', 'practice', 'hard', 'v47_CHP_KNTT_9_01_hard_09',
 'Một xưởng đúc nấu chảy hai loại hợp kim đồng: loại I chứa $60\%$ đồng và loại II chứa $85\%$ đồng để thu được $500\text{ kg}$ hợp kim mới chứa $70\%$ đồng. Khối lượng hợp kim loại I cần dùng là:',
 '$300\text{ kg}$', '$200\text{ kg}$', '$250\text{ kg}$', '$350\text{ kg}$', 'A',
 'Gọi khối lượng hợp kim loại I, II là $x, y$ ($\text{kg}$). Hệ $\begin{cases} x + y = 500 \\ 0{,}6x + 0{,}85y = 0{,}7 \cdot 500 = 350 \end{cases} \Rightarrow 0{,}25y = 50 \Rightarrow y = 200,\; x = 300\text{ kg}$.', 'published'),

('g9_v47_c01_18', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_01', 'Chương I. PHƯƠNG TRÌNH VÀ HỆ HAI PHƯƠNG TRÌNH BẬC NHẤT HAI ẨN', 'practice', 'hard', 'v47_CHP_KNTT_9_01_hard_10',
 'Tìm một số tự nhiên có hai chữ số biết chữ số hàng chục lớn hơn chữ số hàng đơn vị là $3$, và nếu viết thêm chữ số $0$ vào giữa hai chữ số thì được số mới lớn hơn số ban đầu $540$ đơn vị:',
 '$36$', '$63$', '$74$', '$52$', 'B',
 'Gọi số cần tìm là $\overline{ab}$. Ta có $a - b = 3$ và $(100a + b) - (10a + b) = 540 \Rightarrow 90a = 540 \Rightarrow a = 6,\; b = 3$. Vậy số đó là $63$.', 'published'),

('g9_v47_c01_19', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_01', 'Chương I. PHƯƠNG TRÌNH VÀ HỆ HAI PHƯƠNG TRÌNH BẬC NHẤT HAI ẨN', 'practice', 'hard', 'v47_CHP_KNTT_9_01_hard_11',
 'Cho hệ phương trình $\begin{cases} 2x + y = m + 5 \\ x + 2y = m + 1 \end{cases}$ (với $m$ là tham số). Với mọi giá trị của $m$, nghiệm $(x; y)$ của hệ luôn thỏa mãn hệ thức nào sau đây?',
 '$x + y = 4$', '$x - y = 6$', '$x - y = 4$', '$x + y = 6$', 'C',
 'Trừ vế theo vế phương trình thứ nhất cho phương trình thứ hai để khử $m$: $(2x + y) - (x + 2y) = (m + 5) - (m + 1) \Leftrightarrow x - y = 4$.', 'published'),

('g9_v47_c01_20', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_01', 'Chương I. PHƯƠNG TRÌNH VÀ HỆ HAI PHƯƠNG TRÌNH BẬC NHẤT HAI ẨN', 'practice', 'hard', 'v47_CHP_KNTT_9_01_hard_12',
 'Có tất cả bao nhiêu giá trị nguyên của tham số $m$ để hệ phương trình $\begin{cases} mx - y = 3 \\ x + y = 1 \end{cases}$ có nghiệm duy nhất $(x; y)$ mà cả $x$ và $y$ đều là số nguyên?',
 '$3$', '$4$', '$5$', '$6$', 'D',
 'Cộng hai phương trình: $(m + 1)x = 4 \Rightarrow x = \frac{4}{m + 1}$ ($m \ne -1$) và $y = 1 - x$. Để $x, y \in \mathbb{Z}$ thì $m + 1 \in \text{Ư}(4) = \{\pm 1; \pm 2; \pm 4\}$, có $6$ giá trị nguyên của $m$.', 'published');

-- ============================================================================
-- Chương II. PHƯƠNG TRÌNH VÀ BẤT PHƯƠNG TRÌNH BẬC NHẤT MỘT ẨN (CHP_KNTT_9_02)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g9_v47_c02_01', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_02', 'Chương II. PHƯƠNG TRÌNH VÀ BẤT PHƯƠNG TRÌNH BẬC NHẤT MỘT ẨN', 'practice', 'easy', 'v47_CHP_KNTT_9_02_easy_01',
 'Tập nghiệm của phương trình $(x - 5)(2x + 4) = 0$ là:',
 '$\{-5; 2\}$', '$\{5; -2\}$', '$\{5; 2\}$', '$\{-5; -2\}$', 'B',
 'Phương trình tích tương đương $x - 5 = 0 \Leftrightarrow x = 5$ hoặc $2x + 4 = 0 \Leftrightarrow x = -2$. Vậy tập nghiệm là $\{5; -2\}$.', 'published'),

('g9_v47_c02_02', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_02', 'Chương II. PHƯƠNG TRÌNH VÀ BẤT PHƯƠNG TRÌNH BẬC NHẤT MỘT ẨN', 'practice', 'easy', 'v47_CHP_KNTT_9_02_easy_02',
 'Cho hai số thực $a, b$ thỏa mãn $a < b$. Khẳng định nào sau đây là **đúng**?',
 '$-3a < -3b$', '$a - 5 > b - 5$', '$-2a + 1 > -2b + 1$', '$4a > 4b$', 'C',
 'Nhân hai vế của $a < b$ với $-2 < 0$ phải đổi chiều thành $-2a > -2b$, rồi cộng hai vế với $1$ được $-2a + 1 > -2b + 1$.', 'published'),

('g9_v47_c02_03', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_02', 'Chương II. PHƯƠNG TRÌNH VÀ BẤT PHƯƠNG TRÌNH BẬC NHẤT MỘT ẨN', 'practice', 'medium', 'v47_CHP_KNTT_9_02_medium_01',
 'Điều kiện xác định của phương trình $\frac{x + 1}{x - 3} - \frac{2}{x + 1} = \frac{5}{x^2 - 2x - 3}$ là:',
 '$x \ne 3$', '$x \ne -1$', '$x \ne \pm 3$', '$x \ne 3$ và $x \ne -1$', 'D',
 'Vì $x^2 - 2x - 3 = (x - 3)(x + 1)$, mẫu thức khác $0$ khi và chỉ khi $x - 3 \ne 0$ và $x + 1 \ne 0$, tức là $x \ne 3$ và $x \ne -1$.', 'published'),

('g9_v47_c02_04', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_02', 'Chương II. PHƯƠNG TRÌNH VÀ BẤT PHƯƠNG TRÌNH BẬC NHẤT MỘT ẨN', 'practice', 'medium', 'v47_CHP_KNTT_9_02_medium_02',
 'Tổng tất cả các nghiệm của phương trình $x^2 - 9 + (x - 3)(2x + 1) = 0$ bằng:',
 '$\frac{5}{3}$', '$\frac{13}{3}$', '$-\frac{5}{3}$', '$\frac{7}{3}$', 'A',
 'Phân tích thành nhân tử: $(x - 3)(x + 3) + (x - 3)(2x + 1) = (x - 3)(3x + 4) = 0 \Leftrightarrow x = 3$ hoặc $x = -\frac{4}{3}$. Tổng các nghiệm là $3 - \frac{4}{3} = \frac{5}{3}$.', 'published'),

('g9_v47_c02_05', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_02', 'Chương II. PHƯƠNG TRÌNH VÀ BẤT PHƯƠNG TRÌNH BẬC NHẤT MỘT ẨN', 'practice', 'medium', 'v47_CHP_KNTT_9_02_medium_03',
 'Nghiệm của bất phương trình $\frac{2x - 1}{3} > \frac{x + 2}{2}$ là:',
 '$x < 8$', '$x > 8$', '$x > 4$', '$x > 7$', 'B',
 'Nhân hai vế với $6 > 0$: $2(2x - 1) > 3(x + 2) \Leftrightarrow 4x - 2 > 3x + 6 \Leftrightarrow x > 8$.', 'published'),

('g9_v47_c02_06', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_02', 'Chương II. PHƯƠNG TRÌNH VÀ BẤT PHƯƠNG TRÌNH BẬC NHẤT MỘT ẨN', 'practice', 'medium', 'v47_CHP_KNTT_9_02_medium_04',
 'Nghiệm nguyên lớn nhất của bất phương trình $4(x - 1) - 7x > 11$ là:',
 '$-5$', '$-4$', '$-6$', '$6$', 'C',
 'Thu gọn: $-3x - 4 > 11 \Leftrightarrow -3x > 15 \Leftrightarrow x < -5$ (đổi chiều khi chia cho $-3$). Số nguyên lớn nhất nhỏ hơn $-5$ là $-6$.', 'published'),

('g9_v47_c02_07', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_02', 'Chương II. PHƯƠNG TRÌNH VÀ BẤT PHƯƠNG TRÌNH BẬC NHẤT MỘT ẨN', 'practice', 'medium', 'v47_CHP_KNTT_9_02_medium_05',
 'Nghiệm của phương trình $\frac{2}{x - 1} + \frac{3}{x + 1} = \frac{9}{x^2 - 1}$ là:',
 '$x = 1$', '$x = -2$', '$x = 3$', '$x = 2$', 'D',
 'ĐKXĐ: $x \ne \pm 1$. Quy đồng khử mẫu: $2(x + 1) + 3(x - 1) = 9 \Leftrightarrow 5x - 1 = 9 \Leftrightarrow x = 2$ (thỏa mãn ĐKXĐ).', 'published'),

('g9_v47_c02_08', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_02', 'Chương II. PHƯƠNG TRÌNH VÀ BẤT PHƯƠNG TRÌNH BẬC NHẤT MỘT ẨN', 'practice', 'medium', 'v47_CHP_KNTT_9_02_medium_06',
 'Bạn An có $150\,000$ đồng để mua một chiếc ba lô giá $85\,000$ đồng và một số quyển vở giá $9\,000$ đồng mỗi quyển. Hỏi bạn An có thể mua được nhiều nhất bao nhiêu quyển vở?',
 '$7$ quyển', '$8$ quyển', '$6$ quyển', '$9$ quyển', 'A',
 'Gọi số quyển vở là $x$ ($x \in \mathbb{N}$). Ta có $85\,000 + 9\,000x \le 150\,000 \Leftrightarrow 9x \le 65 \Leftrightarrow x \le \frac{65}{9} \approx 7{,}22$. Vậy mua được nhiều nhất $7$ quyển.', 'published'),

('g9_v47_c02_09', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_02', 'Chương II. PHƯƠNG TRÌNH VÀ BẤT PHƯƠNG TRÌNH BẬC NHẤT MỘT ẨN', 'practice', 'hard', 'v47_CHP_KNTT_9_02_hard_01',
 'Số nghiệm của phương trình $\frac{x + 2}{x - 2} - \frac{1}{x} = \frac{2}{x(x - 2)}$ là:',
 '$2$', '$1$', '$0$', '$3$', 'B',
 'ĐKXĐ: $x \ne 0,\; x \ne 2$. Khử mẫu: $x(x + 2) - (x - 2) = 2 \Leftrightarrow x^2 + x = 0 \Leftrightarrow x = 0$ (loại) hoặc $x = -1$ (nhận). Vậy phương trình có $1$ nghiệm.', 'published'),

('g9_v47_c02_10', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_02', 'Chương II. PHƯƠNG TRÌNH VÀ BẤT PHƯƠNG TRÌNH BẬC NHẤT MỘT ẨN', 'practice', 'hard', 'v47_CHP_KNTT_9_02_hard_02',
 'Tập nghiệm của phương trình $\frac{x + 1}{x - 1} - \frac{x - 1}{x + 1} = \frac{4}{x^2 - 1}$ là:',
 '$\{1\}$', '$\{-1; 1\}$', '$\emptyset$', '$\{0\}$', 'C',
 'ĐKXĐ: $x \ne \pm 1$. Khử mẫu: $(x + 1)^2 - (x - 1)^2 = 4 \Leftrightarrow 4x = 4 \Leftrightarrow x = 1$ (không thỏa mãn ĐKXĐ). Vậy phương trình vô nghiệm, tập nghiệm là $\emptyset$.', 'published'),

('g9_v47_c02_11', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_02', 'Chương II. PHƯƠNG TRÌNH VÀ BẤT PHƯƠNG TRÌNH BẬC NHẤT MỘT ẨN', 'practice', 'hard', 'v47_CHP_KNTT_9_02_hard_03',
 'Tích tất cả các nghiệm của phương trình $(2x - 1)^2 - (x + 3)^2 = 0$ bằng:',
 '$\frac{8}{3}$', '$\frac{10}{3}$', '$-\frac{10}{3}$', '$-\frac{8}{3}$', 'D',
 'Dùng hằng đẳng thức hiệu hai bình phương: $[(2x - 1) - (x + 3)][(2x - 1) + (x + 3)] = (x - 4)(3x + 2) = 0 \Leftrightarrow x = 4$ hoặc $x = -\frac{2}{3}$. Tích hai nghiệm là $-\frac{8}{3}$.', 'published'),

('g9_v47_c02_12', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_02', 'Chương II. PHƯƠNG TRÌNH VÀ BẤT PHƯƠNG TRÌNH BẬC NHẤT MỘT ẨN', 'practice', 'hard', 'v47_CHP_KNTT_9_02_hard_04',
 'Nghiệm của bất phương trình $\frac{x - 10}{2024} + \frac{x - 11}{2023} < \frac{x - 12}{2022} + \frac{x - 13}{2021}$ là:',
 '$x > 2034$', '$x < 2034$', '$x > 2024$', '$x < 2014$', 'A',
 'Trừ mỗi phân thức cho $1$ (trừ hai vế cho $2$) rồi chuyển vế: $(x - 2034)\left(\frac{1}{2024} + \frac{1}{2023} - \frac{1}{2022} - \frac{1}{2021}\right) < 0$. Vì biểu thức trong ngoặc âm nên $x - 2034 > 0 \Leftrightarrow x > 2034$.', 'published'),

('g9_v47_c02_13', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_02', 'Chương II. PHƯƠNG TRÌNH VÀ BẤT PHƯƠNG TRÌNH BẬC NHẤT MỘT ẨN', 'practice', 'hard', 'v47_CHP_KNTT_9_02_hard_05',
 'Có tất cả bao nhiêu số nguyên dương $x$ thỏa mãn bất phương trình $\frac{3x - 2}{4} - \frac{x + 1}{3} \le 2$?',
 '$7$', '$6$', '$5$', '$8$', 'B',
 'Nhân hai vế với $12$: $3(3x - 2) - 4(x + 1) \le 24 \Leftrightarrow 5x - 10 \le 24 \Leftrightarrow x \le 6{,}8$. Vì $x$ nguyên dương nên $x \in \{1; 2; 3; 4; 5; 6\}$, có $6$ giá trị.', 'published'),

('g9_v47_c02_14', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_02', 'Chương II. PHƯƠNG TRÌNH VÀ BẤT PHƯƠNG TRÌNH BẬC NHẤT MỘT ẨN', 'practice', 'hard', 'v47_CHP_KNTT_9_02_hard_06',
 'Cho hai số thực dương $a, b$ thỏa mãn $a > b > 0$. Khẳng định nào sau đây **sai**?',
 '$a + 2025 > b + 2025$', '$\frac{1}{a} < \frac{1}{b}$', '$a(b - a) > b(b - a)$', '$a^2 > b^2$', 'C',
 'Vì $a > b$ nên $b - a < 0$. Nhân hai vế của $a > b$ với số âm $(b - a)$ phải đổi chiều thành $a(b - a) < b(b - a)$, do đó khẳng định $a(b - a) > b(b - a)$ sai.', 'published'),

('g9_v47_c02_15', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_02', 'Chương II. PHƯƠNG TRÌNH VÀ BẤT PHƯƠNG TRÌNH BẬC NHẤT MỘT ẨN', 'practice', 'hard', 'v47_CHP_KNTT_9_02_hard_07',
 'Tìm giá trị của tham số $m$ để bất phương trình $(m - 2)x + 3 > 2x - 5$ có tập nghiệm là $x < 4$:',
 '$m = 6$', '$m = -2$', '$m = 4$', '$m = 2$', 'D',
 'Biến đổi thành $(m - 4)x > -8$. Để bất phương trình tương đương $x < 4$, cần $m - 4 < 0$ và $\frac{-8}{m - 4} = 4 \Leftrightarrow m - 4 = -2 \Leftrightarrow m = 2$.', 'published'),

('g9_v47_c02_16', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_02', 'Chương II. PHƯƠNG TRÌNH VÀ BẤT PHƯƠNG TRÌNH BẬC NHẤT MỘT ẨN', 'practice', 'hard', 'v47_CHP_KNTT_9_02_hard_08',
 'Trong học kì I, bạn Minh có $4$ bài kiểm tra thường xuyên (hệ số $1$) đạt các điểm $7;\; 8;\; 8{,}5;\; 7$ và $1$ bài giữa kì (hệ số $2$) đạt $8$ điểm. Để điểm trung bình học kì (gồm cả $1$ bài cuối kì hệ số $3$) đạt ít nhất $8{,}0$ điểm, bài cuối kì bạn Minh cần đạt ít nhất:',
 '$8{,}5$ điểm', '$8{,}0$ điểm', '$9{,}0$ điểm', '$8{,}25$ điểm', 'A',
 'Gọi điểm cuối kì là $x$. Tổng hệ số là $4 + 2 + 3 = 9$. Ta có $\frac{7 + 8 + 8{,}5 + 7 + 2 \cdot 8 + 3x}{9} \ge 8 \Leftrightarrow 46{,}5 + 3x \ge 72 \Leftrightarrow x \ge 8{,}5$.', 'published'),

('g9_v47_c02_17', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_02', 'Chương II. PHƯƠNG TRÌNH VÀ BẤT PHƯƠNG TRÌNH BẬC NHẤT MỘT ẨN', 'practice', 'hard', 'v47_CHP_KNTT_9_02_hard_09',
 'Một cơ sở làm đèn lồng có chi phí cố định $12\,000\,000$ đồng/tháng và chi phí nguyên liệu $35\,000$ đồng/chiếc, bán ra với giá $60\,000$ đồng/chiếc. Để trong tháng có lãi **lớn hơn** $5\,000\,000$ đồng, cơ sở cần bán ít nhất bao nhiêu chiếc đèn lồng?',
 '$680$ chiếc', '$681$ chiếc', '$679$ chiếc', '$700$ chiếc', 'B',
 'Mỗi chiếc đèn lãi $60\,000 - 35\,000 = 25\,000$ đồng. Ta có $25\,000x - 12\,000\,000 > 5\,000\,000 \Leftrightarrow x > 680$. Vì $x \in \mathbb{N}^*$ nên cần bán ít nhất $681$ chiếc.', 'published'),

('g9_v47_c02_18', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_02', 'Chương II. PHƯƠNG TRÌNH VÀ BẤT PHƯƠNG TRÌNH BẬC NHẤT MỘT ẨN', 'practice', 'hard', 'v47_CHP_KNTT_9_02_hard_10',
 'Gói cước A không thu phí thuê bao, giá gọi $1\,500$ đồng/phút; gói cước B thu phí thuê bao $40\,000$ đồng/tháng và giá gọi $1\,000$ đồng/phút. Mỗi tháng cần gọi ít nhất bao nhiêu phút (số nguyên) để dùng gói B tiết kiệm hơn gói A?',
 '$80$ phút', '$79$ phút', '$81$ phút', '$82$ phút', 'C',
 'Gọi số phút gọi là $x$ ($x \in \mathbb{N}^*$). Gói B rẻ hơn gói A khi $40\,000 + 1\,000x < 1\,500x \Leftrightarrow 500x > 40\,000 \Leftrightarrow x > 80$. Vậy cần gọi ít nhất $81$ phút.', 'published'),

('g9_v47_c02_19', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_02', 'Chương II. PHƯƠNG TRÌNH VÀ BẤT PHƯƠNG TRÌNH BẬC NHẤT MỘT ẨN', 'practice', 'hard', 'v47_CHP_KNTT_9_02_hard_11',
 'Tìm giá trị của tham số $m$ để phương trình $\frac{x + m}{x - 2} = 3$ vô nghiệm:',
 '$m = 2$', '$m = -6$', '$m = 4$', '$m = -2$', 'D',
 'ĐKXĐ: $x \ne 2$. Khử mẫu: $x + m = 3(x - 2) \Leftrightarrow x = \frac{m + 6}{2}$. Phương trình vô nghiệm khi nghiệm này vi phạm ĐKXĐ: $\frac{m + 6}{2} = 2 \Leftrightarrow m = -2$.', 'published'),

('g9_v47_c02_20', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_02', 'Chương II. PHƯƠNG TRÌNH VÀ BẤT PHƯƠNG TRÌNH BẬC NHẤT MỘT ẨN', 'practice', 'hard', 'v47_CHP_KNTT_9_02_hard_12',
 'Cho hai số thực $a, b$ thỏa mãn $a + b = 6$. Khẳng định nào sau đây luôn **đúng** về tích $ab$?',
 '$ab \le 9$', '$ab \ge 9$', '$ab < 9$', '$ab \le 6$', 'A',
 'Vì $(a - b)^2 \ge 0$ với mọi $a, b$ nên $(a + b)^2 - 4ab \ge 0 \Leftrightarrow 36 - 4ab \ge 0 \Leftrightarrow ab \le 9$ (dấu bằng xảy ra khi $a = b = 3$).', 'published');

-- ============================================================================
-- Chương III. CĂN BẬC HAI VÀ CĂN BẬC BA (CHP_KNTT_9_03)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g9_v47_c03_01', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_03', 'Chương III. CĂN BẬC HAI VÀ CĂN BẬC BA', 'practice', 'easy', 'v47_CHP_KNTT_9_03_easy_01',
 'Biểu thức $\sqrt{2x - 6}$ xác định khi và chỉ khi:',
 '$x > 3$', '$x \le 3$', '$x \ge 3$', '$x \ne 3$', 'C',
 'Căn thức bậc hai $\sqrt{A}$ xác định khi $A \ge 0$, tức là $2x - 6 \ge 0 \Leftrightarrow x \ge 3$.', 'published'),

('g9_v47_c03_02', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_03', 'Chương III. CĂN BẬC HAI VÀ CĂN BẬC BA', 'practice', 'easy', 'v47_CHP_KNTT_9_03_easy_02',
 'Giá trị của biểu thức $\sqrt[3]{-64} + \sqrt[3]{125}$ bằng:',
 '$9$', '$-1$', '$-9$', '$1$', 'D',
 'Ta có $\sqrt[3]{-64} = -4$ (vì $(-4)^3 = -64$) và $\sqrt[3]{125} = 5$ (vì $5^3 = 125$). Vậy tổng bằng $-4 + 5 = 1$.', 'published'),

('g9_v47_c03_03', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_03', 'Chương III. CĂN BẬC HAI VÀ CĂN BẬC BA', 'practice', 'medium', 'v47_CHP_KNTT_9_03_medium_01',
 'Biểu thức $\frac{1}{\sqrt{5 - x}}$ xác định khi và chỉ khi:',
 '$x < 5$', '$x \le 5$', '$x > 5$', '$x \ne 5$', 'A',
 'Do căn thức nằm ở mẫu nên biểu thức trong căn phải dương hẳn: $5 - x > 0 \Leftrightarrow x < 5$.', 'published'),

('g9_v47_c03_04', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_03', 'Chương III. CĂN BẬC HAI VÀ CĂN BẬC BA', 'practice', 'medium', 'v47_CHP_KNTT_9_03_medium_02',
 'Với $x < 2$, rút gọn biểu thức $A = \sqrt{(x - 2)^2} + x$ ta được:',
 '$2x - 2$', '$2$', '$-2$', '$2 - 2x$', 'B',
 'Ta có $\sqrt{(x - 2)^2} = |x - 2|$. Vì $x < 2$ nên $x - 2 < 0$, suy ra $|x - 2| = 2 - x$. Vậy $A = (2 - x) + x = 2$.', 'published'),

('g9_v47_c03_05', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_03', 'Chương III. CĂN BẬC HAI VÀ CĂN BẬC BA', 'practice', 'medium', 'v47_CHP_KNTT_9_03_medium_03',
 'Kết quả rút gọn của biểu thức $B = 2\sqrt{50} - 3\sqrt{18} + \sqrt{32}$ là:',
 '$3\sqrt{2}$', '$7\sqrt{2}$', '$5\sqrt{2}$', '$4\sqrt{2}$', 'C',
 'Đưa thừa số ra ngoài dấu căn: $B = 2 \cdot 5\sqrt{2} - 3 \cdot 3\sqrt{2} + 4\sqrt{2} = (10 - 9 + 4)\sqrt{2} = 5\sqrt{2}$.', 'published'),

('g9_v47_c03_06', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_03', 'Chương III. CĂN BẬC HAI VÀ CĂN BẬC BA', 'practice', 'medium', 'v47_CHP_KNTT_9_03_medium_04',
 'Trục căn thức ở mẫu của biểu thức $\frac{10}{\sqrt{7} + \sqrt{2}}$ ta được:',
 '$2\sqrt{7} + 2\sqrt{2}$', '$\sqrt{7} - \sqrt{2}$', '$5(\sqrt{7} - \sqrt{2})$', '$2\sqrt{7} - 2\sqrt{2}$', 'D',
 'Nhân cả tử và mẫu với biểu thức liên hợp $\sqrt{7} - \sqrt{2}$: $\frac{10(\sqrt{7} - \sqrt{2})}{7 - 2} = 2\sqrt{7} - 2\sqrt{2}$.', 'published'),

('g9_v47_c03_07', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_03', 'Chương III. CĂN BẬC HAI VÀ CĂN BẬC BA', 'practice', 'medium', 'v47_CHP_KNTT_9_03_medium_05',
 'Nghiệm của phương trình $\sqrt[3]{2x - 5} = -3$ là:',
 '$x = -11$', '$x = 16$', '$x = -16$', 'Vô nghiệm', 'A',
 'Lập phương hai vế (căn bậc ba không cần điều kiện không âm): $2x - 5 = (-3)^3 = -27 \Leftrightarrow 2x = -22 \Leftrightarrow x = -11$.', 'published'),

('g9_v47_c03_08', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_03', 'Chương III. CĂN BẬC HAI VÀ CĂN BẬC BA', 'practice', 'medium', 'v47_CHP_KNTT_9_03_medium_06',
 'Với $a < 0$, đưa thừa số vào trong dấu căn của biểu thức $a\sqrt{-\frac{5}{a}}$ ta được:',
 '$\sqrt{-5a}$', '$-\sqrt{-5a}$', '$\sqrt{5a}$', '$-\sqrt{5a}$', 'B',
 'Vì $a < 0$ nên $a = -\sqrt{a^2}$. Do đó $a\sqrt{-\frac{5}{a}} = -\sqrt{a^2 \cdot \left(-\frac{5}{a}\right)} = -\sqrt{-5a}$.', 'published'),

('g9_v47_c03_09', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_03', 'Chương III. CĂN BẬC HAI VÀ CĂN BẬC BA', 'practice', 'hard', 'v47_CHP_KNTT_9_03_hard_01',
 'Rút gọn biểu thức $C = \sqrt{7 + 4\sqrt{3}} - \sqrt{7 - 4\sqrt{3}}$ ta được:',
 '$4$', '$-2\sqrt{3}$', '$2\sqrt{3}$', '$2$', 'C',
 'Viết $7 \pm 4\sqrt{3} = (2 \pm \sqrt{3})^2$. Do $2 > \sqrt{3}$ nên $C = |2 + \sqrt{3}| - |2 - \sqrt{3}| = (2 + \sqrt{3}) - (2 - \sqrt{3}) = 2\sqrt{3}$.', 'published'),

('g9_v47_c03_10', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_03', 'Chương III. CĂN BẬC HAI VÀ CĂN BẬC BA', 'practice', 'hard', 'v47_CHP_KNTT_9_03_hard_02',
 'Giá trị của biểu thức $D = \sqrt{11 - 6\sqrt{2}} + \frac{2}{\sqrt{2} - 1}$ là:',
 '$5 - \sqrt{2}$', '$1 + \sqrt{2}$', '$5 + 3\sqrt{2}$', '$5 + \sqrt{2}$', 'D',
 'Ta có $\sqrt{11 - 6\sqrt{2}} = \sqrt{(3 - \sqrt{2})^2} = 3 - \sqrt{2}$ và $\frac{2}{\sqrt{2} - 1} = 2(\sqrt{2} + 1) = 2\sqrt{2} + 2$. Cộng lại được $D = 5 + \sqrt{2}$.', 'published'),

('g9_v47_c03_11', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_03', 'Chương III. CĂN BẬC HAI VÀ CĂN BẬC BA', 'practice', 'hard', 'v47_CHP_KNTT_9_03_hard_03',
 'Giá trị của tổng $S = \frac{1}{\sqrt{1} + \sqrt{2}} + \frac{1}{\sqrt{2} + \sqrt{3}} + \frac{1}{\sqrt{3} + \sqrt{4}} + \dots + \frac{1}{\sqrt{24} + \sqrt{25}}$ bằng:',
 '$4$', '$5$', '$6$', '$24$', 'A',
 'Trục căn thức từng số hạng: $\frac{1}{\sqrt{k} + \sqrt{k + 1}} = \sqrt{k + 1} - \sqrt{k}$. Khử liên tiếp ta được $S = \sqrt{25} - \sqrt{1} = 5 - 1 = 4$.', 'published'),

('g9_v47_c03_12', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_03', 'Chương III. CĂN BẬC HAI VÀ CĂN BẬC BA', 'practice', 'hard', 'v47_CHP_KNTT_9_03_hard_04',
 'Tập nghiệm của phương trình $\sqrt{x^2 - 6x + 9} = 5$ là:',
 '$\{8\}$', '$\{-2; 8\}$', '$\{-8; 2\}$', '$\{2; 8\}$', 'B',
 'Phương trình tương đương $\sqrt{(x - 3)^2} = 5 \Leftrightarrow |x - 3| = 5 \Leftrightarrow x - 3 = 5$ hoặc $x - 3 = -5$, suy ra $x \in \{-2; 8\}$.', 'published'),

('g9_v47_c03_13', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_03', 'Chương III. CĂN BẬC HAI VÀ CĂN BẬC BA', 'practice', 'hard', 'v47_CHP_KNTT_9_03_hard_05',
 'Với $x > 0$ và $x \ne 4$, rút gọn biểu thức $P = \left(\frac{1}{\sqrt{x} - 2} + \frac{1}{\sqrt{x} + 2}\right) \cdot \frac{x - 4}{2}$ ta được:',
 '$2\sqrt{x}$', '$\frac{1}{\sqrt{x}}$', '$\sqrt{x}$', '$x$', 'C',
 'Quy đồng trong ngoặc: $P = \frac{(\sqrt{x} + 2) + (\sqrt{x} - 2)}{x - 4} \cdot \frac{x - 4}{2} = \frac{2\sqrt{x}}{x - 4} \cdot \frac{x - 4}{2} = \sqrt{x}$.', 'published'),

('g9_v47_c03_14', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_03', 'Chương III. CĂN BẬC HAI VÀ CĂN BẬC BA', 'practice', 'hard', 'v47_CHP_KNTT_9_03_hard_06',
 'Có tất cả bao nhiêu số nguyên $x \ge 0$ ($x \ne 9$) để biểu thức $Q = \frac{\sqrt{x} + 3}{\sqrt{x} - 3}$ nhận giá trị nguyên?',
 '$4$', '$6$', '$8$', '$7$', 'D',
 'Tách $Q = 1 + \frac{6}{\sqrt{x} - 3}$. Để $Q \in \mathbb{Z}$ thì $\sqrt{x} - 3 \in \text{Ư}(6)$ và $\sqrt{x} - 3 \ge -3$, suy ra $\sqrt{x} - 3 \in \{-3; -2; -1; 1; 2; 3; 6\}$, ứng với $7$ giá trị nguyên của $x$.', 'published'),

('g9_v47_c03_15', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_03', 'Chương III. CĂN BẬC HAI VÀ CĂN BẬC BA', 'practice', 'hard', 'v47_CHP_KNTT_9_03_hard_07',
 'Với $x \ge 0$, giá trị nhỏ nhất của biểu thức $M = x - 4\sqrt{x} + 9$ là:',
 '$5$', '$9$', '$4$', '$1$', 'A',
 'Biến đổi $M = (\sqrt{x})^2 - 4\sqrt{x} + 4 + 5 = (\sqrt{x} - 2)^2 + 5 \ge 5$ với mọi $x \ge 0$. Dấu bằng xảy ra khi $\sqrt{x} = 2 \Leftrightarrow x = 4$.', 'published'),

('g9_v47_c03_16', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_03', 'Chương III. CĂN BẬC HAI VÀ CĂN BẬC BA', 'practice', 'hard', 'v47_CHP_KNTT_9_03_hard_08',
 'Với $x \ge 0$, giá trị lớn nhất của biểu thức $N = \frac{12}{\sqrt{x} + 3}$ đạt được là:',
 'GTLN bằng $12$ tại $x = 0$', 'GTLN bằng $4$ tại $x = 0$', 'GTLN bằng $4$ tại $x = 9$', 'GTLN bằng $3$ tại $x = 1$', 'B',
 'Vì $\sqrt{x} \ge 0$ nên $\sqrt{x} + 3 \ge 3$, suy ra $N = \frac{12}{\sqrt{x} + 3} \le \frac{12}{3} = 4$. Dấu bằng xảy ra khi $x = 0$.', 'published'),

('g9_v47_c03_17', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_03', 'Chương III. CĂN BẬC HAI VÀ CĂN BẬC BA', 'practice', 'hard', 'v47_CHP_KNTT_9_03_hard_09',
 'Chu kì dao động $t$ (giây) của một con lắc đơn dài $l$ (mét) được tính gần đúng bởi công thức $t = 2\sqrt{l}$. Muốn chu kì dao động tăng gấp $3$ lần thì phải tăng chiều dài dây treo lên gấp mấy lần?',
 '$3$ lần', '$6$ lần', '$9$ lần', '$\sqrt{3}$ lần', 'C',
 'Từ $t_1 = 3t$ suy ra $2\sqrt{l_1} = 3 \cdot 2\sqrt{l} \Leftrightarrow \sqrt{l_1} = 3\sqrt{l} \Leftrightarrow l_1 = 9l$. Vậy phải tăng chiều dài dây lên gấp $9$ lần.', 'published'),

('g9_v47_c03_18', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_03', 'Chương III. CĂN BẬC HAI VÀ CĂN BẬC BA', 'practice', 'hard', 'v47_CHP_KNTT_9_03_hard_10',
 'Một bể chứa nước dạng hình lập phương có thể tích $216\text{ m}^3$. Nếu giảm mỗi cạnh của bể đi $1\text{ m}$ thì thể tích của bể giảm đi bao nhiêu mét khối?',
 '$125\text{ m}^3$', '$36\text{ m}^3$', '$108\text{ m}^3$', '$91\text{ m}^3$', 'D',
 'Cạnh bể ban đầu là $a = \sqrt[3]{216} = 6\text{ m}$. Khi giảm đi $1\text{ m}$, cạnh mới là $5\text{ m}$ có thể tích $5^3 = 125\text{ m}^3$, nên thể tích giảm $216 - 125 = 91\text{ m}^3$.', 'published'),

('g9_v47_c03_19', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_03', 'Chương III. CĂN BẬC HAI VÀ CĂN BẬC BA', 'practice', 'hard', 'v47_CHP_KNTT_9_03_hard_11',
 'Trong các khẳng định sau, khẳng định nào **đúng**?',
 'Biểu thức $\sqrt[3]{x - 5}$ xác định với mọi số thực $x$', 'Biểu thức $\sqrt[3]{x - 5}$ chỉ xác định khi $x \ge 5$', 'Với mọi số thực $a$, ta luôn có $\sqrt{a^2} = a$', 'Với mọi số thực $a, b$, ta luôn có $\sqrt{ab} = \sqrt{a} \cdot \sqrt{b}$', 'A',
 'Mọi số thực đều có căn bậc ba nên $\sqrt[3]{x - 5}$ xác định với mọi $x \in \mathbb{R}$. Các câu còn lại sai vì $\sqrt{a^2} = |a|$ và $\sqrt{ab} = \sqrt{a}\sqrt{b}$ cần $a \ge 0,\; b \ge 0$.', 'published'),

('g9_v47_c03_20', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_03', 'Chương III. CĂN BẬC HAI VÀ CĂN BẬC BA', 'practice', 'hard', 'v47_CHP_KNTT_9_03_hard_12',
 'So sánh hai số $A = \sqrt{15} - \sqrt{14}$ và $B = \sqrt{14} - \sqrt{13}$:',
 '$A > B$', '$A < B$', '$A = B$', 'Không so sánh được', 'B',
 'Trục căn ở tử: $A = \frac{1}{\sqrt{15} + \sqrt{14}}$ và $B = \frac{1}{\sqrt{14} + \sqrt{13}}$. Vì $\sqrt{15} + \sqrt{14} > \sqrt{14} + \sqrt{13} > 0$ nên $A < B$.', 'published');

-- ============================================================================
-- Chương IV. HỆ THỨC LƯỢNG TRONG TAM GIÁC VUÔNG (CHP_KNTT_9_04)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g9_v47_c04_01', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_04', 'Chương IV. HỆ THỨC LƯỢNG TRONG TAM GIÁC VUÔNG', 'practice', 'easy', 'v47_CHP_KNTT_9_04_easy_01',
 'Cho $\triangle MNP$ vuông tại $M$. Khẳng định nào sau đây là **đúng**?',
 '$\cos N = \frac{MN}{NP}$', '$\cos N = \frac{MP}{NP}$', '$\tan N = \frac{MN}{MP}$', '$\sin N = \frac{MN}{MP}$', 'A',
 'Trong $\triangle MNP$ vuông tại $M$, cạnh kề góc $N$ là $MN$ và cạnh huyền là $NP$, nên $\cos N = \frac{MN}{NP}$.', 'published'),

('g9_v47_c04_02', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_04', 'Chương IV. HỆ THỨC LƯỢNG TRONG TAM GIÁC VUÔNG', 'practice', 'easy', 'v47_CHP_KNTT_9_04_easy_02',
 'Giá trị của biểu thức $A = 2\sin 30^\circ + \tan 45^\circ$ bằng:',
 '$1$', '$2$', '$\sqrt{3} + 1$', '$3$', 'B',
 'Ta có $\sin 30^\circ = \frac{1}{2}$ và $\tan 45^\circ = 1$, nên $A = 2 \cdot \frac{1}{2} + 1 = 2$.', 'published'),

('g9_v47_c04_03', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_04', 'Chương IV. HỆ THỨC LƯỢNG TRONG TAM GIÁC VUÔNG', 'practice', 'medium', 'v47_CHP_KNTT_9_04_medium_01',
 'Giá trị của biểu thức $M = \cos 28^\circ - \sin 62^\circ + \cot 35^\circ \cdot \cot 55^\circ$ bằng:',
 '$0$', '$2$', '$1$', '$-1$', 'C',
 'Vì $28^\circ + 62^\circ = 90^\circ$ nên $\cos 28^\circ = \sin 62^\circ$; vì $35^\circ + 55^\circ = 90^\circ$ nên $\cot 55^\circ = \tan 35^\circ$. Vậy $M = 0 + \cot 35^\circ \cdot \tan 35^\circ = 1$.', 'published'),

('g9_v47_c04_04', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_04', 'Chương IV. HỆ THỨC LƯỢNG TRONG TAM GIÁC VUÔNG', 'practice', 'medium', 'v47_CHP_KNTT_9_04_medium_02',
 'Cho $\triangle ABC$ vuông tại $A$ có cạnh huyền $BC = 12\text{ cm}$ và $\widehat{C} = 30^\circ$. Độ dài cạnh góc vuông $AC$ là:',
 '$6\text{ cm}$', '$4\sqrt{3}\text{ cm}$', '$12\sqrt{3}\text{ cm}$', '$6\sqrt{3}\text{ cm}$', 'D',
 'Trong $\triangle ABC$ vuông tại $A$: $AC = BC \cdot \cos C = 12 \cdot \cos 30^\circ = 12 \cdot \frac{\sqrt{3}}{2} = 6\sqrt{3}\text{ cm}$.', 'published'),

('g9_v47_c04_05', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_04', 'Chương IV. HỆ THỨC LƯỢNG TRONG TAM GIÁC VUÔNG', 'practice', 'medium', 'v47_CHP_KNTT_9_04_medium_03',
 'Cho góc nhọn $\alpha$. Khẳng định nào sau đây là **sai**?',
 '$\sin\alpha + \cos\alpha = 1$', '$\sin^2\alpha + \cos^2\alpha = 1$', '$\tan\alpha = \frac{\sin\alpha}{\cos\alpha}$', '$\tan\alpha \cdot \cot\alpha = 1$', 'A',
 'Hệ thức đúng là $\sin^2\alpha + \cos^2\alpha = 1$; với góc nhọn $\alpha$ ta luôn có $\sin\alpha + \cos\alpha > 1$ (chẳng hạn $\alpha = 45^\circ$ cho $\sqrt{2} \ne 1$).', 'published'),

('g9_v47_c04_06', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_04', 'Chương IV. HỆ THỨC LƯỢNG TRONG TAM GIÁC VUÔNG', 'practice', 'medium', 'v47_CHP_KNTT_9_04_medium_04',
 'Một cầu trượt ở sân chơi có máng trượt dài $4\sqrt{2}\text{ m}$ nghiêng một góc $45^\circ$ so với mặt đất phẳng. Chiều cao từ đỉnh máng trượt xuống mặt đất là:',
 '$2\sqrt{2}\text{ m}$', '$4\text{ m}$', '$8\text{ m}$', '$4\sqrt{3}\text{ m}$', 'B',
 'Chiều cao từ đỉnh máng trượt xuống mặt đất là $h = 4\sqrt{2} \cdot \sin 45^\circ = 4\sqrt{2} \cdot \frac{\sqrt{2}}{2} = 4\text{ m}$.', 'published'),

('g9_v47_c04_07', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_04', 'Chương IV. HỆ THỨC LƯỢNG TRONG TAM GIÁC VUÔNG', 'practice', 'medium', 'v47_CHP_KNTT_9_04_medium_05',
 'Cho góc nhọn $\beta$ thỏa mãn $\cos\beta = \frac{3}{5}$. Giá trị của $\cot\beta$ bằng:',
 '$\frac{4}{5}$', '$\frac{4}{3}$', '$\frac{3}{4}$', '$\frac{5}{4}$', 'C',
 'Ta có $\sin\beta = \sqrt{1 - \cos^2\beta} = \sqrt{1 - \frac{9}{25}} = \frac{4}{5}$. Suy ra $\cot\beta = \frac{\cos\beta}{\sin\beta} = \frac{3}{4}$.', 'published'),

('g9_v47_c04_08', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_04', 'Chương IV. HỆ THỨC LƯỢNG TRONG TAM GIÁC VUÔNG', 'practice', 'medium', 'v47_CHP_KNTT_9_04_medium_06',
 'Một cây xanh cao $9\text{ m}$ mọc thẳng đứng trên mặt đất phẳng. Khi tia nắng mặt trời tạo với mặt đất một góc $30^\circ$, bóng của cây trên mặt đất dài:',
 '$3\sqrt{3}\text{ m}$', '$18\text{ m}$', '$9\text{ m}$', '$9\sqrt{3}\text{ m}$', 'D',
 'Độ dài bóng cây trên mặt đất là $l = 9 \cdot \cot 30^\circ = 9\sqrt{3}\text{ m}$.', 'published'),

('g9_v47_c04_09', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_04', 'Chương IV. HỆ THỨC LƯỢNG TRONG TAM GIÁC VUÔNG', 'practice', 'hard', 'v47_CHP_KNTT_9_04_hard_01',
 'Giá trị của biểu thức $P = \frac{\sin 32^\circ}{\cos 58^\circ} + \sin^2 18^\circ + \sin^2 72^\circ - \tan 45^\circ$ bằng:',
 '$1$', '$2$', '$0$', '$3$', 'A',
 'Vì $32^\circ + 58^\circ = 90^\circ$ và $18^\circ + 72^\circ = 90^\circ$ nên $\frac{\sin 32^\circ}{\cos 58^\circ} = 1$ và $\sin^2 18^\circ + \cos^2 18^\circ = 1$. Vậy $P = 1 + 1 - 1 = 1$.', 'published'),

('g9_v47_c04_10', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_04', 'Chương IV. HỆ THỨC LƯỢNG TRONG TAM GIÁC VUÔNG', 'practice', 'hard', 'v47_CHP_KNTT_9_04_hard_02',
 'Cho góc nhọn $\alpha$ thỏa mãn $\tan\alpha = 2$. Giá trị của biểu thức $Q = \frac{3\sin\alpha - \cos\alpha}{\sin\alpha + 2\cos\alpha}$ bằng:',
 '$\frac{7}{4}$', '$\frac{5}{4}$', '$\frac{5}{3}$', '$\frac{3}{4}$', 'B',
 'Chia cả tử và mẫu cho $\cos\alpha > 0$: $Q = \frac{3\tan\alpha - 1}{\tan\alpha + 2} = \frac{3 \cdot 2 - 1}{2 + 2} = \frac{5}{4}$.', 'published'),

('g9_v47_c04_11', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_04', 'Chương IV. HỆ THỨC LƯỢNG TRONG TAM GIÁC VUÔNG', 'practice', 'hard', 'v47_CHP_KNTT_9_04_hard_03',
 'Một khúc sông rộng $120\text{ m}$. Một chiếc thuyền chèo qua sông bị dòng nước đẩy xiên nên đường đi của thuyền tạo với bờ sông một góc $60^\circ$. Quãng đường thực tế chiếc thuyền đã đi qua sông là:',
 '$60\sqrt{3}\text{ m}$', '$240\text{ m}$', '$80\sqrt{3}\text{ m}$', '$120\sqrt{3}\text{ m}$', 'C',
 'Quãng đường thuyền đi là cạnh huyền tam giác vuông có cạnh đối góc $60^\circ$ bằng $120\text{ m}$: $d = \frac{120}{\sin 60^\circ} = \frac{240}{\sqrt{3}} = 80\sqrt{3}\text{ m}$.', 'published'),

('g9_v47_c04_12', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_04', 'Chương IV. HỆ THỨC LƯỢNG TRONG TAM GIÁC VUÔNG', 'practice', 'hard', 'v47_CHP_KNTT_9_04_hard_04',
 'Cho $\triangle ABC$ vuông tại $A$, đường cao $AH = 6\text{ cm}$ và $\widehat{B} = 60^\circ$. Độ dài cạnh huyền $BC$ là:',
 '$4\sqrt{3}\text{ cm}$', '$12\text{ cm}$', '$6\sqrt{3}\text{ cm}$', '$8\sqrt{3}\text{ cm}$', 'D',
 'Trong $\triangle ABH$ vuông tại $H$: $AB = \frac{AH}{\sin 60^\circ} = 4\sqrt{3}\text{ cm}$. Trong $\triangle ABC$ vuông tại $A$: $BC = \frac{AB}{\cos 60^\circ} = 8\sqrt{3}\text{ cm}$.', 'published'),

('g9_v47_c04_13', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_04', 'Chương IV. HỆ THỨC LƯỢNG TRONG TAM GIÁC VUÔNG', 'practice', 'hard', 'v47_CHP_KNTT_9_04_hard_05',
 'Cho hình thang cân $ABCD$ ($AB \parallel CD$) có đáy nhỏ $AB = 6\text{ cm}$, cạnh bên $AD = 8\text{ cm}$ và $\widehat{D} = 60^\circ$. Diện tích hình thang $ABCD$ là:',
 '$32\sqrt{3}\text{ cm}^2$', '$40\sqrt{3}\text{ cm}^2$', '$80\sqrt{3}\text{ cm}^2$', '$48\sqrt{3}\text{ cm}^2$', 'B',
 'Kẻ $AH \perp CD$: $DH = 8\cos 60^\circ = 4\text{ cm}$ và $AH = 8\sin 60^\circ = 4\sqrt{3}\text{ cm}$. Đáy lớn $CD = 6 + 2 \cdot 4 = 14\text{ cm}$, nên $S = \frac{(6 + 14) \cdot 4\sqrt{3}}{2} = 40\sqrt{3}\text{ cm}^2$.', 'published'),

('g9_v47_c04_14', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_04', 'Chương IV. HỆ THỨC LƯỢNG TRONG TAM GIÁC VUÔNG', 'practice', 'hard', 'v47_CHP_KNTT_9_04_hard_06',
 'Từ đỉnh $A$ của một tòa nhà cao $18\text{ m}$, người ta nhìn thấy chân $D$ của một tháp truyền hình đối diện với góc hạ $45^\circ$ và nhìn thấy đỉnh $C$ của tháp đó với góc nâng $30^\circ$ (chân hai công trình nằm trên cùng mặt phẳng ngang). Chiều cao của tháp truyền hình là:',
 '$(18 + 6\sqrt{3})\text{ m}$', '$(18 + 18\sqrt{3})\text{ m}$', '$(18 + 9\sqrt{3})\text{ m}$', '$24\sqrt{3}\text{ m}$', 'A',
 'Kẻ $AH \perp CD$ ($HD = 18\text{ m}$). Ta có $AH = HD \cot 45^\circ = 18\text{ m}$ và $CH = AH \tan 30^\circ = 6\sqrt{3}\text{ m}$. Vậy $CD = 18 + 6\sqrt{3}\text{ m}$.', 'published'),

('g9_v47_c04_15', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_04', 'Chương IV. HỆ THỨC LƯỢNG TRONG TAM GIÁC VUÔNG', 'practice', 'hard', 'v47_CHP_KNTT_9_04_hard_07',
 'Giá trị của tổng $S = \sin^2 10^\circ + \sin^2 20^\circ + \sin^2 30^\circ + \dots + \sin^2 80^\circ$ bằng:',
 '$8$', '$3{,}5$', '$4{,}5$', '$4$', 'D',
 'Ghép $8$ số hạng thành $4$ cặp góc phụ nhau: $(\sin^2 10^\circ + \sin^2 80^\circ) + \dots + (\sin^2 40^\circ + \sin^2 50^\circ) = 1 + 1 + 1 + 1 = 4$.', 'published'),

('g9_v47_c04_16', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_04', 'Chương IV. HỆ THỨC LƯỢNG TRONG TAM GIÁC VUÔNG', 'practice', 'hard', 'v47_CHP_KNTT_9_04_hard_08',
 'Cho góc nhọn $\alpha$ thỏa mãn $\sin\alpha + \cos\alpha = \frac{7}{5}$. Giá trị của tích $\sin\alpha \cdot \cos\alpha$ bằng:',
 '$\frac{24}{25}$', '$\frac{7}{25}$', '$\frac{12}{25}$', '$\frac{14}{25}$', 'C',
 'Bình phương hai vế: $\sin^2\alpha + 2\sin\alpha\cos\alpha + \cos^2\alpha = \frac{49}{25} \Rightarrow 1 + 2\sin\alpha\cos\alpha = \frac{49}{25} \Rightarrow \sin\alpha\cos\alpha = \frac{12}{25}$.', 'published'),

('g9_v47_c04_17', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_04', 'Chương IV. HỆ THỨC LƯỢNG TRONG TAM GIÁC VUÔNG', 'practice', 'hard', 'v47_CHP_KNTT_9_04_hard_09',
 'Cho $\triangle ABC$ có $AB = 10\text{ cm}$, $\widehat{B} = 60^\circ$ và $\widehat{C} = 45^\circ$. Độ dài cạnh $BC$ bằng:',
 '$(5 + 5\sqrt{3})\text{ cm}$', '$(5\sqrt{3} + 10)\text{ cm}$', '$10\sqrt{3}\text{ cm}$', '$(5 + 5\sqrt{2})\text{ cm}$', 'A',
 'Kẻ đường cao $AH \perp BC$. Ta có $BH = 10\cos 60^\circ = 5\text{ cm}$, $AH = 10\sin 60^\circ = 5\sqrt{3}\text{ cm}$ và $HC = AH\cot 45^\circ = 5\sqrt{3}\text{ cm}$. Vậy $BC = 5 + 5\sqrt{3}\text{ cm}$.', 'published'),

('g9_v47_c04_18', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_04', 'Chương IV. HỆ THỨC LƯỢNG TRONG TAM GIÁC VUÔNG', 'practice', 'hard', 'v47_CHP_KNTT_9_04_hard_10',
 'Rút gọn biểu thức $E = \frac{1}{\cos^2\alpha} - \tan^2\alpha$ (với $0^\circ < \alpha < 90^\circ$) ta được kết quả là:',
 '$0$', '$\sin^2\alpha$', '$1$', '$\cos^2\alpha$', 'C',
 'Thay $\tan\alpha = \frac{\sin\alpha}{\cos\alpha}$: $E = \frac{1 - \sin^2\alpha}{\cos^2\alpha} = \frac{\cos^2\alpha}{\cos^2\alpha} = 1$.', 'published'),

('g9_v47_c04_19', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_04', 'Chương IV. HỆ THỨC LƯỢNG TRONG TAM GIÁC VUÔNG', 'practice', 'hard', 'v47_CHP_KNTT_9_04_hard_11',
 'Từ đỉnh một vách đá cao $60\text{ m}$ so với mực nước biển, người quan sát thấy hai chiếc thuyền thẳng hàng với chân vách đá ở cùng một phía với các góc hạ lần lượt là $30^\circ$ và $45^\circ$. Khoảng cách giữa hai chiếc thuyền bằng:',
 '$60(\sqrt{3} + 1)\text{ m}$', '$30\sqrt{3}\text{ m}$', '$60\sqrt{3}\text{ m}$', '$60(\sqrt{3} - 1)\text{ m}$', 'D',
 'Khoảng cách hai thuyền đến chân vách đá lần lượt là $60\cot 30^\circ = 60\sqrt{3}\text{ m}$ và $60\cot 45^\circ = 60\text{ m}$. Hiệu khoảng cách là $60(\sqrt{3} - 1)\text{ m}$.', 'published'),

('g9_v47_c04_20', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_04', 'Chương IV. HỆ THỨC LƯỢNG TRONG TAM GIÁC VUÔNG', 'practice', 'hard', 'v47_CHP_KNTT_9_04_hard_12',
 'Cho hình chữ nhật $ABCD$ có $AB = 6\text{ cm}$ và góc tạo bởi đường chéo $AC$ với cạnh $AD$ bằng $30^\circ$. Chu vi của hình chữ nhật $ABCD$ là:',
 '$(6 + 6\sqrt{3})\text{ cm}$', '$(12 + 12\sqrt{3})\text{ cm}$', '$(12 + 4\sqrt{3})\text{ cm}$', '$24\text{ cm}$', 'B',
 'Trong $\triangle ADC$ vuông tại $D$ có $DC = 6\text{ cm}$ và $\widehat{CAD} = 30^\circ$: $AD = 6\cot 30^\circ = 6\sqrt{3}\text{ cm}$. Chu vi là $2(6 + 6\sqrt{3}) = 12 + 12\sqrt{3}\text{ cm}$.', 'published');

-- ============================================================================
-- Chương V. ĐƯỜNG TRÒN (CHP_KNTT_9_05)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g9_v47_c05_01', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_05', 'Chương V. ĐƯỜNG TRÒN', 'practice', 'easy', 'v47_CHP_KNTT_9_05_easy_01',
 'Khẳng định nào sau đây là **đúng** về đường tròn $(O; R)$?',
 'Đường tròn chỉ có duy nhất một trục đối xứng', 'Mọi dây của đường tròn đều đi qua tâm $O$', 'Trong các dây của đường tròn, đường kính là dây có độ dài lớn nhất', 'Đường tròn không có tâm đối xứng', 'C',
 'Đường tròn có tâm đối xứng $O$, có vô số trục đối xứng (mọi đường thẳng qua $O$), và đường kính luôn là dây lớn nhất ($d \le 2R$).', 'published'),

('g9_v47_c05_02', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_05', 'Chương V. ĐƯỜNG TRÒN', 'practice', 'easy', 'v47_CHP_KNTT_9_05_easy_02',
 'Cho đường tròn $(O; 5\text{ cm})$ và đường thẳng $a$. Biết khoảng cách từ tâm $O$ đến đường thẳng $a$ bằng $5\text{ cm}$. Vị trí tương đối của đường thẳng $a$ và đường tròn $(O)$ là:',
 'Cắt nhau tại hai điểm phân biệt', 'Không giao nhau', 'Trùng nhau', 'Tiếp xúc nhau', 'D',
 'Khoảng cách từ tâm đến đường thẳng bằng bán kính ($d = R = 5\text{ cm}$) nên đường thẳng $a$ tiếp xúc với đường tròn $(O)$.', 'published'),

('g9_v47_c05_03', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_05', 'Chương V. ĐƯỜNG TRÒN', 'practice', 'medium', 'v47_CHP_KNTT_9_05_medium_01',
 'Cho đường tròn $(O; 13\text{ cm})$. Một dây cung $CD$ cách tâm $O$ một khoảng bằng $5\text{ cm}$. Độ dài dây $CD$ là:',
 '$24\text{ cm}$', '$12\text{ cm}$', '$18\text{ cm}$', '$26\text{ cm}$', 'A',
 'Kẻ $OH \perp CD$ ($H$ là trung điểm $CD$). Theo Pythagore: $CH = \sqrt{13^2 - 5^2} = 12\text{ cm}$, nên $CD = 2CH = 24\text{ cm}$.', 'published'),

('g9_v47_c05_04', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_05', 'Chương V. ĐƯỜNG TRÒN', 'practice', 'medium', 'v47_CHP_KNTT_9_05_medium_02',
 'Cho đường tròn $(O)$ có hai điểm $A, B$ sao cho góc ở tâm $\widehat{AOB} = 110^\circ$. Điểm $M$ nằm trên cung lớn $AB$. Số đo góc nội tiếp $\widehat{AMB}$ bằng:',
 '$110^\circ$', '$55^\circ$', '$70^\circ$', '$125^\circ$', 'B',
 'Góc nội tiếp $\widehat{AMB}$ và góc ở tâm $\widehat{AOB}$ cùng chắn cung nhỏ $AB$, nên $\widehat{AMB} = \frac{1}{2}\widehat{AOB} = 55^\circ$.', 'published'),

('g9_v47_c05_05', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_05', 'Chương V. ĐƯỜNG TRÒN', 'practice', 'medium', 'v47_CHP_KNTT_9_05_medium_03',
 'Cho hai đường tròn $(O; 8\text{ cm})$ và $(O''; 5\text{ cm})$ có khoảng cách hai tâm $OO'' = 10\text{ cm}$. Vị trí tương đối của hai đường tròn là:',
 'Ngoài nhau', 'Tiếp xúc ngoài', 'Cắt nhau', 'Đựng nhau', 'C',
 'Ta có $R - r = 8 - 5 = 3\text{ cm}$ và $R + r = 13\text{ cm}$. Vì $3 < 10 < 13$ nên hai đường tròn cắt nhau.', 'published'),

('g9_v47_c05_06', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_05', 'Chương V. ĐƯỜNG TRÒN', 'practice', 'medium', 'v47_CHP_KNTT_9_05_medium_04',
 'Cho đường tròn $(O)$ đường kính $AB = 10\text{ cm}$. Điểm $C$ thuộc đường tròn $(O)$ sao cho $AC = 6\text{ cm}$. Độ dài đoạn thẳng $BC$ bằng:',
 '$4\text{ cm}$', '$5\text{ cm}$', '$6\sqrt{2}\text{ cm}$', '$8\text{ cm}$', 'D',
 'Góc nội tiếp $\widehat{ACB}$ chắn nửa đường tròn nên $\widehat{ACB} = 90^\circ$. Theo Pythagore: $BC = \sqrt{10^2 - 6^2} = 8\text{ cm}$.', 'published'),

('g9_v47_c05_07', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_05', 'Chương V. ĐƯỜNG TRÒN', 'practice', 'medium', 'v47_CHP_KNTT_9_05_medium_05',
 'Một cung tròn của đường tròn bán kính $R = 9\text{ cm}$ có độ dài bằng $3\pi\text{ cm}$. Số đo của cung tròn đó là:',
 '$60^\circ$', '$30^\circ$', '$90^\circ$', '$120^\circ$', 'A',
 'Từ công thức $l = \frac{\pi R n}{180}$ ta có $3\pi = \frac{\pi \cdot 9 \cdot n}{180} \Rightarrow n = 60^\circ$.', 'published'),

('g9_v47_c05_08', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_05', 'Chương V. ĐƯỜNG TRÒN', 'practice', 'medium', 'v47_CHP_KNTT_9_05_medium_06',
 'Một chiếc bánh pizza hình tròn có bán kính $12\text{ cm}$ được cắt đều thành $8$ miếng hình quạt tròn bằng nhau. Diện tích bề mặt của mỗi miếng bánh là:',
 '$12\pi\text{ cm}^2$', '$18\pi\text{ cm}^2$', '$24\pi\text{ cm}^2$', '$36\pi\text{ cm}^2$', 'B',
 'Mỗi miếng bánh có góc ở tâm $n = \frac{360^\circ}{8} = 45^\circ$, nên diện tích là $S = \frac{\pi \cdot 12^2 \cdot 45}{360} = 18\pi\text{ cm}^2$.', 'published'),

('g9_v47_c05_09', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_05', 'Chương V. ĐƯỜNG TRÒN', 'practice', 'hard', 'v47_CHP_KNTT_9_05_hard_01',
 'Từ điểm $M$ nằm ngoài đường tròn $(O; 4\text{ cm})$, kẻ hai tiếp tuyến $MA, MB$ ($A, B$ là các tiếp điểm) sao cho $OM = 8\text{ cm}$. Số đo góc $\widehat{AMB}$ bằng:',
 '$30^\circ$', '$90^\circ$', '$60^\circ$', '$120^\circ$', 'C',
 'Trong $\triangle OAM$ vuông tại $A$: $\sin\widehat{AMO} = \frac{OA}{OM} = \frac{4}{8} = \frac{1}{2} \Rightarrow \widehat{AMO} = 30^\circ$. Vì $MO$ là tia phân giác $\widehat{AMB}$ nên $\widehat{AMB} = 60^\circ$.', 'published'),

('g9_v47_c05_10', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_05', 'Chương V. ĐƯỜNG TRÒN', 'practice', 'hard', 'v47_CHP_KNTT_9_05_hard_02',
 'Cho đường tròn $(O; 5\text{ cm})$ có hai dây song song $AB = 6\text{ cm}$ và $CD = 8\text{ cm}$ nằm ở **hai phía khác nhau** đối với tâm $O$. Khoảng cách giữa hai dây $AB$ và $CD$ bằng:',
 '$1\text{ cm}$', '$5\text{ cm}$', '$6\text{ cm}$', '$7\text{ cm}$', 'D',
 'Khoảng cách từ $O$ đến $AB$ và $CD$ lần lượt là $\sqrt{5^2 - 3^2} = 4\text{ cm}$ và $\sqrt{5^2 - 4^2} = 3\text{ cm}$. Vì hai dây nằm hai phía của tâm $O$ nên khoảng cách giữa chúng là $4 + 3 = 7\text{ cm}$.', 'published'),

('g9_v47_c05_11', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_05', 'Chương V. ĐƯỜNG TRÒN', 'practice', 'hard', 'v47_CHP_KNTT_9_05_hard_03',
 'Cho hai đường tròn $(O; 6\text{ cm})$ và $(O''; 2\text{ cm})$. Để hai đường tròn **không có điểm chung**, khoảng cách $d = OO''$ giữa hai tâm phải thỏa mãn điều kiện nào sau đây?',
 '$d > 8\text{ cm}$ hoặc $0 \le d < 4\text{ cm}$', '$d > 8\text{ cm}$', '$4\text{ cm} < d < 8\text{ cm}$', '$d \ge 8\text{ cm}$ hoặc $d \le 4\text{ cm}$', 'A',
 'Hai đường tròn không giao nhau khi chúng ở ngoài nhau ($d > R + r = 8\text{ cm}$) hoặc đựng nhau ($0 \le d < R - r = 4\text{ cm}$).', 'published'),

('g9_v47_c05_12', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_05', 'Chương V. ĐƯỜNG TRÒN', 'practice', 'hard', 'v47_CHP_KNTT_9_05_hard_04',
 'Một đĩa nhạc hình tròn có đường kính ngoài là $12\text{ cm}$ và phần lỗ tròn đồng tâm ở giữa có đường kính $4\text{ cm}$. Diện tích phần mặt đĩa (hình vành khuyên) là:',
 '$128\pi\text{ cm}^2$', '$32\pi\text{ cm}^2$', '$16\pi\text{ cm}^2$', '$40\pi\text{ cm}^2$', 'B',
 'Bán kính ngoài $R = 6\text{ cm}$, bán kính trong $r = 2\text{ cm}$. Diện tích hình vành khuyên là $S = \pi(R^2 - r^2) = \pi(36 - 4) = 32\pi\text{ cm}^2$.', 'published'),

('g9_v47_c05_13', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_05', 'Chương V. ĐƯỜNG TRÒN', 'practice', 'hard', 'v47_CHP_KNTT_9_05_hard_05',
 'Cho hai đường tròn $(O; 5\text{ cm})$ và $(O''; 5\text{ cm})$ cắt nhau tại $A$ và $B$ sao cho $OO'' = 6\text{ cm}$. Độ dài dây chung $AB$ là:',
 '$4\text{ cm}$', '$6\text{ cm}$', '$10\text{ cm}$', '$8\text{ cm}$', 'D',
 'Đường nối tâm $OO''$ vuông góc với $AB$ tại trung điểm $H$, và do hai bán kính bằng nhau nên $OH = \frac{OO''}{2} = 3\text{ cm}$. Suy ra $AH = \sqrt{5^2 - 3^2} = 4\text{ cm} \Rightarrow AB = 8\text{ cm}$.', 'published'),

('g9_v47_c05_14', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_05', 'Chương V. ĐƯỜNG TRÒN', 'practice', 'hard', 'v47_CHP_KNTT_9_05_hard_06',
 'Cho đường tròn $(O)$ và dây $AB$ bằng bán kính $R$. Lấy điểm $C$ nằm trên cung nhỏ $AB$ ($C$ khác $A, B$). Số đo góc nội tiếp $\widehat{ACB}$ là:',
 '$30^\circ$', '$60^\circ$', '$150^\circ$', '$120^\circ$', 'C',
 'Vì $\triangle OAB$ đều nên $\widehat{AOB} = 60^\circ$, suy ra số đo cung lớn $AB$ bằng $360^\circ - 60^\circ = 300^\circ$. Góc nội tiếp $\widehat{ACB}$ chắn cung lớn $AB$ nên $\widehat{ACB} = \frac{300^\circ}{2} = 150^\circ$.', 'published'),

('g9_v47_c05_15', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_05', 'Chương V. ĐƯỜNG TRÒN', 'practice', 'hard', 'v47_CHP_KNTT_9_05_hard_07',
 'Một hình quạt tròn có bán kính $R = 8\text{ cm}$ và độ dài cung tròn tương ứng là $l = 5\pi\text{ cm}$. Diện tích của hình quạt tròn đó là:',
 '$40\pi\text{ cm}^2$', '$20\pi\text{ cm}^2$', '$10\pi\text{ cm}^2$', '$16\pi\text{ cm}^2$', 'B',
 'Áp dụng công thức liên hệ giữa diện tích quạt và độ dài cung: $S = \frac{l \cdot R}{2} = \frac{5\pi \cdot 8}{2} = 20\pi\text{ cm}^2$.', 'published'),

('g9_v47_c05_16', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_05', 'Chương V. ĐƯỜNG TRÒN', 'practice', 'hard', 'v47_CHP_KNTT_9_05_hard_08',
 'Từ điểm $M$ nằm ngoài đường tròn $(O; 3\text{ cm})$ với $OM = 5\text{ cm}$, kẻ hai tiếp tuyến $MA, MB$ đến đường tròn ($A, B$ là các tiếp điểm). Diện tích tứ giác $OAMB$ bằng:',
 '$12\text{ cm}^2$', '$6\text{ cm}^2$', '$15\text{ cm}^2$', '$24\text{ cm}^2$', 'A',
 'Trong $\triangle OAM$ vuông tại $A$: $MA = \sqrt{5^2 - 3^2} = 4\text{ cm}$. Do $\triangle OAM = \triangle OBM$ nên $S_{OAMB} = 2 \cdot \frac{1}{2} OA \cdot MA = 3 \cdot 4 = 12\text{ cm}^2$.', 'published'),

('g9_v47_c05_17', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_05', 'Chương V. ĐƯỜNG TRÒN', 'practice', 'hard', 'v47_CHP_KNTT_9_05_hard_09',
 'Kim phút của một chiếc đồng hồ treo tường dài $15\text{ cm}$. Trong $20$ phút, đầu kim phút vạch nên một cung tròn có độ dài bằng:',
 '$5\pi\text{ cm}$', '$10\pi\text{ cm}$', '$15\pi\text{ cm}$', '$20\pi\text{ cm}$', 'B',
 'Trong $20$ phút, kim phút quay được góc ở tâm $n = \frac{20}{60} \cdot 360^\circ = 120^\circ$. Độ dài cung tròn là $l = \frac{\pi \cdot 15 \cdot 120}{180} = 10\pi\text{ cm}$.', 'published'),

('g9_v47_c05_18', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_05', 'Chương V. ĐƯỜNG TRÒN', 'practice', 'hard', 'v47_CHP_KNTT_9_05_hard_10',
 'Từ điểm $M$ nằm ngoài đường tròn $(O; 5\text{ cm})$, kẻ hai tiếp tuyến $MA, MB$ vuông góc với nhau ($A, B$ là các tiếp điểm). Độ dài dây $AB$ bằng:',
 '$5\text{ cm}$', '$10\text{ cm}$', '$5\sqrt{3}\text{ cm}$', '$5\sqrt{2}\text{ cm}$', 'D',
 'Tứ giác $OAMB$ có $\widehat{A} = \widehat{B} = \widehat{M} = 90^\circ$ và $OA = OB = 5\text{ cm}$ nên là hình vuông cạnh $5\text{ cm}$. Đường chéo $AB = 5\sqrt{2}\text{ cm}$.', 'published'),

('g9_v47_c05_19', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_05', 'Chương V. ĐƯỜNG TRÒN', 'practice', 'hard', 'v47_CHP_KNTT_9_05_hard_11',
 'Cho hai đường tròn $(O; 9\text{ cm})$ và $(O''; 4\text{ cm})$ tiếp xúc ngoài tại $A$. Kẻ tiếp tuyến chung ngoài $BC$ với $B \in (O)$ và $C \in (O'')$. Độ dài đoạn thẳng $BC$ bằng:',
 '$12\text{ cm}$', '$13\text{ cm}$', '$10\text{ cm}$', '$6\sqrt{2}\text{ cm}$', 'A',
 'Ta có $OO'' = 9 + 4 = 13\text{ cm}$. Kẻ $O''H \perp OB$ thì $OH = 9 - 4 = 5\text{ cm}$ và $BC = O''H = \sqrt{13^2 - 5^2} = 12\text{ cm}$.', 'published'),

('g9_v47_c05_20', 9, 'CRS_KNTT_9', 'CHP_KNTT_9_05', 'Chương V. ĐƯỜNG TRÒN', 'practice', 'hard', 'v47_CHP_KNTT_9_05_hard_12',
 'Một mảnh đất hình tròn tâm $O$, bán kính $R = 6\text{ m}$. Người ta dựng một hàng rào thẳng theo dây cung $AB$ sao cho $\widehat{AOB} = 60^\circ$. Diện tích phần đất nhỏ hơn (giới hạn bởi hàng rào $AB$ và cung nhỏ $AB$) là:',
 '$(6\pi - 18)\text{ m}^2$', '$(12\pi - 9\sqrt{3})\text{ m}^2$', '$(6\pi - 9\sqrt{3})\text{ m}^2$', '$(6\pi - 18\sqrt{3})\text{ m}^2$', 'C',
 'Diện tích hình quạt $OAB$ là $\frac{\pi \cdot 6^2 \cdot 60}{360} = 6\pi\text{ m}^2$. Vì $\triangle OAB$ đều cạnh $6\text{ m}$ nên $S_{\triangle OAB} = 9\sqrt{3}\text{ m}^2$. Hiệu hai diện tích là $(6\pi - 9\sqrt{3})\text{ m}^2$.', 'published');
