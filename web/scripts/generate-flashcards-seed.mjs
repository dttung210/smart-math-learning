import fs from 'node:fs';
import katex from 'katex';

function esc(s) {
  return String(s).replace(/'/g, "''");
}

function validateInlineMath(text, ctx) {
  const parts = String(text).split(/(\$[^$]+\$)/g);
  for (const part of parts) {
    if (part.startsWith('$') && part.endsWith('$')) {
      const tex = part.slice(1, -1);
      try {
        katex.renderToString(tex, { throwOnError: true, strict: false });
      } catch (err) {
        throw new Error(`KaTeX error in [${ctx}]: "${text}" -> ${err.message}`);
      }
    }
  }
}

const DATA = {
  // ================= TOÁN 6 =================
  CHP_KNTT_6_01: [
    ['Kí hiệu phần tử $x$ thuộc tập hợp $A$', '$x \\in A$'],
    ['Tích hai lũy thừa cùng cơ số: $a^m \\cdot a^n$', '$a^{m+n}$'],
    ['Thương hai lũy thừa cùng cơ số: $a^m : a^n \\; (a \\neq 0, m \\ge n)$', '$a^{m-n}$'],
    ['Quy ước lũy thừa bậc $0$: $a^0 \\; (a \\neq 0)$', '$1$'],
    ['Tính chất phân phối của phép nhân đối với phép cộng', '$a(b + c) = ab + ac$'],
    ['Thứ tự thực hiện phép tính không có dấu ngoặc', 'Lũy thừa $\\rightarrow$ Nhân, chia $\\rightarrow$ Cộng, trừ'],
  ],
  CHP_KNTT_6_02: [
    ['Dấu hiệu chia hết cho $2$', 'Chữ số tận cùng là $0, 2, 4, 6, 8$'],
    ['Dấu hiệu chia hết cho $3$ và $9$', 'Tổng các chữ số chia hết cho $3$ (hoặc $9$)'],
    ['Số nguyên tố (lớn hơn $1$)', 'Chỉ có đúng $2$ ước là $1$ và chính nó'],
    ['Hai số $a, b$ nguyên tố cùng nhau', '$\\text{ƯCLN}(a, b) = 1$'],
    ['Tính chất chia hết của một tổng: $a \\vdots m$ và $b \\vdots m$', '$(a + b) \\vdots m$'],
    ['Liên hệ giữa $\\text{ƯCLN}(a,b)$ và $\\text{BCNN}(a,b)$', '$\\text{ƯCLN}(a,b) \\cdot \\text{BCNN}(a,b) = a \\cdot b$'],
  ],
  CHP_KNTT_6_03: [
    ['Tập hợp các số nguyên $\\mathbb{Z}$', 'Gồm số nguyên âm, số $0$ và số nguyên dương'],
    ['Số đối của số nguyên $a$', '$-a$ (với $a + (-a) = 0$)'],
    ['Quy tắc trừ hai số nguyên: $a - b$', '$a + (-b)$'],
    ['Tích hai số nguyên cùng dấu (cùng dương hoặc cùng âm)', 'Là một số nguyên dương ($> 0$)'],
    ['Tích hai số nguyên khác dấu', 'Là một số nguyên âm ($< 0$)'],
    ['Quy tắc bỏ dấu ngoặc có dấu "$-$" đằng trước', 'Phải đổi dấu tất cả số hạng trong ngoặc'],
  ],
  CHP_KNTT_6_04: [
    ['Chu vi và diện tích hình vuông cạnh $a$', '$C = 4a$, $S = a^2$'],
    ['Chu vi và diện tích hình chữ nhật kích thước $a, b$', '$C = 2(a+b)$, $S = a \\cdot b$'],
    ['Diện tích hình bình hành (cạnh đáy $a$, chiều cao $h$)', '$S = a \\cdot h$'],
    ['Diện tích hình thoi (hai đường chéo $d_1, d_2$)', '$S = \\frac{1}{2} d_1 \\cdot d_2$'],
    ['Diện tích hình thang (hai đáy $a, b$, chiều cao $h$)', '$S = \\frac{(a + b) \\cdot h}{2}$'],
    ['Số góc bằng $60^\\circ$ và số cạnh bằng nhau của tam giác đều', '$3$ cạnh bằng nhau, $3$ góc bằng $60^\\circ$'],
  ],
  CHP_KNTT_6_05: [
    ['Hình có vô số trục đối xứng và có tâm đối xứng', 'Hình tròn'],
    ['Số trục đối xứng của tam giác đều', '$3$ trục đối xứng'],
    ['Số trục đối xứng của hình vuông', '$4$ trục đối xứng'],
    ['Số trục đối xứng của hình chữ nhật (không phải hình vuông)', '$2$ trục đối xứng'],
    ['Số trục đối xứng của hình thang cân', '$1$ trục đối xứng'],
    ['Tâm đối xứng của hình bình hành là điểm nào?', 'Giao điểm hai đường chéo'],
  ],
  CHP_KNTT_6_07: [
    ['Điều kiện hai phân số bằng nhau: $\\frac{a}{b} = \\frac{c}{d}$', '$a \\cdot d = b \\cdot c$'],
    ['Tính chất cơ bản của phân số ($m \\neq 0$)', '$\\frac{a}{b} = \\frac{a \\cdot m}{b \\cdot m}$'],
    ['Cộng hai phân số cùng mẫu: $\\frac{a}{m} + \\frac{b}{m}$', '$\\frac{a + b}{m}$'],
    ['Nhân hai phân số: $\\frac{a}{b} \\cdot \\frac{c}{d}$', '$\\frac{a \\cdot c}{b \\cdot d}$'],
    ['Chia hai phân số: $\\frac{a}{b} : \\frac{c}{d} \\; (c \\neq 0)$', '$\\frac{a}{b} \\cdot \\frac{d}{c}$'],
    ['Tìm phân số $\\frac{m}{n}$ của một số $a$ cho trước', '$a \\cdot \\frac{m}{n}$'],
  ],
  CHP_KNTT_6_08: [
    ['Hai số thập phân đối nhau có tổng bằng mấy?', '$0$'],
    ['Nhân một số thập phân dương với $0,1$ hoặc $0,01$', 'Dịch dấu phẩy sang trái $1$ hoặc $2$ chữ số'],
    ['Tỉ số của hai số $a$ và $b$ ($b \\neq 0$)', '$\\frac{a}{b}$ hoặc $a : b$'],
    ['Tỉ số phần trăm của $a$ và $b$ ($b \\neq 0$)', '$\\frac{a}{b} \\cdot 100\\%$'],
    ['Quy tắc làm tròn số nếu chữ số bỏ đi đầu tiên $\\ge 5$', 'Cộng thêm $1$ vào chữ số hàng quy tròn'],
    ['Quy tắc làm tròn số nếu chữ số bỏ đi đầu tiên $< 5$', 'Giữ nguyên chữ số hàng quy tròn'],
  ],
  CHP_KNTT_6_09: [
    ['Qua hai điểm phân biệt $A$ và $B$ vẽ được mấy đường thẳng?', 'Có đúng $1$ đường thẳng đi qua $A$ và $B$'],
    ['Hai tia chung gốc tạo thành một đường thẳng', 'Hai tia đối nhau'],
    ['Điều kiện điểm $M$ là trung điểm đoạn thẳng $AB$', '$M$ nằm giữa $A, B$ và $MA = MB = \\frac{AB}{2}$'],
    ['Số đo của góc vuông và góc bẹt', 'Góc vuông $= 90^\\circ$, góc bẹt $= 180^\\circ$'],
    ['Đặc điểm của góc nhọn ($\\alpha$)', '$0^\\circ < \\alpha < 90^\\circ$'],
    ['Đặc điểm của góc tù ($\\alpha$)', '$90^\\circ < \\alpha < 180^\\circ$'],
  ],
  CHP_KNTT_6_10: [
    ['Dữ liệu số (cân nặng, điểm số, chiều cao...)', 'Dữ liệu định lượng'],
    ['Công thức xác suất thực nghiệm của sự kiện $A$ trong $n$ lần thử', '$P = \\frac{k}{n}$ ($k$ là số lần $A$ xảy ra)'],
    ['Khi thực hiện $n$ lần thử và $k=0$, xác suất thực nghiệm bằng?', '$0$'],
    ['Mục đích chính của biểu đồ cột kép', 'So sánh trực tiếp $2$ bộ dữ liệu cùng đối tượng'],
    ['Tổng tỉ lệ (hoặc số lần) của tất cả các kết quả có thể', 'Bằng tổng số lần thử $n$'],
    ['Nếu $k$ càng gần $n$ thì khả năng xảy ra của sự kiện như thế nào?', 'Khả năng xảy ra càng cao'],
  ],

  // ================= TOÁN 7 =================
  CHP_KNTT_7_01: [
    ['Định nghĩa số hữu tỉ (tập $\\mathbb{Q}$)', 'Số viết được dưới dạng phân số $\\frac{a}{b} \\; (a,b \\in \\mathbb{Z}, b \\neq 0)$'],
    ['Lũy thừa của một lũy thừa: $(x^m)^n$', '$x^{m \\cdot n}$'],
    ['Lũy thừa của một tích: $(x \\cdot y)^n$', '$x^n \\cdot y^n$'],
    ['Lũy thừa của một thương: $\\left(\\frac{x}{y}\\right)^n \\; (y \\neq 0)$', '$\\frac{x^n}{y^n}$'],
    ['Quy tắc chuyển vế khi giải đẳng thức', 'Chuyển vế một số hạng phải đổi dấu số hạng đó'],
    ['Mọi số nguyên $a$ có phải là số hữu tỉ không?', 'Có, vì $a = \\frac{a}{1}$'],
  ],
  CHP_KNTT_7_02: [
    ['Số thập phân vô hạn không tuần hoàn thuộc tập số nào?', 'Số vô tỉ (kí hiệu $\\mathbb{I}$)'],
    ['Tập hợp số thực $\\mathbb{R}$ gồm những số nào?', 'Số hữu tỉ $\\mathbb{Q}$ và số vô tỉ $\\mathbb{I}$'],
    ['Căn bậc hai số học của số không âm $a$', 'Số $x \\ge 0$ sao cho $x^2 = a$, kí hiệu $\\sqrt{a}$'],
    ['Bình phương của căn bậc hai số học: $(\\sqrt{a})^2 \\; (a \\ge 0)$', '$a$'],
    ['Giá trị tuyệt đối $|x|$ khi $x < 0$', '$-x$'],
    ['Với mọi số thực $x$, $|x|$ luôn như thế nào?', '$|x| \\ge 0$ và $|-x| = |x|$'],
  ],
  CHP_KNTT_7_03: [
    ['Tổng số đo của hai góc kề bù', '$180^\\circ$'],
    ['Tính chất của hai góc đối đỉnh', 'Hai góc đối đỉnh thì bằng nhau'],
    ['Điều kiện tia $Oz$ là tia phân giác của $\\widehat{xOy}$', 'Nằm giữa $Ox, Oy$ và $\\widehat{xOz} = \\widehat{zOy} = \\frac{1}{2}\\widehat{xOy}$'],
    ['Dấu hiệu nhận biết hai đường thẳng song song', 'Có cặp góc so le trong bằng nhau (hoặc đồng vị bằng nhau)'],
    ['Tiên đề Euclid qua điểm $M$ nằm ngoài đường thẳng $a$', 'Chỉ có $1$ đường thẳng qua $M$ và song song với $a$'],
    ['Hai đường thẳng cùng vuông góc với đường thẳng thứ ba', 'Chúng song song với nhau'],
  ],
  CHP_KNTT_7_04: [
    ['Tổng ba góc trong một tam giác', '$180^\\circ$'],
    ['Số đo góc ngoài của tam giác tại một đỉnh', 'Bằng tổng hai góc trong không kề với nó'],
    ['Ba trường hợp bằng nhau của hai tam giác thường', 'c.c.c, c.g.c, g.c.g'],
    ['Trường hợp bằng nhau đặc biệt của hai tam giác vuông', 'Cạnh huyền – góc nhọn hoặc Cạnh huyền – cạnh góc vuông'],
    ['Tính chất hai góc ở đáy của tam giác cân', 'Hai góc ở đáy bằng nhau'],
    ['Đường trung trực của đoạn thẳng $AB$', 'Vuông góc với $AB$ tại trung điểm của $AB$'],
  ],
  CHP_KNTT_7_05: [
    ['Tổng tỉ lệ phần trăm trên toàn bộ biểu đồ hình quạt tròn', '$100\\%$'],
    ['Biểu đồ thích hợp nhất để biểu diễn sự thay đổi theo thời gian', 'Biểu đồ đoạn thẳng'],
    ['Hai yêu cầu của dữ liệu thống kê thu thập được', 'Tính hợp lí và tính đại diện'],
    ['Muốn so sánh tỉ trọng từng phần so với tổng thể dùng biểu đồ nào?', 'Biểu đồ hình quạt tròn'],
    ['Khi dữ liệu có giá trị vượt quá giới hạn thực tế (VD: tỉ lệ $>100\\%$)', 'Dữ liệu không hợp lí (sai sót)'],
    ['Trong biểu đồ đoạn thẳng, trục ngang thường biểu diễn gì?', 'Các mốc thời gian'],
  ],
  CHP_KNTT_7_07: [
    ['Tính chất cơ bản của tỉ lệ thức $\\frac{a}{b} = \\frac{c}{d}$', '$a \\cdot d = b \\cdot c$'],
    ['Tính chất dãy tỉ số bằng nhau $\\frac{a}{b} = \\frac{c}{d}$', '$\\frac{a+c}{b+d} = \\frac{a-c}{b-d}$ (khi mẫu khác $0$)'],
    ['Công thức liên hệ $y$ tỉ lệ thuận với $x$ theo hệ số $k \\neq 0$', '$y = k \\cdot x$'],
    ['Tính chất hai đại lượng tỉ lệ thuận', '$\\frac{y_1}{x_1} = \\frac{y_2}{x_2} = k$'],
    ['Công thức $y$ tỉ lệ nghịch với $x$ theo hệ số $a \\neq 0$', '$y = \\frac{a}{x}$ hay $x \\cdot y = a$'],
    ['Tính chất hai đại lượng tỉ lệ nghịch', '$x_1 y_1 = x_2 y_2 = a$'],
  ],
  CHP_KNTT_7_08: [
    ['Bậc của đa thức một biến $P(x)$ đã thu gọn ($P \\neq 0$)', 'Số mũ lớn nhất của biến $x$ trong đa thức đó'],
    ['Điều kiện $a$ là nghiệm của đa thức $P(x)$', '$P(a) = 0$'],
    ['Hệ số tự do của đa thức $P(x) = a_n x^n + \\dots + a_1 x + a_0$', '$a_0$'],
    ['Nhân hai lũy thừa của biến $x$: $a x^m \\cdot b x^n$', '$(a \\cdot b) x^{m+n}$'],
    ['Đa thức bậc $0$ là gì?', 'Một số thực khác $0$'],
    ['Giá trị của $P(1)$ đối với đa thức $P(x)$ luôn bằng gì?', 'Tổng tất cả các hệ số của đa thức $P(x)$'],
  ],
  CHP_KNTT_7_09: [
    ['Biến cố luôn xảy ra trong mọi phép thử', 'Biến cố chắc chắn ($P = 1$)'],
    ['Biến cố không bao giờ xảy ra', 'Biến cố không thể ($P = 0$)'],
    ['Giá trị xác suất $P(A)$ của mọi biến cố bất kì', '$0 \\le P(A) \\le 1$'],
    ['Phép thử có $n$ kết quả có khả năng xảy ra như nhau ($A$ là $1$ kết quả)', '$P(A) = \\frac{1}{n}$'],
    ['Xác suất rút trúng $1$ tấm thẻ từ hộp $10$ thẻ giống nhau', '$\\frac{1}{10}$ hay $0,1$'],
    ['Biến cố có khả năng xảy ra cao hơn thì xác suất của nó thế nào?', 'Xác suất lớn hơn'],
  ],
  CHP_KNTT_7_10: [
    ['Quan hệ giữa góc và cạnh đối diện trong một tam giác', 'Góc lớn hơn đối diện với cạnh lớn hơn'],
    ['Trong đường vuông góc và các đường xiên kẻ từ một điểm', 'Đường vuông góc là đường ngắn nhất'],
    ['Bất đẳng thức tam giác với ba cạnh $a, b, c$', '$|b - c| < a < b + c$'],
    ['Giao điểm ba đường trung tuyến (Trọng tâm $G$) cách đỉnh bằng?', '$\\frac{2}{3}$ độ dài đường trung tuyến đi qua đỉnh đó'],
    ['Giao điểm ba đường cao của tam giác gọi là gì?', 'Trực tâm'],
    ['Điểm cách đều ba đỉnh của tam giác là giao điểm của?', 'Ba đường trung trực'],
  ],
  CHP_KNTT_7_11: [
    ['Diện tích xung quanh hình hộp chữ nhật (đáy $a,b$, cao $c$)', '$S_{xq} = 2(a + b)c$'],
    ['Thể tích hình hộp chữ nhật kích thước $a, b, c$', '$V = a \\cdot b \\cdot c$'],
    ['Diện tích xung quanh và thể tích hình lập phương cạnh $a$', '$S_{xq} = 4a^2$, $V = a^3$'],
    ['Diện tích xung quanh hình lăng trụ đứng (chu vi đáy $C$, cao $h$)', '$S_{xq} = C \\cdot h$'],
    ['Thể tích hình lăng trụ đứng (diện tích đáy $S_{\\text{đáy}}$, cao $h$)', '$V = S_{\\text{đáy}} \\cdot h$'],
    ['Hình dạng các mặt bên của hình lăng trụ đứng', 'Hình chữ nhật'],
  ],

  // ================= TOÁN 8 =================
  CHP_KNTT_8_01: [
    ['Hai đơn thức đồng dạng ($\\neq 0$)', 'Cùng phần biến (có cùng số mũ từng biến)'],
    ['Bậc của đơn thức $2x^3 y^2 z$', '$3 + 2 + 1 = 6$'],
    ['Bậc của một đa thức (đã thu gọn, khác $0$)', 'Bậc cao nhất của các hạng tử trong đa thức'],
    ['Quy tắc nhân đơn thức với đa thức: $A(B + C)$', '$AB + AC$'],
    ['Quy tắc nhân hai đa thức: $(A + B)(C + D)$', '$AC + AD + BC + BD$'],
    ['Chia đa thức cho đơn thức ($C \\neq 0$): $(A + B) : C$', '$A : C + B : C$'],
  ],
  CHP_KNTT_8_02: [
    ['Bình phương của một tổng: $(A + B)^2$', '$A^2 + 2AB + B^2$'],
    ['Bình phương của một hiệu: $(A - B)^2$', '$A^2 - 2AB + B^2$'],
    ['Hiệu hai bình phương: $A^2 - B^2$', '$(A - B)(A + B)$'],
    ['Lập phương của một tổng: $(A + B)^3$', '$A^3 + 3A^2B + 3AB^2 + B^3$'],
    ['Lập phương của một hiệu: $(A - B)^3$', '$A^3 - 3A^2B + 3AB^2 - B^3$'],
    ['Tổng hai lập phương: $A^3 + B^3$', '$(A + B)(A^2 - AB + B^2)$'],
    ['Hiệu hai lập phương: $A^3 - B^3$', '$(A - B)(A^2 + AB + B^2)$'],
  ],
  CHP_KNTT_8_03: [
    ['Tổng số đo bốn góc trong một tứ giác', '$360^\\circ$'],
    ['Tính chất đặc trưng hai đường chéo của hình thang cân', 'Hai đường chéo bằng nhau'],
    ['Dấu hiệu nhận biết hình bình hành qua đường chéo', 'Hai đường chéo cắt nhau tại trung điểm mỗi đường'],
    ['Hình bình hành có hai đường chéo bằng nhau (hoặc $1$ góc vuông)', 'Hình chữ nhật'],
    ['Hình bình hành có hai đường chéo vuông góc với nhau', 'Hình thoi'],
    ['Hình chữ nhật có hai cạnh kề bằng nhau (hoặc $2$ chéo vuông góc)', 'Hình vuông'],
  ],
  CHP_KNTT_8_04: [
    ['Định lí Thalès trong $\\triangle ABC$ khi $MN \\parallel BC$', '$\\frac{AM}{AB} = \\frac{AN}{AC}$ và $\\frac{AM}{MB} = \\frac{AN}{NC}$'],
    ['Khi đường thẳng cắt 2 cạnh định ra đoạn tương ứng tỉ lệ', 'Song song với cạnh thứ ba (Thalès đảo)'],
    ['Đường trung bình của tam giác nối gì với gì?', 'Trung điểm hai cạnh của tam giác'],
    ['Tính chất đường trung bình $MN$ ứng với cạnh $BC$', '$MN \\parallel BC$ và $MN = \\frac{1}{2} BC$'],
    ['Tính chất đường phân giác $AD$ của $\\triangle ABC$ ($D \\in BC$)', '$\\frac{DB}{DC} = \\frac{AB}{AC}$'],
  ],
  CHP_KNTT_8_05: [
    ['Dữ liệu số chỉ nhận các giá trị hữu hạn / đếm được (VD: số học sinh)', 'Dữ liệu số rời rạc'],
    ['Dữ liệu số nhận mọi giá trị trong một khoảng (VD: chiều cao)', 'Dữ liệu số liên tục'],
    ['Muốn biểu diễn tỉ lệ phần trăm các thành phần của tổng thể', 'Biểu đồ hình quạt tròn'],
    ['Muốn theo dõi sự biến thiên tăng/giảm theo thời gian', 'Biểu đồ đoạn thẳng'],
    ['Muốn so sánh số lượng tuyệt đối giữa các nhóm', 'Biểu đồ cột (hoặc cột kép)'],
  ],
  CHP_KNTT_8_07: [
    ['Điều kiện xác định của phân thức $\\frac{A}{B}$', '$B \\neq 0$'],
    ['Điều kiện hai phân thức bằng nhau: $\\frac{A}{B} = \\frac{C}{D}$', '$A \\cdot D = B \\cdot C$'],
    ['Cộng hai phân thức cùng mẫu: $\\frac{A}{M} + \\frac{B}{M}$', '$\\frac{A + B}{M}$'],
    ['Nhân hai phân thức: $\\frac{A}{B} \\cdot \\frac{C}{D}$', '$\\frac{A \\cdot C}{B \\cdot D}$'],
    ['Chia hai phân thức: $\\frac{A}{B} : \\frac{C}{D} \\; (C \\neq 0)$', '$\\frac{A}{B} \\cdot \\frac{D}{C}$'],
    ['Quy tắc đổi dấu phân thức: $\\frac{A}{B}$', '$\\frac{-A}{-B} = -\\frac{-A}{B}$'],
  ],
  CHP_KNTT_8_08: [
    ['Dạng tổng quát phương trình bậc nhất một ẩn', '$ax + b = 0 \\; (a \\neq 0)$'],
    ['Nghiệm của phương trình bậc nhất $ax + b = 0 \\; (a \\neq 0)$', '$x = -\\frac{b}{a}$'],
    ['Dạng tổng quát hàm số bậc nhất', '$y = ax + b \\; (a \\neq 0)$'],
    ['Điều kiện 2 đường thẳng $y=ax+b$ và $y=a\'x+b\'$ song song', '$a = a\'$ và $b \\neq b\'$'],
    ['Điều kiện 2 đường thẳng $y=ax+b$ và $y=a\'x+b\'$ cắt nhau', '$a \\neq a\'$'],
    ['Giao điểm của đồ thị $y = ax + b$ với trục tung $Oy$', '$(0; b)$'],
  ],
  CHP_KNTT_8_09: [
    ['Xác suất lí thuyết của biến cố $E$ (các kết quả đồng khả năng)', '$P(E) = \\frac{n(E)}{n(\\Omega)}$'],
    ['Kí hiệu $n(E)$ trong công thức tính xác suất là gì?', 'Số kết quả thuận lợi cho biến cố $E$'],
    ['Khi số phép thử $n$ càng lớn, xác suất thực nghiệm tiến gần tới đâu?', 'Xác suất lí thuyết $P(E)$'],
    ['Xác suất của biến cố không thể bằng mấy?', '$0$'],
    ['Xác suất của biến cố chắc chắn bằng mấy?', '$1$'],
    ['Gieo một con xúc xắc cân đối $6$ mặt, xác suất ra mặt chẵn', '$\\frac{3}{6} = \\frac{1}{2}$'],
  ],
  CHP_KNTT_8_10: [
    ['Nếu $\\triangle A\'B\'C\' \\backsim \\triangle ABC$ theo tỉ số $k$', '$\\frac{A\'B\'}{AB} = \\frac{B\'C\'}{BC} = \\frac{C\'A\'}{CA} = k$'],
    ['Ba trường hợp đồng dạng của hai tam giác thường', 'c.c.c, c.g.c, g.g'],
    ['Tỉ số hai cạnh góc vuông tương ứng hoặc góc nhọn của 2 tam giác vuông', 'Hai tam giác vuông đồng dạng (g.g)'],
    ['Cạnh huyền và cạnh góc vuông tỉ lệ', 'Trường hợp đồng dạng đặc biệt của tam giác vuông'],
    ['Định lí Pythagore trong $\\triangle ABC$ vuông tại $A$', '$BC^2 = AB^2 + AC^2$'],
    ['Tỉ số diện tích của 2 tam giác đồng dạng tỉ số $k$', '$k^2$'],
  ],
  CHP_KNTT_8_11: [
    ['Mặt đáy của hình chóp tam giác đều là hình gì?', 'Tam giác đều'],
    ['Mặt đáy của hình chóp tứ giác đều là hình gì?', 'Hình vuông'],
    ['Các mặt bên của hình chóp đều là hình gì?', 'Các tam giác cân bằng nhau'],
    ['Diện tích xung quanh hình chóp đều (nửa chu vi đáy $p$, trung đoạn $d$)', '$S_{xq} = p \\cdot d$'],
    ['Thể tích hình chóp đều (diện tích đáy $S$, chiều cao $h$)', '$V = \\frac{1}{3} S \\cdot h$'],
    ['Trung đoạn của hình chóp đều là đường nào?', 'Đường cao của một mặt bên kẻ từ đỉnh chóp'],
  ],

  // ================= TOÁN 9 =================
  CHP_KNTT_9_01: [
    ['Dạng tổng quát phương trình bậc nhất hai ẩn $x, y$', '$ax + by = c$ ($a \\neq 0$ hoặc $b \\neq 0$)'],
    ['Hai phương pháp giải hệ phương trình bậc nhất hai ẩn', 'Phương pháp thế và Cộng đại số'],
    ['Nghiệm của phương trình tích $A(x) \\cdot B(x) = 0$', '$A(x) = 0$ hoặc $B(x) = 0$'],
    ['Bước bắt buộc đầu tiên khi giải phương trình chứa ẩn ở mẫu', 'Tìm điều kiện xác định (ĐKXĐ) cho mẫu khác $0$'],
    ['Bước cuối cùng sau khi giải phương trình chứa ẩn ở mẫu', 'Đối chiếu nghiệm tìm được với ĐKXĐ'],
    ['Mỗi nghiệm của phương trình $ax + by = c$ biểu diễn hình học là?', 'Một điểm thuộc đường thẳng $ax + by = c$'],
  ],
  CHP_KNTT_9_02: [
    ['Cộng cả hai vế của bất đẳng thức $a < b$ với cùng số $c$', '$a + c < b + c$ (giữ nguyên chiều)'],
    ['Nhân hai vế $a < b$ với số âm $c < 0$', '$ac > bc$ (phải đổi chiều)'],
    ['Dạng tổng quát bất phương trình bậc nhất một ẩn', '$ax + b > 0$ (hoặc $<, \\ge, \\le$) với $a \\neq 0$'],
    ['Giải bất phương trình $ax + b > 0$ khi $a < 0$', '$x < -\\frac{b}{a}$'],
    ['Tính chất bắc cầu của bất đẳng thức', 'Nếu $a < b$ và $b < c$ thì $a < c$'],
    ['Nhân hai vế $a < b$ với số dương $c > 0$', '$ac < bc$ (giữ nguyên chiều)'],
  ],
  CHP_KNTT_9_03: [
    ['Điều kiện xác định (có nghĩa) của căn thức bậc hai $\\sqrt{A}$', '$A \\ge 0$'],
    ['Hằng đẳng thức căn bậc hai: $\\sqrt{A^2}$', '$|A|$'],
    ['Khai phương một tích ($a \\ge 0, b \\ge 0$): $\\sqrt{a \\cdot b}$', '$\\sqrt{a} \\cdot \\sqrt{b}$'],
    ['Khai phương một thương ($a \\ge 0, b > 0$): $\\sqrt{\\frac{a}{b}}$', '$\\frac{\\sqrt{a}}{\\sqrt{b}}$'],
    ['Đưa thừa số ra ngoài dấu căn ($B \\ge 0$): $\\sqrt{A^2 B}$', '$|A|\\sqrt{B}$'],
    ['Trục căn thức ở mẫu $\\frac{A}{\\sqrt{B}} \\; (B > 0)$', '$\\frac{A\\sqrt{B}}{B}$'],
    ['Căn bậc ba của mọi số thực $A$: $\\sqrt[3]{A^3}$', '$A$ (xác định với mọi $A \\in \\mathbb{R}$)'],
  ],
  CHP_KNTT_9_04: [
    ['Tỉ số lượng giác $\\sin\\alpha$ trong tam giác vuông', '$\\frac{\\text{Cạnh đối}}{\\text{Cạnh huyền}}$'],
    ['Tỉ số lượng giác $\\cos\\alpha$ trong tam giác vuông', '$\\frac{\\text{Cạnh kề}}{\\text{Cạnh huyền}}$'],
    ['Tỉ số lượng giác $\\tan\\alpha$ và $\\cot\\alpha$', '$\\tan\\alpha = \\frac{\\text{đối}}{\\text{kề}}$, $\\cot\\alpha = \\frac{\\text{kề}}{\\text{đối}}$'],
    ['Hai góc phụ nhau ($\\alpha + \\beta = 90^\\circ$)', '$\\sin\\alpha = \\cos\\beta$, $\\tan\\alpha = \\cot\\beta$'],
    ['Hệ thức cơ bản giữa $\\sin\\alpha$ và $\\cos\\alpha$', '$\\sin^2\\alpha + \\cos^2\\alpha = 1$'],
    ['Hệ thức cạnh góc vuông $b$ theo cạnh huyền $a$', '$b = a \\cdot \\sin B = a \\cdot \\cos C$'],
  ],
  CHP_KNTT_9_05: [
    ['Trong các dây của đường tròn $(O; R)$, dây nào lớn nhất?', 'Đường kính (dài $2R$)'],
    ['Điều kiện để đường thẳng $a$ tiếp xúc với đường tròn $(O; R)$', 'Khoảng cách $d(O, a) = R$'],
    ['Tính chất tiếp tuyến tại tiếp điểm $A$ của $(O; R)$', 'Vuông góc với bán kính $OA$ tại $A$'],
    ['Tính chất hai tiếp tuyến $MA, MB$ cắt nhau tại $M$', '$MA = MB$, $MO$ là phân giác $\\widehat{AMB}$'],
    ['Công thức độ dài cung tròn $n^\\circ$ bán kính $R$', '$l = \\frac{\\pi R n}{180}$'],
    ['Công thức diện tích hình quạt tròn $n^\\circ$ bán kính $R$', '$S_q = \\frac{\\pi R^2 n}{360}$'],
  ],
  CHP_KNTT_9_07: [
    ['Hình dạng và tính đối xứng đồ thị $y = ax^2 \\; (a \\neq 0)$', 'Parabol đi qua $O(0;0)$, nhận trục $Oy$ làm trục đối xứng'],
    ['Công thức biệt thức $\\Delta$ của $ax^2 + bx + c = 0 \\; (a \\neq 0)$', '$\\Delta = b^2 - 4ac$'],
    ['Nghiệm khi $\\Delta > 0$', '$x_{1,2} = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}$'],
    ['Nghiệm kép khi $\\Delta = 0$', '$x_1 = x_2 = -\\frac{b}{2a}$'],
    ['Định lí Viète ($\\Delta \\ge 0$)', '$x_1 + x_2 = -\\frac{b}{a}$ và $x_1 x_2 = \\frac{c}{a}$'],
    ['Nhẩm nghiệm nhanh khi $a + b + c = 0$', '$x_1 = 1$, $x_2 = \\frac{c}{a}$'],
    ['Nhẩm nghiệm nhanh khi $a - b + c = 0$', '$x_1 = -1$, $x_2 = -\\frac{c}{a}$'],
  ],
  CHP_KNTT_9_08: [
    ['Tần số tương đối $f_i$ của giá trị có tần số $m_i$ (cỡ mẫu $N$)', '$f_i = \\frac{m_i}{N} \\cdot 100\\%$'],
    ['Tổng tần số tương đối của tất cả giá trị trong mẫu dữ liệu', '$100\\%$'],
    ['Tổng các tần số $m_1 + m_2 + \\dots + m_k$', 'Bằng cỡ mẫu $N$'],
    ['Kí hiệu nửa khoảng nhóm số liệu ghép nhóm', '$[a_i; a_{i+1})$ ($a_i$ là đầu mút trái, không gồm $a_{i+1}$)'],
    ['Độ rộng của nhóm $[a_i; a_{i+1})$', '$a_{i+1} - a_i$'],
    ['Biểu đồ biểu diễn bảng tần số tương đối ghép nhóm', 'Biểu đồ tần số tương đối ghép nhóm dạng cột hoặc đoạn thẳng'],
  ],
  CHP_KNTT_9_09: [
    ['Tập hợp tất cả kết quả có thể xảy ra của phép thử', 'Không gian mẫu (kí hiệu $\\Omega$)'],
    ['Công thức tính xác suất của biến cố $A$ (kết quả đồng khả năng)', '$P(A) = \\frac{n(A)}{n(\\Omega)}$'],
    ['Số phần tử không gian mẫu khi gieo $2$ đồng xu cân đối', '$n(\\Omega) = 4$'],
    ['Số phần tử không gian mẫu khi gieo $2$ con xúc xắc cân đối', '$n(\\Omega) = 36$'],
    ['Xác suất khi lấy ngẫu nhiên $1$ bi đỏ từ hộp $3$ bi đỏ, $5$ bi xanh', '$\\frac{3}{8}$'],
    ['Tổng xác suất của hai biến cố đối nhau ($A$ và $\\bar{A}$)', '$P(A) + P(\\bar{A}) = 1$'],
  ],
  CHP_KNTT_9_10: [
    ['Liên hệ góc nội tiếp và số đo cung bị chắn', 'Bằng $\\frac{1}{2}$ số đo cung bị chắn'],
    ['Số đo góc nội tiếp chắn nửa đường tròn', '$90^\\circ$ (góc vuông)'],
    ['Tính chất tổng hai góc đối của tứ giác nội tiếp', '$180^\\circ$'],
    ['Tâm đường tròn ngoại tiếp tam giác vuông nằm ở đâu?', 'Trung điểm của cạnh huyền'],
    ['Bán kính đường tròn ngoại tiếp tam giác đều cạnh $a$', '$R = \\frac{a\\sqrt{3}}{3}$'],
    ['Bán kính đường tròn nội tiếp tam giác đều cạnh $a$', '$r = \\frac{a\\sqrt{3}}{6}$'],
  ],
  CHP_KNTT_9_11: [
    ['Diện tích xung quanh hình trụ (bán kính đáy $R$, cao $h$)', '$S_{xq} = 2\\pi R h$'],
    ['Thể tích hình trụ (bán kính đáy $R$, cao $h$)', '$V = \\pi R^2 h$'],
    ['Diện tích xung quanh hình nón (bán kính $R$, đường sinh $l$)', '$S_{xq} = \\pi R l$'],
    ['Thể tích hình nón (bán kính $R$, cao $h$)', '$V = \\frac{1}{3}\\pi R^2 h$'],
    ['Diện tích mặt cầu (bán kính $R$)', '$S = 4\\pi R^2$'],
    ['Thể tích hình cầu (bán kính $R$)', '$V = \\frac{4}{3}\\pi R^3$'],
  ],

  // ================= ÔN THI VÀO 10 =================
  CHP_NC_ONTHI10_ROOT: [
    ['Điều kiện xác định $\\sqrt{A}$ và hằng đẳng thức $\\sqrt{A^2}$', '$A \\ge 0$ và $\\sqrt{A^2} = |A|$'],
    ['Định lí Viète cho $ax^2 + bx + c = 0 \\; (\\Delta \\ge 0)$', '$x_1 + x_2 = -\\frac{b}{a}$, $x_1 x_2 = \\frac{c}{a}$'],
    ['Góc nội tiếp bằng bao nhiêu cung bị chắn?', 'Bằng $\\frac{1}{2}$ số đo cung bị chắn'],
    ['Tổng hai góc đối của tứ giác nội tiếp', '$180^\\circ$'],
    ['Tính chất hai tiếp tuyến cắt nhau $MA, MB$', '$MA = MB$, $MO$ là phân giác $\\widehat{AMB}$'],
    ['Công thức hệ thức lượng $\\sin^2\\alpha + \\cos^2\\alpha$', '$1$'],
    ['Diện tích mặt cầu và thể tích hình cầu bán kính $R$', '$S = 4\\pi R^2$, $V = \\frac{4}{3}\\pi R^3$'],
    ['Nhẩm nghiệm $ax^2+bx+c=0$ khi $a+b+c=0$', '$x_1 = 1$, $x_2 = \\frac{c}{a}$'],
  ],
};

const sql = ['DELETE FROM chapter_flashcards WHERE id LIKE \'FC_SEED_%\';'];
let totalCards = 0;

for (const [chapterId, pairs] of Object.entries(DATA)) {
  pairs.forEach(([cardA, cardB], idx) => {
    validateInlineMath(cardA, `${chapterId}#${idx + 1}A`);
    validateInlineMath(cardB, `${chapterId}#${idx + 1}B`);
    const id = `FC_SEED_${chapterId.replace(/[^A-Z0-9]/gi, '_')}_${String(idx + 1).padStart(2, '0')}`;
    sql.push(
      `INSERT OR REPLACE INTO chapter_flashcards (id, chapter_id, card_a, card_b, sort_order) VALUES ('${esc(id)}', '${esc(chapterId)}', '${esc(cardA)}', '${esc(cardB)}', ${idx + 1});`
    );
    totalCards++;
  });
}

fs.mkdirSync('seeds', { recursive: true });
fs.writeFileSync('seeds/flashcards_6_7_8_9.sql', sql.join('\n') + '\n', 'utf8');
console.log(`Validated KaTeX & generated ${totalCards} flashcard pairs across ${Object.keys(DATA).length} chapters!`);
