-- Plan 2 - Stage 2.2 (v45.0): Grade 7 (Toán 7 - KNTT HK2: Chương VI..X) Question Bank Expansion
-- Adds 100 verified SGK Toán 7 KNTT questions across CHP_KNTT_7_07..11
-- Distribution per chapter: 2 easy + 6 medium + 12 hard = 20 (total: 10 easy, 30 medium, 60 hard)
-- Balanced correct_opt: 25 A, 25 B, 25 C, 25 D (5 A, 5 B, 5 C, 5 D per chapter)
-- Audited & merged by qbank-verifier from 0040a (60 rows) + 0040b (40 rows)

-- ============================================================================
-- Chương VI. TỈ LỆ THỨC VÀ ĐẠI LƯỢNG TỈ LỆ (CHP_KNTT_7_07)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g7_v45_c07_01', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_07', 'Chương VI. TỈ LỆ THỨC VÀ ĐẠI LƯỢNG TỈ LỆ', 'practice', 'easy', 'v45_CHP_KNTT_7_07_easy_01',
 'Từ đẳng thức $3 \cdot 8 = 4 \cdot 6$, tỉ lệ thức nào sau đây **sai**?',
 '$\frac{3}{4} = \frac{6}{8}$', '$\frac{3}{8} = \frac{4}{6}$', '$\frac{8}{6} = \frac{4}{3}$', '$\frac{4}{3} = \frac{8}{6}$', 'B',
 'Tỉ lệ thức $\frac{3}{8} = \frac{4}{6}$ sai vì tích chéo $3 \cdot 6 = 18 \ne 32 = 8 \cdot 4$.', 'published'),

('g7_v45_c07_02', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_07', 'Chương VI. TỈ LỆ THỨC VÀ ĐẠI LƯỢNG TỈ LỆ', 'practice', 'easy', 'v45_CHP_KNTT_7_07_easy_02',
 'Hai đại lượng $x$ và $y$ tỉ lệ nghịch với nhau theo hệ số tỉ lệ $a = 24$. Khi $x = -6$ thì giá trị của $y$ là:',
 '$-4$', '$4$', '$-144$', '$-\frac{1}{4}$', 'A',
 'Vì $x$ và $y$ tỉ lệ nghịch nên $x \cdot y = 24 \Rightarrow y = \frac{24}{-6} = -4$.', 'published'),

('g7_v45_c07_03', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_07', 'Chương VI. TỈ LỆ THỨC VÀ ĐẠI LƯỢNG TỈ LỆ', 'practice', 'medium', 'v45_CHP_KNTT_7_07_medium_01',
 'Tìm số hữu tỉ $x$ thỏa mãn tỉ lệ thức $\frac{2x - 3}{6} = \frac{5}{2}$:',
 '$x = 6$', '$x = 12$', '$x = 9$', '$x = 3$', 'C',
 'Từ tỉ lệ thức ta có $2(2x - 3) = 6 \cdot 5 = 30 \Rightarrow 2x - 3 = 15 \Rightarrow 2x = 18 \Rightarrow x = 9$.', 'published'),

('g7_v45_c07_04', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_07', 'Chương VI. TỈ LỆ THỨC VÀ ĐẠI LƯỢNG TỈ LỆ', 'practice', 'medium', 'v45_CHP_KNTT_7_07_medium_02',
 'Cho dãy tỉ số bằng nhau $\frac{a}{2} = \frac{b}{3} = \frac{c}{5}$. Tỉ số nào sau đây **không** nhất thiết bằng các tỉ số đã cho?',
 '$\frac{a + b}{2 + 3}$', '$\frac{a - b + c}{2 - 3 + 5}$', '$\frac{2a + c}{2 \cdot 2 + 5}$', '$\frac{a \cdot b}{2 \cdot 3}$', 'D',
 'Tính chất dãy tỉ số bằng nhau chỉ áp dụng cho phép cộng và trừ tương ứng; khi nhân tử với tử và mẫu với mẫu, $\frac{a \cdot b}{2 \cdot 3} = \left(\frac{a}{2}\right)^2$ không nhất thiết bằng $\frac{a}{2}$.', 'published'),

('g7_v45_c07_05', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_07', 'Chương VI. TỈ LỆ THỨC VÀ ĐẠI LƯỢNG TỈ LỆ', 'practice', 'medium', 'v45_CHP_KNTT_7_07_medium_03',
 'Hai thanh sắt đồng chất có thể tích lần lượt là $15\text{ cm}^3$ và $22\text{ cm}^3$. Biết thanh thứ hai nặng hơn thanh thứ nhất $54{,}6\text{ g}$. Khối lượng của thanh thứ nhất là:',
 '$117\text{ g}$', '$171{,}6\text{ g}$', '$105\text{ g}$', '$124{,}8\text{ g}$', 'A',
 'Khối lượng và thể tích tỉ lệ thuận: $\frac{m_1}{15} = \frac{m_2}{22} = \frac{m_2 - m_1}{22 - 15} = \frac{54{,}6}{7} = 7{,}8 \Rightarrow m_1 = 15 \cdot 7{,}8 = 117\text{ g}$.', 'published'),

('g7_v45_c07_06', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_07', 'Chương VI. TỈ LỆ THỨC VÀ ĐẠI LƯỢNG TỈ LỆ', 'practice', 'medium', 'v45_CHP_KNTT_7_07_medium_04',
 'Một đội gồm $15$ công nhân làm xong một công việc trong $12$ ngày (năng suất mỗi người như nhau). Để hoàn thành công việc đó sớm hơn $2$ ngày thì cần **bổ sung thêm** bao nhiêu công nhân?',
 '$18$ công nhân', '$3$ công nhân', '$2$ công nhân', '$5$ công nhân', 'B',
 'Thời gian mới là $12 - 2 = 10$ ngày. Do số người và thời gian tỉ lệ nghịch nên tổng số công nhân cần là $\frac{15 \cdot 12}{10} = 18$, tức cần thêm $18 - 15 = 3$ người.', 'published'),

('g7_v45_c07_07', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_07', 'Chương VI. TỈ LỆ THỨC VÀ ĐẠI LƯỢNG TỈ LỆ', 'practice', 'medium', 'v45_CHP_KNTT_7_07_medium_05',
 'Biết đại lượng $y$ tỉ lệ thuận với đại lượng $x$ theo hệ số tỉ lệ $k = -\frac{2}{3}$. Khi đó $x$ tỉ lệ thuận với $y$ theo hệ số tỉ lệ nào?',
 '$\frac{2}{3}$', '$\frac{3}{2}$', '$-\frac{3}{2}$', '$-\frac{2}{3}$', 'C',
 'Từ $y = -\frac{2}{3}x$ suy ra $x = -\frac{3}{2}y$, nên $x$ tỉ lệ thuận với $y$ theo hệ số tỉ lệ $\frac{1}{k} = -\frac{3}{2}$.', 'published'),

('g7_v45_c07_08', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_07', 'Chương VI. TỈ LỆ THỨC VÀ ĐẠI LƯỢNG TỈ LỆ', 'practice', 'medium', 'v45_CHP_KNTT_7_07_medium_06',
 'Ba lớp 7A, 7B, 7C cùng trồng được tổng cộng $120$ cây xanh. Biết số cây trồng được của ba lớp lần lượt tỉ lệ với $7;\; 8;\; 9$. Lớp 7C trồng nhiều hơn lớp 7A bao nhiêu cây?',
 '$5$ cây', '$35$ cây', '$45$ cây', '$10$ cây', 'D',
 'Áp dụng dãy tỉ số bằng nhau: $\frac{a}{7} = \frac{b}{8} = \frac{c}{9} = \frac{120}{7 + 8 + 9} = 5$. Suy ra $c - a = (9 - 7) \cdot 5 = 10$ cây.', 'published'),

('g7_v45_c07_09', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_07', 'Chương VI. TỈ LỆ THỨC VÀ ĐẠI LƯỢNG TỈ LỆ', 'practice', 'hard', 'v45_CHP_KNTT_7_07_hard_01',
 'Tổng tất cả các giá trị của $x$ thỏa mãn tỉ lệ thức $\frac{x - 2}{3} = \frac{27}{x - 2}$ là:',
 '$4$', '$11$', '$18$', '$0$', 'A',
 'Nhân chéo được $(x - 2)^2 = 81$, suy ra $x - 2 = 9 \Rightarrow x = 11$ hoặc $x - 2 = -9 \Rightarrow x = -7$. Tổng hai giá trị là $11 + (-7) = 4$.', 'published'),

('g7_v45_c07_10', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_07', 'Chương VI. TỈ LỆ THỨC VÀ ĐẠI LƯỢNG TỈ LỆ', 'practice', 'hard', 'v45_CHP_KNTT_7_07_hard_02',
 'Tìm giá trị của $z$ biết $\frac{x}{2} = \frac{y}{3}$, $\frac{y}{4} = \frac{z}{5}$ và $x + y - z = 10$:',
 '$z = 24$', '$z = 30$', '$z = 16$', '$z = 25$', 'B',
 'Quy đồng mẫu của $y$: $\frac{x}{8} = \frac{y}{12} = \frac{z}{15} = \frac{x + y - z}{8 + 12 - 15} = \frac{10}{5} = 2 \Rightarrow z = 15 \cdot 2 = 30$.', 'published'),

('g7_v45_c07_11', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_07', 'Chương VI. TỈ LỆ THỨC VÀ ĐẠI LƯỢNG TỈ LỆ', 'practice', 'hard', 'v45_CHP_KNTT_7_07_hard_03',
 'Cho hai số dương $x, y$ thỏa mãn $\frac{x}{3} = \frac{y}{4}$ và $x^2 + y^2 = 100$. Giá trị của tổng $x + y$ bằng:',
 '$10$', '$28$', '$14$', '$12$', 'C',
 'Đặt $\frac{x}{3} = \frac{y}{4} = k\ (k > 0) \Rightarrow x = 3k,\; y = 4k$. Ta có $(3k)^2 + (4k)^2 = 25k^2 = 100 \Rightarrow k = 2$, nên $x + y = 7k = 14$.', 'published'),

('g7_v45_c07_12', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_07', 'Chương VI. TỈ LỆ THỨC VÀ ĐẠI LƯỢNG TỈ LỆ', 'practice', 'hard', 'v45_CHP_KNTT_7_07_hard_04',
 'Có bao nhiêu bộ ba số thực $(x;\; y;\; z)$ thỏa mãn $\frac{x}{2} = \frac{y}{3} = \frac{z}{4}$ và $xyz = 192$?',
 '$2$', '$3$', '$0$', '$1$', 'D',
 'Đặt $x = 2k,\; y = 3k,\; z = 4k \Rightarrow 24k^3 = 192 \Rightarrow k^3 = 8 \Rightarrow k = 2$ duy nhất. Vậy chỉ có đúng $1$ bộ số là $(4;\; 6;\; 8)$.', 'published'),

('g7_v45_c07_13', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_07', 'Chương VI. TỈ LỆ THỨC VÀ ĐẠI LƯỢNG TỈ LỆ', 'practice', 'hard', 'v45_CHP_KNTT_7_07_hard_05',
 'Một công ty chia thưởng $39$ triệu đồng cho ba nhân viên A, B, C theo tỉ lệ nghịch với số ngày nghỉ trong năm của họ, lần lượt là $2;\; 3;\; 4$ ngày. Nhân viên A nhận được bao nhiêu tiền thưởng?',
 '$18$ triệu đồng', '$12$ triệu đồng', '$9$ triệu đồng', '$16$ triệu đồng', 'A',
 'Gọi tiền thưởng là $a, b, c$. Ta có $2a = 3b = 4c \Rightarrow \frac{a}{6} = \frac{b}{4} = \frac{c}{3} = \frac{39}{13} = 3 \Rightarrow a = 6 \cdot 3 = 18$ triệu đồng.', 'published'),

('g7_v45_c07_14', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_07', 'Chương VI. TỈ LỆ THỨC VÀ ĐẠI LƯỢNG TỈ LỆ', 'practice', 'hard', 'v45_CHP_KNTT_7_07_hard_06',
 'Trên cùng một quãng đường AB, một ô tô đi với vận tốc $60\text{ km/h}$ và một xe máy đi với vận tốc $45\text{ km/h}$. Biết thời gian đi của xe máy nhiều hơn ô tô là $40$ phút. Độ dài quãng đường AB là:',
 '$90\text{ km}$', '$120\text{ km}$', '$150\text{ km}$', '$180\text{ km}$', 'B',
 'Đổi $40$ phút $= \frac{2}{3}$ giờ. Vì vận tốc và thời gian tỉ lệ nghịch nên $60t_1 = 45t_2 \Rightarrow \frac{t_1}{3} = \frac{t_2}{4} = \frac{t_2 - t_1}{1} = \frac{2}{3} \Rightarrow t_1 = 2$ giờ, quãng đường $AB = 60 \cdot 2 = 120\text{ km}$.', 'published'),

('g7_v45_c07_15', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_07', 'Chương VI. TỈ LỆ THỨC VÀ ĐẠI LƯỢNG TỈ LỆ', 'practice', 'hard', 'v45_CHP_KNTT_7_07_hard_07',
 'Ba bánh răng A, B, C ăn khớp nối tiếp nhau (A ăn khớp với B, B ăn khớp với C) có số răng lần lượt là $20$, $30$ và $40$ răng. Khi bánh răng A quay được $60$ vòng thì tổng số vòng quay của cả ba bánh răng A, B, C là:',
 '$120$ vòng', '$140$ vòng', '$130$ vòng', '$110$ vòng', 'C',
 'Số răng và số vòng quay tỉ lệ nghịch: $20 \cdot 60 = 30 \cdot n_B = 40 \cdot n_C = 1200 \Rightarrow n_B = 40,\; n_C = 30$. Tổng số vòng quay là $60 + 40 + 30 = 130$ vòng.', 'published'),

('g7_v45_c07_16', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_07', 'Chương VI. TỈ LỆ THỨC VÀ ĐẠI LƯỢNG TỈ LỆ', 'practice', 'hard', 'v45_CHP_KNTT_7_07_hard_08',
 'Ba nhà đầu tư góp vốn theo tỉ lệ $3 : 5 : 7$. Cuối năm tổng tiền lãi thu được là $450$ triệu đồng; sau khi trích $10\%$ làm quỹ dự phòng, phần lãi còn lại được chia tỉ lệ thuận với vốn góp. Người góp vốn nhiều nhất nhận được bao nhiêu tiền lãi?',
 '$210$ triệu đồng', '$135$ triệu đồng', '$180$ triệu đồng', '$189$ triệu đồng', 'D',
 'Phần lãi đem chia là $450 \cdot 90\% = 405$ triệu đồng. Mỗi phần tỉ lệ bằng $\frac{405}{3 + 5 + 7} = 27$ triệu, nên người góp nhiều nhất nhận $7 \cdot 27 = 189$ triệu đồng.', 'published'),

('g7_v45_c07_17', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_07', 'Chương VI. TỈ LỆ THỨC VÀ ĐẠI LƯỢNG TỈ LỆ', 'practice', 'hard', 'v45_CHP_KNTT_7_07_hard_09',
 'Cho $\frac{x - 1}{2} = \frac{y - 2}{3} = \frac{z - 3}{4}$ và $2x + 3y - z = 50$. Giá trị của tổng $x + y + z$ bằng:',
 '$51$', '$45$', '$48$', '$54$', 'A',
 'Đặt dãy tỉ số bằng $k \Rightarrow x = 2k + 1,\; y = 3k + 2,\; z = 4k + 3$. Thay vào $2x + 3y - z = 50$ được $9k + 5 = 50 \Rightarrow k = 5$, nên $x + y + z = 9k + 6 = 51$.', 'published'),

('g7_v45_c07_18', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_07', 'Chương VI. TỈ LỆ THỨC VÀ ĐẠI LƯỢNG TỈ LỆ', 'practice', 'hard', 'v45_CHP_KNTT_7_07_hard_10',
 'Một bếp ăn chuẩn bị đủ gạo cho $40$ người ăn trong $15$ ngày (mức ăn mỗi người như nhau). Sau khi ăn được $3$ ngày, có thêm $8$ người nữa chuyển đến. Hỏi số gạo còn lại đủ cho tất cả mọi người ăn trong bao nhiêu ngày nữa?',
 '$12$ ngày', '$10$ ngày', '$8$ ngày', '$9$ ngày', 'B',
 'Lượng gạo còn lại đủ cho $40$ người ăn trong $15 - 3 = 12$ ngày. Khi có $40 + 8 = 48$ người thì số ngày ăn tỉ lệ nghịch với số người: $t = \frac{40 \cdot 12}{48} = 10$ ngày.', 'published'),

('g7_v45_c07_19', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_07', 'Chương VI. TỈ LỆ THỨC VÀ ĐẠI LƯỢNG TỈ LỆ', 'practice', 'hard', 'v45_CHP_KNTT_7_07_hard_11',
 'Cho ba số $a, b, c$ khác $0$ thỏa mãn $\frac{a + b - c}{c} = \frac{b + c - a}{a} = \frac{c + a - b}{b}$ và $a + b + c \ne 0$. Giá trị của biểu thức $M = \frac{a + b}{c} + \frac{b + c}{a} + \frac{c + a}{b}$ là:',
 '$3$', '$8$', '$6$', '$9$', 'C',
 'Áp dụng tính chất dãy tỉ số bằng nhau: mỗi tỉ số bằng $\frac{(a + b - c) + (b + c - a) + (c + a - b)}{c + a + b} = 1$. Do đó $\frac{a + b}{c} = \frac{b + c}{a} = \frac{c + a}{b} = 2$, suy ra $M = 6$.', 'published'),

('g7_v45_c07_20', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_07', 'Chương VI. TỈ LỆ THỨC VÀ ĐẠI LƯỢNG TỈ LỆ', 'practice', 'hard', 'v45_CHP_KNTT_7_07_hard_12',
 'Biết đại lượng $y$ tỉ lệ thuận với đại lượng $x$ theo hệ số tỉ lệ $3$, còn đại lượng $x$ tỉ lệ nghịch với đại lượng $z$ theo hệ số tỉ lệ $12$. Khẳng định nào sau đây đúng về mối liên hệ giữa $y$ và $z$?',
 '$y$ tỉ lệ thuận với $z$ theo hệ số tỉ lệ $36$', '$y$ tỉ lệ nghịch với $z$ theo hệ số tỉ lệ $4$', '$y$ tỉ lệ thuận với $z$ theo hệ số tỉ lệ $\frac{1}{4}$', '$y$ tỉ lệ nghịch với $z$ theo hệ số tỉ lệ $36$', 'D',
 'Ta có $y = 3x$ và $x = \frac{12}{z}$, thay vào được $y = 3 \cdot \frac{12}{z} = \frac{36}{z}$. Vậy $y$ tỉ lệ nghịch với $z$ theo hệ số tỉ lệ $36$.', 'published');

-- ============================================================================
-- Chương VII. BIỂU THỨC ĐẠI SỐ VÀ ĐA THỨC MỘT BIẾN (CHP_KNTT_7_08)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g7_v45_c08_01', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_08', 'Chương VII. BIỂU THỨC ĐẠI SỐ VÀ ĐA THỨC MỘT BIẾN', 'practice', 'easy', 'v45_CHP_KNTT_7_08_easy_01',
 'Giá trị của biểu thức $A = 3x^2 - 2x + 1$ tại $x = -2$ bằng:',
 '$9$', '$-7$', '$17$', '$15$', 'C',
 'Thay $x = -2$ vào $A$: $A = 3 \cdot (-2)^2 - 2 \cdot (-2) + 1 = 12 + 4 + 1 = 17$.', 'published'),

('g7_v45_c08_02', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_08', 'Chương VII. BIỂU THỨC ĐẠI SỐ VÀ ĐA THỨC MỘT BIẾN', 'practice', 'easy', 'v45_CHP_KNTT_7_08_easy_02',
 'Hệ số và bậc của đơn thức một biến $-5x^4$ lần lượt là:',
 'Hệ số $5$, bậc $4$', 'Hệ số $4$, bậc $-5$', 'Hệ số $-5$, bậc $1$', 'Hệ số $-5$, bậc $4$', 'D',
 'Đơn thức $-5x^4$ có phần hệ số là $-5$ và số mũ của biến $x$ là $4$ nên bậc của đơn thức là $4$.', 'published'),

('g7_v45_c08_03', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_08', 'Chương VII. BIỂU THỨC ĐẠI SỐ VÀ ĐA THỨC MỘT BIẾN', 'practice', 'medium', 'v45_CHP_KNTT_7_08_medium_01',
 'Thu gọn đa thức $P(x) = 2x^5 - 4x^3 + 7x - 2x^5 + 4x^3 - 3x^2 + 1$. Bậc và hệ số tự do của $P(x)$ lần lượt là:',
 'Bậc $2$, hệ số tự do $1$', 'Bậc $5$, hệ số tự do $1$', 'Bậc $3$, hệ số tự do $-3$', 'Bậc $2$, hệ số tự do $-3$', 'A',
 'Sau khi triệt tiêu $2x^5 - 2x^5$ và $-4x^3 + 4x^3$, ta được $P(x) = -3x^2 + 7x + 1$, có bậc $2$ và hệ số tự do là $1$.', 'published'),

('g7_v45_c08_04', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_08', 'Chương VII. BIỂU THỨC ĐẠI SỐ VÀ ĐA THỨC MỘT BIẾN', 'practice', 'medium', 'v45_CHP_KNTT_7_08_medium_02',
 'Tìm đa thức $M(x)$ biết $M(x) + (3x^2 - 5x + 2) = 5x^2 - 2x - 4$:',
 '$M(x) = 2x^2 - 7x - 2$', '$M(x) = 2x^2 + 3x - 6$', '$M(x) = 2x^2 + 3x - 2$', '$M(x) = 8x^2 - 7x - 2$', 'B',
 'Ta có $M(x) = (5x^2 - 2x - 4) - (3x^2 - 5x + 2) = (5 - 3)x^2 + (-2 + 5)x + (-4 - 2) = 2x^2 + 3x - 6$.', 'published'),

('g7_v45_c08_05', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_08', 'Chương VII. BIỂU THỨC ĐẠI SỐ VÀ ĐA THỨC MỘT BIẾN', 'practice', 'medium', 'v45_CHP_KNTT_7_08_medium_03',
 'Tìm giá trị của $x$ thỏa mãn $3x(x - 2) - 3x^2 + 10 = -2$:',
 '$x = -2$', '$x = \frac{4}{3}$', '$x = 2$', '$x = -4$', 'C',
 'Khai triển: $3x^2 - 6x - 3x^2 + 10 = -2 \Rightarrow -6x = -12 \Rightarrow x = 2$.', 'published'),

('g7_v45_c08_06', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_08', 'Chương VII. BIỂU THỨC ĐẠI SỐ VÀ ĐA THỨC MỘT BIẾN', 'practice', 'medium', 'v45_CHP_KNTT_7_08_medium_04',
 'Kết quả của phép chia đa thức $(12x^5 - 8x^3 + 4x^2) : (-4x^2)$ là:',
 '$-3x^3 - 2x + 1$', '$3x^3 - 2x + 1$', '$-3x^3 + 2x$', '$-3x^3 + 2x - 1$', 'D',
 'Chia từng hạng tử cho $-4x^2$: $\frac{12x^5}{-4x^2} + \frac{-8x^3}{-4x^2} + \frac{4x^2}{-4x^2} = -3x^3 + 2x - 1$.', 'published'),

('g7_v45_c08_07', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_08', 'Chương VII. BIỂU THỨC ĐẠI SỐ VÀ ĐA THỨC MỘT BIẾN', 'practice', 'medium', 'v45_CHP_KNTT_7_08_medium_05',
 'Nghiệm của đa thức $H(x) = \frac{2}{3}x - \frac{5}{6}$ là:',
 '$x = \frac{5}{4}$', '$x = -\frac{5}{4}$', '$x = \frac{5}{9}$', '$x = \frac{4}{5}$', 'A',
 'Giải $H(x) = 0 \Leftrightarrow \frac{2}{3}x = \frac{5}{6} \Leftrightarrow x = \frac{5}{6} \cdot \frac{3}{2} = \frac{5}{4}$.', 'published'),

('g7_v45_c08_08', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_08', 'Chương VII. BIỂU THỨC ĐẠI SỐ VÀ ĐA THỨC MỘT BIẾN', 'practice', 'medium', 'v45_CHP_KNTT_7_08_medium_06',
 'Một hãng taxi tính giá mở cửa cho $1\text{ km}$ đầu tiên là $15$ nghìn đồng, mỗi ki-lô-mét tiếp theo giá $12$ nghìn đồng. Đa thức biểu thị số tiền (đơn vị: nghìn đồng) phải trả khi đi quãng đường $x\text{ km}$ ($x > 1$) là:',
 '$12x + 15$', '$12x + 3$', '$15x + 12$', '$12x - 3$', 'B',
 'Số tiền gồm $15$ nghìn đồng cho $1\text{ km}$ đầu và $12(x - 1)$ nghìn đồng cho $(x - 1)\text{ km}$ sau: $15 + 12(x - 1) = 12x + 3$.', 'published'),

('g7_v45_c08_09', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_08', 'Chương VII. BIỂU THỨC ĐẠI SỐ VÀ ĐA THỨC MỘT BIẾN', 'practice', 'hard', 'v45_CHP_KNTT_7_08_hard_01',
 'Cho đa thức $A(x) = (m - 3)x^4 + 2x^3 - 5x + 1$ (với $m$ là hằng số). Để đa thức $A(x)$ có bậc bằng $3$ thì giá trị của $m$ là:',
 '$m = 0$', '$m \ne 3$', '$m = 3$', '$m = -3$', 'C',
 'Để $A(x)$ có bậc $3$, hạng tử bậc $4$ phải triệt tiêu, tức $m - 3 = 0 \Rightarrow m = 3$ (khi đó $A(x) = 2x^3 - 5x + 1$ có bậc $3$).', 'published'),

('g7_v45_c08_10', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_08', 'Chương VII. BIỂU THỨC ĐẠI SỐ VÀ ĐA THỨC MỘT BIẾN', 'practice', 'hard', 'v45_CHP_KNTT_7_08_hard_02',
 'Biết $x = -2$ là một nghiệm của đa thức $P(x) = ax^2 + 3x - 10$. Giá trị của hệ số $a$ bằng:',
 '$a = -4$', '$a = 1$', '$a = 2$', '$a = 4$', 'D',
 'Vì $x = -2$ là nghiệm nên $P(-2) = 0 \Rightarrow a \cdot (-2)^2 + 3 \cdot (-2) - 10 = 0 \Rightarrow 4a - 16 = 0 \Rightarrow a = 4$.', 'published'),

('g7_v45_c08_11', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_08', 'Chương VII. BIỂU THỨC ĐẠI SỐ VÀ ĐA THỨC MỘT BIẾN', 'practice', 'hard', 'v45_CHP_KNTT_7_08_hard_03',
 'Sau khi nhân và thu gọn tích $(2x^2 - 3x + 1)(x - 4)$, hệ số của $x^2$ là:',
 '$-11$', '$-5$', '$11$', '$-14$', 'A',
 'Các hạng tử chứa $x^2$ trong tích là $2x^2 \cdot (-4) + (-3x) \cdot x = -8x^2 - 3x^2 = -11x^2$, nên hệ số của $x^2$ là $-11$.', 'published'),

('g7_v45_c08_12', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_08', 'Chương VII. BIỂU THỨC ĐẠI SỐ VÀ ĐA THỨC MỘT BIẾN', 'practice', 'hard', 'v45_CHP_KNTT_7_08_hard_04',
 'Thương của phép chia đa thức $(2x^3 - 5x^2 + 4x - 1)$ cho đa thức $(2x - 1)$ là:',
 '$x^2 + 2x - 1$', '$x^2 - 2x + 1$', '$x^2 - 3x + 1$', '$x^2 - 2x - 1$', 'B',
 'Đặt tính chia đa thức một biến: $2x^3 - 5x^2 + 4x - 1 = (2x - 1)(x^2 - 2x + 1)$ (chia hết), nên thương là $x^2 - 2x + 1$.', 'published'),

('g7_v45_c08_13', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_08', 'Chương VII. BIỂU THỨC ĐẠI SỐ VÀ ĐA THỨC MỘT BIẾN', 'practice', 'hard', 'v45_CHP_KNTT_7_08_hard_05',
 'Số dư của phép chia đa thức $P(x) = x^3 - 2x^2 + 5x - 7$ cho đa thức $(x - 2)$ là:',
 '$-7$', '$1$', '$3$', '$-3$', 'C',
 'Thực hiện phép chia: $x^3 - 2x^2 + 5x - 7 = (x - 2)(x^2 + 5) + 3$, nên số dư của phép chia là $3$.', 'published'),

('g7_v45_c08_14', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_08', 'Chương VII. BIỂU THỨC ĐẠI SỐ VÀ ĐA THỨC MỘT BIẾN', 'practice', 'hard', 'v45_CHP_KNTT_7_08_hard_06',
 'Tìm giá trị của $a$ để đa thức $P(x) = 2x^3 - 3x^2 + x + a$ chia hết cho đa thức $(x + 1)$:',
 '$a = -6$', '$a = 2$', '$a = -2$', '$a = 6$', 'D',
 'Thực hiện phép chia được $2x^3 - 3x^2 + x + a = (x + 1)(2x^2 - 5x + 6) + (a - 6)$. Để chia hết thì số dư $a - 6 = 0 \Rightarrow a = 6$.', 'published'),

('g7_v45_c08_15', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_08', 'Chương VII. BIỂU THỨC ĐẠI SỐ VÀ ĐA THỨC MỘT BIẾN', 'practice', 'hard', 'v45_CHP_KNTT_7_08_hard_07',
 'Tổng các hệ số của đa thức $Q(x) = (3x - 2)^{2025} + (x^2 - 2x + 2)^{2026}$ sau khi khai triển và thu gọn bằng:',
 '$2$', '$0$', '$1$', '$4051$', 'A',
 'Tổng các hệ số của một đa thức một biến bằng giá trị của đa thức tại $x = 1$: $Q(1) = (3 - 2)^{2025} + (1 - 2 + 2)^{2026} = 1 + 1 = 2$.', 'published'),

('g7_v45_c08_16', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_08', 'Chương VII. BIỂU THỨC ĐẠI SỐ VÀ ĐA THỨC MỘT BIẾN', 'practice', 'hard', 'v45_CHP_KNTT_7_08_hard_08',
 'Đa thức $F(x) = (x^2 + 5)(2x - 6)(3x + 1)$ có bao nhiêu nghiệm?',
 '$3$', '$2$', '$4$', '$1$', 'B',
 'Vì $x^2 + 5 \ge 5 > 0$ với mọi $x$ nên $F(x) = 0$ chỉ khi $2x - 6 = 0 \Rightarrow x = 3$ hoặc $3x + 1 = 0 \Rightarrow x = -\frac{1}{3}$. Vậy có $2$ nghiệm.', 'published'),

('g7_v45_c08_17', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_08', 'Chương VII. BIỂU THỨC ĐẠI SỐ VÀ ĐA THỨC MỘT BIẾN', 'practice', 'hard', 'v45_CHP_KNTT_7_08_hard_09',
 'Giá trị của biểu thức $K = (x - 3)(2x + 5) - x(2x - 1) + 7$ bằng:',
 '$-22$', '$8$', '$-8$', '$-2x - 8$', 'C',
 'Thu gọn: $K = (2x^2 - x - 15) - (2x^2 - x) + 7 = -15 + 7 = -8$ (không phụ thuộc vào biến $x$).', 'published'),

('g7_v45_c08_18', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_08', 'Chương VII. BIỂU THỨC ĐẠI SỐ VÀ ĐA THỨC MỘT BIẾN', 'practice', 'hard', 'v45_CHP_KNTT_7_08_hard_10',
 'Cho đa thức $P(x) = ax + b$ thỏa mãn $P(0) = -3$ và $P(2) = 5$. Giá trị của $P(-1)$ bằng:',
 '$1$', '$-1$', '$7$', '$-7$', 'D',
 'Từ $P(0) = -3 \Rightarrow b = -3$. Thay vào $P(2) = 5 \Rightarrow 2a - 3 = 5 \Rightarrow a = 4$. Vậy $P(x) = 4x - 3$, nên $P(-1) = 4(-1) - 3 = -7$.', 'published'),

('g7_v45_c08_19', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_08', 'Chương VII. BIỂU THỨC ĐẠI SỐ VÀ ĐA THỨC MỘT BIẾN', 'practice', 'hard', 'v45_CHP_KNTT_7_08_hard_11',
 'Một mảnh đất hình chữ nhật có chiều dài hơn chiều rộng $6\text{ m}$. Nếu giảm chiều rộng $2\text{ m}$ và tăng chiều dài thêm $3\text{ m}$ thì diện tích mảnh đất giảm đi $10\text{ m}^2$. Chiều rộng ban đầu của mảnh đất là:',
 '$8\text{ m}$', '$10\text{ m}$', '$12\text{ m}$', '$6\text{ m}$', 'A',
 'Gọi chiều rộng là $x\text{ (m)}$ ($x > 2$). Ta có $x(x + 6) - (x - 2)(x + 9) = 10 \Rightarrow (x^2 + 6x) - (x^2 + 7x - 18) = 10 \Rightarrow -x + 18 = 10 \Rightarrow x = 8\text{ m}$.', 'published'),

('g7_v45_c08_20', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_08', 'Chương VII. BIỂU THỨC ĐẠI SỐ VÀ ĐA THỨC MỘT BIẾN', 'practice', 'hard', 'v45_CHP_KNTT_7_08_hard_12',
 'Tính nhanh giá trị của đa thức $P(x) = x^4 - 11x^3 + 11x^2 - 11x + 15$ tại $x = 10$:',
 '$15$', '$5$', '$25$', '$-5$', 'B',
 'Tại $x = 10$ ta có $11 = x + 1$. Thay vào: $P(x) = x^4 - (x + 1)x^3 + (x + 1)x^2 - (x + 1)x + 15 = -x + 15$, nên $P(10) = -10 + 15 = 5$.', 'published');

-- ============================================================================
-- Chương VIII. LÀM QUEN VỚI BIẾN CỐ VÀ XÁC SUẤT CỦA BIẾN CỐ (CHP_KNTT_7_09)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g7_v45_c09_01', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_09', 'Chương VIII. LÀM QUEN VỚI BIẾN CỐ VÀ XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'easy', 'v45_CHP_KNTT_7_09_easy_01',
 'Gieo một con xúc xắc cân đối có $6$ mặt (từ $1$ đến $6$ chấm). Biến cố nào sau đây là **biến cố không thể**?',
 '“Số chấm xuất hiện là số chẵn”', '“Số chấm xuất hiện nhỏ hơn $7$”', '“Số chấm xuất hiện là số nguyên tố”', '“Số chấm xuất hiện lớn hơn $6$”', 'D',
 'Số chấm trên các mặt xúc xắc chỉ từ $1$ đến $6$, nên không bao giờ xuất hiện mặt có số chấm lớn hơn $6$.', 'published'),

('g7_v45_c09_02', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_09', 'Chương VIII. LÀM QUEN VỚI BIẾN CỐ VÀ XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'easy', 'v45_CHP_KNTT_7_09_easy_02',
 'Gieo ngẫu nhiên một con xúc xắc cân đối và đồng chất một lần. Xác suất của biến cố “Mặt xuất hiện có số chấm là ước của $6$” là:',
 '$\frac{1}{2}$', '$\frac{1}{3}$', '$\frac{2}{3}$', '$\frac{5}{6}$', 'C',
 'Các ước của $6$ trên mặt xúc xắc là $\{1;\; 2;\; 3;\; 6\}$ (gồm $4$ kết quả trên $6$ kết quả đồng khả năng). Xác suất là $\frac{4}{6} = \frac{2}{3}$.', 'published'),

('g7_v45_c09_03', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_09', 'Chương VIII. LÀM QUEN VỚI BIẾN CỐ VÀ XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'medium', 'v45_CHP_KNTT_7_09_medium_01',
 'Một hộp đựng $4$ viên bi xanh, $5$ viên bi đỏ và $6$ viên bi vàng có cùng kích thước và khối lượng. Lấy ngẫu nhiên $1$ viên bi từ hộp. Xác suất để lấy được viên bi **không phải** màu đỏ là:',
 '$\frac{2}{3}$', '$\frac{1}{3}$', '$\frac{2}{5}$', '$\frac{4}{15}$', 'A',
 'Tổng số bi là $4 + 5 + 6 = 15$ viên; số bi không phải màu đỏ là $4 + 6 = 10$ viên. Xác suất cần tìm là $\frac{10}{15} = \frac{2}{3}$.', 'published'),

('g7_v45_c09_04', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_09', 'Chương VIII. LÀM QUEN VỚI BIẾN CỐ VÀ XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'medium', 'v45_CHP_KNTT_7_09_medium_02',
 'Một vòng quay may mắn được chia thành $8$ hình quạt bằng nhau, đánh số từ $1$ đến $8$. Quay vòng quay một lần, xác suất để mũi tên chỉ vào ô ghi số chia hết cho $3$ là:',
 '$\frac{3}{8}$', '$\frac{1}{4}$', '$\frac{1}{8}$', '$\frac{1}{2}$', 'B',
 'Từ $1$ đến $8$ có $2$ số chia hết cho $3$ là $3$ và $6$. Do $8$ hình quạt bằng nhau nên xác suất là $\frac{2}{8} = \frac{1}{4}$.', 'published'),

('g7_v45_c09_05', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_09', 'Chương VIII. LÀM QUEN VỚI BIẾN CỐ VÀ XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'medium', 'v45_CHP_KNTT_7_09_medium_03',
 'Hộp có $12$ tấm thẻ giống nhau được đánh số từ $1$ đến $12$. Rút ngẫu nhiên $1$ thẻ. Xác suất để rút được thẻ ghi **số chính phương** là:',
 '$\frac{1}{6}$', '$\frac{1}{3}$', '$\frac{1}{4}$', '$\frac{5}{12}$', 'C',
 'Các số chính phương từ $1$ đến $12$ là $1 = 1^2,\; 4 = 2^2,\; 9 = 3^2$ (gồm $3$ số). Xác suất là $\frac{3}{12} = \frac{1}{4}$.', 'published'),

('g7_v45_c09_06', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_09', 'Chương VIII. LÀM QUEN VỚI BIẾN CỐ VÀ XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'medium', 'v45_CHP_KNTT_7_09_medium_04',
 'Chọn khẳng định **sai** về xác suất $P(A)$ của một biến cố $A$:',
 'Nếu $A$ là biến cố không thể thì $P(A) = 0$', 'Nếu $A$ là biến cố chắc chắn thì $P(A) = 1$', 'Xác suất của mọi biến cố luôn thỏa mãn $0 \le P(A) \le 1$', 'Nếu một biến cố rất dễ xảy ra thì xác suất của nó có thể lớn hơn $1$', 'D',
 'Xác suất của mọi biến cố luôn nằm trong đoạn từ $0$ đến $1$, không bao giờ lớn hơn $1$.', 'published'),

('g7_v45_c09_07', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_09', 'Chương VIII. LÀM QUEN VỚI BIẾN CỐ VÀ XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'medium', 'v45_CHP_KNTT_7_09_medium_05',
 'Viết từng chữ cái của từ `MATHEMATICS` lên $11$ tấm thẻ giống nhau rồi bỏ vào hộp. Rút ngẫu nhiên $1$ thẻ, xác suất để rút được thẻ ghi chữ cái `M` hoặc `A` là:',
 '$\frac{4}{11}$', '$\frac{2}{11}$', '$\frac{3}{11}$', '$\frac{5}{11}$', 'A',
 'Trong $11$ thẻ của từ `MATHEMATICS` có $2$ thẻ chữ `M` và $2$ thẻ chữ `A`, gồm $4$ thẻ thuận lợi. Xác suất là $\frac{4}{11}$.', 'published'),

('g7_v45_c09_08', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_09', 'Chương VIII. LÀM QUEN VỚI BIẾN CỐ VÀ XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'medium', 'v45_CHP_KNTT_7_09_medium_06',
 'Chọn ngẫu nhiên một tháng trong năm dương lịch. Biến cố “Tháng được chọn có ít nhất $28$ ngày” là:',
 'Biến cố ngẫu nhiên có xác suất $\frac{11}{12}$', 'Biến cố chắc chắn, có xác suất bằng $1$', 'Biến cố không thể, có xác suất bằng $0$', 'Biến cố ngẫu nhiên có xác suất $\frac{1}{12}$', 'B',
 'Mọi tháng trong năm dương lịch đều có từ $28$ đến $31$ ngày nên biến cố trên luôn xảy ra (biến cố chắc chắn, xác suất bằng $1$).', 'published'),

('g7_v45_c09_09', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_09', 'Chương VIII. LÀM QUEN VỚI BIẾN CỐ VÀ XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'hard', 'v45_CHP_KNTT_7_09_hard_01',
 'Hộp chứa $20$ tấm thẻ giống nhau ghi các số tự nhiên từ $1$ đến $20$. Rút ngẫu nhiên $1$ thẻ. Xác suất của biến cố “Số ghi trên thẻ là số nguyên tố” là:',
 '$\frac{9}{20}$', '$\frac{7}{20}$', '$\frac{2}{5}$', '$\frac{1}{2}$', 'C',
 'Từ $1$ đến $20$ có $8$ số nguyên tố là $2;\; 3;\; 5;\; 7;\; 11;\; 13;\; 17;\; 19$. Xác suất cần tìm là $\frac{8}{20} = \frac{2}{5}$.', 'published'),

('g7_v45_c09_10', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_09', 'Chương VIII. LÀM QUEN VỚI BIẾN CỐ VÀ XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'hard', 'v45_CHP_KNTT_7_09_hard_02',
 'Một hộp có $30$ tấm thẻ giống nhau được đánh số từ $1$ đến $30$. Rút ngẫu nhiên $1$ thẻ. Xác suất để số ghi trên thẻ chia hết cho $2$ hoặc chia hết cho $5$ là:',
 '$\frac{7}{10}$', '$\frac{1}{2}$', '$\frac{17}{30}$', '$\frac{3}{5}$', 'D',
 'Có $15$ số chia hết cho $2$, $6$ số chia hết cho $5$, và $3$ số ($10;\; 20;\; 30$) chia hết cho cả $2$ và $5$. Số kết quả thuận lợi là $15 + 6 - 3 = 18$, xác suất $\frac{18}{30} = \frac{3}{5}$.', 'published'),

('g7_v45_c09_11', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_09', 'Chương VIII. LÀM QUEN VỚI BIẾN CỐ VÀ XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'hard', 'v45_CHP_KNTT_7_09_hard_03',
 'Trong một hộp có $6$ viên bi đỏ và $10$ viên bi xanh cùng kích thước. Cần thêm vào hộp bao nhiêu viên bi đỏ để khi lấy ngẫu nhiên $1$ viên bi, xác suất lấy được bi đỏ bằng $\frac{1}{2}$?',
 '$4$ viên', '$2$ viên', '$5$ viên', '$8$ viên', 'A',
 'Để xác suất lấy bi đỏ bằng $\frac{1}{2}$ thì số bi đỏ phải bằng số bi xanh ($10$ viên), nên cần thêm $10 - 6 = 4$ viên bi đỏ.', 'published'),

('g7_v45_c09_12', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_09', 'Chương VIII. LÀM QUEN VỚI BIẾN CỐ VÀ XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'hard', 'v45_CHP_KNTT_7_09_hard_04',
 'Một túi đựng $5$ quả bóng trắng và $15$ quả bóng cam cùng kích thước. Cần bỏ thêm vào túi bao nhiêu quả bóng trắng để khi rút ngẫu nhiên $1$ quả, xác suất rút được bóng trắng bằng $\frac{2}{5}$?',
 '$3$ quả', '$5$ quả', '$6$ quả', '$4$ quả', 'B',
 'Gọi số bóng trắng thêm vào là $x$. Ta có $\frac{5 + x}{20 + x} = \frac{2}{5} \Rightarrow 25 + 5x = 40 + 2x \Rightarrow 3x = 15 \Rightarrow x = 5$ quả.', 'published'),

('g7_v45_c09_13', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_09', 'Chương VIII. LÀM QUEN VỚI BIẾN CỐ VÀ XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'hard', 'v45_CHP_KNTT_7_09_hard_05',
 'Trong một hộp có $7$ thẻ ghi chữ `A` và $3$ thẻ ghi chữ `B` giống hệt nhau. Bạn Minh rút ngẫu nhiên $1$ thẻ và nói: “Vì chỉ có $2$ chữ cái `A` và `B` nên xác suất rút được thẻ chữ `A` là $\frac{1}{2}$”. Nhận xét nào sau đây đúng?',
 'Minh nói đúng vì chỉ có $2$ khả năng là `A` hoặc `B`', 'Minh nói sai, xác suất đúng là $\frac{3}{10}$', 'Minh nói sai vì hai kết quả `A` và `B` không đồng khả năng; xác suất đúng là $\frac{7}{10}$', 'Minh nói sai, xác suất đúng là $\frac{7}{3}$', 'C',
 'Chỉ có $10$ thẻ đồng khả năng, trong đó $7$ thẻ ghi `A` và $3$ thẻ ghi `B`, nên hai khả năng rút `A` và `B` không đồng khả năng; xác suất rút `A` là $\frac{7}{10}$.', 'published'),

('g7_v45_c09_14', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_09', 'Chương VIII. LÀM QUEN VỚI BIẾN CỐ VÀ XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'hard', 'v45_CHP_KNTT_7_09_hard_06',
 'Viết ngẫu nhiên một số tự nhiên có hai chữ số (từ $10$ đến $99$). Xác suất để số được viết có hai chữ số giống nhau là:',
 '$\frac{9}{100}$', '$\frac{1}{9}$', '$\frac{1}{11}$', '$\frac{1}{10}$', 'D',
 'Từ $10$ đến $99$ có $90$ số tự nhiên có hai chữ số, trong đó có $9$ số gồm hai chữ số giống nhau ($11;\; 22;\; \dots;\; 99$). Xác suất là $\frac{9}{90} = \frac{1}{10}$.', 'published'),

('g7_v45_c09_15', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_09', 'Chương VIII. LÀM QUEN VỚI BIẾN CỐ VÀ XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'hard', 'v45_CHP_KNTT_7_09_hard_07',
 'Lớp 7A có $40$ học sinh gồm $18$ nam và $22$ nữ, trong đó có $6$ bạn nam và $10$ bạn nữ tham gia câu lạc bộ Toán. Chọn ngẫu nhiên $1$ học sinh của lớp. Xác suất để chọn được học sinh **nữ không tham gia** câu lạc bộ Toán là:',
 '$\frac{3}{10}$', '$\frac{1}{4}$', '$\frac{11}{20}$', '$\frac{2}{5}$', 'A',
 'Số học sinh nữ không tham gia câu lạc bộ Toán là $22 - 10 = 12$ bạn. Xác suất cần tìm là $\frac{12}{40} = \frac{3}{10}$.', 'published'),

('g7_v45_c09_16', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_09', 'Chương VIII. LÀM QUEN VỚI BIẾN CỐ VÀ XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'hard', 'v45_CHP_KNTT_7_09_hard_08',
 'Một đĩa tròn được chia thành $12$ hình quạt bằng nhau: tô màu đỏ $3$ quạt, màu xanh $4$ quạt và màu vàng $5$ quạt. Quay đĩa một lần, xác suất để mũi tên chỉ vào hình quạt màu xanh hoặc màu vàng là:',
 '$\frac{1}{3}$', '$\frac{3}{4}$', '$\frac{7}{12}$', '$\frac{2}{3}$', 'B',
 'Số hình quạt màu xanh hoặc màu vàng là $4 + 5 = 9$ trên tổng số $12$ hình quạt bằng nhau, nên xác suất là $\frac{9}{12} = \frac{3}{4}$.', 'published'),

('g7_v45_c09_17', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_09', 'Chương VIII. LÀM QUEN VỚI BIẾN CỐ VÀ XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'hard', 'v45_CHP_KNTT_7_09_hard_09',
 'Trong một túi chỉ chứa bi đỏ và bi xanh cùng kích thước, trong đó có đúng $12$ viên bi đỏ. Biết rằng khi lấy ngẫu nhiên $1$ viên bi, xác suất lấy được bi đỏ là $\frac{3}{8}$. Số viên bi **xanh** có trong túi là:',
 '$32$ viên', '$18$ viên', '$20$ viên', '$24$ viên', 'C',
 'Tổng số bi trong túi là $12 : \frac{3}{8} = 32$ viên. Suy ra số viên bi xanh là $32 - 12 = 20$ viên.', 'published'),

('g7_v45_c09_18', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_09', 'Chương VIII. LÀM QUEN VỚI BIẾN CỐ VÀ XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'hard', 'v45_CHP_KNTT_7_09_hard_10',
 'Một hộp chứa $24$ tấm thẻ giống nhau được đánh số từ $1$ đến $24$. Rút ngẫu nhiên $1$ thẻ. Xác suất để rút được thẻ ghi số **vừa chia hết cho $3$, vừa chia hết cho $4$** là:',
 '$\frac{1}{3}$', '$\frac{1}{4}$', '$\frac{1}{6}$', '$\frac{1}{12}$', 'D',
 'Số vừa chia hết cho $3$ vừa chia hết cho $4$ là bội của $12$. Từ $1$ đến $24$ chỉ có $2$ số là $12$ và $24$, nên xác suất là $\frac{2}{24} = \frac{1}{12}$.', 'published'),

('g7_v45_c09_19', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_09', 'Chương VIII. LÀM QUEN VỚI BIẾN CỐ VÀ XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'hard', 'v45_CHP_KNTT_7_09_hard_11',
 'Trong một hộp kín có $6$ chiếc tất màu đen và $6$ chiếc tất màu trắng cùng kích thước. Không nhìn vào hộp, cần lấy ra ít nhất bao nhiêu chiếc tất cùng lúc để biến cố “Có ít nhất $2$ chiếc tất cùng màu” trở thành **biến cố chắc chắn**?',
 '$3$ chiếc', '$2$ chiếc', '$7$ chiếc', '$4$ chiếc', 'A',
 'Vì chỉ có $2$ màu nên lấy $2$ chiếc vẫn có thể khác màu; khi lấy $3$ chiếc thì chắc chắn có ít nhất $2$ chiếc cùng màu.', 'published'),

('g7_v45_c09_20', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_09', 'Chương VIII. LÀM QUEN VỚI BIẾN CỐ VÀ XÁC SUẤT CỦA BIẾN CỐ', 'practice', 'hard', 'v45_CHP_KNTT_7_09_hard_12',
 'Chọn ngẫu nhiên một số tự nhiên có hai chữ số (từ $10$ đến $99$). Xác suất của biến cố “Số được chọn chia hết cho $5$” là:',
 '$\frac{9}{50}$', '$\frac{1}{5}$', '$\frac{19}{90}$', '$\frac{1}{4}$', 'B',
 'Từ $10$ đến $99$ có $90$ số, trong đó các số chia hết cho $5$ là $10;\; 15;\; \dots;\; 95$ gồm $\frac{95 - 10}{5} + 1 = 18$ số. Xác suất là $\frac{18}{90} = \frac{1}{5}$.', 'published');

-- ============================================================================
-- Chương IX. QUAN HỆ GIỮA CÁC YẾU TỐ TRONG MỘT TAM GIÁC (CHP_KNTT_7_10)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g7_v45_c10_01', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_10', 'Chương IX. QUAN HỆ GIỮA CÁC YẾU TỐ TRONG MỘT TAM GIÁC', 'practice', 'easy', 'v45_CHP_KNTT_7_10_easy_01',
 'Cho $\triangle MNP$ có $MN = 5\text{ cm}$, $NP = 7\text{ cm}$, $MP = 9\text{ cm}$. Góc lớn nhất của $\triangle MNP$ là:',
 '$\widehat{N}$', '$\widehat{M}$', '$\widehat{P}$', '$\widehat{M}$ và $\widehat{P}$', 'A',
 'Trong một tam giác, góc đối diện với cạnh lớn hơn là góc lớn hơn. Vì $MP = 9\text{ cm}$ là cạnh lớn nhất nên góc đối diện $\widehat{N}$ là góc lớn nhất.', 'published'),

('g7_v45_c10_02', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_10', 'Chương IX. QUAN HỆ GIỮA CÁC YẾU TỐ TRONG MỘT TAM GIÁC', 'practice', 'easy', 'v45_CHP_KNTT_7_10_easy_02',
 'Trong một tam giác, giao điểm của ba đường trung tuyến được gọi là:',
 'Trực tâm của tam giác', 'Trọng tâm của tam giác', 'Điểm cách đều ba cạnh của tam giác', 'Điểm cách đều ba đỉnh của tam giác', 'B',
 'Ba đường trung tuyến của một tam giác cùng đi qua một điểm, điểm đó gọi là trọng tâm của tam giác.', 'published'),

('g7_v45_c10_03', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_10', 'Chương IX. QUAN HỆ GIỮA CÁC YẾU TỐ TRONG MỘT TAM GIÁC', 'practice', 'medium', 'v45_CHP_KNTT_7_10_medium_01',
 'Cho $\triangle ABC$ vuông tại $A$. Khẳng định nào sau đây là **đúng**?',
 '$AB > BC$', '$AC > BC$', '$BC$ là cạnh lớn nhất của $\triangle ABC$', '$AB + AC = BC$', 'C',
 'Trong $\triangle ABC$ vuông tại $A$, góc $\widehat{A} = 90^\circ$ là góc lớn nhất nên cạnh huyền $BC$ đối diện với $\widehat{A}$ là cạnh lớn nhất.', 'published'),

('g7_v45_c10_04', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_10', 'Chương IX. QUAN HỆ GIỮA CÁC YẾU TỐ TRONG MỘT TAM GIÁC', 'practice', 'medium', 'v45_CHP_KNTT_7_10_medium_02',
 'Bộ ba độ dài đoạn thẳng nào sau đây **không thể** là độ dài ba cạnh của một tam giác?',
 '$5\text{ cm};\; 6\text{ cm};\; 8\text{ cm}$', '$7\text{ cm};\; 7\text{ cm};\; 10\text{ cm}$', '$4\text{ cm};\; 9\text{ cm};\; 12\text{ cm}$', '$5\text{ cm};\; 7\text{ cm};\; 12\text{ cm}$', 'D',
 'Theo bất đẳng thức tam giác, tổng độ dài hai cạnh bất kì phải lớn hơn cạnh còn lại; ta có $5 + 7 = 12$ nên bộ ba $5\text{ cm};\; 7\text{ cm};\; 12\text{ cm}$ không tạo thành tam giác.', 'published'),

('g7_v45_c10_05', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_10', 'Chương IX. QUAN HỆ GIỮA CÁC YẾU TỐ TRONG MỘT TAM GIÁC', 'practice', 'medium', 'v45_CHP_KNTT_7_10_medium_03',
 'Cho $\triangle ABC$ có đường trung tuyến $BN = 18\text{ cm}$ và trọng tâm $G$. Độ dài đoạn thẳng $GN$ bằng:',
 '$12\text{ cm}$', '$6\text{ cm}$', '$9\text{ cm}$', '$3\text{ cm}$', 'B',
 'Trọng tâm $G$ cách đỉnh $B$ một khoảng $BG = \frac{2}{3}BN$, nên $GN = \frac{1}{3}BN = \frac{1}{3} \cdot 18 = 6\text{ cm}$.', 'published'),

('g7_v45_c10_06', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_10', 'Chương IX. QUAN HỆ GIỮA CÁC YẾU TỐ TRONG MỘT TAM GIÁC', 'practice', 'medium', 'v45_CHP_KNTT_7_10_medium_04',
 'Một người bơi từ điểm $A$ ở bờ sông này sang điểm $B$ ở bờ sông bên kia theo một đường xiên (không vuông góc với bờ sông). Biết khoảng cách vuông góc giữa hai bờ sông song song là $45\text{ m}$. Quãng đường $AB$ người đó bơi thỏa mãn:',
 '$AB > 45\text{ m}$', '$AB < 45\text{ m}$', '$AB = 45\text{ m}$', '$AB \le 45\text{ m}$', 'A',
 'Trong các đường vuông góc và đường xiên kẻ từ một điểm đến một đường thẳng, đường vuông góc luôn ngắn nhất nên đường xiên $AB > 45\text{ m}$.', 'published'),

('g7_v45_c10_07', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_10', 'Chương IX. QUAN HỆ GIỮA CÁC YẾU TỐ TRONG MỘT TAM GIÁC', 'practice', 'medium', 'v45_CHP_KNTT_7_10_medium_05',
 'Cho $\triangle ABC$ có đường trung trực của cạnh $BC$ cắt cạnh $AC$ tại điểm $D$. Biết $AD = 4\text{ cm}$ và $AC = 11\text{ cm}$, độ dài đoạn thẳng $BD$ bằng:',
 '$4\text{ cm}$', '$11\text{ cm}$', '$7{,}5\text{ cm}$', '$7\text{ cm}$', 'D',
 'Vì $D$ nằm trên đường trung trực của $BC$ nên $BD = CD = AC - AD = 11 - 4 = 7\text{ cm}$.', 'published'),

('g7_v45_c10_08', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_10', 'Chương IX. QUAN HỆ GIỮA CÁC YẾU TỐ TRONG MỘT TAM GIÁC', 'practice', 'medium', 'v45_CHP_KNTT_7_10_medium_06',
 'Cho $\triangle ABC$ có diện tích bằng $36\text{ cm}^2$ và đường trung tuyến $AM$. Diện tích của $\triangle ABM$ bằng:',
 '$12\text{ cm}^2$', '$24\text{ cm}^2$', '$18\text{ cm}^2$', '$9\text{ cm}^2$', 'C',
 'Hai tam giác $ABM$ và $ACM$ có chung đường cao hạ từ $A$ và hai đáy $BM = CM$ nên $S_{ABM} = \frac{1}{2} S_{ABC} = 18\text{ cm}^2$.', 'published'),

('g7_v45_c10_09', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_10', 'Chương IX. QUAN HỆ GIỮA CÁC YẾU TỐ TRONG MỘT TAM GIÁC', 'practice', 'hard', 'v45_CHP_KNTT_7_10_hard_01',
 'Một tam giác cân có độ dài hai cạnh là $5\text{ cm}$ và $11\text{ cm}$. Chu vi của tam giác cân đó bằng:',
 '$27\text{ cm}$', '$21\text{ cm}$', '$21\text{ cm}$ hoặc $27\text{ cm}$', '$32\text{ cm}$', 'A',
 'Nếu cạnh bên là $5\text{ cm}$ thì $5 + 5 = 10 < 11$ (loại). Vậy cạnh bên phải là $11\text{ cm}$, chu vi là $11 + 11 + 5 = 27\text{ cm}$.', 'published'),

('g7_v45_c10_10', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_10', 'Chương IX. QUAN HỆ GIỮA CÁC YẾU TỐ TRONG MỘT TAM GIÁC', 'practice', 'hard', 'v45_CHP_KNTT_7_10_hard_02',
 'Cho $\triangle ABC$ có $AB = 4\text{ cm}$, $AC = 10\text{ cm}$. Biết độ dài cạnh $BC$ (tính theo $\text{cm}$) là một **số nguyên lẻ**. Có bao nhiêu giá trị thỏa mãn của $BC$?',
 '$3$', '$7$', '$4$', '$5$', 'C',
 'Theo bất đẳng thức tam giác: $10 - 4 < BC < 10 + 4 \Rightarrow 6 < BC < 14$. Các số nguyên lẻ thỏa mãn là $7;\; 9;\; 11;\; 13$, gồm $4$ giá trị.', 'published'),

('g7_v45_c10_11', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_10', 'Chương IX. QUAN HỆ GIỮA CÁC YẾU TỐ TRONG MỘT TAM GIÁC', 'practice', 'hard', 'v45_CHP_KNTT_7_10_hard_03',
 'Cho $\triangle ABC$ có đường trung tuyến $AM$ và trọng tâm $G$. Biết $AG - GM = 5\text{ cm}$, độ dài đường trung tuyến $AM$ bằng:',
 '$10\text{ cm}$', '$15\text{ cm}$', '$12\text{ cm}$', '$20\text{ cm}$', 'B',
 'Ta có $AG = \frac{2}{3}AM$ và $GM = \frac{1}{3}AM$, suy ra $AG - GM = \frac{1}{3}AM = 5\text{ cm} \Rightarrow AM = 15\text{ cm}$.', 'published'),

('g7_v45_c10_12', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_10', 'Chương IX. QUAN HỆ GIỮA CÁC YẾU TỐ TRONG MỘT TAM GIÁC', 'practice', 'hard', 'v45_CHP_KNTT_7_10_hard_04',
 'Cho $\triangle ABC$ có diện tích bằng $42\text{ cm}^2$, trọng tâm $G$ và $M$ là trung điểm của cạnh $BC$. Diện tích của $\triangle GBM$ bằng:',
 '$14\text{ cm}^2$', '$21\text{ cm}^2$', '$10{,}5\text{ cm}^2$', '$7\text{ cm}^2$', 'D',
 'Ta có $S_{ABM} = \frac{1}{2}S_{ABC} = 21\text{ cm}^2$. Vì $GM = \frac{1}{3}AM$ và hai tam giác $GBM, ABM$ chung đường cao từ $B$ nên $S_{GBM} = \frac{1}{3}S_{ABM} = 7\text{ cm}^2$.', 'published'),

('g7_v45_c10_13', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_10', 'Chương IX. QUAN HỆ GIỮA CÁC YẾU TỐ TRONG MỘT TAM GIÁC', 'practice', 'hard', 'v45_CHP_KNTT_7_10_hard_05',
 'Cho $\triangle ABC$ có $I$ là giao điểm của ba đường phân giác. Biết $\widehat{BIC} = 130^\circ$, số đo góc $\widehat{A}$ bằng:',
 '$80^\circ$', '$50^\circ$', '$65^\circ$', '$100^\circ$', 'A',
 'Trong $\triangle BIC$ có $\widehat{IBC} + \widehat{ICB} = 180^\circ - 130^\circ = 50^\circ$, nên $\widehat{B} + \widehat{C} = 2 \cdot 50^\circ = 100^\circ \Rightarrow \widehat{A} = 180^\circ - 100^\circ = 80^\circ$.', 'published'),

('g7_v45_c10_14', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_10', 'Chương IX. QUAN HỆ GIỮA CÁC YẾU TỐ TRONG MỘT TAM GIÁC', 'practice', 'hard', 'v45_CHP_KNTT_7_10_hard_06',
 'Cho $\triangle ABC$ có $\widehat{A} = 110^\circ$. Trực tâm $H$ của $\triangle ABC$ có vị trí như thế nào?',
 'Nằm bên trong $\triangle ABC$', 'Trùng với đỉnh $A$', 'Nằm trên cạnh $BC$', 'Nằm bên ngoài $\triangle ABC$', 'D',
 'Vì $\triangle ABC$ là tam giác tù ($\widehat{A} = 110^\circ > 90^\circ$) nên giao điểm ba đường cao (trực tâm $H$) nằm bên ngoài tam giác.', 'published'),

('g7_v45_c10_15', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_10', 'Chương IX. QUAN HỆ GIỮA CÁC YẾU TỐ TRONG MỘT TAM GIÁC', 'practice', 'hard', 'v45_CHP_KNTT_7_10_hard_07',
 'Cho tam giác nhọn $ABC$ có hai đường cao $BD$ và $CE$ cắt nhau tại trực tâm $H$. Biết $\widehat{BHC} = 128^\circ$, số đo góc $\widehat{A}$ bằng:',
 '$64^\circ$', '$38^\circ$', '$52^\circ$', '$62^\circ$', 'C',
 'Ta có góc ngoài $\widehat{DHE} = \widehat{BHC} = 128^\circ$ của $\triangle EHB$ vuông tại $E$, nên $\widehat{EBH} = 128^\circ - 90^\circ = 38^\circ$. Trong $\triangle ABD$ vuông tại $D$, $\widehat{A} = 90^\circ - 38^\circ = 52^\circ$.', 'published'),

('g7_v45_c10_16', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_10', 'Chương IX. QUAN HỆ GIỮA CÁC YẾU TỐ TRONG MỘT TAM GIÁC', 'practice', 'hard', 'v45_CHP_KNTT_7_10_hard_08',
 'Cho tam giác nhọn $ABC$ có $O$ là giao điểm của ba đường trung trực. Biết $\widehat{OAB} = 25^\circ$ và $\widehat{OAC} = 35^\circ$, số đo góc $\widehat{OBC}$ bằng:',
 '$60^\circ$', '$30^\circ$', '$35^\circ$', '$25^\circ$', 'B',
 'Vì $OA = OB = OC$ nên các tam giác $OAB, OAC, OBC$ đều cân tại $O$. Tổng ba góc $\triangle ABC$ cho $2(25^\circ + 35^\circ + \widehat{OBC}) = 180^\circ \Rightarrow \widehat{OBC} = 30^\circ$.', 'published'),

('g7_v45_c10_17', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_10', 'Chương IX. QUAN HỆ GIỮA CÁC YẾU TỐ TRONG MỘT TAM GIÁC', 'practice', 'hard', 'v45_CHP_KNTT_7_10_hard_09',
 'Cho $\triangle ABC$ có các góc thỏa mãn $\widehat{A} : \widehat{B} : \widehat{C} = 2 : 3 : 4$. Thứ tự **giảm dần** độ dài ba cạnh của $\triangle ABC$ là:',
 '$AB > AC > BC$', '$BC > AC > AB$', '$AC > AB > BC$', '$AB > BC > AC$', 'A',
 'Từ tổng ba góc bằng $180^\circ$ tính được $\widehat{A} = 40^\circ$, $\widehat{B} = 60^\circ$, $\widehat{C} = 80^\circ$. Vì $\widehat{C} > \widehat{B} > \widehat{A}$ nên các cạnh đối diện thỏa mãn $AB > AC > BC$.', 'published'),

('g7_v45_c10_18', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_10', 'Chương IX. QUAN HỆ GIỮA CÁC YẾU TỐ TRONG MỘT TAM GIÁC', 'practice', 'hard', 'v45_CHP_KNTT_7_10_hard_10',
 'Cho $\triangle ABC$ có $AB = 7\text{ cm}$ và $AC = 12\text{ cm}$. Đường trung trực của cạnh $BC$ cắt cạnh $AC$ tại điểm $E$. Chu vi của $\triangle ABE$ bằng:',
 '$24\text{ cm}$', '$19\text{ cm}$', '$26\text{ cm}$', 'Không đủ dữ kiện để tính', 'B',
 'Vì $E$ nằm trên đường trung trực của $BC$ nên $EB = EC$. Chu vi $\triangle ABE$ bằng $AB + AE + EB = AB + AE + EC = AB + AC = 7 + 12 = 19\text{ cm}$.', 'published'),

('g7_v45_c10_19', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_10', 'Chương IX. QUAN HỆ GIỮA CÁC YẾU TỐ TRONG MỘT TAM GIÁC', 'practice', 'hard', 'v45_CHP_KNTT_7_10_hard_11',
 'Ba thị trấn $A, B, C$ không thẳng hàng. Biết khoảng cách theo đường chim bay từ $A$ đến $B$ là $18\text{ km}$, từ $B$ đến $C$ là $25\text{ km}$. Khoảng cách theo đường chim bay từ $A$ đến $C$ có thể nhận giá trị nào sau đây?',
 '$6\text{ km}$', '$7\text{ km}$', '$35\text{ km}$', '$43\text{ km}$', 'C',
 'Theo bất đẳng thức tam giác: $25 - 18 < AC < 25 + 18 \Rightarrow 7\text{ km} < AC < 43\text{ km}$, nên chỉ có $35\text{ km}$ là hợp lí.', 'published'),

('g7_v45_c10_20', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_10', 'Chương IX. QUAN HỆ GIỮA CÁC YẾU TỐ TRONG MỘT TAM GIÁC', 'practice', 'hard', 'v45_CHP_KNTT_7_10_hard_12',
 'Cho $\triangle ABC$ cân tại $A$ có $AB = AC = 13\text{ cm}$, $BC = 10\text{ cm}$, đường trung tuyến $AM = 12\text{ cm}$ và trọng tâm $G$. Khoảng cách từ trọng tâm $G$ đến cạnh $BC$ bằng:',
 '$8\text{ cm}$', '$6\text{ cm}$', '$5\text{ cm}$', '$4\text{ cm}$', 'D',
 'Trong $\triangle ABC$ cân tại $A$, đường trung tuyến $AM$ cũng là đường cao ($AM \perp BC$). Do đó khoảng cách từ $G$ đến $BC$ là $GM = \frac{1}{3}AM = \frac{1}{3} \cdot 12 = 4\text{ cm}$.', 'published');

-- ============================================================================
-- Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN (CHP_KNTT_7_11)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g7_v45_c11_01', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'easy', 'v45_CHP_KNTT_7_11_easy_01',
 'Một hình lăng trụ đứng tam giác có số đỉnh, số cạnh và số mặt lần lượt là:',
 '$6$ đỉnh, $8$ cạnh, $5$ mặt', '$6$ đỉnh, $9$ cạnh, $5$ mặt', '$8$ đỉnh, $12$ cạnh, $6$ mặt', '$5$ đỉnh, $9$ cạnh, $6$ mặt', 'B',
 'Hình lăng trụ đứng tam giác có $2$ mặt đáy tam giác và $3$ mặt bên hình chữ nhật, gồm $6$ đỉnh, $9$ cạnh và $5$ mặt.', 'published'),

('g7_v45_c11_02', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'easy', 'v45_CHP_KNTT_7_11_easy_02',
 'Mỗi mặt bên của một hình lăng trụ đứng tứ giác luôn là hình gì?',
 'Hình chữ nhật', 'Hình thang cân', 'Hình tam giác', 'Hình vuông', 'A',
 'Theo tính chất của hình lăng trụ đứng tứ giác, các cạnh bên vuông góc với mặt đáy nên mỗi mặt bên đều là hình chữ nhật.', 'published'),

('g7_v45_c11_03', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'medium', 'v45_CHP_KNTT_7_11_medium_01',
 'Một hình hộp chữ nhật có chiều dài $9\text{ cm}$, chiều rộng $5\text{ cm}$ và chiều cao $4\text{ cm}$. Diện tích toàn phần của hình hộp chữ nhật đó bằng:',
 '$112\text{ cm}^2$', '$157\text{ cm}^2$', '$180\text{ cm}^2$', '$202\text{ cm}^2$', 'D',
 'Ta có $S_{\text{xq}} = 2(9 + 5) \cdot 4 = 112\text{ cm}^2$ và $2S_{\text{đáy}} = 2 \cdot 9 \cdot 5 = 90\text{ cm}^2$, nên $S_{\text{tp}} = 112 + 90 = 202\text{ cm}^2$.', 'published'),

('g7_v45_c11_04', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'medium', 'v45_CHP_KNTT_7_11_medium_02',
 'Một khung dây thép hình lập phương có tổng độ dài tất cả các cạnh bằng $72\text{ cm}$. Thể tích của hình lập phương đó là:',
 '$144\text{ cm}^3$', '$512\text{ cm}^3$', '$216\text{ cm}^3$', '$36\text{ cm}^3$', 'C',
 'Hình lập phương có $12$ cạnh bằng nhau nên mỗi cạnh dài $72 : 12 = 6\text{ cm}$. Thể tích là $V = 6^3 = 216\text{ cm}^3$.', 'published'),

('g7_v45_c11_05', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'medium', 'v45_CHP_KNTT_7_11_medium_03',
 'Một khối gỗ hình lăng trụ đứng tam giác có ba cạnh đáy dài $5\text{ cm};\; 6\text{ cm};\; 7\text{ cm}$ và chiều cao $10\text{ cm}$. Diện tích xung quanh của khối gỗ đó là:',
 '$180\text{ cm}^2$', '$90\text{ cm}^2$', '$210\text{ cm}^2$', '$150\text{ cm}^2$', 'A',
 'Chu vi đáy là $5 + 6 + 7 = 18\text{ cm}$, nên diện tích xung quanh là $S_{\text{xq}} = 18 \cdot 10 = 180\text{ cm}^2$.', 'published'),

('g7_v45_c11_06', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'medium', 'v45_CHP_KNTT_7_11_medium_04',
 'Một hình lăng trụ đứng tứ giác có đáy là hình thoi với độ dài hai đường chéo là $6\text{ cm}$ và $8\text{ cm}$, chiều cao lăng trụ là $12\text{ cm}$. Thể tích của hình lăng trụ đó bằng:',
 '$576\text{ cm}^3$', '$288\text{ cm}^3$', '$144\text{ cm}^3$', '$192\text{ cm}^3$', 'B',
 'Diện tích đáy hình thoi là $S_{\text{đáy}} = \frac{1}{2} \cdot 6 \cdot 8 = 24\text{ cm}^2$, nên thể tích là $V = 24 \cdot 12 = 288\text{ cm}^3$.', 'published'),

('g7_v45_c11_07', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'medium', 'v45_CHP_KNTT_7_11_medium_05',
 'Một bể nước hình hộp chữ nhật có thể tích $24\text{ m}^3$, chiều dài $4\text{ m}$ và chiều rộng $2{,}5\text{ m}$. Chiều cao của bể nước đó là:',
 '$2\text{ m}$', '$3\text{ m}$', '$1{,}8\text{ m}$', '$2{,}4\text{ m}$', 'D',
 'Diện tích đáy bể là $4 \cdot 2{,}5 = 10\text{ m}^2$, nên chiều cao bể là $h = \frac{24}{10} = 2{,}4\text{ m}$.', 'published'),

('g7_v45_c11_08', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'medium', 'v45_CHP_KNTT_7_11_medium_06',
 'Nếu gấp đôi độ dài mỗi cạnh của một hình lập phương thì diện tích toàn phần của hình lập phương đó tăng lên bao nhiêu lần?',
 '$2$ lần', '$8$ lần', '$4$ lần', '$6$ lần', 'C',
 'Khi cạnh tăng từ $a$ lên $2a$, diện tích toàn phần mới là $6(2a)^2 = 4 \cdot (6a^2)$, tức tăng lên $4$ lần.', 'published'),

('g7_v45_c11_09', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'hard', 'v45_CHP_KNTT_7_11_hard_01',
 'Bác An đóng một chiếc thùng gỗ **không nắp** dạng hình hộp chữ nhật dài $1{,}2\text{ m}$, rộng $0{,}8\text{ m}$ và cao $0{,}6\text{ m}$. Diện tích gỗ tối thiểu cần dùng để đóng thùng là (bỏ qua phần ghép nối):',
 '$3{,}36\text{ m}^2$', '$4{,}32\text{ m}^2$', '$2{,}4\text{ m}^2$', '$3{,}6\text{ m}^2$', 'A',
 'Ta có $S_{\text{xq}} = 2(1{,}2 + 0{,}8) \cdot 0{,}6 = 2{,}4\text{ m}^2$ và $S_{\text{đáy}} = 1{,}2 \cdot 0{,}8 = 0{,}96\text{ m}^2$. Vì thùng không nắp nên diện tích gỗ là $2{,}4 + 0{,}96 = 3{,}36\text{ m}^2$.', 'published'),

('g7_v45_c11_10', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'hard', 'v45_CHP_KNTT_7_11_hard_02',
 'Một căn phòng hình hộp chữ nhật dài $7\text{ m}$, rộng $5\text{ m}$, cao $3{,}2\text{ m}$. Người ta sơn $4$ bức tường bên trong và trần nhà, trừ phần cửa có tổng diện tích $11{,}8\text{ m}^2$. Biết giá sơn trọn gói là $40\,000\text{ đồng/m}^2$, tổng chi phí sơn căn phòng bằng:',
 '$4\,472\,000\text{ đồng}$', '$4\,000\,000\text{ đồng}$', '$3\,072\,000\text{ đồng}$', '$4\,800\,000\text{ đồng}$', 'B',
 'Diện tích cần sơn là $2(7 + 5) \cdot 3{,}2 + 7 \cdot 5 - 11{,}8 = 76{,}8 + 35 - 11{,}8 = 100\text{ m}^2$. Tổng chi phí là $100 \cdot 40\,000 = 4\,000\,000\text{ đồng}$.', 'published'),

('g7_v45_c11_11', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'hard', 'v45_CHP_KNTT_7_11_hard_03',
 'Một bể cá hình hộp chữ nhật có đáy dài $60\text{ cm}$, rộng $30\text{ cm}$, đang chứa nước ở độ cao $25\text{ cm}$. Khi thả chìm hoàn toàn một khối kim loại hình hộp chữ nhật kích thước $20\text{ cm} \times 15\text{ cm} \times 12\text{ cm}$ vào bể (nước không tràn), mực nước mới trong bể cao:',
 '$2\text{ cm}$', '$26\text{ cm}$', '$27\text{ cm}$', '$28\text{ cm}$', 'C',
 'Thể tích khối kim loại là $20 \cdot 15 \cdot 12 = 3\,600\text{ cm}^3$; diện tích đáy bể là $60 \cdot 30 = 1\,800\text{ cm}^2$. Mực nước dâng thêm $\frac{3\,600}{1\,800} = 2\text{ cm}$ nên mực nước mới cao $25 + 2 = 27\text{ cm}$.', 'published'),

('g7_v45_c11_12', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'hard', 'v45_CHP_KNTT_7_11_hard_04',
 'Một hình hộp chữ nhật có diện tích xung quanh bằng $180\text{ cm}^2$, chiều cao $6\text{ cm}$ và chiều dài hơn chiều rộng $3\text{ cm}$. Thể tích của hình hộp chữ nhật đó bằng:',
 '$270\text{ cm}^3$', '$360\text{ cm}^3$', '$288\text{ cm}^3$', '$324\text{ cm}^3$', 'D',
 'Từ $2(a + b) \cdot 6 = 180$ suy ra $a + b = 15\text{ cm}$. Kết hợp $a - b = 3\text{ cm}$ được $a = 9\text{ cm}$, $b = 6\text{ cm}$, nên $V = 9 \cdot 6 \cdot 6 = 324\text{ cm}^3$.', 'published'),

('g7_v45_c11_13', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'hard', 'v45_CHP_KNTT_7_11_hard_05',
 'Ghép sát hai khối lập phương giống hệt nhau có cạnh $5\text{ cm}$ thành một hình hộp chữ nhật. Diện tích toàn phần của hình hộp chữ nhật mới tạo thành bằng:',
 '$250\text{ cm}^2$', '$300\text{ cm}^2$', '$275\text{ cm}^2$', '$225\text{ cm}^2$', 'A',
 'Khi ghép sát hai khối lập phương, $2$ mặt tiếp xúc bị che khuất nên hình hộp chữ nhật mới có $12 - 2 = 10$ mặt vuông cạnh $5\text{ cm}$; do đó $S_{\text{tp}} = 10 \cdot 5^2 = 250\text{ cm}^2$.', 'published'),

('g7_v45_c11_14', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'hard', 'v45_CHP_KNTT_7_11_hard_06',
 'Một thùng các-tông hình hộp chữ nhật có kích thước lòng thùng là $60\text{ cm} \times 40\text{ cm} \times 35\text{ cm}$. Có thể xếp tối đa bao nhiêu hộp quà hình lập phương cạnh $10\text{ cm}$ vào trong thùng (không cắt hộp)?',
 '$84$ hộp', '$72$ hộp', '$60$ hộp', '$78$ hộp', 'B',
 'Theo ba chiều dài, rộng, cao xếp được lần lượt $60 : 10 = 6$, $40 : 10 = 4$ và $35 : 10 = 3$ (dư $5\text{ cm}$) hộp, nên tối đa xếp được $6 \cdot 4 \cdot 3 = 72$ hộp.', 'published'),

('g7_v45_c11_15', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'hard', 'v45_CHP_KNTT_7_11_hard_07',
 'Một khối lập phương có diện tích xung quanh bằng $196\text{ cm}^2$. Thể tích của khối lập phương đó bằng:',
 '$294\text{ cm}^3$', '$216\text{ cm}^3$', '$343\text{ cm}^3$', '$512\text{ cm}^3$', 'C',
 'Ta có $S_{\text{xq}} = 4a^2 = 196 \Rightarrow a^2 = 49 \Rightarrow a = 7\text{ cm}$, nên thể tích là $V = 7^3 = 343\text{ cm}^3$.', 'published'),

('g7_v45_c11_16', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'hard', 'v45_CHP_KNTT_7_11_hard_08',
 'Một hình lăng trụ đứng tam giác có thể tích bằng $450\text{ cm}^3$. Biết mặt đáy là tam giác có một cạnh dài $10\text{ cm}$ và đường cao ứng với cạnh đó dài $6\text{ cm}$. Chiều cao của hình lăng trụ bằng:',
 '$7{,}5\text{ cm}$', '$12\text{ cm}$', '$30\text{ cm}$', '$15\text{ cm}$', 'D',
 'Diện tích đáy là $S_{\text{đáy}} = \frac{1}{2} \cdot 10 \cdot 6 = 30\text{ cm}^2$, nên chiều cao hình lăng trụ là $h = \frac{450}{30} = 15\text{ cm}$.', 'published'),

('g7_v45_c11_17', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'hard', 'v45_CHP_KNTT_7_11_hard_09',
 'Một cuốn lịch để bàn dạng hình lăng trụ đứng tam giác có mặt đáy là tam giác cân với cạnh đáy $12\text{ cm}$, hai cạnh bên đều bằng $10\text{ cm}$, đường cao ứng với cạnh đáy bằng $8\text{ cm}$ và chiều dài cuốn lịch (chiều cao lăng trụ) là $20\text{ cm}$. Diện tích toàn phần của hình lăng trụ đó bằng:',
 '$736\text{ cm}^2$', '$688\text{ cm}^2$', '$640\text{ cm}^2$', '$832\text{ cm}^2$', 'A',
 'Ta có $S_{\text{xq}} = (12 + 10 + 10) \cdot 20 = 640\text{ cm}^2$ và $S_{\text{đáy}} = \frac{1}{2} \cdot 12 \cdot 8 = 48\text{ cm}^2$, nên $S_{\text{tp}} = 640 + 2 \cdot 48 = 736\text{ cm}^2$.', 'published'),

('g7_v45_c11_18', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'hard', 'v45_CHP_KNTT_7_11_hard_10',
 'Một bể bơi hình hộp chữ nhật dài $25\text{ m}$, rộng $10\text{ m}$ và sâu $2\text{ m}$. Người ta bơm nước vào bể trống với lưu lượng $50\text{ m}^3$ mỗi giờ. Cần bơm bao lâu để mực nước trong bể đạt $80\%$ chiều sâu bể?',
 '$10$ giờ', '$8$ giờ', '$6$ giờ', '$9$ giờ', 'B',
 'Thể tích nước cần bơm là $25 \cdot 10 \cdot (2 \cdot 0{,}8) = 400\text{ m}^3$, nên thời gian bơm là $400 : 50 = 8$ giờ.', 'published'),

('g7_v45_c11_19', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'hard', 'v45_CHP_KNTT_7_11_hard_11',
 'Một khối bê tông dạng hình lăng trụ đứng có đáy là hình thang cân với hai đáy dài $4\text{ dm}$ và $10\text{ dm}$, hai cạnh bên đều dài $5\text{ dm}$, chiều cao hình thang là $4\text{ dm}$. Biết chiều cao khối lăng trụ là $12\text{ dm}$, diện tích toàn phần của khối bê tông bằng:',
 '$288\text{ dm}^2$', '$316\text{ dm}^2$', '$344\text{ dm}^2$', '$336\text{ dm}^2$', 'C',
 'Ta có $S_{\text{xq}} = (4 + 10 + 5 + 5) \cdot 12 = 288\text{ dm}^2$ và $S_{\text{đáy}} = \frac{(4 + 10) \cdot 4}{2} = 28\text{ dm}^2$, nên $S_{\text{tp}} = 288 + 2 \cdot 28 = 344\text{ dm}^2$.', 'published'),

('g7_v45_c11_20', 7, 'CRS_KNTT_7', 'CHP_KNTT_7_11', 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN', 'practice', 'hard', 'v45_CHP_KNTT_7_11_hard_12',
 'Một hình hộp chữ nhật có chiều dài tăng lên $2$ lần, chiều rộng giảm đi $2$ lần và chiều cao tăng lên $3$ lần. Khi đó, thể tích của hình hộp chữ nhật thay đổi như thế nào?',
 'Tăng lên $6$ lần', 'Tăng lên $12$ lần', 'Không thay đổi', 'Tăng lên $3$ lần', 'D',
 'Gọi ba kích thước ban đầu là $a, b, c$. Thể tích mới là $V_{\text{mới}} = (2a) \cdot \frac{b}{2} \cdot (3c) = 3abc = 3V$, tức tăng lên $3$ lần.', 'published');
