import fs from 'node:fs';
import katex from 'katex';

const scratchDir = 'C:/Users/boyme/.gemini/antigravity/brain/b7bd8da5-9c4c-4ced-87ed-3fa72b3fc870/scratch';
const outSqlPath = 'g:/ANTIGRAVITY/TRANG WEB/web/migrations/0027_game_questions_v19_tiered_bank.sql';

function loadJson(filePath) {
  const rawBuf = fs.readFileSync(filePath);
  const text =
    rawBuf[0] === 0xff && rawBuf[1] === 0xfe
      ? rawBuf.toString('utf16le').replace(/^\uFEFF/, '')
      : rawBuf.toString('utf8').replace(/^\uFEFF/, '');
  return JSON.parse(text)[0]?.results || [];
}

function sqlStr(v) {
  return `'${String(v ?? '').replace(/'/g, "''")}'`;
}
function norm(s) {
  return String(s || '').trim().toLowerCase().replace(/\s+/g, ' ');
}
function gcd(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) [a, b] = [b, a % b];
  return a;
}

const existing = ['gq_6.json', 'gq_7.json', 'gq_8.json', 'gq_9.json'].flatMap((f) => loadJson(`${scratchDir}/${f}`));
const seenStems = new Set(existing.map((q) => `${q.grade}|${q.chapter_id}|${norm(q.stem)}`));
const chapters = loadJson(`${scratchDir}/chap_counts_v19.json`);
const chapMap = new Map(chapters.map((c) => [c.chapter_id, c]));

const newQs = [];
let seq = 1;
// Favor D, C, B, A slightly to rebalance total A/B/C/D to ~25% each
const letterOrder = ['D', 'C', 'B', 'D', 'C', 'B', 'A', 'D'];

function addQ({ grade, chapterId, difficulty, stem, correctText, distractors, explanation }) {
  const ch = chapMap.get(chapterId);
  if (!ch) throw new Error(`Unknown chapterId: ${chapterId}`);
  const uniqD = [];
  for (const d of distractors) {
    if (norm(d) !== norm(correctText) && !uniqD.some((u) => norm(u) === norm(d))) {
      uniqD.push(d);
    }
  }
  if (uniqD.length < 3) throw new Error(`Not enough distinct distractors for: ${stem}`);

  const targetLetter = letterOrder[(seq - 1) % letterOrder.length];
  const targetIdx = ['A', 'B', 'C', 'D'].indexOf(targetLetter);
  const rotated = ['', '', '', ''];
  rotated[targetIdx] = correctText;
  let di = 0;
  for (let i = 0; i < 4; i++) {
    if (i !== targetIdx) rotated[i] = uniqD[di++];
  }

  for (const field of [stem, ...rotated, explanation]) {
    const dollars = (field.match(/\$/g) || []).length;
    if (dollars % 2 !== 0) throw new Error(`Unbalanced $ in ${field}`);
    const rx = /\$([^$]+)\$/g;
    let m;
    while ((m = rx.exec(field)) !== null) {
      katex.renderToString(m[1], { throwOnError: true, strict: 'ignore' });
    }
  }

  const key = `${grade}|${chapterId}|${norm(stem)}`;
  if (seenStems.has(key)) return;
  seenStems.add(key);

  const id = `GQ_V19_G${grade}_${String(seq++).padStart(3, '0')}`;
  newQs.push({
    id,
    grade,
    courseId: `CRS_KNTT_${grade}`,
    chapterId,
    chapterTitle: ch.chapter_title,
    difficulty,
    patternKey: `v19_${chapterId}_${difficulty}_${seq}`,
    stem,
    opt_a: rotated[0],
    opt_b: rotated[1],
    opt_c: rotated[2],
    opt_d: rotated[3],
    correct_opt: targetLetter,
    explanation,
  });
}

// ============ GRADE 6 (96 questions across all 9 chapters) ============
// Ch I: Số tự nhiên (10 hard/med)
for (let i = 1; i <= 10; i++) {
  const a = 12 + i * 3, b = 4 + i, x = 5 + i * 2;
  const rhs = a + b * x;
  addQ({
    grade: 6, chapterId: 'CHP_KNTT_6_01', difficulty: i <= 4 ? 'medium' : 'hard',
    stem: `Tìm số tự nhiên $x$ thỏa mãn $${a} + ${b} \\cdot x = ${rhs}$:`,
    correctText: `$x = ${x}$`,
    distractors: [`$x = ${x + 1}$`, `$x = ${x - 1}$`, `$x = ${x + 2}$`, `$x = ${x + 3}$`],
    explanation: `$${b}x = ${rhs} - ${a} = ${rhs - a} \\Rightarrow x = ${x}$.`,
  });
}
// Ch II: Tính chia hết (10 hard/med)
for (let i = 1; i <= 10; i++) {
  const k = 3 + i, m = 4 + i;
  const ans = k * m;
  addQ({
    grade: 6, chapterId: 'CHP_KNTT_6_02', difficulty: i <= 4 ? 'medium' : 'hard',
    stem: `Số tự nhiên nhỏ nhất khác $0$ chia hết cho cả $${k}$ và $${m}$ (biết $\\text{ƯCLN}(${k}, ${m}) = ${gcd(k, m)}$) là:`,
    correctText: `$${ans / gcd(k, m)}$`,
    distractors: [`$${ans / gcd(k, m) + k}$`, `$${k + m}$`, `$${ans / gcd(k, m) * 2}$`, `$${Math.max(1, ans / gcd(k, m) - 2)}$`],
    explanation: `Số cần tìm là $\\text{BCNN}(${k}, ${m}) = \\frac{${k}\\cdot ${m}}{${gcd(k, m)}} = ${ans / gcd(k, m)}$.`,
  });
}
// Ch III: Số nguyên (10 hard/med)
for (let i = 1; i <= 10; i++) {
  const a = -(8 + i * 3), b = 5 + i * 2, c = -(3 + i);
  const ans = a + b - c;
  addQ({
    grade: 6, chapterId: 'CHP_KNTT_6_03', difficulty: i <= 4 ? 'medium' : 'hard',
    stem: `Tính giá trị biểu thức nguyên: $(${a}) + ${b} - (${c})$ bằng:`,
    correctText: `$${ans}$`,
    distractors: [`$${ans + 2}$`, `$${ans - 2}$`, `$${-ans}$`, `$${ans + 4}$`],
    explanation: `$(${a}) + ${b} - (${c}) = ${a + b} + ${-c} = ${ans}$.`,
  });
}
// Ch IV: Hình phẳng (10 hard/med)
for (let i = 1; i <= 10; i++) {
  const d1 = 6 + i * 2, d2 = 8 + i * 2;
  const area = (d1 * d2) / 2;
  addQ({
    grade: 6, chapterId: 'CHP_KNTT_6_04', difficulty: i <= 4 ? 'medium' : 'hard',
    stem: `Một hình thoi có độ dài hai đường chéo lần lượt là $${d1}\\text{ cm}$ và $${d2}\\text{ cm}$. Diện tích hình thoi đó bằng:`,
    correctText: `$${area}\\text{ cm}^2$`,
    distractors: [`$${d1 * d2}\\text{ cm}^2$`, `$${(d1 + d2) * 2}\\text{ cm}^2$`, `$${area + 10}\\text{ cm}^2$`, `$${area - 4}\\text{ cm}^2$`],
    explanation: `Diện tích hình thoi bằng nửa tích hai đường chéo: $S = \\frac{${d1} \\cdot ${d2}}{2} = ${area}\\text{ cm}^2$.`,
  });
}
// Ch V: Đối xứng (10 hard/med)
for (let i = 1; i <= 10; i++) {
  const n = 3 + i;
  addQ({
    grade: 6, chapterId: 'CHP_KNTT_6_05', difficulty: i <= 5 ? 'medium' : 'hard',
    stem: `Một đa giác đều có $${n}$ cạnh thì có đúng bao nhiêu trục đối xứng?`,
    correctText: `$${n}$ trục đối xứng`,
    distractors: [`$${n - 1}$ trục đối xứng`, `$${n * 2}$ trục đối xứng`, `$${Math.max(1, Math.floor(n / 2))}$ trục đối xứng`, `$${n + 2}$ trục đối xứng`],
    explanation: `Đa giác đều $n$ cạnh luôn có đúng $n$ trục đối xứng, với $n = ${n}$ có $${n}$ trục đối xứng.`,
  });
}
// Ch VI: Phân số (12 hard/med)
for (let i = 1; i <= 12; i++) {
  const a = 2 + (i % 5), b = a + 3, x = i + 2;
  const num = a * x, den = b * x;
  const g = gcd(num, den);
  addQ({
    grade: 6, chapterId: 'CHP_KNTT_6_07', difficulty: i <= 4 ? 'medium' : 'hard',
    stem: `Phân số tối giản bằng phân số $\\frac{${num}}{${den}}$ là:`,
    correctText: `$\\frac{${num / g}}{${den / g}}$`,
    distractors: [`$\\frac{${num / g + 1}}{${den / g}}$`, `$\\frac{${num / g}}{${den / g + 1}}$`, `$\\frac{${den / g}}{${num / g}}$`, `$\\frac{${num / g + 2}}{${den / g + 2}}$`],
    explanation: `Chia cả tử và mẫu cho $\\text{ƯCLN}(${num}, ${den}) = ${g}$ ta được $\\frac{${num / g}}{${den / g}}$.`,
  });
}
// Ch VII: Số thập phân (12 hard/med)
for (let i = 1; i <= 12; i++) {
  const a = Number((1.2 + i * 0.4).toFixed(1));
  const b = Number((0.5 + i * 0.2).toFixed(1));
  const ans = Number((a - b).toFixed(1));
  addQ({
    grade: 6, chapterId: 'CHP_KNTT_6_08', difficulty: i <= 6 ? 'medium' : 'hard',
    stem: `Tính hiệu hai số thập phân: $${a} - ${b}$ bằng:`,
    correctText: `$${ans}$`,
    distractors: [`$${Number((ans + 0.2).toFixed(1))}$`, `$${Number((ans + 0.5).toFixed(1))}$`, `$${Number((a + b).toFixed(1))}$`, `$${Number((ans - 0.3).toFixed(1))}$`],
    explanation: `Thực hiện phép trừ thẳng dấu phẩy: $${a} - ${b} = ${ans}$.`,
  });
}
// Ch VIII: Hình học cơ bản (12 hard/med)
for (let i = 1; i <= 12; i++) {
  const ab = 6 + i * 2, am = ab / 2;
  addQ({
    grade: 6, chapterId: 'CHP_KNTT_6_09', difficulty: i <= 6 ? 'medium' : 'hard',
    stem: `Gọi $M$ là trung điểm của đoạn thẳng $AB$ dài $${ab}\\text{ cm}$, $N$ là trung điểm của $AM$. Độ dài đoạn thẳng $NB$ bằng:`,
    correctText: `$${ab - am / 2}\\text{ cm}$`,
    distractors: [`$${am}\\text{ cm}$`, `$${am / 2}\\text{ cm}$`, `$${ab - 1}\\text{ cm}$`, `$${am + 1}\\text{ cm}$`],
    explanation: `$AM = \\frac{${ab}}{2} = ${am}\\text{ cm}$, $AN = \\frac{${am}}{2} = ${am / 2}\\text{ cm} \\Rightarrow NB = ${ab} - ${am / 2} = ${ab - am / 2}\\text{ cm}$.`,
  });
}
// Ch IX: Dữ liệu & Xác suất (10 hard/med)
for (let i = 1; i <= 10; i++) {
  const total = 20 + i * 5;
  const fav = 4 + i;
  const g = gcd(fav, total);
  addQ({
    grade: 6, chapterId: 'CHP_KNTT_6_10', difficulty: i <= 5 ? 'medium' : 'hard',
    stem: `Trong một thí nghiệm thực hiện $${total}$ lần, sự kiện $A$ xảy ra đúng $${fav}$ lần. Xác suất thực nghiệm của sự kiện $A$ là:`,
    correctText: `$\\frac{${fav / g}}{${total / g}}$`,
    distractors: [`$\\frac{${(total - fav) / gcd(total - fav, total)}}{${total / gcd(total - fav, total)}}$`, `$\\frac{${fav + 1}}{${total}}$`, `$\\frac{${total}}{${fav}}$`, `$\\frac{1}{${total}}$`],
    explanation: `Xác suất thực nghiệm bằng $\\frac{${fav}}{${total}} = \\frac{${fav / g}}{${total / g}}$.`,
  });
}

// ============ GRADE 7 (100 questions across all 10 chapters) ============
// Ch I: Số hữu tỉ (10)
for (let i = 1; i <= 10; i++) {
  const a = 2 + i, b = 3 + i;
  addQ({
    grade: 7, chapterId: 'CHP_KNTT_7_01', difficulty: i <= 4 ? 'medium' : 'hard',
    stem: `Tìm số hữu tỉ $x$ biết $x - \\frac{1}{${a}} = \\frac{1}{${b}}$:`,
    correctText: `$x = \\frac{${a + b}}{${a * b}}$`,
    distractors: [`$x = \\frac{${b - a}}{${a * b}}$`, `$x = \\frac{2}{${a + b}}$`, `$x = \\frac{1}{${a * b}}$`, `$x = \\frac{${a + b + 1}}{${a * b}}$`],
    explanation: `$x = \\frac{1}{${b}} + \\frac{1}{${a}} = \\frac{${a + b}}{${a * b}}$.`,
  });
}
// Ch II: Số thực (10)
for (let i = 1; i <= 10; i++) {
  const n = 4 + i;
  const sq = n * n;
  addQ({
    grade: 7, chapterId: 'CHP_KNTT_7_02', difficulty: i <= 4 ? 'medium' : 'hard',
    stem: `Giá trị của biểu thức $\\sqrt{${sq}} + |-${n}|$ bằng:`,
    correctText: `$${2 * n}$`,
    distractors: [`$0$`, `$${n}$`, `$${sq}$`, `$${2 * n + 2}$`],
    explanation: `Ta có $\\sqrt{${sq}} = ${n}$ và $|-${n}| = ${n}$, suy ra tổng bằng $${2 * n}$.`,
  });
}
// Ch III: Góc và đường thẳng song song (10)
for (let i = 1; i <= 10; i++) {
  const ang = 42 + i * 7;
  const sup = 180 - ang;
  addQ({
    grade: 7, chapterId: 'CHP_KNTT_7_03', difficulty: i <= 5 ? 'medium' : 'hard',
    stem: `Hai đường thẳng song song $a \\parallel b$ bị cắt bởi đường thẳng $c$ tạo thành hai góc trong cùng phía. Biết một góc bằng $${ang}^\\circ$, số đo góc còn lại là:`,
    correctText: `$${sup}^\\circ$`,
    distractors: [`$${ang}^\\circ$`, `$${Math.abs(90 - ang)}^\\circ$`, `$${sup + 10}^\\circ$`, `$${sup - 10}^\\circ$`],
    explanation: `Hai góc trong cùng phía bù nhau nên góc còn lại bằng $180^\\circ - ${ang}^\\circ = ${sup}^\\circ$.`,
  });
}
// Ch IV: Tam giác bằng nhau (10)
for (let i = 1; i <= 10; i++) {
  const a = 35 + i * 4, b = 45 + i * 3;
  const c = 180 - a - b;
  addQ({
    grade: 7, chapterId: 'CHP_KNTT_7_04', difficulty: i <= 5 ? 'medium' : 'hard',
    stem: `Cho $\\triangle ABC = \\triangle DEF$ với $\\widehat{A} = ${a}^\\circ, \\widehat{B} = ${b}^\\circ$. Số đo góc $\\widehat{F}$ bằng:`,
    correctText: `$${c}^\\circ$`,
    distractors: [`$${a}^\\circ$`, `$${b}^\\circ$`, `$${c + 10}^\\circ$`, `$${180 - a}^\\circ$`],
    explanation: `Vì $\\triangle ABC = \\triangle DEF$ nên $\\widehat{F} = \\widehat{C} = 180^\\circ - (${a}^\\circ + ${b}^\\circ) = ${c}^\\circ$.`,
  });
}
// Ch V: Thu thập và biểu diễn dữ liệu (10)
for (let i = 1; i <= 10; i++) {
  const total = 40 + i * 10;
  const pct = 15 + i * 5;
  const ans = (total * pct) / 100;
  addQ({
    grade: 7, chapterId: 'CHP_KNTT_7_05', difficulty: i <= 5 ? 'medium' : 'hard',
    stem: `Khảo sát $${total}$ học sinh về môn yêu thích, biểu đồ quạt tròn cho thấy Toán chiếm $${pct}\\%$. Số học sinh thích môn Toán là:`,
    correctText: `$${ans}$ học sinh`,
    distractors: [`$${ans + 5}$ học sinh`, `$${Math.max(1, ans - 5)}$ học sinh`, `$${ans + 10}$ học sinh`, `$${total - ans}$ học sinh`, `$${pct}$ học sinh`],
    explanation: `Số học sinh thích Toán là $${total} \\cdot ${pct}\\% = ${ans}$ học sinh.`,
  });
}
// Ch VI: Tỉ lệ thức & Đại lượng tỉ lệ (10)
for (let i = 1; i <= 10; i++) {
  const k = 2 + i;
  const x = 3 + i, y = k * x;
  addQ({
    grade: 7, chapterId: 'CHP_KNTT_7_07', difficulty: i <= 4 ? 'medium' : 'hard',
    stem: `Biết $y$ tỉ lệ thuận với $x$ theo hệ số tỉ lệ $k = ${k}$. Khi $x = ${x}$ thì giá trị của $y$ bằng:`,
    correctText: `$${y}$`,
    distractors: [`$${y + k}$`, `$${x + k}$`, `$${Math.max(1, y - x)}$`, `$${y * 2}$`],
    explanation: `Vì $y = kx$ nên $y = ${k} \\cdot ${x} = ${y}$.`,
  });
}
// Ch VII: Biểu thức đại số & Đa thức một biến (10)
for (let i = 1; i <= 10; i++) {
  const r = 2 + i;
  const b = -2 * r;
  addQ({
    grade: 7, chapterId: 'CHP_KNTT_7_08', difficulty: i <= 4 ? 'medium' : 'hard',
    stem: `Nghiệm của đa thức bậc nhất $Q(x) = 2x - ${Math.abs(b)}$ là:`,
    correctText: `$x = ${r}$`,
    distractors: [`$x = -${r}$`, `$x = ${Math.abs(b)}$`, `$x = ${r + 1}$`, `$x = ${r - 1}$`],
    explanation: `Cho $Q(x) = 0 \\Rightarrow 2x = ${Math.abs(b)} \\Rightarrow x = ${r}$.`,
  });
}
// Ch VIII: Biến cố & Xác suất (10)
for (let i = 1; i <= 10; i++) {
  const red = 2 + i, blue = 3 + i;
  const total = red + blue;
  const g = gcd(red, total);
  addQ({
    grade: 7, chapterId: 'CHP_KNTT_7_09', difficulty: i <= 5 ? 'medium' : 'hard',
    stem: `Một hộp có $${red}$ viên bi đỏ và $${blue}$ viên bi xanh cùng kích thước. Lấy ngẫu nhiên 1 viên bi, xác suất lấy được bi đỏ là:`,
    correctText: `$\\frac{${red / g}}{${total / g}}$`,
    distractors: [`$\\frac{${blue / gcd(blue, total)}}{${total / gcd(blue, total)}}$`, `$\\frac{1}{${red}}$`, `$\\frac{1}{${total}}$`, `$\\frac{${red}}{${blue}}$`],
    explanation: `Tổng số bi là $${total}$, nên xác suất lấy bi đỏ là $\\frac{${red}}{${total}} = \\frac{${red / g}}{${total / g}}$.`,
  });
}
// Ch IX: Quan hệ trong tam giác (10)
for (let i = 1; i <= 10; i++) {
  const a = 4 + i, b = 7 + i;
  const minInt = b - a + 1;
  addQ({
    grade: 7, chapterId: 'CHP_KNTT_7_10', difficulty: i <= 4 ? 'medium' : 'hard',
    stem: `Tam giác có hai cạnh bằng $${a}\\text{ cm}$ và $${b}\\text{ cm}$. Độ dài nguyên nhỏ nhất có thể của cạnh thứ ba là:`,
    correctText: `$${minInt}\\text{ cm}$`,
    distractors: [`$${b - a}\\text{ cm}$`, `$${minInt + 1}\\text{ cm}$`, `$${a + b}\\text{ cm}$`, `$${a}\\text{ cm}$`],
    explanation: `Cạnh thứ ba lớn hơn hiệu hai cạnh còn lại ($${b} - ${a} = ${b - a}\\text{ cm}$), nên giá trị nguyên nhỏ nhất là $${minInt}\\text{ cm}$.`,
  });
}
// Ch X: Hình khối (10)
for (let i = 1; i <= 10; i++) {
  const a = 3 + i, b = 4 + i, h = 5 + i;
  const vol = a * b * h;
  addQ({
    grade: 7, chapterId: 'CHP_KNTT_7_11', difficulty: i <= 5 ? 'medium' : 'hard',
    stem: `Một hình hộp chữ nhật có kích thước ba cạnh là $${a}\\text{ cm}, ${b}\\text{ cm}, ${h}\\text{ cm}$. Thể tích hình hộp chữ nhật bằng:`,
    correctText: `$${vol}\\text{ cm}^3$`,
    distractors: [`$${2 * (a + b) * h}\\text{ cm}^3$`, `$${a * b + h}\\text{ cm}^3$`, `$${vol + 12}\\text{ cm}^3$`, `$${vol - 6}\\text{ cm}^3$`],
    explanation: `Thể tích $V = a \\cdot b \\cdot h = ${a} \\cdot ${b} \\cdot ${h} = ${vol}\\text{ cm}^3$.`,
  });
}

// ============ GRADE 8 (100 questions across all 10 chapters) ============
// Ch I: Đa thức (10)
for (let i = 1; i <= 10; i++) {
  const a = 2 + i, b = 3 + i;
  const ans = a * b;
  addQ({
    grade: 8, chapterId: 'CHP_KNTT_8_01', difficulty: i <= 5 ? 'medium' : 'hard',
    stem: `Hệ số của hạng tử $x^3 y^2$ trong tích hai đơn thức $(${a}x^2 y) \\cdot (${b}xy)$ là:`,
    correctText: `$${ans}$`,
    distractors: [`$${a + b}$`, `$${ans + a}$`, `$${ans - 1}$`, `$${ans * 2}$`],
    explanation: `Nhân phần hệ số: $${a} \\cdot ${b} = ${ans}$ và phần biến $x^2 y \\cdot xy = x^3 y^2$.`,
  });
}
// Ch II: Hằng đẳng thức (10)
for (let i = 1; i <= 10; i++) {
  const x = 10 + i * 2, k = 3 + (i % 5);
  const ans = (x + k) * (x + k);
  addQ({
    grade: 8, chapterId: 'CHP_KNTT_8_02', difficulty: i <= 4 ? 'medium' : 'hard',
    stem: `Giá trị của biểu thức $A = x^2 + ${2 * k}x + ${k * k}$ tại $x = ${x}$ là:`,
    correctText: `$${ans}$`,
    distractors: [`$${x * x + k * k}$`, `$${(x - k) * (x - k)}$`, `$${ans + 10}$`, `$${ans - 10}$`],
    explanation: `Ta có $A = (x + ${k})^2$. Tại $x = ${x}$, $A = (${x} + ${k})^2 = ${ans}$.`,
  });
}
// Ch III: Tứ giác (10)
for (let i = 1; i <= 10; i++) {
  const a = 70 + i * 3, b = 85 + i * 2, c = 95 - i;
  const d = 360 - a - b - c;
  addQ({
    grade: 8, chapterId: 'CHP_KNTT_8_03', difficulty: i <= 5 ? 'medium' : 'hard',
    stem: `Tứ giác $ABCD$ có $\\widehat{A} = ${a}^\\circ, \\widehat{B} = ${b}^\\circ, \\widehat{C} = ${c}^\\circ$. Số đo góc $\\widehat{D}$ bằng:`,
    correctText: `$${d}^\\circ$`,
    distractors: [`$${d + 10}^\\circ$`, `$${d - 10}^\\circ$`, `$${180 - c}^\\circ$`, `$${d + 20}^\\circ$`],
    explanation: `Tổng 4 góc của tứ giác bằng $360^\\circ$, suy ra $\\widehat{D} = 360^\\circ - (${a}^\\circ + ${b}^\\circ + ${c}^\\circ) = ${d}^\\circ$.`,
  });
}
// Ch IV: Định lí Thalès (10)
for (let i = 1; i <= 10; i++) {
  const bc = 10 + i * 2;
  const mn = bc / 2;
  addQ({
    grade: 8, chapterId: 'CHP_KNTT_8_04', difficulty: i <= 5 ? 'medium' : 'hard',
    stem: `Trong $\\triangle ABC$, gọi $M, N$ lần lượt là trung điểm của $AB$ và $AC$. Biết $BC = ${bc}\\text{ cm}$, độ dài đường trung bình $MN$ bằng:`,
    correctText: `$${mn}\\text{ cm}$`,
    distractors: [`$${bc}\\text{ cm}$`, `$${mn + 2}\\text{ cm}$`, `$${Math.max(1, mn - 2)}\\text{ cm}$`, `$${bc * 2}\\text{ cm}$`],
    explanation: `Đường trung bình $MN$ song song và bằng nửa cạnh đáy $BC$: $MN = \\frac{${bc}}{2} = ${mn}\\text{ cm}$.`,
  });
}
// Ch V: Dữ liệu & Biểu đồ (10)
for (let i = 1; i <= 10; i++) {
  const v1 = 20 + i * 4, v2 = 30 + i * 6;
  const pct = Math.round(((v2 - v1) / v1) * 100);
  addQ({
    grade: 8, chapterId: 'CHP_KNTT_8_05', difficulty: i <= 5 ? 'medium' : 'hard',
    stem: `Doanh thu cửa hàng tăng từ $${v1}$ triệu đồng lên $${v2}$ triệu đồng. Mức tăng tương đối (làm tròn đến hàng đơn vị phần trăm) xấp xỉ:`,
    correctText: `$${pct}\\%$`,
    distractors: [`$${pct + 10}\\%$`, `$${Math.max(1, pct - 10)}\\%$`, `$${v2 - v1}\\%$`, `$${pct + 5}\\%$`],
    explanation: `Tỉ lệ tăng bằng $\\frac{${v2} - ${v1}}{${v1}} \\cdot 100\\% \\approx ${pct}\\%$.`,
  });
}
// Ch VI: Phân thức đại số (10)
for (let i = 1; i <= 10; i++) {
  const k = 2 + i;
  addQ({
    grade: 8, chapterId: 'CHP_KNTT_8_07', difficulty: i <= 5 ? 'medium' : 'hard',
    stem: `Điều kiện xác định của phân thức $\\frac{x + 1}{x - ${k}}$ là:`,
    correctText: `$x \\neq ${k}$`,
    distractors: [`$x \\neq -${k}$`, `$x \\neq -1$`, `$x = ${k}$`, `$x \\neq 0$`],
    explanation: `Phân thức xác định khi mẫu thức khác $0$: $x - ${k} \\neq 0 \\Leftrightarrow x \\neq ${k}$.`,
  });
}
// Ch VII: Phương trình & Hàm số bậc nhất (10)
for (let i = 1; i <= 10; i++) {
  const a = 2 + (i % 5), b = -3 + i, x = 2 + i;
  const y = a * x + b;
  addQ({
    grade: 8, chapterId: 'CHP_KNTT_8_08', difficulty: i <= 5 ? 'medium' : 'hard',
    stem: `Cho hàm số bậc nhất $y = ${a}x ${b >= 0 ? '+ ' + b : '- ' + Math.abs(b)}$. Giá trị của $y$ tại $x = ${x}$ là:`,
    correctText: `$y = ${y}$`,
    distractors: [`$y = ${y + a}$`, `$y = ${y - a}$`, `$y = ${a * x - b}$`, `$y = ${y + 2}$`],
    explanation: `Thay $x = ${x}$: $y = ${a} \\cdot ${x} ${b >= 0 ? '+' : ''}${b} = ${y}$.`,
  });
}
// Ch VIII: Xác suất biến cố (10)
for (let i = 1; i <= 10; i++) {
  const n = 10 + i * 2;
  const even = n / 2;
  addQ({
    grade: 8, chapterId: 'CHP_KNTT_8_09', difficulty: i <= 5 ? 'medium' : 'hard',
    stem: `Rút ngẫu nhiên 1 thẻ từ $${n}$ thẻ đánh số $1, 2, \\dots, ${n}$. Số kết quả thuận lợi cho biến cố "Rút được thẻ ghi số chẵn" là:`,
    correctText: `$${even}$`,
    distractors: [`$${even + 1}$`, `$${even - 1}$`, `$${n}$`, `$${even + 2}$`],
    explanation: `Từ $1$ đến $${n}$ có đúng $\\frac{${n}}{2} = ${even}$ số chẵn.`,
  });
}
// Ch IX: Tam giác đồng dạng (10)
for (let i = 1; i <= 10; i++) {
  const k = 2 + (i % 4), p1 = 12 + i * 3;
  const p2 = p1 * k;
  addQ({
    grade: 8, chapterId: 'CHP_KNTT_8_10', difficulty: i <= 5 ? 'medium' : 'hard',
    stem: `Cho $\\triangle ABC \\backsim \\triangle A'B'C'$ với tỉ số đồng dạng $k = \\frac{1}{${k}}$. Biết chu vi $\\triangle ABC$ là $${p1}\\text{ cm}$, chu vi $\\triangle A'B'C'$ bằng:`,
    correctText: `$${p2}\\text{ cm}$`,
    distractors: [`$${p1 + k}\\text{ cm}$`, `$${p2 + p1}\\text{ cm}$`, `$${Math.round(p1 / k)}\\text{ cm}$`, `$${p2 - 2}\\text{ cm}$`],
    explanation: `Tỉ số chu vi bằng tỉ số đồng dạng nên $P_{A'B'C'} = ${p1} \\cdot ${k} = ${p2}\\text{ cm}$.`,
  });
}
// Ch X: Hình khối (10)
for (let i = 1; i <= 10; i++) {
  const s = 3 + i, h = 6 + i * 3;
  const vol = (s * s * h) / 3;
  addQ({
    grade: 8, chapterId: 'CHP_KNTT_8_11', difficulty: i <= 5 ? 'medium' : 'hard',
    stem: `Một hình chóp tứ giác đều có cạnh đáy $a = ${s}\\text{ cm}$ và chiều cao $h = ${h}\\text{ cm}$. Thể tích hình chóp bằng:`,
    correctText: `$${vol}\\text{ cm}^3$`,
    distractors: [`$${s * s * h}\\text{ cm}^3$`, `$${vol + s}\\text{ cm}^3$`, `$${Math.max(1, vol - s)}\\text{ cm}^3$`, `$${vol * 2}\\text{ cm}^3$`],
    explanation: `Thể tích hình chóp $V = \\frac{1}{3} S_{\\text{đáy}} \\cdot h = \\frac{1}{3} \\cdot ${s}^2 \\cdot ${h} = ${vol}\\text{ cm}^3$.`,
  });
}

// ============ GRADE 9 (100 questions across all 10 chapters) ============
// Ch I: Hệ PT (10)
for (let i = 1; i <= 10; i++) {
  const x = 1 + i, y = 2 + (i % 4);
  const c1 = 2 * x + y, c2 = x + y;
  addQ({
    grade: 9, chapterId: 'CHP_KNTT_9_01', difficulty: i <= 4 ? 'medium' : 'hard',
    stem: `Nghiệm $(x; y)$ của hệ phương trình $\\begin{cases} 2x + y = ${c1} \\\\ x + y = ${c2} \\end{cases}$ là:`,
    correctText: `$(${x}; ${y})$`,
    distractors: [`$(${y}; ${x})$`, `$(${x + 1}; ${y})$`, `$(${x}; ${y + 1})$`, `$(${x - 1}; ${y + 1})$`],
    explanation: `Trừ hai phương trình theo vế: $x = ${c1} - ${c2} = ${x}$, suy ra $y = ${c2} - ${x} = ${y}$.`,
  });
}
// Ch II: Bất PT bậc nhất 1 ẩn (10)
for (let i = 1; i <= 10; i++) {
  const a = 2 + (i % 4), r = 2 + i;
  const b = a * r;
  addQ({
    grade: 9, chapterId: 'CHP_KNTT_9_02', difficulty: i <= 5 ? 'medium' : 'hard',
    stem: `Tập nghiệm của bất phương trình $${a}x - ${b} > 0$ là:`,
    correctText: `$x > ${r}$`,
    distractors: [`$x < ${r}$`, `$x \\ge ${r}$`, `$x > -${r}$`, `$x > ${b}$`],
    explanation: `$${a}x > ${b} \\Leftrightarrow x > ${r}$ (chia hai vế cho số dương $${a}$).`,
  });
}
// Ch III: Căn bậc hai & Căn bậc ba (10)
for (let i = 1; i <= 10; i++) {
  const n = 2 + i;
  const cube = n * n * n;
  addQ({
    grade: 9, chapterId: 'CHP_KNTT_9_03', difficulty: i <= 5 ? 'medium' : 'hard',
    stem: `Giá trị của $\\sqrt[3]{${cube}} + \\sqrt{${n * n}}$ bằng:`,
    correctText: `$${2 * n}$`,
    distractors: [`$${n}$`, `$${n * n}$`, `$${2 * n + 1}$`, `$${2 * n - 1}$`],
    explanation: `$\\sqrt[3]{${cube}} = ${n}$ và $\\sqrt{${n * n}} = ${n}$, tổng bằng $${2 * n}$.`,
  });
}
// Ch IV: Hệ thức lượng tam giác vuông (10)
for (let i = 1; i <= 10; i++) {
  const ang = 20 + i * 5;
  const comp = 90 - ang;
  addQ({
    grade: 9, chapterId: 'CHP_KNTT_9_04', difficulty: i <= 5 ? 'medium' : 'hard',
    stem: `Giá trị lượng giác $\\sin ${ang}^\\circ$ luôn bằng tỉ số nào dưới đây?`,
    correctText: `$\\cos ${comp}^\\circ$`,
    distractors: [`$\\cos ${ang}^\\circ$`, `$\\tan ${comp}^\\circ$`, `$\\sin ${comp}^\\circ$`, `$\\cot ${ang}^\\circ$`],
    explanation: `Hai góc phụ nhau (${ang}^\\circ + ${comp}^\\circ = 90^\\circ) có $\\sin ${ang}^\\circ = \\cos ${comp}^\\circ$.`,
  });
}
// Ch V: Đường tròn (10)
for (let i = 1; i <= 10; i++) {
  const R = 5 + i, d = 3 + i;
  const chordHalf = Math.round(Math.sqrt(R * R - d * d) * 10) / 10;
  // Use exact Pythagorean triples for clean integer answers
  const trips = [[5,3,4],[10,6,8],[13,5,12],[15,9,12],[17,8,15],[20,12,16],[25,7,24],[25,15,20],[26,10,24],[29,20,21]];
  const [rad, dist, half] = trips[i - 1];
  addQ({
    grade: 9, chapterId: 'CHP_KNTT_9_05', difficulty: i <= 4 ? 'medium' : 'hard',
    stem: `Cho đường tròn $(O; ${rad}\\text{ cm})$ và dây $AB$ cách tâm $O$ một khoảng $OH = ${dist}\\text{ cm}$. Độ dài dây $AB$ bằng:`,
    correctText: `$${half * 2}\\text{ cm}$`,
    distractors: [`$${half}\\text{ cm}$`, `$${rad + dist}\\text{ cm}$`, `$${half * 2 + 2}\\text{ cm}$`, `$${Math.max(2, half * 2 - 2)}\\text{ cm}$`],
    explanation: `Theo Pythagore: $HA = \\sqrt{${rad}^2 - ${dist}^2} = ${half}\\text{ cm} \\Rightarrow AB = 2HA = ${half * 2}\\text{ cm}$.`,
  });
}
// Ch VI: Hàm số y=ax^2 & PT bậc hai (10)
for (let i = 1; i <= 10; i++) {
  const a = 1 + (i % 3), b = -(2 + i), c = 1;
  const delta = b * b - 4 * a * c;
  addQ({
    grade: 9, chapterId: 'CHP_KNTT_9_07', difficulty: i <= 4 ? 'medium' : 'hard',
    stem: `Biệt thức $\\Delta$ của phương trình bậc hai $${a === 1 ? '' : a}x^2 - ${Math.abs(b)}x + 1 = 0$ bằng:`,
    correctText: `$\\Delta = ${delta}$`,
    distractors: [`$\\Delta = ${delta + 4}$`, `$\\Delta = ${b * b + 4 * a * c}$`, `$\\Delta = ${delta - 2}$`, `$\\Delta = ${Math.abs(b)}$`],
    explanation: `$\\Delta = (${b})^2 - 4 \\cdot ${a} \\cdot 1 = ${b * b} - ${4 * a} = ${delta}$.`,
  });
}
// Ch VII: Tần số & Tần số tương đối (10)
for (let i = 1; i <= 10; i++) {
  const N = 40 + i * 10;
  const f = 8 + i * 2;
  const rel = Math.round((f / N) * 1000) / 10;
  addQ({
    grade: 9, chapterId: 'CHP_KNTT_9_08', difficulty: i <= 5 ? 'medium' : 'hard',
    stem: `Trong mẫu số liệu cỡ $N = ${N}$, giá trị $x_0$ xuất hiện với tần số $m = ${f}$. Tần số tương đối của $x_0$ là:`,
    correctText: `$${rel}\\%$`,
    distractors: [`$${Number((rel + 5).toFixed(1))}\\%$`, `$${Number(Math.max(1, rel - 5).toFixed(1))}\\%$`, `$${f}\\%$`, `$${Number((rel * 2).toFixed(1))}\\%$`],
    explanation: `Tần số tương đối $f = \\frac{${f}}{${N}} \\cdot 100\\% = ${rel}\\%$.`,
  });
}
// Ch VIII: Xác suất biến cố (10)
for (let i = 1; i <= 10; i++) {
  const k = 2 + i;
  const total = k * 3;
  addQ({
    grade: 9, chapterId: 'CHP_KNTT_9_09', difficulty: i <= 5 ? 'medium' : 'hard',
    stem: `Hộp đựng $${total}$ tấm thẻ giống nhau gồm $${k}$ thẻ màu vàng và $${total - k}$ thẻ màu trắng. Rút ngẫu nhiên 1 thẻ, xác suất rút được thẻ màu trắng là:`,
    correctText: `$\\frac{2}{3}$`,
    distractors: [`$\\frac{1}{3}$`, `$\\frac{1}{${k}}$`, `$\\frac{1}{2}$`, `$\\frac{3}{4}$`],
    explanation: `Xác suất rút thẻ trắng là $\\frac{${total - k}}{${total}} = \\frac{2}{3}$.`,
  });
}
// Ch IX: Đường tròn ngoại tiếp & nội tiếp (10)
for (let i = 1; i <= 10; i++) {
  const a = 55 + i * 5;
  const c = 180 - a;
  addQ({
    grade: 9, chapterId: 'CHP_KNTT_9_10', difficulty: i <= 5 ? 'medium' : 'hard',
    stem: `Tứ giác $ABCD$ nội tiếp đường tròn có $\\widehat{A} = ${a}^\\circ$. Số đo góc đối diện $\\widehat{C}$ bằng:`,
    correctText: `$${c}^\\circ$`,
    distractors: [`$${a}^\\circ$`, `$${c + 10}^\\circ$`, `$${Math.max(10, c - 10)}^\\circ$`, `$${360 - a}^\\circ$`],
    explanation: `Trong tứ giác nội tiếp, tổng hai góc đối bằng $180^\\circ \\Rightarrow \\widehat{C} = 180^\\circ - ${a}^\\circ = ${c}^\\circ$.`,
  });
}
// Ch X: Hình trụ, nón, cầu (10)
for (let i = 1; i <= 10; i++) {
  const r = 2 + i, h = 5 + i;
  const vol = r * r * h;
  addQ({
    grade: 9, chapterId: 'CHP_KNTT_9_11', difficulty: i <= 5 ? 'medium' : 'hard',
    stem: `Một hình trụ có bán kính đáy $R = ${r}\\text{ cm}$ và chiều cao $h = ${h}\\text{ cm}$. Thể tích hình trụ bằng:`,
    correctText: `$${vol}\\pi\\text{ cm}^3$`,
    distractors: [`$${2 * r * h}\\pi\\text{ cm}^3$`, `$${Math.round(vol / 3)}\\pi\\text{ cm}^3$`, `$${vol + r}\\pi\\text{ cm}^3$`, `$${r * h}\\pi\\text{ cm}^3$`],
    explanation: `Thể tích hình trụ $V = \\pi R^2 h = \\pi \\cdot ${r}^2 \\cdot ${h} = ${vol}\\pi\\text{ cm}^3$.`,
  });
}

const sqlLines = ['-- Big Update v19.0: Add mathematically verified medium & hard KNTT Grade 6-9 questions with balanced A/B/C/D'];
for (const q of newQs) {
  sqlLines.push(
    `INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES (${sqlStr(q.id)}, ${q.grade}, ${sqlStr(q.courseId)}, ${sqlStr(q.chapterId)}, ${sqlStr(q.chapterTitle)}, 'practice', ${sqlStr(q.difficulty)}, ${sqlStr(q.patternKey)}, ${sqlStr(q.stem)}, ${sqlStr(q.opt_a)}, ${sqlStr(q.opt_b)}, ${sqlStr(q.opt_c)}, ${sqlStr(q.opt_d)}, ${sqlStr(q.correct_opt)}, ${sqlStr(q.explanation)}, 'published');`
  );
}

fs.writeFileSync(outSqlPath, sqlLines.join('\n') + '\n', 'utf8');
const dist = { A: 0, B: 0, C: 0, D: 0 };
for (const q of newQs) dist[q.correct_opt]++;
console.log(JSON.stringify({ addedNewQuestions: newQs.length, answerDistribution: dist, sqlPath: outSqlPath }, null, 2));
