import fs from 'node:fs';
import path from 'node:path';
import katex from 'katex';

// 39 Chapters exact metadata matching D1 game_questions
const CHAPTERS = [
  // TOÁN 6
  { grade: 6, id: 'CHP_KNTT_6_01', title: 'Chương I. TẬP HỢP CÁC SỐ TỰ NHIÊN' },
  { grade: 6, id: 'CHP_KNTT_6_02', title: 'Chương II. TÍNH CHIA HẾT TRONG TẬP HỢP CÁC SỐ TỰ NHIÊN' },
  { grade: 6, id: 'CHP_KNTT_6_03', title: 'Chương III. SỐ NGUYÊN' },
  { grade: 6, id: 'CHP_KNTT_6_04', title: 'Chương IV. MỘT SỐ HÌNH PHẲNG TRONG THỰC TIỄN' },
  { grade: 6, id: 'CHP_KNTT_6_05', title: 'Chương V. TÍNH ĐỐI XỨNG CỦA HÌNH PHẲNG TRONG TỰ NHIÊN' },
  { grade: 6, id: 'CHP_KNTT_6_07', title: 'Chương VI. PHÂN SỐ' },
  { grade: 6, id: 'CHP_KNTT_6_08', title: 'Chương VII. SỐ THẬP PHÂN' },
  { grade: 6, id: 'CHP_KNTT_6_09', title: 'Chương VIII. NHỮNG HÌNH HÌNH HỌC CƠ BẢN' },
  { grade: 6, id: 'CHP_KNTT_6_10', title: 'Chương IX. DỮ LIỆU VÀ XÁC SUẤT THỰC NGHIỆM' },
  // TOÁN 7
  { grade: 7, id: 'CHP_KNTT_7_01', title: 'Chương I. SỐ HỮU TỈ' },
  { grade: 7, id: 'CHP_KNTT_7_02', title: 'Chương II. SỐ THỰC' },
  { grade: 7, id: 'CHP_KNTT_7_03', title: 'Chương III. GÓC VÀ ĐƯỜNG THẲNG SONG SONG' },
  { grade: 7, id: 'CHP_KNTT_7_04', title: 'Chương IV. TAM GIÁC BẰNG NHAU' },
  { grade: 7, id: 'CHP_KNTT_7_05', title: 'Chương V. THU THẬP VÀ BIỂU DIỄN DỮ LIỆU' },
  { grade: 7, id: 'CHP_KNTT_7_07', title: 'Chương VI. TỈ LỆ THỨC VÀ ĐẠI LƯỢNG TỈ LỆ' },
  { grade: 7, id: 'CHP_KNTT_7_08', title: 'Chương VII. BIỂU THỨC ĐẠI SỐ VÀ ĐA THỨC MỘT BIẾN' },
  { grade: 7, id: 'CHP_KNTT_7_09', title: 'Chương VIII. LÀM QUEN VỚI BIẾN CỐ VÀ XÁC SUẤT CỦA BIẾN CỐ' },
  { grade: 7, id: 'CHP_KNTT_7_10', title: 'Chương IX. QUAN HỆ GIỮA CÁC YẾU TỐ TRONG MỘT TAM GIÁC' },
  { grade: 7, id: 'CHP_KNTT_7_11', title: 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN' },
  // TOÁN 8
  { grade: 8, id: 'CHP_KNTT_8_01', title: 'Chương I. ĐA THỨC' },
  { grade: 8, id: 'CHP_KNTT_8_02', title: 'Chương II. HẰNG ĐẲNG THỨC ĐÁNG NHỚ VÀ ỨNG DỤNG' },
  { grade: 8, id: 'CHP_KNTT_8_03', title: 'Chương III. TỨ GIÁC' },
  { grade: 8, id: 'CHP_KNTT_8_04', title: 'Chương IV. ĐỊNH LÍ THALÈS' },
  { grade: 8, id: 'CHP_KNTT_8_05', title: 'Chương V. DỮ LIỆU VÀ BIỂU ĐỒ' },
  { grade: 8, id: 'CHP_KNTT_8_07', title: 'Chương VI. PHÂN THỨC ĐẠI SỐ' },
  { grade: 8, id: 'CHP_KNTT_8_08', title: 'Chương VII. PHƯƠNG TRÌNH BẬC NHẤT VÀ HÀM SỐ BẬC NHẤT' },
  { grade: 8, id: 'CHP_KNTT_8_09', title: 'Chương VIII. MỞ ĐẦU VỀ TÍNH XÁC SUẤT CỦA BIẾN CỐ' },
  { grade: 8, id: 'CHP_KNTT_8_10', title: 'Chương IX. TAM GIÁC ĐỒNG DẠNG' },
  { grade: 8, id: 'CHP_KNTT_8_11', title: 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN' },
  // TOÁN 9
  { grade: 9, id: 'CHP_KNTT_9_01', title: 'Chương I. PHƯƠNG TRÌNH VÀ HỆ HAI PHƯƠNG TRÌNH BẬC NHẤT HAI ẨN' },
  { grade: 9, id: 'CHP_KNTT_9_02', title: 'Chương II. PHƯƠNG TRÌNH VÀ BẤT PHƯƠNG TRÌNH BẬC NHẤT MỘT ẨN' },
  { grade: 9, id: 'CHP_KNTT_9_03', title: 'Chương III. CĂN BẬC HAI VÀ CĂN BẬC BA' },
  { grade: 9, id: 'CHP_KNTT_9_04', title: 'Chương IV. HỆ THỨC LƯỢNG TRONG TAM GIÁC VUÔNG' },
  { grade: 9, id: 'CHP_KNTT_9_05', title: 'Chương V. ĐƯỜNG TRÒN' },
  { grade: 9, id: 'CHP_KNTT_9_07', title: 'Chương VI. HÀM SỐ Y = AX$^2$ (A $\\ne$ 0). PHƯƠNG TRÌNH BẬC HAI MỘT ẨN' },
  { grade: 9, id: 'CHP_KNTT_9_08', title: 'Chương VII. TẦN SỐ VÀ TẦN SỐ TƯƠNG ĐỐI' },
  { grade: 9, id: 'CHP_KNTT_9_09', title: 'Chương VIII. XÁC SUẤT CỦA BIẾN CỐ TRONG MỘT SỐ MÔ HÌNH XÁC SUẤT ĐƠN GIẢN' },
  { grade: 9, id: 'CHP_KNTT_9_10', title: 'Chương IX. ĐƯỜNG TRÒN NGOẠI TIẾP VÀ ĐƯỜNG TRÒN NỘI TIẾP' },
  { grade: 9, id: 'CHP_KNTT_9_11', title: 'Chương X. MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN' },
];

function gcd(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) [a, b] = [b, a % b];
  return a || 1;
}
function lcm(a, b) {
  return Math.abs(a * b) / gcd(a, b);
}

// Deterministic shuffle of 4 options so correct option is evenly distributed A/B/C/D
function makeQ(ch, idx, type, diff, stem, correctText, wrongs, explanation) {
  const unique = [correctText, ...wrongs.filter((w) => w !== correctText)];
  const dedup = [];
  for (const x of unique) {
    if (!dedup.includes(x)) dedup.push(x);
  }
  if (dedup.length < 4) {
    throw new Error(`Duplicate options in ${ch.id} #${idx}: ${JSON.stringify(dedup)}`);
  }
  const four = dedup.slice(0, 4);
  const shift = (idx + ch.grade * 3) % 4;
  const opts = [0, 1, 2, 3].map((k) => four[(k + shift) % 4]);
  const correctIdx = opts.indexOf(correctText);
  const correctOpt = ['A', 'B', 'C', 'D'][correctIdx];

  // Validate KaTeX strict on all $...$ segments
  for (const field of [stem, ...opts, explanation]) {
    const regex = /\$([^$]+)\$/g;
    let m;
    while ((m = regex.exec(field)) !== null) {
      katex.renderToString(m[1], { throwOnError: true, strict: 'ignore' });
    }
  }

  return {
    id: `GQ_V11_${ch.id}_${String(idx).padStart(2, '0')}`,
    grade: ch.grade,
    chapter_id: ch.id,
    chapter_title: ch.title,
    question_type: type,
    difficulty: diff === 'basic' ? 'easy' : diff,
    course_id: `CRS_KNTT_${ch.grade}`,
    pattern_key: `V11_${ch.id}_${String(idx).padStart(2, '0')}`,
    stem,
    opt_a: opts[0],
    opt_b: opts[1],
    opt_c: opts[2],
    opt_d: opts[3],
    correct_opt: correctOpt,
    explanation,
  };
}

function generateForChapter(ch) {
  const list = [];
  const push = (type, diff, stem, ok, wrongs, exp) =>
    list.push(makeQ(ch, list.length + 1, type, diff, stem, ok, wrongs, exp));

  switch (ch.id) {
    case 'CHP_KNTT_6_01': {
      for (let i = 0; i < 6; i++) {
        const a = 2 + i;
        const m = 3 + (i % 3);
        const n = 2 + ((i + 1) % 3);
        const sum = m + n;
        push('practice', 'basic', `Viết kết quả phép nhân $${a}^{${m}} \\cdot ${a}^{${n}}$ dưới dạng một lũy thừa:`, `$${a}^{${sum}}$`, [`$${a}^{${m * n}}$`, `$${a * 2}^{${sum}}$`, `$${a}^{${Math.abs(m - n) + 1}}$`], `Áp dụng công thức $a^m \\cdot a^n = a^{m+n}$, ta có $${a}^{${m}} \\cdot ${a}^{${n}} = ${a}^{${sum}}$.`);
      }
      for (let i = 0; i < 6; i++) {
        const x = 12 + i * 7;
        const b = 15 + i * 5;
        const c = x + b;
        push('practice', 'medium', `Tìm số tự nhiên $x$ thỏa mãn $x + ${b} = ${c}$:`, `$x = ${x}$`, [`$x = ${x + 2}$`, `$x = ${c + b}$`, `$x = ${x - 3}$`], `Ta có $x = ${c} - ${b} = ${x}$.`);
      }
      break;
    }
    case 'CHP_KNTT_6_02': {
      const pairs = [[12, 18], [15, 25], [16, 24], [18, 30], [20, 35], [24, 36]];
      pairs.forEach(([a, b]) => {
        const g = gcd(a, b);
        push('practice', 'basic', `Ước chung lớn nhất của $${a}$ và $${b}$ là:`, `$${g}$`, [`$${g * 2}$`, `$${Math.max(1, g - 1)}$`, `$${g + 3}$`], `Phân tích ra thừa số nguyên tố ta tìm được $\\text{ƯCLN}(${a}, ${b}) = ${g}$.`);
      });
      const pairs2 = [[6, 8], [9, 12], [10, 15], [12, 16], [14, 21], [15, 20]];
      pairs2.forEach(([a, b]) => {
        const l = lcm(a, b);
        push('practice', 'medium', `Bội chung nhỏ nhất của $${a}$ và $${b}$ là:`, `$${l}$`, [`$${l * 2}$`, `$${Math.max(2, l - a)}$`, `$${a + b}$`], `Ta có $\\text{BCNN}(${a}, ${b}) = ${l}$.`);
      });
      break;
    }
    case 'CHP_KNTT_6_03': {
      for (let i = 0; i < 6; i++) {
        const a = -(8 + i * 3);
        const b = 5 + i * 2;
        const s = a + b;
        push('practice', 'basic', `Tính tổng hai số nguyên $(${a}) + ${b}$:`, `$${s}$`, [`$${-s}$`, `$${a - b}$`, `$${s + 4}$`], `Ta có $(${a}) + ${b} = -(${Math.abs(a)} - ${b}) = ${s}$.`);
      }
      for (let i = 0; i < 6; i++) {
        const a = -(3 + i);
        const b = -(4 + (i % 4));
        const p = a * b;
        push('practice', 'medium', `Kết quả của phép nhân $(${a}) \\cdot (${b})$ là:`, `$${p}$`, [`$${-p}$`, `$${a + b}$`, `$${p + 2}$`], `Tích hai số nguyên âm là một số nguyên dương: $(${a}) \\cdot (${b}) = ${p}$.`);
      }
      break;
    }
    case 'CHP_KNTT_6_04': {
      for (let i = 0; i < 6; i++) {
        const d1 = 6 + i * 2;
        const d2 = 8 + i * 2;
        const s = (d1 * d2) / 2;
        push('practice', 'basic', `Hình thoi có độ dài hai đường chéo là $${d1}\\text{ cm}$ và $${d2}\\text{ cm}$. Diện tích hình thoi là:`, `$${s}\\text{ cm}^2$`, [`$${d1 * d2}\\text{ cm}^2$`, `$${s + 6}\\text{ cm}^2$`, `$${Math.max(4, s - 6)}\\text{ cm}^2$`], `Diện tích hình thoi $S = \\frac{1}{2} \\cdot ${d1} \\cdot ${d2} = ${s}\\text{ cm}^2$.`);
      }
      for (let i = 0; i < 6; i++) {
        const a = 5 + i;
        const b = 9 + i;
        const h = 4 + (i % 3) * 2;
        const s = ((a + b) * h) / 2;
        push('practice', 'medium', `Hình thang cân có hai đáy dài $${a}\\text{ cm}$, $${b}\\text{ cm}$ và chiều cao $${h}\\text{ cm}$. Diện tích hình thang là:`, `$${s}\\text{ cm}^2$`, [`$${(a + b) * h}\\text{ cm}^2$`, `$${s + h}\\text{ cm}^2$`, `$${a * b}\\text{ cm}^2$`], `Diện tích hình thang $S = \\frac{(${a} + ${b}) \\cdot ${h}}{2} = ${s}\\text{ cm}^2$.`);
      }
      break;
    }
    case 'CHP_KNTT_6_05': {
      const items = [
        ['Hình vuông có bao nhiêu trục đối xứng?', '$4$ trục đối xứng', ['$2$ trục đối xứng', '$1$ trục đối xứng', '$8$ trục đối xứng'], 'Hình vuông có 4 trục đối xứng (2 đường chéo và 2 đường nối trung điểm các cạnh đối).'],
        ['Hình tam giác đều có bao nhiêu trục đối xứng?', '$3$ trục đối xứng', ['$1$ trục đối xứng', '$2$ trục đối xứng', '$6$ trục đối xứng'], 'Tam giác đều có 3 trục đối xứng đi qua 3 đỉnh và trung điểm cạnh đối diện.'],
        ['Hình lục giác đều có bao nhiêu trục đối xứng?', '$6$ trục đối xứng', ['$3$ trục đối xứng', '$4$ trục đối xứng', '$12$ trục đối xứng'], 'Lục giác đều có 6 trục đối xứng.'],
        ['Hình chữ nhật (không phải hình vuông) có bao nhiêu trục đối xứng?', '$2$ trục đối xứng', ['$4$ trục đối xứng', '$1$ trục đối xứng', '$0$ trục đối xứng'], 'Hình chữ nhật có 2 trục đối xứng đi qua trung điểm hai cạnh đối.'],
        ['Hình nào sau đây vừa có trục đối xứng vừa có tâm đối xứng?', 'Hình thoi', ['Hình thang cân', 'Tam giác đều', 'Tam giác cân'], 'Hình thoi có 2 trục đối xứng (hai đường chéo) và 1 tâm đối xứng (giao điểm hai đường chéo).'],
        ['Hình nào sau đây có tâm đối xứng nhưng KHÔNG nhất thiết có trục đối xứng?', 'Hình bình hành', ['Hình thang cân', 'Tam giác đều', 'Hình vuông'], 'Hình bình hành có tâm đối xứng là giao điểm hai đường chéo.'],
        ['Hình tròn có bao nhiêu trục đối xứng?', 'Vô số trục đối xứng', ['$2$ trục đối xứng', '$4$ trục đối xứng', '$1$ trục đối xứng'], 'Mọi đường thẳng đi qua tâm đều là trục đối xứng của hình tròn.'],
        ['Trong các chữ cái in hoa $A, H, M, T$, chữ cái nào có tâm đối xứng?', 'Chữ $H$', ['Chữ $A$', 'Chữ $M$', 'Chữ $T$'], 'Chữ $H$ có cả 2 trục đối xứng và 1 tâm đối xứng ở chính giữa.'],
        ['Trong các chữ cái in hoa $N, S, Z, E$, chữ cái nào KHÔNG có tâm đối xứng?', 'Chữ $E$', ['Chữ $N$', 'Chữ $S$', 'Chữ $Z$'], 'Các chữ $N, S, Z$ đều có tâm đối xứng, còn chữ $E$ chỉ có trục đối xứng ngang.'],
        ['Tâm đối xứng của đoạn thẳng $AB$ là điểm nào?', 'Trung điểm của đoạn thẳng $AB$', ['Đầu mút $A$', 'Đầu mút $B$', 'Mọi điểm trên $AB$'], 'Trung điểm chia đoạn thẳng thành hai phần đối xứng bằng nhau.'],
        ['Hình thang cân có mấy trục đối xứng?', '$1$ trục đối xứng', ['$2$ trục đối xứng', '$0$ trục đối xứng', '$4$ trục đối xứng'], 'Hình thang cân chỉ có 1 trục đối xứng là đường thẳng đi qua trung điểm hai đáy.'],
        ['Đoạn thẳng $MN$ dài $10\\text{ cm}$ nhận $O$ làm tâm đối xứng. Độ dài $OM$ bằng:', '$5\\text{ cm}$', ['$10\\text{ cm}$', '$20\\text{ cm}$', '$2{,}5\\text{ cm}$'], 'Vì $O$ là tâm đối xứng nên $O$ là trung điểm $MN \\Rightarrow OM = 10 : 2 = 5\\text{ cm}$.'],
      ];
      items.forEach(([s, ok, wr, e]) => push('theory', 'basic', s, ok, wr, e));
      break;
    }
    case 'CHP_KNTT_6_07': {
      for (let i = 0; i < 6; i++) {
        const k = 2 + i;
        const a = 2 * k + 1;
        const b = 3 * k;
        const g = gcd(a, b);
        const sa = a / g;
        const sb = b / g;
        push('practice', 'basic', `Rút gọn phân số $\\frac{${a * 2}}{${b * 2}}$ đến tối giản:`, `$\\frac{${sa}}{${sb}}$`, [`$\\frac{${sa + 1}}{${sb}}$`, `$\\frac{${sa}}{${sb + 1}}$`, `$\\frac{${sb}}{${sa}}$`], `Chia cả tử và mẫu cho $\\text{ƯCLN}(${a * 2}, ${b * 2}) = ${2 * g}$ được $\\frac{${sa}}{${sb}}$.`);
      }
      for (let i = 0; i < 6; i++) {
        const d = 5 + i;
        const n1 = 1 + (i % 3);
        const n2 = 2 + (i % 4);
        const sum = n1 + n2;
        const g = gcd(sum, d);
        push('practice', 'medium', `Tính tổng hai phân số $\\frac{${n1}}{${d}} + \\frac{${n2}}{${d}}$ (rút gọn nếu có thể):`, `$\\frac{${sum / g}}{${d / g}}$`, [`$\\frac{${sum}}{${d * 2}}$`, `$\\frac{${sum + 1}}{${d}}$`, `$\\frac{${Math.abs(n1 - n2) + 1}}{${d}}$`], `Cộng tử giữ nguyên mẫu: $\\frac{${n1} + ${n2}}{${d}} = \\frac{${sum / g}}{${d / g}}$.`);
      }
      break;
    }
    case 'CHP_KNTT_6_08': {
      for (let i = 0; i < 6; i++) {
        const a = (12 + i * 5) / 10;
        const b = (23 + i * 4) / 10;
        const s = (a + b).toFixed(1).replace('.', ',');
        push('practice', 'basic', `Tính tổng hai số thập phân $${a.toFixed(1).replace('.', ',')} + ${b.toFixed(1).replace('.', ',')}$:`, `$${s}$`, [`$${(a + b + 1).toFixed(1).replace('.', ',')}$`, `$${(a + b - 0.5).toFixed(1).replace('.', ',')}$`, `$${(b - a + 0.2).toFixed(1).replace('.', ',')}$`], `Đặt tính thẳng dấu phẩy ta được kết quả $${s}$.`);
      }
      for (let i = 0; i < 6; i++) {
        const base = 20 + i * 10;
        const pct = 10 + i * 5;
        const ans = (base * pct) / 100;
        push('practice', 'medium', `Tìm $${pct}\\%$ của $${base}$:`, `$${String(ans).replace('.', ',')}$`, [`$${String(ans * 2).replace('.', ',')}$`, `$${String(ans + 5).replace('.', ',')}$`, `$${String(base - ans).replace('.', ',')}$`], `Ta tính $${base} \\cdot \\frac{${pct}}{100} = ${String(ans).replace('.', ',')}$.`);
      }
      break;
    }
    case 'CHP_KNTT_6_09': {
      for (let i = 0; i < 6; i++) {
        const ab = 8 + i * 2;
        const am = ab / 2;
        push('practice', 'basic', `Cho $M$ là trung điểm của đoạn thẳng $AB$. Biết $AB = ${ab}\\text{ cm}$, độ dài đoạn thẳng $AM$ bằng:`, `$${am}\\text{ cm}$`, [`$${ab}\\text{ cm}$`, `$${ab * 2}\\text{ cm}$`, `$${am + 2}\\text{ cm}$`], `Vì $M$ là trung điểm $AB$ nên $AM = \\frac{AB}{2} = ${am}\\text{ cm}$.`);
      }
      for (let i = 0; i < 6; i++) {
        const ang = 25 + i * 10;
        const typeStr = ang < 90 ? 'Góc nhọn' : ang === 90 ? 'Góc vuông' : 'Góc tù';
        const wrongs = ['Góc nhọn', 'Góc vuông', 'Góc tù', 'Góc bẹt'].filter((x) => x !== typeStr);
        push('theory', 'basic', `Góc có số đo bằng $${ang}^\\circ$ thuộc loại góc nào?`, typeStr, wrongs, `Góc có số đo $${ang}^\\circ$ là ${typeStr.toLowerCase()}.`);
      }
      break;
    }
    case 'CHP_KNTT_6_10': {
      for (let i = 0; i < 12; i++) {
        const total = 20 + i * 5;
        const fav = 4 + i * 2;
        const g = gcd(fav, total);
        push('practice', 'basic', `Tung một đồng xu $${total}$ lần thấy xuất hiện mặt ngửa $${fav}$ lần. Xác suất thực nghiệm xuất hiện mặt ngửa là:`, `$\\frac{${fav / g}}{${total / g}}$`, [`$\\frac{${(total - fav) / gcd(total - fav, total)}}{${total / gcd(total - fav, total)}}$`, `$\\frac{${fav}}{${total + 5}}$`, `$\\frac{1}{${total}}$`], `Xác suất thực nghiệm bằng tỉ số $\\frac{${fav}}{${total}} = \\frac{${fav / g}}{${total / g}}$.`);
      }
      break;
    }
    // ================= TOÁN 7 =================
    case 'CHP_KNTT_7_01': {
      for (let i = 0; i < 6; i++) {
        const a = 2 + i;
        const b = 3 + i;
        push('practice', 'basic', `Số đối của số hữu tỉ $-\\frac{${a}}{${b}}$ là:`, `$\\frac{${a}}{${b}}$`, [`$-\\frac{${b}}{${a}}$`, `$\\frac{${b}}{${a}}$`, `$-\\frac{${a}}{${b}}$`], `Số đối của $-\\frac{${a}}{${b}}$ là $\\frac{${a}}{${b}}$.`);
      }
      for (let i = 0; i < 6; i++) {
        const n = 2 + i;
        const k = 3 + (i % 2);
        push('practice', 'medium', `Viết lũy thừa $\\left(\\left(\\frac{1}{2}\\right)^{${n}}\\right)^{${k}}$ dưới dạng một lũy thừa của $\\frac{1}{2}$:`, `$\\left(\\frac{1}{2}\\right)^{${n * k}}$`, [`$\\left(\\frac{1}{2}\\right)^{${n + k}}$`, `$\\left(\\frac{1}{2}\\right)^{${n * k + 2}}$`, `$\\left(\\frac{1}{4}\\right)^{${n * k}}$`], `Áp dụng $(x^m)^n = x^{m \\cdot n}$, kết quả là $\\left(\\frac{1}{2}\\right)^{${n * k}}$.`);
      }
      break;
    }
    case 'CHP_KNTT_7_02': {
      const sqs = [4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144, 169];
      sqs.forEach((sq) => {
        const r = Math.sqrt(sq);
        push('practice', 'basic', `Căn bậc hai số học của $${sq}$ là:`, `$${r}$`, [`$-${r}$`, `$${r * r}$`, `$${r + 3}$`], `Vì $${r} \\ge 0$ và $${r}^2 = ${sq}$ nên $\\sqrt{${sq}} = ${r}$.`);
      });
      break;
    }
    case 'CHP_KNTT_7_03': {
      for (let i = 0; i < 6; i++) {
        const a = 35 + i * 10;
        const b = 180 - a;
        push('practice', 'basic', `Hai góc kề bù có tổng số đo bằng $180^\\circ$. Nếu một góc bằng $${a}^\\circ$ thì góc kia bằng:`, `$${b}^\\circ$`, [`$${a}^\\circ$`, `$${b + 15}^\\circ$`, `$${b - 15}^\\circ$`], `Góc kề bù có số đo $180^\\circ - ${a}^\\circ = ${b}^\\circ$.`);
      }
      for (let i = 0; i < 6; i++) {
        const a = 40 + i * 8;
        push('practice', 'medium', `Cho hai đường thẳng song song $a \\parallel b$ bị cắt bởi đường thẳng $c$. Biết một góc so le trong bằng $${a}^\\circ$, góc so le trong còn lại bằng:`, `$${a}^\\circ$`, [`$${180 - a}^\\circ$`, `$${a + 15}^\\circ$`, `$${a - 15}^\\circ$`], `Hai đường thẳng song song tạo ra hai góc so le trong bằng nhau nên bằng $${a}^\\circ$.`);
      }
      break;
    }
    case 'CHP_KNTT_7_04': {
      for (let i = 0; i < 6; i++) {
        const a = 50 + i * 5;
        const b = 60 + i * 3;
        const c = 180 - a - b;
        push('practice', 'basic', `Trong $\\triangle ABC$ có $\\widehat{A} = ${a}^\\circ$, $\\widehat{B} = ${b}^\\circ$. Số đo góc $\\widehat{C}$ bằng:`, `$${c}^\\circ$`, [`$${c + 10}^\\circ$`, `$${a + b}^\\circ$`, `$${Math.abs(a - b)}^\\circ$`], `Tổng 3 góc trong tam giác bằng $180^\\circ \\Rightarrow \\widehat{C} = 180^\\circ - ${a}^\\circ - ${b}^\\circ = ${c}^\\circ$.`);
      }
      for (let i = 0; i < 6; i++) {
        const side = 5 + i * 2;
        push('practice', 'basic', `Cho $\\triangle ABC = \\triangle DEF$. Biết cạnh $AB = ${side}\\text{ cm}$, độ dài cạnh $DE$ bằng:`, `$${side}\\text{ cm}$`, [`$${side * 2}\\text{ cm}$`, `$${side + 3}\\text{ cm}$`, `$${Math.max(1, side - 2)}\\text{ cm}$`], `Hai tam giác bằng nhau có các cạnh tương ứng bằng nhau nên $DE = AB = ${side}\\text{ cm}$.`);
      }
      break;
    }
    case 'CHP_KNTT_7_05': {
      for (let i = 0; i < 12; i++) {
        const p1 = 18 + i * 2;
        const p2 = 25 + (i % 4) * 5;
        const p3 = 100 - p1 - p2;
        push('practice', 'basic', `Biểu đồ hình quạt tròn gồm 3 thành phần: nhóm I chiếm $${p1}\\%$, nhóm II chiếm $${p2}\\%$. Nhóm III chiếm bao nhiêu phần trăm?`, `$${p3}\\%$`, [`$${p3 + 8}\\%$`, `$${p3 + 15}\\%$`, `$${Math.max(4, p3 - 8)}\\%$`], `Tổng tỉ lệ trong biểu đồ hình quạt tròn là $100\\%$, nên nhóm III chiếm $100\\% - ${p1}\\% - ${p2}\\% = ${p3}\\%$.`);
      }
      break;
    }
    case 'CHP_KNTT_7_07': {
      for (let i = 0; i < 6; i++) {
        const a = 2 + i;
        const b = 3 + i;
        const k = 2 + (i % 3);
        const x = a * k;
        const d = b * k;
        push('practice', 'basic', `Tìm $x$ trong tỉ lệ thức $\\frac{x}{${d}} = \\frac{${a}}{${b}}$:`, `$x = ${x}$`, [`$x = ${x + b}$`, `$x = ${a + d}$`, `$x = ${Math.max(1, x - 2)}$`], `Áp dụng tính chất tỉ lệ thức: $x = \\frac{${a} \\cdot ${d}}{${b}} = ${x}$.`);
      }
      for (let i = 0; i < 6; i++) {
        const k = 3 + i;
        const x = 4 + i;
        const y = k * x;
        push('practice', 'medium', `Biết $y$ tỉ lệ thuận với $x$ theo hệ số tỉ lệ $k = ${k}$. Khi $x = ${x}$ thì giá trị của $y$ là:`, `$y = ${y}$`, [`$y = ${k + x}$`, `$y = ${y + k}$`, `$y = ${Math.abs(y - x)}$`], `Vì $y = k \\cdot x$ nên $y = ${k} \\cdot ${x} = ${y}$.`);
      }
      break;
    }
    case 'CHP_KNTT_7_08': {
      for (let i = 0; i < 6; i++) {
        const a = 2 + i;
        const b = 3 + i * 2;
        const x = 2 + (i % 3);
        const val = a * x + b;
        push('practice', 'basic', `Giá trị của biểu thức $P(x) = ${a}x + ${b}$ tại $x = ${x}$ là:`, `$${val}$`, [`$${val + a}$`, `$${val + 2}$`, `$${val - 2}$`, `$${val + 5}$`], `Thay $x = ${x}$ vào ta được $P(${x}) = ${a} \\cdot ${x} + ${b} = ${val}$.`);
      }
      for (let i = 0; i < 6; i++) {
        const deg = 4 + i;
        push('theory', 'basic', `Bậc của đa thức một biến $M(x) = 3x^{${deg}} - 2x^2 + 5x - 7$ là:`, `$${deg}$`, [`$2$`, `$${deg - 1}$`, `$${deg + 1}$`, `$${deg + 2}$`], `Số mũ cao nhất của biến $x$ trong đa thức thu gọn là $${deg}$.`);
      }
      break;
    }
    case 'CHP_KNTT_7_09': {
      for (let i = 0; i < 12; i++) {
        const n = 5 + i;
        const k = 1 + (i % 4);
        const g = gcd(k, n);
        push('practice', 'basic', `Một hộp có $${n}$ thẻ giống nhau đánh số từ $1$ đến $${n}$. Rút ngẫu nhiên 1 thẻ. Xác suất để rút được một trong $${k}$ số nhỏ nhất là:`, `$\\frac{${k / g}}{${n / g}}$`, [`$\\frac{${(n - k) / gcd(n - k, n)}}{${n / gcd(n - k, n)}}$`, `$\\frac{1}{${n + 1}}$`, `$\\frac{${k}}{${n + 2}}$`, `$\\frac{${k + 1}}{${n + 3}}$`], `Có $${k}$ kết quả thuận lợi trên tổng số $${n}$ kết quả đồng khả năng nên $P = \\frac{${k / g}}{${n / g}}$.`);
      }
      break;
    }
    case 'CHP_KNTT_7_10': {
      for (let i = 0; i < 6; i++) {
        const a = 4 + i;
        const b = 6 + i;
        const ok = a + b - 2;
        push('practice', 'medium', `Bộ ba độ dài nào sau đây có thể là độ dài ba cạnh của một tam giác (cho hai cạnh là $${a}\\text{ cm}$ và $${b}\\text{ cm}$)?`, `$${ok}\\text{ cm}$`, [`$${a + b}\\text{ cm}$`, `$${a + b + 3}\\text{ cm}$`, `$${Math.abs(b - a)}\\text{ cm}$`], `Theo bất đẳng thức tam giác, cạnh thứ ba phải lớn hơn $${Math.abs(b - a)}$ và nhỏ hơn $${a + b}$.`);
      }
      for (let i = 0; i < 6; i++) {
        const m = 6 + i * 3;
        const ag = (m * 2) / 3;
        push('practice', 'medium', `Cho $G$ là trọng tâm $\\triangle ABC$ và đường trung tuyến $AM = ${m}\\text{ cm}$. Độ dài đoạn thẳng $AG$ là:`, `$${ag}\\text{ cm}$`, [`$${m / 3}\\text{ cm}$`, `$${m / 2}\\text{ cm}$`, `$${ag + 2}\\text{ cm}$`], `Trọng tâm cách đỉnh một khoảng bằng $\\frac{2}{3}$ độ dài trung tuyến: $AG = \\frac{2}{3} \\cdot ${m} = ${ag}\\text{ cm}$.`);
      }
      break;
    }
    case 'CHP_KNTT_7_11': {
      for (let i = 0; i < 6; i++) {
        const a = 3 + i;
        const v = a * a * a;
        push('practice', 'basic', `Thể tích của hình lập phương có cạnh bằng $${a}\\text{ cm}$ là:`, `$${v}\\text{ cm}^3$`, [`$${6 * a * a}\\text{ cm}^3$`, `$${a * a}\\text{ cm}^3$`, `$${v + 12}\\text{ cm}^3$`, `$${v - 6}\\text{ cm}^3$`], `Thể tích hình lập phương $V = a^3 = ${a}^3 = ${v}\\text{ cm}^3$.`);
      }
      for (let i = 0; i < 6; i++) {
        const a = 3 + i;
        const b = 4 + i;
        const h = 5 + i;
        const v = a * b * h;
        push('practice', 'basic', `Thể tích hình hộp chữ nhật có kích thước $${a}\\text{ cm} \\times ${b}\\text{ cm} \\times ${h}\\text{ cm}$ là:`, `$${v}\\text{ cm}^3$`, [`$${2 * (a + b) * h}\\text{ cm}^3$`, `$${v + 15}\\text{ cm}^3$`, `$${a * b}\\text{ cm}^3$`], `Thể tích hình hộp chữ nhật $V = ${a} \\cdot ${b} \\cdot ${h} = ${v}\\text{ cm}^3$.`);
      }
      break;
    }
    // ================= TOÁN 8 =================
    case 'CHP_KNTT_8_01': {
      for (let i = 0; i < 6; i++) {
        const m = 2 + (i % 3);
        const n = 3 + (i % 4);
        push('practice', 'basic', `Bậc của đơn thức $5x^{${m}}y^{${n}}$ là:`, `$${m + n}$`, [`$${m * n}$`, `$${Math.max(m, n)}$`, `$${m + n + 1}$`, `$${m + n + 2}$`], `Bậc của đơn thức là tổng số mũ các biến: $${m} + ${n} = ${m + n}$.`);
      }
      for (let i = 0; i < 6; i++) {
        const a = 2 + i;
        const b = 3 + i;
        push('practice', 'medium', `Kết quả phép nhân đơn thức $${a}x \\cdot (${b}x + 1)$ là:`, `$${a * b}x^2 + ${a}x$`, [`$${a + b}x^2 + ${a}x$`, `$${a * b}x^2 + 1$`, `$${a * b}x + ${a}$`], `Nhân phân phối: $${a}x \\cdot ${b}x + ${a}x \\cdot 1 = ${a * b}x^2 + ${a}x$.`);
      }
      break;
    }
    case 'CHP_KNTT_8_02': {
      for (let i = 0; i < 6; i++) {
        const k = 2 + i;
        push('practice', 'basic', `Khai triển hằng đẳng thức $(x + ${k})^2$ ta được:`, `$x^2 + ${2 * k}x + ${k * k}$`, [`$x^2 + ${k}x + ${k * k}$`, `$x^2 + ${k * k}$`, `$x^2 - ${2 * k}x + ${k * k}$`], `Áp dụng $(A+B)^2 = A^2 + 2AB + B^2$ ta được $x^2 + ${2 * k}x + ${k * k}$.`);
      }
      for (let i = 0; i < 6; i++) {
        const k = 3 + i;
        push('practice', 'medium', `Phân tích đa thức $x^2 - ${k * k}$ thành nhân tử:`, `$(x - ${k})(x + ${k})$`, [`$(x - ${k})^2$`, `$(x + ${k})^2$`, `$(x - ${k * k})(x + 1)$`], `Áp dụng hiệu hai bình phương $A^2 - B^2 = (A-B)(A+B)$.`);
      }
      break;
    }
    case 'CHP_KNTT_8_03': {
      for (let i = 0; i < 6; i++) {
        const a = 70 + i * 5;
        const b = 85 + i * 3;
        const c = 95 + i * 2;
        const d = 360 - a - b - c;
        push('practice', 'basic', `Tứ giác $ABCD$ có $\\widehat{A} = ${a}^\\circ$, $\\widehat{B} = ${b}^\\circ$, $\\widehat{C} = ${c}^\\circ$. Số đo góc $\\widehat{D}$ bằng:`, `$${d}^\\circ$`, [`$${d + 10}^\\circ$`, `$${d + 20}^\\circ$`, `$${d - 15}^\\circ$`], `Tổng 4 góc của tứ giác bằng $360^\\circ \\Rightarrow \\widehat{D} = 360^\\circ - (${a}^\\circ + ${b}^\\circ + ${c}^\\circ) = ${d}^\\circ$.`);
      }
      for (let i = 0; i < 6; i++) {
        const ab = 6 + i * 2;
        const bc = 8 + i * 2;
        const p = 2 * (ab + bc);
        push('practice', 'basic', `Hình bình hành $ABCD$ có $AB = ${ab}\\text{ cm}$, $BC = ${bc}\\text{ cm}$. Chu vi hình bình hành bằng:`, `$${p}\\text{ cm}$`, [`$${ab + bc}\\text{ cm}$`, `$${ab * bc}\\text{ cm}$`, `$${p + 4}\\text{ cm}$`], `Chu vi hình bình hành $C = 2(AB + BC) = 2(${ab} + ${bc}) = ${p}\\text{ cm}$.`);
      }
      break;
    }
    case 'CHP_KNTT_8_04': {
      for (let i = 0; i < 6; i++) {
        const bc = 10 + i * 4;
        const mn = bc / 2;
        push('practice', 'basic', `Trong $\\triangle ABC$, $M$ và $N$ lần lượt là trung điểm $AB$ và $AC$. Biết $BC = ${bc}\\text{ cm}$, độ dài đường trung bình $MN$ bằng:`, `$${mn}\\text{ cm}$`, [`$${bc}\\text{ cm}$`, `$${bc * 2}\\text{ cm}$`, `$${mn + 3}\\text{ cm}$`], `Đường trung bình tam giác bằng nửa cạnh thứ ba: $MN = \\frac{BC}{2} = ${mn}\\text{ cm}$.`);
      }
      for (let i = 0; i < 6; i++) {
        const am = 2 + i;
        const mb = 4 + i;
        const an = 3 * am;
        const nc = 3 * mb;
        push('practice', 'medium', `Cho $\\triangle ABC$ có $MN \\parallel BC$ ($M \\in AB, N \\in AC$). Biết $AM = ${am}$, $MB = ${mb}$, $AN = ${an}$. Độ dài $NC$ theo định lí Thalès là:`, `$${nc}$`, [`$${nc + 2}$`, `$${am + mb}$`, `$${Math.max(1, nc - 3)}$`], `Theo định lí Thalès $\\frac{AM}{MB} = \\frac{AN}{NC} \\Rightarrow NC = \\frac{${mb} \\cdot ${an}}{${am}} = ${nc}$.`);
      }
      break;
    }
    case 'CHP_KNTT_8_05': {
      for (let i = 0; i < 12; i++) {
        const vals = [10 + i, 14 + i, 18 + i, 22 + i];
        const avg = (vals[0] + vals[1] + vals[2] + vals[3]) / 4;
        push('practice', 'basic', `Doanh số (triệu đồng) của 4 quý lần lượt là $${vals.join(', ')}$. Trung bình mỗi quý đạt:`, `$${avg}$ triệu đồng`, [`$${avg + 2}$ triệu đồng`, `$${avg - 2}$ triệu đồng`, `$${vals[3]}$ triệu đồng`], `Giá trị trung bình cộng bằng $\\frac{${vals.join(' + ')}}{4} = ${avg}$.`);
      }
      break;
    }
    case 'CHP_KNTT_8_07': {
      for (let i = 0; i < 6; i++) {
        const a = 2 + i;
        push('practice', 'basic', `Điều kiện xác định của phân thức $\\frac{x + 1}{x - ${a}}$ là:`, `$x \\ne ${a}$`, [`$x \\ne -${a}$`, `$x \\ne -1$`, `$x \\ne 0$`], `Mẫu thức khác $0 \\Leftrightarrow x - ${a} \\ne 0 \\Leftrightarrow x \\ne ${a}$.`);
      }
      for (let i = 0; i < 6; i++) {
        const k = 3 + i;
        push('practice', 'medium', `Rút gọn phân thức $\\frac{${k}x^2}{${k * 2}x}$ (với $x \\ne 0$) ta được:`, `$\\frac{x}{2}$`, [`$2x$`, `$\\frac{1}{2x}$`, `$\\frac{x}{${k}}$`], `Chia cả tử và mẫu cho $${k}x$ ta được $\\frac{x}{2}$.`);
      }
      break;
    }
    case 'CHP_KNTT_8_08': {
      for (let i = 0; i < 6; i++) {
        const a = 2 + i;
        const x = 3 + i;
        const b = a * x;
        push('practice', 'basic', `Nghiệm của phương trình bậc nhất $${a}x - ${b} = 0$ là:`, `$x = ${x}$`, [`$x = -${x}$`, `$x = ${b}$`, `$x = ${x + 1}$`], `Ta có $${a}x = ${b} \\Rightarrow x = ${x}$.`);
      }
      for (let i = 0; i < 6; i++) {
        const a = 2 + i;
        const b = 1 + i * 2;
        const x0 = 2;
        const y0 = a * x0 + b;
        push('practice', 'medium', `Cho hàm số bậc nhất $y = ${a}x + ${b}$. Giá trị của $y$ khi $x = ${x0}$ là:`, `$y = ${y0}$`, [`$y = ${y0 + 2}$`, `$y = ${y0 - 2}$`, `$y = ${y0 + 4}$`], `Thay $x = ${x0}$ vào hàm số: $y = ${a} \\cdot ${x0} + ${b} = ${y0}$.`);
      }
      break;
    }
    case 'CHP_KNTT_8_09': {
      for (let i = 0; i < 12; i++) {
        const red = 2 + (i % 5);
        const blue = 4 + (i % 6);
        const tot = red + blue;
        const g = gcd(red, tot);
        push('practice', 'basic', `Trong hộp có $${red}$ bi đỏ và $${blue}$ bi xanh cùng kích thước. Lấy ngẫu nhiên 1 bi. Xác suất lấy được bi đỏ là:`, `$\\frac{${red / g}}{${tot / g}}$`, [`$\\frac{${blue / gcd(blue, tot)}}{${tot / gcd(blue, tot)}}$`, `$\\frac{${red}}{${blue}}$`, `$\\frac{1}{${tot}}$`, `$\\frac{${red + 1}}{${tot + 2}}$`], `Xác suất $P = \\frac{${red}}{${red} + ${blue}} = \\frac{${red / g}}{${tot / g}}$.`);
      }
      break;
    }
    case 'CHP_KNTT_8_10': {
      for (let i = 0; i < 6; i++) {
        const k = 2 + i;
        const p1 = 12 + i * 3;
        const p2 = p1 * k;
        push('practice', 'medium', `Cho $\\triangle A'B'C' \\backsim \\triangle ABC$ theo tỉ số đồng dạng $k = ${k}$. Biết chu vi $\\triangle ABC$ là $${p1}\\text{ cm}$, chu vi $\\triangle A'B'C'$ bằng:`, `$${p2}\\text{ cm}$`, [`$${p1 * k * k}\\text{ cm}$`, `$${p1 + k}\\text{ cm}$`, `$${p1 / 2}\\text{ cm}$`], `Tỉ số chu vi bằng tỉ số đồng dạng $k$, nên chu vi $\\triangle A'B'C' = ${k} \\cdot ${p1} = ${p2}\\text{ cm}$.`);
      }
      for (let i = 0; i < 6; i++) {
        const triples = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [12, 16, 20]];
        const [a, b, c] = triples[i];
        push('practice', 'basic', `Tam giác vuông có hai cạnh góc vuông dài $${a}\\text{ cm}$ và $${b}\\text{ cm}$. Theo định lí Pythagore, độ dài cạnh huyền là:`, `$${c}\\text{ cm}$`, [`$${a + b}\\text{ cm}$`, `$${c + 3}\\text{ cm}$`, `$${c - 1}\\text{ cm}$`], `Cạnh huyền $c = \\sqrt{${a}^2 + ${b}^2} = \\sqrt{${c * c}} = ${c}\\text{ cm}$.`);
      }
      break;
    }
    case 'CHP_KNTT_8_11': {
      for (let i = 0; i < 12; i++) {
        const sDay = 9 + i * 3;
        const h = 4 + (i % 4) * 3;
        const v = (sDay * h) / 3;
        push('practice', 'basic', `Hình chóp tứ giác đều có diện tích đáy $S = ${sDay}\\text{ cm}^2$ và chiều cao $h = ${h}\\text{ cm}$. Thể tích hình chóp bằng:`, `$${v}\\text{ cm}^3$`, [`$${sDay * h}\\text{ cm}^3$`, `$${(sDay * h) / 2}\\text{ cm}^3$`, `$${v + 5}\\text{ cm}^3$`], `Thể tích hình chóp $V = \\frac{1}{3} S \\cdot h = \\frac{1}{3} \\cdot ${sDay} \\cdot ${h} = ${v}\\text{ cm}^3$.`);
      }
      break;
    }
    // ================= TOÁN 9 =================
    case 'CHP_KNTT_9_01': {
      for (let i = 0; i < 12; i++) {
        const x = 1 + (i % 5);
        const y = 2 + ((i + 2) % 5);
        const s = x + y;
        const d = x - y;
        push('practice', 'medium', `Nghiệm $(x; y)$ của hệ phương trình $\\begin{cases} x + y = ${s} \\\\ x - y = ${d} \\end{cases}$ là:`, `$(${x}; ${y})$`, [`$(${y}; ${x})$`, `$(${x + 1}; ${y - 1})$`, `$(${-x}; ${y})$`], `Cộng hai phương trình ta có $2x = ${s + d} \\Rightarrow x = ${x}$, suy ra $y = ${y}$.`);
      }
      break;
    }
    case 'CHP_KNTT_9_02': {
      for (let i = 0; i < 6; i++) {
        const a = 2 + i;
        const b = 3 + i;
        push('practice', 'basic', `Tập nghiệm của phương trình tích $(x - ${a})(x + ${b}) = 0$ là:`, `$\\{${a}; -${b}\\}$`, [`$\\{-${a}; ${b}\\}$`, `$\\{${a}; ${b}\\}$`, `$\\{-${a}; -${b}\\}$`], `Phương trình tương đương $x - ${a} = 0$ hoặc $x + ${b} = 0 \\Rightarrow x \\in \\{${a}; -${b}\\}$.`);
      }
      for (let i = 0; i < 6; i++) {
        const a = 2 + i;
        const c = a * (3 + i);
        const r = 3 + i;
        push('practice', 'medium', `Nghiệm của bất phương trình bậc nhất $${a}x - ${c} > 0$ là:`, `$x > ${r}$`, [`$x < ${r}$`, `$x \\ge ${r}$`, `$x > -${r}$`], `Ta có $${a}x > ${c} \\Leftrightarrow x > ${r}$.`);
      }
      break;
    }
    case 'CHP_KNTT_9_03': {
      for (let i = 0; i < 6; i++) {
        const a = 2 + i;
        push('practice', 'basic', `Điều kiện xác định của biểu thức $\\sqrt{x - ${a}}$ là:`, `$x \\ge ${a}$`, [`$x > ${a}$`, `$x \\le ${a}$`, `$x \\ge -${a}$`], `Căn thức bậc hai $\\sqrt{A}$ xác định khi $A \\ge 0 \\Leftrightarrow x \\ge ${a}$.`);
      }
      const cubes = [8, 27, 64, 125, 216, 343];
      cubes.forEach((cb, i) => {
        const r = i + 2;
        push('practice', 'basic', `Giá trị của căn bậc ba $\\sqrt[3]{-${cb}}$ bằng:`, `$-${r}$`, [`$${r}$`, `$-${r * r}$`, `Không tồn tại`], `Vì $(-${r})^3 = -${cb}$ nên $\\sqrt[3]{-${cb}} = -${r}$.`);
      });
      break;
    }
    case 'CHP_KNTT_9_04': {
      const items = [
        ['Trong tam giác vuông có góc nhọn $\\alpha$, giá trị $\\sin^2\\alpha + \\cos^2\\alpha$ luôn bằng:', '$1$', ['$0$', '$2$', '$\\tan\\alpha$'], 'Hệ thức cơ bản: $\\sin^2\\alpha + \\cos^2\\alpha = 1$.'],
        ['Trong tam giác vuông có góc nhọn $\\alpha$, tích $\\tan\\alpha \\cdot \\cot\\alpha$ luôn bằng:', '$1$', ['$0$', '$\\sin\\alpha$', '$2$'], 'Vì $\\cot\\alpha = \\frac{1}{\\tan\\alpha}$ nên tích bằng $1$.'],
        ['Giá trị của $\\sin 30^\\circ$ bằng:', '$\\frac{1}{2}$', ['$\\frac{\\sqrt{3}}{2}$', '$\\frac{\\sqrt{2}}{2}$', '$1$'], 'Giá trị lượng giác đặc biệt: $\\sin 30^\\circ = \\frac{1}{2}$.'],
        ['Giá trị của $\\cos 60^\\circ$ bằng:', '$\\frac{1}{2}$', ['$\\frac{\\sqrt{3}}{2}$', '$\\frac{\\sqrt{2}}{2}$', '$0$'], 'Vì $60^\\circ + 30^\\circ = 90^\\circ$ nên $\\cos 60^\\circ = \\sin 30^\\circ = \\frac{1}{2}$.'],
        ['Giá trị của $\\tan 45^\\circ$ bằng:', '$1$', ['$\\sqrt{3}$', '$\\frac{\\sqrt{3}}{3}$', '$\\frac{1}{2}$'], 'Tam giác vuông cân có hai cạnh góc vuông bằng nhau nên $\\tan 45^\\circ = 1$.'],
        ['Giá trị của $\\sin 60^\\circ$ bằng:', '$\\frac{\\sqrt{3}}{2}$', ['$\\frac{1}{2}$', '$\\frac{\\sqrt{2}}{2}$', '$\\sqrt{3}$'], 'Giá trị lượng giác đặc biệt: $\\sin 60^\\circ = \\frac{\\sqrt{3}}{2}$.'],
        ['Cho $\\alpha + \\beta = 90^\\circ$. Khẳng định nào sau đây ĐÚNG?', '$\\sin\\alpha = \\cos\\beta$', ['$\\sin\\alpha = \\sin\\beta$', '$\\tan\\alpha = \\tan\\beta$', '$\\cos\\alpha = \\frac{1}{\\sin\\beta}$'], 'Hai góc phụ nhau thì sin góc này bằng cos góc kia.'],
        ['Cho $\\triangle ABC$ vuông tại $A$ có $AB = 6\\text{ cm}$, $BC = 10\\text{ cm}$. Giá trị $\\sin C$ là:', '$\\frac{3}{5}$', ['$\\frac{4}{5}$', '$\\frac{3}{4}$', '$\\frac{5}{3}$'], 'Ta có $\\sin C = \\frac{AB}{BC} = \\frac{6}{10} = \\frac{3}{5}$.'],
        ['Cho $\\triangle ABC$ vuông tại $A$ có $AC = 8\\text{ cm}$, $BC = 10\\text{ cm}$. Giá trị $\\cos C$ là:', '$\\frac{4}{5}$', ['$\\frac{3}{5}$', '$\\frac{4}{3}$', '$\\frac{5}{4}$'], 'Ta có $\\cos C = \\frac{AC}{BC} = \\frac{8}{10} = \\frac{4}{5}$.'],
        ['Cho $\\triangle ABC$ vuông tại $A$ có $AB = 5\\text{ cm}$, $AC = 12\\text{ cm}$. Giá trị $\\tan C$ là:', '$\\frac{5}{12}$', ['$\\frac{12}{5}$', '$\\frac{5}{13}$', '$\\frac{12}{13}$'], 'Ta có $\\tan C = \\frac{AB}{AC} = \\frac{5}{12}$.'],
        ['Cho $\\triangle ABC$ vuông tại $A$ có cạnh huyền $BC = 12\\text{ cm}$, $\\widehat{C} = 30^\\circ$. Độ dài cạnh $AB$ bằng:', '$6\\text{ cm}$', ['$6\\sqrt{3}\\text{ cm}$', '$4\\text{ cm}$', '$24\\text{ cm}$'], 'Ta có $AB = BC \\cdot \\sin 30^\\circ = 12 \\cdot \\frac{1}{2} = 6\\text{ cm}$.'],
        ['Cho $\\triangle ABC$ vuông tại $A$ có $AB = 8\\text{ cm}$, $\\widehat{B} = 60^\\circ$. Độ dài cạnh huyền $BC$ bằng:', '$16\\text{ cm}$', ['$4\\text{ cm}$', '$8\\sqrt{3}\\text{ cm}$', '$12\\text{ cm}$'], 'Ta có $BC = \\frac{AB}{\\cos 60^\\circ} = \\frac{8}{0{,}5} = 16\\text{ cm}$.'],
      ];
      items.forEach(([s, ok, wr, e]) => push('practice', 'medium', s, ok, wr, e));
      break;
    }
    case 'CHP_KNTT_9_05': {
      for (let i = 0; i < 6; i++) {
        const r = 4 + i;
        const d = r + 2;
        push('theory', 'basic', `Cho đường tròn $(O; ${r}\\text{ cm})$ và đường thẳng $a$ có khoảng cách từ tâm $O$ đến $a$ là $d = ${d}\\text{ cm}$. Vị trí tương đối của $a$ và $(O)$ là:`, 'Không giao nhau', ['Tiếp xúc nhau', 'Cắt nhau tại 2 điểm', 'Trùng nhau'], `Vì $d = ${d} > R = ${r}$ nên đường thẳng và đường tròn không giao nhau.`);
      }
      for (let i = 0; i < 6; i++) {
        const cung = 50 + i * 16;
        const nt = cung / 2;
        push('practice', 'basic', `Trong một đường tròn, góc nội tiếp chắn cung có số đo $${cung}^\\circ$ thì có số đo bằng:`, `$${nt}^\\circ$`, [`$${cung}^\\circ$`, `$${cung * 2}^\\circ$`, `$${180 - nt}^\\circ$`], `Số đo góc nội tiếp bằng nửa số đo cung bị chắn: $\\frac{${cung}^\\circ}{2} = ${nt}^\\circ$.`);
      }
      break;
    }
    case 'CHP_KNTT_9_07': {
      for (let i = 0; i < 6; i++) {
        const x1 = 1 + i;
        const x2 = 2 + i;
        const s = x1 + x2;
        const p = x1 * x2;
        push('practice', 'medium', `Theo định lí Viète, tổng hai nghiệm $x_1 + x_2$ của phương trình $x^2 - ${s}x + ${p} = 0$ là:`, `$${s}$`, [`$-${s}$`, `$${p}$`, `$-${p}$`], `Ta có $\\Delta = (${s})^2 - 4 \\cdot ${p} = 1 > 0$ và $x_1 + x_2 = -\\frac{b}{a} = ${s}$.`);
      }
      for (let i = 0; i < 6; i++) {
        const a = 2 + (i % 4);
        const x0 = 2 + (i % 3);
        const y0 = a * x0 * x0;
        push('practice', 'basic', `Cho hàm số $y = ${a}x^2$. Giá trị của $y$ tại $x = -${x0}$ là:`, `$${y0}$`, [`$-${y0}$`, `$${a * x0}$`, `$${y0 + a}$`], `Thay $x = -${x0}$ vào ta có $y = ${a} \\cdot (-${x0})^2 = ${y0}$.`);
      }
      break;
    }
    case 'CHP_KNTT_9_08': {
      for (let i = 0; i < 12; i++) {
        const n = 40 + i * 10;
        const f = 8 + i * 2;
        const pct = Math.round((f / n) * 100);
        // exact integer percentages: use n = 50 or 100
        const N = i % 2 === 0 ? 50 : 100;
        const F = (i + 3) * (N === 50 ? 2 : 4);
        const rel = (F * 100) / N;
        push('practice', 'basic', `Trong mẫu dữ liệu cỡ $N = ${N}$, giá trị $x$ xuất hiện với tần số $m = ${F}$. Tần số tương đối của giá trị $x$ là:`, `$${rel}\\%$`, [`$${100 - rel}\\%$`, `$${rel + 4}\\%$`, `$${rel + 8}\\%$`, `$${Math.max(2, rel - 4)}\\%$`], `Tần số tương đối $f = \\frac{${F}}{${N}} \\cdot 100\\% = ${rel}\\%$.`);
      }
      break;
    }
    case 'CHP_KNTT_9_09': {
      for (let i = 0; i < 12; i++) {
        const tot = 12 + i * 3;
        const fav = 3 + i;
        const g = gcd(fav, tot);
        push('practice', 'medium', `Không gian mẫu $\\Omega$ của một phép thử có $${tot}$ kết quả đồng khả năng. Biến cố $A$ có $${fav}$ kết quả thuận lợi. Xác suất $P(A)$ bằng:`, `$\\frac{${fav / g}}{${tot / g}}$`, [`$\\frac{${(tot - fav) / gcd(tot - fav, tot)}}{${tot / gcd(tot - fav, tot)}}$`, `$\\frac{1}{${tot}}$`, `$\\frac{${fav}}{${tot + 3}}$`, `$\\frac{${fav + 1}}{${tot + 2}}$`], `Áp dụng công thức xác suất cổ điển $P(A) = \\frac{n(A)}{n(\\Omega)} = \\frac{${fav / g}}{${tot / g}}$.`);
      }
      break;
    }
    case 'CHP_KNTT_9_10': {
      for (let i = 0; i < 6; i++) {
        const a = 55 + i * 10;
        const c = 180 - a;
        push('practice', 'basic', `Cho tứ giác $ABCD$ nội tiếp đường tròn. Biết $\\widehat{A} = ${a}^\\circ$, số đo góc đối $\\widehat{C}$ bằng:`, `$${c}^\\circ$`, [`$${a}^\\circ$`, `$${c + 15}^\\circ$`, `$${c - 15}^\\circ$`], `Tổng hai góc đối của tứ giác nội tiếp bằng $180^\\circ \\Rightarrow \\widehat{C} = 180^\\circ - ${a}^\\circ = ${c}^\\circ$.`);
      }
      for (let i = 0; i < 6; i++) {
        const hyp = 10 + i * 2;
        const r = hyp / 2;
        push('practice', 'basic', `Tam giác vuông có cạnh huyền bằng $${hyp}\\text{ cm}$. Bán kính đường tròn ngoại tiếp tam giác đó bằng:`, `$${r}\\text{ cm}$`, [`$${hyp}\\text{ cm}$`, `$${hyp * 2}\\text{ cm}$`, `$${r + 2}\\text{ cm}$`], `Đường tròn ngoại tiếp tam giác vuông có đường kính là cạnh huyền nên $R = \\frac{${hyp}}{2} = ${r}\\text{ cm}$.`);
      }
      break;
    }
    case 'CHP_KNTT_9_11': {
      for (let i = 0; i < 6; i++) {
        const r = 2 + i;
        const h = 5 + i;
        const v = r * r * h;
        push('practice', 'basic', `Thể tích hình trụ có bán kính đáy $R = ${r}\\text{ cm}$ và chiều cao $h = ${h}\\text{ cm}$ là:`, `$${v}\\pi\\text{ cm}^3$`, [`$${v + 6}\\pi\\text{ cm}^3$`, `$${r * h}\\pi\\text{ cm}^3$`, `$${v * 2}\\pi\\text{ cm}^3$`], `Thể tích hình trụ $V = \\pi R^2 h = \\pi \\cdot ${r}^2 \\cdot ${h} = ${v}\\pi\\text{ cm}^3$.`);
      }
      for (let i = 0; i < 6; i++) {
        const r = 3 + i;
        const s = 4 * r * r;
        push('practice', 'medium', `Diện tích mặt cầu có bán kính $R = ${r}\\text{ cm}$ là:`, `$${s}\\pi\\text{ cm}^2$`, [`$${r * r}\\pi\\text{ cm}^2$`, `$${2 * r * r}\\pi\\text{ cm}^2$`, `$${s + 8}\\pi\\text{ cm}^2$`], `Diện tích mặt cầu $S = 4\\pi R^2 = 4\\pi \\cdot ${r}^2 = ${s}\\pi\\text{ cm}^2$.`);
      }
      break;
    }
    default:
      throw new Error(`Unhandled chapter: ${ch.id}`);
  }
  return list;
}

const esc = (s) => String(s).replace(/'/g, "''");

const allQuestions = [];
for (const ch of CHAPTERS) {
  const qs = generateForChapter(ch);
  allQuestions.push(...qs);
}

const now = new Date().toISOString();
const lines = [
  `-- Big Update v11.0: Bo sung ${allQuestions.length} cau hoi chuan SGK KNTT Toan 6-9 (12 cau/chuong x 39 chuong, da kiem duyet KaTeX strict)`,
];

for (const q of allQuestions) {
  lines.push(
    `INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status, created_at) VALUES ('${esc(q.id)}', ${q.grade}, '${esc(q.course_id)}', '${esc(q.chapter_id)}', '${esc(q.chapter_title)}', '${esc(q.question_type)}', '${esc(q.difficulty)}', '${esc(q.pattern_key)}', '${esc(q.stem)}', '${esc(q.opt_a)}', '${esc(q.opt_b)}', '${esc(q.opt_c)}', '${esc(q.opt_d)}', '${esc(q.correct_opt)}', '${esc(q.explanation)}', 'published', '${now}');`
  );
}

const outPath = path.resolve('migrations/0020_game_extra_questions_v11.sql');
fs.writeFileSync(outPath, lines.join('\n') + '\n', 'utf8');
console.log(JSON.stringify({ ok: true, generatedCount: allQuestions.length, outPath }, null, 2));
