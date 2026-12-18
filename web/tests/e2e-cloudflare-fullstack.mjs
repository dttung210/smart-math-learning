import { execFileSync, spawn } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import { chromium } from '@playwright/test';

const PORT = 8798;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const WEB_DIR = 'g:/ANTIGRAVITY/TRANG WEB/web';
const DEV_VARS_PATH = `${WEB_DIR}/.dev.vars`;
const WRANGLER_JS = `${WEB_DIR}/node_modules/wrangler/bin/wrangler.js`;

function assert(cond, msg) {
  if (!cond) throw new Error('ASSERTION_FAILED: ' + msg);
}

function d1ExecLocal(sql) {
  const tmpSql = `${WEB_DIR}/.wrangler_test_seed.sql`;
  fs.writeFileSync(tmpSql, sql, 'utf8');
  try {
    execFileSync(process.execPath, [WRANGLER_JS, 'd1', 'execute', 'smart-math-learning-dev', '--local', '--file', tmpSql], {
      cwd: WEB_DIR,
      stdio: 'pipe',
    });
  } finally {
    if (fs.existsSync(tmpSql)) fs.unlinkSync(tmpSql);
  }
}

function sha256Hex(s) {
  return crypto.createHash('sha256').update(s).digest('hex');
}

async function main() {
  const hadDevVars = fs.existsSync(DEV_VARS_PATH);
  const prevDevVars = hadDevVars ? fs.readFileSync(DEV_VARS_PATH, 'utf8') : null;
  fs.writeFileSync(DEV_VARS_PATH, 'GOOGLE_CLIENT_ID=test-client-id.apps.googleusercontent.com\nOWNER_EMAIL=dttung210@gmail.com\n');

  // Seed synthetic test data into local D1
  const secret1 = 'ABCD-EFGH-JKLM-NPQR-STUV-WXYZ23';
  const norm1 = secret1.replace(/[\s-]/g, '').toUpperCase();
  const salt1 = 'testsalt1234567890abcdef12345678';
  const hash1 = sha256Hex(`${salt1}:${norm1}`);

  d1ExecLocal(`
    DELETE FROM enrollments; DELETE FROM sessions; DELETE FROM login_attempts; DELETE FROM users;
    DELETE FROM videos; DELETE FROM topics; DELETE FROM lessons; DELETE FROM chapters; DELETE FROM courses;
    INSERT INTO courses (id, title, sort_order, status) VALUES ('CRS_T1', 'Toán 9 (Test)', 1, 'published'), ('CRS_T2', 'Toán 12 (Chưa cấp)', 2, 'published');
    INSERT INTO chapters (id, course_id, title, sort_order, status) VALUES ('CHP_T1', 'CRS_T1', 'Chương 1. Căn bậc hai', 1, 'published');
    INSERT INTO lessons (id, chapter_id, title, sort_order, status) VALUES ('LSN_T1', 'CHP_T1', 'Bài 1. Căn thức', 1, 'published');
    INSERT INTO topics (id, lesson_id, title, sort_order, status) VALUES
      ('TPC_T1', 'LSN_T1', 'Chủ đề 1', 1, 'published'),
      ('TPC_T2', 'LSN_T1', 'Chủ đề 2', 2, 'published'),
      ('TPC_T3', 'LSN_T1', 'Chủ đề 3', 3, 'published');
    INSERT INTO videos (id, topic_id, title, drive_file_id, sort_order, status, share_verified_at) VALUES
      ('VID_PUB', 'TPC_T1', 'Video Công Khai Test', '1kpYuj4Y4ebvfjSzoXvp3E_A3f5cIjFE1', 1, 'published', '2026-12-03T00:00:00Z'),
      ('VID_DRF', 'TPC_T1', 'Video Nháp Bí Mật', '1kpYuj4Y4ebvfjSzoXvp3E_DRAFT', 2, 'draft', NULL);
    INSERT INTO users (id, code, full_name, role, secret_hash, secret_salt, status, expires_at, single_session) VALUES
      ('STU_1', 'HS001', 'Học Sinh Test 1', 'student', '${hash1}', '${salt1}', 'active', '2027-12-31', 1),
      ('STU_2', 'HS002', 'Học Sinh Bị Khóa', 'student', '${hash1}', '${salt1}', 'locked', '2027-12-31', 1);
    INSERT INTO enrollments (id, user_id, course_id, status) VALUES ('ENR_1', 'STU_1', 'CRS_T1', 'active');
    INSERT INTO chapter_flashcards (id, chapter_id, card_a, card_b, sort_order) VALUES
      ('FC_T1', 'CHP_T1', 'Hằng đẳng thức $\\sqrt{A^2}$', '$|A|$', 1),
      ('FC_T2', 'CHP_T1', 'Điều kiện $\\sqrt{A}$ xác định', '$A \\ge 0$', 2);
  `);

  const server = spawn(process.execPath, [WRANGLER_JS, 'dev', '--local', '--port', String(PORT)], {
    cwd: WEB_DIR,
    stdio: 'pipe',
  });

  // Wait for wrangler dev ready
  for (let i = 0; i < 40; i++) {
    try {
      const r = await fetch(`${BASE_URL}/api/health`);
      if (r.ok) break;
    } catch {}
    await new Promise((r) => setTimeout(r, 500));
  }

  const browser = await chromium.launch({ headless: true });
  try {
    // 1. Direct API security checks
    const adminUnauth = await fetch(`${BASE_URL}/api/admin/dashboard`);
    assert(adminUnauth.status === 401, `Expected 401 on unauth admin, got ${adminUnauth.status}`);

    const csrfRes = await fetch(`${BASE_URL}/api/student/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Origin: 'https://evil.example.com' },
      body: JSON.stringify({ code: 'HS001', secret: 'x' }),
    });
    assert(csrfRes.status === 403, `Expected 403 CSRF block, got ${csrfRes.status}`);

    const lockedRes = await fetch(`${BASE_URL}/api/student/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Origin: BASE_URL },
      body: JSON.stringify({ code: 'HS002', secret: secret1 }),
    });
    assert(lockedRes.status === 403, `Expected 403 locked user, got ${lockedRes.status}`);

    // 2. Playwright Mobile UI E2E check
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const page = await ctx.newPage();
    const consoleErrors = [];
    page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text()); });
    page.on('pageerror', (err) => { consoleErrors.push('PAGEERROR: ' + err.message); });

    await page.goto(BASE_URL, { waitUntil: 'networkidle' });
    await page.click('button:has-text("Đăng nhập Học sinh")');
    await page.fill('#stCode', 'HS001');
    await page.fill('#stSecret', 'WRONG-SECRET');
    await page.click('button[type="submit"]');
    await page.waitForSelector('[role="alert"]');

    await page.fill('#stSecret', secret1);
    await page.click('button[type="submit"]');
    await page.waitForSelector('text=Tất cả lớp của em');

    const libraryText = await page.textContent('body');
    assert(libraryText?.includes('Toán 9 (Test)'), 'Missing allowed course card');
    assert(!libraryText?.includes('Toán 12 (Chưa cấp)'), 'Leaked unenrolled course card');

    await page.click('text=Toán 9 (Test)');
    await page.waitForSelector('text=Danh mục bài giảng');

    const bodyText = await page.textContent('body');
    assert(bodyText?.includes('Toán 9 (Test)'), 'Missing allowed course');
    assert(!bodyText?.includes('Toán 12 (Chưa cấp)'), 'Leaked unenrolled course');
    assert(bodyText?.includes('Video Công Khai Test'), 'Missing published video');
    assert(!bodyText?.includes('Video Nháp Bí Mật'), 'Leaked draft video');

    // Open Chapter Theory Learning Games (Flip Match, Speed Connect 2 columns, True/False, Cloze)
    await page.click('button:has-text("Ôn tập & Trò chơi Chương")');
    await page.waitForSelector('text=Luyện trí nhớ Lý thuyết — Chương 1. Căn bậc hai');
    await page.click('button:has-text("Chạm để lật") >> nth=0');
    await page.click('button:has-text("Nối ô 2 bên")');
    await page.waitForSelector('text=Công thức / Định lí');
    await page.click('button:has-text("Đúng hay Sai? (10s)")');
    await page.waitForSelector('text=Phát biểu sau ĐÚNG hay SAI?');
    await page.click('button:has-text("Che mờ Tự nhẩm")');
    await page.waitForSelector('text=Chạm để kiểm tra đáp án trong não');
    await page.keyboard.press('Escape');

    // Verify Arena 1st-attempt-only XP + Practice Replay rule & Leaderboard
    await page.click('button:has-text("Bảng Xếp Hạng & Điểm XP")');
    await page.waitForSelector('text=Đấu trường Lý thuyết • Điểm XP & Bảng Xếp Hạng');
    await page.click('button:has-text("Bài Tổng hợp Chương (Tính XP)")');
    await page.click('button:has-text("Bắt đầu làm Bài Tổng Hợp Tính Điểm")');
    await page.click('button:has-text("ĐÚNG") >> nth=0');
    await page.click('button:has-text("ĐÚNG") >> nth=0');
    await page.waitForSelector('text=Đã chốt điểm chính thức Lần 1!');
    // Replay 2nd time -> must NOT award XP again
    await page.click('button:has-text("Giải lại bài Chương này")');
    await page.click('button:has-text("ĐÚNG") >> nth=0');
    await page.click('button:has-text("ĐÚNG") >> nth=0');
    await page.waitForSelector('text=Chế độ Thi lại ôn tập (Không tính thêm XP)');
    await page.click('button:has-text("Xem Bảng Xếp Hạng của em")');
    await page.waitForSelector('text=Học Sinh Test 1');
    await page.keyboard.press('Escape');

    const storage = await page.evaluate(() => ({ local: Object.keys(localStorage), session: Object.keys(sessionStorage) }));
    assert(storage.local.length === 0 && storage.session.length === 0, 'Tokens must not be in WebStorage');

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    assert(!overflow, 'Mobile horizontal overflow detected');

    // Verify Forum works end-to-end for logged-in student
    await page.click('nav button:has-text("Diễn đàn")');
    await page.waitForSelector('text=Diễn đàn Hỏi bài & Giải đáp');
    await page.fill('textarea[placeholder*="Em đang thắc mắc bài nào"]', 'Câu hỏi kiểm thử diễn đàn tự xóa 10 ngày');
    await page.click('button:has-text("Đăng bài lên Diễn đàn")');
    await page.waitForSelector('text=Câu hỏi kiểm thử diễn đàn tự xóa 10 ngày');
    await page.click('button[title="Xóa bài đăng"]');
    // Handle native confirm? Playwright auto-dismisses confirm unless accepted, let's switch back to Học sinh to logout cleanly
    await page.click('nav button:has-text("Học sinh")');
    await page.waitForSelector('button:has-text("Đăng xuất")');

    await page.click('button:has-text("Đăng xuất")');
    await page.waitForSelector('#stCode');

    // Verify cookie revoked after logout
    const afterLogout = await page.evaluate(() => fetch('/api/student/catalog').then((r) => r.status));
    assert(afterLogout === 401, `Expected 401 after logout, got ${afterLogout}`);

    console.log(JSON.stringify({
      ok: true,
      adminUnauthStatus: adminUnauth.status,
      csrfBlockedStatus: csrfRes.status,
      lockedUserStatus: lockedRes.status,
      studentIsolationAndDraftFilter: true,
      noTokenInWebStorage: true,
      mobileNoOverflow: !overflow,
      sessionRevokedOnLogout: afterLogout === 401,
      consoleErrorsCount: consoleErrors.length,
    }, null, 2));
    await ctx.close();
  } finally {
    await browser.close();
    server.kill();
    // Clean synthetic data from local D1
    d1ExecLocal('DELETE FROM chapter_arena_attempts; DELETE FROM student_flashcard_scores; DELETE FROM chapter_flashcards; DELETE FROM forum_comments; DELETE FROM forum_likes; DELETE FROM forum_posts; DELETE FROM enrollments; DELETE FROM sessions; DELETE FROM login_attempts; DELETE FROM users; DELETE FROM videos; DELETE FROM topics; DELETE FROM lessons; DELETE FROM chapters; DELETE FROM courses;');
    if (hadDevVars && prevDevVars !== null) fs.writeFileSync(DEV_VARS_PATH, prevDevVars);
    else if (fs.existsSync(DEV_VARS_PATH)) fs.unlinkSync(DEV_VARS_PATH);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
