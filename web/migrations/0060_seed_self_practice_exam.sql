-- Migration 0060: Seed a sample Self-Practice Math 9 exam (exam_mode = 'self_practice') so both Exam Room modes have live content
INSERT OR IGNORE INTO azota_exams (
  id, title, grade, subject, description, duration_minutes, status, exam_mode,
  total_mcq_points, total_essay_points, allow_ai_grade, questions_json, answer_key_text
) VALUES (
  2,
  'Đề Tự Luyện Mẫu Toán 9 — Hệ Phương Trình & Hàm Số Bậc Hai (Xem Đáp Án Ngay)',
  'Toán 9',
  'Toán THCS',
  'Chế độ Tự luyện: học sinh làm bài thoải mái rồi bấm Xem Đáp Án để đối chiếu ngay lời giải chi tiết từng câu Trắc nghiệm và Tự luận.',
  30,
  'published',
  'self_practice',
  6.0,
  4.0,
  1,
  '[{"id":"sp1","type":"mcq","points":1.5,"prompt":"Nghiệm của hệ phương trình $\\begin{cases} x + y = 5 \\\\ x - y = 1 \\end{cases}$ là:","options":["$(3; 2)$","$(2; 3)$","$(4; 1)$","$(1; 4)$"],"correctIndex":0,"explanation":"Cộng vế theo vế hai phương trình: $2x = 6 \\Rightarrow x = 3$, suy ra $y = 5 - 3 = 2$."},{"id":"sp2","type":"mcq","points":1.5,"prompt":"Đồ thị hàm số $y = 2x^2$ đi qua điểm nào sau đây?","options":["$A(1; 2)$","$B(1; -2)$","$C(2; 4)$","$D(-1; -2)$"],"correctIndex":0,"explanation":"Thay $x = 1$ vào $y = 2x^2$ ta được $y = 2 \\cdot 1^2 = 2$, nên đồ thị đi qua $A(1; 2)$."},{"id":"sp3","type":"mcq","points":1.5,"prompt":"Góc nội tiếp chắn nửa đường tròn có số đo bằng:","options":["$90^\\circ$","$60^\\circ$","$120^\\circ$","$180^\\circ$"],"correctIndex":0,"explanation":"Theo tính chất góc nội tiếp, góc nội tiếp chắn nửa đường tròn là góc vuông ($90^\\circ$)."},{"id":"sp4","type":"mcq","points":1.5,"prompt":"Với $a > 0$, phương trình $x^2 - 2x - 3 = 0$ có hai nghiệm là:","options":["$x_1 = 3;\\; x_2 = -1$","$x_1 = -3;\\; x_2 = 1$","$x_1 = 3;\\; x_2 = 1$","$x_1 = -3;\\; x_2 = -1$"],"correctIndex":0,"explanation":"Ta có $a - b + c = 1 - (-2) + (-3) = 0$ nên phương trình có hai nghiệm $x_1 = -1$ và $x_2 = -\\frac{c}{a} = 3$."},{"id":"sp5","type":"essay","points":2.0,"prompt":"(Tự luận — 2,0 điểm) Giải hệ phương trình $\\begin{cases} 2x + y = 7 \\\\ x - y = 2 \\end{cases}$.","rubric":"Cộng hai phương trình: $3x = 9 \\Rightarrow x = 3$ (1,0đ). Thay vào $x - y = 2 \\Rightarrow y = 1$. Kết luận nghiệm $(3; 1)$ (1,0đ)."},{"id":"sp6","type":"essay","points":2.0,"prompt":"(Tự luận — 2,0 điểm) Cho parabol $(P): y = x^2$ và đường thẳng $(d): y = 2x + 3$. Tìm tọa độ giao điểm của $(P)$ và $(d)$.","rubric":"Lập PT hoành độ giao điểm $x^2 - 2x - 3 = 0 \\Rightarrow x_1 = -1, x_2 = 3$ (1,0đ). Tính tung độ tương ứng và kết luận hai giao điểm $(-1; 1)$ và $(3; 9)$ (1,0đ)."}]',
  'Câu 1: A (3; 2) | Câu 2: A (1; 2) | Câu 3: A (90 độ) | Câu 4: A (3 và -1) | Câu 5 (TL): Nghiệm (x; y) = (3; 1) | Câu 6 (TL): Hai giao điểm (-1; 1) và (3; 9).'
);
