import fs from 'node:fs';
import katex from 'katex';

const scratchDir = 'C:/Users/boyme/.gemini/antigravity/brain/b7bd8da5-9c4c-4ced-87ed-3fa72b3fc870/scratch';
const outSqlPath = 'g:/ANTIGRAVITY/TRANG WEB/web/migrations/0026_game_questions_v18_expansion.sql';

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

function stripLatexGarbage(s) {
  return String(s || '')
    .replace(/\\begin\{itemize\}[\s\S]*?\\item\[\]/g, '')
    .replace(/\\end\{itemize\}/g, '')
    .replace(/\\setlength\{[^}]*\}\{[^}]*\}/g, '')
    .replace(/\\item\[\]/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function norm(s) {
  return String(s || '').trim().toLowerCase().replace(/\s+/g, ' ');
}

function gcd(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) {
    [a, b] = [b, a % b];
  }
  return a;
}
function lcm(a, b) {
  return Math.abs(a * b) / gcd(a, b);
}

// 1. Audit existing rows: clean raw LaTeX leaks & archive duplicates
const existing = ['gq_6.json', 'gq_7.json', 'gq_8.json', 'gq_9.json'].flatMap((f) => loadJson(`${scratchDir}/${f}`));
const sqlLines = ['-- Big Update v18.0: Clean raw LaTeX leaks, archive duplicates, and add verified KNTT Grade 6-9 questions'];
const seenStems = new Set();
let cleanedCount = 0;
let archivedCount = 0;

for (const q of existing) {
  const cleanStem = stripLatexGarbage(q.stem);
  const cleanExp = stripLatexGarbage(q.explanation);
  const key = `${q.grade}|${q.chapter_id}|${norm(cleanStem)}`;
  if (seenStems.has(key)) {
    sqlLines.push(`UPDATE game_questions SET status = 'hidden' WHERE id = ${sqlStr(q.id)};`);
    archivedCount++;
    continue;
  }
  seenStems.add(key);
  if (cleanStem !== q.stem || cleanExp !== q.explanation) {
    sqlLines.push(
      `UPDATE game_questions SET stem = ${sqlStr(cleanStem)}, explanation = ${sqlStr(cleanExp)} WHERE id = ${sqlStr(q.id)};`
    );
    cleanedCount++;
  }
}

// 2. Programmatically generate mathematically verified questions
const newQuestions = [];
let seq = 1;

function addQ({ grade, chapterId, chapterTitle, difficulty, stem, correctText, distractors, explanation }) {
  const uniqDistractors = [];
  for (const d of distractors) {
    if (norm(d) !== norm(correctText) && !uniqDistractors.some((u) => norm(u) === norm(d))) {
      uniqDistractors.push(d);
    }
  }
  if (uniqDistractors.length < 3) throw new Error(`Not enough distinct distractors for: ${stem}`);
  const opts = [correctText, uniqDistractors[0], uniqDistractors[1], uniqDistractors[2]];
  // Deterministic rotation based on seq so A/B/C/D are evenly distributed
  const rot = seq % 4;
  const rotated = opts.map((_, i) => opts[(i + 4 - rot) % 4]);
  const correctLetter = ['A', 'B', 'C', 'D'][rot];

  // Validate KaTeX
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

  const id = `GQ_V18_G${grade}_${String(seq++).padStart(3, '0')}`;
  newQuestions.push({
    id,
    grade,
    courseId: `CRS_KNTT_${grade}`,
    chapterId,
    chapterTitle,
    difficulty,
    patternKey: `v18_${chapterId}_${difficulty}_${seq}`,
    stem,
    opt_a: rotated[0],
    opt_b: rotated[1],
    opt_c: rotated[2],
    opt_d: rotated[3],
    correct_opt: correctLetter,
    explanation,
  });
}

// --- GRADE 6: CHP_KNTT_6_02 (Tính chia hết) - 36 questions ---
const ch6_2 = { grade: 6, chapterId: 'CHP_KNTT_6_02', chapterTitle: 'Chương II. TÍNH CHIA HẾT TRONG TẬP HỢP CÁC SỐ TỰ NHIÊN' };
const uclnPairsEasy = [[12,18],[15,25],[16,24],[18,27],[20,30],[14,21],[24,36],[28,42],[30,45],[32,48],[36,54],[40,60]];
for (const [a, b] of uclnPairsEasy) {
  const ans = gcd(a, b);
  addQ({
    ...ch6_2,
    difficulty: 'easy',
    stem: `Ước chung lớn nhất $\\text{ƯCLN}(${a}, ${b})$ bằng bao nhiêu?`,
    correctText: `$${ans}$`,
    distractors: [`$${ans * 2}$`, `$${Math.max(1, Math.floor(ans / 2))}$`, `$${ans + 2}$`, `$${a}$`],
    explanation: `Phân tích hai số ra thừa số nguyên tố ta được $\\text{ƯCLN}(${a}, ${b}) = ${ans}$.`,
  });
}
const bcnnPairsMed = [[6,8],[8,12],[9,12],[10,15],[12,15],[12,18],[14,21],[15,20],[16,24],[18,24],[20,25],[15,18]];
for (const [a, b] of bcnnPairsMed) {
  const ans = lcm(a, b);
  addQ({
    ...ch6_2,
    difficulty: 'medium',
    stem: `Bội chung nhỏ nhất $\\text{BCNN}(${a}, ${b})$ bằng bao nhiêu?`,
    correctText: `$${ans}$`,
    distractors: [`$${ans * 2}$`, `$${gcd(a, b)}$`, `$${a + b}$`, `$${ans + a}$`],
    explanation: `Ta có $\\text{ƯCLN}(${a}, ${b}) = ${gcd(a, b)}$ nên $\\text{BCNN}(${a}, ${b}) = \\frac{${a} \\cdot ${b}}{${gcd(a, b)}} = ${ans}$.`,
  });
}
const hard6_2 = [
  [18, 24, 30], [12, 18, 30], [15, 20, 30], [24, 36, 48], [16, 24, 40], [20, 30, 50],
  [14, 21, 35], [18, 27, 45], [24, 32, 48], [30, 45, 75], [28, 42, 70], [36, 54, 90],
];
for (const [a, b, c] of hard6_2) {
  const ans = gcd(gcd(a, b), c);
  addQ({
    ...ch6_2,
    difficulty: 'hard',
    stem: `Số tự nhiên lớn nhất $x$ sao cho ${a}, ${b} và ${c} đều chia hết cho $x$ là:`,
    correctText: `$${ans}$`,
    distractors: [`$${ans * 2}$`, `$${ans + 3}$`, `$${Math.max(1, ans - 2)}$`, `$${a}$`],
    explanation: `Số $x$ lớn nhất cần tìm chính là $\\text{ƯCLN}(${a}, ${b}, ${c}) = ${ans}$.`,
  });
}

// --- GRADE 6: CHP_KNTT_6_08 (Số thập phân) - 36 questions ---
const ch6_8 = { grade: 6, chapterId: 'CHP_KNTT_6_08', chapterTitle: 'Chương VII. SỐ THẬP PHÂN' };
const decAddEasy = [[1.5,2.4],[3.2,4.5],[5.8,2.1],[7.4,1.6],[2.35,1.45],[4.25,3.75],[6.4,2.8],[9.5,1.5],[3.6,2.9],[8.2,1.9],[4.7,3.3],[5.25,2.75]];
for (const [a, b] of decAddEasy) {
  const ans = Number((a + b).toFixed(2));
  addQ({
    ...ch6_8,
    difficulty: 'easy',
    stem: `Tính tổng hai số thập phân: $${a} + ${b}$ bằng:`,
    correctText: `$${ans}$`,
    distractors: [`$${Number((ans + 0.5).toFixed(2))}$`, `$${Number((ans - 1).toFixed(2))}$`, `$${Number((ans + 1).toFixed(2))}$`],
    explanation: `Đặt tính thẳng hàng dấu phẩy: $${a} + ${b} = ${ans}$.`,
  });
}
const decMulMed = [[1.2,4],[2.5,6],[1.5,8],[3.2,5],[4.5,4],[0.25,12],[0.5,18],[1.25,8],[2.4,5],[3.5,6],[0.75,8],[1.6,5]];
for (const [a, b] of decMulMed) {
  const ans = Number((a * b).toFixed(2));
  addQ({
    ...ch6_8,
    difficulty: 'medium',
    stem: `Giá trị của tích $(- ${a}) \\cdot ${b}$ là:`,
    correctText: `$-${ans}$`,
    distractors: [`$${ans}$`, `$-${Number((ans + 1).toFixed(2))}$`, `$-${Number((ans * 2).toFixed(2))}$`],
    explanation: `Nhân hai số khác dấu cho kết quả âm: $(- ${a}) \\cdot ${b} = -${ans}$.`,
  });
}
const pctHard = [
  [200000, 10], [250000, 20], [400000, 15], [500000, 20], [300000, 25], [600000, 10],
  [800000, 25], [150000, 20], [350000, 10], [450000, 20], [1000000, 15], [120000, 25],
];
for (const [price, pct] of pctHard) {
  const ans = price * (100 - pct) / 100;
  addQ({
    ...ch6_8,
    difficulty: 'hard',
    stem: `Một chiếc ba lô giá $${price.toLocaleString('en-US').replace(/,/g, '\\,')}$ đồng được giảm giá $${pct}\\%$. Giá bán sau khi giảm là:`,
    correctText: `$${ans.toLocaleString('en-US').replace(/,/g, '\\,')}$ đồng`,
    distractors: [
      `$${(price - pct * 1000).toLocaleString('en-US').replace(/,/g, '\\,')}$ đồng`,
      `$${(price * pct / 100).toLocaleString('en-US').replace(/,/g, '\\,')}$ đồng`,
      `$${(ans + 20000).toLocaleString('en-US').replace(/,/g, '\\,')}$ đồng`,
    ],
    explanation: `Số tiền còn phải trả chiếm $${100 - pct}\\%$ giá gốc: $${price} \\cdot ${100 - pct}\\% = ${ans}$ đồng.`,
  });
}

// --- GRADE 6: CHP_KNTT_6_07 (Phân số) - 18 questions (medium & hard) ---
const ch6_7 = { grade: 6, chapterId: 'CHP_KNTT_6_07', chapterTitle: 'Chương VI. PHÂN SỐ' };
const fracMed = [[1,2,1,3],[1,3,1,4],[1,2,1,5],[2,3,1,6],[3,4,1,8],[2,5,3,10]];
for (const [a, b, c, d] of fracMed) {
  const num = a * d + b * c;
  const den = b * d;
  const g = gcd(num, den);
  const rn = num / g, rd = den / g;
  addQ({
    ...ch6_7,
    difficulty: 'medium',
    stem: `Kết quả rút gọn của phép cộng $\\frac{${a}}{${b}} + \\frac{${c}}{${d}}$ là:`,
    correctText: `$\\frac{${rn}}{${rd}}$`,
    distractors: [`$\\frac{${a + c}}{${b + d}}$`, `$\\frac{${rn + 1}}{${rd}}$`, `$\\frac{${rn}}{${rd + 1}}$`],
    explanation: `Quy đồng mẫu chung rồi cộng tử số: $\\frac{${a}}{${b}} + \\frac{${c}}{${d}} = \\frac{${rn}}{${rd}}$.`,
  });
}
const fracHard = [[2,3,24],[3,4,32],[2,5,45],[3,5,60],[4,7,42],[5,6,48],[3,8,64],[5,8,56],[2,7,35],[4,9,54],[5,9,72],[7,10,80]];
for (const [a, b, val] of fracHard) {
  const ans = (val * b) / a;
  addQ({
    ...ch6_7,
    difficulty: 'hard',
    stem: `Tìm một số biết $\\frac{${a}}{${b}}$ của số đó bằng $${val}$:`,
    correctText: `$${ans}$`,
    distractors: [`$${Math.round((val * a) / b)}$`, `$${ans + 6}$`, `$${Math.max(1, ans - 6)}$`],
    explanation: `Số cần tìm là $${val} : \\frac{${a}}{${b}} = ${val} \\cdot \\frac{${b}}{${a}} = ${ans}$.`,
  });
}

// --- GRADE 7 (44 questions across Ch I, VI, VII, IX) ---
const ch7_1 = { grade: 7, chapterId: 'CHP_KNTT_7_01', chapterTitle: 'Chương I. SỐ HỮU TỈ' };
for (let k = 3; k <= 8; k++) {
  const ans = Math.pow(2, k + 2);
  addQ({
    ...ch7_1,
    difficulty: k <= 5 ? 'easy' : 'medium',
    stem: `Giá trị của biểu thức $2^{${k}} \\cdot 2^{2}$ là:`,
    correctText: `$${ans}$`,
    distractors: [`$${Math.pow(2, k * 2)}$`, `$${ans / 2}$`, `$${ans + 4}$`, `$${ans * 2}$`],
    explanation: `Nhân hai lũy thừa cùng cơ số: $2^{${k}} \\cdot 2^{2} = 2^{${k + 2}} = ${ans}$.`,
  });
}
const ch7_6 = { grade: 7, chapterId: 'CHP_KNTT_7_07', chapterTitle: 'Chương VI. TỈ LỆ THỨC VÀ ĐẠI LƯỢNG TỈ LỆ' };
const propList = [[3,5,15],[2,7,14],[4,9,27],[5,6,24],[3,8,32],[5,8,40],[4,7,28],[3,4,20],[2,9,36],[5,9,45],[6,7,35],[7,8,48]];
for (let i = 0; i < propList.length; i++) {
  const [a, b, d] = propList[i];
  const x = (a * d) / b;
  if (!Number.isInteger(x)) continue;
  addQ({
    ...ch7_6,
    difficulty: i < 4 ? 'easy' : i < 8 ? 'medium' : 'hard',
    stem: `Tìm $x$ biết tỉ lệ thức $\\frac{x}{${d}} = \\frac{${a}}{${b}}$:`,
    correctText: `$x = ${x}$`,
    distractors: [`$x = ${x + 2}$`, `$x = ${Math.max(1, x - 2)}$`, `$x = ${x * 2}$`],
    explanation: `Theo tính chất tỉ lệ thức: $x = \\frac{${a} \\cdot ${d}}{${b}} = ${x}$.`,
  });
}
const ch7_7 = { grade: 7, chapterId: 'CHP_KNTT_7_08', chapterTitle: 'Chương VII. BIỂU THỨC ĐẠI SỐ VÀ ĐA THỨC MỘT BIẾN' };
const polyEval = [[2,3,-1,2],[3,-2,5,1],[1,4,-3,3],[2,-5,4,3],[4,-1,-2,2],[3,2,-6,2],[5,-3,1,2],[2,1,7,-2],[3,-4,2,-1],[1,-6,8,4],[2,3,1,-3],[4,-2,3,-2]];
for (let i = 0; i < polyEval.length; i++) {
  const [a, b, c, x] = polyEval[i];
  const ans = a * x * x + b * x + c;
  addQ({
    ...ch7_7,
    difficulty: i < 4 ? 'easy' : i < 8 ? 'medium' : 'hard',
    stem: `Cho đa thức $P(x) = ${a}x^2 ${b >= 0 ? '+ ' + b : '- ' + Math.abs(b)}x ${c >= 0 ? '+ ' + c : '- ' + Math.abs(c)}$. Giá trị của $P(${x})$ bằng:`,
    correctText: `$${ans}$`,
    distractors: [`$${ans + 2}$`, `$${ans - 2}$`, `$${ans + 4}$`],
    explanation: `Thay $x = ${x}$ vào $P(x)$: $P(${x}) = ${a}\\cdot(${x})^2 ${b >= 0 ? '+' : ''}${b}\\cdot(${x}) ${c >= 0 ? '+' : ''}${c} = ${ans}$.`,
  });
}
const ch7_9 = { grade: 7, chapterId: 'CHP_KNTT_7_10', chapterTitle: 'Chương IX. QUAN HỆ GIỮA CÁC YẾU TỐ TRONG MỘT TAM GIÁC' };
const triPairs = [[3,5],[4,7],[5,8],[6,10],[5,11],[7,12],[8,13],[9,14],[6,11],[7,15],[8,15],[10,17]];
for (let i = 0; i < triPairs.length; i++) {
  const [a, b] = triPairs[i];
  const maxInt = a + b - 1;
  addQ({
    ...ch7_9,
    difficulty: i < 6 ? 'medium' : 'hard',
    stem: `Một tam giác có hai cạnh dài $${a}\\text{ cm}$ và $${b}\\text{ cm}$. Độ dài nguyên lớn nhất có thể của cạnh thứ ba là:`,
    correctText: `$${maxInt}\\text{ cm}$`,
    distractors: [`$${a + b}\\text{ cm}$`, `$${maxInt - 1}\\text{ cm}$`, `$${b - a}\\text{ cm}$`],
    explanation: `Theo bất đẳng thức tam giác, cạnh thứ ba nhỏ hơn $${a} + ${b} = ${a + b}\\text{ cm}$, nên giá trị nguyên lớn nhất là $${maxInt}\\text{ cm}$.`,
  });
}

// --- GRADE 8 (46 questions across Ch II, IV, VI, VII) ---
const ch8_2 = { grade: 8, chapterId: 'CHP_KNTT_8_02', chapterTitle: 'Chương II. HẰNG ĐẲNG THỨC ĐÁNG NHỚ VÀ ỨNG DỤNG' };
const hdtPairs = [[102,98],[53,47],[75,25],[64,36],[85,15],[92,8],[45,55],[105,95],[112,88],[65,35],[72,28],[84,16]];
for (let i = 0; i < hdtPairs.length; i++) {
  const [a, b] = hdtPairs[i];
  const ans = a * a - b * b;
  addQ({
    ...ch8_2,
    difficulty: i < 4 ? 'easy' : i < 8 ? 'medium' : 'hard',
    stem: `Tính nhanh giá trị của biểu thức $${a}^2 - ${b}^2$ bằng hằng đẳng thức:`,
    correctText: `$${ans}$`,
    distractors: [`$${ans + 100}$`, `$${ans - 100}$`, `$${(a - b) * (a - b)}$`],
    explanation: `$${a}^2 - ${b}^2 = (${a} - ${b})(${a} + ${b}) = ${a - b} \\cdot ${a + b} = ${ans}$.`,
  });
}
const ch8_4 = { grade: 8, chapterId: 'CHP_KNTT_8_04', chapterTitle: 'Chương IV. ĐỊNH LÍ THALÈS' };
const thalesList = [[4,6,8],[3,5,9],[4,10,6],[5,10,7],[6,9,8],[4,8,10],[3,6,12],[5,15,6],[6,12,9],[8,12,10]];
for (let i = 0; i < thalesList.length; i++) {
  const [am, mb, an] = thalesList[i];
  const nc = (mb * an) / am;
  if (!Number.isInteger(nc)) continue;
  addQ({
    ...ch8_4,
    difficulty: i < 4 ? 'medium' : 'hard',
    stem: `Cho $\\triangle ABC$ có $MN \\parallel BC$ ($M \\in AB, N \\in AC$). Biết $AM = ${am}\\text{ cm}, MB = ${mb}\\text{ cm}, AN = ${an}\\text{ cm}$. Độ dài $NC$ bằng:`,
    correctText: `$${nc}\\text{ cm}$`,
    distractors: [`$${nc + 2}\\text{ cm}$`, `$${Math.max(1, nc - 2)}\\text{ cm}$`, `$${an + mb}\\text{ cm}$`, `$${nc + 4}\\text{ cm}$`],
    explanation: `Theo định lí Thalès: $\\frac{AM}{MB} = \\frac{AN}{NC} \\Rightarrow NC = \\frac{${mb} \\cdot ${an}}{${am}} = ${nc}\\text{ cm}$.`,
  });
}
const ch8_7 = { grade: 8, chapterId: 'CHP_KNTT_8_08', chapterTitle: 'Chương VII. PHƯƠNG TRÌNH BẬC NHẤT VÀ HÀM SỐ BẬC NHẤT' };
const linEqs = [[2,-6],[3,-12],[4,8],[5,-25],[3,15],[6,-18],[2,14],[7,-21],[4,-28],[5,30],[8,-32],[9,-27]];
for (let i = 0; i < linEqs.length; i++) {
  const [a, b] = linEqs[i];
  const ans = -b / a;
  addQ({
    ...ch8_7,
    difficulty: i < 4 ? 'easy' : i < 8 ? 'medium' : 'hard',
    stem: `Nghiệm của phương trình bậc nhất $${a}x ${b >= 0 ? '+ ' + b : '- ' + Math.abs(b)} = 0$ là:`,
    correctText: `$x = ${ans}$`,
    distractors: [`$x = ${-ans}$`, `$x = ${ans + 1}$`, `$x = ${ans - 1}$`],
    explanation: `$${a}x = ${-b} \\Rightarrow x = ${ans}$.`,
  });
}
const ch8_6 = { grade: 8, chapterId: 'CHP_KNTT_8_07', chapterTitle: 'Chương VI. PHÂN THỨC ĐẠI SỐ' };
for (let k = 2; k <= 13; k++) {
  const ans = k + 1;
  addQ({
    ...ch8_6,
    difficulty: k <= 6 ? 'medium' : 'hard',
    stem: `Giá trị của phân thức $\\frac{x^2 - 1}{x - 1}$ tại $x = ${k}$ là:`,
    correctText: `$${ans}$`,
    distractors: [`$${k - 1}$`, `$${k * k - 1}$`, `$${ans + 2}$`, `$${k * 2}$`],
    explanation: `Với $x \\neq 1$, rút gọn $\\frac{(x-1)(x+1)}{x-1} = x + 1$. Thay $x = ${k}$ được $${ans}$.`,
  });
}

// --- GRADE 9 (48 questions across Ch I, III, IV, VI) ---
const ch9_1 = { grade: 9, chapterId: 'CHP_KNTT_9_01', chapterTitle: 'Chương I. PHƯƠNG TRÌNH VÀ HỆ HAI PHƯƠNG TRÌNH BẬC NHẤT HAI ẨN' };
const sysList = [[3,1],[4,2],[5,2],[6,1],[5,3],[7,2],[6,4],[8,3],[7,4],[9,2],[8,5],[10,3]];
for (let i = 0; i < sysList.length; i++) {
  const [x, y] = sysList[i];
  const s = x + y, d = x - y;
  addQ({
    ...ch9_1,
    difficulty: i < 4 ? 'easy' : i < 8 ? 'medium' : 'hard',
    stem: `Nghiệm $(x; y)$ của hệ phương trình $\\begin{cases} x + y = ${s} \\\\ x - y = ${d} \\end{cases}$ là:`,
    correctText: `$(${x}; ${y})$`,
    distractors: [`$(${y}; ${x})$`, `$(${x + 1}; ${y - 1})$`, `$(${x - 1}; ${y + 1})$`],
    explanation: `Cộng hai phương trình: $2x = ${s + d} \\Rightarrow x = ${x}$, suy ra $y = ${s} - ${x} = ${y}$.`,
  });
}
const ch9_3 = { grade: 9, chapterId: 'CHP_KNTT_9_03', chapterTitle: 'Chương III. CĂN BẬC HAI VÀ CĂN BẬC BA' };
const sqrtList = [[4,9],[9,16],[16,25],[25,36],[36,49],[49,64],[64,81],[81,100],[4,25],[9,36],[16,49],[25,64]];
for (let i = 0; i < sqrtList.length; i++) {
  const [a, b] = sqrtList[i];
  const ans = Math.sqrt(a) + Math.sqrt(b);
  addQ({
    ...ch9_3,
    difficulty: i < 4 ? 'easy' : i < 8 ? 'medium' : 'hard',
    stem: `Giá trị của biểu thức $\\sqrt{${a}} + \\sqrt{${b}}$ bằng:`,
    correctText: `$${ans}$`,
    distractors: [`$${ans + 2}$`, `$${Math.abs(Math.sqrt(a) - Math.sqrt(b))}$`, `$${Math.sqrt(a) * Math.sqrt(b)}$`, `$${ans + 4}$`],
    explanation: `$\\sqrt{${a}} = ${Math.sqrt(a)}$ và $\\sqrt{${b}} = ${Math.sqrt(b)}$, nên tổng bằng $${ans}$.`,
  });
}
const ch9_6 = {
  grade: 9,
  chapterId: 'CHP_KNTT_9_07',
  chapterTitle: 'Chương VI. HÀM SỐ Y = AX$^2$ (A $\\ne$ 0). PHƯƠNG TRÌNH BẬC HAI MỘT ẨN',
};
const vietePairs = [[1,3],[2,4],[1,5],[2,5],[3,4],[3,5],[2,6],[3,6],[4,5],[1,6],[2,7],[4,6]];
for (let i = 0; i < vietePairs.length; i++) {
  const [r1, r2] = vietePairs[i];
  const S = r1 + r2;
  const P = r1 * r2;
  const sumSq = r1 * r1 + r2 * r2;
  addQ({
    ...ch9_6,
    difficulty: i < 6 ? 'medium' : 'hard',
    stem: `Gọi $x_1, x_2$ là hai nghiệm của phương trình $x^2 - ${S}x + ${P} = 0$. Giá trị biểu thức $x_1^2 + x_2^2$ bằng:`,
    correctText: `$${sumSq}$`,
    distractors: [`$${S * S}$`, `$${S * S + 2 * P}$`, `$${sumSq + 2}$`, `$${sumSq + 4}$`],
    explanation: `Theo Viète: $x_1 + x_2 = ${S}, x_1x_2 = ${P}$. Suy ra $x_1^2 + x_2^2 = (x_1+x_2)^2 - 2x_1x_2 = ${S * S} - ${2 * P} = ${sumSq}$.`,
  });
}
const ch9_4 = { grade: 9, chapterId: 'CHP_KNTT_9_04', chapterTitle: 'Chương IV. HỆ THỨC LƯỢNG TRONG TAM GIÁC VUÔNG' };
const pythTriples = [[3,4,5],[6,8,10],[5,12,13],[9,12,15],[8,15,17],[12,16,20],[7,24,25],[15,20,25],[10,24,26],[12,35,37],[16,30,34],[20,21,29]];
for (let i = 0; i < pythTriples.length; i++) {
  const [a, b, c] = pythTriples[i];
  const g = gcd(a, c);
  addQ({
    ...ch9_4,
    difficulty: i < 4 ? 'easy' : i < 8 ? 'medium' : 'hard',
    stem: `Cho $\\triangle ABC$ vuông tại $A$ có $AB = ${b}, AC = ${a}, BC = ${c}$. Giá trị của $\\sin B$ bằng:`,
    correctText: `$\\frac{${a / g}}{${c / g}}$`,
    distractors: [`$\\frac{${b / gcd(b, c)}}{${c / gcd(b, c)}}$`, `$\\frac{${a / gcd(a, b)}}{${b / gcd(a, b)}}$`, `$\\frac{${c / g}}{${a / g}}$`],
    explanation: `Trong $\\triangle ABC$ vuông tại $A$, $\\sin B = \\frac{AC}{BC} = \\frac{${a}}{${c}} = \\frac{${a / g}}{${c / g}}$.`,
  });
}

for (const q of newQuestions) {
  sqlLines.push(
    `INSERT OR IGNORE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES (${sqlStr(q.id)}, ${q.grade}, ${sqlStr(q.courseId)}, ${sqlStr(q.chapterId)}, ${sqlStr(q.chapterTitle)}, 'practice', ${sqlStr(q.difficulty)}, ${sqlStr(q.patternKey)}, ${sqlStr(q.stem)}, ${sqlStr(q.opt_a)}, ${sqlStr(q.opt_b)}, ${sqlStr(q.opt_c)}, ${sqlStr(q.opt_d)}, ${sqlStr(q.correct_opt)}, ${sqlStr(q.explanation)}, 'published');`
  );
}

fs.writeFileSync(outSqlPath, sqlLines.join('\n') + '\n', 'utf8');
console.log(
  JSON.stringify({
    cleanedRawLatexRows: cleanedCount,
    archivedDuplicateRows: archivedCount,
    addedNewQuestions: newQuestions.length,
    byGrade: [6, 7, 8, 9].map((g) => ({ grade: g, count: newQuestions.filter((x) => x.grade === g).length })),
    sqlPath: outSqlPath,
  }, null, 2)
);
