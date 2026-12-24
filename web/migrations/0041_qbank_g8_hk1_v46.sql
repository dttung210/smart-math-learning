-- Plan 3 - Stage 3.1 (v46.0): Grade 8 (Toán 8 - KNTT HK1: Chương I..V) Question Bank Expansion
-- Adds 100 verified SGK Toán 8 KNTT questions across CHP_KNTT_8_01..05
-- Distribution per chapter: 2 easy + 6 medium + 12 hard = 20 (total: 10 easy, 30 medium, 60 hard)
-- Balanced correct_opt: 25 A, 25 B, 25 C, 25 D (5 A, 5 B, 5 C, 5 D per chapter)
-- Audited & merged by qbank-verifier from 0041a (60 rows) + 0041b (40 rows)

-- ============================================================================
-- Chương I. ĐA THỨC (CHP_KNTT_8_01)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g8_v46_c01_01', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_01', 'Chương I. ĐA THỨC', 'practice', 'easy', 'v46_CHP_KNTT_8_01_easy_01',
 'Trong các biểu thức sau, biểu thức nào **không phải** là đơn thức?',
 '$3x^2y - 1$', '$-\frac{5}{2}x^3y^2$', '$0$', '$7xy^4$', 'A',
 'Biểu thức $3x^2y - 1$ chứa phép trừ giữa hai hạng tử nên là đa thức chứ không phải đơn thức; số $0$ là đơn thức không.', 'published'),

('g8_v46_c01_02', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_01', 'Chương I. ĐA THỨC', 'practice', 'easy', 'v46_CHP_KNTT_8_01_easy_02',
 'Hệ số và bậc của đơn thức $-\frac{3}{4}x^2y^3z$ lần lượt là:',
 '$-\frac{3}{4}$ và $5$', '$-\frac{3}{4}$ và $6$', '$\frac{3}{4}$ và $6$', '$-\frac{3}{4}$ và $3$', 'B',
 'Đơn thức đã thu gọn có hệ số là $-\frac{3}{4}$ và bậc bằng tổng số mũ các biến: $2 + 3 + 1 = 6$ (chú ý $z = z^1$).', 'published'),

('g8_v46_c01_03', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_01', 'Chương I. ĐA THỨC', 'practice', 'medium', 'v46_CHP_KNTT_8_01_medium_01',
 'Bậc của đa thức $P = 4x^3y^2 - 2xy^3 + 5x^2y - 4x^3y^2 + 7$ là:',
 '$5$', '$3$', '$4$', '$2$', 'C',
 'Thu gọn: $P = (4x^3y^2 - 4x^3y^2) - 2xy^3 + 5x^2y + 7 = -2xy^3 + 5x^2y + 7$. Hạng tử bậc cao nhất là $-2xy^3$ có bậc $1 + 3 = 4$.', 'published'),

('g8_v46_c01_04', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_01', 'Chương I. ĐA THỨC', 'practice', 'medium', 'v46_CHP_KNTT_8_01_medium_02',
 'Thu gọn tổng các đơn thức đồng dạng $A = 5x^2y - \frac{3}{2}x^2y + \frac{1}{2}x^2y - 2x^2y$ ta được:',
 '$3x^2y$', '$x^2y$', '$4x^2y$', '$2x^2y$', 'D',
 'Cộng các hệ số: $\left(5 - \frac{3}{2} + \frac{1}{2} - 2\right)x^2y = (5 - 1 - 2)x^2y = 2x^2y$.', 'published'),

('g8_v46_c01_05', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_01', 'Chương I. ĐA THỨC', 'practice', 'medium', 'v46_CHP_KNTT_8_01_medium_03',
 'Cho $A = 2x^2 - 3xy + 4y^2$ và $B = -x^2 + 5xy - 2y^2$. Đa thức $A - B$ bằng:',
 '$3x^2 - 8xy + 6y^2$', '$x^2 + 2xy + 2y^2$', '$3x^2 + 2xy + 6y^2$', '$3x^2 - 8xy + 2y^2$', 'A',
 'Đổi dấu các hạng tử của $B$ rồi thu gọn: $A - B = (2x^2 + x^2) + (-3xy - 5xy) + (4y^2 + 2y^2) = 3x^2 - 8xy + 6y^2$.', 'published'),

('g8_v46_c01_06', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_01', 'Chương I. ĐA THỨC', 'practice', 'medium', 'v46_CHP_KNTT_8_01_medium_04',
 'Kết quả của phép nhân $-2xy(3x^2 - xy + 4y^2)$ là:',
 '$-6x^3y - 2x^2y^2 - 8xy^3$', '$-6x^3y + 2x^2y^2 - 8xy^3$', '$-6x^2y + 2x^2y^2 - 8xy^3$', '$6x^3y - 2x^2y^2 + 8xy^3$', 'B',
 'Nhân $-2xy$ lần lượt với từng hạng tử (lưu ý dấu trừ): $-6x^3y + 2x^2y^2 - 8xy^3$.', 'published'),

('g8_v46_c01_07', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_01', 'Chương I. ĐA THỨC', 'practice', 'medium', 'v46_CHP_KNTT_8_01_medium_05',
 'Một khu đất hình chữ nhật có chiều dài $4x + 5\text{ (m)}$ và chiều rộng $2x - 1\text{ (m)}$ (với $x > 1$). Đa thức biểu thị diện tích khu đất đó là:',
 '$8x^2 + 14x - 5\text{ (m}^2)$', '$8x^2 + 6x + 5\text{ (m}^2)$', '$8x^2 + 6x - 5\text{ (m}^2)$', '$6x + 4\text{ (m}^2)$', 'C',
 'Diện tích khu đất là $(4x + 5)(2x - 1) = 8x^2 - 4x + 10x - 5 = 8x^2 + 6x - 5\text{ (m}^2)$.', 'published'),

('g8_v46_c01_08', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_01', 'Chương I. ĐA THỨC', 'practice', 'medium', 'v46_CHP_KNTT_8_01_medium_06',
 'Kết quả của phép chia $(12x^4y^3 - 8x^3y^2 + 4x^2y^2) : (-4x^2y^2)$ là:',
 '$-3x^2y + 2x$', '$-3x^2y - 2x - 1$', '$3x^2y - 2x + 1$', '$-3x^2y + 2x - 1$', 'D',
 'Chia từng hạng tử cho $-4x^2y^2$: $-3x^2y + 2x - 1$ (lưu ý $4x^2y^2 : (-4x^2y^2) = -1$).', 'published'),

('g8_v46_c01_09', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_01', 'Chương I. ĐA THỨC', 'practice', 'hard', 'v46_CHP_KNTT_8_01_hard_01',
 'Tìm giá trị của $m$ để đa thức $Q = (m - 3)x^3y^2 + 2x^2y^2 - 5xy + 4$ có bậc bằng $4$:',
 '$m = 3$', '$m = 0$', '$m = -3$', '$m \ne 3$', 'A',
 'Hạng tử $(m - 3)x^3y^2$ có bậc $5$; để $Q$ có bậc $4$ (ứng với $2x^2y^2$), hệ số bậc $5$ phải triệt tiêu: $m - 3 = 0 \Rightarrow m = 3$.', 'published'),

('g8_v46_c01_10', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_01', 'Chương I. ĐA THỨC', 'practice', 'hard', 'v46_CHP_KNTT_8_01_hard_02',
 'Giá trị của biểu thức $K = (2x - 3)(3x + 1) - 6x(x - 1) + x + 5$ bằng:',
 '$8$', '$2$', '$-2$', '$2x + 2$', 'B',
 'Khai triển: $K = (6x^2 - 7x - 3) - (6x^2 - 6x) + x + 5 = 2$, không phụ thuộc vào giá trị của $x$.', 'published'),

('g8_v46_c01_11', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_01', 'Chương I. ĐA THỨC', 'practice', 'hard', 'v46_CHP_KNTT_8_01_hard_03',
 'Tìm $x$ thỏa mãn $(3x - 2)(2x + 5) - (6x + 1)(x + 1) = 9$:',
 '$x = 3$', '$x = -5$', '$x = 5$', '$x = \frac{11}{4}$', 'C',
 'Khai triển hai tích: $(6x^2 + 11x - 10) - (6x^2 + 7x + 1) = 9 \Leftrightarrow 4x - 11 = 9 \Leftrightarrow x = 5$.', 'published'),

('g8_v46_c01_12', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_01', 'Chương I. ĐA THỨC', 'practice', 'hard', 'v46_CHP_KNTT_8_01_hard_04',
 'Có tất cả bao nhiêu số tự nhiên $n$ ($n \ge 1$) để đa thức $A = 5x^6y^4 - 7x^4y^6$ chia hết cho đơn thức $B = 2x^ny^{n - 1}$?',
 '$2$', '$3$', '$5$', '$4$', 'D',
 'Điều kiện chia hết cho từng hạng tử là $n \le 4$ và $n - 1 \le 4$ (tức $n \le 5$). Kết hợp $n \in \mathbb{N},\; n \ge 1$ được $n \in \{1;\; 2;\; 3;\; 4\}$, có $4$ giá trị.', 'published'),

('g8_v46_c01_13', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_01', 'Chương I. ĐA THỨC', 'practice', 'hard', 'v46_CHP_KNTT_8_01_hard_05',
 'Tập hợp tất cả các số tự nhiên $n$ để đa thức $P = 6x^{n + 1}y^5 - 4x^5y^4$ chia hết cho đơn thức $Q = 2x^3y^n$ là:',
 '$\{2;\; 3;\; 4\}$', '$\{3;\; 4\}$', '$\{2;\; 3;\; 4;\; 5\}$', '$\{1;\; 2;\; 3;\; 4\}$', 'A',
 'Để $P$ chia hết cho $Q$, cần $n + 1 \ge 3 \Rightarrow n \ge 2$ và $n \le 4$ (đồng thời $n \le 5$). Vậy $n \in \{2;\; 3;\; 4\}$.', 'published'),

('g8_v46_c01_14', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_01', 'Chương I. ĐA THỨC', 'practice', 'hard', 'v46_CHP_KNTT_8_01_hard_06',
 'Cho hai đa thức $A, B$ thỏa mãn $A + B = 4x^2y - 3xy^2 + 6$ và $A - B = 2x^2y + 5xy^2 - 2$. Giá trị của đa thức $A$ tại $x = -1$ và $y = 2$ là:',
 '$12$', '$4$', '$-4$', '$8$', 'B',
 'Cộng vế theo vế ta có $2A = 6x^2y + 2xy^2 + 4 \Rightarrow A = 3x^2y + xy^2 + 2$. Thay $x = -1,\; y = 2$ được $A = 6 - 4 + 2 = 4$.', 'published'),

('g8_v46_c01_15', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_01', 'Chương I. ĐA THỨC', 'practice', 'hard', 'v46_CHP_KNTT_8_01_hard_07',
 'Một mảnh vườn hình chữ nhật có chiều dài $3x + 2\text{ (m)}$ và chiều rộng $2x + 1\text{ (m)}$ ($x > 1$). Người ta làm một lối đi rộng $1\text{ m}$ chạy sát dọc theo một chiều dài và một chiều rộng của khu vườn (lối đi hình chữ L). Đa thức biểu thị diện tích phần đất trồng cây còn lại là:',
 '$6x^2 + 5x\text{ (m}^2)$', '$6x^2 + 2x + 1\text{ (m}^2)$', '$6x^2 + 2x\text{ (m}^2)$', '$6x^2 + 7x + 1\text{ (m}^2)$', 'C',
 'Phần đất trồng cây là hình chữ nhật có kích thước $(3x + 2) - 1 = 3x + 1\text{ (m)}$ và $(2x + 1) - 1 = 2x\text{ (m)}$, nên diện tích là $2x(3x + 1) = 6x^2 + 2x\text{ (m}^2)$.', 'published'),

('g8_v46_c01_16', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_01', 'Chương I. ĐA THỨC', 'practice', 'hard', 'v46_CHP_KNTT_8_01_hard_08',
 'Rút gọn biểu thức $E = (6x^3y^2 - 9x^2y^3) : (3xy) - 2x(xy - 2y^2)$ ta được:',
 '$-7xy^2$', '$4x^2y + xy^2$', '$-xy^2$', '$xy^2$', 'D',
 'Thực hiện phép chia rồi nhân và thu gọn: $E = (2x^2y - 3xy^2) - (2x^2y - 4xy^2) = xy^2$.', 'published'),

('g8_v46_c01_17', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_01', 'Chương I. ĐA THỨC', 'practice', 'hard', 'v46_CHP_KNTT_8_01_hard_09',
 'Biết $(2x - 3)(ax + b) = 6x^2 - 5x - 6$ đúng với mọi $x$. Giá trị của tổng $a + b$ bằng:',
 '$5$', '$1$', '$-1$', '$6$', 'A',
 'Khai triển vế trái: $2ax^2 + (2b - 3a)x - 3b = 6x^2 - 5x - 6$. Đồng nhất hệ số được $a = 3,\; b = 2$, nên $a + b = 5$.', 'published'),

('g8_v46_c01_18', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_01', 'Chương I. ĐA THỨC', 'practice', 'hard', 'v46_CHP_KNTT_8_01_hard_10',
 'Giá trị của biểu thức $H = (x + 2y)(2x - y) - 2x(x + y) + y(2y - x) + 7$ tại $x = 2025$ và $y = -100$ là:',
 '$0$', '$7$', '$-7$', '$14$', 'B',
 'Khai triển: $H = (2x^2 + 3xy - 2y^2) - (2x^2 + 2xy) + (2y^2 - xy) + 7 = 7$, không phụ thuộc vào $x$ và $y$.', 'published'),

('g8_v46_c01_19', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_01', 'Chương I. ĐA THỨC', 'practice', 'hard', 'v46_CHP_KNTT_8_01_hard_11',
 'Một bể cá dạng hình hộp chữ nhật có thể tích là $V = 12x^3y + 18x^2y^2 - 6x^2y\text{ (cm}^3)$ và diện tích đáy là $S = 6x^2y\text{ (cm}^2)$ (với $x, y > 1$). Đa thức biểu thị chiều cao của bể cá là:',
 '$2x + 3y\text{ (cm)}$', '$2x + 3y + 1\text{ (cm)}$', '$2x + 3y - 1\text{ (cm)}$', '$2xy + 3y - 1\text{ (cm)}$', 'C',
 'Chiều cao bể cá bằng $h = V : S = (12x^3y + 18x^2y^2 - 6x^2y) : (6x^2y) = 2x + 3y - 1\text{ (cm)}$.', 'published'),

('g8_v46_c01_20', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_01', 'Chương I. ĐA THỨC', 'practice', 'hard', 'v46_CHP_KNTT_8_01_hard_12',
 'Cho $3$ số tự nhiên liên tiếp. Biết tích của hai số sau lớn hơn tích của hai số đầu là $34$. Số lớn nhất trong $3$ số đó là:',
 '$16$', '$17$', '$19$', '$18$', 'D',
 'Gọi $3$ số tự nhiên liên tiếp là $n,\; n + 1,\; n + 2$. Ta có $(n + 1)(n + 2) - n(n + 1) = 34 \Leftrightarrow 2n + 2 = 34 \Leftrightarrow n = 16$, nên số lớn nhất là $18$.', 'published');

-- ============================================================================
-- Chương II. HẰNG ĐẲNG THỨC ĐÁNG NHỚ VÀ ỨNG DỤNG (CHP_KNTT_8_02)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g8_v46_c02_01', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_02', 'Chương II. HẰNG ĐẲNG THỨC ĐÁNG NHỚ VÀ ỨNG DỤNG', 'practice', 'easy', 'v46_CHP_KNTT_8_02_easy_01',
 'Khai triển hằng đẳng thức $(2x - 3)^2$ ta được:',
 '$4x^2 - 12x + 9$', '$4x^2 - 6x + 9$', '$2x^2 - 12x + 9$', '$4x^2 - 12x - 9$', 'A',
 'Áp dụng bình phương của một hiệu: $(2x - 3)^2 = (2x)^2 - 2 \cdot 2x \cdot 3 + 3^2 = 4x^2 - 12x + 9$.', 'published'),

('g8_v46_c02_02', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_02', 'Chương II. HẰNG ĐẲNG THỨC ĐÁNG NHỚ VÀ ỨNG DỤNG', 'practice', 'easy', 'v46_CHP_KNTT_8_02_easy_02',
 'Trong các đẳng thức sau, đẳng thức nào **sai**?',
 '$a^3 + b^3 = (a + b)(a^2 - ab + b^2)$', '$(a - b)^3 = a^3 - 3a^2b - 3ab^2 - b^3$', '$a^2 - b^2 = (a - b)(a + b)$', '$(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$', 'B',
 'Hằng đẳng thức đúng là $(a - b)^3 = a^3 - 3a^2b + 3ab^2 - b^3$ (hạng tử $3ab^2$ mang dấu cộng).', 'published'),

('g8_v46_c02_03', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_02', 'Chương II. HẰNG ĐẲNG THỨC ĐÁNG NHỚ VÀ ỨNG DỤNG', 'practice', 'medium', 'v46_CHP_KNTT_8_02_medium_01',
 'Tính nhanh giá trị của biểu thức $99^2 + 2 \cdot 99 + 1$ bằng hằng đẳng thức ta được:',
 '$9\,801$', '$9\,900$', '$10\,000$', '$10\,201$', 'C',
 'Áp dụng bình phương của một tổng: $99^2 + 2 \cdot 99 \cdot 1 + 1^2 = (99 + 1)^2 = 100^2 = 10\,000$.', 'published'),

('g8_v46_c02_04', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_02', 'Chương II. HẰNG ĐẲNG THỨC ĐÁNG NHỚ VÀ ỨNG DỤNG', 'practice', 'medium', 'v46_CHP_KNTT_8_02_medium_02',
 'Giá trị của tích $78 \cdot 82$ tính nhanh bằng hằng đẳng thức là:',
 '$6\,404$', '$6\,392$', '$6\,384$', '$6\,396$', 'D',
 'Viết thành hiệu hai bình phương: $78 \cdot 82 = (80 - 2)(80 + 2) = 80^2 - 2^2 = 6\,400 - 4 = 6\,396$.', 'published'),

('g8_v46_c02_05', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_02', 'Chương II. HẰNG ĐẲNG THỨC ĐÁNG NHỚ VÀ ỨNG DỤNG', 'practice', 'medium', 'v46_CHP_KNTT_8_02_medium_03',
 'Phân tích đa thức $3x^2 - 12y^2$ thành nhân tử ta được:',
 '$3(x - 2y)(x + 2y)$', '$3(x - 4y)(x + 4y)$', '$(3x - 2y)(3x + 2y)$', '$3(x - 2y)^2$', 'A',
 'Đặt nhân tử chung rồi dùng hiệu hai bình phương: $3x^2 - 12y^2 = 3(x^2 - 4y^2) = 3(x - 2y)(x + 2y)$.', 'published'),

('g8_v46_c02_06', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_02', 'Chương II. HẰNG ĐẲNG THỨC ĐÁNG NHỚ VÀ ỨNG DỤNG', 'practice', 'medium', 'v46_CHP_KNTT_8_02_medium_04',
 'Phân tích đa thức $x^2 - 3x + xy - 3y$ thành nhân tử ta được:',
 '$(x + 3)(x - y)$', '$(x - 3)(x + y)$', '$(x - 3)(x - y)$', '$(x + 3)(x + y)$', 'B',
 'Nhóm hạng tử: $(x^2 - 3x) + (xy - 3y) = x(x - 3) + y(x - 3) = (x - 3)(x + y)$.', 'published'),

('g8_v46_c02_07', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_02', 'Chương II. HẰNG ĐẲNG THỨC ĐÁNG NHỚ VÀ ỨNG DỤNG', 'practice', 'medium', 'v46_CHP_KNTT_8_02_medium_05',
 'Tất cả các giá trị của $x$ thỏa mãn $(x - 2)^2 = 9$ là:',
 '$x = 5$', '$x = 5$ hoặc $x = -5$', '$x = 5$ hoặc $x = -1$', '$x = 11$ hoặc $x = -7$', 'C',
 'Chuyển vế dùng hiệu hai bình phương: $(x - 2)^2 - 3^2 = 0 \Leftrightarrow (x - 5)(x + 1) = 0 \Leftrightarrow x = 5$ hoặc $x = -1$.', 'published'),

('g8_v46_c02_08', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_02', 'Chương II. HẰNG ĐẲNG THỨC ĐÁNG NHỚ VÀ ỨNG DỤNG', 'practice', 'medium', 'v46_CHP_KNTT_8_02_medium_06',
 'Một bể bơi hình vuông có cạnh $x\text{ (m)}$ ($x > 4$). Người ta mở rộng một cạnh thêm $4\text{ m}$ và thu hẹp cạnh kề nó đi $4\text{ m}$ để thành bể hình chữ nhật. So với diện tích ban đầu, diện tích bể bơi mới thay đổi như thế nào?',
 'Không thay đổi', 'Tăng thêm $16\text{ m}^2$', 'Giảm đi $8\text{ m}^2$', 'Giảm đi $16\text{ m}^2$', 'D',
 'Diện tích mới là $(x + 4)(x - 4) = x^2 - 16\text{ (m}^2)$, giảm đi $16\text{ m}^2$ so với diện tích ban đầu $x^2$.', 'published'),

('g8_v46_c02_09', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_02', 'Chương II. HẰNG ĐẲNG THỨC ĐÁNG NHỚ VÀ ỨNG DỤNG', 'practice', 'hard', 'v46_CHP_KNTT_8_02_hard_01',
 'Cho hai số $x, y$ thỏa mãn $x + y = 5$ và $xy = 4$. Giá trị của biểu thức $x^3 + y^3$ bằng:',
 '$65$', '$125$', '$85$', '$185$', 'A',
 'Ta có $x^3 + y^3 = (x + y)^3 - 3xy(x + y) = 5^3 - 3 \cdot 4 \cdot 5 = 125 - 60 = 65$.', 'published'),

('g8_v46_c02_10', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_02', 'Chương II. HẰNG ĐẲNG THỨC ĐÁNG NHỚ VÀ ỨNG DỤNG', 'practice', 'hard', 'v46_CHP_KNTT_8_02_hard_02',
 'Cho ba số $x, y, z$ thỏa mãn $x + y + z = 6$ và $xy + yz + zx = 11$. Giá trị của $x^2 + y^2 + z^2$ là:',
 '$25$', '$14$', '$22$', '$58$', 'B',
 'Từ $(x + y + z)^2 = x^2 + y^2 + z^2 + 2(xy + yz + zx)$, suy ra $x^2 + y^2 + z^2 = 6^2 - 2 \cdot 11 = 14$.', 'published'),

('g8_v46_c02_11', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_02', 'Chương II. HẰNG ĐẲNG THỨC ĐÁNG NHỚ VÀ ỨNG DỤNG', 'practice', 'hard', 'v46_CHP_KNTT_8_02_hard_03',
 'Giá trị nhỏ nhất của biểu thức $A = x^2 - 6x + 14$ là:',
 '$3$', '$14$', '$5$', '$-5$', 'C',
 'Viết dưới dạng bình phương: $A = (x^2 - 6x + 9) + 5 = (x - 3)^2 + 5 \ge 5$ với mọi $x$, đạt được khi $x = 3$.', 'published'),

('g8_v46_c02_12', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_02', 'Chương II. HẰNG ĐẲNG THỨC ĐÁNG NHỚ VÀ ỨNG DỤNG', 'practice', 'hard', 'v46_CHP_KNTT_8_02_hard_04',
 'Giá trị lớn nhất của biểu thức $M = -2x^2 + 8x - 3$ là:',
 '$-3$', '$2$', '$11$', '$5$', 'D',
 'Ta có $M = -2(x^2 - 4x + 4) + 5 = -2(x - 2)^2 + 5 \le 5$ với mọi $x$, đạt được khi $x = 2$.', 'published'),

('g8_v46_c02_13', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_02', 'Chương II. HẰNG ĐẲNG THỨC ĐÁNG NHỚ VÀ ỨNG DỤNG', 'practice', 'hard', 'v46_CHP_KNTT_8_02_hard_05',
 'Giá trị nhỏ nhất của biểu thức $P = x^2 + 4y^2 - 2x + 4y + 9$ là:',
 '$7$', '$9$', '$5$', '$6$', 'A',
 'Nhóm thành tổng hai bình phương: $P = (x - 1)^2 + (2y + 1)^2 + 7 \ge 7$, dấu bằng xảy ra khi $x = 1$ và $y = -\frac{1}{2}$.', 'published'),

('g8_v46_c02_14', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_02', 'Chương II. HẰNG ĐẲNG THỨC ĐÁNG NHỚ VÀ ỨNG DỤNG', 'practice', 'hard', 'v46_CHP_KNTT_8_02_hard_06',
 'Phân tích đa thức $x^2 - 7x + 12$ thành nhân tử ta được:',
 '$(x + 3)(x + 4)$', '$(x - 3)(x - 4)$', '$(x - 2)(x - 6)$', '$(x - 3)(x + 4)$', 'B',
 'Tách hạng tử bậc nhất: $x^2 - 3x - 4x + 12 = x(x - 3) - 4(x - 3) = (x - 3)(x - 4)$.', 'published'),

('g8_v46_c02_15', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_02', 'Chương II. HẰNG ĐẲNG THỨC ĐÁNG NHỚ VÀ ỨNG DỤNG', 'practice', 'hard', 'v46_CHP_KNTT_8_02_hard_07',
 'Phân tích đa thức $2x^2 - 2y^2 - 6x + 6y$ thành nhân tử ta được:',
 '$2(x + y)(x - y - 3)$', '$2(x - y)(x + y + 3)$', '$2(x - y)(x + y - 3)$', '$(x - y)(2x + 2y - 3)$', 'C',
 'Đặt $2$ và nhóm hạng tử: $2\bigl[(x^2 - y^2) - 3(x - y)\bigr] = 2(x - y)(x + y - 3)$.', 'published'),

('g8_v46_c02_16', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_02', 'Chương II. HẰNG ĐẲNG THỨC ĐÁNG NHỚ VÀ ỨNG DỤNG', 'practice', 'hard', 'v46_CHP_KNTT_8_02_hard_08',
 'Tổng tất cả các giá trị của $x$ thỏa mãn $x^3 - 3x^2 - 4x + 12 = 0$ bằng:',
 '$7$', '$5$', '$1$', '$3$', 'D',
 'Phân tích nhân tử: $x^2(x - 3) - 4(x - 3) = (x - 3)(x - 2)(x + 2) = 0 \Rightarrow x \in \{3;\; 2;\; -2\}$, tổng bằng $3$.', 'published'),

('g8_v46_c02_17', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_02', 'Chương II. HẰNG ĐẲNG THỨC ĐÁNG NHỚ VÀ ỨNG DỤNG', 'practice', 'hard', 'v46_CHP_KNTT_8_02_hard_09',
 'Giá trị của biểu thức $N = x^3 - 9x^2 + 27x - 27$ tại $x = 13$ là:',
 '$1\,000$', '$1\,331$', '$729$', '$100$', 'A',
 'Nhận dạng lập phương của một hiệu: $N = (x - 3)^3$. Tại $x = 13$, $N = (13 - 3)^3 = 10^3 = 1\,000$.', 'published'),

('g8_v46_c02_18', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_02', 'Chương II. HẰNG ĐẲNG THỨC ĐÁNG NHỚ VÀ ỨNG DỤNG', 'practice', 'hard', 'v46_CHP_KNTT_8_02_hard_10',
 'Giá trị của biểu thức $S = 20^2 - 19^2 + 18^2 - 17^2 + \dots + 2^2 - 1^2$ bằng:',
 '$190$', '$210$', '$200$', '$420$', 'B',
 'Áp dụng $a^2 - b^2 = (a - b)(a + b)$ cho từng cặp: $S = (20 + 19) + (18 + 17) + \dots + (2 + 1) = \frac{20 \cdot 21}{2} = 210$.', 'published'),

('g8_v46_c02_19', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_02', 'Chương II. HẰNG ĐẲNG THỨC ĐÁNG NHỚ VÀ ỨNG DỤNG', 'practice', 'hard', 'v46_CHP_KNTT_8_02_hard_11',
 'Từ một tấm tôn hình vuông cạnh $25\text{ cm}$, người ta cắt bỏ $4$ hình vuông nhỏ bằng nhau ở $4$ góc, mỗi hình vuông nhỏ có cạnh $5\text{ cm}$. Diện tích phần tôn còn lại là:',
 '$600\text{ cm}^2$', '$500\text{ cm}^2$', '$525\text{ cm}^2$', '$400\text{ cm}^2$', 'C',
 'Diện tích còn lại là $25^2 - 4 \cdot 5^2 = 25^2 - 10^2 = (25 - 10)(25 + 10) = 15 \cdot 35 = 525\text{ cm}^2$.', 'published'),

('g8_v46_c02_20', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_02', 'Chương II. HẰNG ĐẲNG THỨC ĐÁNG NHỚ VÀ ỨNG DỤNG', 'practice', 'hard', 'v46_CHP_KNTT_8_02_hard_12',
 'Với mọi số nguyên $n$, biểu thức $E = (2n + 3)^2 - 9$ luôn chia hết cho số nào sau đây?',
 '$6$', '$12$', '$16$', '$8$', 'D',
 '$E = (2n + 3 - 3)(2n + 3 + 3) = 4n(n + 3)$. Vì $n$ và $n + 3$ khác tính chẵn lẻ nên $n(n + 3)$ chia hết cho $2$, suy ra $E$ luôn chia hết cho $8$.', 'published');

-- ============================================================================
-- Chương III. TỨ GIÁC (CHP_KNTT_8_03)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g8_v46_c03_01', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_03', 'Chương III. TỨ GIÁC', 'practice', 'easy', 'v46_CHP_KNTT_8_03_easy_01',
 'Trong một tứ giác $ABCD$, tổng số đo bốn góc $\widehat{A} + \widehat{B} + \widehat{C} + \widehat{D}$ luôn bằng:',
 '$360^\circ$', '$180^\circ$', '$270^\circ$', '$540^\circ$', 'A',
 'Theo định lí về tổng các góc của một tứ giác, tổng bốn góc trong của mọi tứ giác luôn bằng $360^\circ$.', 'published'),

('g8_v46_c03_02', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_03', 'Chương III. TỨ GIÁC', 'practice', 'easy', 'v46_CHP_KNTT_8_03_easy_02',
 'Hình bình hành có thêm điều kiện nào sau đây thì trở thành **hình chữ nhật**?',
 'Hai đường chéo vuông góc với nhau', 'Hai đường chéo bằng nhau', 'Hai cạnh kề bằng nhau', 'Một đường chéo là phân giác của một góc', 'B',
 'Hình bình hành có hai đường chéo bằng nhau là hình chữ nhật; ba điều kiện còn lại là dấu hiệu nhận biết hình thoi.', 'published'),

('g8_v46_c03_03', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_03', 'Chương III. TỨ GIÁC', 'practice', 'medium', 'v46_CHP_KNTT_8_03_medium_01',
 'Trong các khẳng định sau, khẳng định nào **sai**?',
 'Hình thang có hai đường chéo bằng nhau là hình thang cân', 'Hình thang có hai góc kề một đáy bằng nhau là hình thang cân', 'Hình thang có hai cạnh bên bằng nhau là hình thang cân', 'Trong hình thang cân, hai cạnh bên bằng nhau', 'C',
 'Hình thang có hai cạnh bên bằng nhau chưa chắc là hình thang cân vì có thể là hình bình hành không có góc vuông.', 'published'),

('g8_v46_c03_04', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_03', 'Chương III. TỨ GIÁC', 'practice', 'medium', 'v46_CHP_KNTT_8_03_medium_02',
 'Cho tứ giác $ABCD$ có số đo các góc $\widehat{A},\; \widehat{B},\; \widehat{C},\; \widehat{D}$ tỉ lệ lần lượt với $1;\; 2;\; 3;\; 4$. Số đo góc lớn nhất của tứ giác là:',
 '$108^\circ$', '$120^\circ$', '$136^\circ$', '$144^\circ$', 'D',
 'Tổng số phần bằng nhau là $1 + 2 + 3 + 4 = 10$, ứng với $360^\circ$. Góc lớn nhất là $\widehat{D} = \frac{4}{10} \cdot 360^\circ = 144^\circ$.', 'published'),

('g8_v46_c03_05', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_03', 'Chương III. TỨ GIÁC', 'practice', 'medium', 'v46_CHP_KNTT_8_03_medium_03',
 'Cho tam giác $ABC$ vuông tại $A$ có cạnh huyền $BC = 18\text{ cm}$. Gọi $M$ là trung điểm của $BC$. Độ dài đường trung tuyến $AM$ bằng:',
 '$9\text{ cm}$', '$18\text{ cm}$', '$6\text{ cm}$', '$12\text{ cm}$', 'A',
 'Trong tam giác vuông, đường trung tuyến ứng với cạnh huyền bằng nửa cạnh huyền: $AM = \frac{BC}{2} = \frac{18}{2} = 9\text{ cm}$.', 'published'),

('g8_v46_c03_06', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_03', 'Chương III. TỨ GIÁC', 'practice', 'medium', 'v46_CHP_KNTT_8_03_medium_04',
 'Cho hình thoi $ABCD$ có $\widehat{BAD} = 110^\circ$. Số đo góc $\widehat{ABD}$ bằng:',
 '$55^\circ$', '$35^\circ$', '$70^\circ$', '$45^\circ$', 'B',
 'Trong hình thoi $ABCD$, $AB = AD$ nên $\triangle ABD$ cân tại $A$, suy ra $\widehat{ABD} = \frac{180^\circ - 110^\circ}{2} = 35^\circ$.', 'published'),

('g8_v46_c03_07', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_03', 'Chương III. TỨ GIÁC', 'practice', 'medium', 'v46_CHP_KNTT_8_03_medium_05',
 'Một chiếc diều hình thoi có độ dài hai thanh nẹp chéo là $40\text{ cm}$ và $60\text{ cm}$. Diện tích giấy cần dùng để dán kín mặt diều (không tính phần mép dán) là:',
 '$2\,400\text{ cm}^2$', '$1\,000\text{ cm}^2$', '$1\,200\text{ cm}^2$', '$600\text{ cm}^2$', 'C',
 'Diện tích hình thoi bằng nửa tích hai đường chéo: $S = \frac{1}{2} \cdot 40 \cdot 60 = 1\,200\text{ cm}^2$.', 'published'),

('g8_v46_c03_08', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_03', 'Chương III. TỨ GIÁC', 'practice', 'medium', 'v46_CHP_KNTT_8_03_medium_06',
 'Tứ giác có hai đường chéo bằng nhau, vuông góc với nhau và cắt nhau tại trung điểm của mỗi đường là:',
 'Hình chữ nhật nhưng không phải hình vuông', 'Hình thoi nhưng không phải hình vuông', 'Hình thang cân', 'Hình vuông', 'D',
 'Hai đường chéo cắt nhau tại trung điểm mỗi đường là hình bình hành; thêm bằng nhau (hình chữ nhật) và vuông góc (hình thoi) nên là hình vuông.', 'published'),

('g8_v46_c03_09', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_03', 'Chương III. TỨ GIÁC', 'practice', 'hard', 'v46_CHP_KNTT_8_03_hard_01',
 'Cho tứ giác $ABCD$ có $\widehat{C} = 65^\circ$ và $\widehat{D} = 95^\circ$. Tia phân giác của góc $A$ và góc $B$ cắt nhau tại $I$. Số đo góc $\widehat{AIB}$ bằng:',
 '$80^\circ$', '$100^\circ$', '$90^\circ$', '$75^\circ$', 'A',
 'Ta có $\widehat{A} + \widehat{B} = 360^\circ - (65^\circ + 95^\circ) = 200^\circ$. Trong $\triangle AIB$, $\widehat{AIB} = 180^\circ - \frac{\widehat{A} + \widehat{B}}{2} = 180^\circ - 100^\circ = 80^\circ$.', 'published'),

('g8_v46_c03_10', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_03', 'Chương III. TỨ GIÁC', 'practice', 'hard', 'v46_CHP_KNTT_8_03_hard_02',
 'Cho hình bình hành $ABCD$ có $AB = 14\text{ cm}$ và $AD = 8\text{ cm}$. Tia phân giác của góc $A$ cắt cạnh $CD$ tại $E$. Độ dài đoạn thẳng $EC$ bằng:',
 '$8\text{ cm}$', '$6\text{ cm}$', '$7\text{ cm}$', '$4\text{ cm}$', 'B',
 'Vì $AB \parallel CD$ nên $\widehat{DEA} = \widehat{BAE} = \widehat{DAE}$, suy ra $\triangle ADE$ cân tại $D$, do đó $DE = AD = 8\text{ cm}$ và $EC = CD - DE = 14 - 8 = 6\text{ cm}$.', 'published'),

('g8_v46_c03_11', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_03', 'Chương III. TỨ GIÁC', 'practice', 'hard', 'v46_CHP_KNTT_8_03_hard_03',
 'Cho hình chữ nhật $ABCD$ có hai đường chéo $AC$ và $BD$ cắt nhau tại $O$. Biết $\widehat{AOB} = 60^\circ$ và $AB = 7\text{ cm}$. Độ dài đường chéo $AC$ bằng:',
 '$7\text{ cm}$', '$10{,}5\text{ cm}$', '$14\text{ cm}$', '$21\text{ cm}$', 'C',
 'Vì $OA = OB$ và $\widehat{AOB} = 60^\circ$ nên $\triangle OAB$ đều, suy ra $OA = AB = 7\text{ cm}$ và $AC = 2OA = 14\text{ cm}$.', 'published'),

('g8_v46_c03_12', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_03', 'Chương III. TỨ GIÁC', 'practice', 'hard', 'v46_CHP_KNTT_8_03_hard_04',
 'Cho tam giác $ABC$ có $M$ là trung điểm của cạnh $BC$ và $AM = \frac{1}{2}BC$. Biết $\widehat{B} = 38^\circ$, số đo góc $\widehat{C}$ bằng:',
 '$38^\circ$', '$62^\circ$', '$42^\circ$', '$52^\circ$', 'D',
 'Vì đường trung tuyến $AM = \frac{1}{2}BC$ nên $\triangle ABC$ vuông tại $A$, suy ra $\widehat{C} = 90^\circ - \widehat{B} = 90^\circ - 38^\circ = 52^\circ$.', 'published'),

('g8_v46_c03_13', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_03', 'Chương III. TỨ GIÁC', 'practice', 'hard', 'v46_CHP_KNTT_8_03_hard_05',
 'Cho hình thang cân $ABCD$ ($AB \parallel CD$, $AB < CD$) có $AB = AD = BC$ và $\widehat{D} = 60^\circ$. Biết chu vi hình thang bằng $40\text{ cm}$, độ dài đáy lớn $CD$ bằng:',
 '$16\text{ cm}$', '$8\text{ cm}$', '$12\text{ cm}$', '$20\text{ cm}$', 'A',
 'Kẻ $BE \parallel AD$ ($E \in CD$) thì $ABED$ là hình bình hành và $\triangle BEC$ đều nên $CD = 2AB$. Chu vi bằng $5AB = 40\text{ cm} \Rightarrow AB = 8\text{ cm} \Rightarrow CD = 16\text{ cm}$.', 'published'),

('g8_v46_c03_14', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_03', 'Chương III. TỨ GIÁC', 'practice', 'hard', 'v46_CHP_KNTT_8_03_hard_06',
 'Cho hình bình hành $ABCD$. Tia phân giác của góc $A$ và góc $D$ cắt nhau tại $K$. Số đo góc $\widehat{AKD}$ bằng:',
 '$60^\circ$', '$90^\circ$', '$120^\circ$', '$45^\circ$', 'B',
 'Trong hình bình hành, $\widehat{A} + \widehat{D} = 180^\circ$, nên $\widehat{KAD} + \widehat{KDA} = \frac{180^\circ}{2} = 90^\circ \Rightarrow \widehat{AKD} = 90^\circ$.', 'published'),

('g8_v46_c03_15', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_03', 'Chương III. TỨ GIÁC', 'practice', 'hard', 'v46_CHP_KNTT_8_03_hard_07',
 'Một bác thợ mộc đóng một khung tranh tứ giác có các cặp cạnh đối bằng nhau là $80\text{ cm}$ và $60\text{ cm}$. Để kiểm tra khung tranh đã đúng là hình chữ nhật hay chưa mà không dùng thước đo góc, bác chỉ cần đo và kiểm tra điều kiện nào sau đây?',
 'Hai đường chéo vuông góc với nhau', 'Hai đường chéo cắt nhau tại trung điểm mỗi đường', 'Hai đường chéo có độ dài bằng nhau', 'Chu vi khung tranh bằng $280\text{ cm}$', 'C',
 'Tứ giác có các cạnh đối bằng nhau đã là hình bình hành; để là hình chữ nhật, cần thêm điều kiện hai đường chéo bằng nhau.', 'published'),

('g8_v46_c03_16', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_03', 'Chương III. TỨ GIÁC', 'practice', 'hard', 'v46_CHP_KNTT_8_03_hard_08',
 'Trong các phát biểu sau, phát biểu nào **đúng**?',
 'Tứ giác có hai đường chéo vuông góc với nhau là hình thoi', 'Tứ giác có hai đường chéo bằng nhau là hình chữ nhật', 'Hình thang có hai đường chéo vuông góc là hình thoi', 'Hình chữ nhật có một đường chéo là phân giác của một góc là hình vuông', 'D',
 'Hình chữ nhật có một đường chéo là phân giác của một góc sẽ có hai cạnh kề bằng nhau nên là hình vuông; các phát biểu còn lại đều thiếu điều kiện hình bình hành.', 'published'),

('g8_v46_c03_17', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_03', 'Chương III. TỨ GIÁC', 'practice', 'hard', 'v46_CHP_KNTT_8_03_hard_09',
 'Cho hình thoi $ABCD$ có $\widehat{B} = 60^\circ$ và đường chéo $AC = 9\text{ cm}$. Chu vi của hình thoi $ABCD$ bằng:',
 '$36\text{ cm}$', '$27\text{ cm}$', '$18\text{ cm}$', '$45\text{ cm}$', 'A',
 'Tam giác $ABC$ có $BA = BC$ và $\widehat{B} = 60^\circ$ nên là tam giác đều, suy ra $AB = AC = 9\text{ cm}$. Chu vi hình thoi là $4 \cdot 9 = 36\text{ cm}$.', 'published'),

('g8_v46_c03_18', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_03', 'Chương III. TỨ GIÁC', 'practice', 'hard', 'v46_CHP_KNTT_8_03_hard_10',
 'Cho hình vuông $ABCD$. Trên cạnh $BC$ lấy điểm $E$ sao cho $\widehat{BAE} = 20^\circ$. Số đo góc $\widehat{EAC}$ bằng:',
 '$70^\circ$', '$25^\circ$', '$35^\circ$', '$65^\circ$', 'B',
 'Đường chéo $AC$ là phân giác của góc vuông $\widehat{BAD}$ nên $\widehat{BAC} = 45^\circ$. Suy ra $\widehat{EAC} = 45^\circ - 20^\circ = 25^\circ$.', 'published'),

('g8_v46_c03_19', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_03', 'Chương III. TỨ GIÁC', 'practice', 'hard', 'v46_CHP_KNTT_8_03_hard_11',
 'Cho hình bình hành $ABCD$ có chu vi là $50\text{ cm}$. Gọi $M, N$ lần lượt là trung điểm của các cạnh $AB$ và $CD$. Biết $AM = 7\text{ cm}$, độ dài cạnh $AD$ bằng:',
 '$14\text{ cm}$', '$18\text{ cm}$', '$11\text{ cm}$', '$12{,}5\text{ cm}$', 'C',
 'Ta có $AB = 2AM = 14\text{ cm}$ và nửa chu vi $AB + AD = \frac{50}{2} = 25\text{ cm}$, suy ra $AD = 25 - 14 = 11\text{ cm}$.', 'published'),

('g8_v46_c03_20', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_03', 'Chương III. TỨ GIÁC', 'practice', 'hard', 'v46_CHP_KNTT_8_03_hard_12',
 'Cho tứ giác $ABCD$ có góc ngoài tại đỉnh $A$ bằng $75^\circ$, góc ngoài tại đỉnh $B$ bằng $85^\circ$ và góc ngoài tại đỉnh $C$ bằng $95^\circ$. Số đo góc **trong** tại đỉnh $D$ bằng:',
 '$105^\circ$', '$95^\circ$', '$85^\circ$', '$75^\circ$', 'D',
 'Tổng bốn góc ngoài của tứ giác bằng $360^\circ$, nên góc ngoài tại $D$ là $360^\circ - (75^\circ + 85^\circ + 95^\circ) = 105^\circ$. Vậy góc trong $\widehat{D} = 180^\circ - 105^\circ = 75^\circ$.', 'published');

-- ============================================================================
-- Chương IV. ĐỊNH LÍ THALÈS (CHP_KNTT_8_04)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g8_v46_c04_01', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_04', 'Chương IV. ĐỊNH LÍ THALÈS', 'practice', 'easy', 'v46_CHP_KNTT_8_04_easy_01',
 'Cho hai đoạn thẳng $AB = 4\text{ dm}$ và $CD = 120\text{ cm}$. Tỉ số $\frac{AB}{CD}$ bằng:',
 '$\frac{1}{3}$', '$\frac{1}{30}$', '$3$', '$\frac{2}{3}$', 'A',
 'Đổi về cùng đơn vị đo: $AB = 4\text{ dm} = 40\text{ cm}$. Khi đó $\frac{AB}{CD} = \frac{40}{120} = \frac{1}{3}$.', 'published'),

('g8_v46_c04_02', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_04', 'Chương IV. ĐỊNH LÍ THALÈS', 'practice', 'easy', 'v46_CHP_KNTT_8_04_easy_02',
 'Trong tam giác $ABC$, đoạn thẳng nối trung điểm hai cạnh $AB$ và $AC$ được gọi là:',
 'Đường trung tuyến của tam giác $ABC$', 'Đường trung bình của tam giác $ABC$', 'Đường phân giác của tam giác $ABC$', 'Đường cao của tam giác $ABC$', 'B',
 'Theo định nghĩa, đường trung bình của tam giác là đoạn thẳng nối trung điểm hai cạnh của tam giác.', 'published'),

('g8_v46_c04_03', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_04', 'Chương IV. ĐỊNH LÍ THALÈS', 'practice', 'medium', 'v46_CHP_KNTT_8_04_medium_01',
 'Cho tam giác $ABC$ có $M \in AB$ và $N \in AC$ với $AM = 6\text{ cm}$, $MB = 9\text{ cm}$, $AN = 8\text{ cm}$. Để $MN \parallel BC$ thì độ dài đoạn thẳng $NC$ phải bằng:',
 '$10\text{ cm}$', '$14\text{ cm}$', '$12\text{ cm}$', '$6\text{ cm}$', 'C',
 'Theo định lí Thalès đảo, $MN \parallel BC$ khi $\frac{AM}{MB} = \frac{AN}{NC} \Rightarrow \frac{6}{9} = \frac{8}{NC} \Rightarrow NC = \frac{9 \cdot 8}{6} = 12\text{ cm}$.', 'published'),

('g8_v46_c04_04', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_04', 'Chương IV. ĐỊNH LÍ THALÈS', 'practice', 'medium', 'v46_CHP_KNTT_8_04_medium_02',
 'Cho tam giác $ABC$ có $D \in AB$, $E \in AC$ và $DE \parallel BC$. Biết $AD = 5\text{ cm}$, $AB = 15\text{ cm}$ và $AC = 18\text{ cm}$. Độ dài đoạn thẳng $EC$ bằng:',
 '$6\text{ cm}$', '$9\text{ cm}$', '$10\text{ cm}$', '$12\text{ cm}$', 'D',
 'Theo định lí Thalès, $\frac{AE}{AC} = \frac{AD}{AB} = \frac{5}{15} = \frac{1}{3} \Rightarrow AE = 6\text{ cm}$. Suy ra $EC = AC - AE = 18 - 6 = 12\text{ cm}$.', 'published'),

('g8_v46_c04_05', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_04', 'Chương IV. ĐỊNH LÍ THALÈS', 'practice', 'medium', 'v46_CHP_KNTT_8_04_medium_03',
 'Cho tam giác $ABC$ có $AB = 10\text{ cm}$, $AC = 14\text{ cm}$, $BC = 18\text{ cm}$. Gọi $D, E, F$ lần lượt là trung điểm của các cạnh $AB, BC, CA$. Chu vi tam giác $DEF$ bằng:',
 '$21\text{ cm}$', '$24\text{ cm}$', '$14\text{ cm}$', '$42\text{ cm}$', 'A',
 'Ba cạnh của $\triangle DEF$ là ba đường trung bình của $\triangle ABC$ nên chu vi $\triangle DEF = \frac{1}{2}(10 + 14 + 18) = 21\text{ cm}$.', 'published'),

('g8_v46_c04_06', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_04', 'Chương IV. ĐỊNH LÍ THALÈS', 'practice', 'medium', 'v46_CHP_KNTT_8_04_medium_04',
 'Cho tam giác $MNP$ có đường phân giác trong $MD$ ($D \in NP$). Biết $MN = 12\text{ cm}$, $MP = 16\text{ cm}$ và $DN = 9\text{ cm}$. Độ dài cạnh $NP$ bằng:',
 '$12\text{ cm}$', '$21\text{ cm}$', '$18\text{ cm}$', '$24\text{ cm}$', 'B',
 'Theo tính chất đường phân giác, $\frac{DN}{DP} = \frac{MN}{MP} = \frac{12}{16} = \frac{3}{4} \Rightarrow DP = 12\text{ cm}$. Vậy $NP = DN + DP = 9 + 12 = 21\text{ cm}$.', 'published'),

('g8_v46_c04_07', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_04', 'Chương IV. ĐỊNH LÍ THALÈS', 'practice', 'medium', 'v46_CHP_KNTT_8_04_medium_05',
 'Để đo chiều cao của một cây xanh $AB$ mọc thẳng đứng trên mặt đất phẳng, bạn Nam cắm một cọc thẳng đứng $DE = 1{,}5\text{ m}$ ($DE \parallel AB$) sao cho đỉnh cọc $E$, ngọn cây $B$ và điểm ngắm $C$ trên mặt đất thẳng hàng. Biết $CD = 2\text{ m}$ và $CA = 12\text{ m}$, chiều cao $AB$ của cây bằng:',
 '$7{,}5\text{ m}$', '$8\text{ m}$', '$9\text{ m}$', '$10{,}5\text{ m}$', 'C',
 'Trong $\triangle CAB$ có $DE \parallel AB$, theo hệ quả định lí Thalès: $\frac{DE}{AB} = \frac{CD}{CA} \Rightarrow \frac{1{,}5}{AB} = \frac{2}{12} \Rightarrow AB = 9\text{ m}$.', 'published'),

('g8_v46_c04_08', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_04', 'Chương IV. ĐỊNH LÍ THALÈS', 'practice', 'medium', 'v46_CHP_KNTT_8_04_medium_06',
 'Cho tam giác $ABC$ có $D \in AB$, $E \in AC$ sao cho $DE \parallel BC$. Khẳng định nào sau đây là **sai**?',
 '$\frac{AD}{AB} = \frac{AE}{AC}$', '$\frac{AD}{DB} = \frac{AE}{EC}$', '$\frac{DE}{BC} = \frac{AD}{AB}$', '$\frac{DE}{BC} = \frac{AD}{DB}$', 'D',
 'Theo hệ quả định lí Thalès, $\frac{DE}{BC} = \frac{AD}{AB} = \frac{AE}{AC}$, không phải $\frac{AD}{DB}$.', 'published'),

('g8_v46_c04_09', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_04', 'Chương IV. ĐỊNH LÍ THALÈS', 'practice', 'hard', 'v46_CHP_KNTT_8_04_hard_01',
 'Để đo bề rộng $AB$ của một con sông, người ta chọn điểm $C$ trên bờ cùng phía với $A$, kẻ đoạn $CD \parallel AB$ rồi lấy điểm $E$ sao cho $E, C, A$ thẳng hàng và $E, D, B$ thẳng hàng. Biết $EC = 20\text{ m}$, $CA = 30\text{ m}$ và $CD = 16\text{ m}$. Bề rộng $AB$ của con sông bằng:',
 '$40\text{ m}$', '$24\text{ m}$', '$32\text{ m}$', '$48\text{ m}$', 'A',
 'Ta có $EA = EC + CA = 50\text{ m}$. Trong $\triangle EAB$ có $CD \parallel AB$, theo hệ quả định lí Thalès: $\frac{CD}{AB} = \frac{EC}{EA} = \frac{20}{50} = \frac{2}{5} \Rightarrow AB = \frac{16 \cdot 5}{2} = 40\text{ m}$.', 'published'),

('g8_v46_c04_10', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_04', 'Chương IV. ĐỊNH LÍ THALÈS', 'practice', 'hard', 'v46_CHP_KNTT_8_04_hard_02',
 'Cho tam giác $ABC$ có $AB = 10\text{ cm}$, $AC = 15\text{ cm}$. Đường phân giác trong $AD$ ($D \in BC$) thỏa mãn $DC - DB = 4\text{ cm}$. Độ dài cạnh $BC$ bằng:',
 '$16\text{ cm}$', '$20\text{ cm}$', '$18\text{ cm}$', '$25\text{ cm}$', 'B',
 'Theo tính chất đường phân giác: $\frac{DB}{10} = \frac{DC}{15} = \frac{DC - DB}{15 - 10} = \frac{4}{5}$. Suy ra $DB = 8\text{ cm}$, $DC = 12\text{ cm}$ và $BC = 8 + 12 = 20\text{ cm}$.', 'published'),

('g8_v46_c04_11', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_04', 'Chương IV. ĐỊNH LÍ THALÈS', 'practice', 'hard', 'v46_CHP_KNTT_8_04_hard_03',
 'Cho tam giác $ABC$ có $AB = 6\text{ cm}$, $AC = 9\text{ cm}$ và diện tích bằng $35\text{ cm}^2$. Đường phân giác trong $AD$ ($D \in BC$) chia $\triangle ABC$ thành hai tam giác $ABD$ và $ACD$. Diện tích tam giác $ACD$ bằng:',
 '$14\text{ cm}^2$', '$17{,}5\text{ cm}^2$', '$21\text{ cm}^2$', '$24\text{ cm}^2$', 'C',
 'Hai tam giác $ABD$ và $ACD$ có chung đường cao hạ từ $A$ nên $\frac{S_{ABD}}{S_{ACD}} = \frac{BD}{CD} = \frac{AB}{AC} = \frac{6}{9} = \frac{2}{3}$. Do đó $S_{ACD} = \frac{3}{2 + 3} \cdot 35 = 21\text{ cm}^2$.', 'published'),

('g8_v46_c04_12', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_04', 'Chương IV. ĐỊNH LÍ THALÈS', 'practice', 'hard', 'v46_CHP_KNTT_8_04_hard_04',
 'Cho tam giác $ABC$ có $MN \parallel BC$ ($M \in AB$, $N \in AC$). Biết $AM = x$, $MB = 6$, $AN = 8$ và $NC = x + 2$ (với $x > 0$, đơn vị cm). Giá trị của $x$ bằng:',
 '$4$', '$5$', '$8$', '$6$', 'D',
 'Theo định lí Thalès: $\frac{x}{6} = \frac{8}{x + 2} \Rightarrow x(x + 2) = 48 \Rightarrow (x - 6)(x + 8) = 0$. Vì $x > 0$ nên $x = 6$.', 'published'),

('g8_v46_c04_13', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_04', 'Chương IV. ĐỊNH LÍ THALÈS', 'practice', 'hard', 'v46_CHP_KNTT_8_04_hard_05',
 'Cho tứ giác $ABCD$ có hai đường chéo $AC = 14\text{ cm}$ và $BD = 18\text{ cm}$. Gọi $M, N, P, Q$ lần lượt là trung điểm các cạnh $AB, BC, CD, DA$. Chu vi tứ giác $MNPQ$ bằng:',
 '$32\text{ cm}$', '$16\text{ cm}$', '$28\text{ cm}$', '$36\text{ cm}$', 'A',
 'Áp dụng tính chất đường trung bình trong các tam giác: $MN = PQ = \frac{1}{2}AC = 7\text{ cm}$ và $NP = QM = \frac{1}{2}BD = 9\text{ cm}$. Chu vi $MNPQ$ là $7 + 9 + 7 + 9 = 32\text{ cm}$.', 'published'),

('g8_v46_c04_14', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_04', 'Chương IV. ĐỊNH LÍ THALÈS', 'practice', 'hard', 'v46_CHP_KNTT_8_04_hard_06',
 'Cho hình thang $ABCD$ ($AB \parallel CD$) có $AB = 8\text{ cm}$, $CD = 16\text{ cm}$. Gọi $M, N$ lần lượt là trung điểm của $AD, BC$; đường thẳng $MN$ cắt $BD$ tại $E$ và cắt $AC$ tại $F$. Độ dài đoạn thẳng $EF$ bằng:',
 '$6\text{ cm}$', '$4\text{ cm}$', '$8\text{ cm}$', '$2\text{ cm}$', 'B',
 'Đường thẳng qua trung điểm $M$ song song hai đáy đi qua trung điểm $E$ của $BD$ và $F$ của $AC$, nên $ME = \frac{1}{2}AB = 4\text{ cm}$ và $MF = \frac{1}{2}CD = 8\text{ cm}$. Vậy $EF = MF - ME = 4\text{ cm}$.', 'published'),

('g8_v46_c04_15', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_04', 'Chương IV. ĐỊNH LÍ THALÈS', 'practice', 'hard', 'v46_CHP_KNTT_8_04_hard_07',
 'Cho hình thang $ABCD$ ($AB \parallel CD$) có $AB = 6\text{ cm}$, $CD = 12\text{ cm}$ và hai đường chéo $AC, BD$ cắt nhau tại $O$. Đường thẳng qua $O$ song song với $AB$ cắt $AD, BC$ lần lượt tại $M, N$. Độ dài đoạn thẳng $MN$ bằng:',
 '$9\text{ cm}$', '$6\text{ cm}$', '$8\text{ cm}$', '$7{,}5\text{ cm}$', 'C',
 'Theo hệ quả Thalès: $\frac{OA}{OC} = \frac{AB}{CD} = \frac{1}{2} \Rightarrow \frac{OA}{AC} = \frac{OB}{BD} = \frac{1}{3}$. Suy ra $OM = \frac{1}{3}CD = 4\text{ cm}$, $ON = \frac{1}{3}CD = 4\text{ cm}$ nên $MN = 8\text{ cm}$.', 'published'),

('g8_v46_c04_16', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_04', 'Chương IV. ĐỊNH LÍ THALÈS', 'practice', 'hard', 'v46_CHP_KNTT_8_04_hard_08',
 'Cho tam giác $ABC$ có $AB = 27\text{ cm}$. Trên cạnh $AB$ lấy điểm $D$ sao cho $AD = \frac{1}{3}AB$. Qua $D$ kẻ đường thẳng song song với $BC$ cắt $AC$ tại $E$, rồi qua $E$ kẻ đường thẳng song song với $CD$ cắt $AB$ tại $F$. Độ dài đoạn thẳng $AF$ bằng:',
 '$9\text{ cm}$', '$6\text{ cm}$', '$4{,}5\text{ cm}$', '$3\text{ cm}$', 'D',
 'Ta có $AD = \frac{1}{3} \cdot 27 = 9\text{ cm}$. Vì $DE \parallel BC$ nên $\frac{AE}{AC} = \frac{AD}{AB} = \frac{1}{3}$; vì $EF \parallel CD$ nên $\frac{AF}{AD} = \frac{AE}{AC} = \frac{1}{3} \Rightarrow AF = 3\text{ cm}$.', 'published'),

('g8_v46_c04_17', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_04', 'Chương IV. ĐỊNH LÍ THALÈS', 'practice', 'hard', 'v46_CHP_KNTT_8_04_hard_09',
 'Cho tam giác $ABC$ có đường trung tuyến $AM$ và cạnh $AC = 15\text{ cm}$. Gọi $I$ là trung điểm của $AM$, tia $BI$ cắt cạnh $AC$ tại $D$. Độ dài đoạn thẳng $AD$ bằng:',
 '$5\text{ cm}$', '$7{,}5\text{ cm}$', '$10\text{ cm}$', '$3\text{ cm}$', 'A',
 'Kẻ $MK \parallel BD$ ($K \in AC$). Đường trung bình trong $\triangle BCD$ và $\triangle AMK$ cho $DK = KC$ và $AD = DK$, suy ra $AD = \frac{1}{3}AC = 5\text{ cm}$.', 'published'),

('g8_v46_c04_18', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_04', 'Chương IV. ĐỊNH LÍ THALÈS', 'practice', 'hard', 'v46_CHP_KNTT_8_04_hard_10',
 'Cho tam giác $ABC$ có $AB = 12\text{ cm}$, $AC = 20\text{ cm}$ và đường phân giác trong $AD$ ($D \in BC$). Qua $D$ kẻ đường thẳng song song với $AB$ cắt cạnh $AC$ tại $E$. Độ dài đoạn thẳng $DE$ bằng:',
 '$6\text{ cm}$', '$7{,}5\text{ cm}$', '$8\text{ cm}$', '$9\text{ cm}$', 'B',
 'Theo tính chất phân giác: $\frac{DB}{DC} = \frac{12}{20} = \frac{3}{5} \Rightarrow \frac{DC}{BC} = \frac{5}{8}$. Theo hệ quả Thalès với $DE \parallel AB$: $DE = \frac{5}{8}AB = \frac{5}{8} \cdot 12 = 7{,}5\text{ cm}$.', 'published'),

('g8_v46_c04_19', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_04', 'Chương IV. ĐỊNH LÍ THALÈS', 'practice', 'hard', 'v46_CHP_KNTT_8_04_hard_11',
 'Một học sinh có tầm mắt cao $1{,}5\text{ m}$ so với mặt đất đứng cách một cái cọc thẳng đứng $2\text{ m}$ và cách chân cột cờ $10\text{ m}$ (ba vị trí thẳng hàng trên mặt đất phẳng). Học sinh nhìn qua đỉnh cọc cao $2{,}7\text{ m}$ thì thấy vừa đúng đỉnh cột cờ. Chiều cao của cột cờ bằng:',
 '$6\text{ m}$', '$13{,}5\text{ m}$', '$7{,}5\text{ m}$', '$9\text{ m}$', 'C',
 'Xét từ đường ngang qua mắt (cao $1{,}5\text{ m}$), phần cọc cao hơn mắt là $2{,}7 - 1{,}5 = 1{,}2\text{ m}$. Theo hệ quả Thalès, phần cột cờ cao hơn mắt là $1{,}2 \cdot \frac{10}{2} = 6\text{ m}$, nên cột cờ cao $6 + 1{,}5 = 7{,}5\text{ m}$.', 'published'),

('g8_v46_c04_20', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_04', 'Chương IV. ĐỊNH LÍ THALÈS', 'practice', 'hard', 'v46_CHP_KNTT_8_04_hard_12',
 'Để đo khoảng cách giữa hai điểm $B$ và $C$ bị ngăn cách bởi một tòa nhà, người ta chọn điểm $A$ thích hợp rồi lấy $M \in AB$, $N \in AC$ sao cho $AM = \frac{1}{4}AB$ và $AN = \frac{1}{4}AC$. Đo được $MN = 13{,}5\text{ m}$, khoảng cách $BC$ bằng:',
 '$27\text{ m}$', '$40{,}5\text{ m}$', '$67{,}5\text{ m}$', '$54\text{ m}$', 'D',
 'Vì $\frac{AM}{AB} = \frac{AN}{AC} = \frac{1}{4}$ nên $MN \parallel BC$ (Thalès đảo). Theo hệ quả Thalès, $BC = 4MN = 4 \cdot 13{,}5 = 54\text{ m}$.', 'published');

-- ============================================================================
-- Chương V. DỮ LIỆU VÀ BIỂU ĐỒ (CHP_KNTT_8_05)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g8_v46_c05_01', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_05', 'Chương V. DỮ LIỆU VÀ BIỂU ĐỒ', 'practice', 'easy', 'v46_CHP_KNTT_8_05_easy_01',
 'Trong các dãy dữ liệu sau, dãy dữ liệu nào là **số liệu rời rạc**?',
 'Số quyển sách đọc trong tháng của mỗi học sinh lớp 8A', 'Cân nặng (tính bằng kg) của các bạn trong đội tuyển điền kinh', 'Thời gian chạy cự li $100\text{ m}$ (tính bằng giây) của các vận động viên', 'Nhiệt độ không khí lúc $12$ giờ trưa các ngày trong tuần', 'A',
 'Số quyển sách là đại lượng đếm được bằng số tự nhiên nên là số liệu rời rạc; các đại lượng còn lại đo được trên khoảng liên tục.', 'published'),

('g8_v46_c05_02', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_05', 'Chương V. DỮ LIỆU VÀ BIỂU ĐỒ', 'practice', 'easy', 'v46_CHP_KNTT_8_05_easy_02',
 'Để biểu diễn tỉ lệ phần trăm các loại rác thải sinh hoạt (hữu cơ, nhựa, giấy, kim loại, loại khác) trong tổng lượng rác thải của một khu dân cư, loại biểu đồ thích hợp nhất là:',
 'Biểu đồ đoạn thẳng', 'Biểu đồ hình quạt tròn', 'Biểu đồ cột kép', 'Biểu đồ tranh', 'B',
 'Biểu đồ hình quạt tròn dùng để biểu diễn tỉ lệ phần trăm của từng thành phần so với toàn thể.', 'published'),

('g8_v46_c05_03', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_05', 'Chương V. DỮ LIỆU VÀ BIỂU ĐỒ', 'practice', 'medium', 'v46_CHP_KNTT_8_05_medium_01',
 'Trong các dãy dữ liệu sau, dãy dữ liệu nào là **dữ liệu không phải là số có thể sắp thứ tự**?',
 'Tên các tỉnh, thành phố trực thuộc Trung ương của Việt Nam', 'Màu sắc yêu thích của các bạn học sinh lớp 8B', 'Mức độ hài lòng về căn-tin trường (Rất hài lòng, Hài lòng, Bình thường, Chưa hài lòng)', 'Cỡ giày ($36, 37, 38, 39, 40$) của các bạn trong tổ $1$', 'C',
 'Mức độ hài lòng không phải là số nhưng có thể xếp theo thứ tự từ cao đến thấp; tên tỉnh và màu sắc không có thứ tự, còn cỡ giày là số liệu.', 'published'),

('g8_v46_c05_04', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_05', 'Chương V. DỮ LIỆU VÀ BIỂU ĐỒ', 'practice', 'medium', 'v46_CHP_KNTT_8_05_medium_02',
 'Khảo sát $40$ học sinh lớp 8C về phương tiện đến trường (mỗi bạn chỉ chọn một phương tiện), bạn lớp trưởng ghi kết quả: Đi bộ $12$ bạn, Xe đạp $18$ bạn, Xe buýt $7$ bạn, Gia đình đưa đón $6$ bạn. Dữ liệu trên chưa hợp lí vì lí do nào?',
 'Không có học sinh nào đi xe máy điện', 'Số học sinh đi xe đạp nhiều hơn số học sinh đi bộ', 'Phương tiện đến trường không phải là số liệu liên tục', 'Tổng số học sinh trong bảng thống kê là $43$, lớn hơn sĩ số $40$ của lớp', 'D',
 'Tổng số lượt chọn là $12 + 18 + 7 + 6 = 43 > 40$, mâu thuẫn với điều kiện khảo sát $40$ học sinh và mỗi bạn chỉ chọn một phương tiện.', 'published'),

('g8_v46_c05_05', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_05', 'Chương V. DỮ LIỆU VÀ BIỂU ĐỒ', 'practice', 'medium', 'v46_CHP_KNTT_8_05_medium_03',
 'Để so sánh trực tiếp số học sinh nam và số học sinh nữ của từng lớp $8\text{A}, 8\text{B}, 8\text{C}, 8\text{D}$ trong một trường THCS, loại biểu đồ thích hợp nhất là:',
 'Biểu đồ cột kép', 'Biểu đồ hình quạt tròn', 'Biểu đồ đoạn thẳng', 'Biểu đồ cột đơn', 'A',
 'Biểu đồ cột kép phù hợp nhất để so sánh trực tiếp hai bộ dữ liệu (nam và nữ) trên cùng các đối tượng (từng lớp).', 'published'),

('g8_v46_c05_06', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_05', 'Chương V. DỮ LIỆU VÀ BIỂU ĐỒ', 'practice', 'medium', 'v46_CHP_KNTT_8_05_medium_04',
 'Trên biểu đồ hình quạt tròn biểu diễn số lượng các loại cây trong một khu vườn, hình quạt biểu diễn cây xoài có số đo góc ở tâm bằng $72^\circ$ và ứng với $30$ cây xoài. Tổng số cây trong khu vườn đó là:',
 '$120$ cây', '$150$ cây', '$180$ cây', '$200$ cây', 'B',
 'Cây xoài chiếm $\frac{72^\circ}{360^\circ} = \frac{1}{5}$ tổng số cây, nên tổng số cây trong khu vườn là $30 : \frac{1}{5} = 150$ cây.', 'published'),

('g8_v46_c05_07', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_05', 'Chương V. DỮ LIỆU VÀ BIỂU ĐỒ', 'practice', 'medium', 'v46_CHP_KNTT_8_05_medium_05',
 'Theo biểu đồ đoạn thẳng ghi nhận lượng điện tiêu thụ của một gia đình, tháng 7 dùng $250\text{ kWh}$ và tháng 8 dùng $210\text{ kWh}$. So với tháng 7, lượng điện tiêu thụ tháng 8 đã giảm bao nhiêu phần trăm?',
 '$19\%$', '$20\%$', '$16\%$', '$14\%$', 'C',
 'Tỉ lệ giảm so với tháng 7 là $\frac{250 - 210}{250} \cdot 100\% = \frac{40}{250} \cdot 100\% = 16\%$.', 'published'),

('g8_v46_c05_08', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_05', 'Chương V. DỮ LIỆU VÀ BIỂU ĐỒ', 'practice', 'medium', 'v46_CHP_KNTT_8_05_medium_06',
 'Một biểu đồ cột biểu diễn số lượt mượn sách tại thư viện trường trong $5$ ngày (từ Thứ Hai đến Thứ Sáu) lần lượt là $42,\; 56,\; 48,\; 64,\; 50$ lượt. Trung bình mỗi ngày thư viện có bao nhiêu lượt mượn sách?',
 '$48$ lượt', '$50$ lượt', '$54$ lượt', '$52$ lượt', 'D',
 'Số lượt mượn trung bình mỗi ngày là $\frac{42 + 56 + 48 + 64 + 50}{5} = \frac{260}{5} = 52$ lượt.', 'published'),

('g8_v46_c05_09', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_05', 'Chương V. DỮ LIỆU VÀ BIỂU ĐỒ', 'practice', 'hard', 'v46_CHP_KNTT_8_05_hard_01',
 'Một biểu đồ cột kép thống kê số giải học sinh giỏi (Toán, Ngữ văn) của hai khối: Khối 7 có $12$ giải Toán và $18$ giải Ngữ văn; Khối 8 có $21$ giải Toán và $14$ giải Ngữ văn. Tỉ lệ phần trăm số giải Toán trên tổng số giải của Khối 8 cao hơn Khối 7 bao nhiêu phần trăm (tính theo điểm phần trăm)?',
 '$20\%$', '$15\%$', '$25\%$', '$50\%$', 'A',
 'Tỉ lệ giải Toán của Khối 7 là $\frac{12}{30} = 40\%$, của Khối 8 là $\frac{21}{35} = 60\%$. Khối 8 cao hơn Khối 7 là $60\% - 40\% = 20\%$.', 'published'),

('g8_v46_c05_10', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_05', 'Chương V. DỮ LIỆU VÀ BIỂU ĐỒ', 'practice', 'hard', 'v46_CHP_KNTT_8_05_hard_02',
 'Biểu đồ hình quạt tròn thống kê đồ uống yêu thích của học sinh khối 8 gồm: Trà sữa $35\%$, Nước cam $25\%$, Sinh tố $x\%$, Nước lọc $15\%$. Biết số học sinh chọn Nước cam nhiều hơn số học sinh chọn Nước lọc là $24$ bạn. Số học sinh chọn Sinh tố là:',
 '$48$ học sinh', '$60$ học sinh', '$72$ học sinh', '$84$ học sinh', 'B',
 'Ta có $x\% = 100\% - (35\% + 25\% + 15\%) = 25\%$. Hiệu $25\% - 15\% = 10\%$ ứng với $24$ bạn nên tổng số học sinh là $240$, suy ra số bạn chọn Sinh tố là $25\% \cdot 240 = 60$ học sinh.', 'published'),

('g8_v46_c05_11', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_05', 'Chương V. DỮ LIỆU VÀ BIỂU ĐỒ', 'practice', 'hard', 'v46_CHP_KNTT_8_05_hard_03',
 'Một biểu đồ cột biểu diễn doanh thu quý I là $104$ tỉ đồng và quý II là $116$ tỉ đồng, nhưng trục đứng bị cắt gốc và bắt đầu từ mốc $100$ tỉ đồng. Khi quan sát trực quan, chiều cao cột quý II trông gấp mấy lần chiều cao cột quý I?',
 '$2$ lần', '$3$ lần', '$4$ lần', '$1{,}5$ lần', 'C',
 'Do trục đứng bắt đầu từ $100$, chiều cao hiển thị của hai cột tương ứng là $104 - 100 = 4$ và $116 - 100 = 16$, nên cột quý II trông cao gấp $\frac{16}{4} = 4$ lần cột quý I.', 'published'),

('g8_v46_c05_12', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_05', 'Chương V. DỮ LIỆU VÀ BIỂU ĐỒ', 'practice', 'hard', 'v46_CHP_KNTT_8_05_hard_04',
 'Trong một biểu đồ tranh minh họa sản lượng lúa của tỉnh B gấp $2$ lần tỉnh A, người vẽ phóng to cả chiều dài lẫn chiều rộng của hình biểu tượng tỉnh B lên gấp $2$ lần so với tỉnh A. Khi đó, diện tích hình biểu tượng tỉnh B lớn gấp mấy lần tỉnh A, gây hiểu nhầm phóng đại?',
 '$2$ lần', '$3$ lần', '$8$ lần', '$4$ lần', 'D',
 'Khi phóng to đồng thời cả chiều dài và chiều rộng lên $2$ lần, diện tích hình biểu tượng tăng lên $2 \cdot 2 = 4$ lần, làm người xem tưởng sản lượng gấp $4$ lần.', 'published'),

('g8_v46_c05_13', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_05', 'Chương V. DỮ LIỆU VÀ BIỂU ĐỒ', 'practice', 'hard', 'v46_CHP_KNTT_8_05_hard_05',
 'Biểu đồ cột thống kê số học sinh tham gia câu lạc bộ STEM của $4$ lớp $8\text{A}, 8\text{B}, 8\text{C}, 8\text{D}$ bị nhòe mất số liệu của lớp $8\text{C}$. Biết $8\text{A}$ có $14$ bạn, $8\text{B}$ có $18$ bạn, $8\text{D}$ có $16$ bạn và lớp $8\text{C}$ chiếm $20\%$ tổng số học sinh tham gia của cả $4$ lớp. Số học sinh lớp $8\text{C}$ tham gia là:',
 '$12$ học sinh', '$10$ học sinh', '$15$ học sinh', '$16$ học sinh', 'A',
 'Ba lớp còn lại có $14 + 18 + 16 = 48$ bạn, chiếm $100\% - 20\% = 80\%$ tổng số. Tổng cả $4$ lớp là $48 : 80\% = 60$ bạn, nên lớp $8\text{C}$ có $60 - 48 = 12$ học sinh.', 'published'),

('g8_v46_c05_14', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_05', 'Chương V. DỮ LIỆU VÀ BIỂU ĐỒ', 'practice', 'hard', 'v46_CHP_KNTT_8_05_hard_06',
 'Theo biểu đồ đoạn thẳng về giá bán một mẫu máy tính cầm tay: tháng 9 giá tăng $20\%$ so với tháng 8; sang tháng 10 cửa hàng giảm $20\%$ so với giá tháng 9. So với tháng 8, giá bán tháng 10 thay đổi như thế nào?',
 'Không thay đổi', 'Giảm $4\%$', 'Tăng $4\%$', 'Giảm $2\%$', 'B',
 'Coi giá tháng 8 là $100\%$, giá tháng 9 là $120\%$ và giá tháng 10 là $120\% \cdot 80\% = 96\%$, tức là giảm $4\%$ so với tháng 8.', 'published'),

('g8_v46_c05_15', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_05', 'Chương V. DỮ LIỆU VÀ BIỂU ĐỒ', 'practice', 'hard', 'v46_CHP_KNTT_8_05_hard_07',
 'Điểm trung bình môn Toán của $5$ bạn trong một nhóm học tập là $7{,}6$. Sau khi nhóm kết nạp thêm bạn Minh thì điểm trung bình của cả $6$ bạn tăng lên thành $7{,}9$. Điểm môn Toán của bạn Minh bằng:',
 '$8{,}8$', '$9{,}0$', '$9{,}4$', '$9{,}6$', 'C',
 'Tổng điểm $5$ bạn ban đầu là $5 \cdot 7{,}6 = 38$; tổng điểm $6$ bạn là $6 \cdot 7{,}9 = 47{,}4$. Điểm của bạn Minh là $47{,}4 - 38 = 9{,}4$.', 'published'),

('g8_v46_c05_16', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_05', 'Chương V. DỮ LIỆU VÀ BIỂU ĐỒ', 'practice', 'hard', 'v46_CHP_KNTT_8_05_hard_08',
 'Bảng thống kê số huy chương của một đoàn thể thao học sinh gồm: $18$ huy chương Vàng, $27$ huy chương Bạc và $45$ huy chương Đồng. Khi biểu diễn bằng biểu đồ hình quạt tròn, số đo góc ở tâm của hình quạt biểu diễn số huy chương Bạc bằng:',
 '$72^\circ$', '$90^\circ$', '$120^\circ$', '$108^\circ$', 'D',
 'Tổng số huy chương là $18 + 27 + 45 = 90$. Tỉ lệ huy chương Bạc là $\frac{27}{90} = 30\%$, ứng với góc ở tâm $360^\circ \cdot 30\% = 108^\circ$.', 'published'),

('g8_v46_c05_17', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_05', 'Chương V. DỮ LIỆU VÀ BIỂU ĐỒ', 'practice', 'hard', 'v46_CHP_KNTT_8_05_hard_09',
 'Theo biểu đồ đoạn thẳng, số sản phẩm bán ra của một cửa hàng từ Tháng 1 đến Tháng 4 lần lượt là $40,\; 50,\; 65,\; 78$ sản phẩm. Trong các giai đoạn liên tiếp sau, giai đoạn nào có tỉ lệ phần trăm tăng trưởng cao nhất?',
 'Từ Tháng 2 đến Tháng 3', 'Từ Tháng 1 đến Tháng 2', 'Từ Tháng 3 đến Tháng 4', 'Cả ba giai đoạn có tỉ lệ tăng bằng nhau', 'A',
 'Tỉ lệ tăng lần lượt là: T1$\to$T2: $\frac{10}{40} = 25\%$; T2$\to$T3: $\frac{15}{50} = 30\%$; T3$\to$T4: $\frac{13}{65} = 20\%$. Cao nhất là từ Tháng 2 đến Tháng 3 ($30\%$).', 'published'),

('g8_v46_c05_18', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_05', 'Chương V. DỮ LIỆU VÀ BIỂU ĐỒ', 'practice', 'hard', 'v46_CHP_KNTT_8_05_hard_10',
 'Trên biểu đồ hình quạt tròn của trường A ($500$ học sinh), học sinh thích môn Toán chiếm $32\%$. Trên biểu đồ hình quạt tròn của trường B ($400$ học sinh), học sinh thích môn Toán chiếm $45\%$. Khẳng định nào sau đây đúng?',
 'Số học sinh thích môn Toán của trường A nhiều hơn trường B là $20$ học sinh', 'Số học sinh thích môn Toán của trường B nhiều hơn trường A là $20$ học sinh', 'Số học sinh thích môn Toán của hai trường bằng nhau', 'Số học sinh thích môn Toán của trường B nhiều hơn trường A là $13$ học sinh', 'B',
 'Trường A có $500 \cdot 32\% = 160$ học sinh, còn trường B có $400 \cdot 45\% = 180$ học sinh, nên trường B nhiều hơn trường A là $20$ học sinh.', 'published'),

('g8_v46_c05_19', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_05', 'Chương V. DỮ LIỆU VÀ BIỂU ĐỒ', 'practice', 'hard', 'v46_CHP_KNTT_8_05_hard_11',
 'Một biểu đồ cột kép biểu diễn doanh thu và chi phí (đơn vị: triệu đồng) của một cửa hàng trong $3$ tháng: Tháng 1 có doanh thu $120$, chi phí $95$; Tháng 2 có doanh thu $150$, chi phí $110$; Tháng 3 có doanh thu $135$, chi phí $105$. Biết lợi nhuận bằng doanh thu trừ chi phí, tổng lợi nhuận $3$ tháng của cửa hàng là:',
 '$85$ triệu đồng', '$90$ triệu đồng', '$95$ triệu đồng', '$105$ triệu đồng', 'C',
 'Lợi nhuận từng tháng là $120 - 95 = 25$, $150 - 110 = 40$ và $135 - 105 = 30$ (triệu đồng). Tổng lợi nhuận là $25 + 40 + 30 = 95$ triệu đồng.', 'published'),

('g8_v46_c05_20', 8, 'CRS_KNTT_8', 'CHP_KNTT_8_05', 'Chương V. DỮ LIỆU VÀ BIỂU ĐỒ', 'practice', 'hard', 'v46_CHP_KNTT_8_05_hard_12',
 'Theo biểu đồ đoạn thẳng, lượng khách tham quan một bảo tàng năm $2023$ tăng $25\%$ so với năm $2022$, và năm $2024$ tăng $20\%$ so với năm $2023$. Biết năm $2024$ bảo tàng đón $18\,000$ lượt khách, số lượt khách tham quan năm $2022$ là:',
 '$10\,000$ lượt khách', '$11\,250$ lượt khách', '$13\,500$ lượt khách', '$12\,000$ lượt khách', 'D',
 'Gọi số khách năm $2022$ là $x$, ta có $x \cdot 1{,}25 \cdot 1{,}2 = 1{,}5x = 18\,000 \Rightarrow x = 12\,000$ lượt khách.', 'published');
