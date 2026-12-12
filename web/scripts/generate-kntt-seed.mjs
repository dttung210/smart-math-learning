import fs from 'node:fs';
import path from 'node:path';

const SRC = 'c:/Users/boyme/Downloads/muc_luc_toan_thcs_6_7_8_9_kntt.md';
const OUT = 'g:/ANTIGRAVITY/TRANG WEB/web/seeds/kntt_6_7_8_9.sql';

function cleanText(raw) {
  return raw
    .replace(/\s*\*\(Trang\s+\d+\)\*\s*$/i, '')
    .replace(/\$y\s*=\s*ax\^2\$\s*\(\$a\s*\\ne\s*0\$\)/g, 'y = ax² (a ≠ 0)')
    .replace(/\$/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function sqlStr(s) {
  return `'${String(s).replace(/'/g, "''")}'`;
}

const md = fs.readFileSync(SRC, 'utf8');
const lines = md.split(/\r?\n/);

const courses = [];
let curCourse = null;
let curChapter = null;

for (const line of lines) {
  const gradeMatch = line.match(/^##\s+LỚP\s+(\d+)\s*$/i);
  if (gradeMatch) {
    const grade = gradeMatch[1];
    curCourse = {
      id: `CRS_KNTT_${grade}`,
      grade: Number(grade),
      title: `Toán ${grade} – KNTT`,
      sort_order: Number(grade) - 5,
      chapters: [],
    };
    courses.push(curCourse);
    curChapter = null;
    continue;
  }

  const chapterMatch = line.match(/^####\s+(.+)$/);
  if (chapterMatch && curCourse) {
    const chIdx = curCourse.chapters.length + 1;
    const chTitle = cleanText(chapterMatch[1]);
    curChapter = {
      id: `CHP_KNTT_${curCourse.grade}_${String(chIdx).padStart(2, '0')}`,
      title: chTitle,
      sort_order: chIdx,
      lessons: [],
    };
    curCourse.chapters.push(curChapter);
    continue;
  }

  const lessonMatch = line.match(/^-\s+(.+)$/);
  if (lessonMatch && curCourse && curChapter) {
    const lsIdx = curChapter.lessons.length + 1;
    const lsTitle = cleanText(lessonMatch[1]);
    curChapter.lessons.push({
      id: `LSN_KNTT_${curCourse.grade}_${String(curChapter.sort_order).padStart(2, '0')}_${String(lsIdx).padStart(2, '0')}`,
      title: lsTitle,
      sort_order: lsIdx,
    });
  }
}

const sqlLines = [
  '-- Idempotent seed: Mục lục SGK Toán THCS (Lớp 6 - 7 - 8 - 9) Bộ Kết nối tri thức',
  '-- Chỉ chèn cấu trúc Khối lớp -> Chương -> Bài học (không xóa dữ liệu hiện có).',
  '',
];

let totalChapters = 0;
let totalLessons = 0;

for (const c of courses) {
  sqlLines.push(
    `INSERT OR IGNORE INTO courses (id, title, sort_order, status) VALUES (${sqlStr(c.id)}, ${sqlStr(c.title)}, ${c.sort_order}, 'published');`
  );
  for (const ch of c.chapters) {
    totalChapters++;
    sqlLines.push(
      `INSERT OR IGNORE INTO chapters (id, course_id, title, sort_order, status) VALUES (${sqlStr(ch.id)}, ${sqlStr(c.id)}, ${sqlStr(ch.title)}, ${ch.sort_order}, 'published');`
    );
    for (const ls of ch.lessons) {
      totalLessons++;
      sqlLines.push(
        `INSERT OR IGNORE INTO lessons (id, chapter_id, title, sort_order, status) VALUES (${sqlStr(ls.id)}, ${sqlStr(ch.id)}, ${sqlStr(ls.title)}, ${ls.sort_order}, 'published');`
      );
    }
  }
  sqlLines.push('');
}

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, sqlLines.join('\n'), 'utf8');

console.log(
  JSON.stringify(
    {
      ok: true,
      courses: courses.map((c) => ({
        id: c.id,
        title: c.title,
        chapters: c.chapters.length,
        lessons: c.chapters.reduce((s, ch) => s + ch.lessons.length, 0),
      })),
      totalCourses: courses.length,
      totalChapters,
      totalLessons,
    },
    null,
    2
  )
);
