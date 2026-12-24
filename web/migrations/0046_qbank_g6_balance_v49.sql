-- v49.0 Plan 2 Stage 2.1: Toan 6 KNTT Balance (+130 published questions: 42E / 45M / 43H)

-- Plan 2 - Stage 2.1 (Part 1, v49.0): Grade 6 (Toán 6 - KNTT HK1: Chương I..V) Balance Expansion
-- Adds 64 verified SGK Toán 6 KNTT questions across CHP_KNTT_6_01..05
-- Distribution: C01 (2E/0M/5H=7), C02 (14E/0M/3H=17), C03 (4E/2M/5H=11), C04 (5E/2M/5H=12), C05 (1E/10M/6H=17)
-- Totals: 26 easy + 14 medium + 24 hard = 64 rows | Balanced correct_opt: 16 A, 16 B, 16 C, 16 D

-- ============================================================================
-- Chương I. TẬP HỢP CÁC SỐ TỰ NHIÊN (CHP_KNTT_6_01)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g6_v49_c01_01', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_01', 'Chương I. TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'easy', 'v49_g6_c01_roman_book_chapter',
 'Một cuốn sách lịch sử đánh số các chương bằng chữ số La Mã. Chương $\text{XXIV}$ là chương thứ mấy?',
 '$26$', '$14$', '$24$', '$19$', 'C',
 'Ta có $\text{XX} = 20$ và $\text{IV} = 5 - 1 = 4$, nên $\text{XXIV} = 20 + 4 = 24$.', 'published'),

('g6_v49_c01_02', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_01', 'Chương I. TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'easy', 'v49_g6_c01_set_membership_basic',
 'Cho tập hợp $M = \{3;\; 5;\; 7;\; 9;\; 11\}$. Khẳng định nào sau đây là đúng?',
 '$7 \in M$', '$4 \in M$', '$9 \notin M$', '$11 \notin M$', 'A',
 'Vì $7$ là một phần tử nằm trong tập hợp $M$ nên viết là $7 \in M$.', 'published'),

('g6_v49_c01_03', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_01', 'Chương I. TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'hard', 'v49_g6_c01_hard_power_sum_base2',
 'Cho tổng $S = 1 + 2 + 2^2 + 2^3 + \dots + 2^9$. Giá trị của $S + 1$ bằng bao nhiêu?',
 '$512$', '$1023$', '$2048$', '$1024$', 'D',
 'Nhân hai vế với $2$ ta được $2S = 2 + 2^2 + \dots + 2^{10}$, suy ra $S = 2S - S = 2^{10} - 1$. Vậy $S + 1 = 2^{10} = 1024$.', 'published'),

('g6_v49_c01_04', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_01', 'Chương I. TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'hard', 'v49_g6_c01_hard_supermarket_packs_boxes',
 'Một siêu thị đóng $217$ chai nước khoáng thành các lốc đầy, mỗi lốc $6$ chai (chai lẻ không đóng lốc), rồi xếp toàn bộ các lốc đầy vào thùng, mỗi thùng chứa $4$ lốc. Cần bao nhiêu thùng để xếp hết số lốc đầy đó?',
 '$10$ thùng', '$9$ thùng', '$8$ thùng', '$11$ thùng', 'B',
 'Vì $217 = 6 \cdot 36 + 1$ nên đóng được $36$ lốc đầy (dư $1$ chai lẻ). Số thùng cần dùng là $36 : 4 = 9$ thùng.', 'published'),

('g6_v49_c01_05', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_01', 'Chương I. TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'hard', 'v49_g6_c01_hard_compare_powers_5_3',
 'So sánh hai lũy thừa $M = 5^{20}$ và $N = 3^{30}$. Khẳng định nào sau đây đúng?',
 '$M > N$', '$M < N$', '$M = N$', '$M = 2N$', 'B',
 'Ta có $M = (5^2)^{10} = 25^{10}$ và $N = (3^3)^{10} = 27^{10}$. Vì $25 < 27$ nên $25^{10} < 27^{10}$, hay $M < N$.', 'published'),

('g6_v49_c01_06', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_01', 'Chương I. TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'hard', 'v49_g6_c01_hard_digit_left_insert4',
 'Tìm số tự nhiên có hai chữ số, biết rằng nếu viết thêm chữ số $4$ vào bên trái số đó thì được số mới lớn gấp $9$ lần số ban đầu:',
 '$45$', '$40$', '$55$', '$50$', 'D',
 'Gọi số ban đầu là $\overline{ab}$. Ta có $\overline{4ab} = 9 \cdot \overline{ab} \Rightarrow 400 + \overline{ab} = 9 \cdot \overline{ab} \Rightarrow 8 \cdot \overline{ab} = 400 \Rightarrow \overline{ab} = 50$.', 'published'),

('g6_v49_c01_07', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_01', 'Chương I. TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'hard', 'v49_g6_c01_hard_power_diff_eq',
 'Tìm số tự nhiên $x$ thỏa mãn $2^{x + 3} - 2^x = 112$:',
 '$x = 4$', '$x = 3$', '$x = 5$', '$x = 6$', 'A',
 'Đặt $2^x$ làm thừa số chung: $2^x \cdot (2^3 - 1) = 112 \Rightarrow 2^x \cdot 7 = 112 \Rightarrow 2^x = 16 = 2^4 \Rightarrow x = 4$.', 'published');

-- ============================================================================
-- Chương II. TÍNH CHIA HẾT TRONG TẬP HỢP CÁC SỐ TỰ NHIÊN (CHP_KNTT_6_02)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g6_v49_c02_01', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_02', 'Chương II. TÍNH CHIA HẾT TRONG TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'easy', 'v49_g6_c02_div2_cinema_seat',
 'Trong các số ghế xem phim sau đây, số ghế nào chia hết cho $2$?',
 '$135$', '$247$', '$428$', '$319$', 'C',
 'Số chia hết cho $2$ có chữ số tận cùng là chữ số chẵn, nên chỉ có $428$ thỏa mãn.', 'published'),

('g6_v49_c02_02', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_02', 'Chương II. TÍNH CHIA HẾT TRONG TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'easy', 'v49_g6_c02_div5_candy_bags',
 'Cô giáo muốn chia đều số kẹo vào các túi, mỗi túi $5$ chiếc mà không dư chiếc nào. Số kẹo nào sau đây thỏa mãn?',
 '$72$', '$75$', '$74$', '$78$', 'B',
 'Số chia hết cho $5$ có chữ số tận cùng là $0$ hoặc $5$, nên chỉ có $75$ thỏa mãn.', 'published'),

('g6_v49_c02_03', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_02', 'Chương II. TÍNH CHIA HẾT TRONG TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'easy', 'v49_g6_c02_div3_digit_sum',
 'Trong các số tự nhiên sau đây, số nào chia hết cho $3$?',
 '$237$', '$124$', '$341$', '$415$', 'A',
 'Tổng các chữ số của $237$ là $2 + 3 + 7 = 12$, chia hết cho $3$, nên $237$ chia hết cho $3$.', 'published'),

('g6_v49_c02_04', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_02', 'Chương II. TÍNH CHIA HẾT TRONG TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'easy', 'v49_g6_c02_div9_library_shelves',
 'Một thư viện muốn xếp đều toàn bộ sách lên $9$ kệ. Tổng số sách nào dưới đây chia hết cho $9$?',
 '$125$', '$236$', '$412$', '$378$', 'D',
 'Tổng các chữ số của $378$ là $3 + 7 + 8 = 18$, chia hết cho $9$, nên $378$ chia hết cho $9$.', 'published'),

('g6_v49_c02_05', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_02', 'Chương II. TÍNH CHIA HẾT TRONG TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'easy', 'v49_g6_c02_div2_and_5_tokens',
 'Số nào sau đây chia hết cho cả $2$ và $5$?',
 '$145$', '$234$', '$680$', '$352$', 'C',
 'Số chia hết cho cả $2$ và $5$ phải có chữ số tận cùng là $0$, do đó chọn $680$.', 'published'),

('g6_v49_c02_06', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_02', 'Chương II. TÍNH CHIA HẾT TRONG TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'easy', 'v49_g6_c02_prime_recognition',
 'Trong các số tự nhiên sau đây, số nào là số nguyên tố?',
 '$29$', '$27$', '$33$', '$39$', 'A',
 'Số $29$ chỉ có hai ước là $1$ và $29$ nên là số nguyên tố (các số $27, 33, 39$ đều chia hết cho $3$).', 'published'),

('g6_v49_c02_07', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_02', 'Chương II. TÍNH CHIA HẾT TRONG TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'easy', 'v49_g6_c02_composite_recognition',
 'Trong các số tự nhiên sau đây, số nào là hợp số?',
 '$13$', '$17$', '$23$', '$21$', 'D',
 'Vì $21 = 3 \cdot 7$ có nhiều hơn hai ước tự nhiên nên $21$ là hợp số.', 'published'),

('g6_v49_c02_08', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_02', 'Chương II. TÍNH CHIA HẾT TRONG TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'easy', 'v49_g6_c02_even_prime_number',
 'Số nguyên tố chẵn duy nhất trong tập hợp số tự nhiên là số nào?',
 '$0$', '$2$', '$4$', '$6$', 'B',
 'Số $2$ chia hết cho $2$ và chỉ có hai ước là $1$ và $2$; mọi số chẵn lớn hơn $2$ đều là hợp số.', 'published'),

('g6_v49_c02_09', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_02', 'Chương II. TÍNH CHIA HẾT TRONG TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'easy', 'v49_g6_c02_divisor_of_24',
 'Số nào sau đây là một ước của $24$?',
 '$8$', '$5$', '$7$', '$9$', 'A',
 'Vì $24 : 8 = 3$ (chia hết) nên $8$ là một ước của $24$.', 'published'),

('g6_v49_c02_10', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_02', 'Chương II. TÍNH CHIA HẾT TRONG TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'easy', 'v49_g6_c02_multiple_of_7',
 'Số nào sau đây là một bội của $7$?',
 '$32$', '$45$', '$42$', '$52$', 'C',
 'Vì $42 = 7 \cdot 6$ chia hết cho $7$ nên $42$ là một bội của $7$.', 'published'),

('g6_v49_c02_11', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_02', 'Chương II. TÍNH CHIA HẾT TRONG TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'easy', 'v49_g6_c02_prime_factorization_18',
 'Phân tích số $18$ ra thừa số nguyên tố ta được kết quả nào?',
 '$2^2 \cdot 3$', '$2 \cdot 3^2$', '$2 \cdot 9$', '$3 \cdot 6$', 'B',
 'Ta có $18 = 2 \cdot 9 = 2 \cdot 3^2$, trong đó $2$ và $3$ đều là các số nguyên tố.', 'published'),

('g6_v49_c02_12', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_02', 'Chương II. TÍNH CHIA HẾT TRONG TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'easy', 'v49_g6_c02_gcd_12_18',
 'Ước chung lớn nhất của $12$ và $18$ bằng bao nhiêu?',
 '$3$', '$9$', '$36$', '$6$', 'D',
 'Ta có $12 = 2^2 \cdot 3$ và $18 = 2 \cdot 3^2$, suy ra $\text{ƯCLN}(12, 18) = 2 \cdot 3 = 6$.', 'published'),

('g6_v49_c02_13', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_02', 'Chương II. TÍNH CHIA HẾT TRONG TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'easy', 'v49_g6_c02_lcm_6_8',
 'Bội chung nhỏ nhất của $6$ và $8$ bằng bao nhiêu?',
 '$24$', '$12$', '$16$', '$48$', 'A',
 'Ta có $6 = 2 \cdot 3$ và $8 = 2^3$, suy ra $\text{BCNN}(6, 8) = 2^3 \cdot 3 = 24$.', 'published'),

('g6_v49_c02_14', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_02', 'Chương II. TÍNH CHIA HẾT TRONG TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'easy', 'v49_g6_c02_coprime_pair_8_15',
 'Cặp số nào sau đây là hai số nguyên tố cùng nhau?',
 '$6$ và $9$', '$10$ và $14$', '$8$ và $15$', '$12$ và $18$', 'C',
 'Ta có $8 = 2^3$ và $15 = 3 \cdot 5$ nên $\text{ƯCLN}(8, 15) = 1$, vậy $8$ và $15$ nguyên tố cùng nhau.', 'published'),

('g6_v49_c02_15', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_02', 'Chương II. TÍNH CHIA HẾT TRONG TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'hard', 'v49_g6_c02_hard_charity_gift_items',
 'Một nhóm tình nguyện có $120$ quyển vở, $96$ bút bi và $72$ hộp màu muốn chia đều vào các phần quà giống nhau. Khi chia được nhiều phần quà nhất có thể, mỗi phần quà có tổng cộng bao nhiêu món đồ?',
 '$24$ món', '$15$ món', '$10$ món', '$12$ món', 'D',
 'Số phần quà nhiều nhất là $\text{ƯCLN}(120, 96, 72) = 24$. Mỗi phần quà có $5$ vở, $4$ bút và $3$ hộp màu, tổng cộng $5 + 4 + 3 = 12$ món.', 'published'),

('g6_v49_c02_16', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_02', 'Chương II. TÍNH CHIA HẾT TRONG TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'hard', 'v49_g6_c02_hard_bus_schedule_lcm',
 'Hai tuyến xe buýt xuất phát cùng lúc tại bến vào lúc $6$ giờ $00$ phút sáng. Tuyến thứ nhất cứ $18$ phút có một chuyến, tuyến thứ hai cứ $24$ phút có một chuyến. Lần gần nhất tiếp theo hai tuyến xe lại xuất phát cùng lúc là mấy giờ?',
 '$7$ giờ $00$ phút', '$7$ giờ $12$ phút', '$7$ giờ $24$ phút', '$6$ giờ $42$ phút', 'B',
 'Ta có $\text{BCNN}(18, 24) = 72$ phút $= 1$ giờ $12$ phút. Do đó hai tuyến xuất phát cùng lúc trở lại vào lúc $7$ giờ $12$ phút.', 'published'),

('g6_v49_c02_17', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_02', 'Chương II. TÍNH CHIA HẾT TRONG TẬP HỢP CÁC SỐ TỰ NHIÊN', 'practice', 'hard', 'v49_g6_c02_hard_students_rows_short1',
 'Số học sinh khối $6$ của một trường nằm trong khoảng từ $200$ đến $260$ em. Khi xếp hàng $6$, hàng $8$ hay hàng $10$ đều thiếu đúng $1$ em mới đủ hàng. Số học sinh khối $6$ của trường đó là:',
 '$241$ em', '$240$ em', '$239$ em', '$237$ em', 'C',
 'Gọi số học sinh là $x$, ta có $x + 1 \in \text{BC}(6, 8, 10)$. Vì $\text{BCNN}(6, 8, 10) = 120$ và $201 \le x + 1 \le 261$ nên $x + 1 = 240 \Rightarrow x = 239$.', 'published');

-- ============================================================================
-- Chương III. SỐ NGUYÊN (CHP_KNTT_6_03)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g6_v49_c03_01', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_03', 'Chương III. SỐ NGUYÊN', 'practice', 'easy', 'v49_g6_c03_opposite_of_neg17',
 'Số đối của số nguyên $-17$ là số nào?',
 '$17$', '$-17$', '$71$', '$0$', 'A',
 'Hai số nguyên đối nhau nằm cách đều điểm $0$ về hai phía trên trục số, nên số đối của $-17$ là $17$.', 'published'),

('g6_v49_c03_02', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_03', 'Chương III. SỐ NGUYÊN', 'practice', 'easy', 'v49_g6_c03_cold_storage_temp',
 'Nhiệt độ trong một kho lạnh đang ở mức $8^\circ\text{C}$ dưới $0^\circ\text{C}$. Số nguyên nào biểu diễn nhiệt độ này (theo đơn vị $^\circ\text{C}$)?',
 '$8$', '$-18$', '$0$', '$-8$', 'D',
 'Nhiệt độ dưới $0^\circ\text{C}$ được biểu diễn bằng số nguyên âm, nên $8^\circ\text{C}$ dưới $0^\circ\text{C}$ là $-8$.', 'published'),

('g6_v49_c03_03', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_03', 'Chương III. SỐ NGUYÊN', 'practice', 'easy', 'v49_g6_c03_smallest_integer_set',
 'Trong các số nguyên sau đây, số nào nhỏ nhất?',
 '$-5$', '$-12$', '$0$', '$-2$', 'B',
 'Trên trục số nằm ngang, điểm $-12$ nằm xa nhất về bên trái so với $-5, -2, 0$, nên $-12$ là số nhỏ nhất.', 'published'),

('g6_v49_c03_04', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_03', 'Chương III. SỐ NGUYÊN', 'practice', 'easy', 'v49_g6_c03_add_neg9_neg6',
 'Kết quả của phép tính $(-9) + (-6)$ bằng bao nhiêu?',
 '$15$', '$-3$', '$-15$', '$3$', 'C',
 'Cộng hai số nguyên âm: $(-9) + (-6) = -(9 + 6) = -15$.', 'published'),

('g6_v49_c03_05', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_03', 'Chương III. SỐ NGUYÊN', 'practice', 'medium', 'v49_g6_c03_med_elevator_basement',
 'Một tòa nhà đánh số tầng hầm bằng số nguyên âm. Anh Minh đi thang máy từ tầng hầm $-3$ lên $11$ tầng, rồi lại đi xuống $5$ tầng để gặp khách hàng. Cuối cùng anh Minh đang ở tầng mấy?',
 'Tầng $3$', 'Tầng $4$', 'Tầng $8$', 'Tầng $-3$', 'A',
 'Vị trí cuối cùng của anh Minh là $(-3) + 11 - 5 = 8 - 5 = 3$, tức là tầng $3$.', 'published'),

('g6_v49_c03_06', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_03', 'Chương III. SỐ NGUYÊN', 'practice', 'medium', 'v49_g6_c03_med_football_goal_diff',
 'Sau $5$ vòng đấu bóng đá, đội A ghi được $7$ bàn thắng và thủng lưới $11$ bàn; đội B ghi được $6$ bàn thắng và thủng lưới $9$ bàn. Hiệu số bàn thắng – bại của đội A và đội B lần lượt là:',
 '$4$ và $3$', '$-3$ và $-4$', '$-4$ và $3$', '$-4$ và $-3$', 'D',
 'Hiệu số bàn thắng – bại của đội A là $7 - 11 = -4$; của đội B là $6 - 9 = -3$.', 'published'),

('g6_v49_c03_07', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_03', 'Chương III. SỐ NGUYÊN', 'practice', 'hard', 'v49_g6_c03_hard_distributive_neg25',
 'Giá trị của biểu thức $P = (-25) \cdot 47 + (-25) \cdot 53 - (-500)$ bằng bao nhiêu?',
 '$-3000$', '$-2000$', '$2000$', '$-2500$', 'B',
 'Ta có $P = (-25) \cdot (47 + 53) + 500 = (-25) \cdot 100 + 500 = -2500 + 500 = -2000$.', 'published'),

('g6_v49_c03_08', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_03', 'Chương III. SỐ NGUYÊN', 'practice', 'hard', 'v49_g6_c03_hard_quiz_penalty_score',
 'Trong một bài thi trắc nghiệm gồm $20$ câu, mỗi câu đúng được cộng $5$ điểm, mỗi câu sai bị trừ $2$ điểm, câu bỏ trống được $0$ điểm. Bạn An làm đúng $13$ câu, sai $5$ câu và bỏ trống số câu còn lại. Tổng điểm bạn An đạt được là:',
 '$75$ điểm', '$51$ điểm', '$55$ điểm', '$60$ điểm', 'C',
 'Tổng số điểm của An là $13 \cdot 5 + 5 \cdot (-2) + 2 \cdot 0 = 65 - 10 = 55$ điểm.', 'published'),

('g6_v49_c03_09', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_03', 'Chương III. SỐ NGUYÊN', 'practice', 'hard', 'v49_g6_c03_hard_submarine_depth',
 'Một tàu ngầm đang ở độ sâu $180\text{ m}$ dưới mực nước biển (biểu diễn bởi $-180\text{ m}$). Tàu nổi lên $65\text{ m}$, sau đó lại lặn xuống thêm $95\text{ m}$. Vị trí cuối cùng của tàu ngầm so với mực nước biển là:',
 '$-210\text{ m}$', '$-150\text{ m}$', '$-240\text{ m}$', '$-110\text{ m}$', 'A',
 'Vị trí cuối cùng của tàu ngầm là $(-180) + 65 - 95 = -115 - 95 = -210\text{ m}$.', 'published'),

('g6_v49_c03_10', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_03', 'Chương III. SỐ NGUYÊN', 'practice', 'hard', 'v49_g6_c03_hard_integer_divisors_x_minus2',
 'Có tất cả bao nhiêu số nguyên $x$ thỏa mãn $(x - 2)$ là ước của $6$?',
 '$4$', '$6$', '$10$', '$8$', 'D',
 'Các ước nguyên của $6$ là $\{-6;\; -3;\; -2;\; -1;\; 1;\; 2;\; 3;\; 6\}$, gồm $8$ ước. Mỗi ước cho một giá trị nguyên $x$ tương ứng nên có $8$ số.', 'published'),

('g6_v49_c03_11', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_03', 'Chương III. SỐ NGUYÊN', 'practice', 'hard', 'v49_g6_c03_hard_archimedes_age',
 'Nhà toán học Archimedes sinh năm $287$ trước Công nguyên (biểu diễn là $-287$) và mất năm $212$ trước Công nguyên (biểu diễn là $-212$). Hỏi ông sống được bao nhiêu tuổi?',
 '$65$ tuổi', '$75$ tuổi', '$85$ tuổi', '$74$ tuổi', 'B',
 'Tuổi thọ của ông là $(-212) - (-287) = -212 + 287 = 75$ tuổi.', 'published');

-- ============================================================================
-- Chương IV. MỘT SỐ HÌNH PHẲNG TRONG THỰC TIỄN (CHP_KNTT_6_04)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g6_v49_c04_01', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_04', 'Chương IV. MỘT SỐ HÌNH PHẲNG TRONG THỰC TIỄN', 'practice', 'easy', 'v49_g6_c04_eq_triangle_sign_perim',
 'Một biển báo giao thông hình tam giác đều có độ dài mỗi cạnh bằng $60\text{ cm}$. Chu vi của biển báo đó là:',
 '$120\text{ cm}$', '$240\text{ cm}$', '$180\text{ cm}$', '$360\text{ cm}$', 'C',
 'Chu vi hình tam giác đều cạnh $60\text{ cm}$ là $3 \cdot 60 = 180\text{ cm}$.', 'published'),

('g6_v49_c04_02', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_04', 'Chương IV. MỘT SỐ HÌNH PHẲNG TRONG THỰC TIỄN', 'practice', 'easy', 'v49_g6_c04_square_tile_area',
 'Một viên gạch lát nền hình vuông có cạnh dài $40\text{ cm}$. Diện tích bề mặt viên gạch đó là:',
 '$1600\text{ cm}^2$', '$160\text{ cm}^2$', '$800\text{ cm}^2$', '$400\text{ cm}^2$', 'A',
 'Diện tích hình vuông cạnh $40\text{ cm}$ là $40 \cdot 40 = 1600\text{ cm}^2$.', 'published'),

('g6_v49_c04_03', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_04', 'Chương IV. MỘT SỐ HÌNH PHẲNG TRONG THỰC TIỄN', 'practice', 'easy', 'v49_g6_c04_rhombus_diagonals_perp',
 'Khẳng định nào sau đây là đúng về hai đường chéo của hình thoi?',
 'Hai đường chéo luôn bằng nhau', 'Hai đường chéo song song với nhau', 'Hai đường chéo không cắt nhau', 'Hai đường chéo vuông góc với nhau', 'D',
 'Trong hình thoi, hai đường chéo luôn vuông góc với nhau và cắt nhau tại trung điểm của mỗi đường.', 'published'),

('g6_v49_c04_04', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_04', 'Chương IV. MỘT SỐ HÌNH PHẲNG TRONG THỰC TIỄN', 'practice', 'easy', 'v49_g6_c04_regular_hexagon_sides',
 'Hình lục giác đều có bao nhiêu cạnh bằng nhau?',
 '$4$', '$6$', '$5$', '$8$', 'B',
 'Hình lục giác đều có $6$ cạnh bằng nhau và $6$ góc bằng nhau.', 'published'),

('g6_v49_c04_05', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_04', 'Chương IV. MỘT SỐ HÌNH PHẲNG TRONG THỰC TIỄN', 'practice', 'easy', 'v49_g6_c04_parallelogram_cardboard_area',
 'Một tấm bìa hình bình hành có độ dài một cạnh đáy là $12\text{ cm}$ và chiều cao tương ứng là $7\text{ cm}$. Diện tích tấm bìa đó bằng:',
 '$38\text{ cm}^2$', '$42\text{ cm}^2$', '$84\text{ cm}^2$', '$19\text{ cm}^2$', 'C',
 'Diện tích hình bình hành là $S = 12 \cdot 7 = 84\text{ cm}^2$.', 'published'),

('g6_v49_c04_06', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_04', 'Chương IV. MỘT SỐ HÌNH PHẲNG TRONG THỰC TIỄN', 'practice', 'medium', 'v49_g6_c04_med_trapezoid_garden_area',
 'Một mảnh vườn hình thang cân có hai đáy dài $14\text{ m}$ và $22\text{ m}$, chiều cao bằng $10\text{ m}$. Diện tích của mảnh vườn đó là:',
 '$180\text{ m}^2$', '$360\text{ m}^2$', '$154\text{ m}^2$', '$220\text{ m}^2$', 'A',
 'Diện tích hình thang là $S = (14 + 22) \cdot 10 : 2 = 36 \cdot 5 = 180\text{ m}^2$.', 'published'),

('g6_v49_c04_07', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_04', 'Chương IV. MỘT SỐ HÌNH PHẲNG TRONG THỰC TIỄN', 'practice', 'medium', 'v49_g6_c04_med_rhombus_kite_area',
 'Một con diều hình thoi có độ dài hai đường chéo là $48\text{ cm}$ và $30\text{ cm}$. Diện tích mặt diều là:',
 '$1440\text{ cm}^2$', '$156\text{ cm}^2$', '$360\text{ cm}^2$', '$720\text{ cm}^2$', 'D',
 'Diện tích hình thoi bằng nửa tích hai đường chéo: $S = 48 \cdot 30 : 2 = 720\text{ cm}^2$.', 'published'),

('g6_v49_c04_08', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_04', 'Chương IV. MỘT SỐ HÌNH PHẲNG TRONG THỰC TIỄN', 'practice', 'hard', 'v49_g6_c04_hard_garden_cross_walkway',
 'Một khu vườn hình chữ nhật dài $24\text{ m}$, rộng $16\text{ m}$. Người ta làm hai lối đi cắt ngang vuông góc nhau qua vườn (một lối song song chiều dài, một lối song song chiều rộng), mỗi lối rộng $2\text{ m}$. Diện tích phần đất còn lại để trồng hoa là:',
 '$304\text{ m}^2$', '$308\text{ m}^2$', '$320\text{ m}^2$', '$336\text{ m}^2$', 'B',
 'Diện tích hai lối đi là $24 \cdot 2 + 16 \cdot 2 - 2 \cdot 2 = 76\text{ m}^2$. Phần trồng hoa có diện tích $24 \cdot 16 - 76 = 384 - 76 = 308\text{ m}^2$.', 'published'),

('g6_v49_c04_09', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_04', 'Chương IV. MỘT SỐ HÌNH PHẲNG TRONG THỰC TIỄN', 'practice', 'hard', 'v49_g6_c04_hard_fence_cost_with_gate',
 'Bác Hùng rào lưới xung quanh mảnh đất hình chữ nhật dài $18\text{ m}$, rộng $12\text{ m}$ và chừa lại một lối ra vào rộng $3\text{ m}$ không rào. Biết mỗi mét lưới giá $45\,000$ đồng, tổng số tiền mua lưới rào là:',
 '$2\,700\,000$ đồng', '$2\,430\,000$ đồng', '$2\,565\,000$ đồng', '$2\,610\,000$ đồng', 'C',
 'Độ dài lưới cần mua là $2 \cdot (18 + 12) - 3 = 57\text{ m}$. Tổng số tiền là $57 \cdot 45\,000 = 2\,565\,000$ đồng.', 'published'),

('g6_v49_c04_10', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_04', 'Chương IV. MỘT SỐ HÌNH PHẲNG TRONG THỰC TIỄN', 'practice', 'hard', 'v49_g6_c04_hard_yard_square_tiles',
 'Sân nhà cô Lan hình chữ nhật dài $9\text{ m}$, rộng $6\text{ m}$. Cô lát kín sân bằng các viên gạch hình vuông cạnh $30\text{ cm}$ (coi mạch vữa không đáng kể). Cần tất cả bao nhiêu viên gạch?',
 '$600$ viên', '$60$ viên', '$1800$ viên', '$300$ viên', 'A',
 'Đổi $9\text{ m} = 900\text{ cm}$ và $6\text{ m} = 600\text{ cm}$. Số viên gạch cần dùng là $(900 : 30) \cdot (600 : 30) = 30 \cdot 20 = 600$ viên.', 'published'),

('g6_v49_c04_11', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_04', 'Chương IV. MỘT SỐ HÌNH PHẲNG TRONG THỰC TIỄN', 'practice', 'hard', 'v49_g6_c04_hard_hexagon_six_triangles',
 'Một hình lục giác đều được ghép từ $6$ tam giác đều bằng nhau. Biết chu vi hình lục giác đều là $48\text{ cm}$ và chiều cao đo được của mỗi tam giác đều là $7\text{ cm}$. Diện tích hình lục giác đều đó là:',
 '$336\text{ cm}^2$', '$112\text{ cm}^2$', '$196\text{ cm}^2$', '$168\text{ cm}^2$', 'D',
 'Độ dài mỗi cạnh là $48 : 6 = 8\text{ cm}$. Diện tích mỗi tam giác là $8 \cdot 7 : 2 = 28\text{ cm}^2$, nên diện tích lục giác đều là $6 \cdot 28 = 168\text{ cm}^2$.', 'published'),

('g6_v49_c04_12', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_04', 'Chương IV. MỘT SỐ HÌNH PHẲNG TRONG THỰC TIỄN', 'practice', 'hard', 'v49_g6_c04_hard_trapezoid_find_long_base',
 'Một thửa ruộng hình thang cân có diện tích $210\text{ m}^2$, chiều cao $12\text{ m}$ và đáy bé dài $14\text{ m}$. Độ dài đáy lớn của thửa ruộng đó là:',
 '$18\text{ m}$', '$21\text{ m}$', '$28\text{ m}$', '$24\text{ m}$', 'B',
 'Tổng độ dài hai đáy là $2 \cdot 210 : 12 = 35\text{ m}$. Suy ra độ dài đáy lớn là $35 - 14 = 21\text{ m}$.', 'published');

-- ============================================================================
-- Chương V. TÍNH ĐỐI XỨNG CỦA HÌNH PHẲNG TRONG TỰ NHIÊN (CHP_KNTT_6_05)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g6_v49_c05_01', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_05', 'Chương V. TÍNH ĐỐI XỨNG CỦA HÌNH PHẲNG TRONG TỰ NHIÊN', 'practice', 'easy', 'v49_g6_c05_easy_square_axes_count',
 'Hình vuông có tất cả bao nhiêu trục đối xứng?',
 '$1$', '$2$', '$4$', '$3$', 'C',
 'Hình vuông có $4$ trục đối xứng gồm $2$ đường thẳng đi qua trung điểm hai cạnh đối và $2$ đường chéo.', 'published'),

('g6_v49_c05_02', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_05', 'Chương V. TÍNH ĐỐI XỨNG CỦA HÌNH PHẲNG TRONG TỰ NHIÊN', 'practice', 'medium', 'v49_g6_c05_med_rect_board_non_axis',
 'Một tấm bảng hình chữ nhật dài $120\text{ cm}$, rộng $80\text{ cm}$. Đường nào sau đây không phải là trục đối xứng của tấm bảng?',
 'Đường chéo nối hai đỉnh đối diện', 'Đường thẳng qua trung điểm hai cạnh dài', 'Đường thẳng qua trung điểm hai cạnh rộng', 'Đường chia bảng thành hai hình chữ nhật $60\text{ cm} \times 80\text{ cm}$', 'A',
 'Hình chữ nhật có hai cạnh kề khác nhau nên khi gấp theo đường chéo, hai nửa không chồng khít lên nhau.', 'published'),

('g6_v49_c05_03', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_05', 'Chương V. TÍNH ĐỐI XỨNG CỦA HÌNH PHẲNG TRONG TỰ NHIÊN', 'practice', 'medium', 'v49_g6_c05_med_letter_both_symmetries',
 'Trong các chữ cái in hoa chuẩn sau đây, chữ cái nào có cả trục đối xứng và tâm đối xứng?',
 'Chữ $\text{A}$', 'Chữ $\text{N}$', 'Chữ $\text{M}$', 'Chữ $\text{H}$', 'D',
 'Chữ $\text{H}$ có $2$ trục đối xứng (ngang và dọc) đồng thời có $1$ tâm đối xứng ở chính giữa thanh ngang.', 'published'),

('g6_v49_c05_04', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_05', 'Chương V. TÍNH ĐỐI XỨNG CỦA HÌNH PHẲNG TRONG TỰ NHIÊN', 'practice', 'medium', 'v49_g6_c05_med_letter_center_only',
 'Trong các chữ cái in hoa chuẩn sau đây, chữ cái nào có tâm đối xứng nhưng không có trục đối xứng?',
 'Chữ $\text{O}$', 'Chữ $\text{Z}$', 'Chữ $\text{X}$', 'Chữ $\text{T}$', 'B',
 'Chữ $\text{Z}$ quay $180^\circ$ quanh điểm chính giữa thì trùng khít chính nó (có tâm đối xứng) nhưng không có trục đối xứng.', 'published'),

('g6_v49_c05_05', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_05', 'Chương V. TÍNH ĐỐI XỨNG CỦA HÌNH PHẲNG TRONG TỰ NHIÊN', 'practice', 'medium', 'v49_g6_c05_med_no_entry_sign_axes',
 'Biển báo giao thông "Cấm đi ngược chiều" có dạng hình tròn đỏ với một dải chữ nhật trắng nằm ngang chính giữa. Biển báo này có bao nhiêu trục đối xứng?',
 '$0$', '$1$', '$2$', '$4$', 'C',
 'Biển báo có $2$ trục đối xứng: một trục nằm ngang dọc theo dải trắng và một trục thẳng đứng đi qua tâm hình tròn.', 'published'),

('g6_v49_c05_06', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_05', 'Chương V. TÍNH ĐỐI XỨNG CỦA HÌNH PHẲNG TRONG TỰ NHIÊN', 'practice', 'medium', 'v49_g6_c05_med_parallelogram_sym_prop',
 'Xét một hình bình hành có hai cạnh kề khác nhau và các góc không vuông. Khẳng định nào sau đây là đúng?',
 'Có tâm đối xứng nhưng không có trục đối xứng', 'Có trục đối xứng nhưng không có tâm đối xứng', 'Có cả trục đối xứng và tâm đối xứng', 'Không có trục đối xứng và không có tâm đối xứng', 'A',
 'Hình bình hành luôn có tâm đối xứng là giao điểm hai đường chéo, nhưng hình bình hành thường không có trục đối xứng.', 'published'),

('g6_v49_c05_07', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_05', 'Chương V. TÍNH ĐỐI XỨNG CỦA HÌNH PHẲNG TRONG TỰ NHIÊN', 'practice', 'medium', 'v49_g6_c05_med_isosceles_trapezoid_sym',
 'Xét một hình thang cân có độ dài hai đáy khác nhau. Khẳng định nào sau đây là đúng?',
 'Có $2$ trục đối xứng và $1$ tâm đối xứng', 'Không có trục đối xứng nhưng có $1$ tâm đối xứng', 'Có $1$ trục đối xứng và $1$ tâm đối xứng', 'Có $1$ trục đối xứng và không có tâm đối xứng', 'D',
 'Hình thang cân có đúng $1$ trục đối xứng là đường thẳng đi qua trung điểm hai đáy và không có tâm đối xứng.', 'published'),

('g6_v49_c05_08', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_05', 'Chương V. TÍNH ĐỐI XỨNG CỦA HÌNH PHẲNG TRONG TỰ NHIÊN', 'practice', 'medium', 'v49_g6_c05_med_eq_triangle_symmetry',
 'Hình tam giác đều có tính chất đối xứng nào sau đây?',
 'Có $3$ trục đối xứng và $1$ tâm đối xứng', 'Có $3$ trục đối xứng và không có tâm đối xứng', 'Có $1$ trục đối xứng và không có tâm đối xứng', 'Có $6$ trục đối xứng và $1$ tâm đối xứng', 'B',
 'Tam giác đều có $3$ trục đối xứng đi qua mỗi đỉnh và trung điểm cạnh đối diện, nhưng không có tâm đối xứng.', 'published'),

('g6_v49_c05_09', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_05', 'Chương V. TÍNH ĐỐI XỨNG CỦA HÌNH PHẲNG TRONG TỰ NHIÊN', 'practice', 'medium', 'v49_g6_c05_med_hexagon_tile_axes',
 'Một viên gạch lát sân một màu có dạng hình lục giác đều. Viên gạch này có tất cả bao nhiêu trục đối xứng?',
 '$2$', '$3$', '$6$', '$4$', 'C',
 'Hình lục giác đều có $6$ trục đối xứng: $3$ đường chéo chính nối hai đỉnh đối diện và $3$ đường thẳng qua trung điểm hai cạnh đối diện.', 'published'),

('g6_v49_c05_10', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_05', 'Chương V. TÍNH ĐỐI XỨNG CỦA HÌNH PHẲNG TRONG TỰ NHIÊN', 'practice', 'medium', 'v49_g6_c05_med_pinwheel_4blades_sym',
 'Một chiếc chong chóng $4$ cánh giống hệt nhau quay cùng một chiều quanh chốt tâm. Hình phẳng của chiếc chong chóng này có tính chất đối xứng nào?',
 'Có tâm đối xứng nhưng không có trục đối xứng', 'Có $4$ trục đối xứng và $1$ tâm đối xứng', 'Có $2$ trục đối xứng và không có tâm đối xứng', 'Không có trục đối xứng và không có tâm đối xứng', 'A',
 'Khi quay $180^\circ$ quanh chốt tâm, chong chóng $4$ cánh trùng khít chính nó nên có tâm đối xứng, nhưng do các cánh xoay một chiều nên không có trục đối xứng.', 'published'),

('g6_v49_c05_11', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_05', 'Chương V. TÍNH ĐỐI XỨNG CỦA HÌNH PHẲNG TRONG TỰ NHIÊN', 'practice', 'medium', 'v49_g6_c05_med_rhombus_axes_and_center',
 'Hình thoi (không phải hình vuông) có bao nhiêu trục đối xứng và có tâm đối xứng hay không?',
 'Có $4$ trục đối xứng và có tâm đối xứng', 'Có $2$ trục đối xứng và không có tâm đối xứng', 'Có $1$ trục đối xứng và có tâm đối xứng', 'Có $2$ trục đối xứng và có tâm đối xứng', 'D',
 'Hình thoi có $2$ trục đối xứng là hai đường chéo và có $1$ tâm đối xứng là giao điểm của hai đường chéo đó.', 'published'),

('g6_v49_c05_12', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_05', 'Chương V. TÍNH ĐỐI XỨNG CỦA HÌNH PHẲNG TRONG TỰ NHIÊN', 'practice', 'hard', 'v49_g6_c05_hard_paper_fold_twice_punch',
 'Bạn Lan gấp đôi một tờ giấy hình vuông theo trục đứng, rồi lại gấp đôi tiếp theo trục ngang thành một hình vuông nhỏ gồm $4$ lớp giấy. Sau đó bạn bấm đúng $1$ lỗ tròn nằm gọn ở giữa hình vuông nhỏ (không chạm mép gấp). Khi mở phẳng hoàn toàn tờ giấy ban đầu ra, trên tờ giấy có bao nhiêu lỗ tròn?',
 '$2$ lỗ', '$4$ lỗ', '$1$ lỗ', '$8$ lỗ', 'B',
 'Mỗi lần gấp đôi làm số lớp giấy tăng gấp đôi nên $2$ lần gấp tạo ra $2 \cdot 2 = 4$ lớp; bấm $1$ lỗ không chạm mép sẽ tạo thành $4$ lỗ tròn đối xứng nhau.', 'published'),

('g6_v49_c05_13', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_05', 'Chương V. TÍNH ĐỐI XỨNG CỦA HÌNH PHẲNG TRONG TỰ NHIÊN', 'practice', 'hard', 'v49_g6_c05_hard_word_horizontal_axis',
 'Với kiểu chữ in hoa chuẩn đối xứng viết theo hàng ngang, cụm chữ cái nào sau đây có trục đối xứng nằm ngang?',
 '$\text{TOAN}$', '$\text{MAT}$', '$\text{CODE}$', '$\text{HINH}$', 'C',
 'Cả bốn chữ cái $\text{C}, \text{O}, \text{D}, \text{E}$ đều có cùng một trục đối xứng nằm ngang nên cả cụm từ $\text{CODE}$ có trục đối xứng nằm ngang.', 'published'),

('g6_v49_c05_14', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_05', 'Chương V. TÍNH ĐỐI XỨNG CỦA HÌNH PHẲNG TRONG TỰ NHIÊN', 'practice', 'hard', 'v49_g6_c05_hard_segment_center_sym_len',
 'Cho đoạn thẳng $AB$ dài $14\text{ cm}$ có tâm đối xứng là điểm $O$. Lấy điểm $M$ thuộc đoạn thẳng $AB$ sao cho $AM = 5\text{ cm}$, gọi $M''$ là điểm đối xứng với $M$ qua tâm $O$. Độ dài đoạn thẳng $MM''$ bằng:',
 '$4\text{ cm}$', '$2\text{ cm}$', '$10\text{ cm}$', '$9\text{ cm}$', 'A',
 'Vì $O$ là trung điểm $AB$ nên $OA = 14 : 2 = 7\text{ cm}$, suy ra $OM = 7 - 5 = 2\text{ cm}$. Do $M''$ đối xứng $M$ qua $O$ nên $MM'' = 2 \cdot OM = 4\text{ cm}$.', 'published'),

('g6_v49_c05_15', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_05', 'Chương V. TÍNH ĐỐI XỨNG CỦA HÌNH PHẲNG TRONG TỰ NHIÊN', 'practice', 'hard', 'v49_g6_c05_hard_grid_3x3_center_sym',
 'Trên bảng lưới ô vuông $3 \times 3$, người ta đã tô màu $3$ ô: ô góc trên bên trái, ô giữa của hàng trên và ô chính giữa bảng. Để hình tô màu nhận ô chính giữa bảng làm tâm đối xứng, cần tô thêm ít nhất bao nhiêu ô vuông nữa?',
 '$1$ ô', '$3$ ô', '$4$ ô', '$2$ ô', 'D',
 'Qua tâm là ô chính giữa, ô góc trên bên trái đối xứng với ô góc dưới bên phải và ô giữa hàng trên đối xứng với ô giữa hàng dưới, nên cần tô thêm ít nhất $2$ ô.', 'published'),

('g6_v49_c05_16', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_05', 'Chương V. TÍNH ĐỐI XỨNG CỦA HÌNH PHẲNG TRONG TỰ NHIÊN', 'practice', 'hard', 'v49_g6_c05_hard_count_dual_symmetry',
 'Trong $5$ hình phẳng sau: (1) Hình vuông, (2) Hình chữ nhật, (3) Tam giác đều, (4) Hình thoi, (5) Hình thang cân (hai đáy khác nhau), có bao nhiêu hình có cả trục đối xứng và tâm đối xứng?',
 '$2$ hình', '$3$ hình', '$4$ hình', '$5$ hình', 'B',
 'Các hình có cả trục đối xứng và tâm đối xứng là hình vuông, hình chữ nhật và hình thoi (gồm $3$ hình); tam giác đều và hình thang cân không có tâm đối xứng.', 'published'),

('g6_v49_c05_17', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_05', 'Chương V. TÍNH ĐỐI XỨNG CỦA HÌNH PHẲNG TRONG TỰ NHIÊN', 'practice', 'hard', 'v49_g6_c05_hard_clock_mirror_reflection',
 'Một chiếc đồng hồ kim không ghi số (chỉ có $12$ vạch chia giờ đều nhau) đang chỉ đúng $3$ giờ $00$ phút. Khi nhìn ảnh đồng hồ qua gương phẳng đặt thẳng đứng bên cạnh (đối xứng qua trục dọc nối vạch $12$ và vạch $6$), đồng hồ trong gương chỉ mấy giờ?',
 '$3$ giờ $00$ phút', '$6$ giờ $00$ phút', '$9$ giờ $00$ phút', '$12$ giờ $15$ phút', 'C',
 'Qua trục đối xứng dọc $12\text{--}6$, kim phút ở vạch $12$ giữ nguyên ($00$ phút), còn kim giờ ở vạch $3$ đối xứng sang vạch $9$, nên trong gương là $9$ giờ $00$ phút.', 'published');

-- Plan 2 - Stage 2.1 (Part 2, v49): Grade 6 (Toán 6 - KNTT HK2: Chương VI..IX) Balance Expansion
-- Adds EXACTLY 66 verified SGK Toán 6 KNTT questions across CHP_KNTT_6_07..10
-- Distribution: CHP_KNTT_6_07 (0/0/10=10), CHP_KNTT_6_08 (14/9/3=26), CHP_KNTT_6_09 (2/9/0=11), CHP_KNTT_6_10 (0/13/6=19)
-- Total: 16 easy + 31 medium + 19 hard = 66 rows
-- Balanced correct_opt: 17 A, 17 B, 16 C, 16 D

-- ============================================================================
-- Chương VI. PHÂN SỐ (CHP_KNTT_6_07)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g6_v49_c07_01', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_07', 'Chương VI. PHÂN SỐ', 'practice', 'hard', 'v49_c07_hard_library_books_reverse',
 'Một tủ sách thiếu nhi có một số quyển truyện. Tuần thứ nhất học sinh mượn $\frac{1}{3}$ số truyện, tuần thứ hai mượn tiếp $\frac{3}{4}$ số truyện còn lại thì trong tủ còn $45$ quyển. Tổng số truyện ban đầu trong tủ là:',
 '$270$ quyển', '$180$ quyển', '$360$ quyển', '$225$ quyển', 'A',
 'Tuần hai mượn $\frac{3}{4} \cdot \left(1 - \frac{1}{3}\right) = \frac{1}{2}$ tổng số truyện. Số truyện còn lại chiếm $1 - \frac{1}{3} - \frac{1}{2} = \frac{1}{6}$, nên ban đầu có $45 : \frac{1}{6} = 270$ quyển.', 'published'),

('g6_v49_c07_02', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_07', 'Chương VI. PHÂN SỐ', 'practice', 'hard', 'v49_c07_hard_telescoping_step3',
 'Tính giá trị của tổng $A = \frac{3}{1 \cdot 4} + \frac{3}{4 \cdot 7} + \frac{3}{7 \cdot 10} + \dots + \frac{3}{28 \cdot 31}$:',
 '$\frac{29}{31}$', '$\frac{30}{31}$', '$\frac{10}{31}$', '$\frac{31}{30}$', 'B',
 'Tách $\frac{3}{k(k+3)} = \frac{1}{k} - \frac{1}{k+3}$, ta được $A = \left(1 - \frac{1}{4}\right) + \left(\frac{1}{4} - \frac{1}{7}\right) + \dots + \left(\frac{1}{28} - \frac{1}{31}\right) = 1 - \frac{1}{31} = \frac{30}{31}$.', 'published'),

('g6_v49_c07_03', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_07', 'Chương VI. PHÂN SỐ', 'practice', 'hard', 'v49_c07_hard_integer_fraction_2n1',
 'Có bao nhiêu số nguyên $n$ để phân số $M = \frac{4n + 7}{2n + 1}$ nhận giá trị là một số nguyên?',
 '$2$', '$3$', '$4$', '$6$', 'C',
 'Ta có $M = \frac{2(2n + 1) + 5}{2n + 1} = 2 + \frac{5}{2n + 1}$. Để $M \in \mathbb{Z}$ thì $2n + 1 \in \{-5;\; -1;\; 1;\; 5\} \Rightarrow n \in \{-3;\; -1;\; 0;\; 2\}$, có $4$ giá trị.', 'published'),

('g6_v49_c07_04', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_07', 'Chương VI. PHÂN SỐ', 'practice', 'hard', 'v49_c07_hard_work_rate_partial',
 'Để lát gạch một sân trường, làm riêng thì đội $A$ xong trong $8$ giờ, đội $B$ xong trong $12$ giờ. Hai đội cùng làm trong $3$ giờ thì đội $A$ nghỉ, đội $B$ làm nốt phần còn lại. Thời gian đội $B$ làm một mình để xong việc là:',
 '$3$ giờ', '$5$ giờ', '$3\frac{1}{2}$ giờ', '$4\frac{1}{2}$ giờ', 'D',
 'Trong $3$ giờ hai đội làm được $3 \cdot \left(\frac{1}{8} + \frac{1}{12}\right) = \frac{5}{8}$ công việc, còn lại $\frac{3}{8}$ công việc. Đội $B$ làm nốt trong $\frac{3}{8} : \frac{1}{12} = \frac{9}{2} = 4\frac{1}{2}$ giờ.', 'published'),

('g6_v49_c07_05', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_07', 'Chương VI. PHÂN SỐ', 'practice', 'hard', 'v49_c07_hard_compare_complement_one',
 'Cho hai phân số $P = \frac{2024}{2025}$ và $Q = \frac{2025}{2026}$. Khẳng định nào sau đây đúng?',
 '$P < Q$', '$P > Q$', '$P = Q$', '$P + Q = 2$', 'A',
 'Xét phần bù đến $1$: $1 - P = \frac{1}{2025}$ và $1 - Q = \frac{1}{2026}$. Vì $\frac{1}{2025} > \frac{1}{2026}$ nên $P < Q$.', 'published'),

('g6_v49_c07_06', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_07', 'Chương VI. PHÂN SỐ', 'practice', 'hard', 'v49_c07_hard_telescoping_product_plus',
 'Tính giá trị của tích $B = \left(1 + \frac{1}{2}\right) \cdot \left(1 + \frac{1}{3}\right) \cdot \left(1 + \frac{1}{4}\right) \cdot \dots \cdot \left(1 + \frac{1}{15}\right)$:',
 '$\frac{15}{2}$', '$8$', '$16$', '$7\frac{1}{2}$', 'B',
 'Viết gọn từng thừa số: $B = \frac{3}{2} \cdot \frac{4}{3} \cdot \frac{5}{4} \cdot \dots \cdot \frac{16}{15} = \frac{16}{2} = 8$.', 'published'),

('g6_v49_c07_07', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_07', 'Chương VI. PHÂN SỐ', 'practice', 'hard', 'v49_c07_hard_rice_shop_diff',
 'Một cửa hàng lương thực buổi sáng bán được $\frac{2}{7}$ tổng số bao gạo, buổi chiều bán nhiều hơn buổi sáng $12$ bao nên số gạo bán buổi chiều bằng $\frac{3}{7}$ tổng số bao gạo. Số bao gạo cửa hàng còn lại sau cả ngày là:',
 '$84$ bao', '$60$ bao', '$24$ bao', '$36$ bao', 'C',
 'Hiệu số gạo bán hai buổi ứng với $\frac{3}{7} - \frac{2}{7} = \frac{1}{7}$ tổng số bao, nên ban đầu có $12 : \frac{1}{7} = 84$ bao. Số bao còn lại là $84 \cdot \left(1 - \frac{5}{7}\right) = 24$ bao.', 'published'),

('g6_v49_c07_08', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_07', 'Chương VI. PHÂN SỐ', 'practice', 'hard', 'v49_c07_hard_solve_x_mixed_div',
 'Tìm $x$ biết $2\frac{1}{3} - \frac{5}{6} : \left(x + \frac{1}{4}\right) = 1\frac{1}{2}$:',
 '$x = \frac{5}{4}$', '$x = \frac{1}{2}$', '$x = 1$', '$x = \frac{3}{4}$', 'D',
 'Ta có $\frac{5}{6} : \left(x + \frac{1}{4}\right) = \frac{7}{3} - \frac{3}{2} = \frac{5}{6} \Rightarrow x + \frac{1}{4} = 1 \Rightarrow x = \frac{3}{4}$.', 'published'),

('g6_v49_c07_09', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_07', 'Chương VI. PHÂN SỐ', 'practice', 'hard', 'v49_c07_hard_class_fund_fractions',
 'Ba tổ của lớp 6A góp quỹ mua quà tặng bạn. Tổ 1 góp $\frac{1}{4}$ tổng số tiền, Tổ 2 góp bằng $\frac{4}{5}$ số tiền của Tổ 1, Tổ 3 góp $110\,000$ đồng thì vừa đủ. Tổng số tiền cả lớp đã góp là:',
 '$200\,000$ đồng', '$220\,000$ đồng', '$240\,000$ đồng', '$180\,000$ đồng', 'A',
 'Tổ 2 góp $\frac{4}{5} \cdot \frac{1}{4} = \frac{1}{5}$ tổng số tiền. Tổ 3 ứng với $1 - \frac{1}{4} - \frac{1}{5} = \frac{11}{20}$ tổng số tiền, nên cả lớp góp $110\,000 : \frac{11}{20} = 200\,000$ đồng.', 'published'),

('g6_v49_c07_10', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_07', 'Chương VI. PHÂN SỐ', 'practice', 'hard', 'v49_c07_hard_distributive_mixed_neg',
 'Tính nhanh giá trị biểu thức $C = \frac{-5}{11} \cdot \frac{7}{13} + \frac{-5}{11} \cdot \frac{6}{13} - 2\frac{6}{11}$:',
 '$-2$', '$-3$', '$-1$', '$-2\frac{1}{11}$', 'B',
 'Đặt thừa số chung: $C = \frac{-5}{11} \cdot \left(\frac{7}{13} + \frac{6}{13}\right) - \left(2 + \frac{6}{11}\right) = -\frac{5}{11} - 2 - \frac{6}{11} = -3$.', 'published');

-- ============================================================================
-- Chương VII. SỐ THẬP PHÂN (CHP_KNTT_6_08)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g6_v49_c08_01', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_08', 'Chương VII. SỐ THẬP PHÂN', 'practice', 'easy', 'v49_c08_easy_opposite_temp',
 'Nhiệt độ lúc sáng sớm trên một đỉnh núi đo được là $-3{,}5^\circ\text{C}$. Số đối của $-3{,}5$ là:',
 '$-5{,}3$', '$-3{,}5$', '$3{,}5$', '$0{,}35$', 'C',
 'Hai số đối nhau có phần số tự nhiên và phần thập phân giống nhau nhưng trái dấu, nên số đối của $-3{,}5$ là $3{,}5$.', 'published'),

('g6_v49_c08_02', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_08', 'Chương VII. SỐ THẬP PHÂN', 'practice', 'easy', 'v49_c08_easy_frac_to_dec_bottle',
 'Một chai nước lọc chứa $\frac{75}{100}$ lít nước. Viết phân số $\frac{75}{100}$ dưới dạng số thập phân ta được:',
 '$7{,}5$', '$0{,}075$', '$75{,}0$', '$0{,}75$', 'D',
 'Phân số thập phân có mẫu là $100$ nên phần thập phân có $2$ chữ số: $\frac{75}{100} = 0{,}75$.', 'published'),

('g6_v49_c08_03', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_08', 'Chương VII. SỐ THẬP PHÂN', 'practice', 'easy', 'v49_c08_easy_dec_to_frac_depth',
 'Độ cao so với mực nước biển của một bãi ngập nước là $-1{,}7\text{ m}$. Viết $-1{,}7$ dưới dạng phân số thập phân ta được:',
 '$\frac{-17}{10}$', '$\frac{-17}{100}$', '$\frac{17}{10}$', '$\frac{-1}{7}$', 'A',
 'Số $-1{,}7$ có $1$ chữ số ở phần thập phân nên viết thành phân số thập phân mẫu $10$ là $\frac{-17}{10}$.', 'published'),

('g6_v49_c08_04', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_08', 'Chương VII. SỐ THẬP PHÂN', 'practice', 'easy', 'v49_c08_easy_compare_pos_sprint',
 'Trong cuộc thi chạy $100\text{ m}$, bốn học sinh đạt thành tích (tính bằng giây) là $14{,}25;\; 14{,}08;\; 14{,}3;\; 14{,}19$. Thành tích nhanh nhất (ít thời gian nhất) là:',
 '$14{,}3$ giây', '$14{,}08$ giây', '$14{,}19$ giây', '$14{,}25$ giây', 'B',
 'So sánh hàng phần mười của bốn số cùng phần nguyên $14$: $0 < 1 < 2 < 3$, nên $14{,}08$ giây là ít thời gian nhất.', 'published'),

('g6_v49_c08_05', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_08', 'Chương VII. SỐ THẬP PHÂN', 'practice', 'easy', 'v49_c08_easy_add_two_negatives',
 'Kết quả của phép tính $(-4{,}2) + (-1{,}8)$ bằng:',
 '$-5{,}1$', '$6$', '$-6$', '$-2{,}4$', 'C',
 'Cộng hai số thập phân âm: $(-4{,}2) + (-1{,}8) = -(4{,}2 + 1{,}8) = -6$.', 'published'),

('g6_v49_c08_06', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_08', 'Chương VII. SỐ THẬP PHÂN', 'practice', 'easy', 'v49_c08_easy_add_diff_sign_fridge',
 'Nhiệt độ trong một kho bảo quản thực phẩm đang là $-2{,}4^\circ\text{C}$. Nếu nhiệt độ tăng thêm $5{,}4^\circ\text{C}$ thì nhiệt độ mới là:',
 '$-7{,}8^\circ\text{C}$', '$7{,}8^\circ\text{C}$', '$-3^\circ\text{C}$', '$3^\circ\text{C}$', 'D',
 'Nhiệt độ mới của kho là $(-2{,}4) + 5{,}4 = 5{,}4 - 2{,}4 = 3^\circ\text{C}$.', 'published'),

('g6_v49_c08_07', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_08', 'Chương VII. SỐ THẬP PHÂN', 'practice', 'easy', 'v49_c08_easy_mul_100_pens',
 'Một chiếc bút bi có giá $3{,}5$ nghìn đồng. Mua $100$ chiếc bút bi như thế hết số tiền là:',
 '$350$ nghìn đồng', '$35$ nghìn đồng', '$3500$ nghìn đồng', '$0{,}35$ nghìn đồng', 'A',
 'Nhân $3{,}5$ với $100$ ta chuyển dấu phẩy sang phải $2$ chữ số: $3{,}5 \cdot 100 = 350$ nghìn đồng.', 'published'),

('g6_v49_c08_08', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_08', 'Chương VII. SỐ THẬP PHÂN', 'practice', 'easy', 'v49_c08_easy_div_10_ribbon',
 'Cắt đều một cuộn dây ruy-băng dài $18{,}5\text{ m}$ thành $10$ đoạn bằng nhau. Mỗi đoạn dây dài:',
 '$185\text{ m}$', '$1{,}85\text{ m}$', '$0{,}185\text{ m}$', '$8{,}5\text{ m}$', 'B',
 'Chia $18{,}5$ cho $10$ ta chuyển dấu phẩy sang trái $1$ chữ số: $18{,}5 : 10 = 1{,}85\text{ m}$.', 'published'),

('g6_v49_c08_09', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_08', 'Chương VII. SỐ THẬP PHÂN', 'practice', 'easy', 'v49_c08_easy_round_units_luggage',
 'Chiếc va-li của hành khách cân nặng $19{,}64\text{ kg}$. Làm tròn khối lượng này đến hàng đơn vị ta được:',
 '$19\text{ kg}$', '$19{,}6\text{ kg}$', '$20\text{ kg}$', '$21\text{ kg}$', 'C',
 'Chữ số hàng phần mười là $6 \ge 5$ nên khi làm tròn đến hàng đơn vị ta tăng $19$ thêm $1$, được $20\text{ kg}$.', 'published'),

('g6_v49_c08_10', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_08', 'Chương VII. SỐ THẬP PHÂN', 'practice', 'easy', 'v49_c08_easy_round_tenths_desk',
 'Chiều dài mặt bàn học đo được là $1{,}248\text{ m}$. Làm tròn số đo này đến hàng phần mười ta được:',
 '$1{,}3\text{ m}$', '$1{,}25\text{ m}$', '$1\text{ m}$', '$1{,}2\text{ m}$', 'D',
 'Chữ số hàng phần trăm là $4 < 5$ nên khi làm tròn đến hàng phần mười ta giữ nguyên chữ số $2$, được $1{,}2\text{ m}$.', 'published'),

('g6_v49_c08_11', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_08', 'Chương VII. SỐ THẬP PHÂN', 'practice', 'easy', 'v49_c08_easy_dec_to_percent_battery',
 'Lượng pin còn lại của một chiếc máy tính bảng bằng $0{,}65$ dung lượng tối đa. Viết $0{,}65$ dưới dạng tỉ số phần trăm ta được:',
 '$65\%$', '$6{,}5\%$', '$0{,}65\%$', '$650\%$', 'A',
 'Nhân số thập phân với $100$ rồi viết thêm kí hiệu $\%$: $0{,}65 = 65\%$.', 'published'),

('g6_v49_c08_12', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_08', 'Chương VII. SỐ THẬP PHÂN', 'practice', 'easy', 'v49_c08_easy_percent_of_class',
 'Lớp 6A có $40$ học sinh, trong đó $25\%$ số học sinh tham gia đội văn nghệ của trường. Số học sinh tham gia đội văn nghệ là:',
 '$15$ học sinh', '$10$ học sinh', '$8$ học sinh', '$12$ học sinh', 'B',
 'Số học sinh tham gia đội văn nghệ là $40 \cdot 25\% = 40 \cdot 0{,}25 = 10$ học sinh.', 'published'),

('g6_v49_c08_13', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_08', 'Chương VII. SỐ THẬP PHÂN', 'practice', 'easy', 'v49_c08_easy_mul_two_neg_dec',
 'Kết quả của phép nhân $(-0{,}5) \cdot (-0{,}6)$ bằng:',
 '$-0{,}3$', '$3$', '$0{,}3$', '$0{,}03$', 'C',
 'Tích hai số thập phân âm là số dương: $(-0{,}5) \cdot (-0{,}6) = 0{,}5 \cdot 0{,}6 = 0{,}3$.', 'published'),

('g6_v49_c08_14', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_08', 'Chương VII. SỐ THẬP PHÂN', 'practice', 'easy', 'v49_c08_easy_ratio_orange_juice',
 'Để pha một bình nước cam, mẹ dùng $300\text{ ml}$ nước cốt cam và $500\text{ ml}$ nước lọc. Tỉ số của lượng nước cốt cam và lượng nước lọc là:',
 '$\frac{5}{3}$', '$\frac{3}{8}$', '$\frac{5}{8}$', '$\frac{3}{5}$', 'D',
 'Vì hai đại lượng đã cùng đơn vị $\text{ml}$ nên tỉ số là $\frac{300}{500} = \frac{3}{5}$.', 'published'),

('g6_v49_c08_15', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_08', 'Chương VII. SỐ THẬP PHÂN', 'practice', 'medium', 'v49_c08_med_supermarket_change',
 'Hoa đi siêu thị mua $2{,}5\text{ kg}$ cam giá $32\,000$ đồng/kg và $1$ hộp bánh giá $45\,500$ đồng. Hoa đưa cho thu ngân tờ $200\,000$ đồng thì nhận lại tiền thừa là:',
 '$74\,500$ đồng', '$125\,500$ đồng', '$75\,500$ đồng', '$84\,500$ đồng', 'A',
 'Tổng tiền hàng là $2{,}5 \cdot 32\,000 + 45\,500 = 80\,000 + 45\,500 = 125\,500$ đồng. Tiền thừa là $200\,000 - 125\,500 = 74\,500$ đồng.', 'published'),

('g6_v49_c08_16', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_08', 'Chương VII. SỐ THẬP PHÂN', 'practice', 'medium', 'v49_c08_med_map_scale_distance',
 'Trên một bản đồ du lịch có tỉ lệ xích $1 : 200\,000$, khoảng cách giữa hai địa điểm $A$ và $B$ đo được là $4{,}5\text{ cm}$. Khoảng cách thực tế giữa $A$ và $B$ là:',
 '$90\text{ km}$', '$9\text{ km}$', '$0{,}9\text{ km}$', '$4{,}5\text{ km}$', 'B',
 'Khoảng cách thực tế là $4{,}5 \cdot 200\,000 = 900\,000\text{ cm} = 9\text{ km}$.', 'published'),

('g6_v49_c08_17', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_08', 'Chương VII. SỐ THẬP PHÂN', 'practice', 'medium', 'v49_c08_med_distributive_decimal',
 'Tính nhanh giá trị biểu thức $E = 6{,}4 \cdot 17{,}5 - 6{,}4 \cdot 7{,}5 + (-14)$:',
 '$78$', '$64$', '$50$', '$-50$', 'C',
 'Đặt thừa số chung $6{,}4$: $E = 6{,}4 \cdot (17{,}5 - 7{,}5) - 14 = 6{,}4 \cdot 10 - 14 = 64 - 14 = 50$.', 'published'),

('g6_v49_c08_18', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_08', 'Chương VII. SỐ THẬP PHÂN', 'practice', 'medium', 'v49_c08_med_find_whole_running',
 'Một vận động viên chạy bộ đã hoàn thành $12{,}6\text{ km}$, chiếm $60\%$ tổng độ dài chặng đua. Tổng độ dài chặng đua là:',
 '$7{,}56\text{ km}$', '$18\text{ km}$', '$20{,}6\text{ km}$', '$21\text{ km}$', 'D',
 'Tổng độ dài chặng đua là $12{,}6 : 60\% = 12{,}6 : 0{,}6 = 21\text{ km}$.', 'published'),

('g6_v49_c08_19', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_08', 'Chương VII. SỐ THẬP PHÂN', 'practice', 'medium', 'v49_c08_med_estimate_product_tens',
 'Ước lượng kết quả phép tính $48{,}7 \cdot 21{,}3$ bằng cách làm tròn mỗi thừa số đến hàng chục trước khi nhân, ta được:',
 '$1000$', '$800$', '$1500$', '$1200$', 'A',
 'Làm tròn đến hàng chục: $48{,}7 \approx 50$ và $21{,}3 \approx 20$. Tích ước lượng là $50 \cdot 20 = 1000$.', 'published'),

('g6_v49_c08_20', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_08', 'Chương VII. SỐ THẬP PHÂN', 'practice', 'medium', 'v49_c08_med_percent_unit_convert',
 'Từ một bao gạo nặng $25\text{ kg}$, người bán lấy ra $3\,500\text{ g}$ gạo để đóng túi nhỏ. Lượng gạo lấy ra chiếm bao nhiêu phần trăm khối lượng bao gạo?',
 '$1{,}4\%$', '$14\%$', '$35\%$', '$7\%$', 'B',
 'Đổi $3\,500\text{ g} = 3{,}5\text{ kg}$. Tỉ số phần trăm cần tìm là $\frac{3{,}5}{25} \cdot 100\% = 14\%$.', 'published'),

('g6_v49_c08_21', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_08', 'Chương VII. SỐ THẬP PHÂN', 'practice', 'medium', 'v49_c08_med_order_ops_neg_div',
 'Giá trị của biểu thức $F = 4{,}5 - (-3{,}6) : 0{,}9$ bằng:',
 '$0{,}5$', '$9$', '$8{,}5$', '$-8{,}5$', 'C',
 'Thực hiện phép chia trước: $(-3{,}6) : 0{,}9 = -4$. Khi đó $F = 4{,}5 - (-4) = 4{,}5 + 4 = 8{,}5$.', 'published'),

('g6_v49_c08_22', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_08', 'Chương VII. SỐ THẬP PHÂN', 'practice', 'medium', 'v49_c08_med_salt_solution_percent',
 'Hòa tan $45\text{ g}$ muối vào $255\text{ g}$ nước lọc để pha dung dịch nước muối. Tỉ số phần trăm của lượng muối trong dung dịch nước muối thu được là:',
 '$17{,}6\%$', '$18\%$', '$12\%$', '$15\%$', 'D',
 'Khối lượng dung dịch nước muối là $45 + 255 = 300\text{ g}$. Tỉ số phần trăm của muối là $\frac{45}{300} \cdot 100\% = 15\%$.', 'published'),

('g6_v49_c08_23', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_08', 'Chương VII. SỐ THẬP PHÂN', 'practice', 'medium', 'v49_c08_med_solve_x_div_decimal',
 'Tìm $x$ biết $1{,}8 : x + 2{,}4 = 6$:',
 '$x = 0{,}5$', '$x = 2$', '$x = 0{,}2$', '$x = 6{,}48$', 'A',
 'Ta có $1{,}8 : x = 6 - 2{,}4 = 3{,}6$, suy ra $x = 1{,}8 : 3{,}6 = 0{,}5$.', 'published'),

('g6_v49_c08_24', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_08', 'Chương VII. SỐ THẬP PHÂN', 'practice', 'hard', 'v49_c08_hard_electricity_chain_pct',
 'Tháng $4$ nhà bác Hùng dùng hết $240\text{ kWh}$ điện. Tháng $5$ lượng điện tiêu thụ tăng $15\%$ so với tháng $4$; sang tháng $6$ lượng điện giảm $10\%$ so với tháng $5$. Lượng điện nhà bác Hùng tiêu thụ trong tháng $6$ là:',
 '$252\text{ kWh}$', '$248{,}4\text{ kWh}$', '$250{,}4\text{ kWh}$', '$244{,}8\text{ kWh}$', 'B',
 'Tháng $5$ dùng $240 \cdot 115\% = 276\text{ kWh}$. Tháng $6$ dùng $276 \cdot 90\% = 248{,}4\text{ kWh}$.', 'published'),

('g6_v49_c08_25', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_08', 'Chương VII. SỐ THẬP PHÂN', 'practice', 'hard', 'v49_c08_hard_mango_spoilage_profit',
 'Một tiểu thương nhập $50\text{ kg}$ xoài với giá $24\,000$ đồng/kg. Do vận chuyển bị hỏng $5\text{ kg}$ không bán được, số xoài còn lại bán hết với giá $32\,000$ đồng/kg. Tiểu thương đó lãi bao nhiêu phần trăm so với tiền vốn?',
 '$33{,}3\%$', '$25\%$', '$20\%$', '$16{,}7\%$', 'C',
 'Tiền vốn là $50 \cdot 24\,000 = 1\,200\,000$ đồng; tiền thu về là $45 \cdot 32\,000 = 1\,440\,000$ đồng, lãi $240\,000$ đồng. Tỉ số phần trăm lãi là $\frac{240\,000}{1\,200\,000} \cdot 100\% = 20\%$.', 'published'),

('g6_v49_c08_26', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_08', 'Chương VII. SỐ THẬP PHÂN', 'practice', 'hard', 'v49_c08_hard_savings_8months_principal',
 'Bác Tư gửi tiết kiệm một số tiền với lãi suất $6\%$/năm. Sau đúng $8$ tháng, tiền lãi bác Tư nhận được là $3\,600\,000$ đồng (tiền lãi tính tỉ lệ theo số tháng gửi). Số tiền gốc bác Tư đã gửi ban đầu là:',
 '$60\,000\,000$ đồng', '$75\,000\,000$ đồng', '$80\,000\,000$ đồng', '$90\,000\,000$ đồng', 'D',
 'Vì $8$ tháng bằng $\frac{8}{12} = \frac{2}{3}$ năm nên lãi suất trong $8$ tháng là $6\% \cdot \frac{2}{3} = 4\%$. Số tiền gốc là $3\,600\,000 : 4\% = 90\,000\,000$ đồng.', 'published');

-- ============================================================================
-- Chương VIII. NHỮNG HÌNH HÌNH HỌC CƠ BẢN (CHP_KNTT_6_09)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g6_v49_c09_01', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_09', 'Chương VIII. NHỮNG HÌNH HÌNH HỌC CƠ BẢN', 'practice', 'easy', 'v49_c09_easy_acute_angle_id',
 'Trong các số đo góc sau đây: $65^\circ;\; 90^\circ;\; 125^\circ;\; 180^\circ$, số đo nào là số đo của một góc nhọn?',
 '$65^\circ$', '$90^\circ$', '$125^\circ$', '$180^\circ$', 'A',
 'Góc nhọn là góc có số đo lớn hơn $0^\circ$ và nhỏ hơn $90^\circ$, nên góc $65^\circ$ là góc nhọn.', 'published'),

('g6_v49_c09_02', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_09', 'Chương VIII. NHỮNG HÌNH HÌNH HỌC CƠ BẢN', 'practice', 'easy', 'v49_c09_easy_intersecting_lines_pts',
 'Hai đường thẳng phân biệt cắt nhau thì có bao nhiêu điểm chung?',
 '$0$ điểm chung', '$1$ điểm chung', '$2$ điểm chung', 'Vô số điểm chung', 'B',
 'Hai đường thẳng phân biệt cắt nhau có duy nhất $1$ điểm chung (gọi là giao điểm).', 'published'),

('g6_v49_c09_03', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_09', 'Chương VIII. NHỮNG HÌNH HÌNH HỌC CƠ BẢN', 'practice', 'medium', 'v49_c09_med_clock_4pm_angle',
 'Vào lúc đúng $4$ giờ chiều, kim giờ và kim phút của chiếc đồng hồ tạo thành một góc có số đo và loại góc là:',
 '$90^\circ$, là góc vuông', '$150^\circ$, là góc tù', '$120^\circ$, là góc tù', '$60^\circ$, là góc nhọn', 'C',
 'Mỗi khoảng giữa hai số liên tiếp ứng với $30^\circ$. Lúc $4$ giờ đúng, hai kim cách nhau $4$ khoảng nên tạo thành góc $4 \cdot 30^\circ = 120^\circ$, đây là góc tù.', 'published'),

('g6_v49_c09_04', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_09', 'Chương VIII. NHỮNG HÌNH HÌNH HỌC CƠ BẢN', 'practice', 'medium', 'v49_c09_med_bus_stops_collinear',
 'Trên một tuyến đường thẳng, ba trạm xe buýt $A, B, C$ nằm theo thứ tự đó sao cho khoảng cách $AB = 1{,}8\text{ km}$ và $AC = 5{,}2\text{ km}$. Khoảng cách từ trạm $B$ đến trạm $C$ là:',
 '$7\text{ km}$', '$3{,}6\text{ km}$', '$4{,}4\text{ km}$', '$3{,}4\text{ km}$', 'D',
 'Vì điểm $B$ nằm giữa hai điểm $A$ và $C$ nên $AB + BC = AC \Rightarrow BC = 5{,}2 - 1{,}8 = 3{,}4\text{ km}$.', 'published'),

('g6_v49_c09_05', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_09', 'Chương VIII. NHỮNG HÌNH HÌNH HỌC CƠ BẢN', 'practice', 'medium', 'v49_c09_med_wood_bar_midpoints',
 'Bác thợ mộc đánh dấu trung điểm $M$ của thanh gỗ thẳng $AB$ dài $180\text{ cm}$, rồi đánh dấu tiếp trung điểm $N$ của đoạn $MB$. Độ dài đoạn thẳng $AN$ bằng:',
 '$135\text{ cm}$', '$45\text{ cm}$', '$120\text{ cm}$', '$90\text{ cm}$', 'A',
 'Ta có $AM = MB = 180 : 2 = 90\text{ cm}$ và $MN = 90 : 2 = 45\text{ cm}$. Vì $M$ nằm giữa $A$ và $N$ nên $AN = 90 + 45 = 135\text{ cm}$.', 'published'),

('g6_v49_c09_06', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_09', 'Chương VIII. NHỮNG HÌNH HÌNH HỌC CƠ BẢN', 'practice', 'medium', 'v49_c09_med_count_segments_5pts',
 'Trên một đường thẳng đánh dấu $5$ điểm phân biệt $A, B, C, D, E$. Số đoạn thẳng có hai đầu mút thuộc $5$ điểm đã cho là:',
 '$20$ đoạn thẳng', '$10$ đoạn thẳng', '$8$ đoạn thẳng', '$15$ đoạn thẳng', 'B',
 'Cứ $2$ điểm phân biệt tạo thành $1$ đoạn thẳng nên số đoạn thẳng là $\frac{5 \cdot 4}{2} = 10$ đoạn thẳng.', 'published'),

('g6_v49_c09_07', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_09', 'Chương VIII. NHỮNG HÌNH HÌNH HỌC CƠ BẢN', 'practice', 'medium', 'v49_c09_med_opposite_rays_length',
 'Trên đường thẳng $xy$ lấy điểm $O$. Lấy điểm $M$ thuộc tia $Ox$ và điểm $N$ thuộc tia $Oy$ sao cho $OM = 3{,}5\text{ cm}$ và $ON = 6{,}5\text{ cm}$. Độ dài đoạn thẳng $MN$ bằng:',
 '$3\text{ cm}$', '$5\text{ cm}$', '$10\text{ cm}$', '$9{,}5\text{ cm}$', 'C',
 'Vì $M$ và $N$ thuộc hai tia đối nhau $Ox, Oy$ nên $O$ nằm giữa $M$ và $N$. Do đó $MN = OM + ON = 3{,}5 + 6{,}5 = 10\text{ cm}$.', 'published'),

('g6_v49_c09_08', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_09', 'Chương VIII. NHỮNG HÌNH HÌNH HỌC CƠ BẢN', 'practice', 'medium', 'v49_c09_med_count_angles_4rays',
 'Cho $4$ tia phân biệt $Oa, Ob, Oc, Od$ cùng chung gốc $O$. Số góc tạo thành từ $4$ tia đó là:',
 '$4$ góc', '$8$ góc', '$12$ góc', '$6$ góc', 'D',
 'Mỗi cặp $2$ tia chung gốc tạo thành $1$ góc, nên số góc tạo thành là $\frac{4 \cdot 3}{2} = 6$ góc.', 'published'),

('g6_v49_c09_09', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_09', 'Chương VIII. NHỮNG HÌNH HÌNH HỌC CƠ BẢN', 'practice', 'medium', 'v49_c09_med_verify_midpoint_on_ray',
 'Trên tia $Ox$ lấy hai điểm $P$ và $Q$ sao cho $OP = 6\text{ cm}$ và $OQ = 12\text{ cm}$. Khẳng định nào sau đây đúng?',
 'Điểm $P$ là trung điểm của đoạn thẳng $OQ$.', 'Điểm $Q$ là trung điểm của đoạn thẳng $OP$.', 'Điểm $O$ là trung điểm của đoạn thẳng $PQ$.', 'Độ dài đoạn thẳng $PQ$ bằng $18\text{ cm}$.', 'A',
 'Trên tia $Ox$, vì $OP < OQ$ ($6 < 12$) nên $P$ nằm giữa $O, Q$ và $PQ = 12 - 6 = 6\text{ cm} = OP$. Vậy $P$ là trung điểm của $OQ$.', 'published'),

('g6_v49_c09_10', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_09', 'Chương VIII. NHỮNG HÌNH HÌNH HỌC CƠ BẢN', 'practice', 'medium', 'v49_c09_med_lines_5_noncollinear',
 'Cho $5$ điểm phân biệt trên mặt phẳng, trong đó không có ba điểm nào thẳng hàng. Cứ qua hai điểm ta vẽ một đường thẳng. Số đường thẳng phân biệt vẽ được là:',
 '$5$ đường thẳng', '$10$ đường thẳng', '$20$ đường thẳng', '$15$ đường thẳng', 'B',
 'Vì không có $3$ điểm nào thẳng hàng nên cứ $2$ điểm xác định $1$ đường thẳng phân biệt; số đường thẳng là $\frac{5 \cdot 4}{2} = 10$.', 'published'),

('g6_v49_c09_11', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_09', 'Chương VIII. NHỮNG HÌNH HÌNH HỌC CƠ BẢN', 'practice', 'medium', 'v49_c09_med_protractor_inner_scale',
 'Khi đo góc $xOy$ bằng thước đo góc, ta đặt tâm thước trùng đỉnh $O$, tia $Ox$ đi qua vạch $0^\circ$ ở vòng trong và tia $Oy$ đi qua vạch $135^\circ$ ở vòng trong. Khẳng định nào sau đây đúng?',
 '$\widehat{xOy} = 45^\circ$, là góc nhọn.', '$\widehat{xOy} = 135^\circ$, là góc nhọn.', '$\widehat{xOy} = 135^\circ$, là góc tù.', '$\widehat{xOy} = 45^\circ$, là góc tù.', 'C',
 'Cả hai tia đều đọc theo cùng vòng trong từ vạch $0^\circ$ đến vạch $135^\circ$, nên $\widehat{xOy} = 135^\circ$ (là góc tù vì $90^\circ < 135^\circ < 180^\circ$).', 'published');

-- ============================================================================
-- Chương IX. DỮ LIỆU VÀ XÁC SUẤT THỰC NGHIỆM (CHP_KNTT_6_10)
-- ============================================================================
INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
('g6_v49_c10_01', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_10', 'Chương IX. DỮ LIỆU VÀ XÁC SUẤT THỰC NGHIỆM', 'practice', 'medium', 'v49_c10_med_invalid_height_data',
 'Bảng ghi chép chiều cao (tính bằng $\text{cm}$) của $5$ bạn học sinh lớp 6A như sau: $148;\; 153;\; 150;\; 285;\; 146$. Giá trị không hợp lí trong dãy số liệu trên là:',
 '$146$', '$148$', '$153$', '$285$', 'D',
 'Chiều cao của học sinh lớp 6 không thể đạt $285\text{ cm}$ ($2{,}85\text{ m}$), nên $285$ là dữ liệu không hợp lí.', 'published'),

('g6_v49_c10_02', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_10', 'Chương IX. DỮ LIỆU VÀ XÁC SUẤT THỰC NGHIỆM', 'practice', 'medium', 'v49_c10_med_score_table_percent',
 'Bảng thống kê điểm kiểm tra Toán của tổ 1 (gồm $10$ học sinh) cho thấy: có $2$ bạn điểm $7$, $4$ bạn điểm $8$, $3$ bạn điểm $9$ và $1$ bạn điểm $10$. Số học sinh đạt điểm từ $8$ trở lên chiếm bao nhiêu phần trăm số học sinh của tổ?',
 '$80\%$', '$40\%$', '$70\%$', '$60\%$', 'A',
 'Số học sinh đạt từ $8$ điểm trở lên là $4 + 3 + 1 = 8$ bạn, chiếm $\frac{8}{10} \cdot 100\% = 80\%$ số học sinh của tổ.', 'published'),

('g6_v49_c10_03', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_10', 'Chương IX. DỮ LIỆU VÀ XÁC SUẤT THỰC NGHIỆM', 'practice', 'medium', 'v49_c10_med_pictogram_half_icon',
 'Trong biểu đồ tranh thống kê số quyển sách đọc được trong tháng, mỗi biểu tượng quyển sách ứng với $4$ quyển và nửa biểu tượng ứng với $2$ quyển. Bạn Minh có $3$ biểu tượng và $1$ nửa biểu tượng. Số quyển sách bạn Minh đã đọc là:',
 '$12$ quyển', '$14$ quyển', '$16$ quyển', '$13$ quyển', 'B',
 'Số quyển sách bạn Minh đã đọc là $3 \cdot 4 + 2 = 14$ quyển.', 'published'),

('g6_v49_c10_04', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_10', 'Chương IX. DỮ LIỆU VÀ XÁC SUẤT THỰC NGHIỆM', 'practice', 'medium', 'v49_c10_med_bar_chart_museum',
 'Biểu đồ cột cho biết số lượt khách tham quan một bảo tàng trong $4$ ngày: Thứ Năm ($120$), Thứ Sáu ($150$), Thứ Bảy ($240$), Chủ Nhật ($290$). Tổng số lượt khách trong hai ngày cuối tuần (Thứ Bảy và Chủ Nhật) nhiều hơn hai ngày trước đó bao nhiêu lượt?',
 '$240$ lượt', '$270$ lượt', '$260$ lượt', '$530$ lượt', 'C',
 'Hai ngày cuối tuần có $240 + 290 = 530$ lượt; hai ngày trước đó có $120 + 150 = 270$ lượt, nhiều hơn $530 - 270 = 260$ lượt.', 'published'),

('g6_v49_c10_05', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_10', 'Chương IX. DỮ LIỆU VÀ XÁC SUẤT THỰC NGHIỆM', 'practice', 'medium', 'v49_c10_med_double_bar_medals',
 'Biểu đồ cột kép biểu diễn số huy chương của khối 6 và khối 7 tại hội khỏe: Vàng (khối 6: $5$, khối 7: $7$), Bạc (khối 6: $8$, khối 7: $6$), Đồng (khối 6: $9$, khối 7: $5$). Tổng số huy chương của khối 6 nhiều hơn khối 7 là:',
 '$2$ huy chương', '$6$ huy chương', '$3$ huy chương', '$4$ huy chương', 'D',
 'Khối 6 đạt $5 + 8 + 9 = 22$ huy chương; khối 7 đạt $7 + 6 + 5 = 18$ huy chương. Khối 6 nhiều hơn $22 - 18 = 4$ huy chương.', 'published'),

('g6_v49_c10_06', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_10', 'Chương IX. DỮ LIỆU VÀ XÁC SUẤT THỰC NGHIỆM', 'practice', 'medium', 'v49_c10_med_certain_event_cards',
 'Trong hộp có $6$ tấm thẻ giống nhau ghi các số $2;\; 4;\; 6;\; 8;\; 10;\; 12$. Rút ngẫu nhiên $1$ tấm thẻ từ hộp. Sự kiện "Rút được tấm thẻ ghi số chẵn" là sự kiện:',
 'Chắc chắn xảy ra', 'Không thể xảy ra', 'Có thể xảy ra nhưng không chắc chắn', 'Chỉ xảy ra khi rút được số $2$', 'A',
 'Cả $6$ tấm thẻ trong hộp đều ghi số chẵn nên khi rút ngẫu nhiên $1$ thẻ, sự kiện rút được số chẵn chắc chắn xảy ra.', 'published'),

('g6_v49_c10_07', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_10', 'Chương IX. DỮ LIỆU VÀ XÁC SUẤT THỰC NGHIỆM', 'practice', 'medium', 'v49_c10_med_dice_divisors_of_6',
 'Gieo một con xúc xắc $6$ mặt cân đối một lần. Có bao nhiêu kết quả thuận lợi cho sự kiện "Mặt xuất hiện có số chấm là ước của $6$"?',
 '$3$', '$4$', '$2$', '$5$', 'B',
 'Trong các số chấm từ $1$ đến $6$, các ước của $6$ là $1;\; 2;\; 3;\; 6$, nên có $4$ kết quả thuận lợi.', 'published'),

('g6_v49_c10_08', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_10', 'Chương IX. DỮ LIỆU VÀ XÁC SUẤT THỰC NGHIỆM', 'practice', 'medium', 'v49_c10_med_coin_complement_prob',
 'Tung một đồng xu cân đối $50$ lần, thấy mặt Ngửa xuất hiện $22$ lần. Xác suất thực nghiệm xuất hiện mặt Sấp là:',
 '$0{,}44$', '$0{,}28$', '$0{,}56$', '$0{,}5$', 'C',
 'Số lần xuất hiện mặt Sấp là $50 - 22 = 28$ lần. Xác suất thực nghiệm xuất hiện mặt Sấp là $\frac{28}{50} = 0{,}56$.', 'published'),

('g6_v49_c10_09', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_10', 'Chương IX. DỮ LIỆU VÀ XÁC SUẤT THỰC NGHIỆM', 'practice', 'medium', 'v49_c10_med_ball_draw_green_prob',
 'Trong hộp có các quả bóng màu đỏ, vàng và xanh. Bạn Hùng thực hiện $40$ lần lấy ngẫu nhiên $1$ quả bóng, ghi màu rồi trả lại hộp; kết quả có $14$ lần bóng đỏ, $16$ lần bóng vàng, còn lại là bóng xanh. Xác suất thực nghiệm lấy được bóng xanh là:',
 '$0{,}35$', '$0{,}4$', '$0{,}2$', '$0{,}25$', 'D',
 'Số lần lấy được bóng xanh là $40 - 14 - 16 = 10$ lần. Xác suất thực nghiệm lấy được bóng xanh là $\frac{10}{40} = 0{,}25$.', 'published'),

('g6_v49_c10_10', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_10', 'Chương IX. DỮ LIỆU VÀ XÁC SUẤT THỰC NGHIỆM', 'practice', 'medium', 'v49_c10_med_basketball_misses',
 'Trong buổi tập bóng rổ, bạn Khoa thực hiện $60$ cú ném phạt và đạt xác suất thực nghiệm ném trúng rổ là $0{,}75$. Số lần Khoa ném không trúng rổ là:',
 '$15$ lần', '$45$ lần', '$25$ lần', '$12$ lần', 'A',
 'Số lần ném trúng rổ là $60 \cdot 0{,}75 = 45$ lần, nên số lần ném không trúng rổ là $60 - 45 = 15$ lần.', 'published'),

('g6_v49_c10_11', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_10', 'Chương IX. DỮ LIỆU VÀ XÁC SUẤT THỰC NGHIỆM', 'practice', 'medium', 'v49_c10_med_seed_germination_prob',
 'Một nông trại gieo thử $200$ hạt giống cà chua thì thấy $184$ hạt nảy mầm. Xác suất thực nghiệm để một hạt giống cà chua nảy mầm bằng:',
 '$0{,}08$', '$0{,}92$', '$0{,}84$', '$0{,}94$', 'B',
 'Xác suất thực nghiệm để hạt giống nảy mầm là $\frac{184}{200} = 0{,}92$.', 'published'),

('g6_v49_c10_12', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_10', 'Chương IX. DỮ LIỆU VÀ XÁC SUẤT THỰC NGHIỆM', 'practice', 'medium', 'v49_c10_med_spinner_multiple_of_3',
 'Một vòng quay may mắn chia thành $8$ phần bằng nhau ghi các số từ $1$ đến $8$. Khi quay mũi tên một lần, có bao nhiêu kết quả thuận lợi cho sự kiện "Mũi tên dừng ở ô ghi số chia hết cho $3$"?',
 '$1$', '$3$', '$2$', '$4$', 'C',
 'Trong các số từ $1$ đến $8$, chỉ có $2$ số chia hết cho $3$ là $3$ và $6$, nên có $2$ kết quả thuận lợi.', 'published'),

('g6_v49_c10_13', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_10', 'Chương IX. DỮ LIỆU VÀ XÁC SUẤT THỰC NGHIỆM', 'practice', 'medium', 'v49_c10_med_commute_table_missing',
 'Lớp 6D có $40$ học sinh khảo sát phương tiện đi học (mỗi bạn chọn đúng $1$ phương tiện): Xe đạp ($17$), Đi bộ ($9$), Xe buýt ($6$), số còn lại do bố mẹ đưa đón. Tỉ lệ phần trăm học sinh được bố mẹ đưa đón so với cả lớp là:',
 '$15\%$', '$25\%$', '$18\%$', '$20\%$', 'D',
 'Số học sinh được bố mẹ đưa đón là $40 - (17 + 9 + 6) = 8$ em, chiếm $\frac{8}{40} \cdot 100\% = 20\%$ sĩ số lớp.', 'published'),

('g6_v49_c10_14', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_10', 'Chương IX. DỮ LIỆU VÀ XÁC SUẤT THỰC NGHIỆM', 'practice', 'hard', 'v49_c10_hard_dice_prime_exp_prob',
 'Gieo một con xúc xắc $6$ mặt $120$ lần thu được kết quả: mặt $1$ ($20$ lần), mặt $2$ ($19$ lần), mặt $3$ ($18$ lần), mặt $4$ ($22$ lần), mặt $5$ ($17$ lần), mặt $6$ ($24$ lần). Xác suất thực nghiệm xuất hiện mặt có số chấm là số nguyên tố bằng:',
 '$0{,}45$', '$0{,}55$', '$0{,}5$', '$0{,}62$', 'A',
 'Các mặt có số chấm nguyên tố là mặt $2, 3, 5$ (số $1$ không phải số nguyên tố), xuất hiện $19 + 18 + 17 = 54$ lần. Xác suất thực nghiệm là $\frac{54}{120} = 0{,}45$.', 'published'),

('g6_v49_c10_15', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_10', 'Chương IX. DỮ LIỆU VÀ XÁC SUẤT THỰC NGHIỆM', 'practice', 'hard', 'v49_c10_hard_double_bar_sales_growth',
 'Biểu đồ cột kép thống kê số đồ chơi bán được của một cửa hàng: Quý I (Búp bê: $120$, Rô-bốt: $80$), Quý II (Búp bê: $150$, Rô-bốt: $110$). Tổng số đồ chơi bán được trong quý II tăng bao nhiêu phần trăm so với quý I?',
 '$25\%$', '$30\%$', '$23\%$', '$35\%$', 'B',
 'Tổng quý I là $120 + 80 = 200$ sản phẩm; tổng quý II là $150 + 110 = 260$ sản phẩm, tăng $60$ sản phẩm. Tỉ số phần trăm tăng là $\frac{60}{200} \cdot 100\% = 30\%$.', 'published'),

('g6_v49_c10_16', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_10', 'Chương IX. DỮ LIỆU VÀ XÁC SUẤT THỰC NGHIỆM', 'practice', 'hard', 'v49_c10_hard_led_qc_prediction',
 'Một nhà máy kiểm tra ngẫu nhiên $400$ bóng đèn LED thì phát hiện $12$ bóng bị lỗi. Theo xác suất thực nghiệm đó, nếu sản xuất một lô $5\,000$ bóng đèn thì dự đoán có khoảng bao nhiêu bóng đèn đạt chuẩn (không bị lỗi)?',
 '$150$ bóng', '$4\,880$ bóng', '$4\,850$ bóng', '$4\,800$ bóng', 'C',
 'Xác suất thực nghiệm bóng đèn đạt chuẩn là $\frac{400 - 12}{400} = 0{,}97$. Dự đoán số bóng đạt chuẩn trong lô là $5\,000 \cdot 0{,}97 = 4\,850$ bóng.', 'published'),

('g6_v49_c10_17', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_10', 'Chương IX. DỮ LIỆU VÀ XÁC SUẤT THỰC NGHIỆM', 'practice', 'hard', 'v49_c10_hard_coin_diff_total_trials',
 'Bạn An tung một đồng xu cân đối một số lần. Biết xác suất thực nghiệm xuất hiện mặt Ngửa là $0{,}55$ và số lần xuất hiện mặt Ngửa nhiều hơn số lần xuất hiện mặt Sấp là $8$ lần. Tổng số lần An đã tung đồng xu là:',
 '$40$ lần', '$100$ lần', '$60$ lần', '$80$ lần', 'D',
 'Xác suất thực nghiệm mặt Sấp là $1 - 0{,}55 = 0{,}45$. Hiệu hai tỉ lệ là $0{,}55 - 0{,}45 = 0{,}1$ ứng với $8$ lần, nên tổng số lần tung là $8 : 0{,}1 = 80$ lần.', 'published'),

('g6_v49_c10_18', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_10', 'Chương IX. DỮ LIỆU VÀ XÁC SUẤT THỰC NGHIỆM', 'practice', 'hard', 'v49_c10_hard_pictogram_unknown_unit',
 'Trong biểu đồ tranh khảo sát môn thể thao yêu thích của khối 6 (mỗi học sinh chọn $1$ môn), Bóng đá có $9$ biểu tượng, Cầu lông có $6$ biểu tượng, Bơi lội có $5$ biểu tượng. Biết số học sinh thích Bóng đá nhiều hơn thích Bơi lội là $32$ em. Tổng số học sinh được khảo sát là:',
 '$160$ học sinh', '$140$ học sinh', '$180$ học sinh', '$128$ học sinh', 'A',
 'Hiệu số biểu tượng giữa Bóng đá và Bơi lội là $9 - 5 = 4$, nên mỗi biểu tượng ứng với $32 : 4 = 8$ học sinh. Tổng số học sinh là $(9 + 6 + 5) \cdot 8 = 160$ học sinh.', 'published'),

('g6_v49_c10_19', 6, 'CRS_KNTT_6', 'CHP_KNTT_6_10', 'Chương IX. DỮ LIỆU VÀ XÁC SUẤT THỰC NGHIỆM', 'practice', 'hard', 'v49_c10_hard_archery_two_rounds',
 'Một cung thủ bắn $25$ mũi tên ở đợt một, trúng hồng tâm $17$ lần. Để xác suất thực nghiệm trúng hồng tâm sau cả hai đợt đạt đúng $0{,}72$, cung thủ dự định bắn thêm $25$ mũi tên ở đợt hai. Hỏi ở đợt hai cung thủ cần bắn trúng hồng tâm bao nhiêu lần?',
 '$18$ lần', '$19$ lần', '$20$ lần', '$21$ lần', 'B',
 'Sau $50$ mũi tên, để đạt xác suất thực nghiệm $0{,}72$ cần tổng cộng $50 \cdot 0{,}72 = 36$ lần trúng. Vậy đợt hai cần bắn trúng $36 - 17 = 19$ lần.', 'published');
