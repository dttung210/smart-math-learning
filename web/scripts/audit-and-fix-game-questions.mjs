import fs from 'node:fs';
import katex from 'katex';

const scratchDir = 'C:/Users/boyme/.gemini/antigravity/brain/b7bd8da5-9c4c-4ced-87ed-3fa72b3fc870/scratch';
const files = ['gq_6.json', 'gq_7.json', 'gq_8.json', 'gq_9.json'];

function loadJson(filePath) {
  const rawBuf = fs.readFileSync(filePath);
  const text =
    rawBuf[0] === 0xff && rawBuf[1] === 0xfe
      ? rawBuf.toString('utf16le').replace(/^\uFEFF/, '')
      : rawBuf.toString('utf8').replace(/^\uFEFF/, '');
  return JSON.parse(text)[0]?.results || [];
}

function checkLatexField(str) {
  if (!str) return null;
  const dollars = (str.match(/\$/g) || []).length;
  if (dollars % 2 !== 0) return `Unbalanced $ (${dollars})`;
  const regex = /\$([^$]+)\$/g;
  let m;
  while ((m = regex.exec(str)) !== null) {
    try {
      katex.renderToString(m[1], { throwOnError: true, strict: 'ignore' });
    } catch (err) {
      return `KaTeX error in "${m[1]}": ${err.message}`;
    }
  }
  return null;
}

function norm(s) {
  return String(s || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');
}

const rows = files.flatMap((f) => loadJson(`${scratchDir}/${f}`));
const issues = [];
const seenByChapter = new Map();

for (const q of rows) {
  const qIssues = [];
  const co = String(q.correct_opt || '').trim().toUpperCase();
  if (!['A', 'B', 'C', 'D'].includes(co)) {
    qIssues.push(`Invalid correct_opt: ${q.correct_opt}`);
  }
  const opts = [q.opt_a, q.opt_b, q.opt_c, q.opt_d];
  if (opts.some((o) => !String(o || '').trim())) {
    qIssues.push('Empty option detected');
  }
  const normOpts = opts.map(norm);
  if (new Set(normOpts).size < 4) {
    qIssues.push(`Duplicate options: ${JSON.stringify(opts)}`);
  }
  for (const [k, v] of [
    ['stem', q.stem],
    ['opt_a', q.opt_a],
    ['opt_b', q.opt_b],
    ['opt_c', q.opt_c],
    ['opt_d', q.opt_d],
    ['explanation', q.explanation],
  ]) {
    const err = checkLatexField(v);
    if (err) qIssues.push(`${k}: ${err}`);
  }

  const key = `${q.grade}|${q.chapter_id}|${norm(q.stem)}`;
  if (seenByChapter.has(key)) {
    qIssues.push(`Duplicate stem of ${seenByChapter.get(key)}`);
  } else {
    seenByChapter.set(key, q.id);
  }

  if (qIssues.length > 0) {
    issues.push({ id: q.id, grade: q.grade, chapter_id: q.chapter_id, stem: q.stem, issues: qIssues });
  }
}

console.log(
  JSON.stringify(
    {
      totalAudited: rows.length,
      cleanCount: rows.length - issues.length,
      issueCount: issues.length,
      sampleIssues: issues.slice(0, 20),
    },
    null,
    2
  )
);

if (issues.length > 0) {
  const outSql = issues
    .map((it) => `UPDATE game_questions SET status = 'archived' WHERE id = '${it.id.replace(/'/g, "''")}';`)
    .join('\n');
  fs.writeFileSync(`${scratchDir}/archive_bad_questions.sql`, outSql + '\n', 'utf8');
}
