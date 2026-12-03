import { chromium } from '@playwright/test';

const b = await chromium.launch({ headless: true });
const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
const p = await ctx.newPage();
const errs = [];
p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });

await p.goto('https://dttung210.github.io/smart-math-learning/', { waitUntil: 'networkidle' });
const title = await p.title();
const body = await p.textContent('body');
const hasAdminNav = await p.locator('button', { hasText: 'Quản trị' }).count();
const overflow = await p.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);

console.log(JSON.stringify({
  url: p.url(),
  title,
  loadedStudentView: body.includes('SMART MATH LEARNING'),
  adminNavHiddenOnPublic: hasAdminNav === 0,
  mobileNoOverflow: !overflow,
  consoleErrors: errs,
}, null, 2));
await b.close();
