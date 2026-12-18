import fs from 'node:fs';
import katex from 'katex';

const CLEANED_PATH = String.raw`C:\Users\boyme\.gemini\antigravity\brain\b7bd8da5-9c4c-4ced-87ed-3fa72b3fc870\scratch\cleaned_game_qs.json`;
const FC_SEED_PATH = 'seeds/flashcards_6_7_8_9.sql';

function esc(s) {
  return String(s).replace(/'/g, "''");
}

function isKatexValid(text) {
  const parts = String(text || '').split(/(\$[^$]+\$)/g);
  for (const part of parts) {
    if (part.startsWith('$') && part.endsWith('$')) {
      const tex = part.slice(1, -1);
      try {
        katex.renderToString(tex, { throwOnError: true, strict: false });
      } catch {
        return false;
      }
    }
  }
  return true;
}

// Deterministic seeded shuffle so generated theory MCQs stay stable across runs
function seededPick(arr, n, seedNum) {
  const copy = [...arr];
  let x = seedNum + 137;
  for (let i = copy.length - 1; i > 0; i--) {
    x = (x * 1664525 + 1013904223) >>> 0;
    const j = x % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, n);
}

const rawData = JSON.parse(fs.readFileSync(CLEANED_PATH, 'utf8'));
const practiceQs = rawData.questions || [];

let katexDropped = 0;
const validPractice = [];
const chapMetaMap = {};

for (const q of practiceQs) {
  chapMetaMap[q.chapter_id] = { grade: q.grade, course_id: q.course_id, chapter_title: q.chapter_title };
  if ([q.stem, q.opt_a, q.opt_b, q.opt_c, q.opt_d].every(isKatexValid)) {
    validPractice.push(q);
  } else {
    katexDropped++;
  }
}

// Parse chapter theory items from flashcards_6_7_8_9.sql (READ-ONLY, never modifying flashcards!)
// to create isolated Theory 4-option MCQs strictly for `game_questions`
const fcSql = fs.readFileSync(FC_SEED_PATH, 'utf8');
const byChapterTheory = {};
for (const line of fcSql.split(/\r?\n/)) {
  const m = line.match(/VALUES \('([^']+)', '([^']+)', '((?:[^']|'')*)', '((?:[^']|'')*)', (\d+)\);/);
  if (!m) continue;
  const [, id, chId, cardA, cardB] = m;
  if (!chId.startsWith('CHP_KNTT_')) continue;
  const a = cardA.replace(/''/g, "'");
  const b = cardB.replace(/''/g, "'");
  if (!byChapterTheory[chId]) byChapterTheory[chId] = [];
  byChapterTheory[chId].push({ id, a, b });
}

const theoryQs = [];
const LETTERS = ['A', 'B', 'C', 'D'];

for (const [chId, items] of Object.entries(byChapterTheory)) {
  const meta = chapMetaMap[chId];
  if (!meta || items.length < 4) continue;
  // Take up to 6 distinct theory MCQs per chapter for rich mixed gameplay
  const pickedItems = items.slice(0, 6);
  pickedItems.forEach((item, idx) => {
    const distractors = seededPick(
      items.filter((o) => o.id !== item.id && o.b !== item.b).map((o) => o.b),
      3,
      idx * 31 + meta.grade * 7
    );
    if (distractors.length < 3) return;
    const allOpts = seededPick([item.b, ...distractors], 4, idx * 17 + chId.length);
    const correctIdx = allOpts.indexOf(item.b);
    if (correctIdx === -1) return;
    const qObj = {
      id: `GQ_TH_${chId.replace('CHP_KNTT_', '')}_${String(idx + 1).padStart(2, '0')}`,
      grade: meta.grade,
      course_id: meta.course_id,
      chapter_id: chId,
      chapter_title: meta.chapter_title,
      question_type: 'theory',
      difficulty: 'easy',
      pattern_key: `TH_${chId}_${idx + 1}`,
      stem: `[Lý thuyết SGK] ${item.a}`,
      opt_a: allOpts[0],
      opt_b: allOpts[1],
      opt_c: allOpts[2],
      opt_d: allOpts[3],
      correct_opt: LETTERS[correctIdx],
      explanation: `Theo lý thuyết ${meta.chapter_title}: ${item.a} ⇒ ${item.b}.`,
    };
    if ([qObj.stem, qObj.opt_a, qObj.opt_b, qObj.opt_c, qObj.opt_d].every(isKatexValid)) {
      theoryQs.push(qObj);
    }
  });
}

const finalQs = [...validPractice, ...theoryQs];
const sqlLines = ["DELETE FROM game_questions WHERE id LIKE 'GQ_%';"];

for (const q of finalQs) {
  sqlLines.push(
    `INSERT OR REPLACE INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES ('${esc(q.id)}', ${q.grade}, '${esc(q.course_id)}', '${esc(q.chapter_id)}', '${esc(q.chapter_title)}', '${esc(q.question_type)}', '${esc(q.difficulty)}', '${esc(q.pattern_key)}', '${esc(q.stem)}', '${esc(q.opt_a)}', '${esc(q.opt_b)}', '${esc(q.opt_c)}', '${esc(q.opt_d)}', '${esc(q.correct_opt)}', '${esc(q.explanation || '')}', 'published');`
  );
}

fs.mkdirSync('seeds', { recursive: true });
fs.writeFileSync('seeds/game_questions_6_7_8_9.sql', sqlLines.join('\n') + '\n', 'utf8');
console.log(
  `Verified KaTeX: kept ${validPractice.length} practice Qs (dropped ${katexDropped} invalid KaTeX) + ${theoryQs.length} theory MCQs = ${finalQs.length} total Game Qs across ${Object.keys(chapMetaMap).length} chapters!`
);
