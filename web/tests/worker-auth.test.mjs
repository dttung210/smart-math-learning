import test from 'node:test';
import assert from 'node:assert/strict';
import { buildCookie } from '../worker/index.mjs';

test('buildCookie sets persistent Max-Age=15552000 (180d) for student rememberMe and 7776000 (90d) for admin rememberMe', () => {
  const stuCookie = buildCookie('sml_student_sid', 'tok123', 15552000, 'https://toan.thaytung.workers.dev/api/student/login');
  assert.match(stuCookie, /Max-Age=15552000/);
  assert.match(stuCookie, /HttpOnly/);
  assert.match(stuCookie, /SameSite=Lax/);
  assert.match(stuCookie, /Path=\//);
  assert.match(stuCookie, /Secure/);

  const admCookie = buildCookie('sml_admin_sid', 'adm123', 7776000, 'https://toan.thaytung.workers.dev/api/admin/login');
  assert.match(admCookie, /Max-Age=7776000/);
  assert.match(admCookie, /HttpOnly/);
  assert.match(admCookie, /Secure/);
});

test('buildCookie omits Max-Age for session cookies (rememberMe=false) and sets Max-Age=0 on logout', () => {
  const sessionCookie = buildCookie('sml_student_sid', 'tok123', null, 'http://127.0.0.1:8787/api/student/login');
  assert.ok(!sessionCookie.includes('Max-Age='), 'Session cookie must not include Max-Age');
  assert.match(sessionCookie, /HttpOnly/);
  assert.ok(!sessionCookie.includes('Secure'), 'HTTP localhost should not force Secure');

  const logoutCookie = buildCookie('sml_student_sid', '', 0, 'https://toan.thaytung.workers.dev/api/student/logout');
  assert.match(logoutCookie, /Max-Age=0/);
});
