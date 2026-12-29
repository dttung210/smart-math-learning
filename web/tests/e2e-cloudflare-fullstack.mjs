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
    DELETE FROM theory_lab_results; DELETE FROM game_reward_redemptions; DELETE FROM game_campaign_progress; DELETE FROM game_stage_attempts; DELETE FROM game_student_wallet; DELETE FROM game_questions;
    DELETE FROM chapter_arena_attempts; DELETE FROM student_flashcard_scores; DELETE FROM chapter_flashcards;
    DELETE FROM forum_comment_likes; DELETE FROM forum_comments; DELETE FROM forum_likes; DELETE FROM forum_posts;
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
    INSERT INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES
      ('GQ_T1', 9, 'CRS_T1', 'CHP_T1', 'Chương 1. Căn bậc hai', 'theory', 'easy', 'pat_t1', 'Hằng đẳng thức $\\sqrt{A^2}$ bằng gì?', '$|A|$', '$A$', '$-A$', '$A^2$', 'A', 'Theo định lý căn bậc hai số học, $\\sqrt{A^2} = |A|$.', 'published'),
      ('GQ_T2', 9, 'CRS_T1', 'CHP_T1', 'Chương 1. Căn bậc hai', 'practice', 'easy', 'pat_t2', 'Giá trị của $\\sqrt{49}$ là:', '$7$', '$-7$', '$49$', '$14$', 'A', 'Vì $7 > 0$ và $7^2 = 49$.', 'published'),
      ('GQ_T3', 9, 'CRS_T1', 'CHP_T1', 'Chương 1. Căn bậc hai', 'practice', 'medium', 'pat_t3', 'Điều kiện xác định của $\\sqrt{x - 3}$ là:', '$x \\ge 3$', '$x > 3$', '$x \\le 3$', '$x \\ne 3$', 'A', 'Biểu thức dưới dấu căn không âm nên $x - 3 \\ge 0 \\Rightarrow x \\ge 3$.', 'published'),
      ('GQ_T4', 9, 'CRS_T1', 'CHP_T1', 'Chương 1. Căn bậc hai', 'practice', 'easy', 'pat_t4', 'Tính $\\sqrt{4 \\cdot 25}$:', '$10$', '$20$', '$29$', '$100$', 'A', '$\\sqrt{4} \\cdot \\sqrt{25} = 2 \\cdot 5 = 10$.', 'published'),
      ('GQ_T5', 6, 'CRS_G6', 'CHP_G6_T1', 'Chương I. Tập hợp các số tự nhiên', 'theory', 'easy', 'pat_g6_1', 'Số tự nhiên nhỏ nhất là số nào?', '$0$', '$1$', '$2$', '$-1$', 'A', 'Tập hợp số tự nhiên $\\mathbb{N} = \\{0; 1; 2; \\dots\\}$ nên số nhỏ nhất là $0$.', 'published');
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
    page.on('dialog', (d) => d.accept());

    await page.goto(BASE_URL, { waitUntil: 'networkidle' });
    // Verify Homepage Brand Logos & KaTeX Formula Rendering (non-transparent frac-line & sqrt)
    const homeVisualAudit = await page.evaluate(() => {
      const imgs = Array.from(document.querySelectorAll('img')).map((img) => ({
        alt: img.alt,
        complete: img.complete,
        nw: img.naturalWidth,
        nh: img.naturalHeight,
      }));
      const fracLine = document.querySelector('.katex .frac-line');
      const sqrtSvg = document.querySelector('.katex .sqrt svg');
      const flColor = fracLine ? getComputedStyle(fracLine).borderBottomColor : '';
      const sqrtBox = sqrtSvg ? sqrtSvg.getBoundingClientRect() : null;
      return { imgs, flColor, sqrtW: sqrtBox?.width || 0, sqrtH: sqrtBox?.height || 0 };
    });
    assert(homeVisualAudit.imgs.length >= 2 && homeVisualAudit.imgs.every((i) => i.complete && i.nw > 0 && i.nh > 0), `Broken homepage image: ${JSON.stringify(homeVisualAudit.imgs)}`);
    assert(homeVisualAudit.flColor && homeVisualAudit.flColor !== 'rgba(0, 0, 0, 0)' && homeVisualAudit.flColor !== 'transparent', `KaTeX frac-line invisible: ${homeVisualAudit.flColor}`);
    assert(homeVisualAudit.sqrtW > 4 && homeVisualAudit.sqrtH > 4, `KaTeX sqrt SVG collapsed: ${JSON.stringify(homeVisualAudit)}`);

    // Verify Deep Teal-Slate Dark Mode default contrast (or Light Mode when toggled): h1 text must have crisp contrast
    const h1Contrast = await page.evaluate(() => {
      const isDark = document.documentElement.classList.contains('dark');
      const h1 = document.querySelector('h1');
      const color = h1 ? getComputedStyle(h1).color : '';
      const m = color.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/);
      const lum = m ? (Number(m[1]) + Number(m[2]) + Number(m[3])) / 3 : 255;
      return { isDark, color, lum };
    });
    assert(h1Contrast.isDark ? h1Contrast.lum > 180 : h1Contrast.lum < 80, `h1 contrast failed: ${JSON.stringify(h1Contrast)}`);

    // Verify Hero Above-the-Fold at 1366x768: primary CTA bottom must be <= 720px
    await page.setViewportSize({ width: 1366, height: 768 });
    const ctaBottom = await page.evaluate(() => {
      const btn = document.querySelector('[data-testid="hero-primary-cta"]');
      return btn ? btn.getBoundingClientRect().bottom : 9999;
    });
    assert(ctaBottom <= 720, `Hero primary CTA above-the-fold check failed at 1366x768: ctaBottom=${ctaBottom}px (> 720px)`);
    await page.setViewportSize({ width: 390, height: 844 });

    // Verify Homepage Interactive Mini-Challenge & 3D Flashcard Flip
    await page.click('button:has-text("A"):has-text("1")');
    await page.waitForSelector('text=Chính xác! Rất vững kiến thức.');
    await page.click('button[aria-label="Chạm để lật thử thẻ lý thuyết"]');

    // Verify unauthenticated nav only shows Trang chủ, Học sinh, Giáo viên (hides Trò chơi, Công cụ, MathVerse, Diễn đàn)
    const guestNavCount = await page.locator('nav[aria-label="Điều hướng chính"] button').count();
    assert(guestNavCount === 3, `Expected 3 nav buttons before login, got ${guestNavCount}`);
    assert((await page.locator('nav button:has-text("MathVerse")').count()) === 0, 'MathVerse tab must be hidden before login');
    assert((await page.locator('nav button:has-text("Công cụ")').count()) === 0, 'Tools tab must be hidden before login');
    assert((await page.locator('nav button:has-text("Trò chơi")').count()) === 0, 'Game tab must be hidden before login');
    assert((await page.locator('nav button:has-text("Diễn đàn")').count()) === 0, 'Forum tab must be hidden before login');

    await page.click('button:has-text("Đăng nhập Học sinh")');
    await page.fill('#stCode', 'HS001');
    await page.fill('#stSecret', 'WRONG-SECRET');
    await page.click('button[type="submit"]');
    await page.waitForSelector('[role="alert"]');

    await page.fill('#stSecret', secret1);
    await page.click('button[type="submit"]');
    await page.waitForSelector('text=Tất cả lớp của em');

    // Verify all 9 mobile drawer nav buttons unlock immediately after student login
    await page.click('button[aria-label="Mở menu điều hướng"]');
    await page.waitForSelector('nav[aria-label="Menu di động"] button:has-text("Lý thuyết")');
    await page.waitForSelector('nav[aria-label="Menu di động"] button:has-text("Luyện thi")');
    await page.waitForSelector('nav[aria-label="Menu di động"] button:has-text("MathVerse")');
    await page.waitForSelector('nav[aria-label="Menu di động"] button:has-text("Công cụ")');
    const mobileVisibleNavCount = await page.locator('nav[aria-label="Menu di động"] button').count();
    assert(mobileVisibleNavCount === 9, `Expected 9 nav buttons in mobile drawer after login, got ${mobileVisibleNavCount}`);
    await page.click('button[aria-label="Đóng menu"]');

    // Verify 1280px laptop Left Sidebar has ZERO clipping on all visible tabs (including Lý thuyết, Khám phá, Giáo viên)
    await page.setViewportSize({ width: 1280, height: 800 });
    const navClipAudit = await page.evaluate(() => {
      const aside = document.querySelector('aside.app-sidebar-shell');
      const nav = document.querySelector('nav[aria-label="Điều hướng chính"]');
      if (!aside || !nav) return { ok: false, reason: 'missing aside/nav' };
      const aRect = aside.getBoundingClientRect();
      const nRect = nav.getBoundingClientRect();
      const btns = Array.from(nav.querySelectorAll('button'))
        .filter((b) => b.getBoundingClientRect().width > 0)
        .map((b) => {
          const r = b.getBoundingClientRect();
          return { text: b.textContent?.trim(), left: r.left, right: r.right, clipped: r.right > nRect.right + 1 || r.right > aRect.right + 1 };
        });
      return { ok: btns.length === 8 && btns.every((b) => !b.clipped), btns };
    });
    assert(navClipAudit.ok, `Laptop 1280px Sidebar clipped: ${JSON.stringify(navClipAudit)}`);

    const clickNavTab = async (label) => {
      const desktopBtn = page.locator(`nav[aria-label="Điều hướng chính"] button:has-text("${label}")`).first();
      if (await desktopBtn.isVisible().catch(() => false)) {
        await desktopBtn.click();
        return;
      }
      await page.click('button[aria-label="Mở menu điều hướng"]');
      await page.click(`nav[aria-label="Menu di động"] button:has-text("${label}")`);
    };

    // Verify Phòng Lý Thuyết (/theory-lab) End-to-End: Synthesis Quiz -> Diagnostic -> Video Recommendation -> 1-Click Open Video
    await clickNavTab('Lý thuyết');
    await page.waitForSelector('text=Kiểm Tra Lý Thuyết Tổng Hợp Theo Chương');
    await page.click('button:has-text("Kiểm tra Lý thuyết ngay")');
    await page.waitForSelector('button:has-text("Nộp bài & Chẩn đoán Lỗ hổng")');
    const firstOpt = page.locator('main button:has(span:text-is("A"))').first();
    await firstOpt.click();
    await page.click('button:has-text("Nộp bài & Chẩn đoán Lỗ hổng")');
    await page.waitForSelector('text=Video Bài Giảng Đề Xuất Học Lại');
    await page.waitForSelector('text=Video Công Khai Test');
    await page.click('button:has-text("Xem ngay bài giảng này")');
    await page.waitForSelector('text=Danh mục bài giảng');
    await clickNavTab('Học sinh');
    await page.click('button:has-text("Về thư viện lớp")').catch(() => {});
    await page.waitForSelector('text=Tất cả lớp của em').catch(async () => {
      // Already in classroom, click back to library button if present
      const backBtn = page.locator('button:has-text("Tất cả lớp")').first();
      if (await backBtn.count()) await backBtn.click();
    });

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

    await page.setViewportSize({ width: 390, height: 844 });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    assert(!overflow, 'Mobile horizontal overflow detected');

    // Verify Forum works end-to-end for logged-in student (normal, reactions, icon picker, comment like, anonymous)
    await clickNavTab('Diễn đàn');
    await page.waitForSelector('text=Diễn đàn Hỏi bài & Giải đáp');
    await page.fill('textarea[placeholder*="Em đang thắc mắc bài nào"]', 'Câu hỏi kiểm thử diễn đàn tự xóa 10 ngày ');
    await page.click('button:has-text("Chọn Icon")');
    await page.click('button[title="Chèn √"]');
    await page.click('button:has-text("Đăng bài lên Diễn đàn")');
    await page.waitForSelector('text=Câu hỏi kiểm thử diễn đàn tự xóa 10 ngày √');

    // 5-Reaction bar on post + Comment + Comment heart
    await page.click('button[title="Mở thanh chọn 5 biểu cảm"]');
    await page.click('button:has-text("Yêu thích")');
    await page.waitForSelector('button:has-text("Yêu thích (1)")');
    await page.fill('input[placeholder*="Viết lời giải hoặc"]', 'Gợi ý giải nhanh');
    await page.keyboard.press('Enter');
    await page.waitForSelector('text=Gợi ý giải nhanh');
    await page.click('button[title="Thả tim bình luận"]');
    await page.waitForSelector('button[title="Thả tim bình luận"]:has-text("1")');
    await page.click('button[title="Xóa bài đăng"]');
    await page.waitForSelector('text=Câu hỏi kiểm thử diễn đàn tự xóa 10 ngày √', { state: 'detached' });

    // Anonymous post & server masking verification
    await page.click('button[title*="Hiện tên thật hoặc Đăng ẩn danh"]');
    await page.waitForSelector('button:has-text("Đang ẩn danh")');
    await page.fill('textarea[placeholder*="Em đang thắc mắc bài nào"]', 'Câu hỏi ẩn danh bí mật');
    await page.click('button:has-text("Đăng bài lên Diễn đàn")');
    await page.waitForSelector('article:has-text("Câu hỏi ẩn danh bí mật"):has-text("Học sinh ẩn danh")');
    const anonPayload = await page.evaluate(async () => {
      const r = await fetch('/api/forum/posts');
      return r.json();
    });
    const anonPost = (anonPayload.posts || []).find((x) => x.content === 'Câu hỏi ẩn danh bí mật');
    if (!anonPost || !anonPost.is_anonymous || anonPost.author_id !== 'self' || anonPost.author_code !== null || anonPost.real_author_hint !== null || !anonPost.is_mine || !anonPost.can_delete) {
      throw new Error(`Anonymous forum masking check failed: ${JSON.stringify(anonPost)}`);
    }
    await page.click('button[title="Xóa bài đăng"]');
    await page.waitForSelector('text=Câu hỏi ẩn danh bí mật', { state: 'detached' });

    // Verify dedicated VioEdu Game module (/game): 1st-attempt XP, 2nd-attempt 0 XP replay, leaderboard & fail-closed admin check
    const adminGameUnauth = await page.evaluate(() => fetch('/api/admin/game/overview').then((r) => r.status));
    assert(adminGameUnauth === 401 || adminGameUnauth === 403, `Expected 401/403 on student hitting admin game API, got ${adminGameUnauth}`);

    await clickNavTab('Trò chơi');
    await page.waitForSelector('button:has-text("Toán 9")');
    await page.click('button:has-text("Toán 9")');
    await page.waitForSelector('text=Chương 1. Căn bậc hai');

    // Attempt 1 (Chinh phục ngay • Tính XP)
    await page.click('button:has-text("Chinh phục ngay")');
    await page.waitForSelector('button:has-text("Nộp bài")');
    for (let qi = 0; qi < 4; qi++) {
      await page.click('button:has(span:text-is("A"))');
      if (qi < 3) {
        await page.click('button:has-text("Câu tiếp theo")');
      }
    }
    await page.click('button:has-text("Nộp bài")');
    await page.waitForSelector('text=Chi tiết đáp án & Giải thích từng câu');
    await page.waitForSelector('text=Thứ tự tham gia #1');
    await page.click('button:has-text("Quay lại Bản đồ Chặng")');
    await page.waitForSelector('text=Đã chốt Lần 1');

    // Attempt 2 (Chơi lại luyện tập -> +10 XP khi đạt >=50% hoặc 0 XP nếu chưa đạt, giữ nguyên thành tích Lần 1)
    await page.click('button:has-text("Chơi lại luyện tập")');
    await page.waitForSelector('button:has-text("Nộp bài")');
    for (let qi = 0; qi < 4; qi++) {
      await page.click('button:has(span:text-is("A"))');
      if (qi < 3) {
        await page.click('button:has-text("Câu tiếp theo")');
      }
    }
    await page.click('button:has-text("Nộp bài")');
    await page.waitForSelector('text=Chế độ Chơi lại luyện tập:');
    await page.click('button:has-text("Quay lại Bản đồ Chặng")');

    // Verify Grade Leaderboard Filter, Level 1-100 & High-Value Sparkle Avatar Shop (v11.0)
    await page.waitForSelector('text=LV. 1');
    await page.click('button:has-text("Bảng Xếp Hạng")');
    await page.click('button:has-text("Khối Toán 9")');
    await page.waitForSelector('text=Học Sinh Test 1');
    await page.click('button:has-text("Đổi Khung Avatar")');
    await page.waitForSelector('text=Đang có: 50 Kim cương');
    await page.waitForSelector('text=✨ LẤP LÁNH');
    await page.waitForSelector('text=Linh Vật Đồng Hành');

    // Handle native confirm? Playwright auto-dismisses confirm unless accepted, let's switch back to Học sinh to logout cleanly
    await clickNavTab('Học sinh');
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
      vioEduGameTested: true,
      forumUpgradeTested: true,
      homeVisualAuditOk: true,
      heroAboveTheFoldOk: true,
      consoleErrorsCount: consoleErrors.length,
    }, null, 2));
    await ctx.close();
  } finally {
    await browser.close();
    server.kill();
    // Clean synthetic data from local D1
    d1ExecLocal('DELETE FROM game_reward_redemptions; DELETE FROM game_campaign_progress; DELETE FROM game_stage_attempts; DELETE FROM game_student_wallet; DELETE FROM game_questions; DELETE FROM chapter_arena_attempts; DELETE FROM student_flashcard_scores; DELETE FROM chapter_flashcards; DELETE FROM forum_comment_likes; DELETE FROM forum_comments; DELETE FROM forum_likes; DELETE FROM forum_posts; DELETE FROM enrollments; DELETE FROM sessions; DELETE FROM login_attempts; DELETE FROM users; DELETE FROM videos; DELETE FROM topics; DELETE FROM lessons; DELETE FROM chapters; DELETE FROM courses;');
    if (hadDevVars && prevDevVars !== null) fs.writeFileSync(DEV_VARS_PATH, prevDevVars);
    else if (fs.existsSync(DEV_VARS_PATH)) fs.unlinkSync(DEV_VARS_PATH);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
