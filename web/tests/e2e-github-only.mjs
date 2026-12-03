import { spawn } from 'node:child_process';
import fs from 'node:fs';
import { chromium } from '@playwright/test';

const PORT = 8799;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const ADMIN_DATA_PATH = 'g:/ANTIGRAVITY/TRANG WEB/.local/admin-data.json';
const PUBLIC_CATALOG_PATH = 'g:/ANTIGRAVITY/TRANG WEB/web/public/catalog.json';

function assert(cond, msg) {
  if (!cond) throw new Error('ASSERTION_FAILED: ' + msg);
}

async function main() {
  // Backup existing admin-data.json if present
  const hadAdminData = fs.existsSync(ADMIN_DATA_PATH);
  const prevAdminData = hadAdminData ? fs.readFileSync(ADMIN_DATA_PATH, 'utf8') : null;
  const prevCatalog = fs.readFileSync(PUBLIC_CATALOG_PATH, 'utf8');

  const server = spawn('node', ['g:/ANTIGRAVITY/TRANG WEB/scripts/admin-server.mjs'], {
    env: { ...process.env, SML_PORT: String(PORT) },
    stdio: 'pipe',
  });

  await new Promise((r) => setTimeout(r, 1200));
  const browser = await chromium.launch({ headless: true });

  try {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const page = await ctx.newPage();
    const consoleErrors = [];
    page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text()); });

    // 1. Open local Admin
    await page.goto(`${BASE_URL}/admin`, { waitUntil: 'networkidle' });
    await page.waitForSelector('text=Quản trị Cục bộ — SMART MATH LEARNING');

    // Handle window.confirm automatically
    page.on('dialog', (d) => d.accept());

    // Create Course -> Chapter -> Lesson -> 3 Topics
    await page.click('button:has-text("Thêm")');
    await page.fill('div[role="dialog"] input', 'Toán 9 (Test E2E)');
    await page.click('div[role="dialog"] button:has-text("Lưu")');
    await page.waitForSelector('text=Toán 9 (Test E2E)');
    await page.click('text=Toán 9 (Test E2E)');

    const addButtons = page.locator('button:has-text("Thêm")');
    await addButtons.nth(1).click();
    await page.fill('div[role="dialog"] input', 'Chương 1 Test');
    await page.click('div[role="dialog"] button:has-text("Lưu")');
    await page.waitForSelector('text=Chương 1 Test');
    await page.click('text=Chương 1 Test');

    await addButtons.nth(2).click();
    await page.fill('div[role="dialog"] input', 'Bài 1 Test');
    await page.click('div[role="dialog"] button:has-text("Lưu")');
    await page.waitForSelector('text=Bài 1 Test');
    await page.click('text=Bài 1 Test');

    for (const tName of ['Chủ đề A', 'Chủ đề B', 'Chủ đề C']) {
      await addButtons.nth(3).click();
      await page.fill('div[role="dialog"] input', tName);
      await page.click('div[role="dialog"] button:has-text("Lưu")');
      await page.waitForSelector(`text=${tName}`);
    }

    // Select Chủ đề A and attach 2 videos (1 published, 1 draft)
    await page.click('text=Chủ đề A');
    await page.click('button:has-text("Gắn video đã có trên Drive")');
    const modalInputs = page.locator('div[role="dialog"] input');
    await modalInputs.nth(0).fill('1kpYuj4Y4ebvfjSzoXvp3E_A3f5cIjFE1');
    await modalInputs.nth(1).fill('Video Công Khai Test');
    await page.click('div[role="dialog"] button:has-text("Lưu vào chủ đề")');
    await page.waitForSelector('text=Video Công Khai Test');

    await page.click('button:has-text("Gắn video đã có trên Drive")');
    await modalInputs.nth(0).fill('1kpYuj4Y4ebvfjSzoXvp3E_DRAFT_ID');
    await modalInputs.nth(1).fill('Video Nháp Bí Mật');
    await page.click('div[role="dialog"] button:has-text("Lưu vào chủ đề")');
    await page.waitForSelector('text=Video Nháp Bí Mật');

    // Publish first video
    await page.locator('tr:has-text("Video Công Khai Test") button:has-text("Xuất bản")').click();
    await page.click('div[role="dialog"] button:has-text("Tôi hiểu & Xuất bản")');
    await page.waitForTimeout(500);

    // Verify public catalog.json only contains published video and zero secrets/drafts
    const pubJson = JSON.parse(fs.readFileSync(PUBLIC_CATALOG_PATH, 'utf8'));
    assert(pubJson.videos.length === 1 && pubJson.videos[0].title === 'Video Công Khai Test', 'Public catalog must contain only published video');
    assert(!JSON.stringify(pubJson).includes('Video Nháp Bí Mật'), 'Draft video leaked into public catalog');
    assert(!JSON.stringify(pubJson).includes('googleClientId'), 'Admin settings leaked into public catalog');

    // 2. Test Student view on Mobile viewport (390x844)
    const mCtx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const mPage = await mCtx.newPage();
    await mPage.goto(BASE_URL, { waitUntil: 'networkidle' });
    await mPage.waitForSelector('text=Video Công Khai Test');
    const bodyText = await mPage.textContent('body');
    assert(bodyText?.includes('Video Công Khai Test'), 'Student view missing published video');
    assert(!bodyText?.includes('Video Nháp Bí Mật'), 'Student view must not show draft video');
    const overflow = await mPage.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    assert(!overflow, 'Mobile layout has horizontal overflow');
    await mCtx.close();

    // 3. Test Backup creation on Admin tab
    await page.click('button[role="tab"]:has-text("Sao lưu")');
    await page.click('button:has-text("Tạo bản sao lưu ngay")');
    await page.waitForSelector('text=backup_');

    console.log(JSON.stringify({
      ok: true,
      courses: pubJson.courses.length,
      topicsInAdmin: 3,
      publishedVideosInCatalog: pubJson.videos.length,
      draftFilteredOut: true,
      mobileNoOverflow: !overflow,
      consoleErrorsCount: consoleErrors.length,
    }, null, 2));
    await ctx.close();
  } finally {
    await browser.close();
    server.kill();
    // Restore clean catalog state after synthetic test
    if (hadAdminData && prevAdminData !== null) {
      fs.writeFileSync(ADMIN_DATA_PATH, prevAdminData, 'utf8');
    } else if (fs.existsSync(ADMIN_DATA_PATH)) {
      fs.unlinkSync(ADMIN_DATA_PATH);
    }
    fs.writeFileSync(PUBLIC_CATALOG_PATH, prevCatalog, 'utf8');
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
