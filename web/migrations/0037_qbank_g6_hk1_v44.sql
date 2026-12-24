-- Plan 1 - Stage 1.1 (v44.0): Grade 6 (Toán 6 - KNTT HK1: Chương I..V) Question Bank Expansion
-- Adds 100 verified SGK Toán 6 KNTT questions across CHP_KNTT_6_01..05
-- Distribution per chapter: 2 easy + 6 medium + 12 hard = 20 (total: 10 easy, 30 medium, 60 hard)
-- Balanced correct_opt: 25 A, 25 B, 25 C, 25 D (5 A, 5 B, 5 C, 5 D per chapter)
-- Audited & merged by qbank-verifier from 0037a (60 rows) + 0037b (40 rows)

-- ============================================================================
-- Chương I. TẬP HỢP CÁC SỐ TỰ NHIÊN (CHP_KNTT_6_01)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g6_v44_c01_01', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_01', 'Chương I. TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'easy', 'v44_CHP_KNTT_6_01_easy_01',
 'Số La Mã $\text{XXIX}$ biểu diễn số tự nhiên nào sau đây?',
 '$29$', '$31$', '$19$', '$24$', 'A',
 'Ta có $\text{XX} = 20$ và $\text{IX} = 10 - 1 = 9$, nên $\text{XXIX} = 20 + 9 = 29$.', 'published'),

('g6_v44_c01_02', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_01', 'Chương I. TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'easy', 'v44_CHP_KNTT_6_01_easy_02',
 'Cho tập hợp $B = \{x \in \mathbb{N}^* \mid x \le 6\}$. Tập hợp $B$ có bao nhiêu phần tử?',
 '$7$', '$6$', '$5$', '$8$', 'B',
 'Vì $x \in \mathbb{N}^*$ (tập hợp các số tự nhiên khác $0$) và $x \le 6$ nên $B = \{1;\; 2;\; 3;\; 4;\; 5;\; 6\}$, có $6$ phần tử.', 'published'),

('g6_v44_c01_03', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_01', 'Chương I. TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'medium', 'v44_CHP_KNTT_6_01_medium_01',
 'Tính nhanh giá trị biểu thức $A = 37 \cdot 64 + 37 \cdot 36 - 700$:',
 '$2700$', '$3700$', '$3000$', '$3100$', 'C',
 'Áp dụng tính chất phân phối: $A = 37 \cdot (64 + 36) - 700 = 37 \cdot 100 - 700 = 3700 - 700 = 3000$.', 'published'),

('g6_v44_c01_04', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_01', 'Chương I. TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'medium', 'v44_CHP_KNTT_6_01_medium_02',
 'Giá trị của biểu thức $B = 2 \cdot 3^2 - 5^0 + 4^2 : 2^3$ bằng:',
 '$20$', '$13$', '$37$', '$19$', 'D',
 'Ta có $3^2 = 9$, $5^0 = 1$, $4^2 : 2^3 = 16 : 8 = 2$, suy ra $B = 2 \cdot 9 - 1 + 2 = 18 - 1 + 2 = 19$.', 'published'),

('g6_v44_c01_05', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_01', 'Chương I. TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'medium', 'v44_CHP_KNTT_6_01_medium_03',
 'Tìm số tự nhiên $x$ thỏa mãn $4 \cdot (x - 5) + 12 = 48$:',
 '$x = 14$', '$x = 4$', '$x = 15$', '$x = 12$', 'A',
 'Ta có $4 \cdot (x - 5) = 48 - 12 = 36 \Rightarrow x - 5 = 36 : 4 = 9 \Rightarrow x = 9 + 5 = 14$.', 'published'),

('g6_v44_c01_06', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_01', 'Chương I. TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'medium', 'v44_CHP_KNTT_6_01_medium_04',
 'Dãy số tự nhiên cách đều $5;\; 9;\; 13;\; 17;\; \dots;\; 101$ có bao nhiêu số hạng?',
 '$24$', '$25$', '$26$', '$23$', 'B',
 'Khoảng cách giữa hai số liên tiếp là $4$. Số số hạng của dãy là $(101 - 5) : 4 + 1 = 96 : 4 + 1 = 25$.', 'published'),

('g6_v44_c01_07', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_01', 'Chương I. TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'medium', 'v44_CHP_KNTT_6_01_medium_05',
 'Viết kết quả phép tính $5^7 \cdot 5^3 : 5^2 \cdot 5$ dưới dạng một lũy thừa của $5$:',
 '$5^7$', '$5^8$', '$5^9$', '$5^{11}$', 'C',
 'Thực hiện từ trái sang phải (nhớ $5 = 5^1$): $5^7 \cdot 5^3 : 5^2 \cdot 5^1 = 5^{7 + 3 - 2 + 1} = 5^9$.', 'published'),

('g6_v44_c01_08', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_01', 'Chương I. TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'medium', 'v44_CHP_KNTT_6_01_medium_06',
 'Một cửa hàng nhập về $15$ thùng sữa, mỗi thùng có $24$ hộp. Cửa hàng đã bán được $185$ hộp, số hộp còn lại được xếp đều vào các khay, mỗi khay $5$ hộp. Hỏi xếp được bao nhiêu khay?',
 '$34$ khay', '$36$ khay', '$37$ khay', '$35$ khay', 'D',
 'Tổng số hộp sữa là $15 \cdot 24 = 360$ hộp. Số hộp còn lại là $360 - 185 = 175$ hộp, xếp được $175 : 5 = 35$ khay.', 'published'),

('g6_v44_c01_09', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_01', 'Chương I. TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'hard', 'v44_CHP_KNTT_6_01_hard_01',
 'Tính tổng của dãy số cách đều $S = 2 + 5 + 8 + 11 + \dots + 62$:',
 '$672$', '$640$', '$651$', '$704$', 'A',
 'Số số hạng là $(62 - 2) : 3 + 1 = 21$. Tổng $S = (2 + 62) \cdot 21 : 2 = 64 : 2 \cdot 21 = 32 \cdot 21 = 672$.', 'published'),

('g6_v44_c01_10', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_01', 'Chương I. TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'hard', 'v44_CHP_KNTT_6_01_hard_02',
 'Để đánh số trang của một quyển sách từ trang $1$ đến trang $128$, cần dùng tất cả bao nhiêu chữ số?',
 '$273$', '$276$', '$279$', '$267$', 'B',
 'Từ trang $1$ đến $9$ cần $9 \cdot 1 = 9$ chữ số; từ $10$ đến $99$ cần $90 \cdot 2 = 180$ chữ số; từ $100$ đến $128$ có $29$ trang, cần $29 \cdot 3 = 87$ chữ số. Tổng cộng $9 + 180 + 87 = 276$ chữ số.', 'published'),

('g6_v44_c01_11', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_01', 'Chương I. TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'hard', 'v44_CHP_KNTT_6_01_hard_03',
 'Tìm số tự nhiên $x$ thỏa mãn $2 \cdot (3x - 7)^3 = 250$:',
 '$x = 3$', '$x = 5$', '$x = 4$', '$x = 6$', 'C',
 'Ta có $(3x - 7)^3 = 250 : 2 = 125 = 5^3 \Rightarrow 3x - 7 = 5 \Rightarrow 3x = 12 \Rightarrow x = 4$.', 'published'),

('g6_v44_c01_12', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_01', 'Chương I. TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'hard', 'v44_CHP_KNTT_6_01_hard_04',
 'So sánh hai lũy thừa $A = 2^{30}$ và $B = 3^{20}$. Khẳng định nào sau đây đúng?',
 '$A > B$', '$A = B$', '$A = 2B$', '$A < B$', 'D',
 'Ta có $A = 2^{30} = (2^3)^{10} = 8^{10}$ và $B = 3^{20} = (3^2)^{10} = 9^{10}$. Vì $8 < 9$ nên $8^{10} < 9^{10}$, hay $A < B$.', 'published'),

('g6_v44_c01_13', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_01', 'Chương I. TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'hard', 'v44_CHP_KNTT_6_01_hard_05',
 'Chữ số tận cùng của tổng $P = 2^{20} + 5^{15}$ là:',
 '$1$', '$7$', '$3$', '$9$', 'A',
 'Ta có $2^{20} = (2^4)^5 = 16^5$ có chữ số tận cùng là $6$; $5^{15}$ có chữ số tận cùng là $5$. Do đó $P$ có chữ số tận cùng là $1$ (vì $6 + 5 = 11$).', 'published'),

('g6_v44_c01_14', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_01', 'Chương I. TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'hard', 'v44_CHP_KNTT_6_01_hard_06',
 'Tìm số tự nhiên $x$ thỏa mãn $3^{x + 2} + 3^x = 270$:',
 '$x = 2$', '$x = 3$', '$x = 4$', '$x = 5$', 'B',
 'Đặt $3^x$ làm thừa số chung: $3^x \cdot (3^2 + 1) = 270 \Rightarrow 3^x \cdot 10 = 270 \Rightarrow 3^x = 27 = 3^3 \Rightarrow x = 3$.', 'published'),

('g6_v44_c01_15', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_01', 'Chương I. TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'hard', 'v44_CHP_KNTT_6_01_hard_07',
 'Cho một số tự nhiên có hai chữ số. Nếu viết thêm chữ số $3$ vào bên trái số đó thì được một số mới lớn gấp $7$ lần số ban đầu. Số ban đầu là:',
 '$45$', '$60$', '$50$', '$40$', 'C',
 'Gọi số ban đầu là $\overline{ab}$. Ta có $\overline{3ab} = 7 \cdot \overline{ab} \Rightarrow 300 + \overline{ab} = 7 \cdot \overline{ab} \Rightarrow 6 \cdot \overline{ab} = 300 \Rightarrow \overline{ab} = 50$.', 'published'),

('g6_v44_c01_16', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_01', 'Chương I. TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'hard', 'v44_CHP_KNTT_6_01_hard_08',
 'Trong một phép chia số tự nhiên cho $18$, thương bằng $12$ và số dư là số dư lớn nhất có thể. Số bị chia là:',
 '$216$', '$227$', '$234$', '$233$', 'D',
 'Số dư lớn nhất có thể khi chia cho $18$ là $17$. Số bị chia là $18 \cdot 12 + 17 = 216 + 17 = 233$.', 'published'),

('g6_v44_c01_17', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_01', 'Chương I. TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'hard', 'v44_CHP_KNTT_6_01_hard_09',
 'Cho tổng $M = 1 + 3 + 3^2 + 3^3 + \dots + 3^6$. Giá trị của $2M + 1$ bằng:',
 '$3^7$', '$3^6$', '$3^8$', '$3^7 - 1$', 'A',
 'Nhân hai vế với $3$: $3M = 3 + 3^2 + \dots + 3^7$. Lấy $3M - M$ được $2M = 3^7 - 1$, suy ra $2M + 1 = 3^7$.', 'published'),

('g6_v44_c01_18', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_01', 'Chương I. TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'hard', 'v44_CHP_KNTT_6_01_hard_10',
 'Một đội tình nguyện có $140$ thùng mì tôm cần chuyển đến vùng cao. Đợt đầu dùng $4$ xe tải nhỏ, mỗi xe chở $18$ thùng. Số thùng còn lại chở bằng các xe bán tải, mỗi xe chở tối đa $12$ thùng. Cần ít nhất bao nhiêu xe bán tải để chở hết số mì còn lại?',
 '$5$ xe', '$6$ xe', '$7$ xe', '$8$ xe', 'B',
 'Số thùng mì còn lại là $140 - 4 \cdot 18 = 68$ thùng. Vì $68 = 12 \cdot 5 + 8$ (dư $8$ thùng) nên cần ít nhất $5 + 1 = 6$ xe bán tải.', 'published'),

('g6_v44_c01_19', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_01', 'Chương I. TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'hard', 'v44_CHP_KNTT_6_01_hard_11',
 'Từ bốn chữ số $0;\; 2;\; 5;\; 7$, có thể lập được bao nhiêu số tự nhiên có ba chữ số đôi một khác nhau?',
 '$24$', '$16$', '$18$', '$12$', 'C',
 'Chữ số hàng trăm khác $0$ nên có $3$ cách chọn; chữ số hàng chục có $3$ cách chọn; chữ số hàng đơn vị có $2$ cách chọn. Vậy có $3 \cdot 3 \cdot 2 = 18$ số.', 'published'),

('g6_v44_c01_20', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_01', 'Chương I. TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'hard', 'v44_CHP_KNTT_6_01_hard_12',
 'Tìm số tự nhiên $x$ thỏa mãn $120 - [5 \cdot (x + 4) - 15] = 45$:',
 '$x = 12$', '$x = 16$', '$x = 18$', '$x = 14$', 'D',
 'Ta có $5 \cdot (x + 4) - 15 = 120 - 45 = 75 \Rightarrow 5 \cdot (x + 4) = 90 \Rightarrow x + 4 = 18 \Rightarrow x = 14$.', 'published');

-- ============================================================================
-- Chương II. TÍNH CHIA HẾT TRONG TẬP HỢP CÁC SỐ TỰ NHIÊN (CHP_KNTT_6_02)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g6_v44_c02_01', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_02', 'Chương II. TÍNH CHIA HẾT TRONG TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'easy', 'v44_CHP_KNTT_6_02_easy_01',
 'Trong các số sau đây, số nào chia hết cho cả $2$ và $5$?',
 '$2040$', '$2045$', '$2042$', '$2044$', 'A',
 'Số chia hết cho cả $2$ và $5$ có chữ số tận cùng là $0$, nên chỉ có $2040$ thỏa mãn.', 'published'),

('g6_v44_c02_02', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_02', 'Chương II. TÍNH CHIA HẾT TRONG TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'easy', 'v44_CHP_KNTT_6_02_easy_02',
 'Khẳng định nào sau đây là đúng về số nguyên tố?',
 'Mọi số nguyên tố đều là số lẻ', 'Số $2$ là số nguyên tố chẵn duy nhất', 'Số $1$ là số nguyên tố nhỏ nhất', 'Số $9$ là số nguyên tố', 'B',
 'Số $2$ là số nguyên tố chẵn duy nhất; số $1$ không phải số nguyên tố cũng không phải hợp số, còn $9 = 3 \cdot 3$ là hợp số.', 'published'),

('g6_v44_c02_03', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_02', 'Chương II. TÍNH CHIA HẾT TRONG TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'medium', 'v44_CHP_KNTT_6_02_medium_01',
 'Không thực hiện phép cộng, hãy cho biết tổng $A = 35 + 49 + 70$ chia hết cho số nào dưới đây?',
 '$3$', '$5$', '$7$', '$9$', 'C',
 'Vì $35 \vdots 7$, $49 \vdots 7$ và $70 \vdots 7$ nên theo tính chất chia hết của một tổng, $A = 35 + 49 + 70$ chia hết cho $7$.', 'published'),

('g6_v44_c02_04', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_02', 'Chương II. TÍNH CHIA HẾT TRONG TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'medium', 'v44_CHP_KNTT_6_02_medium_02',
 'Tìm chữ số $x$ để số $\overline{5x82}$ chia hết cho $9$:',
 '$x = 0$', '$x = 6$', '$x = 9$', '$x = 3$', 'D',
 'Để $\overline{5x82} \vdots 9$ thì tổng các chữ số $5 + x + 8 + 2 = 15 + x$ phải chia hết cho $9$, suy ra $x = 3$.', 'published'),

('g6_v44_c02_05', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_02', 'Chương II. TÍNH CHIA HẾT TRONG TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'medium', 'v44_CHP_KNTT_6_02_medium_03',
 'Khi phân tích số $240$ ra thừa số nguyên tố, ta được kết quả đúng là:',
 '$2^4 \cdot 3 \cdot 5$', '$2^3 \cdot 3 \cdot 10$', '$2^3 \cdot 3^2 \cdot 5$', '$4^2 \cdot 3 \cdot 5$', 'A',
 'Ta có $240 = 16 \cdot 15 = 2^4 \cdot 3 \cdot 5$ (các thừa số $2, 3, 5$ đều là số nguyên tố; $10$ và $4$ là hợp số nên các đáp án khác sai).', 'published'),

('g6_v44_c02_06', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_02', 'Chương II. TÍNH CHIA HẾT TRONG TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'medium', 'v44_CHP_KNTT_6_02_medium_04',
 'Giá trị của $\text{ƯCLN}(36, 60, 84)$ bằng:',
 '$6$', '$12$', '$18$', '$24$', 'B',
 'Ta có $36 = 2^2 \cdot 3^2$, $60 = 2^2 \cdot 3 \cdot 5$, $84 = 2^2 \cdot 3 \cdot 7$, suy ra $\text{ƯCLN}(36, 60, 84) = 2^2 \cdot 3 = 12$.', 'published'),

('g6_v44_c02_07', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_02', 'Chương II. TÍNH CHIA HẾT TRONG TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'medium', 'v44_CHP_KNTT_6_02_medium_05',
 'Giá trị của $\text{BCNN}(12, 18, 30)$ bằng:',
 '$90$', '$120$', '$180$', '$360$', 'C',
 'Ta có $12 = 2^2 \cdot 3$, $18 = 2 \cdot 3^2$, $30 = 2 \cdot 3 \cdot 5$, suy ra $\text{BCNN}(12, 18, 30) = 2^2 \cdot 3^2 \cdot 5 = 180$.', 'published'),

('g6_v44_c02_08', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_02', 'Chương II. TÍNH CHIA HẾT TRONG TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'medium', 'v44_CHP_KNTT_6_02_medium_06',
 'Lớp 6A có $18$ học sinh nam và $24$ học sinh nữ. Giáo viên muốn chia lớp thành nhiều tổ nhất sao cho số nam và số nữ ở mỗi tổ đều bằng nhau. Khi đó, mỗi tổ có bao nhiêu học sinh nữ?',
 '$6$ học sinh', '$3$ học sinh', '$7$ học sinh', '$4$ học sinh', 'D',
 'Số tổ nhiều nhất là $\text{ƯCLN}(18, 24) = 6$ tổ. Khi đó, mỗi tổ có $24 : 6 = 4$ học sinh nữ.', 'published'),

('g6_v44_c02_09', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_02', 'Chương II. TÍNH CHIA HẾT TRONG TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'hard', 'v44_CHP_KNTT_6_02_hard_01',
 'Tìm tổng $a + b$ biết số tự nhiên $\overline{4a7b}$ chia hết cho cả $5$ và $9$, nhưng không chia hết cho $2$:',
 '$7$', '$11$', '$9$', '$5$', 'A',
 'Chia hết cho $5$ và không chia hết cho $2$ nên $b = 5$. Để $\overline{4a75} \vdots 9$ thì $4 + a + 7 + 5 = 16 + a \vdots 9 \Rightarrow a = 2$, suy ra $a + b = 7$.', 'published'),

('g6_v44_c02_10', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_02', 'Chương II. TÍNH CHIA HẾT TRONG TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'hard', 'v44_CHP_KNTT_6_02_hard_02',
 'Có bao nhiêu số tự nhiên $n$ thỏa mãn $(n + 11) \vdots (n + 3)$?',
 '$4$', '$2$', '$3$', '$1$', 'B',
 'Ta có $n + 11 = (n + 3) + 8$, nên $8 \vdots (n + 3)$. Vì $n \in \mathbb{N}$ nên $n + 3 \ge 3 \Rightarrow n + 3 \in \{4;\; 8\} \Rightarrow n \in \{1;\; 5\}$, có $2$ giá trị.', 'published'),

('g6_v44_c02_11', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_02', 'Chương II. TÍNH CHIA HẾT TRONG TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'hard', 'v44_CHP_KNTT_6_02_hard_03',
 'Tìm số tự nhiên $n$ lớn nhất thỏa mãn $(2n + 15) \vdots (n + 3)$:',
 '$n = 3$', '$n = 9$', '$n = 6$', '$n = 12$', 'C',
 'Ta có $2n + 15 = 2(n + 3) + 9$, nên $9 \vdots (n + 3)$. Vì $n + 3 \ge 3$ nên $n + 3 \in \{3;\; 9\} \Rightarrow n \in \{0;\; 6\}$, giá trị lớn nhất là $n = 6$.', 'published'),

('g6_v44_c02_12', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_02', 'Chương II. TÍNH CHIA HẾT TRONG TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'hard', 'v44_CHP_KNTT_6_02_hard_04',
 'Một nhà sách có $80$ quyển truyện tranh và $56$ chiếc thước kẻ đem chia đều vào các gói quà, nhưng sau khi chia còn thừa $8$ quyển truyện và $2$ chiếc thước kẻ. Hỏi có thể chia được nhiều nhất bao nhiêu gói quà?',
 '$9$ gói', '$12$ gói', '$24$ gói', '$18$ gói', 'D',
 'Số truyện và thước đã chia lần lượt là $80 - 8 = 72$ và $56 - 2 = 54$. Số gói quà nhiều nhất là $\text{ƯCLN}(72, 54) = 18$ (thỏa mãn $18 > 8$).', 'published'),

('g6_v44_c02_13', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_02', 'Chương II. TÍNH CHIA HẾT TRONG TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'hard', 'v44_CHP_KNTT_6_02_hard_05',
 'Số học sinh của một câu lạc bộ trong khoảng từ $100$ đến $150$ em. Khi xếp hàng $6$, hàng $8$, hàng $10$ đều thừa $3$ em. Số học sinh của câu lạc bộ đó là:',
 '$123$ học sinh', '$120$ học sinh', '$117$ học sinh', '$143$ học sinh', 'A',
 'Gọi số học sinh là $x \Rightarrow (x - 3) \in \text{BC}(6, 8, 10)$. Ta có $\text{BCNN}(6, 8, 10) = 120$, do $100 \le x \le 150$ nên $x - 3 = 120 \Rightarrow x = 123$.', 'published'),

('g6_v44_c02_14', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_02', 'Chương II. TÍNH CHIA HẾT TRONG TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'hard', 'v44_CHP_KNTT_6_02_hard_06',
 'Ba bạn Nam, Hùng và Dũng cùng đến thư viện vào ngày Chủ nhật. Biết cứ $4$ ngày Nam đến một lần, cứ $6$ ngày Hùng đến một lần và cứ $9$ ngày Dũng đến một lần. Lần tiếp theo cả ba bạn cùng đến thư viện sẽ rơi vào thứ mấy?',
 'Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Bảy', 'B',
 'Số ngày ít nhất để cả ba cùng gặp lại là $\text{BCNN}(4, 6, 9) = 36$ ngày. Vì $36 = 7 \cdot 5 + 1$ (dư $1$ ngày) nên sau Chủ nhật $36$ ngày là Thứ Hai.', 'published'),

('g6_v44_c02_15', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_02', 'Chương II. TÍNH CHIA HẾT TRONG TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'hard', 'v44_CHP_KNTT_6_02_hard_07',
 'Tìm số nguyên tố $p$ sao cho cả $p + 2$ và $p + 4$ đều là số nguyên tố:',
 '$p = 2$', '$p = 5$', '$p = 3$', '$p = 7$', 'C',
 'Với $p = 3$, ta có $p + 2 = 5$ và $p + 4 = 7$ đều là số nguyên tố. Mọi số nguyên tố $p > 3$ đều có dạng $3k + 1$ hoặc $3k + 2$ nên $p + 2$ hoặc $p + 4$ chia hết cho $3$ (là hợp số).', 'published'),

('g6_v44_c02_16', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_02', 'Chương II. TÍNH CHIA HẾT TRONG TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'hard', 'v44_CHP_KNTT_6_02_hard_08',
 'Tổng $S = 3 + 3^2 + 3^3 + 3^4 + \dots + 3^{12}$ chia hết cho số nào sau đây?',
 '$11$', '$17$', '$19$', '$13$', 'D',
 'Nhóm từng $3$ số hạng liên tiếp: $S = (3 + 3^2 + 3^3) + 3^3(3 + 3^2 + 3^3) + \dots + 3^9(3 + 3^2 + 3^3) = 39 \cdot (1 + 3^3 + 3^6 + 3^9)$. Vì $39 = 3 \cdot 13$ nên $S \vdots 13$.', 'published'),

('g6_v44_c02_17', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_02', 'Chương II. TÍNH CHIA HẾT TRONG TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'hard', 'v44_CHP_KNTT_6_02_hard_09',
 'Số $360$ có tất cả bao nhiêu ước tự nhiên?',
 '$24$', '$18$', '$12$', '$20$', 'A',
 'Phân tích $360 = 2^3 \cdot 3^2 \cdot 5^1$. Số ước tự nhiên của $360$ là $(3 + 1)(2 + 1)(1 + 1) = 4 \cdot 3 \cdot 2 = 24$.', 'published'),

('g6_v44_c02_18', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_02', 'Chương II. TÍNH CHIA HẾT TRONG TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'hard', 'v44_CHP_KNTT_6_02_hard_10',
 'Cho hai số tự nhiên $a, b$ ($a < b$) thỏa mãn $\text{ƯCLN}(a, b) = 6$ và $a + b = 42$. Tích $a \cdot b$ lớn nhất có thể bằng:',
 '$360$', '$432$', '$216$', '$396$', 'B',
 'Đặt $a = 6m,\; b = 6n$ với $\text{ƯCLN}(m, n) = 1,\; m < n$. Ta có $m + n = 7 \Rightarrow (m, n) \in \{(1, 6);\; (2, 5);\; (3, 4)\}$. Tích lớn nhất khi $a = 18,\; b = 24$, cho $a \cdot b = 432$.', 'published'),

('g6_v44_c02_19', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_02', 'Chương II. TÍNH CHIA HẾT TRONG TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'hard', 'v44_CHP_KNTT_6_02_hard_11',
 'Tìm số tự nhiên nhỏ nhất khác $0$ sao cho khi chia số đó cho $4$, cho $5$ và cho $6$ có số dư lần lượt là $3$, $4$ và $5$:',
 '$61$', '$60$', '$59$', '$119$', 'C',
 'Gọi số cần tìm là $x$. Vì chia $4, 5, 6$ đều thiếu $1$ nên $(x + 1) \in \text{BC}(4, 5, 6)$. Do $x$ nhỏ nhất khác $0$ nên $x + 1 = \text{BCNN}(4, 5, 6) = 60 \Rightarrow x = 59$.', 'published'),

('g6_v44_c02_20', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_02', 'Chương II. TÍNH CHIA HẾT TRONG TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'hard', 'v44_CHP_KNTT_6_02_hard_12',
 'Một tấm bìa hình chữ nhật có kích thước $96\text{ cm} \times 72\text{ cm}$. Người ta muốn cắt tấm bìa thành các mảnh hình vuông bằng nhau có độ dài cạnh lớn nhất (không thừa bìa). Hỏi cắt được tất cả bao nhiêu mảnh hình vuông?',
 '$24$ mảnh', '$16$ mảnh', '$8$ mảnh', '$12$ mảnh', 'D',
 'Độ dài cạnh hình vuông lớn nhất là $\text{ƯCLN}(96, 72) = 24\text{ cm}$. Số mảnh hình vuông cắt được là $(96 : 24) \cdot (72 : 24) = 4 \cdot 3 = 12$ mảnh.', 'published');

-- ============================================================================
-- Chương III. SỐ NGUYÊN (CHP_KNTT_6_03)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g6_v44_c03_01', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_03', 'Chương III. SỐ NGUYÊN', 'practice', 'easy', 'v44_CHP_KNTT_6_03_easy_01',
 'Số đối của số nguyên $-2026$ là:',
 '$2026$', '$-2026$', '$0$', '$2025$', 'A',
 'Số đối của số nguyên âm $-2026$ là số nguyên dương $2026$.', 'published'),

('g6_v44_c03_02', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_03', 'Chương III. SỐ NGUYÊN', 'practice', 'easy', 'v44_CHP_KNTT_6_03_easy_02',
 'Nhiệt độ lúc $6$ giờ sáng tại một đỉnh núi là $-4^\circ\text{C}$. Đến trưa, nhiệt độ tăng thêm $9^\circ\text{C}$. Nhiệt độ lúc trưa tại đỉnh núi đó là:',
 '$-13^\circ\text{C}$', '$5^\circ\text{C}$', '$-5^\circ\text{C}$', '$13^\circ\text{C}$', 'B',
 'Nhiệt độ lúc trưa tại đỉnh núi là $-4 + 9 = 5^\circ\text{C}$.', 'published'),

('g6_v44_c03_03', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_03', 'Chương III. SỐ NGUYÊN', 'practice', 'medium', 'v44_CHP_KNTT_6_03_medium_01',
 'Bỏ dấu ngoặc rồi tính nhanh giá trị biểu thức $P = 37 - (37 - 45 + 18) + 18$:',
 '$-45$', '$9$', '$45$', '$81$', 'C',
 'Đổi dấu các số hạng khi bỏ ngoặc có dấu trừ đằng trước: $P = 37 - 37 + 45 - 18 + 18 = 45$.', 'published'),

('g6_v44_c03_04', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_03', 'Chương III. SỐ NGUYÊN', 'practice', 'medium', 'v44_CHP_KNTT_6_03_medium_02',
 'Tính nhanh giá trị biểu thức $A = (-47) \cdot 68 + 47 \cdot (-32)$:',
 '$4700$', '$-1692$', '$-470$', '$-4700$', 'D',
 'Ta có $A = (-47) \cdot 68 + (-47) \cdot 32 = (-47) \cdot (68 + 32) = (-47) \cdot 100 = -4700$.', 'published'),

('g6_v44_c03_05', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_03', 'Chương III. SỐ NGUYÊN', 'practice', 'medium', 'v44_CHP_KNTT_6_03_medium_03',
 'Tìm số nguyên $x$ thỏa mãn $2x + 17 = -13$:',
 '$x = -15$', '$x = 15$', '$x = -2$', '$x = 2$', 'A',
 'Ta có $2x = -13 - 17 = -30 \Rightarrow x = (-30) : 2 = -15$.', 'published'),

('g6_v44_c03_06', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_03', 'Chương III. SỐ NGUYÊN', 'practice', 'medium', 'v44_CHP_KNTT_6_03_medium_04',
 'Giá trị của biểu thức $B = (-3)^2 - (-2)^3 + (-1)^{2025}$ bằng:',
 '$0$', '$16$', '$18$', '$-2$', 'B',
 'Ta có $(-3)^2 = 9$, $(-2)^3 = -8$, $(-1)^{2025} = -1$. Do đó $B = 9 - (-8) + (-1) = 9 + 8 - 1 = 16$.', 'published'),

('g6_v44_c03_07', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_03', 'Chương III. SỐ NGUYÊN', 'practice', 'medium', 'v44_CHP_KNTT_6_03_medium_05',
 'Số nguyên $-12$ có tất cả bao nhiêu ước nguyên?',
 '$6$', '$8$', '$12$', '$10$', 'C',
 'Các ước nguyên dương của $-12$ là $1;\; 2;\; 3;\; 4;\; 6;\; 12$ ($6$ ước) và $6$ số đối âm của chúng, nên có tất cả $12$ ước nguyên.', 'published'),

('g6_v44_c03_08', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_03', 'Chương III. SỐ NGUYÊN', 'practice', 'medium', 'v44_CHP_KNTT_6_03_medium_06',
 'Một cửa hàng kinh doanh trong $4$ tháng đầu năm: tháng 1 lỗ $12$ triệu đồng, tháng 2 lãi $18$ triệu đồng, tháng 3 lỗ $7$ triệu đồng, tháng 4 lãi $15$ triệu đồng. Sau $4$ tháng, cửa hàng lãi hay lỗ bao nhiêu tiền?',
 'Lỗ $14$ triệu đồng', 'Lãi $28$ triệu đồng', 'Lãi $12$ triệu đồng', 'Lãi $14$ triệu đồng', 'D',
 'Tổng kết sau $4$ tháng: $(-12) + 18 + (-7) + 15 = 14$ triệu đồng, tức là cửa hàng lãi $14$ triệu đồng.', 'published'),

('g6_v44_c03_09', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_03', 'Chương III. SỐ NGUYÊN', 'practice', 'hard', 'v44_CHP_KNTT_6_03_hard_01',
 'Tính nhanh tổng dãy số đan dấu $S = 1 - 2 + 3 - 4 + 5 - 6 + \dots + 99 - 100$:',
 '$-50$', '$50$', '$-100$', '$-51$', 'A',
 'Nhóm thành $50$ cặp: $S = (1 - 2) + (3 - 4) + \dots + (99 - 100) = 50 \cdot (-1) = -50$.', 'published'),

('g6_v44_c03_10', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_03', 'Chương III. SỐ NGUYÊN', 'practice', 'hard', 'v44_CHP_KNTT_6_03_hard_02',
 'Tính giá trị của tổng $T = 2 - 4 + 6 - 8 + \dots + 46 - 48 + 50$:',
 '$-24$', '$26$', '$24$', '$28$', 'B',
 'Từ $2$ đến $48$ có $24$ số chẵn, chia thành $12$ cặp, mỗi cặp bằng $-2$. Suy ra $T = 12 \cdot (-2) + 50 = -24 + 50 = 26$.', 'published'),

('g6_v44_c03_11', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_03', 'Chương III. SỐ NGUYÊN', 'practice', 'hard', 'v44_CHP_KNTT_6_03_hard_03',
 'Giá trị của biểu thức $C = -25 - [(-18) - (25 - 42)]$ bằng:',
 '$-26$', '$-60$', '$-24$', '$24$', 'C',
 'Ta có $25 - 42 = -17$; $(-18) - (-17) = -18 + 17 = -1$. Do đó $C = -25 - (-1) = -25 + 1 = -24$.', 'published'),

('g6_v44_c03_12', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_03', 'Chương III. SỐ NGUYÊN', 'practice', 'hard', 'v44_CHP_KNTT_6_03_hard_04',
 'Tổng tất cả các số nguyên $x$ thỏa mãn $(x + 5) \cdot (2x - 8) = 0$ bằng:',
 '$9$', '$1$', '$-9$', '$-1$', 'D',
 'Ta có $x + 5 = 0 \Rightarrow x = -5$ hoặc $2x - 8 = 0 \Rightarrow x = 4$. Tổng các giá trị của $x$ là $(-5) + 4 = -1$.', 'published'),

('g6_v44_c03_13', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_03', 'Chương III. SỐ NGUYÊN', 'practice', 'hard', 'v44_CHP_KNTT_6_03_hard_05',
 'Có bao nhiêu cặp số nguyên $(x;\; y)$ thỏa mãn $(x - 2)(y + 3) = -5$?',
 '$4$', '$2$', '$6$', '$8$', 'A',
 'Vì $-5$ có $4$ ước nguyên là $1;\; -1;\; 5;\; -5$, nên $(x - 2;\; y + 3) \in \{(1, -5);\; (-1, 5);\; (5, -1);\; (-5, 1)\}$, cho đúng $4$ cặp $(x;\; y)$.', 'published'),

('g6_v44_c03_14', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_03', 'Chương III. SỐ NGUYÊN', 'practice', 'hard', 'v44_CHP_KNTT_6_03_hard_06',
 'Có bao nhiêu số nguyên $x$ thỏa mãn $(x + 5) \vdots (x + 1)$?',
 '$3$', '$6$', '$4$', '$2$', 'B',
 'Ta có $x + 5 = (x + 1) + 4$, nên $4 \vdots (x + 1) \Rightarrow x + 1 \in \{-4;\; -2;\; -1;\; 1;\; 2;\; 4\}$, suy ra có $6$ số nguyên $x$ thỏa mãn.', 'published'),

('g6_v44_c03_15', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_03', 'Chương III. SỐ NGUYÊN', 'practice', 'hard', 'v44_CHP_KNTT_6_03_hard_07',
 'Tổng tất cả các số nguyên $x$ thỏa mãn $(x - 3)^2 = 16$ bằng:',
 '$7$', '$0$', '$6$', '$8$', 'C',
 'Vì $16 = 4^2 = (-4)^2$ nên $x - 3 = 4 \Rightarrow x = 7$ hoặc $x - 3 = -4 \Rightarrow x = -1$. Tổng là $7 + (-1) = 6$.', 'published'),

('g6_v44_c03_16', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_03', 'Chương III. SỐ NGUYÊN', 'practice', 'hard', 'v44_CHP_KNTT_6_03_hard_08',
 'Trong một bài kiểm tra gồm $25$ câu hỏi trắc nghiệm, mỗi câu đúng được $+4$ điểm, mỗi câu sai bị $-2$ điểm (không bỏ trống câu nào). Bạn Nam đạt tổng cộng $64$ điểm. Hỏi bạn Nam đã trả lời đúng bao nhiêu câu?',
 '$16$ câu', '$18$ câu', '$20$ câu', '$19$ câu', 'D',
 'Nếu đúng cả $25$ câu sẽ được $100$ điểm; mỗi câu sai làm giảm $4 - (-2) = 6$ điểm. Số câu sai là $(100 - 64) : 6 = 6$, nên số câu đúng là $25 - 6 = 19$ câu.', 'published'),

('g6_v44_c03_17', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_03', 'Chương III. SỐ NGUYÊN', 'practice', 'hard', 'v44_CHP_KNTT_6_03_hard_09',
 'Một tàu lặn khảo sát đang ở độ sâu $-35\text{ m}$ so với mực nước biển. Tàu lặn xuống đều đặn thêm $12\text{ m}$ mỗi phút trong $8$ phút, rồi nổi lên đều đặn $15\text{ m}$ mỗi phút trong $5$ phút. Vị trí cuối cùng của tàu so với mực nước biển là:',
 '$-56\text{ m}$', '$-206\text{ m}$', '$-14\text{ m}$', '$-66\text{ m}$', 'A',
 'Vị trí cuối cùng của tàu là $-35 - 12 \cdot 8 + 15 \cdot 5 = -35 - 96 + 75 = -56\text{ m}$.', 'published'),

('g6_v44_c03_18', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_03', 'Chương III. SỐ NGUYÊN', 'practice', 'hard', 'v44_CHP_KNTT_6_03_hard_10',
 'Cho hai số nguyên $a, b$ thỏa mãn $a \cdot b < 0$ và $a - b > 0$. Khẳng định nào sau đây luôn đúng?',
 '$a < 0$ và $b > 0$', '$a > 0$ và $b < 0$', '$a > 0$ và $b > 0$', '$a < 0$ và $b < 0$', 'B',
 'Vì $a \cdot b < 0$ nên $a$ và $b$ trái dấu. Lại có $a - b > 0 \Rightarrow a > b$, suy ra $a > 0$ và $b < 0$.', 'published'),

('g6_v44_c03_19', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_03', 'Chương III. SỐ NGUYÊN', 'practice', 'hard', 'v44_CHP_KNTT_6_03_hard_11',
 'Tính nhanh giá trị biểu thức $K = 35 \cdot (-27) + 27 \cdot (-65) + 2700$:',
 '$-5400$', '$5400$', '$0$', '$2700$', 'C',
 'Ta có $K = (-27) \cdot (35 + 65) + 2700 = (-27) \cdot 100 + 2700 = -2700 + 2700 = 0$.', 'published'),

('g6_v44_c03_20', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_03', 'Chương III. SỐ NGUYÊN', 'practice', 'hard', 'v44_CHP_KNTT_6_03_hard_12',
 'Tìm số nguyên $x$ thỏa mãn $4 \cdot (x - 5) - 3 \cdot (x + 2) = -19$:',
 '$x = -7$', '$x = 5$', '$x = -5$', '$x = 7$', 'D',
 'Khai triển và thu gọn: $4x - 20 - 3x - 6 = -19 \Rightarrow x - 26 = -19 \Rightarrow x = -19 + 26 = 7$.', 'published');

-- ============================================================================
-- Chương IV. MỘT SỐ HÌNH PHẲNG TRONG THỰC TIỄN (CHP_KNTT_6_04)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g6_v44_c04_01', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_04', 'Chương IV. MỘT SỐ HÌNH PHẲNG TRONG THỰC TIỄN', 'practice', 'easy', 'v44_CHP_KNTT_6_04_easy_01',
 'Hình lục giác đều $ABCDEF$ được ghép từ $6$ tam giác đều bằng nhau có cạnh bằng $5\text{ cm}$. Độ dài đường chéo chính $AD$ của hình lục giác đều đó là:',
 '$10\text{ cm}$', '$5\text{ cm}$', '$15\text{ cm}$', '$30\text{ cm}$', 'A',
 'Đường chéo chính của hình lục giác đều dài gấp đôi cạnh của nó, nên $AD = 2 \cdot 5 = 10\text{ cm}$.', 'published'),

('g6_v44_c04_02', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_04', 'Chương IV. MỘT SỐ HÌNH PHẲNG TRONG THỰC TIỄN', 'practice', 'easy', 'v44_CHP_KNTT_6_04_easy_02',
 'Một hình thoi có độ dài hai đường chéo lần lượt là $10\text{ cm}$ và $8\text{ cm}$. Diện tích của hình thoi đó là:',
 '$80\text{ cm}^2$', '$40\text{ cm}^2$', '$18\text{ cm}^2$', '$36\text{ cm}^2$', 'B',
 'Diện tích hình thoi bằng nửa tích hai đường chéo: $S = \frac{10 \cdot 8}{2} = 40\text{ cm}^2$.', 'published'),

('g6_v44_c04_03', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_04', 'Chương IV. MỘT SỐ HÌNH PHẲNG TRONG THỰC TIỄN', 'practice', 'medium', 'v44_CHP_KNTT_6_04_medium_01',
 'Phát biểu nào sau đây là SAI khi nói về các hình phẳng đã học?',
 'Hình thoi có bốn cạnh bằng nhau và hai đường chéo vuông góc với nhau.',
 'Hình thang cân có hai cạnh bên bằng nhau và hai đường chéo bằng nhau.',
 'Hình bình hành luôn có hai đường chéo bằng nhau và vuông góc với nhau.',
 'Hình chữ nhật có hai đường chéo bằng nhau và cắt nhau tại trung điểm của mỗi đường.', 'C',
 'Hình bình hành tổng quát chỉ có hai đường chéo cắt nhau tại trung điểm của mỗi đường, không nhất thiết bằng nhau hay vuông góc.', 'published'),

('g6_v44_c04_04', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_04', 'Chương IV. MỘT SỐ HÌNH PHẲNG TRONG THỰC TIỄN', 'practice', 'medium', 'v44_CHP_KNTT_6_04_medium_02',
 'Một hình thoi có diện tích bằng $90\text{ cm}^2$ và độ dài một đường chéo là $15\text{ cm}$. Độ dài đường chéo còn lại của hình thoi đó là:',
 '$6\text{ cm}$', '$9\text{ cm}$', '$15\text{ cm}$', '$12\text{ cm}$', 'D',
 'Từ $S = \frac{d_1 \cdot d_2}{2}$ suy ra $d_2 = \frac{2S}{d_1} = \frac{2 \cdot 90}{15} = 12\text{ cm}$.', 'published'),

('g6_v44_c04_05', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_04', 'Chương IV. MỘT SỐ HÌNH PHẲNG TRONG THỰC TIỄN', 'practice', 'medium', 'v44_CHP_KNTT_6_04_medium_03',
 'Một sợi dây thép dài $72\text{ cm}$ được uốn vừa khít thành một hình vuông. Diện tích của hình vuông tạo thành là:',
 '$324\text{ cm}^2$', '$288\text{ cm}^2$', '$144\text{ cm}^2$', '$360\text{ cm}^2$', 'A',
 'Cạnh hình vuông là $72 : 4 = 18\text{ cm}$, suy ra diện tích $S = 18 \cdot 18 = 324\text{ cm}^2$.', 'published'),

('g6_v44_c04_06', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_04', 'Chương IV. MỘT SỐ HÌNH PHẲNG TRONG THỰC TIỄN', 'practice', 'medium', 'v44_CHP_KNTT_6_04_medium_04',
 'Một mảnh đất hình chữ nhật có chu vi bằng $84\text{ m}$ và chiều dài hơn chiều rộng $10\text{ m}$. Diện tích của mảnh đất đó là:',
 '$400\text{ m}^2$', '$416\text{ m}^2$', '$442\text{ m}^2$', '$384\text{ m}^2$', 'B',
 'Nửa chu vi là $84 : 2 = 42\text{ m}$. Chiều dài là $(42 + 10) : 2 = 26\text{ m}$, chiều rộng là $16\text{ m}$, nên $S = 26 \cdot 16 = 416\text{ m}^2$.', 'published'),

('g6_v44_c04_07', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_04', 'Chương IV. MỘT SỐ HÌNH PHẲNG TRONG THỰC TIỄN', 'practice', 'medium', 'v44_CHP_KNTT_6_04_medium_05',
 'Một hình bình hành có độ dài đáy là $2\text{ dm}$ và chiều cao tương ứng là $15\text{ cm}$. Diện tích của hình bình hành đó là:',
 '$30\text{ cm}^2$', '$150\text{ cm}^2$', '$300\text{ cm}^2$', '$600\text{ cm}^2$', 'C',
 'Đổi $2\text{ dm} = 20\text{ cm}$. Diện tích hình bình hành là $S = 20 \cdot 15 = 300\text{ cm}^2$.', 'published'),

('g6_v44_c04_08', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_04', 'Chương IV. MỘT SỐ HÌNH PHẲNG TRONG THỰC TIỄN', 'practice', 'medium', 'v44_CHP_KNTT_6_04_medium_06',
 'Một hình thang cân có diện tích bằng $120\text{ cm}^2$, chiều cao bằng $8\text{ cm}$ và đáy nhỏ bằng $11\text{ cm}$. Độ dài đáy lớn của hình thang cân đó là:',
 '$15\text{ cm}$', '$21\text{ cm}$', '$17\text{ cm}$', '$19\text{ cm}$', 'D',
 'Tổng độ dài hai đáy là $\frac{2 \cdot 120}{8} = 30\text{ cm}$, suy ra đáy lớn dài $30 - 11 = 19\text{ cm}$.', 'published'),

('g6_v44_c04_09', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_04', 'Chương IV. MỘT SỐ HÌNH PHẲNG TRONG THỰC TIỄN', 'practice', 'hard', 'v44_CHP_KNTT_6_04_hard_01',
 'Một mảnh vườn hình chữ nhật dài $30\text{ m}$, rộng $20\text{ m}$. Người ta làm hai lối đi vuông góc nhau (dạng chữ thập) cắt ngang và cắt dọc mảnh vườn, mỗi lối đi rộng $2\text{ m}$. Diện tích phần đất còn lại để trồng rau là:',
 '$504\text{ m}^2$', '$500\text{ m}^2$', '$508\text{ m}^2$', '$496\text{ m}^2$', 'A',
 'Diện tích hai lối đi là $30 \cdot 2 + 20 \cdot 2 - 2 \cdot 2 = 96\text{ m}^2$. Phần trồng rau còn lại: $30 \cdot 20 - 96 = 504\text{ m}^2$.', 'published'),

('g6_v44_c04_10', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_04', 'Chương IV. MỘT SỐ HÌNH PHẲNG TRONG THỰC TIỄN', 'practice', 'hard', 'v44_CHP_KNTT_6_04_hard_02',
 'Một hồ bơi hình chữ nhật dài $25\text{ m}$, rộng $12\text{ m}$. Xung quanh hồ bơi người ta lát một lối đi bao quanh rộng đều $2\text{ m}$. Diện tích phần lối đi lát gạch đó là:',
 '$148\text{ m}^2$', '$164\text{ m}^2$', '$156\text{ m}^2$', '$82\text{ m}^2$', 'B',
 'Hình chữ nhật lớn gồm cả hồ và lối đi có kích thước $29\text{ m} \times 16\text{ m}$. Diện tích lối đi là $29 \cdot 16 - 25 \cdot 12 = 464 - 300 = 164\text{ m}^2$.', 'published'),

('g6_v44_c04_11', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_04', 'Chương IV. MỘT SỐ HÌNH PHẲNG TRONG THỰC TIỄN', 'practice', 'hard', 'v44_CHP_KNTT_6_04_hard_03',
 'Một sân hình chữ nhật dài $12\text{ m}$, rộng $6\text{ m}$ được lát kín bằng các viên gạch hình vuông cạnh $40\text{ cm}$ (coi mạch vữa không đáng kể). Biết mỗi viên gạch giá $18\,000$ đồng, tổng số tiền mua gạch lát kín sân là:',
 '$7\,200\,000$ đồng', '$9\,000\,000$ đồng', '$8\,100\,000$ đồng', '$6\,480\,000$ đồng', 'C',
 'Số viên gạch cần dùng là $(1200 : 40) \cdot (600 : 40) = 30 \cdot 15 = 450$ viên. Tổng tiền mua gạch là $450 \cdot 18\,000 = 8\,100\,000$ đồng.', 'published'),

('g6_v44_c04_12', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_04', 'Chương IV. MỘT SỐ HÌNH PHẲNG TRONG THỰC TIỄN', 'practice', 'hard', 'v44_CHP_KNTT_6_04_hard_04',
 'Một mảnh đất hình chữ L được tạo thành bằng cách cắt bỏ một góc hình chữ nhật kích thước $4\text{ m} \times 3\text{ m}$ từ một miếng đất hình chữ nhật lớn kích thước $16\text{ m} \times 10\text{ m}$. Chu vi của mảnh đất hình chữ L sau khi cắt là:',
 '$38\text{ m}$', '$45\text{ m}$', '$48\text{ m}$', '$52\text{ m}$', 'D',
 'Khi cắt bỏ một hình chữ nhật ở góc, tổng độ dài hai cạnh mới tạo ra đúng bằng hai đoạn bị cắt đi nên chu vi không đổi: $P = 2 \cdot (16 + 10) = 52\text{ m}$.', 'published'),

('g6_v44_c04_13', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_04', 'Chương IV. MỘT SỐ HÌNH PHẲNG TRONG THỰC TIỄN', 'practice', 'hard', 'v44_CHP_KNTT_6_04_hard_05',
 'Ghép $3$ hình vuông giống hệt nhau nằm kề nhau thành một hàng ngang tạo thành một hình chữ nhật có chu vi bằng $64\text{ cm}$. Diện tích của hình chữ nhật đó là:',
 '$192\text{ cm}^2$', '$256\text{ cm}^2$', '$144\text{ cm}^2$', '$128\text{ cm}^2$', 'A',
 'Gọi cạnh mỗi hình vuông là $a$, chu vi hình chữ nhật là $8a = 64 \Rightarrow a = 8\text{ cm}$. Diện tích hình chữ nhật là $3 \cdot 8 \cdot 8 = 192\text{ cm}^2$.', 'published'),

('g6_v44_c04_14', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_04', 'Chương IV. MỘT SỐ HÌNH PHẲNG TRONG THỰC TIỄN', 'practice', 'hard', 'v44_CHP_KNTT_6_04_hard_06',
 'Một hình chữ nhật có chiều dài gấp $3$ lần chiều rộng. Nếu giảm chiều dài đi $4\text{ cm}$ và giữ nguyên chiều rộng thì diện tích giảm đi $36\text{ cm}^2$. Chu vi của hình chữ nhật ban đầu là:',
 '$64\text{ cm}$', '$72\text{ cm}$', '$80\text{ cm}$', '$54\text{ cm}$', 'B',
 'Chiều rộng hình chữ nhật là $36 : 4 = 9\text{ cm}$, chiều dài là $3 \cdot 9 = 27\text{ cm}$. Chu vi ban đầu là $2 \cdot (27 + 9) = 72\text{ cm}$.', 'published'),

('g6_v44_c04_15', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_04', 'Chương IV. MỘT SỐ HÌNH PHẲNG TRONG THỰC TIỄN', 'practice', 'hard', 'v44_CHP_KNTT_6_04_hard_07',
 'Một khu vườn hình chữ nhật có chiều dài $24\text{ m}$ và chiều rộng $15\text{ m}$. Người ta làm một lối đi hình bình hành chạy từ cạnh chiều dài trên xuống cạnh chiều dài dưới với cạnh đáy bằng $3\text{ m}$. Diện tích phần đất còn lại để trồng hoa là:',
 '$288\text{ m}^2$', '$330\text{ m}^2$', '$315\text{ m}^2$', '$324\text{ m}^2$', 'C',
 'Lối đi hình bình hành có đáy $3\text{ m}$ và chiều cao bằng chiều rộng vườn là $15\text{ m}$, diện tích $3 \cdot 15 = 45\text{ m}^2$. Phần trồng hoa còn lại: $24 \cdot 15 - 45 = 315\text{ m}^2$.', 'published'),

('g6_v44_c04_16', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_04', 'Chương IV. MỘT SỐ HÌNH PHẲNG TRONG THỰC TIỄN', 'practice', 'hard', 'v44_CHP_KNTT_6_04_hard_08',
 'Trong một sân chơi hình chữ nhật có chiều dài $18\text{ m}$, chiều rộng $10\text{ m}$, người ta trồng cỏ ở phần bồn hoa hình thoi có $4$ đỉnh là trung điểm $4$ cạnh của sân chơi. Diện tích phần sân còn lại (không trồng cỏ) là:',
 '$120\text{ m}^2$', '$60\text{ m}^2$', '$100\text{ m}^2$', '$90\text{ m}^2$', 'D',
 'Hình thoi có hai đường chéo lần lượt bằng $18\text{ m}$ và $10\text{ m}$ nên diện tích là $\frac{18 \cdot 10}{2} = 90\text{ m}^2$. Phần sân còn lại: $18 \cdot 10 - 90 = 90\text{ m}^2$.', 'published'),

('g6_v44_c04_17', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_04', 'Chương IV. MỘT SỐ HÌNH PHẲNG TRONG THỰC TIỄN', 'practice', 'hard', 'v44_CHP_KNTT_6_04_hard_09',
 'Một hình bình hành có hai cạnh kề nhau dài $15\text{ cm}$ và $10\text{ cm}$. Biết chiều cao ứng với cạnh $15\text{ cm}$ bằng $6\text{ cm}$. Chiều cao ứng với cạnh $10\text{ cm}$ bằng:',
 '$9\text{ cm}$', '$4\text{ cm}$', '$12\text{ cm}$', '$8\text{ cm}$', 'A',
 'Diện tích hình bình hành là $S = 15 \cdot 6 = 90\text{ cm}^2$. Chiều cao ứng với cạnh $10\text{ cm}$ là $90 : 10 = 9\text{ cm}$.', 'published'),

('g6_v44_c04_18', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_04', 'Chương IV. MỘT SỐ HÌNH PHẲNG TRONG THỰC TIỄN', 'practice', 'hard', 'v44_CHP_KNTT_6_04_hard_10',
 'Một thửa ruộng hình thang cân có đáy bé $14\text{ m}$, đáy lớn $22\text{ m}$. Nếu mở rộng đáy lớn thêm $5\text{ m}$ (giữ nguyên đáy bé và chiều cao) thì diện tích thửa ruộng tăng thêm $30\text{ m}^2$. Diện tích thửa ruộng ban đầu là:',
 '$180\text{ m}^2$', '$216\text{ m}^2$', '$246\text{ m}^2$', '$192\text{ m}^2$', 'B',
 'Phần diện tích tăng thêm là một tam giác đáy $5\text{ m}$, nên chiều cao hình thang là $\frac{2 \cdot 30}{5} = 12\text{ m}$. Diện tích ban đầu là $\frac{(14 + 22) \cdot 12}{2} = 216\text{ m}^2$.', 'published'),

('g6_v44_c04_19', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_04', 'Chương IV. MỘT SỐ HÌNH PHẲNG TRONG THỰC TIỄN', 'practice', 'hard', 'v44_CHP_KNTT_6_04_hard_11',
 'Một nền nhà hình chữ nhật dài $9\text{ m}$, rộng $6\text{ m}$ cần lát kín bằng gạch hình vuông cạnh $60\text{ cm}$. Biết mỗi thùng gạch đóng gói đúng $4$ viên và cửa hàng chỉ bán nguyên thùng (coi mạch vữa không đáng kể). Cần mua ít nhất bao nhiêu thùng gạch?',
 '$37$ thùng', '$40$ thùng', '$38$ thùng', '$36$ thùng', 'C',
 'Số viên gạch cần lát là $(900 : 60) \cdot (600 : 60) = 15 \cdot 10 = 150$ viên. Vì $150 = 4 \cdot 37 + 2$ nên cần mua ít nhất $37 + 1 = 38$ thùng.', 'published'),

('g6_v44_c04_20', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_04', 'Chương IV. MỘT SỐ HÌNH PHẲNG TRONG THỰC TIỄN', 'practice', 'hard', 'v44_CHP_KNTT_6_04_hard_12',
 'Một hình lục giác đều được ghép từ $6$ tam giác đều bằng nhau, biết diện tích mỗi tam giác đều là $16\text{ cm}^2$. Cắt đôi hình lục giác đều đó theo một đường chéo chính thì thu được hai hình thang cân bằng nhau. Diện tích của mỗi hình thang cân đó là:',
 '$32\text{ cm}^2$', '$64\text{ cm}^2$', '$96\text{ cm}^2$', '$48\text{ cm}^2$', 'D',
 'Cắt đôi lục giác đều theo một đường chéo chính cho $2$ hình thang cân, mỗi hình gồm $3$ tam giác đều nên diện tích là $3 \cdot 16 = 48\text{ cm}^2$.', 'published');

-- ============================================================================
-- Chương V. TÍNH ĐỐI XỨNG CỦA HÌNH PHẲNG TRONG TỰ NHIÊN (CHP_KNTT_6_05)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g6_v44_c05_01', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_05', 'Chương V. TÍNH ĐỐI XỨNG CỦA HÌNH PHẲNG TRONG TỰ NHIÊN', 'practice', 'easy', 'v44_CHP_KNTT_6_05_easy_01',
 'Hình vuông có bao nhiêu trục đối xứng?',
 '$4$ trục đối xứng', '$2$ trục đối xứng', '$1$ trục đối xứng', '$8$ trục đối xứng', 'A',
 'Hình vuông có $4$ trục đối xứng: $2$ đường chéo và $2$ đường thẳng đi qua trung điểm các cặp cạnh đối diện.', 'published'),

('g6_v44_c05_02', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_05', 'Chương V. TÍNH ĐỐI XỨNG CỦA HÌNH PHẲNG TRONG TỰ NHIÊN', 'practice', 'easy', 'v44_CHP_KNTT_6_05_easy_02',
 'Hình nào sau đây có trục đối xứng nhưng KHÔNG có tâm đối xứng?',
 'Hình thoi', 'Hình thang cân', 'Hình bình hành', 'Hình lục giác đều', 'B',
 'Hình thang cân có $1$ trục đối xứng đi qua trung điểm hai đáy nhưng không có tâm đối xứng.', 'published'),

('g6_v44_c05_03', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_05', 'Chương V. TÍNH ĐỐI XỨNG CỦA HÌNH PHẲNG TRONG TỰ NHIÊN', 'practice', 'medium', 'v44_CHP_KNTT_6_05_medium_01',
 'Hình tam giác đều có tính chất đối xứng nào sau đây?',
 'Có $3$ trục đối xứng và $1$ tâm đối xứng.',
 'Có $1$ trục đối xứng và $1$ tâm đối xứng.',
 'Có $3$ trục đối xứng và không có tâm đối xứng.',
 'Không có trục đối xứng và không có tâm đối xứng.', 'C',
 'Tam giác đều có $3$ trục đối xứng nhưng không có tâm đối xứng (quay nửa vòng quanh tâm không trùng lại hình ban đầu).', 'published'),

('g6_v44_c05_04', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_05', 'Chương V. TÍNH ĐỐI XỨNG CỦA HÌNH PHẲNG TRONG TỰ NHIÊN', 'practice', 'medium', 'v44_CHP_KNTT_6_05_medium_02',
 'Hình lục giác đều có bao nhiêu trục đối xứng và có tâm đối xứng không?',
 'Có $3$ trục đối xứng và có tâm đối xứng.',
 'Có $6$ trục đối xứng và không có tâm đối xứng.',
 'Có $12$ trục đối xứng và có tâm đối xứng.',
 'Có $6$ trục đối xứng và có tâm đối xứng.', 'D',
 'Lục giác đều có $6$ trục đối xứng ($3$ đường chéo chính và $3$ đường qua trung điểm các cặp cạnh đối) và có $1$ tâm đối xứng.', 'published'),

('g6_v44_c05_05', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_05', 'Chương V. TÍNH ĐỐI XỨNG CỦA HÌNH PHẲNG TRONG TỰ NHIÊN', 'practice', 'medium', 'v44_CHP_KNTT_6_05_medium_03',
 'Trong các chữ cái in hoa kiểu cân đối sau: $\text{A},\; \text{B},\; \text{N},\; \text{W}$, chữ cái nào KHÔNG có trục đối xứng?',
 'Chữ $\text{N}$', 'Chữ $\text{A}$', 'Chữ $\text{B}$', 'Chữ $\text{W}$', 'A',
 'Chữ $\text{A}, \text{W}$ có trục đối xứng dọc, chữ $\text{B}$ kiểu cân đối có trục đối xứng ngang; chữ $\text{N}$ chỉ có tâm đối xứng.', 'published'),

('g6_v44_c05_06', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_05', 'Chương V. TÍNH ĐỐI XỨNG CỦA HÌNH PHẲNG TRONG TỰ NHIÊN', 'practice', 'medium', 'v44_CHP_KNTT_6_05_medium_04',
 'Khẳng định nào sau đây là ĐÚNG về tính đối xứng của hình tròn?',
 'Hình tròn chỉ có $2$ trục đối xứng vuông góc với nhau.',
 'Hình tròn có vô số trục đối xứng và có đúng $1$ tâm đối xứng.',
 'Hình tròn có vô số tâm đối xứng và vô số trục đối xứng.',
 'Hình tròn có $4$ trục đối xứng và $1$ tâm đối xứng.', 'B',
 'Mọi đường thẳng đi qua tâm hình tròn đều là trục đối xứng (vô số trục), và hình tròn có duy nhất $1$ tâm đối xứng là tâm của nó.', 'published'),

('g6_v44_c05_07', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_05', 'Chương V. TÍNH ĐỐI XỨNG CỦA HÌNH PHẲNG TRONG TỰ NHIÊN', 'practice', 'medium', 'v44_CHP_KNTT_6_05_medium_05',
 'Xét $4$ biển báo giao thông sau: (1) Biển "Cấm đi ngược chiều" (hình tròn đỏ có dải trắng nằm ngang ở chính giữa), (2) Biển "Giao nhau với đường ưu tiên" (tam giác đều viền đỏ, nền vàng trơn), (3) Biển "Cấm đỗ xe" (hình tròn xanh viền đỏ có $1$ gạch đỏ chéo qua tâm), (4) Biển "Cấm rẽ trái" (hình tròn có mũi tên rẽ trái bị gạch chéo). Biển báo nào KHÔNG có trục đối xứng cũng KHÔNG có tâm đối xứng?',
 'Biển (1)', 'Biển (3)', 'Biển (4)', 'Biển (2)', 'C',
 'Biển (1) và (3) có cả trục và tâm đối xứng; biển (2) có $3$ trục đối xứng; chỉ biển (4) không có trục đối xứng lẫn tâm đối xứng.', 'published'),

('g6_v44_c05_08', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_05', 'Chương V. TÍNH ĐỐI XỨNG CỦA HÌNH PHẲNG TRONG TỰ NHIÊN', 'practice', 'medium', 'v44_CHP_KNTT_6_05_medium_06',
 'Xét các chữ số kiểu nét đều trên màn hình đồng hồ điện tử $7$ đoạn: $0,\; 2,\; 3,\; 5,\; 8$. Có bao nhiêu chữ số trong đó vừa có trục đối xứng vừa có tâm đối xứng?',
 '$1$ chữ số', '$3$ chữ số', '$4$ chữ số', '$2$ chữ số', 'D',
 'Chỉ có $2$ chữ số là $0$ và $8$ vừa có trục đối xứng (ngang và dọc) vừa có tâm đối xứng.', 'published'),

('g6_v44_c05_09', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_05', 'Chương V. TÍNH ĐỐI XỨNG CỦA HÌNH PHẲNG TRONG TỰ NHIÊN', 'practice', 'hard', 'v44_CHP_KNTT_6_05_hard_01',
 'Nhìn vào gương phẳng, bạn An thấy hình ảnh một chiếc đồng hồ kim (không ghi số, chỉ có vạch chia giờ) đang chỉ đúng $3$ giờ $20$ phút. Thời gian thực tế lúc đó là mấy giờ?',
 '$8$ giờ $40$ phút', '$9$ giờ $40$ phút', '$8$ giờ $20$ phút', '$9$ giờ $20$ phút', 'A',
 'Do tính đối xứng qua trục thẳng đứng $12 - 6$, tổng giờ thật và giờ trong gương bằng $12$ giờ: $11\text{ giờ } 60\text{ phút} - 3\text{ giờ } 20\text{ phút} = 8\text{ giờ } 40\text{ phút}$.', 'published'),

('g6_v44_c05_10', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_05', 'Chương V. TÍNH ĐỐI XỨNG CỦA HÌNH PHẲNG TRONG TỰ NHIÊN', 'practice', 'hard', 'v44_CHP_KNTT_6_05_hard_02',
 'Gấp đôi một tờ giấy hình vuông hai lần liên tiếp theo hai đường gấp vuông góc nhau đi qua tâm tờ giấy. Tại góc gấp chung (tâm tờ giấy), cắt bỏ một hình vuông nhỏ cạnh $3\text{ cm}$ dọc theo hai mép gấp. Khi mở phẳng tờ giấy ra, lỗ thủng ở giữa có dạng hình gì và chu vi bằng bao nhiêu?',
 'Hình vuông, chu vi $12\text{ cm}$', 'Hình vuông, chu vi $24\text{ cm}$', 'Hình thoi, chu vi $12\text{ cm}$', 'Hình chữ nhật, chu vi $18\text{ cm}$', 'B',
 'Khi mở tờ giấy ra, $4$ hình vuông nhỏ cạnh $3\text{ cm}$ ghép lại thành một hình vuông lớn cạnh $2 \cdot 3 = 6\text{ cm}$, có chu vi $4 \cdot 6 = 24\text{ cm}$.', 'published'),

('g6_v44_c05_11', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_05', 'Chương V. TÍNH ĐỐI XỨNG CỦA HÌNH PHẲNG TRONG TỰ NHIÊN', 'practice', 'hard', 'v44_CHP_KNTT_6_05_hard_03',
 'Xét $4$ phát biểu sau: (1) Hình chữ nhật và hình thoi (không phải hình vuông) đều có đúng $2$ trục đối xứng; (2) Mọi hình có tâm đối xứng đều có trục đối xứng; (3) Tam giác đều có $3$ trục đối xứng nhưng không có tâm đối xứng; (4) Hình thang cân có $1$ trục đối xứng và $1$ tâm đối xứng. Có bao nhiêu phát biểu ĐÚNG?',
 '$1$ phát biểu', '$3$ phát biểu', '$2$ phát biểu', '$4$ phát biểu', 'C',
 'Chỉ có $2$ phát biểu đúng là (1) và (3). Phát biểu (2) sai (phản ví dụ: hình bình hành); phát biểu (4) sai vì hình thang cân không có tâm đối xứng.', 'published'),

('g6_v44_c05_12', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_05', 'Chương V. TÍNH ĐỐI XỨNG CỦA HÌNH PHẲNG TRONG TỰ NHIÊN', 'practice', 'hard', 'v44_CHP_KNTT_6_05_hard_04',
 'Gọi $a,\; b,\; c,\; d$ lần lượt là số trục đối xứng của hình tam giác đều, hình chữ nhật (không phải hình vuông), hình vuông và hình lục giác đều. Giá trị của tổng $a + b + c + d$ bằng:',
 '$13$', '$14$', '$16$', '$15$', 'D',
 'Ta có $a = 3$, $b = 2$, $c = 4$, $d = 6$, suy ra $a + b + c + d = 3 + 2 + 4 + 6 = 15$.', 'published'),

('g6_v44_c05_13', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_05', 'Chương V. TÍNH ĐỐI XỨNG CỦA HÌNH PHẲNG TRONG TỰ NHIÊN', 'practice', 'hard', 'v44_CHP_KNTT_6_05_hard_05',
 'Xét dãy $6$ chữ cái in hoa kiểu cân đối: $\text{C},\; \text{H},\; \text{N},\; \text{S},\; \text{T},\; \text{Z}$. Có bao nhiêu chữ cái trong dãy có trục đối xứng?',
 '$3$ chữ cái', '$2$ chữ cái', '$4$ chữ cái', '$5$ chữ cái', 'A',
 'Có $3$ chữ cái có trục đối xứng là $\text{C}$ (trục ngang), $\text{H}$ (trục ngang và dọc), $\text{T}$ (trục dọc); các chữ $\text{N},\; \text{S},\; \text{Z}$ chỉ có tâm đối xứng.', 'published'),

('g6_v44_c05_14', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_05', 'Chương V. TÍNH ĐỐI XỨNG CỦA HÌNH PHẲNG TRONG TỰ NHIÊN', 'practice', 'hard', 'v44_CHP_KNTT_6_05_hard_06',
 'Trên trục số, điểm $A$ biểu diễn số nguyên $-7$ và điểm $B$ biểu diễn số nguyên $13$. Điểm $M$ là tâm đối xứng của đoạn thẳng $AB$ biểu diễn số nguyên nào?',
 '$2$', '$3$', '$4$', '$-3$', 'B',
 'Độ dài đoạn $AB$ là $13 - (-7) = 20$ đơn vị, nên $M$ cách mỗi đầu $20 : 2 = 10$ đơn vị và biểu diễn số $-7 + 10 = 3$.', 'published'),

('g6_v44_c05_15', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_05', 'Chương V. TÍNH ĐỐI XỨNG CỦA HÌNH PHẲNG TRONG TỰ NHIÊN', 'practice', 'hard', 'v44_CHP_KNTT_6_05_hard_07',
 'Một tấm thẻ in dãy $4$ chữ số kiểu đồng hồ điện tử cân đối. Khi quay tấm thẻ đi nửa vòng ($180^\circ$) quanh tâm của nó, người ta vẫn đọc được đúng dãy số ban đầu. Trong các dãy số dưới đây, dãy số nào thỏa mãn tính chất đó?',
 '$6006$', '$8668$', '$8698$', '$8960$', 'C',
 'Khi quay $180^\circ$, chữ số $8$ giữ nguyên, chữ số $6$ thành $9$ và $9$ thành $6$, đồng thời đảo ngược thứ tự nên $8698$ vẫn thành $8698$.', 'published'),

('g6_v44_c05_16', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_05', 'Chương V. TÍNH ĐỐI XỨNG CỦA HÌNH PHẲNG TRONG TỰ NHIÊN', 'practice', 'hard', 'v44_CHP_KNTT_6_05_hard_08',
 'Một tờ giấy hình chữ nhật được gấp đôi $3$ lần liên tiếp (tạo thành $8$ lớp giấy chồng khít lên nhau). Dùng dụng cụ đục đúng $1$ lỗ tròn nhỏ ở chính giữa tập giấy đã gấp (không chạm mép gấp). Khi mở phẳng hoàn toàn tờ giấy ra, trên tờ giấy có tất cả bao nhiêu lỗ tròn?',
 '$4$ lỗ', '$6$ lỗ', '$16$ lỗ', '$8$ lỗ', 'D',
 'Gấp đôi $3$ lần liên tiếp tạo thành $2^3 = 8$ lớp giấy chồng khít. Đục $1$ lỗ không chạm mép sẽ xuyên qua cả $8$ lớp, mở ra có $8$ lỗ tròn.', 'published'),

('g6_v44_c05_17', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_05', 'Chương V. TÍNH ĐỐI XỨNG CỦA HÌNH PHẲNG TRONG TỰ NHIÊN', 'practice', 'hard', 'v44_CHP_KNTT_6_05_hard_09',
 'Cho bảng vuông $3 \times 3$ gồm $9$ ô vuông, ban đầu đã tô đen $3$ ô: ô ở góc trên bên trái, ô ở góc trên bên phải và ô ở chính giữa cạnh bên phải. Cần tô đen thêm ít nhất bao nhiêu ô nữa để hình gồm các ô đen có đường chéo nối góc trên bên trái với góc dưới bên phải làm trục đối xứng?',
 '$2$ ô', '$1$ ô', '$3$ ô', '$4$ ô', 'A',
 'Ô góc trên bên trái nằm trên trục nên giữ nguyên; $2$ ô còn lại cần thêm đúng $2$ ô đối xứng là ô góc dưới bên trái và ô chính giữa cạnh dưới.', 'published'),

('g6_v44_c05_18', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_05', 'Chương V. TÍNH ĐỐI XỨNG CỦA HÌNH PHẲNG TRONG TỰ NHIÊN', 'practice', 'hard', 'v44_CHP_KNTT_6_05_hard_10',
 'Trên bảng vuông $3 \times 3$ gồm $9$ ô vuông, ban đầu đã tô đen $4$ ô tạo thành hình vuông $2 \times 2$ ở góc trên bên trái. Để hình gồm các ô đen nhận tâm bảng làm tâm đối xứng, cần tô đen thêm ít nhất bao nhiêu ô nữa?',
 '$4$ ô', '$3$ ô', '$2$ ô', '$5$ ô', 'B',
 'Lấy đối xứng qua tâm bảng, khối $2 \times 2$ góc trên bên trái biến thành khối $2 \times 2$ góc dưới bên phải. Vì ô chính giữa đã tô sẵn nên chỉ cần tô thêm $4 - 1 = 3$ ô.', 'published'),

('g6_v44_c05_19', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_05', 'Chương V. TÍNH ĐỐI XỨNG CỦA HÌNH PHẲNG TRONG TỰ NHIÊN', 'practice', 'hard', 'v44_CHP_KNTT_6_05_hard_11',
 'Một bông hoa trang trí có tâm đối xứng gồm một hình vuông ở giữa cạnh $6\text{ cm}$ và $4$ hình thang cân bằng nhau gắn cân đối vào $4$ cạnh của hình vuông đó (đáy nhỏ mỗi hình thang trùng với cạnh hình vuông). Biết mỗi hình thang cân có đáy lớn $10\text{ cm}$ và chiều cao $4\text{ cm}$. Diện tích toàn bộ bông hoa là:',
 '$128\text{ cm}^2$', '$148\text{ cm}^2$', '$164\text{ cm}^2$', '$196\text{ cm}^2$', 'C',
 'Diện tích hình vuông là $6 \cdot 6 = 36\text{ cm}^2$; diện tích mỗi cánh hình thang là $\frac{(6 + 10) \cdot 4}{2} = 32\text{ cm}^2$. Tổng diện tích: $36 + 4 \cdot 32 = 164\text{ cm}^2$.', 'published'),

('g6_v44_c05_20', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_05', 'Chương V. TÍNH ĐỐI XỨNG CỦA HÌNH PHẲNG TRONG TỰ NHIÊN', 'practice', 'hard', 'v44_CHP_KNTT_6_05_hard_12',
 'Nhận xét quy luật của đa giác đều: tam giác đều ($3$ cạnh) có $3$ trục đối xứng và không có tâm đối xứng; hình vuông ($4$ cạnh) có $4$ trục đối xứng và có $1$ tâm đối xứng; ngũ giác đều ($5$ cạnh) có $5$ trục đối xứng và không có tâm đối xứng; lục giác đều ($6$ cạnh) có $6$ trục đối xứng và có $1$ tâm đối xứng. Theo quy luật đó, hình bát giác đều ($8$ cạnh) có tính đối xứng nào sau đây?',
 'Có $4$ trục đối xứng và có $1$ tâm đối xứng.',
 'Có $8$ trục đối xứng và không có tâm đối xứng.',
 'Có $16$ trục đối xứng và có $1$ tâm đối xứng.',
 'Có $8$ trục đối xứng và có $1$ tâm đối xứng.', 'D',
 'Đa giác đều $n$ cạnh có $n$ trục đối xứng và có $1$ tâm đối xứng khi $n$ chẵn. Với $n = 8$, hình bát giác đều có $8$ trục đối xứng và $1$ tâm đối xứng.', 'published');
