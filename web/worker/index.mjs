import { Hono } from 'hono';
import { PUBLIC_CATALOG_SQL } from './catalog.mjs';
import { getDefaultWardrobeState, getStarterOwnedItems, getWardrobeItem } from './wardrobeCatalog.mjs';
import {
  callGeminiWithRotation,
  getActiveGeminiModel,
  gradeMcqAnswers,
  maskApiKey,
  refreshGeminiModels,
} from './geminiRotator.mjs';

const ADMIN_COOKIE = 'sml_admin_sid';
const STUDENT_COOKIE = 'sml_student_sid';
const SESSION_TTL_SEC = 12 * 3600;
const STUDENT_REMEMBER_TTL_SEC = 180 * 24 * 3600;
const ADMIN_REMEMBER_TTL_SEC = 90 * 24 * 3600;
const MAX_LOGIN_ATTEMPTS = 5;
const LOCKOUT_SEC = 15 * 60;
let jwksCache = { keys: [], fetchedAt: 0 };

const app = new Hono();

function secHeaders(extra = {}) {
  return {
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    ...extra,
  };
}

function jsonRes(c, data, status = 200, extraHeaders = {}) {
  return c.json(data, status, secHeaders(extraHeaders));
}

function parseCookies(req) {
  const raw = req.headers.get('Cookie') || '';
  const out = {};
  for (const part of raw.split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const k = part.slice(0, idx).trim();
    const v = part.slice(idx + 1).trim();
    if (k) out[k] = decodeURIComponent(v);
  }
  return out;
}

export function buildCookie(name, value, maxAgeSec, reqUrl) {
  const isHttps = new URL(reqUrl).protocol === 'https:';
  const parts = [
    `${name}=${encodeURIComponent(value)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
  ];
  if (typeof maxAgeSec === 'number' && Number.isFinite(maxAgeSec)) {
    parts.push(`Max-Age=${maxAgeSec}`);
  }
  if (isHttps) parts.push('Secure');
  return parts.join('; ');
}

function checkSameOrigin(req) {
  const method = req.method.toUpperCase();
  if (method === 'GET' || method === 'HEAD') return true;
  const reqOrigin = new URL(req.url).origin;
  const origin = req.headers.get('Origin');
  if (origin) return origin === reqOrigin;
  const referer = req.headers.get('Referer');
  if (referer) {
    try {
      return new URL(referer).origin === reqOrigin;
    } catch {
      return false;
    }
  }
  return false;
}

function toHex(buf) {
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

async function sha256Hex(text) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return toHex(digest);
}

function timingSafeEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

function randomTokenHex(bytes = 32) {
  const buf = new Uint8Array(bytes);
  crypto.getRandomValues(buf);
  return toHex(buf);
}

/**
 * Sinh mật khẩu ngẫu nhiên mạnh 10 ký tự dễ đọc (tránh 0/O/1/I/l).
 */
function generateRandomPassword(length = 10) {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789@#%';
  const bytes = new Uint8Array(length);
  crypto.getRandomValues(bytes);
  let out = '';
  for (let i = 0; i < length; i++) {
    out += alphabet[bytes[i] % alphabet.length];
  }
  return out;
}

async function pbkdf2Hash(plainPassword, existingSalt = null) {
  const salt = existingSalt || randomTokenHex(16);
  const keyMaterial = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(String(plainPassword)),
    'PBKDF2',
    false,
    ['deriveBits']
  );
  const bits = await crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt: new TextEncoder().encode(salt),
      iterations: 10000,
      hash: 'SHA-256',
    },
    keyMaterial,
    256
  );
  return { salt, hash: `pbkdf2$${toHex(bits)}` };
}

async function verifyStudentPassword(plainPassword, storedHash, storedSalt) {
  if (String(storedHash).startsWith('pbkdf2$')) {
    const { hash } = await pbkdf2Hash(plainPassword, storedSalt);
    return timingSafeEqual(hash, storedHash);
  }
  const norm = String(plainPassword || '').replace(/[\s-]/g, '').toUpperCase().trim();
  const legacyHash = await sha256Hex(`${storedSalt}:${norm}`);
  return timingSafeEqual(legacyHash, storedHash);
}

function makeId(prefix) {
  return `${prefix}_${crypto.randomUUID().replace(/-/g, '').slice(0, 12).toUpperCase()}`;
}

function isExpiredDate(dateStr) {
  if (!dateStr) return false;
  const s = String(dateStr).trim();
  if (!s) return false;
  const ms = /^\d{4}-\d{2}-\d{2}$/.test(s) ? Date.parse(`${s}T23:59:59+07:00`) : Date.parse(s);
  return Number.isFinite(ms) && Date.now() > ms;
}

function base64UrlToUint8(b64u) {
  const b64 = b64u.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - (b64u.length % 4)) % 4);
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

async function fetchGoogleJwks() {
  const now = Date.now();
  if (jwksCache.keys.length > 0 && now - jwksCache.fetchedAt < 3600 * 1000) return jwksCache.keys;
  const res = await fetch('https://www.googleapis.com/oauth2/v3/certs');
  if (!res.ok) throw new Error('Không tải được khóa xác thực Google.');
  const data = await res.json();
  jwksCache = { keys: data.keys || [], fetchedAt: now };
  return jwksCache.keys;
}

async function verifyGoogleIdToken(idToken, expectedClientId, expectedOwnerEmail, db) {
  if (!idToken || typeof idToken !== 'string') throw new Error('Thiếu Google ID token.');
  const parts = idToken.split('.');
  if (parts.length !== 3) throw new Error('ID token sai định dạng.');

  const header = JSON.parse(new TextDecoder().decode(base64UrlToUint8(parts[0])));
  const claims = JSON.parse(new TextDecoder().decode(base64UrlToUint8(parts[1])));
  const sigBytes = base64UrlToUint8(parts[2]);

  if (header.alg !== 'RS256' || !header.kid) throw new Error('Thuật toán chữ ký không hợp lệ.');
  const keys = await fetchGoogleJwks();
  const jwk = keys.find((k) => k.kid === header.kid);
  if (!jwk) throw new Error('Không tìm thấy khóa xác thực Google phù hợp.');

  const cryptoKey = await crypto.subtle.importKey('jwk', jwk, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
  const validSig = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', cryptoKey, sigBytes, new TextEncoder().encode(`${parts[0]}.${parts[1]}`));
  if (!validSig) throw new Error('Chữ ký Google ID token không hợp lệ.');

  const nowSec = Math.floor(Date.now() / 1000);
  if (claims.iss !== 'https://accounts.google.com' && claims.iss !== 'accounts.google.com') throw new Error('Issuer không hợp lệ.');
  if (claims.aud !== expectedClientId) throw new Error('Client ID không khớp.');
  if (!claims.exp || Number(claims.exp) <= nowSec) throw new Error('Phiên đăng nhập Google đã hết hạn.');
  if (claims.email_verified !== true) throw new Error('Email Google chưa được xác minh.');

  const email = String(claims.email || '').toLowerCase().trim();
  const allowEmail = String(expectedOwnerEmail || '').toLowerCase().trim();
  if (!allowEmail || email !== allowEmail) throw new Error('Tài khoản Google này không phải chủ sở hữu hệ thống.');

  const sub = String(claims.sub || '').trim();
  if (!sub) throw new Error('Thiếu định danh Google sub.');

  if (db) {
    const row = await db.prepare('SELECT value FROM settings WHERE key = ?').bind('pinned_owner_sub').first();
    if (row && row.value && row.value !== sub) throw new Error('Định danh Google sub không khớp.');
    if (!row) await db.prepare('INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)').bind('pinned_owner_sub', sub).run();
  }
  return { email, sub };
}

async function audit(db, actorId, actorRole, action, entityId = null, result = 'OK', detail = null) {
  if (!db) return;
  try {
    await db
      .prepare('INSERT INTO audit_logs (id, actor_id, actor_role, action, entity_id, result, detail) VALUES (?, ?, ?, ?, ?, ?, ?)')
      .bind(makeId('LOG'), actorId, actorRole, action, entityId, result, detail)
      .run();
  } catch {}
}

async function requireAdminSession(c) {
  const env = c.env || {};
  if (!env.DB || !env.GOOGLE_CLIENT_ID || !env.OWNER_EMAIL) {
    return { errorRes: jsonRes(c, { ok: false, code: 'NOT_CONFIGURED' }, 503) };
  }
  const cookies = parseCookies(c.req.raw);
  const rawToken = cookies[ADMIN_COOKIE];
  if (!rawToken || rawToken.length < 32) {
    return { errorRes: jsonRes(c, { ok: false, code: 'UNAUTHORIZED', error: 'Chưa đăng nhập quản trị.' }, 401) };
  }
  const tokenHash = await sha256Hex(rawToken);
  const nowSec = Math.floor(Date.now() / 1000);
  const ses = await env.DB.prepare(
    "SELECT token_hash, google_sub, expires_at, revoked_at FROM sessions WHERE token_hash = ? AND role = 'admin'"
  )
    .bind(tokenHash)
    .first();
  if (!ses || ses.revoked_at || Number(ses.expires_at) <= nowSec) {
    return { errorRes: jsonRes(c, { ok: false, code: 'SESSION_EXPIRED', error: 'Phiên quản trị đã hết hạn.' }, 401) };
  }
  return { sub: ses.google_sub, tokenHash };
}

async function requireStudentSession(c) {
  const env = c.env || {};
  if (!env.DB) return { errorRes: jsonRes(c, { ok: false, code: 'D1_NOT_CONFIGURED' }, 503) };
  const cookies = parseCookies(c.req.raw);
  const rawToken = cookies[STUDENT_COOKIE];
  if (!rawToken || rawToken.length < 32) {
    return { errorRes: jsonRes(c, { ok: false, code: 'UNAUTHORIZED', error: 'Vui lòng đăng nhập để xem bài giảng.' }, 401) };
  }
  const tokenHash = await sha256Hex(rawToken);
  const nowSec = Math.floor(Date.now() / 1000);
  const ses = await env.DB.prepare(
    "SELECT token_hash, user_id, expires_at, revoked_at FROM sessions WHERE token_hash = ? AND role = 'student'"
  )
    .bind(tokenHash)
    .first();
  if (!ses || ses.revoked_at || Number(ses.expires_at) <= nowSec) {
    return { errorRes: jsonRes(c, { ok: false, code: 'SESSION_EXPIRED', error: 'Phiên đăng nhập đã hết hạn hoặc bị thu hồi.' }, 401) };
  }
  const user = await env.DB.prepare('SELECT id, code, full_name, status, expires_at FROM users WHERE id = ?')
    .bind(ses.user_id)
    .first();
  if (!user || user.status !== 'active') {
    return { errorRes: jsonRes(c, { ok: false, code: 'ACCOUNT_LOCKED', error: 'Tài khoản đã bị khóa.' }, 403) };
  }
  if (isExpiredDate(user.expires_at)) {
    return { errorRes: jsonRes(c, { ok: false, code: 'ACCOUNT_EXPIRED', error: 'Tài khoản đã hết hạn truy cập.' }, 403) };
  }
  return { user, tokenHash };
}

// ================= PUBLIC ENDPOINTS =================

app.get('/api/health', (c) => {
  const env = c.env || {};
  const adminReady = !!(env.DB && env.GOOGLE_CLIENT_ID && env.OWNER_EMAIL);
  return jsonRes(c, {
    ok: true,
    mode: adminReady ? 'production-ready' : 'starter',
    adminReady,
    d1Bound: !!env.DB,
    googleClientId: env.GOOGLE_CLIENT_ID || '',
  });
});

app.get('/api/catalog', async (c) => {
  const env = c.env || {};
  if (!env.DB) return jsonRes(c, { ok: false, code: 'D1_NOT_CONFIGURED' }, 503);
  const raw = c.req.query('offset') ?? '0';
  if (!/^\d{1,7}$/.test(raw) || Number(raw) > 1000000) return jsonRes(c, { ok: false, code: 'INVALID_OFFSET' }, 400);
  try {
    const result = await env.DB.prepare(PUBLIC_CATALOG_SQL).bind(101, Number(raw)).all();
    if (!Array.isArray(result.results)) throw new Error('D1 returned no rows');
    return jsonRes(c, {
      ok: true,
      items: result.results.slice(0, 100),
      nextOffset: result.results.length > 100 ? Number(raw) + 100 : null,
    });
  } catch {
    return jsonRes(c, { ok: false, code: 'D1_UNAVAILABLE' }, 503);
  }
});

// ================= CSRF PROTECTION FOR MUTATIONS =================

app.use('/api/*', async (c, next) => {
  if (!['GET', 'HEAD'].includes(c.req.method.toUpperCase())) {
    const isAdminRoute = c.req.path.startsWith('/api/admin');
    if (isAdminRoute && (!c.env?.GOOGLE_CLIENT_ID || !c.env?.OWNER_EMAIL)) {
      return jsonRes(c, { ok: false, code: 'NOT_CONFIGURED' }, 503);
    }
    if (!c.env?.DB) {
      return jsonRes(c, { ok: false, code: 'NOT_CONFIGURED' }, 503);
    }
    if (!checkSameOrigin(c.req.raw)) {
      return jsonRes(c, { ok: false, code: 'CSRF_BLOCKED', error: 'Nguồn yêu cầu không hợp lệ.' }, 403);
    }
  }
  await next();
});

// ================= STUDENT AUTH & PORTAL =================

app.post('/api/student/login', async (c) => {
  const db = c.env.DB;
  const body = await c.req.json();
  const code = String(body.code || '').trim().toUpperCase();
  const secret = String(body.secret || '');
  if (!code || !secret || secret.length > 128) {
    return jsonRes(c, { ok: false, error: 'Mã học sinh hoặc mã truy cập không đúng.' }, 401);
  }

  const nowSec = Math.floor(Date.now() / 1000);
  const attemptKey = `STU:${code}`;
  const att = await db.prepare('SELECT attempts, locked_until FROM login_attempts WHERE key = ?').bind(attemptKey).first();
  if (att && att.locked_until && Number(att.locked_until) > nowSec) {
    const mins = Math.ceil((Number(att.locked_until) - nowSec) / 60);
    await audit(db, code, 'student', 'LOGIN', null, 'DENIED', 'Rate limited');
    return jsonRes(c, { ok: false, error: `Tài khoản tạm khóa do nhập sai nhiều lần. Thử lại sau ${mins} phút.` }, 429);
  }

  const user = await db
    .prepare("SELECT id, code, full_name, secret_hash, secret_salt, status, expires_at, single_session FROM users WHERE code = ? AND role = 'student' AND status <> 'deleted'")
    .bind(code)
    .first();

  if (!user) {
    await pbkdf2Hash(secret, 'dummy_salt_for_timing');
    await audit(db, code, 'student', 'LOGIN', null, 'FAIL', 'Unknown code');
    return jsonRes(c, { ok: false, error: 'Mã học sinh hoặc mật khẩu không đúng.' }, 401);
  }

  const validPw = await verifyStudentPassword(secret, user.secret_hash, user.secret_salt);
  if (!validPw) {
    const nextFails = (Number(att?.attempts) || 0) + 1;
    const lockedUntil = nextFails >= MAX_LOGIN_ATTEMPTS ? nowSec + LOCKOUT_SEC : null;
    await db
      .prepare('INSERT OR REPLACE INTO login_attempts (key, attempts, locked_until, updated_at) VALUES (?, ?, ?, ?)')
      .bind(attemptKey, nextFails, lockedUntil, nowSec)
      .run();
    await audit(db, user.id, 'student', 'LOGIN', user.id, 'FAIL', `Wrong password #${nextFails}`);
    return jsonRes(c, { ok: false, error: 'Mã học sinh hoặc mật khẩu không đúng.' }, 401);
  }

  if (user.status !== 'active') {
    await audit(db, user.id, 'student', 'LOGIN', user.id, 'DENIED', 'Locked');
    return jsonRes(c, { ok: false, error: 'Tài khoản hiện đang bị khóa. Vui lòng liên hệ giáo viên.' }, 403);
  }
  if (isExpiredDate(user.expires_at)) {
    await audit(db, user.id, 'student', 'LOGIN', user.id, 'DENIED', 'Expired');
    return jsonRes(c, { ok: false, error: 'Tài khoản đã hết hạn truy cập. Vui lòng liên hệ giáo viên.' }, 403);
  }

  const rememberMe = body?.rememberMe !== false;
  const ttlSec = rememberMe ? STUDENT_REMEMBER_TTL_SEC : SESSION_TTL_SEC;
  const rawToken = randomTokenHex(32);
  const tokenHash = await sha256Hex(rawToken);
  const expiresAt = nowSec + ttlSec;
  const ua = (c.req.header('User-Agent') || '').slice(0, 60);

  const stmts = [
    db.prepare('DELETE FROM login_attempts WHERE key = ?').bind(attemptKey),
    db.prepare('DELETE FROM sessions WHERE expires_at < ?').bind(nowSec),
  ];
  if (Number(user.single_session) === 1) {
    stmts.push(db.prepare("UPDATE sessions SET revoked_at = ? WHERE user_id = ? AND role = 'student' AND revoked_at IS NULL").bind(nowSec, user.id));
  }
  stmts.push(
    db
      .prepare("INSERT INTO sessions (token_hash, user_id, role, expires_at, ua_hint) VALUES (?, ?, 'student', ?, ?)")
      .bind(tokenHash, user.id, expiresAt, ua),
    db.prepare('UPDATE users SET last_login_at = CURRENT_TIMESTAMP WHERE id = ?').bind(user.id)
  );
  await db.batch(stmts);
  await audit(db, user.id, 'student', 'LOGIN', user.id, 'OK', user.code);
  await recordStudentActivity(db, user.id, 'login', user.id, 'Đăng nhập hệ thống', c.req.header('User-Agent') || '');

  return jsonRes(
    c,
    { ok: true, student: { code: user.code, full_name: user.full_name, expires_at: user.expires_at }, rememberMe },
    200,
    { 'Set-Cookie': buildCookie(STUDENT_COOKIE, rawToken, rememberMe ? STUDENT_REMEMBER_TTL_SEC : null, c.req.url) }
  );
});

app.post('/api/student/logout', async (c) => {
  const cookies = parseCookies(c.req.raw);
  const rawToken = cookies[STUDENT_COOKIE];
  if (rawToken && c.env.DB) {
    const tokenHash = await sha256Hex(rawToken);
    await c.env.DB.prepare('UPDATE sessions SET revoked_at = ? WHERE token_hash = ?').bind(Math.floor(Date.now() / 1000), tokenHash).run();
  }
  return jsonRes(c, { ok: true }, 200, { 'Set-Cookie': buildCookie(STUDENT_COOKIE, '', 0, c.req.url) });
});

app.get('/api/announcements/active', async (c) => {
  const db = c.env.DB;
  const rows = await db
    .prepare('SELECT id, content, tone, created_at FROM class_announcements WHERE active = 1 ORDER BY created_at DESC LIMIT 3')
    .all();
  return jsonRes(c, { ok: true, announcements: rows.results || [] });
});

app.get('/api/home/summary', async (c) => {
  const auth = await requireStudentSession(c);
  if (auth.errorRes) {
    const adminAuth = await requireAdminSession(c);
    if (!adminAuth.errorRes) {
      return jsonRes(c, { ok: true, authenticated: true, role: 'admin' });
    }
    return jsonRes(c, { ok: true, authenticated: false, role: null });
  }
  const db = c.env.DB;
  const wallet = await db
    .prepare('SELECT total_xp, diamonds, avatar_frame FROM game_student_wallet WHERE user_id = ?')
    .bind(auth.user.id)
    .first();
  const topRows = await db
    .prepare(
      `SELECT u.full_name, COALESCE(w.total_xp, 0) AS total_xp
       FROM users u
       LEFT JOIN game_student_wallet w ON w.user_id = u.id
       WHERE u.role = 'student' AND u.status = 'active'
       ORDER BY total_xp DESC, u.created_at ASC
       LIMIT 3`
    )
    .all();
  return jsonRes(c, {
    ok: true,
    authenticated: true,
    role: 'student',
    student: {
      fullName: auth.user.full_name || auth.user.username || 'Học sinh',
      gradeLevel: auth.user.grade_level || 9,
    },
    wallet: {
      totalXp: Number(wallet?.total_xp || 0),
      diamonds: Number(wallet?.diamonds || 0),
    },
    topThree: (topRows.results || []).map((r) => ({
      fullName: r.full_name,
      totalXp: Number(r.total_xp || 0),
    })),
  });
});

app.get('/api/student/catalog', async (c) => {
  const auth = await requireStudentSession(c);
  if (auth.errorRes) return auth.errorRes;
  const db = c.env.DB;
  await db.prepare('UPDATE users SET last_seen_at = CURRENT_TIMESTAMP WHERE id = ?').bind(auth.user.id).run();

  const enrollRows = await db
    .prepare("SELECT course_id, expires_at FROM enrollments WHERE user_id = ? AND status = 'active'")
    .bind(auth.user.id)
    .all();
  const allowedIds = new Set(
    (enrollRows.results || []).filter((e) => !isExpiredDate(e.expires_at)).map((e) => e.course_id)
  );

  if (allowedIds.size === 0) {
    return jsonRes(c, { ok: true, student: auth.user, items: [], enrolledCourses: [], infographics: [], flashcards: [], flashcardScores: [], watchedVideoIds: [], lastVideoId: null });
  }

  const buildCatalogBatch = (withCoverImage) =>
    db.batch([
      db.prepare(PUBLIC_CATALOG_SQL).bind(500, 0),
      db
        .prepare('SELECT video_id, watched, last_opened_at FROM video_progress WHERE user_id = ? ORDER BY last_opened_at DESC')
        .bind(auth.user.id),
      db.prepare(
        withCoverImage
          ? "SELECT id, title, description, cover_theme, cover_image, sort_order FROM courses WHERE status = 'published' ORDER BY sort_order, updated_at"
          : "SELECT id, title, description, cover_theme, sort_order FROM courses WHERE status = 'published' ORDER BY sort_order, updated_at"
      ),
      db.prepare("SELECT id, course_id FROM chapters WHERE status = 'published'"),
      db.prepare(
        `SELECT li.id, li.lesson_id, li.title, li.image_url, li.sort_order, ch.course_id
         FROM lesson_infographics li
         JOIN lessons l ON li.lesson_id = l.id
         JOIN chapters ch ON l.chapter_id = ch.id
         WHERE l.status = 'published' AND ch.status = 'published'
         ORDER BY li.sort_order, li.created_at`
      ),
      db.prepare(
        `SELECT cf.id, cf.chapter_id, cf.card_a, cf.card_b, cf.sort_order, ch.course_id
         FROM chapter_flashcards cf
         JOIN chapters ch ON cf.chapter_id = ch.id
         WHERE ch.status = 'published'
         ORDER BY cf.sort_order, cf.created_at`
      ),
      db
        .prepare('SELECT chapter_id, best_time_ms, best_flips, attempts FROM student_flashcard_scores WHERE user_id = ?')
        .bind(auth.user.id),
    ]);

  let allRes, progRes, coursesRes, chaptersRes, infRes, fcRes, fcScoreRes;
  try {
    [allRes, progRes, coursesRes, chaptersRes, infRes, fcRes, fcScoreRes] = await buildCatalogBatch(true);
  } catch (err) {
    if (String(err?.message || err).toLowerCase().includes('no such column')) {
      [allRes, progRes, coursesRes, chaptersRes, infRes, fcRes, fcScoreRes] = await buildCatalogBatch(false);
    } else {
      throw err;
    }
  }
  const items = (allRes.results || []).filter((r) => allowedIds.has(r.course_id));
  const infographics = (infRes.results || [])
    .filter((inf) => allowedIds.has(inf.course_id))
    .map(({ course_id: _cid, ...rest }) => rest);
  const flashcards = (fcRes.results || [])
    .filter((fc) => allowedIds.has(fc.course_id))
    .map(({ course_id: _cid, ...rest }) => rest);
  const flashcardScores = fcScoreRes.results || [];
  const allowedVideoIds = new Set(items.map((r) => r.video_id));
  const progRows = (progRes.results || []).filter((p) => allowedVideoIds.has(p.video_id));
  const watchedVideoIds = progRows.filter((p) => Number(p.watched) === 1).map((p) => p.video_id);
  const watchedSet = new Set(watchedVideoIds);
  const lastVideoId = progRows.length > 0 ? progRows[0].video_id : null;

  const chCountMap = {};
  for (const ch of chaptersRes.results || []) {
    chCountMap[ch.course_id] = (chCountMap[ch.course_id] || 0) + 1;
  }

  const enrolledCourses = (coursesRes.results || [])
    .filter((cr) => allowedIds.has(cr.id))
    .map((cr) => {
      const courseItems = items.filter((r) => r.course_id === cr.id);
      const watchedVideos = courseItems.filter((r) => watchedSet.has(r.video_id)).length;
      return {
        id: cr.id,
        title: cr.title,
        description: cr.description || null,
        cover_theme: cr.cover_theme || 'teal',
        cover_image: cr.cover_image || null,
        totalVideos: courseItems.length,
        watchedVideos,
        chapterCount: chCountMap[cr.id] || 0,
      };
    });

  return jsonRes(c, { ok: true, student: auth.user, items, enrolledCourses, infographics, flashcards, flashcardScores, watchedVideoIds, lastVideoId });
});

app.post('/api/student/flashcards/score', async (c) => {
  const auth = await requireStudentSession(c);
  if (auth.errorRes) return auth.errorRes;
  const db = c.env.DB;
  const body = await c.req.json();
  const chapterId = String(body.chapterId || '').trim();
  const timeMs = Math.round(Number(body.timeMs));
  const flips = Math.round(Number(body.flips));
  if (!chapterId || !Number.isFinite(timeMs) || timeMs < 500 || timeMs > 3600000 || !Number.isFinite(flips) || flips < 1) {
    return jsonRes(c, { ok: false, error: 'Dữ liệu kết quả không hợp lệ.' }, 400);
  }
  const existing = await db
    .prepare('SELECT best_time_ms, best_flips, attempts FROM student_flashcard_scores WHERE user_id = ? AND chapter_id = ?')
    .bind(auth.user.id, chapterId)
    .first();
  const isNewRecord = !existing || timeMs < Number(existing.best_time_ms);
  const nextBestTime = existing ? Math.min(Number(existing.best_time_ms), timeMs) : timeMs;
  const nextBestFlips = isNewRecord ? flips : Number(existing?.best_flips || flips);
  const nextAttempts = (Number(existing?.attempts) || 0) + 1;

  await db.batch([
    db.prepare(
      `INSERT INTO student_flashcard_scores (id, user_id, chapter_id, best_time_ms, best_flips, attempts, updated_at)
       VALUES (?, ?, ?, ?, ?, 1, CURRENT_TIMESTAMP)
       ON CONFLICT(user_id, chapter_id) DO UPDATE SET
         best_time_ms = MIN(student_flashcard_scores.best_time_ms, excluded.best_time_ms),
         best_flips = CASE WHEN excluded.best_time_ms < student_flashcard_scores.best_time_ms THEN excluded.best_flips ELSE student_flashcard_scores.best_flips END,
         attempts = student_flashcard_scores.attempts + 1,
         updated_at = CURRENT_TIMESTAMP`
    ).bind(makeId('FCS'), auth.user.id, chapterId, timeMs, flips),
    db.prepare('INSERT OR IGNORE INTO game_student_wallet (user_id) VALUES (?)').bind(auth.user.id),
    db.prepare('UPDATE game_student_wallet SET total_xp = total_xp + 10, updated_at = CURRENT_TIMESTAMP WHERE user_id = ?').bind(auth.user.id),
  ]);

  const todayYmd = getVietnamYmd(0);
  const fw = await db.prepare('SELECT daily_farm_date, daily_farm_count FROM game_student_wallet WHERE user_id = ?').bind(auth.user.id).first();
  const farmCount = fw?.daily_farm_date === todayYmd ? Number(fw?.daily_farm_count || 0) : 0;
  let diamondsAwarded = 0;
  if (farmCount < 5) {
    diamondsAwarded = 5;
    await db
      .prepare('UPDATE game_student_wallet SET diamonds = diamonds + 5, daily_farm_date = ?, daily_farm_count = ?, updated_at = CURRENT_TIMESTAMP WHERE user_id = ?')
      .bind(todayYmd, farmCount + 1, auth.user.id)
      .run();
  }

  return jsonRes(c, {
    ok: true,
    isNewRecord,
    xpAwarded: 10,
    diamondsAwarded,
    score: { chapter_id: chapterId, best_time_ms: nextBestTime, best_flips: nextBestFlips, attempts: nextAttempts },
  });
});

// ================= ARENA XP & 1ST-ATTEMPT LEADERBOARD =================

app.get('/api/student/arena', async (c) => {
  const auth = await requireStudentSession(c);
  if (auth.errorRes) return auth.errorRes;
  const db = c.env.DB;
  const filterCourseId = String(c.req.query('courseId') || '').trim();
  const filterChapterId = String(c.req.query('chapterId') || '').trim();

  const enrollRows = await db
    .prepare("SELECT course_id, expires_at FROM enrollments WHERE user_id = ? AND status = 'active'")
    .bind(auth.user.id)
    .all();
  const allowedIds = new Set(
    (enrollRows.results || []).filter((e) => !isExpiredDate(e.expires_at)).map((e) => e.course_id)
  );

  const [chaptersRes, myAttemptsRes, overallRes] = await db.batch([
    db.prepare(
      `SELECT ch.id, ch.course_id, ch.title, cr.title AS course_title, COUNT(cf.id) AS flashcard_count
       FROM chapters ch
       JOIN courses cr ON ch.course_id = cr.id
       JOIN chapter_flashcards cf ON cf.chapter_id = ch.id
       WHERE ch.status = 'published' AND cr.status = 'published'
       GROUP BY ch.id
       HAVING flashcard_count > 0
       ORDER BY cr.sort_order, ch.sort_order`
    ),
    db
      .prepare('SELECT id, course_id, chapter_id, score, correct_count, total_count, time_ms, xp_earned, join_order, created_at FROM chapter_arena_attempts WHERE user_id = ?')
      .bind(auth.user.id),
    db.prepare(
      `SELECT u.id AS user_id, u.code, u.full_name,
              COALESCE(SUM(a.xp_earned), 0) AS total_xp,
              COUNT(a.id) AS chapters_done,
              COALESCE(SUM(a.score), 0) AS total_score,
              MIN(a.created_at) AS first_joined_at
       FROM users u
       LEFT JOIN chapter_arena_attempts a ON a.user_id = u.id ${filterCourseId ? 'AND a.course_id = ?' : ''}
       WHERE u.role = 'student' AND u.status = 'active'
       GROUP BY u.id
       ORDER BY total_xp DESC, chapters_done DESC, total_score DESC,
                CASE WHEN first_joined_at IS NULL THEN 1 ELSE 0 END ASC,
                first_joined_at ASC, u.code ASC
       LIMIT 60`
    ).bind(...(filterCourseId ? [filterCourseId] : [])),
  ]);

  const availableChapters = (chaptersRes.results || []).filter((ch) => allowedIds.has(ch.course_id));
  const targetChapterId =
    filterChapterId || (availableChapters.length > 0 ? availableChapters[0].id : '');

  let chapterLeaderboard = [];
  if (targetChapterId) {
    const chRankRes = await db
      .prepare(
        `SELECT a.user_id, u.code, u.full_name, a.score, a.correct_count, a.total_count, a.time_ms, a.xp_earned, a.join_order, a.created_at
         FROM chapter_arena_attempts a
         JOIN users u ON a.user_id = u.id
         WHERE a.chapter_id = ? AND u.status <> 'deleted'
         ORDER BY a.score DESC, a.time_ms ASC, a.join_order ASC
         LIMIT 50`
      )
      .bind(targetChapterId)
      .all();
    chapterLeaderboard = (chRankRes.results || []).map((r, i) => ({
      ...r,
      rank: i + 1,
      isMe: r.user_id === auth.user.id,
    }));
  }

  const overallLeaderboard = (overallRes.results || []).map((r, i) => ({
    rank: i + 1,
    user_id: r.user_id,
    code: r.code,
    full_name: r.full_name,
    total_xp: Number(r.total_xp || 0),
    chapters_done: Number(r.chapters_done || 0),
    total_score: Number(r.total_score || 0),
    first_joined_at: r.first_joined_at || null,
    isMe: r.user_id === auth.user.id,
  }));

  return jsonRes(c, {
    ok: true,
    availableChapters,
    selectedChapterId: targetChapterId,
    myAttempts: myAttemptsRes.results || [],
    overallLeaderboard,
    chapterLeaderboard,
  });
});

app.post('/api/student/arena/submit', async (c) => {
  const auth = await requireStudentSession(c);
  if (auth.errorRes) return auth.errorRes;
  const db = c.env.DB;
  const body = await c.req.json();
  const chapterId = String(body.chapterId || '').trim();
  const correctCount = Math.round(Number(body.correctCount));
  const totalCount = Math.round(Number(body.totalCount));
  const timeMs = Math.round(Number(body.timeMs));

  if (
    !chapterId ||
    !Number.isFinite(totalCount) ||
    totalCount < 1 ||
    totalCount > 20 ||
    !Number.isFinite(correctCount) ||
    correctCount < 0 ||
    correctCount > totalCount ||
    !Number.isFinite(timeMs) ||
    timeMs < 1000 ||
    timeMs > 3600000
  ) {
    return jsonRes(c, { ok: false, error: 'Dữ liệu bài đánh giá không hợp lệ.' }, 400);
  }

  // Verify chapter & student enrollment
  const chRow = await db.prepare('SELECT id, course_id FROM chapters WHERE id = ?').bind(chapterId).first();
  if (!chRow) return jsonRes(c, { ok: false, error: 'Không tìm thấy Chương.' }, 404);
  const enr = await db
    .prepare("SELECT expires_at FROM enrollments WHERE user_id = ? AND course_id = ? AND status = 'active'")
    .bind(auth.user.id, chRow.course_id)
    .first();
  if (!enr || isExpiredDate(enr.expires_at)) {
    return jsonRes(c, { ok: false, error: 'Bạn chưa được cấp quyền khóa học này.' }, 403);
  }

  const practiceScore = Math.round((correctCount / totalCount) * 100);

  // CRITICAL: Only the VERY FIRST attempt counts toward XP and ranking!
  const existing = await db
    .prepare('SELECT id, course_id, chapter_id, score, correct_count, total_count, time_ms, xp_earned, join_order, created_at FROM chapter_arena_attempts WHERE user_id = ? AND chapter_id = ?')
    .bind(auth.user.id, chapterId)
    .first();

  if (existing) {
    return jsonRes(c, {
      ok: true,
      isPracticeReplay: true,
      practiceScore,
      practiceCorrect: correctCount,
      practiceTotal: totalCount,
      practiceTimeMs: timeMs,
      officialAttempt: existing,
    });
  }

  const speedBonus =
    practiceScore >= 80 && timeMs <= 60000 ? 20 : practiceScore >= 60 && timeMs <= 120000 ? 10 : 0;
  const xpEarned = practiceScore + speedBonus;

  const orderRow = await db
    .prepare('SELECT COALESCE(MAX(join_order), 0) AS mx FROM chapter_arena_attempts WHERE chapter_id = ?')
    .bind(chapterId)
    .first();
  const joinOrder = Number(orderRow?.mx || 0) + 1;
  const id = makeId('ARN');
  const createdAt = new Date().toISOString();

  await db
    .prepare(
      'INSERT INTO chapter_arena_attempts (id, user_id, course_id, chapter_id, score, correct_count, total_count, time_ms, xp_earned, join_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
    )
    .bind(id, auth.user.id, chRow.course_id, chapterId, practiceScore, correctCount, totalCount, timeMs, xpEarned, joinOrder)
    .run();

  return jsonRes(c, {
    ok: true,
    isPracticeReplay: false,
    practiceScore,
    practiceCorrect: correctCount,
    practiceTotal: totalCount,
    practiceTimeMs: timeMs,
    officialAttempt: {
      id,
      course_id: chRow.course_id,
      chapter_id: chapterId,
      score: practiceScore,
      correct_count: correctCount,
      total_count: totalCount,
      time_ms: timeMs,
      xp_earned: xpEarned,
      join_order: joinOrder,
      created_at: createdAt,
    },
  });
});

app.post('/api/student/progress', async (c) => {
  const auth = await requireStudentSession(c);
  if (auth.errorRes) return auth.errorRes;
  const db = c.env.DB;
  const body = await c.req.json();
  const videoId = String(body.videoId || '').trim();
  if (!videoId || videoId.length > 64) {
    return jsonRes(c, { ok: false, error: 'Video không hợp lệ.' }, 400);
  }
  const hasWatchedFlag = typeof body.watched === 'boolean';
  const watchedInt = body.watched ? 1 : 0;

  let xpAwarded = 0;
  if (hasWatchedFlag) {
    const prevProg = await db
      .prepare('SELECT xp_awarded FROM video_progress WHERE user_id = ? AND video_id = ?')
      .bind(auth.user.id, videoId)
      .first();
    const shouldAward = Boolean(body.watched) && Number(prevProg?.xp_awarded || 0) === 0;
    if (shouldAward) {
      xpAwarded = 10;
      await db.batch([
        db
          .prepare(
            `INSERT INTO video_progress (user_id, video_id, watched, xp_awarded, last_opened_at, updated_at)
             VALUES (?, ?, 1, 1, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
             ON CONFLICT(user_id, video_id) DO UPDATE SET
               watched = 1,
               xp_awarded = 1,
               last_opened_at = CURRENT_TIMESTAMP,
               updated_at = CURRENT_TIMESTAMP`
          )
          .bind(auth.user.id, videoId),
        db.prepare('INSERT OR IGNORE INTO game_student_wallet (user_id) VALUES (?)').bind(auth.user.id),
        db
          .prepare('UPDATE game_student_wallet SET total_xp = total_xp + 10, diamonds = diamonds + 25, updated_at = CURRENT_TIMESTAMP WHERE user_id = ?')
          .bind(auth.user.id),
      ]);
    } else {
      await db
        .prepare(
          `INSERT INTO video_progress (user_id, video_id, watched, last_opened_at, updated_at)
           VALUES (?, ?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
           ON CONFLICT(user_id, video_id) DO UPDATE SET
             watched = excluded.watched,
             last_opened_at = CURRENT_TIMESTAMP,
             updated_at = CURRENT_TIMESTAMP`
        )
        .bind(auth.user.id, videoId, watchedInt)
        .run();
    }
  } else {
    await db
      .prepare(
        `INSERT INTO video_progress (user_id, video_id, watched, last_opened_at, updated_at)
         VALUES (?, ?, 0, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
         ON CONFLICT(user_id, video_id) DO UPDATE SET
           last_opened_at = CURRENT_TIMESTAMP,
           updated_at = CURRENT_TIMESTAMP`
      )
      .bind(auth.user.id, videoId)
      .run();
  }
  try {
    const vInfo = await db.prepare('SELECT title FROM videos WHERE id = ? LIMIT 1').bind(videoId).first();
    const evType = hasWatchedFlag && body.watched ? 'complete_video' : 'open_video';
    await recordStudentActivity(
      db,
      auth.user.id,
      evType,
      videoId,
      vInfo?.title || videoId,
      c.req.header('User-Agent') || ''
    );
  } catch {
    // Non-blocking activity log
  }
  return jsonRes(c, { ok: true, videoId, watched: hasWatchedFlag ? body.watched : undefined, xpAwarded });
});

async function isStudentEnrolledForVideo(db, userId, videoId) {
  const row = await db
    .prepare(
      `SELECT v.id, ch.course_id
       FROM videos v
       JOIN topics t ON v.topic_id = t.id
       JOIN lessons l ON t.lesson_id = l.id
       JOIN chapters ch ON l.chapter_id = ch.id
       JOIN enrollments e ON e.course_id = ch.course_id
       WHERE v.id = ? AND v.status = 'published' AND e.user_id = ? AND e.status = 'active'
       LIMIT 1`
    )
    .bind(String(videoId), String(userId))
    .first();
  return !!row;
}

app.get('/api/student/video/:videoId/interactions', async (c) => {
  const auth = await requireStudentSession(c);
  if (auth.errorRes) return auth.errorRes;
  const db = c.env.DB;
  const videoId = String(c.req.param('videoId') || '').trim();
  if (!videoId || !(await isStudentEnrolledForVideo(db, auth.user.id, videoId))) {
    return jsonRes(c, { ok: false, error: 'Bạn không có quyền truy cập video này.' }, 403);
  }
  const [likeTotal, likedRow, commentsRes] = await db.batch([
    db.prepare('SELECT COUNT(*) AS cnt FROM video_likes WHERE video_id = ?').bind(videoId),
    db.prepare('SELECT 1 AS ok FROM video_likes WHERE user_id = ? AND video_id = ?').bind(auth.user.id, videoId),
    db.prepare('SELECT id, author_role, author_name, author_code, content, created_at FROM video_comments WHERE video_id = ? ORDER BY created_at ASC LIMIT 100').bind(videoId),
  ]);
  return jsonRes(c, {
    ok: true,
    likeCount: Number(likeTotal.results?.[0]?.cnt || 0),
    likedByMe: (likedRow.results || []).length > 0,
    comments: commentsRes.results || [],
  });
});

app.post('/api/student/video/:videoId/like', async (c) => {
  const auth = await requireStudentSession(c);
  if (auth.errorRes) return auth.errorRes;
  const db = c.env.DB;
  const videoId = String(c.req.param('videoId') || '').trim();
  if (!videoId || !(await isStudentEnrolledForVideo(db, auth.user.id, videoId))) {
    return jsonRes(c, { ok: false, error: 'Bạn không có quyền thao tác trên video này.' }, 403);
  }
  const existing = await db.prepare('SELECT 1 AS ok FROM video_likes WHERE user_id = ? AND video_id = ?').bind(auth.user.id, videoId).first();
  if (existing) {
    await db.prepare('DELETE FROM video_likes WHERE user_id = ? AND video_id = ?').bind(auth.user.id, videoId).run();
  } else {
    await db.prepare('INSERT OR IGNORE INTO video_likes (user_id, video_id) VALUES (?, ?)').bind(auth.user.id, videoId).run();
  }
  const total = await db.prepare('SELECT COUNT(*) AS cnt FROM video_likes WHERE video_id = ?').bind(videoId).first();
  return jsonRes(c, { ok: true, likedByMe: !existing, likeCount: Number(total?.cnt || 0) });
});

app.post('/api/student/video/:videoId/comments', async (c) => {
  const auth = await requireStudentSession(c);
  if (auth.errorRes) return auth.errorRes;
  const db = c.env.DB;
  const videoId = String(c.req.param('videoId') || '').trim();
  if (!videoId || !(await isStudentEnrolledForVideo(db, auth.user.id, videoId))) {
    return jsonRes(c, { ok: false, error: 'Bạn không có quyền bình luận video này.' }, 403);
  }
  const body = await c.req.json();
  const content = String(body.content || '').trim();
  if (!content) return jsonRes(c, { ok: false, error: 'Vui lòng nhập nội dung bình luận.' }, 400);
  if (content.length > 500) return jsonRes(c, { ok: false, error: 'Bình luận tối đa 500 ký tự.' }, 400);

  const id = makeId('CMT');
  await db
    .prepare("INSERT INTO video_comments (id, video_id, user_id, author_role, author_name, author_code, content) VALUES (?, ?, ?, 'student', ?, ?, ?)")
    .bind(id, videoId, auth.user.id, auth.user.full_name, auth.user.code, content)
    .run();
  return jsonRes(c, {
    ok: true,
    comment: {
      id,
      author_role: 'student',
      author_name: auth.user.full_name,
      author_code: auth.user.code,
      content,
      created_at: new Date().toISOString(),
    },
  });
});

async function purgeExpiredQuestions(db) {
  if (!db) return;
  try {
    await db
      .prepare(
        "DELETE FROM student_questions WHERE (expires_at IS NOT NULL AND expires_at <= datetime('now')) OR (expires_at IS NULL AND COALESCE(answered_at, created_at) <= datetime('now', '-48 hours'))"
      )
      .run();
  } catch {
    // Ignore if table doesn't exist in minimal test mocks
  }
}

function validateQaImage(raw) {
  if (raw === null || raw === undefined || raw === '') return { value: null, error: null };
  if (typeof raw !== 'string') return { value: null, error: 'Định dạng ảnh không hợp lệ.' };
  const trimmed = raw.trim();
  if (!/^data:image\/(png|jpeg|jpg|webp|gif);base64,[A-Za-z0-9+/=]+$/i.test(trimmed)) {
    return { value: null, error: 'Chỉ hỗ trợ ảnh PNG, JPG, WEBP hoặc GIF.' };
  }
  if (trimmed.length > 520000) {
    return { value: null, error: 'Ảnh đính kèm quá lớn (tối đa ~380KB sau nén). Vui lòng chọn ảnh khác.' };
  }
  return { value: trimmed, error: null };
}

app.get('/api/student/questions', async (c) => {
  const auth = await requireStudentSession(c);
  if (auth.errorRes) return auth.errorRes;
  await purgeExpiredQuestions(c.env.DB);
  const res = await c.env.DB
    .prepare(
      `SELECT id, video_id, video_title, question, question_image, answer, answer_image, status, created_at, answered_at, expires_at
       FROM student_questions
       WHERE user_id = ? AND (expires_at IS NULL OR expires_at > datetime('now'))
       ORDER BY created_at ASC
       LIMIT 50`
    )
    .bind(auth.user.id)
    .all();
  return jsonRes(c, { ok: true, questions: res.results || [] });
});

app.post('/api/student/questions', async (c) => {
  const auth = await requireStudentSession(c);
  if (auth.errorRes) return auth.errorRes;
  const db = c.env.DB;
  await purgeExpiredQuestions(db);
  const body = await c.req.json();
  const rawQuestion = String(body.question || '').trim();
  const imgCheck = validateQaImage(body.questionImage);
  if (imgCheck.error) return jsonRes(c, { ok: false, error: imgCheck.error }, 400);

  if (!rawQuestion && !imgCheck.value) {
    return jsonRes(c, { ok: false, error: 'Vui lòng nhập câu hỏi hoặc đính kèm ảnh bài tập.' }, 400);
  }
  const question = rawQuestion || '[Hình ảnh bài tập]';
  if (question.length > 1000) return jsonRes(c, { ok: false, error: 'Câu hỏi tối đa 1000 ký tự.' }, 400);

  const videoId = body.videoId ? String(body.videoId).trim().slice(0, 64) : null;
  const videoTitle = body.videoTitle ? String(body.videoTitle).trim().slice(0, 200) : null;
  const id = makeId('QNA');
  const nowIso = new Date().toISOString();
  const expiresIso = new Date(Date.now() + 48 * 3600 * 1000).toISOString();
  await db
    .prepare(
      "INSERT INTO student_questions (id, user_id, video_id, video_title, question, question_image, status, expires_at) VALUES (?, ?, ?, ?, ?, ?, 'pending', datetime('now', '+48 hours'))"
    )
    .bind(id, auth.user.id, videoId || null, videoTitle || null, question, imgCheck.value)
    .run();
  return jsonRes(c, {
    ok: true,
    question: {
      id,
      video_id: videoId,
      video_title: videoTitle,
      question,
      question_image: imgCheck.value,
      answer: null,
      answer_image: null,
      status: 'pending',
      created_at: nowIso,
      answered_at: null,
      expires_at: expiresIso,
    },
  });
});

async function purgeExpiredForumPosts(db) {
  if (!db) return;
  try {
    await db.prepare("DELETE FROM forum_posts WHERE expires_at <= datetime('now')").run();
  } catch {
    // Ignore if table doesn't exist in minimal test mocks
  }
}

async function purgeExpiredAttachmentsAndDms(db) {
  if (!db) return;
  try {
    await db.prepare("DELETE FROM file_attachments WHERE expires_at <= datetime('now')").run();
  } catch {
    // Ignore if table doesn't exist in minimal test mocks
  }
  try {
    await db.prepare("DELETE FROM direct_messages WHERE expires_at <= datetime('now')").run();
  } catch {
    // Ignore if table doesn't exist in minimal test mocks
  }
}

function parseAttachmentIdsJson(raw) {
  if (!raw) return [];
  let arr = raw;
  if (typeof raw === 'string') {
    try {
      arr = JSON.parse(raw);
    } catch {
      return [];
    }
  }
  if (!Array.isArray(arr)) return [];
  const out = [];
  const seen = new Set();
  for (const item of arr) {
    const id = String(item || '').trim();
    if (!id || seen.has(id)) continue;
    seen.add(id);
    out.push(id);
    if (out.length >= 3) break;
  }
  return out;
}

function normalizeAttachmentIdsInput(rawIds) {
  if (rawIds == null) return { ok: true, ids: [] };
  if (!Array.isArray(rawIds)) return { ok: false, error: 'Danh sách tệp đính kèm không hợp lệ.' };
  const out = [];
  const seen = new Set();
  for (const item of rawIds) {
    const id = String(item || '').trim();
    if (!id || seen.has(id)) continue;
    seen.add(id);
    out.push(id);
  }
  if (out.length > 3) {
    return { ok: false, error: 'Tối đa 3 tệp đính kèm cho mỗi nội dung.' };
  }
  return { ok: true, ids: out };
}

async function fetchAttachmentMetadataMap(db, ids) {
  const map = new Map();
  if (!db || !Array.isArray(ids) || ids.length === 0) return map;
  const uniqueIds = Array.from(new Set(ids.map((x) => String(x || '').trim()).filter(Boolean)));
  if (uniqueIds.length === 0) return map;

  const CHUNK_SIZE = 40;
  for (let i = 0; i < uniqueIds.length; i += CHUNK_SIZE) {
    const chunk = uniqueIds.slice(i, i + CHUNK_SIZE);
    const placeholders = chunk.map(() => '?').join(', ');
    try {
      const res = await db
        .prepare(
          `SELECT id, scope, target_id, student_id, owner_role, owner_id, file_name, mime_type, file_size, drive_url, expires_at
           FROM file_attachments
           WHERE id IN (${placeholders}) AND expires_at > datetime('now')`
        )
        .bind(...chunk)
        .all();
      for (const row of res.results || []) {
        map.set(row.id, {
          id: row.id,
          file_name: row.file_name,
          mime_type: row.mime_type,
          file_size: Number(row.file_size || 0),
          drive_url: row.drive_url || null,
          expires_at: row.expires_at,
        });
      }
    } catch {
      // Ignore if file_attachments table doesn't exist in minimal test mocks
    }
  }
  return map;
}

async function requireForumActor(c) {
  const env = c.env || {};
  if (!env.DB) return { actor: null, errorRes: jsonRes(c, { ok: false, code: 'D1_NOT_CONFIGURED' }, 503) };
  if (env.GOOGLE_CLIENT_ID && env.OWNER_EMAIL) {
    const admin = await requireAdminSession(c);
    if (!admin.errorRes && admin.sub) {
      return { actor: { role: 'admin', id: admin.sub, name: 'Giáo viên', code: null }, errorRes: null };
    }
  }
  const st = await requireStudentSession(c);
  if (!st.errorRes && st.user) {
    return { actor: { role: 'student', id: st.user.id, name: st.user.full_name, code: st.user.code }, errorRes: null };
  }
  return {
    actor: null,
    errorRes: jsonRes(c, { ok: false, error: 'Vui lòng đăng nhập tài khoản Học sinh hoặc Giáo viên để vào Diễn đàn.' }, 401),
  };
}

const FORUM_REACTIONS = ['like', 'love', 'insight', 'clap', 'fire'];

function maskForumAuthor(row, viewer) {
  const isAnon = Number(row.is_anonymous) === 1 && row.author_role !== 'admin';
  const isMine = row.author_id === viewer.id;
  const isAdmin = viewer.role === 'admin';
  const canDelete = isAdmin || isMine;

  if (!isAnon) {
    return {
      author_id: isMine || isAdmin ? row.author_id : row.author_id,
      author_role: row.author_role,
      author_name: row.author_name,
      author_code: row.author_code,
      is_anonymous: false,
      is_mine: isMine,
      can_delete: canDelete,
      real_author_hint: null,
    };
  }

  return {
    author_id: isAdmin ? row.author_id : isMine ? 'self' : 'anon',
    author_role: row.author_role,
    author_name: 'Học sinh ẩn danh',
    author_code: null,
    is_anonymous: true,
    is_mine: isMine,
    can_delete: canDelete,
    real_author_hint: isAdmin
      ? row.author_code
        ? `${row.author_name} (${row.author_code})`
        : row.author_name
      : null,
  };
}

function normalizeSingleHashtag(raw) {
  if (raw == null) return '';
  return String(raw)
    .trim()
    .replace(/^#+/, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}_]/gu, '')
    .slice(0, 30);
}

export function extractAndNormalizeHashtags(explicitTags, text) {
  const seen = new Set();
  const out = [];
  const pushTag = (raw) => {
    const norm = normalizeSingleHashtag(raw);
    if (!norm || seen.has(norm) || out.length >= 8) return;
    seen.add(norm);
    out.push(norm);
  };

  if (Array.isArray(explicitTags)) {
    for (const item of explicitTags) pushTag(item);
  } else if (typeof explicitTags === 'string' && explicitTags.trim()) {
    for (const token of explicitTags.split(/[\s,;]+/)) pushTag(token);
  }

  const textStr = Array.isArray(text) ? text.filter(Boolean).join(' ') : String(text || '');
  if (textStr) {
    const re = /(?:^|[^\p{L}\p{N}_/])#([\p{L}\p{N}_]{1,30})/gu;
    let m;
    while ((m = re.exec(textStr)) !== null) {
      pushTag(m[1]);
      if (out.length >= 8) break;
    }
  }
  return out;
}

function parseStoredHashtags(raw) {
  if (!raw || typeof raw !== 'string') return [];
  return extractAndNormalizeHashtags(raw.split(','), '');
}

app.get('/api/forum/posts', async (c) => {
  const auth = await requireForumActor(c);
  if (auth.errorRes) return auth.errorRes;
  const db = c.env.DB;
  await purgeExpiredForumPosts(db);

  const rawTagFilter = c.req.query('tag') || '';
  const tagFilter = normalizeSingleHashtag(rawTagFilter);

  const buildBatch = (withPinAndTags) =>
    db.batch([
      db.prepare(
        withPinAndTags
          ? `SELECT id, author_id, author_role, author_name, author_code, grade_tag, content, image_url, attachment_ids_json, is_anonymous, pinned_comment_id, is_pinned, hashtags, created_at, expires_at
             FROM forum_posts
             WHERE expires_at > datetime('now')
             ORDER BY COALESCE(is_pinned, 0) DESC, created_at DESC
             LIMIT 50`
          : `SELECT id, author_id, author_role, author_name, author_code, grade_tag, content, image_url, is_anonymous, pinned_comment_id, created_at, expires_at
             FROM forum_posts
             WHERE expires_at > datetime('now')
             ORDER BY created_at DESC
             LIMIT 50`
      ),
      db.prepare(
        withPinAndTags
          ? `SELECT c.id, c.post_id, c.author_id, c.author_role, c.author_name, c.author_code, c.content, c.image_url, c.attachment_ids_json, c.is_anonymous, c.created_at
             FROM forum_comments c
             JOIN forum_posts p ON c.post_id = p.id
             WHERE p.expires_at > datetime('now')
             ORDER BY c.created_at ASC`
          : `SELECT c.id, c.post_id, c.author_id, c.author_role, c.author_name, c.author_code, c.content, c.image_url, c.is_anonymous, c.created_at
             FROM forum_comments c
             JOIN forum_posts p ON c.post_id = p.id
             WHERE p.expires_at > datetime('now')
             ORDER BY c.created_at ASC`
      ),
      db.prepare(
        `SELECT l.post_id, l.user_id, l.reaction
         FROM forum_likes l
         JOIN forum_posts p ON l.post_id = p.id
         WHERE p.expires_at > datetime('now')`
      ),
      db.prepare(
        `SELECT cl.comment_id, cl.user_id
         FROM forum_comment_likes cl
         JOIN forum_comments c ON cl.comment_id = c.id
         JOIN forum_posts p ON c.post_id = p.id
         WHERE p.expires_at > datetime('now')`
      ),
    ]);

  let postsRes, commentsRes, likesRes, commentLikesRes;
  try {
    [postsRes, commentsRes, likesRes, commentLikesRes] = await buildBatch(true);
  } catch (err) {
    if (String(err?.message || err).toLowerCase().includes('no such column')) {
      [postsRes, commentsRes, likesRes, commentLikesRes] = await buildBatch(false);
    } else {
      throw err;
    }
  }

  const allAttachmentIds = [];
  for (const p of postsRes.results || []) {
    allAttachmentIds.push(...parseAttachmentIdsJson(p.attachment_ids_json));
  }
  for (const cm of commentsRes.results || []) {
    allAttachmentIds.push(...parseAttachmentIdsJson(cm.attachment_ids_json));
  }
  const attMap = await fetchAttachmentMetadataMap(db, allAttachmentIds);

  const commentLikesCount = {};
  const commentLikedByMe = new Set();
  for (const cl of commentLikesRes.results || []) {
    commentLikesCount[cl.comment_id] = (commentLikesCount[cl.comment_id] || 0) + 1;
    if (cl.user_id === auth.actor.id) commentLikedByMe.add(cl.comment_id);
  }

  const commentsByPost = {};
  for (const cm of commentsRes.results || []) {
    if (!commentsByPost[cm.post_id]) commentsByPost[cm.post_id] = [];
    const cmAttachments = parseAttachmentIdsJson(cm.attachment_ids_json)
      .map((aid) => attMap.get(aid))
      .filter(Boolean);
    commentsByPost[cm.post_id].push({
      id: cm.id,
      post_id: cm.post_id,
      ...maskForumAuthor(cm, auth.actor),
      content: cm.content,
      image_url: cm.image_url,
      attachments: cmAttachments,
      created_at: cm.created_at,
      likeCount: commentLikesCount[cm.id] || 0,
      likedByMe: commentLikedByMe.has(cm.id),
    });
  }

  const likeCountByPost = {};
  const reactionCountsByPost = {};
  const myReactionByPost = {};
  for (const lk of likesRes.results || []) {
    const rType = FORUM_REACTIONS.includes(lk.reaction) ? lk.reaction : 'like';
    likeCountByPost[lk.post_id] = (likeCountByPost[lk.post_id] || 0) + 1;
    if (!reactionCountsByPost[lk.post_id]) reactionCountsByPost[lk.post_id] = {};
    reactionCountsByPost[lk.post_id][rType] = (reactionCountsByPost[lk.post_id][rType] || 0) + 1;
    if (lk.user_id === auth.actor.id) myReactionByPost[lk.post_id] = rType;
  }

  const tagCounts = new Map();
  const allPosts = (postsRes.results || []).map((p) => {
    const pinnedId = String(p.pinned_comment_id || '');
    const rawComments = commentsByPost[p.id] || [];
    const sortedComments = pinnedId
      ? [
          ...rawComments.filter((cm) => cm.id === pinnedId),
          ...rawComments.filter((cm) => cm.id !== pinnedId),
        ]
      : rawComments;
    const storedTags = parseStoredHashtags(p.hashtags);
    const hashtags = storedTags.length > 0 ? storedTags : extractAndNormalizeHashtags([], p.content);
    for (const tag of hashtags) {
      tagCounts.set(tag, (tagCounts.get(tag) || 0) + 1);
    }
    const postAttachments = parseAttachmentIdsJson(p.attachment_ids_json)
      .map((aid) => attMap.get(aid))
      .filter(Boolean);
    return {
      id: p.id,
      ...maskForumAuthor(p, auth.actor),
      grade_tag: p.grade_tag,
      content: p.content,
      image_url: p.image_url,
      attachments: postAttachments,
      pinned_comment_id: pinnedId,
      is_pinned: Boolean(Number(p.is_pinned) === 1),
      hashtags,
      created_at: p.created_at,
      expires_at: p.expires_at,
      likeCount: likeCountByPost[p.id] || 0,
      likedByMe: Boolean(myReactionByPost[p.id]),
      myReaction: myReactionByPost[p.id] || null,
      reactionCounts: reactionCountsByPost[p.id] || {},
      comments: sortedComments,
    };
  });

  const popularTags = Array.from(tagCounts.entries())
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag))
    .slice(0, 20);

  const filteredPosts = tagFilter
    ? allPosts.filter((p) => p.hashtags.includes(tagFilter))
    : allPosts;

  const posts = [...filteredPosts].sort((a, b) => (b.is_pinned ? 1 : 0) - (a.is_pinned ? 1 : 0));

  return jsonRes(c, { ok: true, actor: auth.actor, posts, popularTags });
});

async function handleForumPostPin(c) {
  const admin = await requireAdminSession(c);
  if (admin.errorRes) return admin.errorRes;
  const db = c.env.DB;
  const postId = c.req.param('id');
  const body = await c.req.json().catch(() => ({}));
  const existing = await db
    .prepare('SELECT id, is_pinned FROM forum_posts WHERE id = ?')
    .bind(postId)
    .first();
  if (!existing) {
    return jsonRes(c, { ok: false, error: 'Không tìm thấy bài viết.' }, 404);
  }
  const nextPinned = typeof body?.pinned === 'boolean'
    ? (body.pinned ? 1 : 0)
    : (Number(existing.is_pinned) === 1 ? 0 : 1);
  await db
    .prepare('UPDATE forum_posts SET is_pinned = ? WHERE id = ?')
    .bind(nextPinned, postId)
    .run();
  await audit(db, admin.sub, 'admin', nextPinned ? 'FORUM_PIN_POST' : 'FORUM_UNPIN_POST', postId, 'OK');
  return jsonRes(c, { ok: true, id: postId, is_pinned: Boolean(nextPinned) });
}

app.post('/api/forum/posts/:id/pin', handleForumPostPin);
app.post('/api/forum/questions/:id/pin', handleForumPostPin);

app.post('/api/forum/posts/:id/pin-comment', async (c) => {
  const auth = await requireForumActor(c);
  if (auth.errorRes) return auth.errorRes;
  if (auth.actor.role !== 'admin') {
    return jsonRes(c, { ok: false, error: 'Chỉ Giáo viên mới có quyền ghim Lời Giải Chuẩn.' }, 403);
  }
  const db = c.env.DB;
  const postId = c.req.param('id');
  const { commentId } = await c.req.json();
  const nextPin = String(commentId || '').trim();
  await db
    .prepare('UPDATE forum_posts SET pinned_comment_id = ? WHERE id = ?')
    .bind(nextPin, postId)
    .run();
  return jsonRes(c, { ok: true, postId, pinned_comment_id: nextPin });
});

app.post('/api/forum/posts', async (c) => {
  const auth = await requireForumActor(c);
  if (auth.errorRes) return auth.errorRes;
  const db = c.env.DB;
  await purgeExpiredForumPosts(db);

  const body = await c.req.json();
  const rawContent = String(body.content || '').trim();
  const imgCheck = validateQaImage(body.imageUrl);
  if (imgCheck.error) return jsonRes(c, { ok: false, error: imgCheck.error }, 400);
  const attCheck = normalizeAttachmentIdsInput(body.attachmentIds);
  if (!attCheck.ok) return jsonRes(c, { ok: false, error: attCheck.error }, 400);
  const attachmentIds = attCheck.ids;

  if (!rawContent && !imgCheck.value && attachmentIds.length === 0) {
    return jsonRes(c, { ok: false, error: 'Vui lòng nhập nội dung câu hỏi, đính kèm ảnh hoặc tệp tài liệu.' }, 400);
  }
  const content = rawContent || (imgCheck.value ? '[Hình ảnh bài tập]' : '[Tệp đính kèm]');
  if (content.length > 2000) return jsonRes(c, { ok: false, error: 'Nội dung tối đa 2000 ký tự.' }, 400);

  const gradeTag = String(body.gradeTag || 'Chung').trim().slice(0, 40) || 'Chung';
  const isAnonymous = body.isAnonymous === true && auth.actor.role === 'student' ? 1 : 0;
  const hashtags = extractAndNormalizeHashtags(body.hashtags, [body.title, content]);
  const hashtagsCsv = hashtags.join(',');
  const attachmentIdsJson = JSON.stringify(attachmentIds);
  const id = makeId('FRM');
  const nowIso = new Date().toISOString();
  const expiresIso = new Date(Date.now() + 10 * 24 * 3600 * 1000).toISOString();

  try {
    await db
      .prepare(
        `INSERT INTO forum_posts (id, author_id, author_role, author_name, author_code, grade_tag, content, image_url, attachment_ids_json, is_anonymous, hashtags, expires_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now', '+10 days'))`
      )
      .bind(id, auth.actor.id, auth.actor.role, auth.actor.name, auth.actor.code, gradeTag, content, imgCheck.value, attachmentIdsJson, isAnonymous, hashtagsCsv)
      .run();
  } catch (err) {
    if (String(err?.message || err).toLowerCase().includes('no such column')) {
      await db
        .prepare(
          `INSERT INTO forum_posts (id, author_id, author_role, author_name, author_code, grade_tag, content, image_url, is_anonymous, expires_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now', '+10 days'))`
        )
        .bind(id, auth.actor.id, auth.actor.role, auth.actor.name, auth.actor.code, gradeTag, content, imgCheck.value, isAnonymous)
        .run();
    } else {
      throw err;
    }
  }

  const attMap = await fetchAttachmentMetadataMap(db, attachmentIds);
  const attachments = attachmentIds.map((aid) => attMap.get(aid)).filter(Boolean);

  const row = {
    author_id: auth.actor.id,
    author_role: auth.actor.role,
    author_name: auth.actor.name,
    author_code: auth.actor.code,
    is_anonymous: isAnonymous,
  };

  return jsonRes(c, {
    ok: true,
    post: {
      id,
      ...maskForumAuthor(row, auth.actor),
      grade_tag: gradeTag,
      content,
      image_url: imgCheck.value,
      attachments,
      is_pinned: false,
      hashtags,
      created_at: nowIso,
      expires_at: expiresIso,
      likeCount: 0,
      likedByMe: false,
      myReaction: null,
      reactionCounts: {},
      comments: [],
    },
  });
});

app.post('/api/forum/posts/:id/like', async (c) => {
  const auth = await requireForumActor(c);
  if (auth.errorRes) return auth.errorRes;
  const db = c.env.DB;
  const postId = c.req.param('id');
  const body = await c.req.json().catch(() => ({}));
  const hasExplicitReaction = typeof body?.reaction === 'string' && FORUM_REACTIONS.includes(body.reaction);
  const requestedReaction = hasExplicitReaction ? body.reaction : 'like';

  const existing = await db
    .prepare('SELECT reaction FROM forum_likes WHERE post_id = ? AND user_id = ?')
    .bind(postId, auth.actor.id)
    .first();

  let myReaction = null;
  if (!existing) {
    await db
      .prepare('INSERT OR IGNORE INTO forum_likes (post_id, user_id, reaction) VALUES (?, ?, ?)')
      .bind(postId, auth.actor.id, requestedReaction)
      .run();
    myReaction = requestedReaction;
  } else if (!hasExplicitReaction || existing.reaction === requestedReaction) {
    await db.prepare('DELETE FROM forum_likes WHERE post_id = ? AND user_id = ?').bind(postId, auth.actor.id).run();
    myReaction = null;
  } else {
    await db
      .prepare('UPDATE forum_likes SET reaction = ? WHERE post_id = ? AND user_id = ?')
      .bind(requestedReaction, postId, auth.actor.id)
      .run();
    myReaction = requestedReaction;
  }

  const allRes = await db.prepare('SELECT reaction FROM forum_likes WHERE post_id = ?').bind(postId).all();
  const reactionCounts = {};
  let likeCount = 0;
  for (const r of allRes.results || []) {
    const rt = FORUM_REACTIONS.includes(r.reaction) ? r.reaction : 'like';
    reactionCounts[rt] = (reactionCounts[rt] || 0) + 1;
    likeCount += 1;
  }
  return jsonRes(c, { ok: true, likedByMe: Boolean(myReaction), myReaction, likeCount, reactionCounts });
});

app.post('/api/forum/posts/:id/comments', async (c) => {
  const auth = await requireForumActor(c);
  if (auth.errorRes) return auth.errorRes;
  const db = c.env.DB;
  const postId = c.req.param('id');
  const body = await c.req.json();
  const rawContent = String(body.content || '').trim();
  const imgCheck = validateQaImage(body.imageUrl);
  if (imgCheck.error) return jsonRes(c, { ok: false, error: imgCheck.error }, 400);
  const attCheck = normalizeAttachmentIdsInput(body.attachmentIds);
  if (!attCheck.ok) return jsonRes(c, { ok: false, error: attCheck.error }, 400);
  const attachmentIds = attCheck.ids;

  if (!rawContent && !imgCheck.value && attachmentIds.length === 0) {
    return jsonRes(c, { ok: false, error: 'Vui lòng nhập bình luận, đính kèm ảnh hoặc tệp tài liệu.' }, 400);
  }
  const content = rawContent || (imgCheck.value ? '[Hình ảnh lời giải]' : '[Tệp đính kèm]');
  if (content.length > 1500) return jsonRes(c, { ok: false, error: 'Bình luận tối đa 1500 ký tự.' }, 400);

  const isAnonymous = body.isAnonymous === true && auth.actor.role === 'student' ? 1 : 0;
  const attachmentIdsJson = JSON.stringify(attachmentIds);
  const id = makeId('FCM');
  try {
    await db
      .prepare(
        `INSERT INTO forum_comments (id, post_id, author_id, author_role, author_name, author_code, content, image_url, attachment_ids_json, is_anonymous)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .bind(id, postId, auth.actor.id, auth.actor.role, auth.actor.name, auth.actor.code, content, imgCheck.value, attachmentIdsJson, isAnonymous)
      .run();
  } catch (err) {
    if (String(err?.message || err).toLowerCase().includes('no such column')) {
      await db
        .prepare(
          `INSERT INTO forum_comments (id, post_id, author_id, author_role, author_name, author_code, content, image_url, is_anonymous)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
        )
        .bind(id, postId, auth.actor.id, auth.actor.role, auth.actor.name, auth.actor.code, content, imgCheck.value, isAnonymous)
        .run();
    } else {
      throw err;
    }
  }

  const attMap = await fetchAttachmentMetadataMap(db, attachmentIds);
  const attachments = attachmentIds.map((aid) => attMap.get(aid)).filter(Boolean);

  const row = {
    author_id: auth.actor.id,
    author_role: auth.actor.role,
    author_name: auth.actor.name,
    author_code: auth.actor.code,
    is_anonymous: isAnonymous,
  };

  return jsonRes(c, {
    ok: true,
    comment: {
      id,
      post_id: postId,
      ...maskForumAuthor(row, auth.actor),
      content,
      image_url: imgCheck.value,
      attachments,
      created_at: new Date().toISOString(),
      likeCount: 0,
      likedByMe: false,
    },
  });
});

app.post('/api/forum/comments/:id/like', async (c) => {
  const auth = await requireForumActor(c);
  if (auth.errorRes) return auth.errorRes;
  const db = c.env.DB;
  const commentId = c.req.param('id');
  const existing = await db
    .prepare('SELECT 1 FROM forum_comment_likes WHERE comment_id = ? AND user_id = ?')
    .bind(commentId, auth.actor.id)
    .first();
  if (existing) {
    await db.prepare('DELETE FROM forum_comment_likes WHERE comment_id = ? AND user_id = ?').bind(commentId, auth.actor.id).run();
  } else {
    await db.prepare('INSERT OR IGNORE INTO forum_comment_likes (comment_id, user_id) VALUES (?, ?)').bind(commentId, auth.actor.id).run();
  }
  const cnt = await db.prepare('SELECT COUNT(*) AS cnt FROM forum_comment_likes WHERE comment_id = ?').bind(commentId).first();
  return jsonRes(c, { ok: true, likedByMe: !existing, likeCount: cnt?.cnt || 0 });
});

app.post('/api/forum/posts/:id/delete', async (c) => {
  const auth = await requireForumActor(c);
  if (auth.errorRes) return auth.errorRes;
  const db = c.env.DB;
  const postId = c.req.param('id');
  const post = await db.prepare('SELECT author_id FROM forum_posts WHERE id = ?').bind(postId).first();
  if (!post) return jsonRes(c, { ok: true });
  if (auth.actor.role !== 'admin' && post.author_id !== auth.actor.id) {
    return jsonRes(c, { ok: false, error: 'Không có quyền xóa bài viết này.' }, 403);
  }
  await db.batch([
    db.prepare('DELETE FROM forum_comment_likes WHERE comment_id IN (SELECT id FROM forum_comments WHERE post_id = ?)').bind(postId),
    db.prepare('DELETE FROM forum_comments WHERE post_id = ?').bind(postId),
    db.prepare('DELETE FROM forum_likes WHERE post_id = ?').bind(postId),
    db.prepare('DELETE FROM forum_posts WHERE id = ?').bind(postId),
  ]);
  return jsonRes(c, { ok: true });
});

app.post('/api/forum/comments/:id/delete', async (c) => {
  const auth = await requireForumActor(c);
  if (auth.errorRes) return auth.errorRes;
  const db = c.env.DB;
  const commentId = c.req.param('id');
  const cm = await db.prepare('SELECT author_id FROM forum_comments WHERE id = ?').bind(commentId).first();
  if (!cm) return jsonRes(c, { ok: true });
  if (auth.actor.role !== 'admin' && cm.author_id !== auth.actor.id) {
    return jsonRes(c, { ok: false, error: 'Không có quyền xóa bình luận này.' }, 403);
  }
  await db.batch([
    db.prepare('DELETE FROM forum_comment_likes WHERE comment_id = ?').bind(commentId),
    db.prepare('DELETE FROM forum_comments WHERE id = ?').bind(commentId),
  ]);
  return jsonRes(c, { ok: true });
});

// ================= FILE ATTACHMENTS (FORUM + DM) =================

const MAX_ATTACHMENT_BYTES = 1572864; // 1.5 MB

const ALLOWED_ATTACHMENT_EXTS = new Set([
  '.pdf',
  '.doc',
  '.docx',
  '.xls',
  '.xlsx',
  '.ppt',
  '.pptx',
  '.png',
  '.jpg',
  '.jpeg',
  '.webp',
  '.gif',
  '.txt',
  '.csv',
  '.md',
  '.zip',
  '.rar',
  '.7z',
]);

const BLOCKED_ATTACHMENT_EXTS = new Set([
  '.exe',
  '.bat',
  '.cmd',
  '.msi',
  '.sh',
  '.ps1',
  '.vbs',
  '.js',
  '.html',
  '.htm',
  '.svg',
  '.php',
  '.scr',
]);

const BLOCKED_ATTACHMENT_MIMES = new Set([
  'text/html',
  'image/svg+xml',
  'application/javascript',
  'text/javascript',
  'application/x-msdownload',
  'application/x-executable',
  'application/x-sh',
  'application/x-httpd-php',
]);

const EXT_TO_MIME = {
  '.pdf': 'application/pdf',
  '.doc': 'application/msword',
  '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  '.xls': 'application/vnd.ms-excel',
  '.xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  '.ppt': 'application/vnd.ms-powerpoint',
  '.pptx': 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.txt': 'text/plain; charset=utf-8',
  '.csv': 'text/csv; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.zip': 'application/zip',
  '.rar': 'application/vnd.rar',
  '.7z': 'application/x-7z-compressed',
};

export function validateAttachmentInput({ fileName, mimeType, dataBase64, driveUrl }) {
  const rawName = String(fileName || '').trim().replace(/[/\\:\x00-\x1f\x7f"]/g, '_').slice(0, 180);
  const rawDriveUrl = String(driveUrl || '').trim();
  const rawBase64 = String(dataBase64 || '').trim();
  const rawMime = String(mimeType || '').trim().toLowerCase().split(';')[0];

  if (rawMime && BLOCKED_ATTACHMENT_MIMES.has(rawMime)) {
    return { ok: false, error: 'Định dạng tệp không được phép vì lý do bảo mật.' };
  }

  const checkExt = (name) => {
    const clean = name.replace(/\.+$/, '');
    const dotIdx = clean.lastIndexOf('.');
    return dotIdx >= 0 ? clean.slice(dotIdx).toLowerCase() : '';
  };

  if (rawDriveUrl) {
    let parsed;
    try {
      parsed = new URL(rawDriveUrl);
    } catch {
      return { ok: false, error: 'Liên kết Google Drive không hợp lệ.' };
    }
    if (
      parsed.protocol !== 'https:' ||
      (parsed.hostname !== 'drive.google.com' && parsed.hostname !== 'docs.google.com')
    ) {
      return { ok: false, error: 'Chỉ chấp nhận liên kết https://drive.google.com/ hoặc https://docs.google.com/.' };
    }
    if (rawDriveUrl.length > 1000) {
      return { ok: false, error: 'Liên kết Google Drive quá dài.' };
    }
    const ext = rawName ? checkExt(rawName) : '';
    if (ext && BLOCKED_ATTACHMENT_EXTS.has(ext)) {
      return { ok: false, error: `Không cho phép đính kèm tệp đuôi ${ext}.` };
    }
    return {
      ok: true,
      fileName: rawName || 'Tài liệu Google Drive',
      mimeType: rawMime || 'text/uri-list',
      fileSize: 0,
      dataBase64: null,
      driveUrl: rawDriveUrl,
    };
  }

  if (!rawBase64) {
    return { ok: false, error: 'Vui lòng chọn tệp hoặc nhập liên kết Google Drive.' };
  }

  if (!rawName) {
    return { ok: false, error: 'Thiếu tên tệp đính kèm.' };
  }

  const ext = checkExt(rawName);
  if (BLOCKED_ATTACHMENT_EXTS.has(ext)) {
    return { ok: false, error: `Không cho phép tải lên tệp nguy hiểm (${ext}).` };
  }
  if (!ext || !ALLOWED_ATTACHMENT_EXTS.has(ext)) {
    return { ok: false, error: 'Định dạng tệp chưa được hỗ trợ.' };
  }

  const strippedB64 = rawBase64.replace(/^data:[^;]+;base64,/i, '').replace(/\s+/g, '');
  if (!strippedB64 || strippedB64.length > 2100000 || strippedB64.length % 4 !== 0 || !/^[A-Za-z0-9+/]+={0,2}$/.test(strippedB64)) {
    return { ok: false, error: 'Dữ liệu tệp base64 không hợp lệ hoặc vượt quá giới hạn.' };
  }

  const padding = strippedB64.endsWith('==') ? 2 : strippedB64.endsWith('=') ? 1 : 0;
  const decodedSize = Math.floor((strippedB64.length * 3) / 4) - padding;
  if (decodedSize <= 0 || decodedSize > MAX_ATTACHMENT_BYTES) {
    return { ok: false, error: 'Dung lượng tệp tối đa là 1.5 MB (1,572,864 bytes).' };
  }

  try {
    atob(strippedB64);
  } catch {
    return { ok: false, error: 'Dữ liệu tệp base64 bị lỗi.' };
  }

  return {
    ok: true,
    fileName: rawName,
    mimeType: rawMime && rawMime !== 'application/octet-stream' ? rawMime : EXT_TO_MIME[ext] || 'application/octet-stream',
    fileSize: decodedSize,
    dataBase64: strippedB64,
    driveUrl: null,
  };
}

app.post('/api/attachments/upload', async (c) => {
  const auth = await requireForumActor(c);
  if (auth.errorRes) return auth.errorRes;
  const db = c.env.DB;
  await purgeExpiredAttachmentsAndDms(db);

  let body;
  try {
    body = await c.req.json();
  } catch {
    return jsonRes(c, { ok: false, error: 'Dữ liệu JSON không hợp lệ.' }, 400);
  }

  const scope = String(body.scope || 'forum').trim().toLowerCase();
  if (scope !== 'forum' && scope !== 'dm') {
    return jsonRes(c, { ok: false, error: 'Phạm vi tệp đính kèm không hợp lệ (chỉ forum hoặc dm).' }, 400);
  }

  const targetId = body.targetId ?? body.target_id ?? null;
  const rawStudentId = body.studentId ?? body.student_id ?? null;
  const studentId =
    scope === 'dm'
      ? auth.actor.role === 'student'
        ? auth.actor.id
        : rawStudentId
          ? String(rawStudentId).trim()
          : null
      : auth.actor.role === 'student'
        ? auth.actor.id
        : rawStudentId
          ? String(rawStudentId).trim()
          : null;

  const valid = validateAttachmentInput({
    fileName: body.fileName ?? body.file_name,
    mimeType: body.mimeType ?? body.mime_type,
    dataBase64: body.dataBase64 ?? body.data_base64,
    driveUrl: body.driveUrl ?? body.drive_url,
  });
  if (!valid.ok) {
    return jsonRes(c, { ok: false, error: valid.error }, 400);
  }

  const id = makeId('ATT');
  const nowIso = new Date().toISOString();
  const expiresIso = new Date(Date.now() + 10 * 24 * 3600 * 1000).toISOString();

  await db
    .prepare(
      `INSERT INTO file_attachments (id, scope, target_id, student_id, owner_role, owner_id, file_name, mime_type, file_size, data_base64, drive_url, expires_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now', '+10 days'))`
    )
    .bind(
      id,
      scope,
      targetId ? String(targetId).trim() : null,
      studentId,
      auth.actor.role,
      auth.actor.id,
      valid.fileName,
      valid.mimeType,
      valid.fileSize,
      valid.dataBase64,
      valid.driveUrl
    )
    .run();

  return jsonRes(c, {
    ok: true,
    attachment: {
      id,
      scope,
      target_id: targetId ? String(targetId).trim() : null,
      student_id: studentId,
      owner_role: auth.actor.role,
      owner_id: auth.actor.id,
      file_name: valid.fileName,
      mime_type: valid.mimeType,
      file_size: valid.fileSize,
      drive_url: valid.driveUrl,
      created_at: nowIso,
      expires_at: expiresIso,
    },
  });
});

app.get('/api/attachments/:id', async (c) => {
  const auth = await requireForumActor(c);
  if (auth.errorRes) return auth.errorRes;
  const db = c.env.DB;
  const attId = c.req.param('id');

  const att = await db
    .prepare(
      `SELECT id, scope, target_id, student_id, owner_role, owner_id, file_name, mime_type, file_size, data_base64, drive_url, expires_at
       FROM file_attachments
       WHERE id = ? AND expires_at > datetime('now')`
    )
    .bind(attId)
    .first();

  if (!att) {
    return jsonRes(c, { ok: false, error: 'Không tìm thấy tệp đính kèm hoặc tệp đã hết hạn.' }, 404);
  }

  if (att.scope === 'dm' && auth.actor.role !== 'admin') {
    let allowed = att.student_id === auth.actor.id || att.owner_id === auth.actor.id;
    if (!allowed) {
      try {
        const dmMatch = await db
          .prepare(
            `SELECT attachment_ids_json FROM direct_messages
             WHERE student_id = ? AND expires_at > datetime('now') AND attachment_ids_json LIKE ?
             LIMIT 1`
          )
          .bind(auth.actor.id, `%"${att.id}"%`)
          .first();
        if (dmMatch && parseAttachmentIdsJson(dmMatch.attachment_ids_json).includes(att.id)) {
          allowed = true;
        }
      } catch {
        // Ignore if direct_messages not present in minimal test mocks
      }
    }
    if (!allowed) {
      return jsonRes(c, { ok: false, error: 'Bạn không có quyền truy cập tệp đính kèm này.' }, 403);
    }
  }

  if (att.drive_url) {
    return new Response(null, {
      status: 302,
      headers: secHeaders({ Location: att.drive_url }),
    });
  }

  if (!att.data_base64) {
    return jsonRes(c, { ok: false, error: 'Nội dung tệp không khả dụng.' }, 404);
  }

  const binStr = atob(att.data_base64);
  const bytes = new Uint8Array(binStr.length);
  for (let i = 0; i < binStr.length; i++) {
    bytes[i] = binStr.charCodeAt(i);
  }

  const safeHeaderName = String(att.file_name || 'attachment')
    .replace(/[\r\n"\\/;]/g, '_')
    .replace(/[^\x20-\x7e]/g, '_');

  return new Response(bytes, {
    status: 200,
    headers: {
      'Content-Type': att.mime_type || 'application/octet-stream',
      'Content-Length': String(bytes.byteLength),
      'Content-Disposition': `attachment; filename="${safeHeaderName}"; filename*=UTF-8''${encodeURIComponent(att.file_name || 'attachment')}`,
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': 'private, no-store',
    },
  });
});

// ================= STUDENT DIRECT MESSAGES =================

app.get('/api/student/dm/messages', async (c) => {
  const auth = await requireStudentSession(c);
  if (auth.errorRes) return auth.errorRes;
  const db = c.env.DB;
  await purgeExpiredAttachmentsAndDms(db);

  if (c.req.query('summary') === '1') {
    const unreadRow = await db
      .prepare(
        `SELECT COUNT(*) AS cnt FROM direct_messages
         WHERE student_id = ? AND sender_role = 'admin' AND read_by_student = 0 AND expires_at > datetime('now')`
      )
      .bind(auth.user.id)
      .first();
    return jsonRes(c, { ok: true, unreadCount: Number(unreadRow?.cnt || 0) });
  }

  const res = await db
    .prepare(
      `SELECT id, student_id, sender_role, sender_id, sender_name, message, attachment_ids_json, read_by_student, read_by_admin, created_at, expires_at
       FROM direct_messages
       WHERE student_id = ? AND expires_at > datetime('now')
       ORDER BY created_at ASC`
    )
    .bind(auth.user.id)
    .all();

  await db
    .prepare(
      `UPDATE direct_messages SET read_by_student = 1
       WHERE student_id = ? AND sender_role = 'admin' AND read_by_student = 0`
    )
    .bind(auth.user.id)
    .run();

  const rows = res.results || [];
  const allAttIds = rows.flatMap((r) => parseAttachmentIdsJson(r.attachment_ids_json));
  const attMap = await fetchAttachmentMetadataMap(db, allAttIds);

  const messages = rows.map((r) => ({
    id: r.id,
    student_id: r.student_id,
    sender_role: r.sender_role,
    sender_id: r.sender_id,
    sender_name: r.sender_name,
    message: r.message,
    attachments: parseAttachmentIdsJson(r.attachment_ids_json).map((aid) => attMap.get(aid)).filter(Boolean),
    read_by_student: 1,
    read_by_admin: Number(r.read_by_admin || 0),
    created_at: r.created_at,
    expires_at: r.expires_at,
  }));

  return jsonRes(c, { ok: true, unreadCount: 0, messages });
});

app.post('/api/student/dm/send', async (c) => {
  const auth = await requireStudentSession(c);
  if (auth.errorRes) return auth.errorRes;
  const db = c.env.DB;
  await purgeExpiredAttachmentsAndDms(db);

  let body;
  try {
    body = await c.req.json();
  } catch {
    return jsonRes(c, { ok: false, error: 'Dữ liệu JSON không hợp lệ.' }, 400);
  }

  const message = String(body.message || '').trim();
  if (message.length > 2000) {
    return jsonRes(c, { ok: false, error: 'Tin nhắn tối đa 2000 ký tự.' }, 400);
  }

  const attCheck = normalizeAttachmentIdsInput(body.attachmentIds);
  if (!attCheck.ok) return jsonRes(c, { ok: false, error: attCheck.error }, 400);
  const attachmentIds = attCheck.ids;

  if (!message && attachmentIds.length === 0) {
    return jsonRes(c, { ok: false, error: 'Vui lòng nhập nội dung tin nhắn hoặc đính kèm tệp.' }, 400);
  }

  if (attachmentIds.length > 0) {
    const placeholders = attachmentIds.map(() => '?').join(', ');
    const ownedRes = await db
      .prepare(
        `SELECT id FROM file_attachments
         WHERE id IN (${placeholders}) AND scope = 'dm' AND expires_at > datetime('now')
           AND (student_id = ? OR owner_id = ?)`
      )
      .bind(...attachmentIds, auth.user.id, auth.user.id)
      .all();
    const ownedSet = new Set((ownedRes.results || []).map((r) => r.id));
    if (ownedSet.size !== attachmentIds.length) {
      return jsonRes(c, { ok: false, error: 'Có tệp đính kèm không hợp lệ hoặc không thuộc quyền sở hữu.' }, 403);
    }
  }

  const id = makeId('DM');
  const nowIso = new Date().toISOString();
  const expiresIso = new Date(Date.now() + 10 * 24 * 3600 * 1000).toISOString();
  const attachmentIdsJson = JSON.stringify(attachmentIds);

  await db
    .prepare(
      `INSERT INTO direct_messages (id, student_id, sender_role, sender_id, sender_name, message, attachment_ids_json, read_by_student, read_by_admin, expires_at)
       VALUES (?, ?, 'student', ?, ?, ?, ?, 1, 0, datetime('now', '+10 days'))`
    )
    .bind(id, auth.user.id, auth.user.id, auth.user.full_name, message, attachmentIdsJson)
    .run();

  const attMap = await fetchAttachmentMetadataMap(db, attachmentIds);
  const attachments = attachmentIds.map((aid) => attMap.get(aid)).filter(Boolean);

  return jsonRes(c, {
    ok: true,
    message: {
      id,
      student_id: auth.user.id,
      sender_role: 'student',
      sender_id: auth.user.id,
      sender_name: auth.user.full_name,
      message,
      attachments,
      read_by_student: 1,
      read_by_admin: 0,
      created_at: nowIso,
      expires_at: expiresIso,
    },
  });
});

// ================= STUDENT CARTOON AVATAR & WARDROBE =================

function parseWardrobeRow(row) {
  const starter = getStarterOwnedItems();
  if (!row) return getDefaultWardrobeState(null);
  const gender = row.gender === 'boy' || row.gender === 'girl' ? row.gender : null;
  let owned = [];
  try {
    const parsed = JSON.parse(row.owned_items_json || '[]');
    if (Array.isArray(parsed)) owned = parsed.map((x) => String(x || '').trim()).filter(Boolean);
  } catch {
    owned = [];
  }
  const ownedSet = new Set([...starter, ...owned]);
  return {
    gender,
    genderLocked: Number(row.gender_locked) === 1,
    hatId: row.hat_id || 'hat_none',
    outfitId: row.outfit_id || (gender === 'girl' ? 'outfit_girl_uniform' : 'outfit_boy_uniform'),
    weaponId: row.weapon_id || 'weapon_wood_sword',
    shieldId: row.shield_id || 'shield_none',
    wingId: row.wing_id || 'wing_none',
    petId: row.pet_id || 'pet_slime_math',
    supercarId: row.supercar_id || 'car_none',
    auraId: row.aura_id || 'aura_none',
    ownedItems: Array.from(ownedSet),
  };
}

app.get('/api/student/wardrobe', async (c) => {
  const auth = await requireStudentSession(c);
  if (auth.errorRes) return auth.errorRes;
  const db = c.env.DB;

  await db.prepare('INSERT OR IGNORE INTO game_student_wallet (user_id) VALUES (?)').bind(auth.user.id).run();
  const [walletRow, wardrobeRow] = await db.batch([
    db.prepare('SELECT diamonds FROM game_student_wallet WHERE user_id = ?').bind(auth.user.id),
    db
      .prepare(
        'SELECT * FROM student_wardrobe WHERE student_id = ?'
      )
      .bind(auth.user.id),
  ]);

  const diamonds = Number(walletRow.results?.[0]?.diamonds || 0);
  const wardrobe = parseWardrobeRow(wardrobeRow.results?.[0] || null);
  return jsonRes(c, { ok: true, wardrobe, diamonds });
});

app.post('/api/student/wardrobe/choose-gender', async (c) => {
  const auth = await requireStudentSession(c);
  if (auth.errorRes) return auth.errorRes;
  const db = c.env.DB;

  let body;
  try {
    body = await c.req.json();
  } catch {
    return jsonRes(c, { ok: false, error: 'Dữ liệu JSON không hợp lệ.' }, 400);
  }
  const gender = body?.gender === 'boy' || body?.gender === 'girl' ? body.gender : null;
  if (!gender) {
    return jsonRes(c, { ok: false, error: 'Vui lòng chọn giới tính Nam hoặc Nữ.' }, 400);
  }

  const existing = await db
    .prepare(
      'SELECT * FROM student_wardrobe WHERE student_id = ?'
    )
    .bind(auth.user.id)
    .first();

  if (existing && Number(existing.gender_locked) === 1) {
    return jsonRes(
      c,
      { ok: false, error: 'Giới tính nhân vật chỉ được chọn 1 lần duy nhất. Hãy nhờ Thầy mở khóa nếu cần đổi!' },
      403
    );
  }

  const prev = parseWardrobeRow(existing);
  const defaultOutfit = gender === 'girl' ? 'outfit_girl_uniform' : 'outfit_boy_uniform';
  const curOutfitItem = getWardrobeItem(prev.outfitId);
  const nextOutfit =
    curOutfitItem && (curOutfitItem.genderScope === 'unisex' || curOutfitItem.genderScope === gender)
      ? prev.outfitId
      : defaultOutfit;
  const curHatItem = getWardrobeItem(prev.hatId);
  const nextHat =
    curHatItem && (curHatItem.genderScope === 'unisex' || curHatItem.genderScope === gender)
      ? prev.hatId
      : 'hat_none';
  const ownedJson = JSON.stringify(prev.ownedItems);

  await db
    .prepare(
      `INSERT INTO student_wardrobe (student_id, gender, gender_locked, hat_id, outfit_id, weapon_id, aura_id, owned_items_json, updated_at)
       VALUES (?, ?, 1, ?, ?, ?, ?, ?, datetime('now'))
       ON CONFLICT(student_id) DO UPDATE SET
         gender = excluded.gender,
         gender_locked = 1,
         hat_id = excluded.hat_id,
         outfit_id = excluded.outfit_id,
         updated_at = datetime('now')`
    )
    .bind(auth.user.id, gender, nextHat, nextOutfit, prev.weaponId, prev.auraId, ownedJson)
    .run();

  return jsonRes(c, {
    ok: true,
    wardrobe: {
      ...prev,
      gender,
      genderLocked: true,
      hatId: nextHat,
      outfitId: nextOutfit,
    },
  });
});

app.post('/api/student/wardrobe/buy', async (c) => {
  const auth = await requireStudentSession(c);
  if (auth.errorRes) return auth.errorRes;
  const db = c.env.DB;

  let body;
  try {
    body = await c.req.json();
  } catch {
    return jsonRes(c, { ok: false, error: 'Dữ liệu JSON không hợp lệ.' }, 400);
  }
  const itemId = String(body?.itemId || '').trim();
  const item = getWardrobeItem(itemId);
  if (!item) {
    return jsonRes(c, { ok: false, error: 'Không tìm thấy trang bị trong cửa hàng.' }, 404);
  }

  const existing = await db
    .prepare(
      'SELECT * FROM student_wardrobe WHERE student_id = ?'
    )
    .bind(auth.user.id)
    .first();
  const wardrobe = parseWardrobeRow(existing);

  if (!wardrobe.gender) {
    return jsonRes(c, { ok: false, error: 'Em hãy chọn giới tính nhân vật (Nam/Nữ) trước khi mua đồ!' }, 400);
  }
  if (item.genderScope !== 'unisex' && item.genderScope !== wardrobe.gender) {
    return jsonRes(c, { ok: false, error: 'Trang bị này không phù hợp với giới tính nhân vật đã chọn.' }, 400);
  }
  if (wardrobe.ownedItems.includes(item.id)) {
    return jsonRes(c, { ok: false, error: 'Em đã sở hữu trang bị này rồi.' }, 400);
  }

  await db.prepare('INSERT OR IGNORE INTO game_student_wallet (user_id) VALUES (?)').bind(auth.user.id).run();

  if (item.price > 0) {
    const deductRes = await db
      .prepare(
        'UPDATE game_student_wallet SET diamonds = diamonds - ?, updated_at = CURRENT_TIMESTAMP WHERE user_id = ? AND diamonds >= ?'
      )
      .bind(item.price, auth.user.id, item.price)
      .run();
    if (!deductRes?.meta?.changes || Number(deductRes.meta.changes) <= 0) {
      return jsonRes(c, { ok: false, error: `Không đủ Kim Cương 💎 (cần ${item.price} 💎).` }, 400);
    }
  }

  const nextOwned = Array.from(new Set([...wardrobe.ownedItems, item.id]));
  const nextWardrobe = {
    ...wardrobe,
    ownedItems: nextOwned,
    hatId: item.category === 'hat' ? item.id : wardrobe.hatId,
    outfitId: item.category === 'outfit' ? item.id : wardrobe.outfitId,
    weaponId: item.category === 'weapon' ? item.id : wardrobe.weaponId,
    shieldId: item.category === 'shield' ? item.id : (wardrobe.shieldId || 'shield_none'),
    wingId: item.category === 'wing' ? item.id : (wardrobe.wingId || 'wing_none'),
    petId: item.category === 'pet' ? item.id : (wardrobe.petId || 'pet_slime_math'),
    supercarId: item.category === 'supercar' ? item.id : (wardrobe.supercarId || 'car_none'),
    auraId: item.category === 'aura' ? item.id : wardrobe.auraId,
  };

  await db
    .prepare(
      `INSERT INTO student_wardrobe (student_id, gender, gender_locked, hat_id, outfit_id, weapon_id, shield_id, wing_id, pet_id, supercar_id, aura_id, owned_items_json, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))
       ON CONFLICT(student_id) DO UPDATE SET
         hat_id = excluded.hat_id,
         outfit_id = excluded.outfit_id,
         weapon_id = excluded.weapon_id,
         shield_id = excluded.shield_id,
         wing_id = excluded.wing_id,
         pet_id = excluded.pet_id,
         supercar_id = excluded.supercar_id,
         aura_id = excluded.aura_id,
         owned_items_json = excluded.owned_items_json,
         updated_at = datetime('now')`
    )
    .bind(
      auth.user.id,
      nextWardrobe.gender,
      nextWardrobe.genderLocked ? 1 : 0,
      nextWardrobe.hatId,
      nextWardrobe.outfitId,
      nextWardrobe.weaponId,
      nextWardrobe.shieldId,
      nextWardrobe.wingId,
      nextWardrobe.petId,
      nextWardrobe.supercarId,
      nextWardrobe.auraId,
      JSON.stringify(nextWardrobe.ownedItems)
    )
    .run();

  const walletRow = await db.prepare('SELECT diamonds FROM game_student_wallet WHERE user_id = ?').bind(auth.user.id).first();
  return jsonRes(c, {
    ok: true,
    wardrobe: nextWardrobe,
    diamonds: Number(walletRow?.diamonds || 0),
    item,
  });
});

app.post('/api/student/wardrobe/equip', async (c) => {
  const auth = await requireStudentSession(c);
  if (auth.errorRes) return auth.errorRes;
  const db = c.env.DB;

  let body;
  try {
    body = await c.req.json();
  } catch {
    return jsonRes(c, { ok: false, error: 'Dữ liệu JSON không hợp lệ.' }, 400);
  }

  const existing = await db
    .prepare(
      'SELECT * FROM student_wardrobe WHERE student_id = ?'
    )
    .bind(auth.user.id)
    .first();
  const wardrobe = parseWardrobeRow(existing);
  const ownedSet = new Set(wardrobe.ownedItems);

  const validateSlot = (rawId, expectedCategory, fallbackId) => {
    if (rawId === undefined || rawId === null) return { ok: true, id: fallbackId };
    const id = String(rawId).trim();
    const item = getWardrobeItem(id);
    if (!item || item.category !== expectedCategory) {
      return { ok: false, error: `Trang bị không hợp lệ (${expectedCategory}).` };
    }
    if (!ownedSet.has(id)) {
      return { ok: false, error: `Em chưa sở hữu "${item.name}".` };
    }
    if (item.genderScope !== 'unisex' && wardrobe.gender && item.genderScope !== wardrobe.gender) {
      return { ok: false, error: `"${item.name}" không phù hợp với giới tính nhân vật đã chọn.` };
    }
    return { ok: true, id };
  };

  const hatCheck = validateSlot(body?.hatId, 'hat', wardrobe.hatId);
  if (!hatCheck.ok) return jsonRes(c, { ok: false, error: hatCheck.error }, 400);
  const outfitCheck = validateSlot(body?.outfitId, 'outfit', wardrobe.outfitId);
  if (!outfitCheck.ok) return jsonRes(c, { ok: false, error: outfitCheck.error }, 400);
  const weaponCheck = validateSlot(body?.weaponId, 'weapon', wardrobe.weaponId);
  if (!weaponCheck.ok) return jsonRes(c, { ok: false, error: weaponCheck.error }, 400);
  const shieldCheck = validateSlot(body?.shieldId, 'shield', wardrobe.shieldId || 'shield_none');
  if (!shieldCheck.ok) return jsonRes(c, { ok: false, error: shieldCheck.error }, 400);
  const wingCheck = validateSlot(body?.wingId, 'wing', wardrobe.wingId || 'wing_none');
  if (!wingCheck.ok) return jsonRes(c, { ok: false, error: wingCheck.error }, 400);
  const petCheck = validateSlot(body?.petId, 'pet', wardrobe.petId || 'pet_slime_math');
  if (!petCheck.ok) return jsonRes(c, { ok: false, error: petCheck.error }, 400);
  const supercarCheck = validateSlot(body?.supercarId, 'supercar', wardrobe.supercarId || 'car_none');
  if (!supercarCheck.ok) return jsonRes(c, { ok: false, error: supercarCheck.error }, 400);
  const auraCheck = validateSlot(body?.auraId, 'aura', wardrobe.auraId);
  if (!auraCheck.ok) return jsonRes(c, { ok: false, error: auraCheck.error }, 400);

  const nextWardrobe = {
    ...wardrobe,
    hatId: hatCheck.id,
    outfitId: outfitCheck.id,
    weaponId: weaponCheck.id,
    shieldId: shieldCheck.id,
    wingId: wingCheck.id,
    petId: petCheck.id,
    supercarId: supercarCheck.id,
    auraId: auraCheck.id,
  };

  await db
    .prepare(
      `INSERT INTO student_wardrobe (student_id, gender, gender_locked, hat_id, outfit_id, weapon_id, shield_id, wing_id, pet_id, supercar_id, aura_id, owned_items_json, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))
       ON CONFLICT(student_id) DO UPDATE SET
         hat_id = excluded.hat_id,
         outfit_id = excluded.outfit_id,
         weapon_id = excluded.weapon_id,
         shield_id = excluded.shield_id,
         wing_id = excluded.wing_id,
         pet_id = excluded.pet_id,
         supercar_id = excluded.supercar_id,
         aura_id = excluded.aura_id,
         updated_at = datetime('now')`
    )
    .bind(
      auth.user.id,
      nextWardrobe.gender,
      nextWardrobe.genderLocked ? 1 : 0,
      nextWardrobe.hatId,
      nextWardrobe.outfitId,
      nextWardrobe.weaponId,
      nextWardrobe.shieldId,
      nextWardrobe.wingId,
      nextWardrobe.petId,
      nextWardrobe.supercarId,
      nextWardrobe.auraId,
      JSON.stringify(nextWardrobe.ownedItems)
    )
    .run();

  return jsonRes(c, { ok: true, wardrobe: nextWardrobe });
});

// ================= ADMIN AUTH =================

app.post('/api/admin/login', async (c) => {
  const env = c.env || {};
  if (!env.DB || !env.GOOGLE_CLIENT_ID || !env.OWNER_EMAIL) {
    return jsonRes(c, { ok: false, code: 'NOT_CONFIGURED' }, 503);
  }
  try {
    const body = await c.req.json();
    const rememberMe = body?.rememberMe !== false;
    const ttlSec = rememberMe ? ADMIN_REMEMBER_TTL_SEC : SESSION_TTL_SEC;
    const { email, sub } = await verifyGoogleIdToken(body.idToken, env.GOOGLE_CLIENT_ID, env.OWNER_EMAIL, env.DB);
    const rawToken = randomTokenHex(32);
    const tokenHash = await sha256Hex(rawToken);
    const nowSec = Math.floor(Date.now() / 1000);
    const expiresAt = nowSec + ttlSec;

    await env.DB.batch([
      env.DB.prepare('DELETE FROM sessions WHERE expires_at < ?').bind(nowSec),
      env.DB.prepare("INSERT INTO sessions (token_hash, role, google_sub, expires_at) VALUES (?, 'admin', ?, ?)").bind(tokenHash, sub, expiresAt),
    ]);
    await audit(env.DB, sub, 'admin', 'ADMIN_LOGIN', email);
    return jsonRes(c, { ok: true, email, rememberMe }, 200, {
      'Set-Cookie': buildCookie(ADMIN_COOKIE, rawToken, rememberMe ? ADMIN_REMEMBER_TTL_SEC : null, c.req.url),
    });
  } catch (err) {
    return jsonRes(c, { ok: false, code: 'AUTH_FAILED', error: err.message || 'Xác thực thất bại.' }, 401);
  }
});

app.post('/api/admin/logout', async (c) => {
  const cookies = parseCookies(c.req.raw);
  const rawToken = cookies[ADMIN_COOKIE];
  if (rawToken && c.env.DB) {
    const tokenHash = await sha256Hex(rawToken);
    await c.env.DB.prepare('UPDATE sessions SET revoked_at = ? WHERE token_hash = ?').bind(Math.floor(Date.now() / 1000), tokenHash).run();
  }
  return jsonRes(c, { ok: true }, 200, { 'Set-Cookie': buildCookie(ADMIN_COOKIE, '', 0, c.req.url) });
});

// ================= ADMIN PROTECTED ROUTES =================

app.all('/api/admin', (c) => jsonRes(c, { ok: false, code: 'NOT_CONFIGURED' }, 503));

app.use('/api/admin/*', async (c, next) => {
  if (c.req.path === '/api/admin/login' || c.req.path === '/api/admin/logout') {
    await next();
    return;
  }
  const auth = await requireAdminSession(c);
  if (auth.errorRes) return auth.errorRes;
  c.set('adminSub', auth.sub);
  await next();
});

app.get('/api/admin/dashboard', async (c) => {
  const db = c.env.DB;
  await purgeExpiredQuestions(db);
  const nowSec = Math.floor(Date.now() / 1000);
  const [courses, chapters, lessons, topics, videos, infographicsRes, flashcardsRes, users, enrollments, activeSessions, progressCounts, likeCountsRes, commentCountsRes, questionsRes, settings, audits, gameStatsRes, announcementsRes] = await db.batch([
    db.prepare('SELECT * FROM courses ORDER BY sort_order, updated_at'),
    db.prepare('SELECT * FROM chapters ORDER BY sort_order, updated_at'),
    db.prepare('SELECT * FROM lessons ORDER BY sort_order, updated_at'),
    db.prepare('SELECT * FROM topics ORDER BY sort_order, updated_at'),
    db.prepare('SELECT * FROM videos ORDER BY sort_order, updated_at'),
    db.prepare('SELECT * FROM lesson_infographics ORDER BY sort_order, created_at'),
    db.prepare('SELECT * FROM chapter_flashcards ORDER BY chapter_id, sort_order, created_at'),
    db.prepare("SELECT id, code, full_name, COALESCE(grade_level, 0) AS grade_level, status, expires_at, single_session, note, last_login_at, last_seen_at, created_at FROM users WHERE role = 'student' AND status <> 'deleted' ORDER BY code"),
    db.prepare("SELECT user_id, course_id FROM enrollments WHERE status = 'active'"),
    db.prepare("SELECT user_id, COUNT(*) AS cnt FROM sessions WHERE role = 'student' AND revoked_at IS NULL AND expires_at > ? GROUP BY user_id").bind(nowSec),
    db.prepare('SELECT user_id, COUNT(*) AS cnt FROM video_progress WHERE watched = 1 GROUP BY user_id'),
    db.prepare('SELECT video_id, COUNT(*) AS cnt FROM video_likes GROUP BY video_id'),
    db.prepare('SELECT video_id, COUNT(*) AS cnt FROM video_comments GROUP BY video_id'),
    db.prepare(`SELECT q.id, q.user_id, u.code AS student_code, u.full_name AS student_name, q.video_id, q.video_title, q.question, q.question_image, q.answer, q.answer_image, q.status, q.created_at, q.answered_at, q.expires_at
                FROM student_questions q
                JOIN users u ON q.user_id = u.id
                WHERE q.expires_at IS NULL OR q.expires_at > datetime('now')
                ORDER BY CASE WHEN q.status = 'pending' THEN 0 ELSE 1 END, q.created_at DESC
                LIMIT 100`),
    db.prepare('SELECT key, value FROM settings'),
    db.prepare('SELECT * FROM audit_logs ORDER BY created_at DESC LIMIT 25'),
    db.prepare('SELECT w.user_id, w.total_xp, w.diamonds, w.last_play_date, (SELECT COUNT(*) FROM game_stage_attempts a WHERE a.user_id = w.user_id) AS game_chapters FROM game_student_wallet w'),
    db.prepare('SELECT id, content, tone, active, created_at FROM class_announcements ORDER BY created_at DESC LIMIT 20'),
  ]);

  const enrollMap = {};
  for (const e of enrollments.results || []) {
    if (!enrollMap[e.user_id]) enrollMap[e.user_id] = [];
    enrollMap[e.user_id].push(e.course_id);
  }
  const sesMap = Object.fromEntries((activeSessions.results || []).map((s) => [s.user_id, s.cnt]));
  const watchedMap = Object.fromEntries((progressCounts.results || []).map((p) => [p.user_id, p.cnt]));

  // Count published videos per course for attendance % calculation
  const chToCourse = Object.fromEntries((chapters.results || []).map((ch) => [ch.id, ch.course_id]));
  const lsToCourse = Object.fromEntries((lessons.results || []).map((l) => [l.id, chToCourse[l.chapter_id]]));
  const tpToCourse = Object.fromEntries((topics.results || []).map((t) => [t.id, lsToCourse[t.lesson_id]]));
  const pubVideosPerCourse = {};
  for (const v of videos.results || []) {
    if (v.status === 'published') {
      const cid = tpToCourse[v.topic_id];
      if (cid) pubVideosPerCourse[cid] = (pubVideosPerCourse[cid] || 0) + 1;
    }
  }

  const gameStatsMap = Object.fromEntries((gameStatsRes.results || []).map((g) => [g.user_id, g]));
  const students = (users.results || []).map((u) => {
    const cIds = enrollMap[u.id] || [];
    const totalVideosCount = cIds.reduce((sum, cid) => sum + (pubVideosPerCourse[cid] || 0), 0);
    const gs = gameStatsMap[u.id];
    return {
      ...u,
      single_session: Number(u.single_session) === 1,
      courseIds: cIds,
      activeSessions: sesMap[u.id] || 0,
      watchedCount: watchedMap[u.id] || 0,
      totalVideosCount,
      game_xp: Number(gs?.total_xp || 0),
      game_diamonds: Number(gs?.diamonds || 0),
      game_chapters: Number(gs?.game_chapters || 0),
      last_play_date: String(gs?.last_play_date || ''),
    };
  });

  const likeCounts = Object.fromEntries((likeCountsRes.results || []).map((r) => [r.video_id, Number(r.cnt || 0)]));
  const commentCounts = Object.fromEntries((commentCountsRes.results || []).map((r) => [r.video_id, Number(r.cnt || 0)]));
  const questions = questionsRes.results || [];
  const pendingQuestionsCount = questions.filter((q) => q.status === 'pending').length;

  return jsonRes(c, {
    ok: true,
    ownerEmail: c.env.OWNER_EMAIL,
    settings: Object.fromEntries((settings.results || []).map((r) => [r.key, r.value])),
    catalog: {
      courses: courses.results || [],
      chapters: chapters.results || [],
      lessons: lessons.results || [],
      topics: topics.results || [],
      videos: videos.results || [],
    },
    infographics: infographicsRes.results || [],
    flashcards: flashcardsRes.results || [],
    likeCounts,
    commentCounts,
    questions,
    pendingQuestionsCount,
    students,
    announcements: announcementsRes.results || [],
    audits: audits.results || [],
  });
});

app.post('/api/admin/announcements', async (c) => {
  const db = c.env.DB;
  const sub = c.get('adminSub');
  const { content, tone } = await c.req.json();
  const txt = String(content || '').trim();
  if (!txt || txt.length > 300) return jsonRes(c, { ok: false, error: 'Nội dung thông báo từ 1–300 ký tự.' }, 400);
  const safeTone = ['teal', 'amber', 'rose', 'indigo'].includes(tone) ? tone : 'teal';
  const id = makeId('ANN');
  await db.prepare('INSERT INTO class_announcements (id, content, tone, active) VALUES (?, ?, ?, 1)').bind(id, txt, safeTone).run();
  await audit(db, sub, 'admin', 'CREATE_ANNOUNCEMENT', id);
  return jsonRes(c, { ok: true, id });
});

app.post('/api/admin/announcements/:id/delete', async (c) => {
  const db = c.env.DB;
  const id = c.req.param('id');
  await db.prepare('DELETE FROM class_announcements WHERE id = ?').bind(id).run();
  return jsonRes(c, { ok: true });
});

app.post('/api/admin/course/create-custom', async (c) => {
  const db = c.env.DB;
  const sub = c.get('adminSub');
  const body = await c.req.json();
  const title = String(body.title || '').trim().slice(0, 120);
  const description = body.description ? String(body.description).trim().slice(0, 240) : null;
  const coverTheme = String(body.cover_theme || 'teal').trim().slice(0, 300) || 'teal';
  const mode = body.mode === 'structured' ? 'structured' : 'flat';
  if (!title) return jsonRes(c, { ok: false, error: 'Vui lòng nhập tên lớp học mới.' }, 400);

  const rand = crypto.randomUUID().replace(/-/g, '').slice(0, 8).toUpperCase();
  const courseId = mode === 'flat' ? `CRS_NC_${rand}` : `CRS_${rand}`;
  const sortRes = await db.prepare('SELECT COALESCE(MAX(sort_order), 0) AS mx FROM courses').first();
  const nextSort = Number(sortRes?.mx || 0) + 1;

  const cleanTracks = Array.isArray(body.tracks)
    ? body.tracks.map((t) => String(t || '').trim().slice(0, 120)).filter(Boolean)
    : [];

  if (mode === 'flat') {
    const isExam10 = /vào\s*10|ôn\s*thi/i.test(title);
    const trackNames =
      cleanTracks.length > 0
        ? cleanTracks
        : isExam10
          ? ['Kiến thức cơ bản', 'Các chủ đề Ôn thi']
          : ['Chuyên đề trọng tâm'];
    const stmts = [
      db.prepare("INSERT INTO courses (id, title, description, cover_theme, sort_order, status) VALUES (?, ?, ?, ?, ?, 'published')").bind(courseId, title, description, coverTheme, nextSort),
    ];
    let firstChId = '';
    let firstLsId = '';
    trackNames.forEach((tName, idx) => {
      const chId = `CHP_NC_${rand}_${idx + 1}`;
      const lsId = `LSN_NC_${rand}_${idx + 1}`;
      if (idx === 0) {
        firstChId = chId;
        firstLsId = lsId;
      }
      stmts.push(
        db.prepare("INSERT INTO chapters (id, course_id, title, sort_order, status) VALUES (?, ?, ?, ?, 'published')").bind(chId, courseId, tName, idx + 1),
        db.prepare("INSERT INTO lessons (id, chapter_id, title, sort_order, status) VALUES (?, ?, ?, 1, 'published')").bind(lsId, chId, tName)
      );
    });
    await db.batch(stmts);
    await audit(db, sub, 'admin', 'CREATE_CUSTOM_COURSE_FLAT', courseId, 'OK', title);
    return jsonRes(c, { ok: true, id: courseId, mode, rootChapterId: firstChId, rootLessonId: firstLsId });
  }

  await db.prepare("INSERT INTO courses (id, title, description, cover_theme, sort_order, status) VALUES (?, ?, ?, ?, ?, 'published')").bind(courseId, title, description, coverTheme, nextSort).run();
  await audit(db, sub, 'admin', 'CREATE_CUSTOM_COURSE_STRUCTURED', courseId, 'OK', title);
  return jsonRes(c, { ok: true, id: courseId, mode });
});

app.post('/api/admin/course/track/create', async (c) => {
  const db = c.env.DB;
  const sub = c.get('adminSub');
  const body = await c.req.json();
  const courseId = String(body.courseId || '').trim();
  const title = String(body.title || '').trim().slice(0, 120);
  if (!courseId || !title) {
    return jsonRes(c, { ok: false, error: 'Vui lòng nhập đầy đủ tên nhóm chủ đề.' }, 400);
  }
  const course = await db.prepare('SELECT id FROM courses WHERE id = ?').bind(courseId).first();
  if (!course) return jsonRes(c, { ok: false, error: 'Không tìm thấy lớp học.' }, 404);

  const sortRes = await db.prepare('SELECT COALESCE(MAX(sort_order), 0) AS mx FROM chapters WHERE course_id = ?').bind(courseId).first();
  const nextSort = Number(sortRes?.mx || 0) + 1;
  const rand = crypto.randomUUID().replace(/-/g, '').slice(0, 8).toUpperCase();
  const chapterId = `CHP_NC_${rand}`;
  const lessonId = `LSN_NC_${rand}`;

  await db.batch([
    db.prepare("INSERT INTO chapters (id, course_id, title, sort_order, status) VALUES (?, ?, ?, ?, 'published')").bind(chapterId, courseId, title, nextSort),
    db.prepare("INSERT INTO lessons (id, chapter_id, title, sort_order, status) VALUES (?, ?, ?, 1, 'published')").bind(lessonId, chapterId, title),
  ]);
  await audit(db, sub, 'admin', 'CREATE_COURSE_TRACK', chapterId, 'OK', `${courseId}:${title}`);
  return jsonRes(c, { ok: true, chapterId, lessonId });
});

app.post('/api/admin/courses/:id/cover', async (c) => {
  const db = c.env.DB;
  const sub = c.get('adminSub');
  const courseId = String(c.req.param('id') || '').trim();
  if (!courseId) {
    return jsonRes(c, { ok: false, error: 'Thiếu mã khóa học.' }, 400);
  }

  const course = await db.prepare('SELECT id FROM courses WHERE id = ?').bind(courseId).first();
  if (!course) {
    return jsonRes(c, { ok: false, error: 'Không tìm thấy khóa học.' }, 404);
  }

  let body;
  try {
    body = await c.req.json();
  } catch {
    return jsonRes(c, { ok: false, error: 'Dữ liệu JSON không hợp lệ.' }, 400);
  }

  const rawCover = body?.coverImage;
  let nextCover = null;
  if (rawCover !== null && rawCover !== undefined && String(rawCover).trim() !== '') {
    const trimmed = String(rawCover).trim();
    if (trimmed.startsWith('/images/')) {
      if (!/^\/images\/[a-z0-9._-]+\.(jpg|jpeg|png|webp)$/i.test(trimmed)) {
        return jsonRes(c, { ok: false, error: 'Đường dẫn ảnh minh họa không hợp lệ.' }, 400);
      }
      nextCover = trimmed;
    } else if (trimmed.startsWith('data:image/')) {
      const imgCheck = validateQaImage(trimmed);
      if (imgCheck.error) {
        return jsonRes(c, { ok: false, error: imgCheck.error }, 400);
      }
      nextCover = imgCheck.value;
    } else {
      return jsonRes(
        c,
        { ok: false, error: 'Ảnh bìa phải là đường dẫn /images/... hoặc ảnh base64 hợp lệ (PNG, JPG, WEBP, GIF).' },
        400
      );
    }
  }

  await db.prepare('UPDATE courses SET cover_image = ? WHERE id = ?').bind(nextCover, courseId).run();
  await audit(
    db,
    sub,
    'admin',
    'UPDATE_COURSE_COVER',
    courseId,
    'OK',
    nextCover ? (nextCover.startsWith('data:') ? 'data:image' : nextCover) : 'NULL'
  );
  return jsonRes(c, { ok: true, id: courseId, cover_image: nextCover });
});

app.get('/api/admin/video/:videoId/comments', async (c) => {
  const videoId = String(c.req.param('videoId') || '').trim();
  const res = await c.env.DB
    .prepare('SELECT id, author_role, author_name, author_code, content, created_at FROM video_comments WHERE video_id = ? ORDER BY created_at ASC LIMIT 200')
    .bind(videoId)
    .all();
  return jsonRes(c, { ok: true, comments: res.results || [] });
});

app.post('/api/admin/video/:videoId/comments', async (c) => {
  const db = c.env.DB;
  const sub = c.get('adminSub');
  const videoId = String(c.req.param('videoId') || '').trim();
  const body = await c.req.json();
  const content = String(body.content || '').trim();
  if (!content || content.length > 500) return jsonRes(c, { ok: false, error: 'Nội dung bình luận từ 1 đến 500 ký tự.' }, 400);
  const id = makeId('CMT');
  await db
    .prepare("INSERT INTO video_comments (id, video_id, user_id, author_role, author_name, author_code, content) VALUES (?, ?, ?, 'admin', 'Giáo viên', 'GV', ?)")
    .bind(id, videoId, sub, content)
    .run();
  await audit(db, sub, 'admin', 'ADMIN_COMMENT', videoId);
  return jsonRes(c, { ok: true, comment: { id, author_role: 'admin', author_name: 'Giáo viên', author_code: 'GV', content, created_at: new Date().toISOString() } });
});

app.post('/api/admin/comments/delete', async (c) => {
  const db = c.env.DB;
  const sub = c.get('adminSub');
  const { commentId } = await c.req.json();
  if (!commentId) return jsonRes(c, { ok: false, error: 'Thiếu ID bình luận.' }, 400);
  await db.prepare('DELETE FROM video_comments WHERE id = ?').bind(String(commentId)).run();
  await audit(db, sub, 'admin', 'DELETE_COMMENT', String(commentId));
  return jsonRes(c, { ok: true });
});

app.post('/api/admin/questions/answer', async (c) => {
  const db = c.env.DB;
  const sub = c.get('adminSub');
  await purgeExpiredQuestions(db);
  const { questionId, answer, answerImage } = await c.req.json();
  const rawAns = String(answer || '').trim();
  const imgCheck = validateQaImage(answerImage);
  if (imgCheck.error) return jsonRes(c, { ok: false, error: imgCheck.error }, 400);
  if (!questionId || (!rawAns && !imgCheck.value)) {
    return jsonRes(c, { ok: false, error: 'Vui lòng nhập nội dung trả lời hoặc đính kèm ảnh lời giải.' }, 400);
  }
  const cleanAns = rawAns || '[Hình ảnh lời giải]';
  if (cleanAns.length > 2000) return jsonRes(c, { ok: false, error: 'Nội dung trả lời tối đa 2000 ký tự.' }, 400);
  await db
    .prepare(
      "UPDATE student_questions SET answer = ?, answer_image = COALESCE(?, answer_image), status = 'answered', answered_at = CURRENT_TIMESTAMP, expires_at = datetime('now', '+48 hours') WHERE id = ?"
    )
    .bind(cleanAns, imgCheck.value, String(questionId))
    .run();
  await audit(db, sub, 'admin', 'ANSWER_QUESTION', String(questionId));
  return jsonRes(c, { ok: true });
});

app.post('/api/admin/questions/delete', async (c) => {
  const db = c.env.DB;
  const sub = c.get('adminSub');
  const { questionId } = await c.req.json();
  if (!questionId) return jsonRes(c, { ok: false, error: 'Thiếu ID câu hỏi.' }, 400);
  await db.prepare('DELETE FROM student_questions WHERE id = ?').bind(String(questionId)).run();
  await audit(db, sub, 'admin', 'DELETE_QUESTION', String(questionId));
  return jsonRes(c, { ok: true });
});

app.post('/api/admin/infographics/save', async (c) => {
  const db = c.env.DB;
  const sub = c.get('adminSub');
  const body = await c.req.json();
  const id = body.id ? String(body.id).trim() : '';
  const lessonId = String(body.lessonId || '').trim();
  const title = String(body.title || '').trim().slice(0, 200) || 'Infographic bài học';
  const imageUrl = String(body.imageUrl || '').trim();
  const sortOrder = Number.isFinite(Number(body.sort_order)) ? Number(body.sort_order) : undefined;
  if (!imageUrl || imageUrl.length > 1500000) {
    return jsonRes(c, { ok: false, error: 'Đường dẫn hoặc ảnh Infographic không hợp lệ.' }, 400);
  }
  if (id) {
    await db
      .prepare('UPDATE lesson_infographics SET title = ?, image_url = ?, sort_order = COALESCE(?, sort_order) WHERE id = ?')
      .bind(title, imageUrl, sortOrder ?? null, id)
      .run();
    await audit(db, sub, 'admin', 'UPDATE_INFOGRAPHIC', id);
    return jsonRes(c, { ok: true, id });
  }
  if (!lessonId) {
    return jsonRes(c, { ok: false, error: 'Vui lòng chọn Bài học trước.' }, 400);
  }
  const newId = makeId('INF');
  const sortRes = await db.prepare('SELECT COALESCE(MAX(sort_order), 0) AS mx FROM lesson_infographics WHERE lesson_id = ?').bind(lessonId).first();
  const nextSort = sortOrder ?? Number(sortRes?.mx || 0) + 1;
  await db
    .prepare('INSERT INTO lesson_infographics (id, lesson_id, title, image_url, sort_order) VALUES (?, ?, ?, ?, ?)')
    .bind(newId, lessonId, title, imageUrl, nextSort)
    .run();
  await audit(db, sub, 'admin', 'ADD_INFOGRAPHIC', newId, 'OK', lessonId);
  return jsonRes(c, { ok: true, id: newId });
});

app.post('/api/admin/infographics/delete', async (c) => {
  const db = c.env.DB;
  const sub = c.get('adminSub');
  const { id } = await c.req.json();
  if (!id) return jsonRes(c, { ok: false, error: 'Thiếu ID Infographic.' }, 400);
  await db.prepare('DELETE FROM lesson_infographics WHERE id = ?').bind(String(id)).run();
  await audit(db, sub, 'admin', 'DELETE_INFOGRAPHIC', String(id));
  return jsonRes(c, { ok: true });
});

app.post('/api/admin/flashcards/save', async (c) => {
  const db = c.env.DB;
  const sub = c.get('adminSub');
  const body = await c.req.json();
  const id = body.id ? String(body.id).trim() : '';
  const chapterId = String(body.chapterId || '').trim();
  const cardA = String(body.cardA || '').trim().slice(0, 500);
  const cardB = String(body.cardB || '').trim().slice(0, 500);
  const sortOrder = Number.isFinite(Number(body.sort_order)) ? Number(body.sort_order) : undefined;
  if (!cardA || !cardB) {
    return jsonRes(c, { ok: false, error: 'Vui lòng nhập đầy đủ nội dung cả 2 mặt thẻ.' }, 400);
  }
  if (id) {
    await db
      .prepare('UPDATE chapter_flashcards SET card_a = ?, card_b = ?, sort_order = COALESCE(?, sort_order) WHERE id = ?')
      .bind(cardA, cardB, sortOrder ?? null, id)
      .run();
    await audit(db, sub, 'admin', 'UPDATE_FLASHCARD', id);
    return jsonRes(c, { ok: true, id });
  }
  if (!chapterId) return jsonRes(c, { ok: false, error: 'Thiếu chapterId.' }, 400);
  const newId = makeId('FC');
  await db
    .prepare('INSERT INTO chapter_flashcards (id, chapter_id, card_a, card_b, sort_order) VALUES (?, ?, ?, ?, ?)')
    .bind(newId, chapterId, cardA, cardB, sortOrder ?? 99)
    .run();
  await audit(db, sub, 'admin', 'ADD_FLASHCARD', newId, 'OK', chapterId);
  return jsonRes(c, { ok: true, id: newId });
});

app.post('/api/admin/flashcards/delete', async (c) => {
  const db = c.env.DB;
  const sub = c.get('adminSub');
  const { id } = await c.req.json();
  if (!id) return jsonRes(c, { ok: false, error: 'Thiếu ID thẻ lật.' }, 400);
  await db.prepare('DELETE FROM chapter_flashcards WHERE id = ?').bind(String(id)).run();
  await audit(db, sub, 'admin', 'DELETE_FLASHCARD', String(id));
  return jsonRes(c, { ok: true });
});

app.get('/api/admin/arena', async (c) => {
  const db = c.env.DB;
  const filterChapterId = String(c.req.query('chapterId') || '').trim();
  const [overallRes, attemptsRes] = await db.batch([
    db.prepare(
      `SELECT u.id AS user_id, u.code, u.full_name,
              COALESCE(SUM(a.xp_earned), 0) AS arena_xp,
              COALESCE(w.total_xp, 0) AS game_xp,
              COALESCE(w.diamonds, 0) AS game_diamonds,
              COALESCE(w.chapter_medals, 0) AS game_medals,
              COUNT(a.id) AS chapters_done,
              COALESCE(SUM(a.score), 0) AS total_score,
              MIN(a.created_at) AS first_joined_at
       FROM users u
       LEFT JOIN chapter_arena_attempts a ON a.user_id = u.id
       LEFT JOIN game_student_wallet w ON w.user_id = u.id
       WHERE u.role = 'student' AND u.status <> 'deleted'
       GROUP BY u.id
       HAVING arena_xp > 0 OR game_xp > 0 OR game_diamonds > 0 OR chapters_done > 0 OR game_medals > 0
       ORDER BY (COALESCE(SUM(a.xp_earned), 0) + COALESCE(w.total_xp, 0)) DESC, game_diamonds DESC, chapters_done DESC, u.code ASC
       LIMIT 100`
    ),
    db
      .prepare(
        `SELECT a.id, a.user_id, u.code, u.full_name, a.chapter_id, ch.title AS chapter_title, cr.title AS course_title,
                a.score, a.correct_count, a.total_count, a.time_ms, a.xp_earned, a.join_order, a.created_at
         FROM chapter_arena_attempts a
         JOIN users u ON a.user_id = u.id
         JOIN chapters ch ON a.chapter_id = ch.id
         JOIN courses cr ON a.course_id = cr.id
         ${filterChapterId ? 'WHERE a.chapter_id = ?' : ''}
         ORDER BY ${filterChapterId ? 'a.score DESC, a.time_ms ASC, a.join_order ASC' : 'a.created_at DESC'}
         LIMIT 100`
      )
      .bind(...(filterChapterId ? [filterChapterId] : [])),
  ]);

  return jsonRes(c, {
    ok: true,
    overallLeaderboard: (overallRes.results || []).map((r, i) => {
      const arenaXp = Number(r.arena_xp || 0);
      const gameXp = Number(r.game_xp || 0);
      const combinedXp = arenaXp + gameXp;
      return {
        ...r,
        rank: i + 1,
        total_xp: combinedXp,
        arena_xp: arenaXp,
        game_xp: gameXp,
        game_diamonds: Number(r.game_diamonds || 0),
        game_medals: Number(r.game_medals || 0),
        game_level: Math.min(100, Math.floor(gameXp / 300) + 1),
        chapters_done: Number(r.chapters_done || 0),
      };
    }),
    attempts: attemptsRes.results || [],
  });
});

app.post('/api/admin/arena/reset-student', async (c) => {
  const db = c.env.DB;
  const sub = c.get('adminSub');
  const { userId } = await c.req.json();
  const uid = String(userId || '').trim();
  if (!uid) return jsonRes(c, { ok: false, error: 'Thiếu mã học sinh cần reset.' }, 400);

  await db.batch([
    db.prepare('DELETE FROM chapter_arena_attempts WHERE user_id = ?').bind(uid),
    db.prepare('DELETE FROM student_flashcard_scores WHERE user_id = ?').bind(uid),
    db.prepare('DELETE FROM game_stage_attempts WHERE user_id = ?').bind(uid),
    db.prepare('DELETE FROM game_campaign_progress WHERE user_id = ?').bind(uid),
    db.prepare('DELETE FROM game_ranked_attempts WHERE user_id = ?').bind(uid),
    db.prepare('DELETE FROM game_reward_redemptions WHERE user_id = ?').bind(uid),
    db.prepare('DELETE FROM game_student_wallet WHERE user_id = ?').bind(uid),
  ]);

  await audit(db, sub, 'admin', 'RESET_STUDENT_ALL_ACHIEVEMENTS', uid);
  return jsonRes(c, { ok: true, userId: uid });
});

app.post('/api/admin/arena/reset-attempt', async (c) => {
  const db = c.env.DB;
  const sub = c.get('adminSub');
  const { userId, chapterId } = await c.req.json();
  if (!userId || !chapterId) return jsonRes(c, { ok: false, error: 'Thiếu thông tin.' }, 400);
  await db
    .prepare('DELETE FROM chapter_arena_attempts WHERE user_id = ? AND chapter_id = ?')
    .bind(String(userId), String(chapterId))
    .run();
  await audit(db, sub, 'admin', 'RESET_ARENA_ATTEMPT', `${userId}:${chapterId}`);
  return jsonRes(c, { ok: true });
});

// --- Content CRUD ---
app.post('/api/admin/settings/root-folder', async (c) => {
  const db = c.env.DB;
  const sub = c.get('adminSub');
  const { driveToken } = await c.req.json();
  if (!driveToken) return jsonRes(c, { ok: false, error: 'Thiếu token Drive.' }, 400);

  const q = encodeURIComponent("name='SMART_MATH_LEARNING' and mimeType='application/vnd.google-apps.folder' and trashed=false");
  const listRes = await fetch(`https://www.googleapis.com/drive/v3/files?q=${q}&fields=files(id,name)`, {
    headers: { Authorization: `Bearer ${driveToken}` },
  });
  if (!listRes.ok) return jsonRes(c, { ok: false, error: 'Không đọc được Drive API.' }, 400);
  const lj = await listRes.json();
  let folderId = lj.files?.[0]?.id || '';
  if (!folderId) {
    const cr = await fetch('https://www.googleapis.com/drive/v3/files?fields=id', {
      method: 'POST',
      headers: { Authorization: `Bearer ${driveToken}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'SMART_MATH_LEARNING', mimeType: 'application/vnd.google-apps.folder' }),
    });
    if (!cr.ok) return jsonRes(c, { ok: false, error: 'Không tạo được thư mục gốc Drive.' }, 400);
    folderId = (await cr.json()).id;
  }
  await db.prepare('INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)').bind('root_folder_id', folderId).run();
  await audit(db, sub, 'admin', 'SET_ROOT_FOLDER', folderId);
  return jsonRes(c, { ok: true, rootFolderId: folderId });
});

app.post('/api/admin/node/save', async (c) => {
  const db = c.env.DB;
  const sub = c.get('adminSub');
  const body = await c.req.json();
  const level = String(body.level || '');
  const title = String(body.title || '').trim().slice(0, 200);
  const status = ['draft', 'published', 'hidden'].includes(body.status) ? body.status : 'draft';
  const sortOrder = Number.isFinite(Number(body.sort_order)) ? Number(body.sort_order) : 0;

  const metaMap = {
    course: { table: 'courses', prefix: 'CRS', parentCol: null },
    chapter: { table: 'chapters', prefix: 'CHP', parentCol: 'course_id' },
    lesson: { table: 'lessons', prefix: 'LSN', parentCol: 'chapter_id' },
    topic: { table: 'topics', prefix: 'TPC', parentCol: 'lesson_id' },
  };
  const meta = metaMap[level];
  if (!meta || !title) return jsonRes(c, { ok: false, error: 'Dữ liệu học liệu không hợp lệ.' }, 400);

  const id = String(body.id || '').trim();
  if (id) {
    if (level === 'course') {
      const description = body.description !== undefined ? (String(body.description || '').trim().slice(0, 240) || null) : undefined;
      const coverTheme = body.cover_theme !== undefined ? (String(body.cover_theme || 'teal').trim().slice(0, 300) || 'teal') : undefined;
      if (description !== undefined || coverTheme !== undefined) {
        await db
          .prepare(`UPDATE courses SET title = ?, status = ?, sort_order = ?, description = COALESCE(?, description), cover_theme = COALESCE(?, cover_theme), updated_at = CURRENT_TIMESTAMP WHERE id = ?`)
          .bind(title, status, sortOrder, description ?? null, coverTheme ?? null, id)
          .run();
      } else {
        await db.prepare(`UPDATE courses SET title = ?, status = ?, sort_order = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?`).bind(title, status, sortOrder, id).run();
      }
    } else {
      await db.prepare(`UPDATE ${meta.table} SET title = ?, status = ?, sort_order = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?`).bind(title, status, sortOrder, id).run();
    }
    await audit(db, sub, 'admin', `UPDATE_${level.toUpperCase()}`, id);
    return jsonRes(c, { ok: true, id });
  }

  const newId = makeId(meta.prefix);
  const parentId = meta.parentCol ? String(body.parentId || '').trim() : null;
  if (meta.parentCol && !parentId) return jsonRes(c, { ok: false, error: 'Thiếu ID cấp cha.' }, 400);

  let driveFolderId = body.driveFolderId ? String(body.driveFolderId).trim() : null;
  if (!driveFolderId && body.driveToken) {
    let parentFolderId = null;
    if (meta.parentCol) {
      const parentTable = level === 'chapter' ? 'courses' : level === 'lesson' ? 'chapters' : 'lessons';
      const pRow = await db.prepare(`SELECT drive_folder_id FROM ${parentTable} WHERE id = ?`).bind(parentId).first();
      parentFolderId = pRow?.drive_folder_id || null;
    }
    if (!parentFolderId) {
      const rSet = await db.prepare('SELECT value FROM settings WHERE key = ?').bind('root_folder_id').first();
      parentFolderId = rSet?.value || null;
    }
    if (parentFolderId) {
      const fRes = await fetch('https://www.googleapis.com/drive/v3/files?fields=id', {
        method: 'POST',
        headers: { Authorization: `Bearer ${body.driveToken}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: `${newId} - ${title}`.slice(0, 120), mimeType: 'application/vnd.google-apps.folder', parents: [parentFolderId] }),
      });
      if (fRes.ok) driveFolderId = (await fRes.json()).id || null;
    }
  }

  if (meta.parentCol) {
    await db.prepare(`INSERT INTO ${meta.table} (id, ${meta.parentCol}, title, sort_order, status, drive_folder_id) VALUES (?, ?, ?, ?, ?, ?)`).bind(newId, parentId, title, sortOrder, status, driveFolderId).run();
  } else {
    await db.prepare(`INSERT INTO ${meta.table} (id, title, sort_order, status, drive_folder_id) VALUES (?, ?, ?, ?, ?)`).bind(newId, title, sortOrder, status, driveFolderId).run();
  }
  await audit(db, sub, 'admin', `CREATE_${level.toUpperCase()}`, newId);
  return jsonRes(c, { ok: true, id: newId, driveFolderId });
});

app.post('/api/admin/node/reorder', async (c) => {
  const db = c.env.DB;
  const sub = c.get('adminSub');
  const { level, orderedIds } = await c.req.json();
  const tables = { course: 'courses', chapter: 'chapters', lesson: 'lessons', topic: 'topics', video: 'videos' };
  const table = tables[level];
  if (!table || !Array.isArray(orderedIds) || orderedIds.length === 0) return jsonRes(c, { ok: false, error: 'Danh sách sắp xếp không hợp lệ.' }, 400);
  await db.batch(orderedIds.map((id, idx) => db.prepare(`UPDATE ${table} SET sort_order = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?`).bind(idx + 1, String(id))));
  await audit(db, sub, 'admin', `REORDER_${level.toUpperCase()}`, String(orderedIds.length));
  return jsonRes(c, { ok: true });
});

app.post('/api/admin/node/delete', async (c) => {
  const db = c.env.DB;
  const sub = c.get('adminSub');
  const { level, id, permanent, confirmed } = await c.req.json();
  const tables = { course: 'courses', chapter: 'chapters', lesson: 'lessons', topic: 'topics', video: 'videos' };
  const table = tables[level];
  if (!table || !id) return jsonRes(c, { ok: false, error: 'Thiếu thông tin mục cần xóa.' }, 400);
  if (permanent) {
    if (confirmed !== true) return jsonRes(c, { ok: false, error: 'Cần xác nhận trước khi xóa vĩnh viễn.' }, 400);
    const sid = String(id);
    const stmts = [];
    if (level === 'course') {
      stmts.push(
        db.prepare('DELETE FROM chapter_arena_attempts WHERE course_id = ? OR chapter_id IN (SELECT id FROM chapters WHERE course_id = ?)').bind(sid, sid),
        db.prepare('DELETE FROM student_flashcard_scores WHERE chapter_id IN (SELECT id FROM chapters WHERE course_id = ?)').bind(sid),
        db.prepare('DELETE FROM chapter_flashcards WHERE chapter_id IN (SELECT id FROM chapters WHERE course_id = ?)').bind(sid),
        db.prepare('DELETE FROM lesson_infographics WHERE lesson_id IN (SELECT l.id FROM lessons l JOIN chapters ch ON l.chapter_id = ch.id WHERE ch.course_id = ?)').bind(sid),
        db.prepare('DELETE FROM video_comments WHERE video_id IN (SELECT v.id FROM videos v JOIN topics t ON v.topic_id = t.id JOIN lessons l ON t.lesson_id = l.id JOIN chapters ch ON l.chapter_id = ch.id WHERE ch.course_id = ?)').bind(sid),
        db.prepare('DELETE FROM video_likes WHERE video_id IN (SELECT v.id FROM videos v JOIN topics t ON v.topic_id = t.id JOIN lessons l ON t.lesson_id = l.id JOIN chapters ch ON l.chapter_id = ch.id WHERE ch.course_id = ?)').bind(sid),
        db.prepare('DELETE FROM video_progress WHERE video_id IN (SELECT v.id FROM videos v JOIN topics t ON v.topic_id = t.id JOIN lessons l ON t.lesson_id = l.id JOIN chapters ch ON l.chapter_id = ch.id WHERE ch.course_id = ?)').bind(sid),
        db.prepare('DELETE FROM videos WHERE topic_id IN (SELECT t.id FROM topics t JOIN lessons l ON t.lesson_id = l.id JOIN chapters ch ON l.chapter_id = ch.id WHERE ch.course_id = ?)').bind(sid),
        db.prepare('DELETE FROM topics WHERE lesson_id IN (SELECT l.id FROM lessons l JOIN chapters ch ON l.chapter_id = ch.id WHERE ch.course_id = ?)').bind(sid),
        db.prepare('DELETE FROM lessons WHERE chapter_id IN (SELECT id FROM chapters WHERE course_id = ?)').bind(sid),
        db.prepare('DELETE FROM chapters WHERE course_id = ?').bind(sid),
        db.prepare('DELETE FROM enrollments WHERE course_id = ?').bind(sid),
        db.prepare('DELETE FROM courses WHERE id = ?').bind(sid)
      );
    } else if (level === 'chapter') {
      stmts.push(
        db.prepare('DELETE FROM chapter_arena_attempts WHERE chapter_id = ?').bind(sid),
        db.prepare('DELETE FROM student_flashcard_scores WHERE chapter_id = ?').bind(sid),
        db.prepare('DELETE FROM chapter_flashcards WHERE chapter_id = ?').bind(sid),
        db.prepare('DELETE FROM lesson_infographics WHERE lesson_id IN (SELECT id FROM lessons WHERE chapter_id = ?)').bind(sid),
        db.prepare('DELETE FROM videos WHERE topic_id IN (SELECT t.id FROM topics t JOIN lessons l ON t.lesson_id = l.id WHERE l.chapter_id = ?)').bind(sid),
        db.prepare('DELETE FROM topics WHERE lesson_id IN (SELECT id FROM lessons WHERE chapter_id = ?)').bind(sid),
        db.prepare('DELETE FROM lessons WHERE chapter_id = ?').bind(sid),
        db.prepare('DELETE FROM chapters WHERE id = ?').bind(sid)
      );
    } else if (level === 'lesson') {
      stmts.push(
        db.prepare('DELETE FROM videos WHERE topic_id IN (SELECT id FROM topics WHERE lesson_id = ?)').bind(sid),
        db.prepare('DELETE FROM topics WHERE lesson_id = ?').bind(sid),
        db.prepare('DELETE FROM lessons WHERE id = ?').bind(sid)
      );
    } else if (level === 'topic') {
      stmts.push(
        db.prepare('DELETE FROM videos WHERE topic_id = ?').bind(sid),
        db.prepare('DELETE FROM topics WHERE id = ?').bind(sid)
      );
    } else {
      stmts.push(db.prepare('DELETE FROM videos WHERE id = ?').bind(sid));
    }
    await db.batch(stmts);
    await audit(db, sub, 'admin', `DELETE_${level.toUpperCase()}`, sid);
    return jsonRes(c, { ok: true });
  }
  await db.prepare(`UPDATE ${table} SET status = 'hidden', updated_at = CURRENT_TIMESTAMP WHERE id = ?`).bind(String(id)).run();
  await audit(db, sub, 'admin', `HIDE_${level.toUpperCase()}`, String(id));
  return jsonRes(c, { ok: true });
});

function extractYouTubeId(input) {
  const s = String(input || '').trim();
  if (!s) return null;
  if (/^[A-Za-z0-9_-]{11}$/.test(s)) return s;
  const patterns = [
    /(?:youtu\.be\/)([A-Za-z0-9_-]{11})/,
    /[?&]v=([A-Za-z0-9_-]{11})/,
    /\/embed\/([A-Za-z0-9_-]{11})/,
    /\/shorts\/([A-Za-z0-9_-]{11})/,
    /\/live\/([A-Za-z0-9_-]{11})/,
  ];
  for (const re of patterns) {
    const m = s.match(re);
    if (m && m[1]) return m[1];
  }
  return null;
}

app.post('/api/admin/video/add-youtube', async (c) => {
  const db = c.env.DB;
  const sub = c.get('adminSub');
  const { topicId, url, title, status } = await c.req.json();
  if (!topicId || !url) return jsonRes(c, { ok: false, error: 'Vui lòng nhập đầy đủ Chủ đề và Link video.' }, 400);

  const rawUrl = String(url).trim();
  const ytId = extractYouTubeId(rawUrl);
  let storedId = '';
  if (ytId) {
    storedId = `yt:${ytId}`;
  } else {
    const driveMatch = rawUrl.match(/\/file\/d\/([a-zA-Z0-9_-]{10,})/) || rawUrl.match(/[?&]id=([a-zA-Z0-9_-]{10,})/);
    if (driveMatch) storedId = driveMatch[1];
    else if (/^[a-zA-Z0-9_-]{15,80}$/.test(rawUrl)) storedId = rawUrl;
  }
  if (!storedId) {
    return jsonRes(c, { ok: false, error: 'Link video không hợp lệ. Vui lòng dán link YouTube (youtu.be/...) hoặc Google Drive (drive.google.com/file/d/...).' }, 400);
  }

  const cleanTitle = String(title || '').trim().slice(0, 200) || (ytId ? `Video YouTube (${ytId})` : 'Video bài giảng');
  const nextStatus = status === 'draft' || status === 'hidden' ? status : 'published';
  const verifiedAt = nextStatus === 'published' ? new Date().toISOString() : null;

  const existing = await db
    .prepare('SELECT id FROM videos WHERE topic_id = ? AND drive_file_id = ?')
    .bind(String(topicId), storedId)
    .first();
  if (existing) {
    return jsonRes(c, { ok: false, error: 'Link video này đã tồn tại trong chủ đề đang chọn rồi.' }, 409);
  }

  const newId = makeId('VID');
  await db
    .prepare(
      'INSERT INTO videos (id, topic_id, title, drive_file_id, sort_order, status, share_verified_at) VALUES (?, ?, ?, ?, 999, ?, ?)'
    )
    .bind(newId, String(topicId), cleanTitle, storedId, nextStatus, verifiedAt)
    .run();
  await audit(db, sub, 'admin', 'ADD_VIDEO_LINK', newId, 'OK', storedId);
  return jsonRes(c, { ok: true, id: newId, youtubeId: ytId || null, driveFileId: storedId, status: nextStatus });
});

app.post('/api/admin/video/finalize', async (c) => {
  const db = c.env.DB;
  const sub = c.get('adminSub');
  const { topicId, driveFileId, title, driveToken, replaceVideoId } = await c.req.json();
  if (!topicId || !driveFileId || !driveToken) return jsonRes(c, { ok: false, error: 'Thiếu thông tin file Drive.' }, 400);

  const dRes = await fetch(`https://www.googleapis.com/drive/v3/files/${encodeURIComponent(driveFileId)}?fields=id,name,mimeType,trashed`, {
    headers: { Authorization: `Bearer ${driveToken}` },
  });
  if (!dRes.ok) return jsonRes(c, { ok: false, error: 'Không xác minh được file trên Google Drive.' }, 400);
  const meta = await dRes.json();
  if (meta.trashed) return jsonRes(c, { ok: false, error: 'File đang ở thùng rác Drive.' }, 400);

  const cleanTitle = String(title || meta.name || 'Video').replace(/\.[^.]+$/, '').slice(0, 200);
  if (replaceVideoId) {
    await db.prepare("UPDATE videos SET drive_file_id = ?, status = 'draft', share_verified_at = NULL, updated_at = CURRENT_TIMESTAMP WHERE id = ?").bind(meta.id, String(replaceVideoId)).run();
    await audit(db, sub, 'admin', 'REPLACE_VIDEO', String(replaceVideoId));
    return jsonRes(c, { ok: true, id: replaceVideoId });
  }
  const videoId = makeId('VID');
  await db.prepare("INSERT INTO videos (id, topic_id, title, drive_file_id, status) VALUES (?, ?, ?, ?, 'draft')").bind(videoId, String(topicId), cleanTitle, meta.id).run();
  await audit(db, sub, 'admin', 'CREATE_VIDEO', videoId);
  return jsonRes(c, { ok: true, id: videoId });
});

app.post('/api/admin/video/publish', async (c) => {
  const db = c.env.DB;
  const sub = c.get('adminSub');
  const { videoId, status, confirmedShareWarning, driveToken } = await c.req.json();
  if (!videoId || !['draft', 'published', 'hidden'].includes(status)) return jsonRes(c, { ok: false, error: 'Trạng thái không hợp lệ.' }, 400);
  const vid = await db.prepare('SELECT id, drive_file_id FROM videos WHERE id = ?').bind(String(videoId)).first();
  if (!vid) return jsonRes(c, { ok: false, error: 'Không tìm thấy video.' }, 404);

  const isYouTube = String(vid.drive_file_id || '').startsWith('yt:');

  if (status === 'published') {
    if (isYouTube) {
      await db.prepare("UPDATE videos SET status = 'published', share_verified_at = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?").bind(new Date().toISOString(), vid.id).run();
      await audit(db, sub, 'admin', 'PUBLISH_VIDEO', vid.id, 'OK', 'youtube');
      return jsonRes(c, { ok: true, status: 'published' });
    }
    if (confirmedShareWarning !== true) return jsonRes(c, { ok: false, error: 'Cần xác nhận cảnh báo chia sẻ link.' }, 400);
    if (!driveToken) return jsonRes(c, { ok: false, error: 'Cần quyền Drive tạm thời để bật chia sẻ video.' }, 400);
    const permRes = await fetch(`https://www.googleapis.com/drive/v3/files/${encodeURIComponent(vid.drive_file_id)}/permissions`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${driveToken}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ role: 'reader', type: 'anyone' }),
    });
    if (!permRes.ok) return jsonRes(c, { ok: false, error: `Drive từ chối chia sẻ (HTTP ${permRes.status}).` }, 400);
    await db.prepare("UPDATE videos SET status = 'published', share_verified_at = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?").bind(new Date().toISOString(), vid.id).run();
    await audit(db, sub, 'admin', 'PUBLISH_VIDEO', vid.id);
    return jsonRes(c, { ok: true, status: 'published' });
  }

  if (!isYouTube && driveToken) {
    await fetch(`https://www.googleapis.com/drive/v3/files/${encodeURIComponent(vid.drive_file_id)}/permissions/anyoneWithLink`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${driveToken}` },
    }).catch(() => {});
  }
  await db.prepare('UPDATE videos SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?').bind(status, vid.id).run();
  await audit(db, sub, 'admin', `UNPUBLISH_VIDEO_${status.toUpperCase()}`, vid.id);
  return jsonRes(c, { ok: true, status });
});

app.post('/api/admin/video/update', async (c) => {
  const db = c.env.DB;
  const sub = c.get('adminSub');
  const { videoId, title, url } = await c.req.json();
  if (!videoId || (!title && !url)) return jsonRes(c, { ok: false, error: 'Thiếu thông tin.' }, 400);

  if (url) {
    const rawUrl = String(url).trim();
    const ytId = extractYouTubeId(rawUrl);
    let nextFileId = '';
    if (ytId) {
      nextFileId = `yt:${ytId}`;
    } else {
      const driveMatch = rawUrl.match(/\/file\/d\/([a-zA-Z0-9_-]{10,})/) || rawUrl.match(/[?&]id=([a-zA-Z0-9_-]{10,})/);
      if (driveMatch) nextFileId = driveMatch[1];
      else if (/^[a-zA-Z0-9_-]{15,80}$/.test(rawUrl)) nextFileId = rawUrl;
    }
    if (!nextFileId) {
      return jsonRes(c, { ok: false, error: 'Link video không hợp lệ. Vui lòng dán link YouTube hoặc Google Drive.' }, 400);
    }
    if (title) {
      await db
        .prepare('UPDATE videos SET title = ?, drive_file_id = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?')
        .bind(String(title).trim().slice(0, 200), nextFileId, String(videoId))
        .run();
    } else {
      await db
        .prepare('UPDATE videos SET drive_file_id = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?')
        .bind(nextFileId, String(videoId))
        .run();
    }
    await audit(db, sub, 'admin', 'UPDATE_VIDEO_LINK', String(videoId), 'OK', nextFileId);
    return jsonRes(c, { ok: true, drive_file_id: nextFileId });
  }

  await db
    .prepare('UPDATE videos SET title = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?')
    .bind(String(title).trim().slice(0, 200), String(videoId))
    .run();
  await audit(db, sub, 'admin', 'UPDATE_VIDEO', String(videoId));
  return jsonRes(c, { ok: true });
});

// --- Student Accounts CRUD (HS001 + Password) ---
app.post('/api/admin/students/create', async (c) => {
  const db = c.env.DB;
  const sub = c.get('adminSub');
  const { fullName, password, expiresAt, note, singleSession, courseIds, gradeLevel } = await c.req.json();
  const cleanName = String(fullName || '').trim().slice(0, 120);
  if (!cleanName) return jsonRes(c, { ok: false, error: 'Vui lòng nhập họ tên học sinh.' }, 400);

  const customPw = String(password || '').trim();
  if (customPw && customPw.length < 6) return jsonRes(c, { ok: false, error: 'Mật khẩu tối thiểu 6 ký tự.' }, 400);

  const inferGradeFromCourseIds = (cids) => {
    for (const cid of Array.isArray(cids) ? cids : []) {
      const m = String(cid).match(/(?:_|Toan|Toán\s*)([6789])\b/i);
      if (m) return Number(m[1]);
    }
    return 0;
  };
  const resolvedGrade = [6, 7, 8, 9].includes(Number(gradeLevel))
    ? Number(gradeLevel)
    : inferGradeFromCourseIds(courseIds);

  const rows = await db.prepare("SELECT code FROM users WHERE role = 'student'").all();
  let maxNum = 0;
  for (const r of rows.results || []) {
    const m = String(r.code || '').match(/^HS(\d+)$/i);
    if (m) maxNum = Math.max(maxNum, parseInt(m[1], 10));
  }
  const code = `HS${String(maxNum + 1).padStart(3, '0')}`;
  const userId = makeId('STU');
  const plainPassword = customPw || generateRandomPassword(10);
  const { salt, hash } = await pbkdf2Hash(plainPassword);

  const stmts = [
    db
      .prepare("INSERT INTO users (id, code, full_name, role, grade_level, secret_hash, secret_salt, status, expires_at, single_session, note) VALUES (?, ?, ?, 'student', ?, ?, ?, 'active', ?, ?, ?)")
      .bind(userId, code, cleanName, resolvedGrade, hash, salt, expiresAt || null, singleSession === false ? 0 : 1, note || ''),
  ];
  for (const cid of Array.isArray(courseIds) ? courseIds : []) {
    stmts.push(db.prepare("INSERT OR IGNORE INTO enrollments (id, user_id, course_id, status) VALUES (?, ?, ?, 'active')").bind(makeId('ENR'), userId, String(cid)));
  }
  await db.batch(stmts);
  await audit(db, sub, 'admin', 'CREATE_STUDENT', userId, 'OK', code);
  return jsonRes(c, { ok: true, student: { id: userId, code, full_name: cleanName, grade_level: resolvedGrade, expires_at: expiresAt || '', oneTimeSecret: plainPassword } });
});

app.post('/api/admin/students/bulk', async (c) => {
  const db = c.env.DB;
  const sub = c.get('adminSub');
  const { items, defaultExpiresAt, defaultPassword, singleSession, courseIds } = await c.req.json();
  if (!Array.isArray(items) || items.length === 0) return jsonRes(c, { ok: false, error: 'Danh sách trống.' }, 400);
  if (items.length > 50) return jsonRes(c, { ok: false, error: 'Tối đa 50 học sinh mỗi đợt.' }, 400);

  const defPw = String(defaultPassword || '').trim();
  if (defPw && defPw.length < 6) return jsonRes(c, { ok: false, error: 'Mật khẩu mặc định tối thiểu 6 ký tự.' }, 400);

  const rows = await db.prepare("SELECT code FROM users WHERE role = 'student'").all();
  let maxNum = 0;
  for (const r of rows.results || []) {
    const m = String(r.code || '').match(/^HS(\d+)$/i);
    if (m) maxNum = Math.max(maxNum, parseInt(m[1], 10));
  }

  const stmts = [];
  const created = [];
  for (const item of items) {
    const cleanName = String(item.fullName || '').trim().slice(0, 120);
    if (!cleanName) continue;
    const itemPw = String(item.password || '').trim();
    if (itemPw && itemPw.length < 6) {
      return jsonRes(c, { ok: false, error: `Mật khẩu của "${cleanName}" tối thiểu 6 ký tự.` }, 400);
    }
    maxNum++;
    const code = `HS${String(maxNum).padStart(3, '0')}`;
    const userId = makeId('STU');
    const plainPassword = itemPw || defPw || generateRandomPassword(10);
    const { salt, hash } = await pbkdf2Hash(plainPassword);
    const exp = String(item.expiresAt || defaultExpiresAt || '').trim() || null;

    stmts.push(
      db
        .prepare("INSERT INTO users (id, code, full_name, role, secret_hash, secret_salt, status, expires_at, single_session, note) VALUES (?, ?, ?, 'student', ?, ?, 'active', ?, ?, ?)")
        .bind(userId, code, cleanName, hash, salt, exp, singleSession === false ? 0 : 1, String(item.note || '').slice(0, 200))
    );
    for (const cid of Array.isArray(courseIds) ? courseIds : []) {
      stmts.push(db.prepare("INSERT OR IGNORE INTO enrollments (id, user_id, course_id, status) VALUES (?, ?, ?, 'active')").bind(makeId('ENR'), userId, String(cid)));
    }
    created.push({ id: userId, code, full_name: cleanName, expires_at: exp || '', oneTimeSecret: plainPassword });
  }
  if (stmts.length > 0) await db.batch(stmts);
  await audit(db, sub, 'admin', 'BULK_CREATE_STUDENTS', null, 'OK', `Count=${created.length}`);
  return jsonRes(c, { ok: true, created });
});

app.post('/api/admin/students/update', async (c) => {
  const db = c.env.DB;
  const sub = c.get('adminSub');
  const { userId, fullName, expiresAt, note, status, singleSession, courseIds, gradeLevel, syncCourseForGrade } = await c.req.json();
  if (!userId) return jsonRes(c, { ok: false, error: 'Thiếu userId.' }, 400);

  const cur = await db.prepare('SELECT * FROM users WHERE id = ?').bind(String(userId)).first();
  if (!cur) return jsonRes(c, { ok: false, error: 'Không tìm thấy học sinh.' }, 404);

  const nextStatus = ['active', 'locked', 'deleted'].includes(status) ? status : cur.status;
  let nextGrade = Number(cur.grade_level || 0);
  if (gradeLevel !== undefined && [0, 6, 7, 8, 9].includes(Number(gradeLevel))) {
    nextGrade = Number(gradeLevel);
  } else if (Array.isArray(courseIds) && courseIds.length > 0) {
    for (const cid of courseIds) {
      const m = String(cid).match(/(?:_|Toan|Toán\s*)([6789])\b/i);
      if (m) {
        nextGrade = Number(m[1]);
        break;
      }
    }
  }

  const stmts = [
    db
      .prepare('UPDATE users SET full_name = ?, grade_level = ?, expires_at = ?, note = ?, status = ?, single_session = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?')
      .bind(
        fullName !== undefined ? String(fullName).trim().slice(0, 120) : cur.full_name,
        nextGrade,
        expiresAt !== undefined ? (expiresAt || null) : cur.expires_at,
        note !== undefined ? String(note).slice(0, 200) : cur.note,
        nextStatus,
        singleSession !== undefined ? (singleSession ? 1 : 0) : cur.single_session,
        cur.id
      ),
  ];
  if (nextStatus === 'locked' || nextStatus === 'deleted') {
    stmts.push(db.prepare("UPDATE sessions SET revoked_at = ? WHERE user_id = ? AND role = 'student' AND revoked_at IS NULL").bind(Math.floor(Date.now() / 1000), cur.id));
  }
  if (syncCourseForGrade && [6, 7, 8, 9].includes(nextGrade)) {
    const matchedCourse = await db
      .prepare("SELECT id FROM courses WHERE id LIKE '%_' || ? OR title LIKE '%Toán ' || ? || '%' ORDER BY sort_order ASC LIMIT 1")
      .bind(String(nextGrade), String(nextGrade))
      .first();
    if (matchedCourse?.id) {
      stmts.push(db.prepare('DELETE FROM enrollments WHERE user_id = ?').bind(cur.id));
      stmts.push(
        db
          .prepare("INSERT OR IGNORE INTO enrollments (id, user_id, course_id, status) VALUES (?, ?, ?, 'active')")
          .bind(makeId('ENR'), cur.id, String(matchedCourse.id))
      );
    }
  } else if (Array.isArray(courseIds)) {
    stmts.push(db.prepare('DELETE FROM enrollments WHERE user_id = ?').bind(cur.id));
    for (const cid of courseIds) {
      stmts.push(db.prepare("INSERT OR IGNORE INTO enrollments (id, user_id, course_id, status) VALUES (?, ?, ?, 'active')").bind(makeId('ENR'), cur.id, String(cid)));
    }
  }
  await db.batch(stmts);
  await audit(db, sub, 'admin', 'UPDATE_STUDENT', cur.id, 'OK', `${nextStatus}|G${nextGrade}`);
  return jsonRes(c, { ok: true, gradeLevel: nextGrade });
});

app.post('/api/admin/students/reset-secret', async (c) => {
  const db = c.env.DB;
  const sub = c.get('adminSub');
  const { userId, password } = await c.req.json();
  const customPw = String(password || '').trim();
  if (customPw && customPw.length < 6) return jsonRes(c, { ok: false, error: 'Mật khẩu mới tối thiểu 6 ký tự.' }, 400);

  const cur = await db.prepare('SELECT id, code, full_name, expires_at FROM users WHERE id = ?').bind(String(userId)).first();
  if (!cur) return jsonRes(c, { ok: false, error: 'Không tìm thấy học sinh.' }, 404);

  const plainPassword = customPw || generateRandomPassword(10);
  const { salt, hash } = await pbkdf2Hash(plainPassword);
  const nowSec = Math.floor(Date.now() / 1000);
  await db.batch([
    db.prepare('UPDATE users SET secret_hash = ?, secret_salt = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?').bind(hash, salt, cur.id),
    db.prepare("UPDATE sessions SET revoked_at = ? WHERE user_id = ? AND role = 'student' AND revoked_at IS NULL").bind(nowSec, cur.id),
  ]);
  await audit(db, sub, 'admin', 'RESET_STUDENT_SECRET', cur.id);
  return jsonRes(c, { ok: true, student: { id: cur.id, code: cur.code, full_name: cur.full_name, expires_at: cur.expires_at || '', oneTimeSecret: plainPassword } });
});

app.post('/api/admin/students/revoke-sessions', async (c) => {
  const db = c.env.DB;
  const sub = c.get('adminSub');
  const { userId } = await c.req.json();
  await db.prepare("UPDATE sessions SET revoked_at = ? WHERE user_id = ? AND role = 'student' AND revoked_at IS NULL").bind(Math.floor(Date.now() / 1000), String(userId)).run();
  await audit(db, sub, 'admin', 'REVOKE_STUDENT_SESSIONS', String(userId));
  return jsonRes(c, { ok: true });
});

app.post('/api/admin/students/delete', async (c) => {
  const db = c.env.DB;
  const sub = c.get('adminSub');
  const { userId, confirmed } = await c.req.json();
  const uid = String(userId || '').trim();
  if (!uid || !confirmed) {
    return jsonRes(c, { ok: false, error: 'Thiếu xác nhận xóa học sinh.' }, 400);
  }
  const target = await db.prepare("SELECT id, code, full_name FROM users WHERE id = ? AND role = 'student'").bind(uid).first();
  if (!target) {
    return jsonRes(c, { ok: false, error: 'Không tìm thấy học sinh cần xóa.' }, 404);
  }
  await db.batch([
    db.prepare('DELETE FROM sessions WHERE user_id = ?').bind(uid),
    db.prepare('DELETE FROM enrollments WHERE user_id = ?').bind(uid),
    db.prepare('DELETE FROM video_progress WHERE user_id = ?').bind(uid),
    db.prepare('DELETE FROM video_likes WHERE user_id = ?').bind(uid),
    db.prepare('DELETE FROM video_comments WHERE user_id = ?').bind(uid),
    db.prepare('DELETE FROM student_questions WHERE user_id = ?').bind(uid),
    db.prepare('DELETE FROM chapter_arena_attempts WHERE user_id = ?').bind(uid),
    db.prepare('DELETE FROM student_flashcard_scores WHERE user_id = ?').bind(uid),
    db.prepare('DELETE FROM game_stage_attempts WHERE user_id = ?').bind(uid),
    db.prepare('DELETE FROM game_campaign_progress WHERE user_id = ?').bind(uid),
    db.prepare('DELETE FROM game_ranked_attempts WHERE user_id = ?').bind(uid),
    db.prepare('DELETE FROM game_reward_redemptions WHERE user_id = ?').bind(uid),
    db.prepare('DELETE FROM game_student_wallet WHERE user_id = ?').bind(uid),
    db.prepare('DELETE FROM forum_comment_likes WHERE user_id = ?').bind(uid),
    db.prepare('DELETE FROM forum_comments WHERE author_id = ?').bind(uid),
    db.prepare('DELETE FROM forum_likes WHERE user_id = ?').bind(uid),
    db.prepare('DELETE FROM forum_posts WHERE author_id = ?').bind(uid),
    db.prepare("DELETE FROM users WHERE id = ? AND role = 'student'").bind(uid),
  ]);
  await audit(db, sub, 'admin', 'DELETE_STUDENT', `${target.code}:${target.full_name}`);
  return jsonRes(c, { ok: true, deletedId: uid });
});

app.post('/api/admin/students/:id/unlock-gender', async (c) => {
  const db = c.env.DB;
  const sub = c.get('adminSub');
  const studentId = String(c.req.param('id') || '').trim();
  if (!studentId) {
    return jsonRes(c, { ok: false, error: 'Thiếu mã học sinh.' }, 400);
  }
  const target = await db.prepare("SELECT id, code, full_name FROM users WHERE id = ? AND role = 'student'").bind(studentId).first();
  if (!target) {
    return jsonRes(c, { ok: false, error: 'Không tìm thấy học sinh.' }, 404);
  }
  await db
    .prepare(
      `INSERT INTO student_wardrobe (student_id, gender_locked, updated_at)
       VALUES (?, 0, datetime('now'))
       ON CONFLICT(student_id) DO UPDATE SET
         gender_locked = 0,
         updated_at = datetime('now')`
    )
    .bind(studentId)
    .run();
  await audit(db, sub, 'admin', 'UNLOCK_STUDENT_GENDER', `${target.code}:${target.full_name}`);
  return jsonRes(c, { ok: true, studentId, genderLocked: false });
});

// --- Backup & Restore ---
app.get('/api/admin/backup/export', async (c) => {
  const db = c.env.DB;
  const sub = c.get('adminSub');
  const [courses, chapters, lessons, topics, videos, users, enrollments] = await db.batch([
    db.prepare('SELECT * FROM courses'),
    db.prepare('SELECT * FROM chapters'),
    db.prepare('SELECT * FROM lessons'),
    db.prepare('SELECT * FROM topics'),
    db.prepare('SELECT * FROM videos'),
    db.prepare("SELECT id, code, full_name, role, secret_hash, secret_salt, status, expires_at, single_session, note, created_at FROM users WHERE role = 'student'"),
    db.prepare('SELECT * FROM enrollments'),
  ]);
  await audit(db, sub, 'admin', 'EXPORT_BACKUP', null);
  return jsonRes(c, {
    ok: true,
    exportedAt: new Date().toISOString(),
    data: {
      courses: courses.results || [],
      chapters: chapters.results || [],
      lessons: lessons.results || [],
      topics: topics.results || [],
      videos: videos.results || [],
      users: users.results || [],
      enrollments: enrollments.results || [],
    },
  });
});

app.post('/api/admin/backup/restore', async (c) => {
  const db = c.env.DB;
  const sub = c.get('adminSub');
  const { data, confirmed } = await c.req.json();
  if (confirmed !== true || !data) return jsonRes(c, { ok: false, error: 'Cần xác nhận trước khi khôi phục.' }, 400);

  const stmts = [
    db.prepare('DELETE FROM enrollments'),
    db.prepare("DELETE FROM users WHERE role = 'student'"),
    db.prepare('DELETE FROM videos'),
    db.prepare('DELETE FROM topics'),
    db.prepare('DELETE FROM lessons'),
    db.prepare('DELETE FROM chapters'),
    db.prepare('DELETE FROM courses'),
  ];
  for (const r of data.courses || []) stmts.push(db.prepare('INSERT INTO courses (id, title, sort_order, status, drive_folder_id) VALUES (?, ?, ?, ?, ?)').bind(r.id, r.title, r.sort_order ?? 0, r.status, r.drive_folder_id ?? null));
  for (const r of data.chapters || []) stmts.push(db.prepare('INSERT INTO chapters (id, course_id, title, sort_order, status, drive_folder_id) VALUES (?, ?, ?, ?, ?, ?)').bind(r.id, r.course_id, r.title, r.sort_order ?? 0, r.status, r.drive_folder_id ?? null));
  for (const r of data.lessons || []) stmts.push(db.prepare('INSERT INTO lessons (id, chapter_id, title, sort_order, status, drive_folder_id) VALUES (?, ?, ?, ?, ?, ?)').bind(r.id, r.chapter_id, r.title, r.sort_order ?? 0, r.status, r.drive_folder_id ?? null));
  for (const r of data.topics || []) stmts.push(db.prepare('INSERT INTO topics (id, lesson_id, title, sort_order, status, drive_folder_id) VALUES (?, ?, ?, ?, ?, ?)').bind(r.id, r.lesson_id, r.title, r.sort_order ?? 0, r.status, r.drive_folder_id ?? null));
  for (const r of data.videos || []) stmts.push(db.prepare('INSERT INTO videos (id, topic_id, title, drive_file_id, resource_key, duration_seconds, sort_order, status, share_verified_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)').bind(r.id, r.topic_id, r.title, r.drive_file_id, r.resource_key ?? null, r.duration_seconds ?? null, r.sort_order ?? 0, r.status, r.share_verified_at ?? null));
  for (const r of data.users || []) stmts.push(db.prepare("INSERT INTO users (id, code, full_name, role, secret_hash, secret_salt, status, expires_at, single_session, note) VALUES (?, ?, ?, 'student', ?, ?, ?, ?, ?, ?)").bind(r.id, r.code, r.full_name, r.secret_hash, r.secret_salt, r.status, r.expires_at ?? null, r.single_session ?? 1, r.note ?? ''));
  for (const r of data.enrollments || []) stmts.push(db.prepare('INSERT INTO enrollments (id, user_id, course_id, status, expires_at) VALUES (?, ?, ?, ?, ?)').bind(r.id, r.user_id, r.course_id, r.status ?? 'active', r.expires_at ?? null));

  await db.batch(stmts);
  await audit(db, sub, 'admin', 'RESTORE_BACKUP', null);
  return jsonRes(c, { ok: true });
});

// ================= VIOEDU-STYLE MATH GAME (/game) =================

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function romanChapterRank(title) {
  const m = String(title || '').match(/(?:Chương|Chặng)\s+([IVX]+|\d+)/i);
  if (!m) return 999;
  const tok = m[1].toUpperCase();
  if (/^\d+$/.test(tok)) return Number(tok);
  const romans = { I: 1, V: 5, X: 10, L: 50 };
  let sum = 0;
  for (let i = 0; i < tok.length; i++) {
    const cur = romans[tok[i]] || 0;
    const nxt = romans[tok[i + 1]] || 0;
    sum += cur < nxt ? -cur : cur;
  }
  return sum || 999;
}

function evaluateGameBadges(prevBadges, { attemptsCount, maxStars, maxCombo, bestBlitz, clearedMistake }) {
  const set = new Set(Array.isArray(prevBadges) ? prevBadges : []);
  if (attemptsCount >= 1) set.add('first_win');
  if (attemptsCount >= 5) set.add('scholar_5_stages');
  if (maxStars >= 3) set.add('perfect_3star');
  if (maxCombo >= 5) set.add('combo_5');
  if (bestBlitz >= 60) set.add('blitz_pro');
  if (clearedMistake) set.add('mistake_slayer');
  return Array.from(set);
}

function getVietnamYmd(offsetDays = 0) {
  const now = new Date(Date.now() + 7 * 3600 * 1000 + offsetDays * 86400 * 1000);
  return now.toISOString().slice(0, 10);
}

async function getStudentAllowedGameGrades(db, userId) {
  const res = await db
    .prepare(
      `SELECT e.course_id, e.expires_at, c.title
       FROM enrollments e
       JOIN courses c ON c.id = e.course_id
       WHERE e.user_id = ? AND e.status = 'active'`
    )
    .bind(userId)
    .all();
  const gradeSet = new Set();
  for (const row of res.results || []) {
    if (isExpiredDate(row.expires_at)) continue;
    const cid = String(row.course_id || '').toUpperCase();
    const ttl = String(row.title || '').toLowerCase();
    if (cid.includes('_6') || ttl.includes('toán 6') || ttl.includes('lớp 6')) gradeSet.add(6);
    if (cid.includes('_7') || ttl.includes('toán 7') || ttl.includes('lớp 7')) gradeSet.add(7);
    if (cid.includes('_8') || ttl.includes('toán 8') || ttl.includes('lớp 8')) gradeSet.add(8);
    if (cid.includes('_9') || cid.includes('ONTHI10') || ttl.includes('toán 9') || ttl.includes('lớp 9') || ttl.includes('vào 10')) {
      gradeSet.add(9);
    }
  }
  return Array.from(gradeSet).sort((a, b) => a - b);
}

function avoidConsecutiveSameCorrectOpt(list) {
  const arr = [...list];
  for (let i = 2; i < arr.length; i++) {
    const c0 = arr[i - 2]?.correct_opt;
    const c1 = arr[i - 1]?.correct_opt;
    const c2 = arr[i]?.correct_opt;
    if (c0 && c0 === c1 && c1 === c2) {
      for (let j = i + 1; j < arr.length; j++) {
        if (arr[j]?.correct_opt !== c1) {
          [arr[i], arr[j]] = [arr[j], arr[i]];
          break;
        }
      }
    }
  }
  return arr;
}

function normalizePatternFamily(patternKey) {
  const raw = String(patternKey || '').trim().toLowerCase();
  if (!raw) return '';
  const norm = raw
    .replace(/[_-](?:easy|medium|med|hard|[emh])?\d+$/i, '')
    .replace(/[_-]+$/, '');
  return norm || raw;
}

const CONTEXT_TAG_RULES = [
  ['chuyen_dong', /(?:ô\s*tô|xe\s*máy|xe\s*đạp|xe\s*tải|xe\s*khách|ca\s*nô|tàu\s*thủy|tàu\s*hỏa|vận\s*tốc|quãng\s*đường|xuôi\s*dòng|ngược\s*dòng|khởi\s*hành|chuyển\s*động)/i],
  ['mua_ban_phan_tram', /(?:giá\s*bán|giá\s*niêm\s*yết|giảm\s*giá|chiết\s*khấu|lãi\s*suất|gửi\s*tiết\s*kiệm|khuyến\s*mãi|thuế\s*vat|tiền\s*lãi|cửa\s*hàng|siêu\s*thị|mua\s*bán|tăng\s*giá|phần\s*trăm|\d+\s*%)/i],
  ['be_nuoc_nang_suat', /(?:vòi\s*nước|bể\s*nước|đầy\s*bể|năng\s*suất|làm\s*chung|làm\s*riêng|công\s*việc|đội\s*công\s*nhân|xưởng\s*may|xí\s*nghiệp|sản\s*xuất|tổ\s*sản\s*xuất)/i],
  ['xac_suat', /(?:xác\s*suất|xúc\s*xắc|đồng\s*xu|rút\s*thẻ|biến\s*cố|không\s*gian\s*mẫu|ngẫu\s*nhiên|bốc\s*thăm)/i],
  ['bieu_do', /(?:biểu\s*đồ|bảng\s*tần\s*số|tần\s*suất|thống\s*kê|số\s*trung\s*bình\s*cộng|trung\s*vị|mẫu\s*số\s*liệu)/i],
  ['hinh_khoi', /(?:hình\s*trụ|hình\s*nón|hình\s*cầu|hình\s*lập\s*phương|hình\s*hộp\s*chữ\s*nhật|hình\s*lăng\s*trụ|hình\s*chóp|thể\s*tích|diện\s*tích\s*xung\s*quanh|diện\s*tích\s*toàn\s*phần)/i],
  ['thales', /(?:ta[\s-]*lét|tal[eé]t|thales|đường\s*trung\s*bình|đồng\s*dạng)/i],
  ['pythagore', /(?:pythagore|py[\s-]*ta[\s-]*go|pitago)/i],
  ['luong_giac', /(?:tỉ\s*số\s*lượng\s*giác|lượng\s*giác|góc\s*nâng|góc\s*hạ|chiều\s*cao\s*tháp|bóng\s*cây|\\(?:sin|cos|tan|cot)\b|\b(?:sin|cos|tan|cot)\s*[\(\s\dA-Z])/i],
  ['hinh_thang', /(?:hình\s*thang)/i],
  ['hinh_thoi', /(?:hình\s*thoi)/i],
  ['duong_tron', /(?:đường\s*tròn|tiếp\s*tuyến|dây\s*cung|góc\s*nội\s*tiếp|cung\s*tròn|hình\s*quạt|bán\s*kính)/i],
  ['tam_giac', /(?:tam\s*giác|\\triangle)/i],
  ['viete_parabol', /(?:vi[\s-]*ét|vi[eè]te?|parabol|phương\s*trình\s*bậc\s*hai|biệt\s*thức|\bdelta\b|\\Delta|y\s*=\s*-?\d*\s*x\^2)/i],
  ['he_pt', /(?:hệ\s*phương\s*trình|hai\s*ẩn|\\begin\{cases\})/i],
  ['can_thuc', /(?:căn\s*bậc\s*hai|căn\s*bậc\s*ba|căn\s*thức|trục\s*căn|\\sqrt)/i],
];

function inferContextTag(stem) {
  const text = String(stem || '').trim();
  if (!text) return '';
  for (const [tag, rx] of CONTEXT_TAG_RULES) {
    if (rx.test(text)) return tag;
  }
  return '';
}

function selectTieredQuestions(rawQs, tier, count, excludeIdSet = new Set(), excludePatternSet = new Set()) {
  const normalizedExcludePatterns = new Set();
  if (excludePatternSet) {
    for (const p of excludePatternSet) {
      const s = String(p || '').trim().toLowerCase();
      if (s) normalizedExcludePatterns.add(s);
    }
  }

  const annotated = rawQs.map((q) => ({
    q,
    qid: String(q.id),
    family: normalizePatternFamily(q.pattern_key),
    ctx: inferContextTag(q.stem),
  }));

  const easy = shuffleArray(annotated.filter((x) => x.q.difficulty === 'easy'));
  const med = shuffleArray(annotated.filter((x) => x.q.difficulty === 'medium'));
  const hard = shuffleArray(annotated.filter((x) => x.q.difficulty === 'hard'));
  const other = shuffleArray(annotated.filter((x) => !['easy', 'medium', 'hard'].includes(x.q.difficulty)));

  const picked = [];
  const usedIds = new Set();
  const usedFamilies = new Set();
  const usedContexts = new Set();

  const rankCandidate = (item) => {
    const isUnseenId = !excludeIdSet || !excludeIdSet.has(item.qid);
    const isUnusedFamily = !item.family || !usedFamilies.has(item.family);
    const isUnusedContext = !item.ctx || !usedContexts.has(item.ctx);
    if (isUnseenId) {
      const isUnseenPattern = !item.family || !normalizedExcludePatterns.has(item.family);
      if (isUnseenPattern && isUnusedFamily && isUnusedContext) return 0; // Tier A
      if (isUnusedFamily && isUnusedContext) return 1; // Tier B
      if (isUnusedFamily) return 2; // Tier C
      return 3; // Tier D
    }
    if (isUnusedFamily) return 4; // Tier E1: seen IDs with unused family first
    return 5; // Tier E2: any remaining seen IDs
  };

  const takeFrom = (pool, limit) => {
    let taken = 0;
    while (taken < limit && picked.length < count) {
      let best = null;
      let bestRank = Infinity;
      for (const item of pool) {
        if (usedIds.has(item.qid)) continue;
        const r = rankCandidate(item);
        if (r < bestRank) {
          best = item;
          bestRank = r;
          if (bestRank === 0) break;
        }
      }
      if (!best) break;
      picked.push(best.q);
      usedIds.add(best.qid);
      if (best.family) usedFamilies.add(best.family);
      if (best.ctx) usedContexts.add(best.ctx);
      taken++;
    }
  };

  if (tier === 1) {
    // Cấp 1 Tân Binh: 80% easy + 20% medium (fallback hard ONLY if both easy & medium exhausted)
    const easyTarget = Math.round(count * 0.8);
    const medTarget = count - easyTarget;
    takeFrom(easy, easyTarget);
    takeFrom(med, medTarget);
    takeFrom(easy, count - picked.length);
    takeFrom(med, count - picked.length);
    takeFrom(hard, count - picked.length);
    takeFrom(other, count - picked.length);
  } else if (tier === 2) {
    // Cấp 2 Cao Thủ: 75% medium + 25% hard (fallback easy ONLY if both medium & hard exhausted)
    const medTarget = Math.round(count * 0.75);
    const hardTarget = count - medTarget;
    takeFrom(med, medTarget);
    takeFrom(hard, hardTarget);
    takeFrom(med, count - picked.length);
    takeFrom(hard, count - picked.length);
    takeFrom(easy, count - picked.length);
    takeFrom(other, count - picked.length);
  } else {
    // Cấp 3 Huyền Thoại: 80% hard + 20% medium (fallback easy ONLY if both hard & medium exhausted)
    const hardTarget = Math.round(count * 0.8);
    const medTarget = count - hardTarget;
    takeFrom(hard, hardTarget);
    takeFrom(med, medTarget);
    takeFrom(hard, count - picked.length);
    takeFrom(med, count - picked.length);
    takeFrom(easy, count - picked.length);
    takeFrom(other, count - picked.length);
  }
  const rankDiff = (d) => (d === 'easy' ? 1 : d === 'hard' ? 3 : 2);
  picked.sort((a, b) => rankDiff(a.difficulty) - rankDiff(b.difficulty));
  return avoidConsecutiveSameCorrectOpt(picked);
}

app.get('/api/game/hub', async (c) => {
  const auth = await requireStudentSession(c);
  if (auth.errorRes) return auth.errorRes;
  const db = c.env.DB;
  const lbGrade = Number(c.req.query('lbGrade') || 0);
  const todayYmd = getVietnamYmd(0);

  // Ensure student wallet exists
  await db
    .prepare('INSERT OR IGNORE INTO game_student_wallet (user_id) VALUES (?)')
    .bind(auth.user.id)
    .run();

  const lbStmt = lbGrade >= 6 && lbGrade <= 10
    ? db
        .prepare(
          `SELECT u.id AS user_id, u.code, u.full_name,
                  (SELECT c.title FROM enrollments e2 JOIN courses c ON c.id = e2.course_id WHERE e2.user_id = u.id AND e2.status = 'active' ORDER BY e2.created_at DESC LIMIT 1) AS class_label,
                  COALESCE(w.ranked_score, 0) AS ranked_score,
                  COALESCE(w.total_xp, 0) AS total_xp,
                  COALESCE(w.diamonds, 0) AS diamonds,
                  COALESCE(w.avatar_frame, 'default') AS avatar_frame,
                  COALESCE(w.best_blitz_score, 0) AS best_blitz_score,
                  COALESCE(w.best_tower_floor, 0) AS best_tower_floor,
                  COALESCE(w.bosses_defeated, 0) AS bosses_defeated,
                  COALESCE(w.vip_title, '') AS vip_title,
                  COALESCE(w.active_pet, '') AS active_pet,
                  COALESCE(w.active_banner, 'default') AS active_banner,
                  COALESCE(w.chapter_medals, 0) AS chapter_medals,
                  sw.gender AS sw_gender,
                  sw.outfit_id AS sw_outfit_id,
                  sw.wing_id AS sw_wing_id,
                  sw.pet_id AS sw_pet_id,
                  sw.supercar_id AS sw_supercar_id,
                  sw.aura_id AS sw_aura_id,
                  COUNT(a.id) AS chapters_done,
                  COALESCE(SUM(a.stars), 0) AS total_stars
           FROM users u
           LEFT JOIN game_student_wallet w ON w.user_id = u.id
           LEFT JOIN student_wardrobe sw ON sw.student_id = u.id
           LEFT JOIN game_stage_attempts a ON a.user_id = u.id AND a.grade = ?
           WHERE u.role = 'student' AND u.status = 'active'
             AND EXISTS (
               SELECT 1 FROM enrollments en
               JOIN courses cr ON cr.id = en.course_id
               WHERE en.user_id = u.id AND en.status = 'active'
                 AND (cr.id LIKE '%_' || ? OR cr.title LIKE '%Toán ' || ? || '%')
             )
           GROUP BY u.id
           ORDER BY COALESCE(w.ranked_score, 0) DESC, w.total_xp DESC, COALESCE(SUM(a.xp_earned), 0) DESC, total_stars DESC, chapters_done DESC, u.code ASC
           LIMIT 100`
        )
        .bind(lbGrade, String(lbGrade), String(lbGrade))
    : db.prepare(
        `SELECT u.id AS user_id, u.code, u.full_name,
                (SELECT c.title FROM enrollments e2 JOIN courses c ON c.id = e2.course_id WHERE e2.user_id = u.id AND e2.status = 'active' ORDER BY e2.created_at DESC LIMIT 1) AS class_label,
                COALESCE(w.ranked_score, 0) AS ranked_score,
                COALESCE(w.total_xp, 0) AS total_xp,
                COALESCE(w.diamonds, 0) AS diamonds,
                COALESCE(w.avatar_frame, 'default') AS avatar_frame,
                COALESCE(w.best_blitz_score, 0) AS best_blitz_score,
                COALESCE(w.best_tower_floor, 0) AS best_tower_floor,
                COALESCE(w.bosses_defeated, 0) AS bosses_defeated,
                COALESCE(w.vip_title, '') AS vip_title,
                COALESCE(w.active_pet, '') AS active_pet,
                COALESCE(w.active_banner, 'default') AS active_banner,
                COALESCE(w.chapter_medals, 0) AS chapter_medals,
                sw.gender AS sw_gender,
                sw.outfit_id AS sw_outfit_id,
                sw.wing_id AS sw_wing_id,
                sw.pet_id AS sw_pet_id,
                sw.supercar_id AS sw_supercar_id,
                sw.aura_id AS sw_aura_id,
                COUNT(a.id) AS chapters_done,
                COALESCE(SUM(a.stars), 0) AS total_stars
         FROM users u
         LEFT JOIN game_student_wallet w ON w.user_id = u.id
         LEFT JOIN student_wardrobe sw ON sw.student_id = u.id
         LEFT JOIN game_stage_attempts a ON a.user_id = u.id
         WHERE u.role = 'student' AND u.status = 'active'
         GROUP BY u.id
         ORDER BY COALESCE(w.ranked_score, 0) DESC, w.total_xp DESC, total_stars DESC, chapters_done DESC, w.updated_at ASC, u.code ASC
         LIMIT 100`
      );

  const [walletRow, stagesRes, myAttemptsRes, lbRes, campRes, redRes, allRedemptionsRes, rankedAttRes] = await db.batch([
    db.prepare('SELECT user_id, total_xp, diamonds, COALESCE(ranked_score, 0) AS ranked_score, avatar_frame, unlocked_frames, wrong_q_ids, best_blitz_score, best_combo, unlocked_badges, best_tower_floor, bosses_defeated, daily_streak, last_play_date, daily_claimed_json, vip_title, unlocked_titles, active_pet, unlocked_pets, active_banner, unlocked_banners, chapter_medals, checkin_streak, last_checkin_date FROM game_student_wallet WHERE user_id = ?').bind(auth.user.id),
    db.prepare(
      `SELECT grade, chapter_id, chapter_title,
              COUNT(*) AS total_questions,
              SUM(CASE WHEN question_type = 'theory' THEN 1 ELSE 0 END) AS theory_count,
              SUM(CASE WHEN question_type = 'practice' THEN 1 ELSE 0 END) AS practice_count
       FROM game_questions
       WHERE status = 'published'
       GROUP BY grade, chapter_id, chapter_title
       ORDER BY grade ASC, chapter_id ASC`
    ),
    db
      .prepare('SELECT chapter_id, grade, score, stars, correct_count, total_count, time_ms, xp_earned, diamonds_earned, join_order, created_at FROM game_stage_attempts WHERE user_id = ?')
      .bind(auth.user.id),
    lbStmt,
    db
      .prepare('SELECT chapter_id, grade, stage1_done, stage2_done, stage3_done, stage4_done, medal_earned, tier_unlocked, crown_earned, secret_quests_done FROM game_campaign_progress WHERE user_id = ?')
      .bind(auth.user.id),
    db
      .prepare('SELECT id, reward_id, reward_name, cost_diamonds, voucher_code, status, created_at FROM game_reward_redemptions WHERE user_id = ? ORDER BY created_at DESC LIMIT 20')
      .bind(auth.user.id),
    db.prepare('SELECT user_id, reward_id FROM game_reward_redemptions'),
    db
      .prepare('SELECT chapter_id, stage_num, tier, ranked_points, passed FROM game_ranked_attempts WHERE user_id = ?')
      .bind(auth.user.id),
  ]);

  const w = (walletRow.results || [])[0] || {
    user_id: auth.user.id,
    total_xp: 0,
    diamonds: 0,
    avatar_frame: 'default',
    unlocked_frames: '["default"]',
    wrong_q_ids: '[]',
    best_blitz_score: 0,
    best_combo: 0,
    unlocked_badges: '[]',
  };
  let unlocked = ['default'];
  let wrongIds = [];
  let badges = [];
  let dailyClaimedMap = {};
  try {
    unlocked = JSON.parse(w.unlocked_frames || '["default"]');
  } catch {}
  try {
    wrongIds = JSON.parse(w.wrong_q_ids || '[]');
  } catch {}
  try {
    badges = JSON.parse(w.unlocked_badges || '[]');
  } catch {}
  try {
    dailyClaimedMap = JSON.parse(w.daily_claimed_json || '{}');
  } catch {}
  let unlockedTitles = [];
  try {
    unlockedTitles = JSON.parse(w.unlocked_titles || '[]');
  } catch {}
  let unlockedPets = [];
  try {
    unlockedPets = JSON.parse(w.unlocked_pets || '[]');
  } catch {}
  let unlockedBanners = ['default'];
  try {
    unlockedBanners = JSON.parse(w.unlocked_banners || '["default"]');
  } catch {}
  const dailyClaimedToday = Array.isArray(dailyClaimedMap[todayYmd]) ? dailyClaimedMap[todayYmd] : [];

  const allowedGrades = await getStudentAllowedGameGrades(db, auth.user.id);
  const allowedGradeSet = new Set(allowedGrades);

  const stages = (stagesRes.results || [])
    .filter((s) => allowedGradeSet.has(Number(s.grade)))
    .slice()
    .sort((a, b) => {
      if (Number(a.grade) !== Number(b.grade)) return Number(a.grade) - Number(b.grade);
      const ra = romanChapterRank(a.chapter_title);
      const rb = romanChapterRank(b.chapter_title);
      if (ra !== rb) return ra - rb;
      return String(a.chapter_title).localeCompare(String(b.chapter_title), 'vi');
    });
  const grades = Array.from(new Set(stages.map((s) => Number(s.grade)))).sort((a, b) => a - b);

  const artifactsByUser = {};
  for (const ar of allRedemptionsRes?.results || []) {
    if (!artifactsByUser[ar.user_id]) artifactsByUser[ar.user_id] = [];
    if (!artifactsByUser[ar.user_id].includes(ar.reward_id)) artifactsByUser[ar.user_id].push(ar.reward_id);
  }
  const weekNum = Math.floor(Date.now() / (7 * 24 * 3600 * 1000));
  const weeklyStage = stages.length > 0 ? stages[weekNum % stages.length] : null;

  return jsonRes(c, {
    ok: true,
    todayYmd,
    weeklyChapterId: weeklyStage?.chapter_id || '',
    weeklyChapterTitle: weeklyStage?.chapter_title || '',
    weeklyGrade: weeklyStage?.grade || 9,
    student: { id: auth.user.id, code: auth.user.code, full_name: auth.user.full_name },
    wallet: {
      user_id: w.user_id,
      total_xp: Number(w.total_xp || 0),
      diamonds: Number(w.diamonds || 0),
      ranked_score: Number(w.ranked_score || 0),
      avatar_frame: w.avatar_frame || 'default',
      unlocked_frames: Array.isArray(unlocked) ? unlocked : ['default'],
      vip_title: String(w.vip_title || ''),
      unlocked_titles: Array.isArray(unlockedTitles) ? unlockedTitles : [],
      active_pet: String(w.active_pet || ''),
      unlocked_pets: Array.isArray(unlockedPets) ? unlockedPets : [],
      active_banner: String(w.active_banner || 'default'),
      unlocked_banners: Array.isArray(unlockedBanners) ? unlockedBanners : ['default'],
      level: Math.min(100, Math.floor(Number(w.total_xp || 0) / 300) + 1),
      chapter_medals: Number(w.chapter_medals || 0),
      wrong_count: Array.isArray(wrongIds) ? wrongIds.length : 0,
      best_blitz_score: Number(w.best_blitz_score || 0),
      best_combo: Number(w.best_combo || 0),
      best_tower_floor: Number(w.best_tower_floor || 0),
      bosses_defeated: Number(w.bosses_defeated || 0),
      daily_streak: Number(w.daily_streak || 0),
      last_play_date: String(w.last_play_date || ''),
      daily_claimed_today: dailyClaimedToday,
      unlocked_badges: Array.isArray(badges) ? badges : [],
      checkin_streak: Number(w.checkin_streak || 0),
      last_checkin_date: String(w.last_checkin_date || ''),
      checked_in_today: String(w.last_checkin_date || '') === todayYmd,
    },
    grades,
    stages,
    myAttempts: myAttemptsRes.results || [],
    campaignProgress: campRes.results || [],
    rankedAttempts: (rankedAttRes?.results || []).map((r) => ({
      chapter_id: r.chapter_id,
      stage_num: Number(r.stage_num || 0),
      tier: Number(r.tier || 1),
      ranked_points: Number(r.ranked_points || 0),
      passed: Number(r.passed || 0),
    })),
    redemptions: redRes.results || [],
    leaderboard: (lbRes.results || []).map((r, i) => ({
      rank: i + 1,
      user_id: r.user_id,
      code: r.code,
      full_name: r.full_name,
      class_label: String(r.class_label || ''),
      ranked_score: Number(r.ranked_score || 0),
      total_xp: Number(r.total_xp || 0),
      diamonds: Number(r.diamonds || 0),
      avatar_frame: r.avatar_frame || 'default',
      vip_title: String(r.vip_title || ''),
      active_pet: String(r.active_pet || ''),
      active_banner: String(r.active_banner || 'default'),
      owned_artifacts: artifactsByUser[r.user_id] || [],
      chapter_medals: Number(r.chapter_medals || 0),
      best_blitz_score: Number(r.best_blitz_score || 0),
      best_tower_floor: Number(r.best_tower_floor || 0),
      bosses_defeated: Number(r.bosses_defeated || 0),
      chapters_done: Number(r.chapters_done || 0),
      total_stars: Number(r.total_stars || 0),
      wardrobe: {
        gender: r.sw_gender === 'girl' ? 'girl' : 'boy',
        outfitId: String(r.sw_outfit_id || (r.sw_gender === 'girl' ? 'outfit_girl_uniform' : 'outfit_boy_uniform')),
        wingId: String(r.sw_wing_id || 'wing_none'),
        petId: String(r.sw_pet_id || 'pet_slime_math'),
        supercarId: String(r.sw_supercar_id || 'car_none'),
        auraId: String(r.sw_aura_id || 'aura_none'),
      },
      isMe: r.user_id === auth.user.id,
    })),
  });
});

// Public School & Grade Leaderboard (v178.0 — Home Page + Game Arena 5-Mode Filter)
app.get('/api/leaderboard/public', async (c) => {
  const db = c.env.DB;
  if (!db) return jsonRes(c, { ok: false, error: 'DB unavailable' }, 503);
  const grade = Number(c.req.query('grade') || 0);
  const stmt =
    grade >= 6 && grade <= 10
      ? db
          .prepare(
            `SELECT u.id AS user_id, u.code, u.full_name,
                    (SELECT c.title FROM enrollments e2 JOIN courses c ON c.id = e2.course_id WHERE e2.user_id = u.id AND e2.status = 'active' ORDER BY e2.created_at DESC LIMIT 1) AS class_label,
                    COALESCE(w.ranked_score, 0) AS ranked_score,
                    COALESCE(w.total_xp, 0) AS total_xp,
                    COALESCE(w.diamonds, 0) AS diamonds,
                    COALESCE(w.vip_title, '') AS vip_title,
                    sw.gender AS sw_gender,
                    sw.outfit_id AS sw_outfit_id,
                    sw.wing_id AS sw_wing_id,
                    sw.pet_id AS sw_pet_id,
                    sw.supercar_id AS sw_supercar_id,
                    sw.aura_id AS sw_aura_id,
                    COUNT(a.id) AS chapters_done,
                    COALESCE(SUM(a.stars), 0) AS total_stars
             FROM users u
             LEFT JOIN game_student_wallet w ON w.user_id = u.id
             LEFT JOIN student_wardrobe sw ON sw.student_id = u.id
             LEFT JOIN game_stage_attempts a ON a.user_id = u.id AND a.grade = ?
             WHERE u.role = 'student' AND u.status = 'active'
               AND EXISTS (
                 SELECT 1 FROM enrollments en
                 JOIN courses cr ON cr.id = en.course_id
                 WHERE en.user_id = u.id AND en.status = 'active'
                   AND (cr.id LIKE '%_' || ? OR cr.title LIKE '%Toán ' || ? || '%')
               )
             GROUP BY u.id
             ORDER BY COALESCE(w.ranked_score, 0) DESC, w.total_xp DESC, total_stars DESC, chapters_done DESC, u.code ASC
             LIMIT 30`
          )
          .bind(grade, String(grade), String(grade))
      : db.prepare(
          `SELECT u.id AS user_id, u.code, u.full_name,
                  (SELECT c.title FROM enrollments e2 JOIN courses c ON c.id = e2.course_id WHERE e2.user_id = u.id AND e2.status = 'active' ORDER BY e2.created_at DESC LIMIT 1) AS class_label,
                  COALESCE(w.ranked_score, 0) AS ranked_score,
                  COALESCE(w.total_xp, 0) AS total_xp,
                  COALESCE(w.diamonds, 0) AS diamonds,
                  COALESCE(w.vip_title, '') AS vip_title,
                  sw.gender AS sw_gender,
                  sw.outfit_id AS sw_outfit_id,
                  sw.wing_id AS sw_wing_id,
                  sw.pet_id AS sw_pet_id,
                  sw.supercar_id AS sw_supercar_id,
                  sw.aura_id AS sw_aura_id,
                  COUNT(a.id) AS chapters_done,
                  COALESCE(SUM(a.stars), 0) AS total_stars
           FROM users u
           LEFT JOIN game_student_wallet w ON w.user_id = u.id
           LEFT JOIN student_wardrobe sw ON sw.student_id = u.id
           LEFT JOIN game_stage_attempts a ON a.user_id = u.id
           WHERE u.role = 'student' AND u.status = 'active'
           GROUP BY u.id
           ORDER BY COALESCE(w.ranked_score, 0) DESC, w.total_xp DESC, total_stars DESC, chapters_done DESC, u.code ASC
           LIMIT 30`
        );

  const res = await stmt.all();
  return jsonRes(c, {
    ok: true,
    grade: grade >= 6 && grade <= 10 ? grade : 0,
    leaderboard: (res.results || []).map((r, i) => ({
      rank: i + 1,
      user_id: r.user_id,
      code: r.code,
      full_name: r.full_name,
      class_label: String(r.class_label || ''),
      ranked_score: Number(r.ranked_score || 0),
      total_xp: Number(r.total_xp || 0),
      diamonds: Number(r.diamonds || 0),
      total_stars: Number(r.total_stars || 0),
      chapters_done: Number(r.chapters_done || 0),
      vip_title: String(r.vip_title || ''),
      wardrobe: {
        gender: r.sw_gender === 'girl' ? 'girl' : 'boy',
        outfitId: String(r.sw_outfit_id || (r.sw_gender === 'girl' ? 'outfit_girl_uniform' : 'outfit_boy_uniform')),
        wingId: String(r.sw_wing_id || 'wing_none'),
        petId: String(r.sw_pet_id || 'pet_slime_math'),
        supercarId: String(r.sw_supercar_id || 'car_none'),
        auraId: String(r.sw_aura_id || 'aura_none'),
      },
    })),
  });
});

app.get('/api/game/round', async (c) => {
  const auth = await requireStudentSession(c);
  if (auth.errorRes) return auth.errorRes;
  const db = c.env.DB;
  const chapterId = String(c.req.query('chapterId') || '').trim();
  const mode = String(c.req.query('mode') || 'arena').trim();
  const gradeParam = Number(c.req.query('grade') || 0);
  const maxDefault = mode === 'blitz' || mode === 'tower' ? 25 : 12;
  const count = Math.min(25, Math.max(5, Number(c.req.query('count')) || (mode === 'blitz' || mode === 'tower' ? 25 : 12)));

  if (!chapterId && mode !== 'mistakes' && !(gradeParam >= 6 && gradeParam <= 10)) {
    return jsonRes(c, { ok: false, error: 'Thiếu mã Chương.' }, 400);
  }

  const allowedGrades = await getStudentAllowedGameGrades(db, auth.user.id);
  if (mode !== 'mistakes' && gradeParam >= 6 && gradeParam <= 10 && !allowedGrades.includes(gradeParam)) {
    return jsonRes(c, { ok: false, error: 'Em chỉ được làm bài tập thuộc khối lớp giáo viên đã phân quyền!' }, 403);
  }

  const walletRow = await db
    .prepare('SELECT recent_q_ids, wrong_q_ids FROM game_student_wallet WHERE user_id = ?')
    .bind(auth.user.id)
    .first();

  let recentSet = new Set();
  let wrongIds = [];
  try {
    recentSet = new Set(JSON.parse(walletRow?.recent_q_ids || '[]'));
  } catch {}
  try {
    wrongIds = JSON.parse(walletRow?.wrong_q_ids || '[]');
  } catch {}

  if (mode === 'mistakes') {
    if (!Array.isArray(wrongIds) || wrongIds.length === 0) {
      return jsonRes(c, { ok: false, error: 'Tuyệt vời! Kho câu cần ôn của em đang trống.' }, 404);
    }
    const cleanIds = wrongIds.slice(0, 20).map((x) => String(x));
    const ph = cleanIds.map(() => '?').join(',');
    const mRes = await db
      .prepare(
        `SELECT id, grade, chapter_id, chapter_title, question_type, difficulty, stem, opt_a, opt_b, opt_c, opt_d, image_url
         FROM game_questions WHERE id IN (${ph}) AND status = 'published'`
      )
      .bind(...cleanIds)
      .all();
    const qs = shuffleArray(mRes.results || []).slice(0, maxDefault);
    if (qs.length === 0) return jsonRes(c, { ok: false, error: 'Không còn câu cần ôn nào.' }, 404);
    return jsonRes(c, { ok: true, questions: qs, existingAttempt: null });
  }

  let poolQuery =
    "SELECT id, grade, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, image_url FROM game_questions WHERE status = 'published'";
  const binds = [];
  if (chapterId && chapterId !== 'ALL') {
    poolQuery += ' AND chapter_id = ?';
    binds.push(chapterId);
  } else if (gradeParam >= 6 && gradeParam <= 10) {
    poolQuery += ' AND grade = ?';
    binds.push(gradeParam);
  }
  if (mode === 'theory') {
    poolQuery += " AND question_type = 'theory'";
  }

  const [poolRes, attemptRes] = await Promise.all([
    db.prepare(poolQuery).bind(...binds).all(),
    chapterId && chapterId !== 'ALL'
      ? db
          .prepare('SELECT id, score, stars, xp_earned, join_order FROM game_stage_attempts WHERE user_id = ? AND chapter_id = ?')
          .bind(auth.user.id, chapterId)
          .first()
      : Promise.resolve(null),
  ]);

  const pool = poolRes.results || [];
  if (pool.length === 0) return jsonRes(c, { ok: false, error: 'Chặng hoặc chế độ này chưa có câu hỏi phù hợp.' }, 404);
  if (chapterId && chapterId !== 'ALL' && !allowedGrades.includes(Number(pool[0].grade))) {
    return jsonRes(c, { ok: false, error: 'Em chỉ được làm bài tập thuộc khối lớp giáo viên đã phân quyền!' }, 403);
  }

  const unseen = shuffleArray(pool.filter((q) => !recentSet.has(q.id)));
  const seen = shuffleArray(pool.filter((q) => recentSet.has(q.id)));
  const orderedCandidates = [...unseen, ...seen];

  const picked = [];
  const usedPatterns = new Set();

  if (mode !== 'theory') {
    for (const q of orderedCandidates) {
      if (picked.length >= 3) break;
      if (q.question_type === 'theory' && !usedPatterns.has(q.pattern_key)) {
        picked.push(q);
        usedPatterns.add(q.pattern_key);
      }
    }
  }
  for (const q of orderedCandidates) {
    if (picked.length >= count) break;
    if (!usedPatterns.has(q.pattern_key)) {
      picked.push(q);
      usedPatterns.add(q.pattern_key);
    }
  }
  // For Blitz across a whole grade or if fewer unique patterns exist, top up cleanly without exact id duplicates
  if (picked.length < count) {
    const pickedIds = new Set(picked.map((x) => x.id));
    for (const q of orderedCandidates) {
      if (picked.length >= count) break;
      if (!pickedIds.has(q.id)) {
        picked.push(q);
        pickedIds.add(q.id);
      }
    }
  }

  const finalQuestions = avoidConsecutiveSameCorrectOpt(shuffleArray(picked)).map(
    ({ pattern_key: _pk, correct_opt: _co, ...pub }) => pub
  );
  return jsonRes(c, {
    ok: true,
    timeLimitSec: 180,
    questions: finalQuestions,
    existingAttempt: attemptRes || null,
  });
});

app.post('/api/game/practice/check', async (c) => {
  const auth = await requireStudentSession(c);
  if (auth.errorRes) return auth.errorRes;
  const db = c.env.DB;
  const { questionId, picked, mode } = await c.req.json();
  if (!questionId || !['A', 'B', 'C', 'D'].includes(picked)) {
    return jsonRes(c, { ok: false, error: 'Dữ liệu kiểm tra không hợp lệ.' }, 400);
  }
  const q = await db
    .prepare('SELECT id, correct_opt, explanation FROM game_questions WHERE id = ?')
    .bind(String(questionId))
    .first();
  if (!q) return jsonRes(c, { ok: false, error: 'Không tìm thấy câu hỏi.' }, 404);
  const isCorrect = picked === q.correct_opt;

  // Sync wrong_q_ids vault immediately on instant-check practice/blitz/mistakes
  const wRow = await db.prepare('SELECT wrong_q_ids, unlocked_badges FROM game_student_wallet WHERE user_id = ?').bind(auth.user.id).first();
  let wrongIds = [];
  let badges = [];
  try { wrongIds = JSON.parse(wRow?.wrong_q_ids || '[]'); } catch {}
  try { badges = JSON.parse(wRow?.unlocked_badges || '[]'); } catch {}
  let nextWrong = Array.isArray(wrongIds) ? [...wrongIds] : [];
  let clearedMistake = false;
  if (isCorrect) {
    if (nextWrong.includes(q.id)) {
      nextWrong = nextWrong.filter((id) => id !== q.id);
      if (mode === 'mistakes') clearedMistake = true;
    }
  } else if (!nextWrong.includes(q.id)) {
    nextWrong = [q.id, ...nextWrong].slice(0, 40);
  }
  const nextBadges = clearedMistake && !badges.includes('mistake_slayer') ? [...badges, 'mistake_slayer'] : badges;
  await db
    .prepare('UPDATE game_student_wallet SET wrong_q_ids = ?, unlocked_badges = ?, updated_at = CURRENT_TIMESTAMP WHERE user_id = ?')
    .bind(JSON.stringify(nextWrong), JSON.stringify(nextBadges), auth.user.id)
    .run();

  return jsonRes(c, {
    ok: true,
    isCorrect,
    correct_opt: q.correct_opt,
    explanation: q.explanation || '',
    wrong_count: nextWrong.length,
  });
});

app.post('/api/game/lifeline', async (c) => {
  const auth = await requireStudentSession(c);
  if (auth.errorRes) return auth.errorRes;
  const db = c.env.DB;
  const { mode, action, questionId } = await c.req.json();
  if (mode === 'arena') {
    return jsonRes(c, { ok: false, error: 'Đấu trường Lần 1 khóa quyền trợ giúp để bảo đảm công bằng.' }, 400);
  }
  const LIFELINE_COSTS = {
    fifty_fifty: 15,
    freeze: 15,
    heal: 20,
    shield: 20,
    double_dmg: 25,
  };
  if (!Object.prototype.hasOwnProperty.call(LIFELINE_COSTS, action)) {
    return jsonRes(c, { ok: false, error: 'Quyền trợ giúp không hợp lệ.' }, 400);
  }
  const cost = LIFELINE_COSTS[action];

  const w = await db.prepare('SELECT diamonds FROM game_student_wallet WHERE user_id = ?').bind(auth.user.id).first();
  const curDiamonds = Number(w?.diamonds || 0);
  if (curDiamonds < cost) {
    return jsonRes(c, { ok: false, error: `Cần ${cost} Kim cương để dùng vật phẩm này (em đang có ${curDiamonds} 💎).` }, 400);
  }

  const upd = await db
    .prepare('UPDATE game_student_wallet SET diamonds = diamonds - ?, updated_at = CURRENT_TIMESTAMP WHERE user_id = ? AND diamonds >= ?')
    .bind(cost, auth.user.id, cost)
    .run();
  if (!upd.meta || upd.meta.changes === 0) {
    return jsonRes(c, { ok: false, error: 'Không đủ Kim cương.' }, 400);
  }

  if (action === 'freeze') {
    return jsonRes(c, { ok: true, action, addSeconds: 15, diamonds: curDiamonds - cost });
  }
  if (action === 'heal') {
    return jsonRes(c, { ok: true, action, addHearts: 1, diamonds: curDiamonds - cost });
  }
  if (action === 'shield') {
    return jsonRes(c, { ok: true, action, shieldCharges: 1, diamonds: curDiamonds - cost });
  }
  if (action === 'double_dmg') {
    return jsonRes(c, { ok: true, action, dmgMultiplier: 2, diamonds: curDiamonds - cost });
  }

  const q = await db
    .prepare('SELECT correct_opt FROM game_questions WHERE id = ?')
    .bind(String(questionId || ''))
    .first();
  if (!q) return jsonRes(c, { ok: false, error: 'Không tìm thấy câu hỏi.' }, 404);

  const wrongs = shuffleArray(['A', 'B', 'C', 'D'].filter((k) => k !== q.correct_opt)).slice(0, 2);
  return jsonRes(c, { ok: true, action, eliminated: wrongs, diamonds: curDiamonds - cost });
});

app.post('/api/game/submit', async (c) => {
  const auth = await requireStudentSession(c);
  if (auth.errorRes) return auth.errorRes;
  const db = c.env.DB;
  const body = await c.req.json();
  const chapterId = String(body.chapterId || '').trim();
  const mode = ['practice', 'blitz', 'tower', 'boss', 'theory', 'mistakes'].includes(body.mode) ? body.mode : 'arena';
  const timeMs = Math.min(3600000, Math.max(1000, Math.round(Number(body.timeMs) || 1000)));
  const answers = Array.isArray(body.answers) ? body.answers.slice(0, 25) : [];

  if ((!chapterId && !['blitz', 'tower', 'boss', 'theory', 'mistakes'].includes(mode)) || answers.length === 0) {
    return jsonRes(c, { ok: false, error: 'Thiếu dữ liệu bài làm.' }, 400);
  }

  const qIds = answers.map((a) => String(a.id || '').trim()).filter(Boolean);
  if (qIds.length === 0) return jsonRes(c, { ok: false, error: 'Danh sách câu hỏi trống.' }, 400);

  const placeholders = qIds.map(() => '?').join(',');
  const qRowsRes = await db
    .prepare(`SELECT id, grade, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation FROM game_questions WHERE id IN (${placeholders})`)
    .bind(...qIds)
    .all();

  const qMap = Object.fromEntries((qRowsRes.results || []).map((r) => [r.id, r]));
  let correctCount = 0;
  const graded = [];
  let gradeNum = 6;

  for (const a of answers) {
    const q = qMap[a.id];
    if (!q) continue;
    gradeNum = Number(q.grade || 6);
    const picked = ['A', 'B', 'C', 'D'].includes(a.picked) ? a.picked : '';
    const isCorrect = picked === q.correct_opt;
    if (isCorrect) correctCount++;
    graded.push({
      id: q.id,
      stem: q.stem,
      opt_a: q.opt_a,
      opt_b: q.opt_b,
      opt_c: q.opt_c,
      opt_d: q.opt_d,
      picked,
      correct_opt: q.correct_opt,
      isCorrect,
      explanation: q.explanation || '',
    });
  }

  const totalCount = Math.max(1, graded.length);
  const score = Math.round((correctCount / totalCount) * 100);
  const stars = score >= 90 ? 3 : score >= 70 ? 2 : score >= 40 ? 1 : 0;

  // Update recent_q_ids, wrong_q_ids, best_combo, best_blitz_score & badges!
  await db.prepare('INSERT OR IGNORE INTO game_student_wallet (user_id) VALUES (?)').bind(auth.user.id).run();
  const [wRow, attCountRow] = await db.batch([
    db.prepare('SELECT recent_q_ids, wrong_q_ids, best_blitz_score, best_combo, unlocked_badges, best_tower_floor, bosses_defeated, daily_streak, last_play_date FROM game_student_wallet WHERE user_id = ?').bind(auth.user.id),
    db.prepare('SELECT COUNT(*) AS cnt FROM game_stage_attempts WHERE user_id = ?').bind(auth.user.id),
  ]);
  const wData = (wRow.results || [])[0] || {};
  let recent = [];
  let prevWrong = [];
  let prevBadges = [];
  try { recent = JSON.parse(wData.recent_q_ids || '[]'); } catch {}
  try { prevWrong = JSON.parse(wData.wrong_q_ids || '[]'); } catch {}
  try { prevBadges = JSON.parse(wData.unlocked_badges || '[]'); } catch {}

  const mergedRecent = [...new Set([...qIds, ...recent])].slice(0, 60);

  let roundCombo = 0;
  let maxRoundCombo = 0;
  const wrongSet = new Set(Array.isArray(prevWrong) ? prevWrong : []);
  let clearedMistake = false;
  for (const g of graded) {
    if (g.isCorrect) {
      roundCombo += 1;
      if (roundCombo > maxRoundCombo) maxRoundCombo = roundCombo;
      if (wrongSet.has(g.id)) {
        wrongSet.delete(g.id);
        if (mode === 'mistakes') clearedMistake = true;
      }
    } else {
      roundCombo = 0;
      wrongSet.add(g.id);
    }
  }
  const mergedWrong = Array.from(wrongSet).slice(0, 40);
  const blitzPoints = mode === 'blitz' ? correctCount * 10 : Number(wData.best_blitz_score || 0);
  const nextBestBlitz = Math.max(Number(wData.best_blitz_score || 0), blitzPoints);
  const nextBestCombo = Math.max(Number(wData.best_combo || 0), maxRoundCombo);
  const towerFloor = mode === 'tower' ? correctCount : 0;
  const nextBestTower = Math.max(Number(wData.best_tower_floor || 0), towerFloor);
  const bossDefeated = mode === 'boss' && correctCount >= Math.ceil(totalCount * 0.7);
  const nextBossesDefeated = Number(wData.bosses_defeated || 0) + (bossDefeated ? 1 : 0);

  const todayYmd = getVietnamYmd(0);
  const yesterdayYmd = getVietnamYmd(-1);
  const prevPlayDate = String(wData.last_play_date || '');
  const nextStreak =
    prevPlayDate === todayYmd
      ? Math.max(1, Number(wData.daily_streak || 1))
      : prevPlayDate === yesterdayYmd
        ? Number(wData.daily_streak || 0) + 1
        : 1;

  const existing = chapterId && chapterId !== 'ALL'
    ? await db
        .prepare('SELECT id, grade, chapter_id, score, stars, correct_count, total_count, time_ms, xp_earned, diamonds_earned, join_order, created_at FROM game_stage_attempts WHERE user_id = ? AND chapter_id = ?')
        .bind(auth.user.id, chapterId)
        .first()
    : null;

  const isOfficialArena = mode === 'arena' && !existing && chapterId && chapterId !== 'ALL';
  const totalAttemptsAfter = Number((attCountRow.results || [])[0]?.cnt || 0) + (isOfficialArena ? 1 : 0);
  const badgeSet = new Set(
    evaluateGameBadges(prevBadges, {
      attemptsCount: totalAttemptsAfter,
      maxStars: isOfficialArena ? stars : 0,
      maxCombo: nextBestCombo,
      bestBlitz: nextBestBlitz,
      clearedMistake,
    })
  );
  if (nextBossesDefeated >= 1) badgeSet.add('boss_slayer');
  if (nextBestTower >= 5) badgeSet.add('tower_climber');
  if (nextStreak >= 3) badgeSet.add('streak_3');
  const nextBadges = Array.from(badgeSet);

  let bonusDiamonds = 0;
  if (!isOfficialArena) {
    if (mode === 'boss' && bossDefeated) bonusDiamonds = 25;
    else if (mode === 'tower' && towerFloor >= 5) bonusDiamonds = 15;
    else if (mode === 'tower' && towerFloor >= 3) bonusDiamonds = 5;
    else if (mode === 'blitz' && blitzPoints > Number(wData.best_blitz_score || 0) && correctCount >= 5) bonusDiamonds = 10;
    else if (mode === 'mistakes' && clearedMistake) bonusDiamonds = 5;
  }

  await db
    .prepare('UPDATE game_student_wallet SET recent_q_ids = ?, wrong_q_ids = ?, best_blitz_score = ?, best_combo = ?, best_tower_floor = ?, bosses_defeated = ?, daily_streak = ?, last_play_date = ?, unlocked_badges = ?, diamonds = diamonds + ?, updated_at = CURRENT_TIMESTAMP WHERE user_id = ?')
    .bind(
      JSON.stringify(mergedRecent),
      JSON.stringify(mergedWrong),
      nextBestBlitz,
      nextBestCombo,
      nextBestTower,
      nextBossesDefeated,
      nextStreak,
      todayYmd,
      JSON.stringify(nextBadges),
      bonusDiamonds,
      auth.user.id
    )
    .run();

  // 1st Arena attempt awards leaderboard rank & high XP; Practice/Replay awards +10 XP (+5 diamonds up to 5x/day) when passing >= 50%!
  if (!isOfficialArena) {
    const practiceXpEarned = correctCount >= Math.max(1, Math.ceil(totalCount / 2)) ? 10 : 0;
    let farmDia = 0;
    if (practiceXpEarned > 0) {
      const todayYmd = getVietnamYmd(0);
      const fw = await db.prepare('SELECT daily_farm_date, daily_farm_count FROM game_student_wallet WHERE user_id = ?').bind(auth.user.id).first();
      const farmCount = fw?.daily_farm_date === todayYmd ? Number(fw?.daily_farm_count || 0) : 0;
      if (farmCount < 5) {
        farmDia = 15;
        await db
          .prepare('UPDATE game_student_wallet SET total_xp = total_xp + ?, diamonds = diamonds + 15, daily_farm_date = ?, daily_farm_count = ?, updated_at = CURRENT_TIMESTAMP WHERE user_id = ?')
          .bind(practiceXpEarned, todayYmd, farmCount + 1, auth.user.id)
          .run();
      } else {
        await db
          .prepare('UPDATE game_student_wallet SET total_xp = total_xp + ?, updated_at = CURRENT_TIMESTAMP WHERE user_id = ?')
          .bind(practiceXpEarned, auth.user.id)
          .run();
      }
    }
    return jsonRes(c, {
      ok: true,
      isPracticeReplay: true,
      mode,
      bossDefeated,
      towerFloor,
      roundScore: mode === 'blitz' ? blitzPoints : mode === 'tower' ? towerFloor : score,
      roundStars: stars,
      correctCount,
      totalCount,
      timeMs,
      xpEarned: practiceXpEarned,
      diamondsEarned: bonusDiamonds + farmDia,
      officialAttempt: existing || null,
      graded,
    });
  }

  const speedBonus = score >= 80 && timeMs <= 120000 ? 25 : score >= 60 && timeMs <= 180000 ? 10 : 0;
  const xpEarned = score + speedBonus;
  const diamondsEarned = stars * 25 + (score === 100 ? 35 : score >= 40 ? 15 : 0);

  const ordRow = await db
    .prepare('SELECT COALESCE(MAX(join_order), 0) AS mx FROM game_stage_attempts WHERE chapter_id = ?')
    .bind(chapterId)
    .first();
  const joinOrder = Number(ordRow?.mx || 0) + 1;
  const attId = makeId('GMA');

  await db.batch([
    db
      .prepare(
        'INSERT INTO game_stage_attempts (id, user_id, grade, chapter_id, score, stars, correct_count, total_count, time_ms, xp_earned, diamonds_earned, join_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
      )
      .bind(attId, auth.user.id, gradeNum, chapterId, score, stars, correctCount, totalCount, timeMs, xpEarned, diamondsEarned, joinOrder),
    db
      .prepare('UPDATE game_student_wallet SET total_xp = total_xp + ?, diamonds = diamonds + ?, updated_at = CURRENT_TIMESTAMP WHERE user_id = ?')
      .bind(xpEarned, diamondsEarned, auth.user.id),
  ]);

  return jsonRes(c, {
    ok: true,
    isPracticeReplay: false,
    roundScore: score,
    roundStars: stars,
    correctCount,
    totalCount,
    timeMs,
    xpEarned,
    diamondsEarned,
    officialAttempt: {
      chapter_id: chapterId,
      grade: gradeNum,
      score,
      stars,
      correct_count: correctCount,
      total_count: totalCount,
      time_ms: timeMs,
      xp_earned: xpEarned,
      diamonds_earned: diamondsEarned,
      join_order: joinOrder,
      created_at: new Date().toISOString(),
    },
    graded,
  });
});

app.post('/api/game/checkin', async (c) => {
  const auth = await requireStudentSession(c);
  if (auth.errorRes) return auth.errorRes;
  const db = c.env.DB;
  const todayYmd = getVietnamYmd(0);
  const yesterdayYmd = getVietnamYmd(-1);
  await db.prepare('INSERT OR IGNORE INTO game_student_wallet (user_id) VALUES (?)').bind(auth.user.id).run();
  const w = await db
    .prepare('SELECT total_xp, diamonds, checkin_streak, last_checkin_date FROM game_student_wallet WHERE user_id = ?')
    .bind(auth.user.id)
    .first();
  if (String(w?.last_checkin_date || '') === todayYmd) {
    return jsonRes(c, { ok: false, error: 'Hôm nay em đã điểm danh nhận Rương rồi! Hẹn gặp em ngày mai nhé.' }, 400);
  }
  const prevStreak = Number(w?.checkin_streak || 0);
  const nextDay = String(w?.last_checkin_date || '') === yesterdayYmd ? (prevStreak >= 7 ? 1 : prevStreak + 1) : 1;
  const CHECKIN_DIAMONDS = [5, 10, 15, 20, 25, 30, 60];
  const rewardDia = CHECKIN_DIAMONDS[nextDay - 1] || 5;
  const rewardXp = nextDay === 7 ? 50 : 0;
  await db
    .prepare('UPDATE game_student_wallet SET diamonds = diamonds + ?, total_xp = total_xp + ?, checkin_streak = ?, last_checkin_date = ?, updated_at = CURRENT_TIMESTAMP WHERE user_id = ?')
    .bind(rewardDia, rewardXp, nextDay, todayYmd, auth.user.id)
    .run();
  return jsonRes(c, {
    ok: true,
    day: nextDay,
    diamondsEarned: rewardDia,
    xpEarned: rewardXp,
    diamonds: Number(w?.diamonds || 0) + rewardDia,
    total_xp: Number(w?.total_xp || 0) + rewardXp,
    checkin_streak: nextDay,
    checked_in_today: true,
  });
});

app.post('/api/game/daily-claim', async (c) => {
  const auth = await requireStudentSession(c);
  if (auth.errorRes) return auth.errorRes;
  const db = c.env.DB;
  const body = await c.req.json();
  const questId = String(body.questId || '').trim();
  const QUEST_REWARDS = { daily_play: 20, daily_combo: 30, daily_boss: 50 };
  if (!QUEST_REWARDS[questId]) {
    return jsonRes(c, { ok: false, error: 'Nhiệm vụ không hợp lệ.' }, 400);
  }
  const todayYmd = getVietnamYmd(0);
  await db.prepare('INSERT OR IGNORE INTO game_student_wallet (user_id) VALUES (?)').bind(auth.user.id).run();
  const w = await db
    .prepare('SELECT diamonds, last_play_date, best_combo, bosses_defeated, daily_claimed_json FROM game_student_wallet WHERE user_id = ?')
    .bind(auth.user.id)
    .first();
  if (!w) return jsonRes(c, { ok: false, error: 'Không tìm thấy ví người chơi.' }, 404);

  let claimedMap = {};
  try { claimedMap = JSON.parse(w.daily_claimed_json || '{}'); } catch {}
  const claimedToday = Array.isArray(claimedMap[todayYmd]) ? claimedMap[todayYmd] : [];
  if (claimedToday.includes(questId)) {
    return jsonRes(c, { ok: false, error: 'Em đã nhận thưởng nhiệm vụ này hôm nay rồi.' }, 400);
  }
  if (questId === 'daily_play' && String(w.last_play_date || '') !== todayYmd) {
    return jsonRes(c, { ok: false, error: 'Hãy hoàn thành ít nhất 1 trận hôm nay để mở khóa nhiệm vụ!' }, 400);
  }
  if (questId === 'daily_combo' && Number(w.best_combo || 0) < 3) {
    return jsonRes(c, { ok: false, error: 'Cần đạt chuỗi đúng 3 câu liên tiếp để nhận thưởng.' }, 400);
  }
  if (questId === 'daily_boss' && Number(w.bosses_defeated || 0) < 1) {
    return jsonRes(c, { ok: false, error: 'Hãy đánh bại ít nhất 1 Boss Chương để nhận rương Kim cương!' }, 400);
  }

  const reward = QUEST_REWARDS[questId];
  const nextClaimedMap = { [todayYmd]: [...claimedToday, questId] };
  await db
    .prepare('UPDATE game_student_wallet SET diamonds = diamonds + ?, daily_claimed_json = ?, updated_at = CURRENT_TIMESTAMP WHERE user_id = ?')
    .bind(reward, JSON.stringify(nextClaimedMap), auth.user.id)
    .run();

  return jsonRes(c, {
    ok: true,
    questId,
    reward,
    diamonds: Number(w.diamonds || 0) + reward,
    daily_claimed_today: nextClaimedMap[todayYmd],
  });
});

// Helper to turn a game_question row into a mixed True/False item cleanly
function makeTfFromQuestion(q, forceTrue) {
  const optMap = { A: q.opt_a, B: q.opt_b, C: q.opt_c, D: q.opt_d };
  const correctText = optMap[q.correct_opt] || q.opt_a;
  const wrongKeys = ['A', 'B', 'C', 'D'].filter((k) => k !== q.correct_opt && optMap[k]);
  const distractorText = optMap[wrongKeys[Math.floor(Math.random() * wrongKeys.length)]] || q.opt_b;
  const isTrueStatement = forceTrue;
  return {
    id: q.id,
    kind: 'tf',
    grade: q.grade,
    chapter_id: q.chapter_id,
    chapter_title: q.chapter_title,
    question_type: q.question_type,
    difficulty: q.difficulty,
    stem: q.stem,
    shown_statement: isTrueStatement ? correctText : distractorText,
    is_true_statement: isTrueStatement,
    correct_answer_text: correctText,
    explanation: q.explanation || '',
    image_url: q.image_url || null,
    pattern_key: q.pattern_key || null,
  };
}

export function computeRankedStagePoints({ correctCount, totalCount, timeMs, maxCombo, tier }) {
  const correct = Math.max(0, Math.round(Number(correctCount || 0)));
  if (correct <= 0) return 0;
  const tMs = Number.isFinite(Number(timeMs)) ? Number(timeMs) : 180000;
  const combo = Math.max(0, Math.round(Number(maxCombo || 0)));
  const t = Number(tier || 1);
  const base = correct * 10;
  const speedBonus = Math.max(0, Math.min(30, Math.round(((180000 - Math.min(180000, Math.max(0, tMs))) / 180000) * 30)));
  const comboBonus = Math.min(20, Math.max(0, combo) * 4);
  const mult = t === 3 ? 2.5 : t === 2 ? 1.5 : 1.0;
  return Math.round((base + speedBonus + comboBonus) * mult);
}

app.get('/api/game/campaign/stage', async (c) => {
  const auth = await requireStudentSession(c);
  if (auth.errorRes) return auth.errorRes;
  const db = c.env.DB;
  const chapterId = String(c.req.query('chapterId') || '').trim();
  const stageNum = Number(c.req.query('stageNum') || 1);
  const tier = [1, 2, 3].includes(Number(c.req.query('tier') || 1)) ? Number(c.req.query('tier') || 1) : 1;
  const rawExcludeIds = String(c.req.query('excludeIds') || '').trim();
  const excludeIdSet = new Set(
    rawExcludeIds
      ? rawExcludeIds
          .split(',')
          .map((id) => id.trim())
          .filter(Boolean)
          .slice(0, 100)
      : []
  );
  const rawExcludePatterns = String(c.req.query('excludePatterns') || '').trim();
  const excludePatternSet = new Set();
  if (rawExcludePatterns) {
    const parsedPatterns = rawExcludePatterns
      .split(',')
      .map((p) => p.trim().toLowerCase())
      .filter(Boolean)
      .slice(0, 60);
    for (const p of parsedPatterns) {
      excludePatternSet.add(p);
      const fam = normalizePatternFamily(p);
      if (fam) excludePatternSet.add(fam);
    }
  }
  if (!chapterId || ![1, 2, 3, 4].includes(stageNum)) {
    return jsonRes(c, { ok: false, error: 'Thiếu thông tin Chương hoặc Ải.' }, 400);
  }

  const prog = await db
    .prepare('SELECT stage1_done, stage2_done, stage3_done, stage4_done, medal_earned, tier_unlocked FROM game_campaign_progress WHERE user_id = ? AND chapter_id = ?')
    .bind(auth.user.id, chapterId)
    .first();

  const tierUnlocked = Math.max(1, Number(prog?.tier_unlocked || 1));
  if (tier > tierUnlocked) {
    return jsonRes(c, { ok: false, error: `Hãy hoàn thành Cấp ${tier - 1} của Chương này để mở khóa Cấp ${tier}!` }, 403);
  }
  const CAMPAIGN_STAGE_TITLES = {
    1: '🌉 Cầu Pha Lê Tri Thức',
    2: '⚡ Hành Lang Chớp Nhoáng',
    3: '🗼 Tháp Ánh Sáng Thử Thách',
    4: '⚔️ Đấu Trường Trùm Cuối',
  };
  const tierBit = 1 << (tier - 1);
  if (stageNum > 1) {
    const prevCol = `stage${stageNum - 1}_done`;
    if ((Number(prog?.[prevCol] || 0) & tierBit) === 0) {
      const lockMsg =
        stageNum === 2
          ? `Hãy hoàn thành Ải 1 (Cầu Pha Lê Tri Thức) ở Cấp ${tier} để mở khóa Ải 2 (Hành Lang Chớp Nhoáng)!`
          : stageNum === 3
            ? `Hãy hoàn thành Ải 2 (Hành Lang Chớp Nhoáng) ở Cấp ${tier} để mở khóa Ải 3 (Tháp Ánh Sáng Thử Thách)!`
            : `Hãy hoàn thành Ải 3 (Tháp Ánh Sáng Thử Thách) ở Cấp ${tier} để mở khóa Ải 4 (Đấu Trường Trùm Cuối)!`;
      return jsonRes(c, { ok: false, error: lockMsg }, 403);
    }
  }

  const qRes = await db
    .prepare(
      `SELECT id, grade, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, image_url
       FROM game_questions WHERE chapter_id = ? AND status = 'published'`
    )
    .bind(chapterId)
    .all();
  const rawQs = shuffleArray(qRes.results || []);
  if (rawQs.length === 0) {
    return jsonRes(c, { ok: false, error: 'Chương này chưa có câu hỏi trong kho.' }, 404);
  }
  const gradeNum = Number(rawQs[0].grade || 6);
  const allowedGrades = await getStudentAllowedGameGrades(db, auth.user.id);
  if (!allowedGrades.includes(gradeNum)) {
    return jsonRes(c, { ok: false, error: 'Em chỉ được chinh phục Ải thuộc khối lớp giáo viên đã phân quyền!' }, 403);
  }
  const chapterTitle = String(rawQs[0].chapter_title || '');

  // STAGE 1: Cầu Pha Lê Tri Thức (8 Flashcard Pairs in 2 waves + 8 True/False, 3 phút = 180s)
  if (stageNum === 1) {
    const allQs = selectTieredQuestions(rawQs, tier, Math.min(8, rawQs.length), excludeIdSet, excludePatternSet);
    let pairs = [];
    const fcRes = await db
      .prepare('SELECT id, card_a, card_b FROM chapter_flashcards WHERE chapter_id = ? ORDER BY sort_order ASC LIMIT 16')
      .bind(chapterId)
      .all();
    const fcRows = shuffleArray(fcRes.results || []);
    pairs = fcRows.slice(0, 8).map((r) => ({ id: r.id, card_a: r.card_a, card_b: r.card_b }));
    if (pairs.length < 8) {
      const theoryPool = rawQs.filter((q) => q.question_type === 'theory');
      const fallbackPool = [...theoryPool, ...rawQs];
      const usedA = new Set(pairs.map((p) => String(p.card_a || '').trim().toLowerCase()));
      for (const q of fallbackPool) {
        if (pairs.length >= 8) break;
        const keyA = String(q.stem || '').trim().toLowerCase();
        if (usedA.has(keyA)) continue;
        usedA.add(keyA);
        const optMap = { A: q.opt_a, B: q.opt_b, C: q.opt_c, D: q.opt_d };
        pairs.push({ id: `PAIR_${q.id}`, card_a: q.stem, card_b: optMap[q.correct_opt] || q.opt_a });
      }
    }
    const tfPool = allQs.map((q, idx) => makeTfFromQuestion(q, idx % 2 === 0));
    return jsonRes(c, {
      ok: true,
      stageNum: 1,
      stageTitle: CAMPAIGN_STAGE_TITLES[1],
      tier,
      timeLimitSec: 180,
      grade: gradeNum,
      chapterId,
      chapterTitle,
      pairs,
      items: tfPool,
    });
  }

  // STAGE 2: Hành Lang Chớp Nhoáng (18 Mixed MCQ + TF, phân tầng 3 cấp, 3 phút)
  if (stageNum === 2) {
    const subset = selectTieredQuestions(rawQs, tier, Math.min(18, rawQs.length), excludeIdSet, excludePatternSet);
    const items = subset.map((q, idx) =>
      idx % 3 === 1
        ? makeTfFromQuestion(q, idx % 2 === 0)
        : {
            id: q.id,
            kind: 'mcq',
            grade: q.grade,
            chapter_id: q.chapter_id,
            chapter_title: q.chapter_title,
            question_type: q.question_type,
            difficulty: q.difficulty,
            stem: q.stem,
            opt_a: q.opt_a,
            opt_b: q.opt_b,
            opt_c: q.opt_c,
            opt_d: q.opt_d,
            image_url: q.image_url || null,
            pattern_key: q.pattern_key || null,
          }
    );
    return jsonRes(c, { ok: true, stageNum: 2, stageTitle: CAMPAIGN_STAGE_TITLES[2], tier, timeLimitSec: 180, grade: gradeNum, chapterId, chapterTitle, items });
  }

  // STAGE 3: Tháp Ánh Sáng Thử Thách (10 Progressive Questions, 3 phút)
  if (stageNum === 3) {
    const ordered = selectTieredQuestions(rawQs, tier, Math.min(10, rawQs.length), excludeIdSet, excludePatternSet);
    const items = ordered.map((q, idx) =>
      idx === 1 || idx === 4 || idx === 7
        ? makeTfFromQuestion(q, idx % 2 === 1)
        : {
            id: q.id,
            kind: 'mcq',
            grade: q.grade,
            chapter_id: q.chapter_id,
            chapter_title: q.chapter_title,
            question_type: q.question_type,
            difficulty: q.difficulty,
            stem: q.stem,
            opt_a: q.opt_a,
            opt_b: q.opt_b,
            opt_c: q.opt_c,
            opt_d: q.opt_d,
            image_url: q.image_url || null,
            pattern_key: q.pattern_key || null,
          }
    );
    return jsonRes(c, { ok: true, stageNum: 3, stageTitle: CAMPAIGN_STAGE_TITLES[3], tier, timeLimitSec: 180, grade: gradeNum, chapterId, chapterTitle, items });
  }

  // STAGE 4: Đấu Trường Trùm Cuối (12 Mixed Theory + TF + MCQ Practice, 3 phút)
  const subset = selectTieredQuestions(rawQs, tier, Math.min(12, rawQs.length), excludeIdSet, excludePatternSet);
  const items = subset.map((q, idx) =>
    idx === 2 || idx === 5 || idx === 8 || idx === 11
      ? makeTfFromQuestion(q, idx % 2 === 0)
      : {
          id: q.id,
          kind: 'mcq',
          grade: q.grade,
          chapter_id: q.chapter_id,
          chapter_title: q.chapter_title,
          question_type: q.question_type,
          difficulty: q.difficulty,
          stem: q.stem,
          opt_a: q.opt_a,
          opt_b: q.opt_b,
          opt_c: q.opt_c,
          opt_d: q.opt_d,
          image_url: q.image_url || null,
          pattern_key: q.pattern_key || null,
        }
  );
  return jsonRes(c, { ok: true, stageNum: 4, stageTitle: CAMPAIGN_STAGE_TITLES[4], tier, timeLimitSec: 180, grade: gradeNum, chapterId, chapterTitle, items });
});

app.post('/api/game/campaign/complete', async (c) => {
  const auth = await requireStudentSession(c);
  if (auth.errorRes) return auth.errorRes;
  const db = c.env.DB;
  const body = await c.req.json();
  const chapterId = String(body.chapterId || '').trim();
  const grade = Number(body.grade || 6);
  const stageNum = Number(body.stageNum || 1);
  const tier = [1, 2, 3].includes(Number(body.tier || 1)) ? Number(body.tier || 1) : 1;
  const passed = Boolean(body.passed);
  const heartsLeft = Math.max(0, Math.round(Number(body.heartsLeft ?? 3)));
  const correctCount = Math.max(0, Math.round(Number(body.correctCount || 0)));
  const totalCount = Math.max(1, Math.round(Number(body.totalCount || 1)));
  const timeMs = Math.min(3600000, Math.max(1000, Math.round(Number(body.timeMs || 1000))));
  const maxCombo = Math.max(0, Math.round(Number(body.maxCombo || 0)));

  if (!chapterId || ![1, 2, 3, 4].includes(stageNum)) {
    return jsonRes(c, { ok: false, error: 'Dữ liệu hoàn thành Ải không hợp lệ.' }, 400);
  }

  await db.prepare('INSERT OR IGNORE INTO game_student_wallet (user_id) VALUES (?)').bind(auth.user.id).run();
  await db
    .prepare('INSERT OR IGNORE INTO game_campaign_progress (user_id, chapter_id, grade) VALUES (?, ?, ?)')
    .bind(auth.user.id, chapterId, grade)
    .run();

  const [prog, wData] = await Promise.all([
    db
      .prepare('SELECT stage1_done, stage2_done, stage3_done, stage4_done, medal_earned, tier_unlocked, crown_earned, secret_quests_done FROM game_campaign_progress WHERE user_id = ? AND chapter_id = ?')
      .bind(auth.user.id, chapterId)
      .first(),
    db
      .prepare('SELECT total_xp, diamonds, COALESCE(ranked_score, 0) AS ranked_score, best_blitz_score, best_combo, best_tower_floor, bosses_defeated, daily_streak, last_play_date, unlocked_badges, chapter_medals FROM game_student_wallet WHERE user_id = ?')
      .bind(auth.user.id)
      .first(),
  ]);

  const curTierUnlocked = Math.max(1, Number(prog?.tier_unlocked || 1));
  if (tier > curTierUnlocked) return jsonRes(c, { ok: false, error: `Chưa mở khóa Cấp ${tier}.` }, 403);
  const tierBit = 1 << (tier - 1);
  if (stageNum > 1) {
    const prevCol = `stage${stageNum - 1}_done`;
    if ((Number(prog?.[prevCol] || 0) & tierBit) === 0) {
      return jsonRes(c, { ok: false, error: `Chưa mở khóa Ải ${stageNum} ở Cấp ${tier}.` }, 403);
    }
  }

  let rankedTableAvailable = true;
  let existingRanked = null;
  try {
    existingRanked = await db
      .prepare('SELECT ranked_points, passed FROM game_ranked_attempts WHERE user_id = ? AND chapter_id = ? AND stage_num = ? AND tier = ?')
      .bind(auth.user.id, chapterId, stageNum, tier)
      .first();
  } catch {
    rankedTableAvailable = false;
  }

  const isFirstRankedAttempt = rankedTableAvailable && !existingRanked;
  const rankedPointsEarned = isFirstRankedAttempt
    ? computeRankedStagePoints({ correctCount, totalCount, timeMs, maxCombo, tier })
    : 0;
  const prevRankedScore = Number(wData?.ranked_score || 0);
  const totalRankedScore = prevRankedScore + rankedPointsEarned;

  const todayYmd = getVietnamYmd(0);
  const yesterdayYmd = getVietnamYmd(-1);
  const prevPlayDate = String(wData?.last_play_date || '');
  const nextStreak =
    prevPlayDate === todayYmd
      ? Math.max(1, Number(wData?.daily_streak || 1))
      : prevPlayDate === yesterdayYmd
        ? Number(wData?.daily_streak || 0) + 1
        : 1;

  const colKey = `stage${stageNum}_done`;
  const prevStageBits = Number(prog?.[colKey] || 0);
  const alreadyDone = (prevStageBits & tierBit) !== 0;
  const TIER_STAGE_REWARDS = {
    1: {
      1: { xp: 30, diamonds: 10 },
      2: { xp: 40, diamonds: 15 },
      3: { xp: 50, diamonds: 20 },
      4: { xp: 100, diamonds: 40 },
    },
    2: {
      1: { xp: 45, diamonds: 15 },
      2: { xp: 60, diamonds: 22 },
      3: { xp: 75, diamonds: 30 },
      4: { xp: 150, diamonds: 60 },
    },
    3: {
      1: { xp: 75, diamonds: 25 },
      2: { xp: 100, diamonds: 35 },
      3: { xp: 125, diamonds: 50 },
      4: { xp: 250, diamonds: 100 },
    },
  };
  const stageReward = TIER_STAGE_REWARDS[tier][stageNum];
  const prevTotalXp = Number(wData?.total_xp || 0);
  const prevLevel = Math.min(100, Math.floor(prevTotalXp / 300) + 1);
  const xpEarned = passed ? (alreadyDone ? 10 : stageReward.xp) : 0;

  // Secret Quests in Chapter (+15 diamonds each, once per chapter)
  let prevQuests = [];
  try { prevQuests = JSON.parse(prog?.secret_quests_done || '[]'); } catch {}
  const questSet = new Set(Array.isArray(prevQuests) ? prevQuests : []);
  const newlyCompletedQuests = [];
  if (passed && maxCombo >= 4 && !questSet.has('combo_4')) {
    questSet.add('combo_4');
    newlyCompletedQuests.push({ id: 'combo_4', name: 'Chuỗi Chuẩn Xác x4', reward: 30 });
  }
  if (passed && (stageNum === 3 || stageNum === 4) && heartsLeft >= 3 && !questSet.has('full_hearts')) {
    questSet.add('full_hearts');
    newlyCompletedQuests.push({ id: 'full_hearts', name: 'Bất Khả Chiến Bại (Nguyên 3 Tim)', reward: 30 });
  }
  if (passed && stageNum === 2 && timeMs <= 90000 && !questSet.has('speed_runner')) {
    questSet.add('speed_runner');
    newlyCompletedQuests.push({ id: 'speed_runner', name: 'Tia Chớp Dưới 90 Giây', reward: 30 });
  }
  const questDia = newlyCompletedQuests.reduce((s, q) => s + q.reward, 0);

  const newLevel = Math.min(100, Math.floor((prevTotalXp + xpEarned) / 300) + 1);

  // Weekly Tournament 1.5x diamond bonus
  const allChapsRes = await db.prepare("SELECT chapter_id FROM game_questions WHERE status = 'published' GROUP BY grade, chapter_id ORDER BY grade ASC, chapter_id ASC").all();
  const chList = allChapsRes.results || [];
  const weekNum = Math.floor(Date.now() / (7 * 24 * 3600 * 1000));
  const isWeeklyBonus = chList.length > 0 && chList[weekNum % chList.length]?.chapter_id === chapterId;

  const baseDia = passed ? (alreadyDone ? 10 : stageReward.diamonds * 3) : 0;
  // v177.0: Supercar (>5000 💎) awards +10 💎/correct; Mythic Outfit (>=10000 💎) awards +20 💎/correct (stackable -> +30 💎/correct)
  const swBonusRow = await db
    .prepare('SELECT outfit_id, supercar_id FROM student_wardrobe WHERE student_id = ?')
    .bind(auth.user.id)
    .first()
    .catch(() => null);
  const eqOutfitItem = swBonusRow?.outfit_id ? getWardrobeItem(String(swBonusRow.outfit_id)) : null;
  const eqSupercarItem = swBonusRow?.supercar_id ? getWardrobeItem(String(swBonusRow.supercar_id)) : null;
  const mythicOutfitBonus = eqOutfitItem && eqOutfitItem.price >= 10000 ? correctCount * 20 : 0;
  const supercarBonus =
    eqSupercarItem && eqSupercarItem.id !== 'car_none' && eqSupercarItem.price > 5000 ? correctCount * 10 : 0;
  const gearDiamondBonus = mythicOutfitBonus + supercarBonus;
  const diamondsEarned = (isWeeklyBonus ? Math.round(baseDia * 1.5) : baseDia) + questDia + gearDiamondBonus;
  const earnedNewMedal = passed && stageNum === 4 && !prog?.medal_earned;
  const earnedCrown = passed && stageNum === 4 && tier === 3 && !prog?.crown_earned;
  const nextTierUnlocked =
    passed && stageNum === 4
      ? Math.max(curTierUnlocked, Math.min(3, tier + 1))
      : curTierUnlocked;

  const nextBestCombo = Math.max(Number(wData?.best_combo || 0), maxCombo);
  const nextBestBlitz = stageNum === 2 ? Math.max(Number(wData?.best_blitz_score || 0), correctCount * 10) : Number(wData?.best_blitz_score || 0);
  const nextBestTower = stageNum === 3 ? Math.max(Number(wData?.best_tower_floor || 0), correctCount) : Number(wData?.best_tower_floor || 0);
  const nextBosses = Number(wData?.bosses_defeated || 0) + (passed && stageNum === 4 ? 1 : 0);
  const nextMedals = Number(wData?.chapter_medals || 0) + (earnedNewMedal ? 1 : 0);

  let prevBadges = [];
  try { prevBadges = JSON.parse(wData?.unlocked_badges || '[]'); } catch {}
  const badgeSet = new Set(Array.isArray(prevBadges) ? prevBadges : []);
  if (passed && stageNum === 1) badgeSet.add('stage1_explorer');
  if (passed && stageNum === 2 && correctCount >= 6) badgeSet.add('blitz_pro');
  if (passed && stageNum === 3 && correctCount >= 5) badgeSet.add('tower_climber');
  if (passed && stageNum === 4) {
    badgeSet.add('boss_slayer');
    badgeSet.add('first_win');
    if (correctCount === totalCount) badgeSet.add('perfect_3star');
  }
  if (nextBestCombo >= 5) badgeSet.add('combo_5');
  if (nextStreak >= 3) badgeSet.add('streak_3');
  if (nextMedals >= 3) badgeSet.add('medal_3');
  if (nextMedals >= 5) badgeSet.add('scholar_5_stages');
  const nextBadges = Array.from(badgeSet);

  const stmts = [
    db
      .prepare('UPDATE game_student_wallet SET total_xp = total_xp + ?, diamonds = diamonds + ?, best_blitz_score = ?, best_combo = ?, best_tower_floor = ?, bosses_defeated = ?, daily_streak = ?, last_play_date = ?, unlocked_badges = ?, chapter_medals = ?, updated_at = CURRENT_TIMESTAMP WHERE user_id = ?')
      .bind(xpEarned, diamondsEarned, nextBestBlitz, nextBestCombo, nextBestTower, nextBosses, nextStreak, todayYmd, JSON.stringify(nextBadges), nextMedals, auth.user.id),
  ];

  if (isFirstRankedAttempt) {
    stmts.push(
      db
        .prepare(
          'INSERT OR IGNORE INTO game_ranked_attempts (user_id, chapter_id, stage_num, tier, correct_count, total_count, time_ms, max_combo, ranked_points, passed) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
        )
        .bind(auth.user.id, chapterId, stageNum, tier, correctCount, totalCount, timeMs, maxCombo, rankedPointsEarned, passed ? 1 : 0)
    );
    if (rankedPointsEarned > 0) {
      stmts.push(
        db
          .prepare('UPDATE game_student_wallet SET ranked_score = COALESCE(ranked_score, 0) + ?, updated_at = CURRENT_TIMESTAMP WHERE user_id = ?')
          .bind(rankedPointsEarned, auth.user.id)
      );
    }
  }

  if (passed || newlyCompletedQuests.length > 0) {
    const medalVal = passed && stageNum === 4 ? 1 : Number(prog?.medal_earned || 0);
    const crownVal = earnedCrown ? 1 : Number(prog?.crown_earned || 0);
    const nextStageFlag = passed ? (prevStageBits | tierBit) : prevStageBits;
    stmts.push(
      db
        .prepare(`UPDATE game_campaign_progress SET ${colKey} = ?, medal_earned = ?, tier_unlocked = ?, crown_earned = ?, secret_quests_done = ?, updated_at = CURRENT_TIMESTAMP WHERE user_id = ? AND chapter_id = ?`)
        .bind(nextStageFlag, medalVal, nextTierUnlocked, crownVal, JSON.stringify(Array.from(questSet)), auth.user.id, chapterId)
    );
  }

  // If Stage 4 Boss completed, sync/upgrade Stars into game_stage_attempts for official Leaderboard & HUD Total Stars
  if (passed && stageNum === 4) {
    const score = Math.round((correctCount / totalCount) * 100);
    const stars = score >= 90 || heartsLeft >= 3 ? 3 : score >= 70 ? 2 : 1;
    const existingAtt = await db
      .prepare('SELECT id, stars FROM game_stage_attempts WHERE user_id = ? AND chapter_id = ?')
      .bind(auth.user.id, chapterId)
      .first();
    if (!existingAtt) {
      const ordRow = await db
        .prepare('SELECT COALESCE(MAX(join_order), 0) AS mx FROM game_stage_attempts WHERE chapter_id = ?')
        .bind(chapterId)
        .first();
      const joinOrder = Number(ordRow?.mx || 0) + 1;
      stmts.push(
        db
          .prepare('INSERT INTO game_stage_attempts (id, user_id, grade, chapter_id, score, stars, correct_count, total_count, time_ms, xp_earned, diamonds_earned, join_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
          .bind(makeId('GMA'), auth.user.id, grade, chapterId, score, stars, correctCount, totalCount, timeMs, xpEarned, diamondsEarned, joinOrder)
      );
    } else if (stars > Number(existingAtt.stars || 0)) {
      stmts.push(
        db
          .prepare('UPDATE game_stage_attempts SET stars = ? WHERE id = ?')
          .bind(stars, existingAtt.id)
      );
    }
  }

  await db.batch(stmts);

  return jsonRes(c, {
    ok: true,
    passed,
    alreadyDone,
    stageNum,
    tier,
    xpEarned,
    diamondsEarned,
    rankedPointsEarned,
    isFirstRankedAttempt,
    totalRankedScore,
    isWeeklyBonus,
    prevLevel,
    newLevel,
    leveledUp: newLevel > prevLevel,
    earnedNewMedal,
    earnedCrown,
    nextTierUnlocked,
    newlyCompletedQuests,
    totalMedals: nextMedals,
    unlockedNextStage: passed && stageNum < 4 ? stageNum + 1 : null,
  });
});

app.post('/api/game/shop/equip', async (c) => {
  const auth = await requireStudentSession(c);
  if (auth.errorRes) return auth.errorRes;
  const db = c.env.DB;
  const { frameId } = await c.req.json();
  const COSTS = {
    default: 0,
    emerald: 300,
    gold: 600,
    ice: 900,
    fire: 1300,
    galaxy: 1700,
    crown_gold: 2000,
    dragon_star: 2600,
    phoenix: 3200,
    nebula: 3800,
    diamond: 4400,
    cosmic: 5000,
  };
  if (!Object.prototype.hasOwnProperty.call(COSTS, frameId)) {
    return jsonRes(c, { ok: false, error: 'Khung Avatar không hợp lệ.' }, 400);
  }
  const w = await db.prepare('SELECT diamonds, unlocked_frames FROM game_student_wallet WHERE user_id = ?').bind(auth.user.id).first();
  let unlocked = ['default'];
  try {
    unlocked = JSON.parse(w?.unlocked_frames || '["default"]');
  } catch {}

  if (!unlocked.includes(frameId)) {
    const cost = COSTS[frameId];
    const curDiamonds = Number(w?.diamonds || 0);
    if (curDiamonds < cost) {
      return jsonRes(c, { ok: false, error: `Cần ${cost} Kim cương để mở khóa (em đang có ${curDiamonds} 💎).` }, 400);
    }
    const nextUnlocked = [...unlocked, frameId];
    await db
      .prepare('UPDATE game_student_wallet SET diamonds = diamonds - ?, avatar_frame = ?, unlocked_frames = ?, updated_at = CURRENT_TIMESTAMP WHERE user_id = ?')
      .bind(cost, frameId, JSON.stringify(nextUnlocked), auth.user.id)
      .run();
    return jsonRes(c, { ok: true, avatar_frame: frameId, unlocked_frames: nextUnlocked, diamonds: curDiamonds - cost });
  }

  await db
    .prepare('UPDATE game_student_wallet SET avatar_frame = ?, updated_at = CURRENT_TIMESTAMP WHERE user_id = ?')
    .bind(frameId, auth.user.id)
    .run();
  return jsonRes(c, { ok: true, avatar_frame: frameId, unlocked_frames: unlocked, diamonds: Number(w?.diamonds || 0) });
});

app.post('/api/game/shop/title', async (c) => {
  const auth = await requireStudentSession(c);
  if (auth.errorRes) return auth.errorRes;
  const db = c.env.DB;
  const { titleId } = await c.req.json();
  const TITLES = {
    '': 0,
    diligent_warrior: 800,
    boss_hunter: 1400,
    mind_master: 2000,
    speed_prodigy: 2700,
    unbeatable_legend: 3400,
    thay_tung_legend: 4000,
  };
  if (!Object.prototype.hasOwnProperty.call(TITLES, titleId)) {
    return jsonRes(c, { ok: false, error: 'Danh hiệu VIP không hợp lệ.' }, 400);
  }
  const w = await db.prepare('SELECT diamonds, unlocked_titles FROM game_student_wallet WHERE user_id = ?').bind(auth.user.id).first();
  let unlocked = [];
  try { unlocked = JSON.parse(w?.unlocked_titles || '[]'); } catch {}

  if (titleId && !unlocked.includes(titleId)) {
    const cost = TITLES[titleId];
    const curDiamonds = Number(w?.diamonds || 0);
    if (curDiamonds < cost) {
      return jsonRes(c, { ok: false, error: `Cần ${cost} Kim cương để mở danh hiệu này (em đang có ${curDiamonds} 💎).` }, 400);
    }
    const nextUnlocked = [...unlocked, titleId];
    await db
      .prepare('UPDATE game_student_wallet SET diamonds = diamonds - ?, vip_title = ?, unlocked_titles = ?, updated_at = CURRENT_TIMESTAMP WHERE user_id = ?')
      .bind(cost, titleId, JSON.stringify(nextUnlocked), auth.user.id)
      .run();
    return jsonRes(c, { ok: true, vip_title: titleId, unlocked_titles: nextUnlocked, diamonds: curDiamonds - cost });
  }

  await db
    .prepare('UPDATE game_student_wallet SET vip_title = ?, updated_at = CURRENT_TIMESTAMP WHERE user_id = ?')
    .bind(titleId, auth.user.id)
    .run();
  return jsonRes(c, { ok: true, vip_title: titleId, unlocked_titles: unlocked, diamonds: Number(w?.diamonds || 0) });
});

app.post('/api/game/shop/pet', async (c) => {
  const auth = await requireStudentSession(c);
  if (auth.errorRes) return auth.errorRes;
  const db = c.env.DB;
  const { petId } = await c.req.json();
  const PETS = {
    '': 0,
    pet_cat: 1000,
    pet_owl: 1800,
    pet_dragon: 2800,
    pet_unicorn: 3600,
  };
  if (!Object.prototype.hasOwnProperty.call(PETS, petId)) {
    return jsonRes(c, { ok: false, error: 'Linh vật đồng hành không hợp lệ.' }, 400);
  }
  const w = await db.prepare('SELECT diamonds, unlocked_pets FROM game_student_wallet WHERE user_id = ?').bind(auth.user.id).first();
  let unlocked = [];
  try { unlocked = JSON.parse(w?.unlocked_pets || '[]'); } catch {}

  if (petId && !unlocked.includes(petId)) {
    const cost = PETS[petId];
    const curDiamonds = Number(w?.diamonds || 0);
    if (curDiamonds < cost) {
      return jsonRes(c, { ok: false, error: `Cần ${cost} Kim cương để triệu hồi linh vật này (em đang có ${curDiamonds} 💎).` }, 400);
    }
    const nextUnlocked = [...unlocked, petId];
    await db
      .prepare('UPDATE game_student_wallet SET diamonds = diamonds - ?, active_pet = ?, unlocked_pets = ?, updated_at = CURRENT_TIMESTAMP WHERE user_id = ?')
      .bind(cost, petId, JSON.stringify(nextUnlocked), auth.user.id)
      .run();
    return jsonRes(c, { ok: true, active_pet: petId, unlocked_pets: nextUnlocked, diamonds: curDiamonds - cost });
  }

  await db
    .prepare('UPDATE game_student_wallet SET active_pet = ?, updated_at = CURRENT_TIMESTAMP WHERE user_id = ?')
    .bind(petId, auth.user.id)
    .run();
  return jsonRes(c, { ok: true, active_pet: petId, unlocked_pets: unlocked, diamonds: Number(w?.diamonds || 0) });
});

app.post('/api/game/shop/banner', async (c) => {
  const auth = await requireStudentSession(c);
  if (auth.errorRes) return auth.errorRes;
  const db = c.env.DB;
  const { bannerId } = await c.req.json();
  const BANNERS = {
    default: 0,
    thunder_storm: 1600,
    phoenix_lava: 2400,
    aurora_galaxy: 3200,
    royal_gold: 4400,
    supreme_diamond: 6000,
  };
  if (!Object.prototype.hasOwnProperty.call(BANNERS, bannerId)) {
    return jsonRes(c, { ok: false, error: 'Giao diện nền hồ sơ không hợp lệ.' }, 400);
  }
  const w = await db.prepare('SELECT diamonds, unlocked_banners FROM game_student_wallet WHERE user_id = ?').bind(auth.user.id).first();
  let unlocked = ['default'];
  try { unlocked = JSON.parse(w?.unlocked_banners || '["default"]'); } catch {}

  if (!unlocked.includes(bannerId)) {
    const cost = BANNERS[bannerId];
    const curDiamonds = Number(w?.diamonds || 0);
    if (curDiamonds < cost) {
      return jsonRes(c, { ok: false, error: `Cần ${cost} Kim cương để mở khóa nền hồ sơ này (em đang có ${curDiamonds} 💎).` }, 400);
    }
    const nextUnlocked = [...unlocked, bannerId];
    await db
      .prepare('UPDATE game_student_wallet SET diamonds = diamonds - ?, active_banner = ?, unlocked_banners = ?, updated_at = CURRENT_TIMESTAMP WHERE user_id = ?')
      .bind(cost, bannerId, JSON.stringify(nextUnlocked), auth.user.id)
      .run();
    return jsonRes(c, { ok: true, active_banner: bannerId, unlocked_banners: nextUnlocked, diamonds: curDiamonds - cost });
  }

  await db
    .prepare('UPDATE game_student_wallet SET active_banner = ?, updated_at = CURRENT_TIMESTAMP WHERE user_id = ?')
    .bind(bannerId, auth.user.id)
    .run();
  return jsonRes(c, { ok: true, active_banner: bannerId, unlocked_banners: unlocked, diamonds: Number(w?.diamonds || 0) });
});

app.post('/api/game/shop/redeem', async (c) => {
  const auth = await requireStudentSession(c);
  if (auth.errorRes) return auth.errorRes;
  const db = c.env.DB;
  const { rewardId } = await c.req.json();
  const ARTIFACTS = {
    pythagore_compass: { name: '🧭 La Bàn Pythagore Hoàng Kim', cost: 2000 },
    geometry_orb: { name: '🔮 Quả Cầu Pha Lê Hình Học', cost: 3000 },
    equation_sword: { name: '⚔️ Thánh Kiếm Phương Trình', cost: 4000 },
    dragon_gem: { name: '🐉 Ngọc Rồng Thủ Khoa', cost: 5600 },
    math_emperor_crown: { name: '👑 Vương Miện Đế Vương Toán Học', cost: 7000 },
  };
  const item = ARTIFACTS[rewardId];
  if (!item) return jsonRes(c, { ok: false, error: 'Bảo vật không hợp lệ.' }, 400);

  const owned = await db
    .prepare('SELECT id FROM game_reward_redemptions WHERE user_id = ? AND reward_id = ? LIMIT 1')
    .bind(auth.user.id, rewardId)
    .first();
  if (owned) {
    return jsonRes(c, { ok: false, error: 'Em đã sở hữu Bảo Vật Huyền Thoại này trong Tủ Bảo Vật rồi!' }, 400);
  }

  const w = await db.prepare('SELECT diamonds FROM game_student_wallet WHERE user_id = ?').bind(auth.user.id).first();
  const curDiamonds = Number(w?.diamonds || 0);
  if (curDiamonds < item.cost) {
    return jsonRes(c, { ok: false, error: `Cần ${item.cost} 💎 để chế tác bảo vật này (em đang có ${curDiamonds} 💎).` }, 400);
  }

  const voucherCode = `BV-${crypto.randomUUID().replace(/-/g, '').slice(0, 6).toUpperCase()}`;
  const recId = makeId('ART');
  await db.batch([
    db
      .prepare('UPDATE game_student_wallet SET diamonds = diamonds - ?, updated_at = CURRENT_TIMESTAMP WHERE user_id = ? AND diamonds >= ?')
      .bind(item.cost, auth.user.id, item.cost),
    db
      .prepare('INSERT INTO game_reward_redemptions (id, user_id, reward_id, reward_name, cost_diamonds, voucher_code, status) VALUES (?, ?, ?, ?, ?, ?, ?)')
      .bind(recId, auth.user.id, rewardId, item.name, item.cost, voucherCode, 'owned'),
  ]);

  return jsonRes(c, {
    ok: true,
    diamonds: curDiamonds - item.cost,
    redemption: {
      id: recId,
      reward_id: rewardId,
      reward_name: item.name,
      cost_diamonds: item.cost,
      voucher_code: voucherCode,
      status: 'pending',
      created_at: new Date().toISOString(),
    },
  });
});

app.get('/api/game/chapter-rank', async (c) => {
  const auth = await requireStudentSession(c);
  if (auth.errorRes) return auth.errorRes;
  const chapterId = String(c.req.query('chapterId') || '').trim();
  if (!chapterId) return jsonRes(c, { ok: false, error: 'Thiếu chapterId' }, 400);
  const res = await c.env.DB
    .prepare(
      `SELECT a.user_id, u.code, u.full_name, a.score, a.stars, a.correct_count, a.total_count, a.time_ms, a.xp_earned, a.join_order, a.created_at
       FROM game_stage_attempts a
       JOIN users u ON a.user_id = u.id
       WHERE a.chapter_id = ? AND u.status <> 'deleted'
       ORDER BY a.score DESC, a.time_ms ASC, a.join_order ASC
       LIMIT 50`
    )
    .bind(chapterId)
    .all();
  return jsonRes(c, {
    ok: true,
    ranking: (res.results || []).map((r, i) => ({ ...r, rank: i + 1, isMe: r.user_id === auth.user.id })),
  });
});

// --- Admin Game Management ---
app.get('/api/admin/game/overview', async (c) => {
  const db = c.env.DB;
  const gradeFilter = c.req.query('grade') ? Number(c.req.query('grade')) : null;
  const chFilter = String(c.req.query('chapterId') || '').trim();

  const [chaptersSummary, questionsRes, lbRes] = await db.batch([
    db.prepare(
      `SELECT grade, chapter_id, chapter_title, status, COUNT(*) AS cnt,
              SUM(CASE WHEN question_type = 'theory' THEN 1 ELSE 0 END) AS theory_cnt
       FROM game_questions
       GROUP BY grade, chapter_id, chapter_title, status
       ORDER BY grade ASC, chapter_id ASC`
    ),
    chFilter
      ? db.prepare('SELECT * FROM game_questions WHERE chapter_id = ? ORDER BY question_type DESC, id ASC LIMIT 80').bind(chFilter)
      : gradeFilter
        ? db.prepare('SELECT * FROM game_questions WHERE grade = ? ORDER BY chapter_id ASC, id ASC LIMIT 60').bind(gradeFilter)
        : db.prepare('SELECT * FROM game_questions ORDER BY grade ASC, chapter_id ASC LIMIT 60'),
    db.prepare(
      `SELECT u.id AS user_id, u.code, u.full_name, COALESCE(w.ranked_score, 0) AS ranked_score, COALESCE(w.total_xp, 0) AS total_xp, COALESCE(w.diamonds, 0) AS diamonds,
              COUNT(a.id) AS chapters_done, COALESCE(SUM(a.stars), 0) AS total_stars
       FROM users u
       LEFT JOIN game_student_wallet w ON w.user_id = u.id
       LEFT JOIN game_stage_attempts a ON a.user_id = u.id
       WHERE u.role = 'student' AND u.status <> 'deleted'
       GROUP BY u.id
       ORDER BY COALESCE(w.ranked_score, 0) DESC, total_xp DESC, chapters_done DESC
       LIMIT 100`
    ),
  ]);

  return jsonRes(c, {
    ok: true,
    chaptersSummary: chaptersSummary.results || [],
    questions: questionsRes.results || [],
    leaderboard: (lbRes.results || []).map((r, i) => ({ ...r, rank: i + 1 })),
  });
});

app.post('/api/admin/game/question/save', async (c) => {
  const db = c.env.DB;
  const sub = c.get('adminSub');
  const b = await c.req.json();
  const id = b.id ? String(b.id).trim() : '';
  const grade = Number(b.grade);
  const chapterId = String(b.chapter_id || '').trim();
  const chapterTitle = String(b.chapter_title || '').trim() || chapterId;
  const stem = String(b.stem || '').trim();
  const opts = [b.opt_a, b.opt_b, b.opt_c, b.opt_d].map((x) => String(x || '').trim());
  const correctOpt = String(b.correct_opt || 'A').toUpperCase();
  const qType = b.question_type === 'theory' ? 'theory' : 'practice';
  const diff = ['easy', 'medium', 'hard'].includes(b.difficulty) ? b.difficulty : 'medium';
  const explanation = String(b.explanation || '').trim();
  const imageUrl = b.image_url ? String(b.image_url).trim().slice(0, 520000) : null;

  if (![6, 7, 8, 9, 10].includes(grade) || !chapterId || !stem || opts.some((o) => !o)) {
    return jsonRes(c, { ok: false, error: 'Vui lòng nhập đầy đủ Lớp, Chương, Câu hỏi và 4 đáp án A/B/C/D.' }, 400);
  }
  if (new Set(opts.map((o) => o.toLowerCase())).size < 4) {
    return jsonRes(c, { ok: false, error: '4 đáp án A, B, C, D không được trùng nhau!' }, 400);
  }
  if (!['A', 'B', 'C', 'D'].includes(correctOpt)) {
    return jsonRes(c, { ok: false, error: 'Đáp án đúng phải là A, B, C hoặc D.' }, 400);
  }

  const pKey = `ADM_${grade}_${stem.toLowerCase().replace(/\d+/g, '#').slice(0, 50)}`;
  if (id) {
    await db
      .prepare(
        'UPDATE game_questions SET stem=?, opt_a=?, opt_b=?, opt_c=?, opt_d=?, correct_opt=?, question_type=?, difficulty=?, explanation=?, image_url=? WHERE id=?'
      )
      .bind(stem, opts[0], opts[1], opts[2], opts[3], correctOpt, qType, diff, explanation, imageUrl, id)
      .run();
    await audit(db, sub, 'admin', 'UPDATE_GAME_Q', id);
    return jsonRes(c, { ok: true, id });
  }
  const newId = makeId('GQ_CUS');
  await db
    .prepare(
      "INSERT INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, image_url, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'published')"
    )
    .bind(newId, grade, `CRS_KNTT_${grade}`, chapterId, chapterTitle, qType, diff, pKey, stem, opts[0], opts[1], opts[2], opts[3], correctOpt, explanation, imageUrl)
    .run();
  await audit(db, sub, 'admin', 'ADD_GAME_Q', newId);
  return jsonRes(c, { ok: true, id: newId });
});

app.post('/api/admin/game/question/bulk-import', async (c) => {
  const db = c.env.DB;
  const sub = c.get('adminSub');
  const b = await c.req.json();
  const grade = Number(b.grade);
  const chapterId = String(b.chapter_id || '').trim();
  const chapterTitle = String(b.chapter_title || '').trim() || chapterId;
  const items = Array.isArray(b.items) ? b.items.slice(0, 100) : [];
  if (![6, 7, 8, 9, 10].includes(grade) || !chapterId || items.length === 0) {
    return jsonRes(c, { ok: false, error: 'Thiếu thông tin Lớp/Chương hoặc danh sách câu hỏi.' }, 400);
  }

  const stmts = [];
  let skipped = 0;
  for (const it of items) {
    const stem = String(it.stem || '').trim();
    const opts = [it.opt_a, it.opt_b, it.opt_c, it.opt_d].map((x) => String(x || '').trim());
    const ans = String(it.correct_opt || 'A').toUpperCase();
    if (!stem || opts.some((o) => !o) || new Set(opts.map((o) => o.toLowerCase())).size < 4 || !['A', 'B', 'C', 'D'].includes(ans)) {
      skipped++;
      continue;
    }
    const qType = it.question_type === 'theory' ? 'theory' : 'practice';
    const diff = ['easy', 'medium', 'hard'].includes(it.difficulty) ? it.difficulty : 'medium';
    const pKey = `IMP_${grade}_${stem.toLowerCase().replace(/\d+/g, '#').slice(0, 50)}`;
    stmts.push(
      db
        .prepare(
          "INSERT INTO game_questions (id, grade, course_id, chapter_id, chapter_title, question_type, difficulty, pattern_key, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'published')"
        )
        .bind(makeId('GQ_IMP'), grade, `CRS_KNTT_${grade}`, chapterId, chapterTitle, qType, diff, pKey, stem, opts[0], opts[1], opts[2], opts[3], ans, String(it.explanation || '').trim())
    );
  }
  if (stmts.length > 0) await db.batch(stmts);
  await audit(db, sub, 'admin', 'BULK_IMPORT_GAME_Q', chapterId, 'OK', `Added=${stmts.length},Skipped=${skipped}`);
  return jsonRes(c, { ok: true, added: stmts.length, skipped });
});

app.post('/api/admin/game/question/delete', async (c) => {
  const db = c.env.DB;
  const sub = c.get('adminSub');
  const { id } = await c.req.json();
  if (!id) return jsonRes(c, { ok: false, error: 'Thiếu ID câu hỏi.' }, 400);
  await db.prepare('DELETE FROM game_questions WHERE id = ?').bind(String(id)).run();
  await audit(db, sub, 'admin', 'DELETE_GAME_Q', String(id));
  return jsonRes(c, { ok: true });
});

app.post('/api/admin/game/chapter/status', async (c) => {
  const db = c.env.DB;
  const sub = c.get('adminSub');
  const { chapterId, status } = await c.req.json();
  const nextSt = status === 'hidden' ? 'hidden' : 'published';
  if (!chapterId) return jsonRes(c, { ok: false, error: 'Thiếu chapterId' }, 400);
  await db.prepare('UPDATE game_questions SET status = ? WHERE chapter_id = ?').bind(nextSt, String(chapterId)).run();
  await audit(db, sub, 'admin', 'TOGGLE_GAME_CHAPTER', String(chapterId), 'OK', nextSt);
  return jsonRes(c, { ok: true });
});

// ============================================================================
// v27.0: PHÒNG LÝ THUYẾT CHẨN ĐOÁN & ĐỀ XUẤT VIDEO HỌC LẠI (/api/theory-lab/*)
// ============================================================================
function normalizeMathVi(text) {
  return String(text || '')
    .replace(/[đĐ]/g, 'd')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function cleanUnitPrefix(text) {
  return normalizeMathVi(text)
    .replace(/^(?:bai\s*\d+\s*[:.\-]?|chuong\s*[ivx0-9]+\s*[:.\-]?|cb\d+\s+|b\d+\s+\d+\s+\d+\s+)/i, '')
    .trim();
}

function extractTheoryKeywords(text) {
  const rawLower = String(text || '').toLowerCase();
  const bonus = [];
  if (/\\sqrt\s*\[\s*3\s*\]|can bac ba/.test(rawLower)) bonus.push('can', 'bac', 'ba');
  if (/\\sqrt/.test(rawLower)) bonus.push('can', 'bac', 'hai', 'can', 'thuc');
  if (/\\delta/.test(rawLower)) bonus.push('delta', 'phuong', 'trinh', 'bac', 'hai');
  if (/\\(?:sin|cos|tan|cot)\b/.test(rawLower)) bonus.push('ti', 'so', 'luong', 'giac', 'tam', 'giac', 'vuong');
  if (/\\parallel/.test(rawLower)) bonus.push('song', 'song');
  if (/\\perp/.test(rawLower)) bonus.push('vuong', 'goc');
  if (/\\(?:widehat|angle)/.test(rawLower)) bonus.push('goc', 'tam', 'giac');
  if (/\\pi\b/.test(rawLower)) bonus.push('duong', 'tron', 'hinh', 'tru', 'non', 'cau');
  if (/viete|vi-?et|x_1\s*\+\s*x_2|x_1\s*\.?\s*x_2/.test(rawLower)) bonus.push('viete', 'phuong', 'trinh', 'bac', 'hai');
  if (/ucln/.test(rawLower)) bonus.push('uoc', 'chung', 'lon', 'nhat');
  if (/bcnn/.test(rawLower)) bonus.push('boi', 'chung', 'nho', 'nhat');
  if (/y\s*=\s*ax\s*\+\s*b/.test(rawLower)) bonus.push('ham', 'so', 'bac', 'nhat', 'duong', 'thang');
  if (/y\s*=\s*ax\^2/.test(rawLower)) bonus.push('parabol', 'ham', 'so');
  if (/\(a\s*[+-]\s*b\)\^2|\(x\s*[+-]\s*\d+\)\^2|a\^2\s*-\s*b\^2/.test(rawLower)) {
    bonus.push('hang', 'dang', 'thuc');
  }
  if (/\^[0mn]/.test(rawLower)) bonus.push('luy', 'thua', 'so', 'mu');

  const stop = new Set([
    'cua', 'cho', 'voi', 'trong', 'la', 'bang', 'nao', 'sau', 'day', 'mot', 'cac', 'khi',
    'thi', 'duoc', 'khong', 'phai', 'dung', 'sai', 'hay', 'chon', 'cau', 'hoi', 'theo', 'neu',
    'va', 'hoac', 'bai', 'ma', 'nhu', 'de', 'tu', 'den', 'co', 'khac', 'luon', 'moi', 'chi',
    'tinh', 'chat', 'ket', 'qua', 'gia', 'tri', 'bieu', 'cong', 'thuc', 'dinh', 'ly', 'ket',
  ]);
  const baseWords = normalizeMathVi(text)
    .replace(/\\[a-z]+/g, ' ')
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 2 && !/^\d+$/.test(w) && !stop.has(w));
  return [...baseWords, ...bonus];
}

function buildMathConceptProfile(text, rawTitleForPhrase = '') {
  const words = extractTheoryKeywords(text);
  const unigrams = new Set(words);
  const bigrams = new Set();
  for (let i = 0; i < words.length - 1; i++) {
    bigrams.add(`${words[i]} ${words[i + 1]}`);
  }
  const cleanPhrase = rawTitleForPhrase
    ? cleanUnitPrefix(rawTitleForPhrase)
        .replace(/[^a-z0-9\s]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
    : '';
  const normalizedFull = normalizeMathVi(text)
    .replace(/\\[a-z]+/g, ' ')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return { unigrams, bigrams, cleanPhrase, normalizedFull };
}

async function getChapterDiagnosticUnits(db, chapterId) {
  const [lessonsRes, topicsRes, videosRes] = await Promise.all([
    db
      .prepare("SELECT id, title, sort_order FROM lessons WHERE chapter_id = ? AND status = 'published' ORDER BY sort_order ASC, title ASC")
      .bind(chapterId)
      .all(),
    db
      .prepare(
        `SELECT t.id, t.lesson_id, t.title, t.sort_order
         FROM topics t
         JOIN lessons l ON l.id = t.lesson_id AND l.status = 'published'
         WHERE l.chapter_id = ? AND t.status = 'published'
         ORDER BY l.sort_order ASC, t.sort_order ASC, t.title ASC`
      )
      .bind(chapterId)
      .all(),
    db
      .prepare(
        `SELECT v.id AS video_id, v.title AS video_title, v.topic_id, t.title AS topic_title,
                l.id AS lesson_id, l.title AS lesson_title,
                l.sort_order AS l_ord, t.sort_order AS t_ord, v.sort_order AS v_ord
         FROM videos v
         JOIN topics t ON t.id = v.topic_id AND t.status = 'published'
         JOIN lessons l ON l.id = t.lesson_id AND l.status = 'published'
         WHERE l.chapter_id = ? AND v.status = 'published'
         ORDER BY l.sort_order ASC, t.sort_order ASC, v.sort_order ASC`
      )
      .bind(chapterId)
      .all(),
  ]);

  const lessons = lessonsRes.results || [];
  const topics = topicsRes.results || [];
  const videos = videosRes.results || [];
  const useTopicUnits = lessons.length <= 1 && topics.length > 1;
  const videoToUnitId = new Map();
  const units = [];

  if (useTopicUnits) {
    for (let i = 0; i < topics.length; i++) {
      const tp = topics[i];
      const unitVids = videos.filter((v) => v.topic_id === tp.id);
      for (const v of unitVids) videoToUnitId.set(v.video_id, tp.id);
      const searchCorpus = `${cleanUnitPrefix(tp.title)} ${unitVids.map((v) => cleanUnitPrefix(v.video_title)).join(' ')}`;
      units.push({
        unit_id: tp.id,
        unit_title: tp.title,
        sort_order: i,
        videos: unitVids,
        profile: buildMathConceptProfile(searchCorpus, tp.title),
      });
    }
  } else {
    for (let i = 0; i < lessons.length; i++) {
      const ls = lessons[i];
      const lsTopics = topics.filter((t) => t.lesson_id === ls.id);
      const lsVids = videos.filter((v) => v.lesson_id === ls.id);
      for (const v of lsVids) videoToUnitId.set(v.video_id, ls.id);
      const searchCorpus = [
        cleanUnitPrefix(ls.title),
        ...lsTopics.map((t) => cleanUnitPrefix(t.title)),
        ...lsVids.map((v) => cleanUnitPrefix(v.video_title)),
      ].join(' ');
      units.push({
        unit_id: ls.id,
        unit_title: ls.title,
        sort_order: i,
        videos: lsVids,
        profile: buildMathConceptProfile(searchCorpus, ls.title),
      });
    }
  }

  return { useTopicUnits, units, videos, videoToUnitId };
}

function matchBestUnitForQuestion(questionText, unitContext) {
  const units = unitContext?.units || [];
  if (units.length === 0) {
    return { unit_id: '__general__', unit_title: 'Kiến thức tổng hợp Chương', score: 0 };
  }
  if (units.length === 1) {
    return { unit_id: units[0].unit_id, unit_title: units[0].unit_title, score: 10 };
  }

  const qProfile = buildMathConceptProfile(questionText);
  let best = null;
  let bestScore = 0;

  for (const unit of units) {
    let score = 0;
    if (unit.profile.cleanPhrase.length >= 5 && qProfile.normalizedFull.includes(unit.profile.cleanPhrase)) {
      score += 8;
    }
    for (const bg of qProfile.bigrams) {
      if (unit.profile.bigrams.has(bg)) score += 5;
    }
    for (const ug of qProfile.unigrams) {
      if (unit.profile.unigrams.has(ug)) score += 2;
    }
    if (
      score > bestScore ||
      (score === bestScore &&
        score > 0 &&
        best &&
        unit.videos.length > best.videos.length)
    ) {
      bestScore = score;
      best = unit;
    }
  }

  if (!best || bestScore < 2) {
    return { unit_id: '__general__', unit_title: 'Kiến thức tổng hợp Chương', score: 0 };
  }
  return { unit_id: best.unit_id, unit_title: best.unit_title, score: bestScore };
}

async function getTheoryLabActor(c) {
  const stuAuth = await requireStudentSession(c);
  if (!stuAuth.errorRes) {
    const enrollRows = await c.env.DB.prepare(
      "SELECT course_id, expires_at FROM enrollments WHERE user_id = ? AND status = 'active'"
    )
      .bind(stuAuth.user.id)
      .all();
    const allowedCourseIds = new Set(
      (enrollRows.results || []).filter((e) => !isExpiredDate(e.expires_at)).map((e) => e.course_id)
    );
    return { role: 'student', userId: stuAuth.user.id, allowedCourseIds };
  }
  const admAuth = await requireAdminSession(c);
  if (!admAuth.errorRes) {
    return { role: 'admin', userId: 'admin', allowedCourseIds: null };
  }
  return null;
}

app.get('/api/theory-lab/chapters', async (c) => {
  const actor = await getTheoryLabActor(c);
  if (!actor) return jsonRes(c, { ok: false, error: 'Vui lòng đăng nhập để mở Phòng Lý Thuyết.' }, 401);
  const db = c.env.DB;

  const coursesRes = await db
    .prepare("SELECT id, title, sort_order FROM courses WHERE status = 'published' ORDER BY sort_order ASC, title ASC")
    .all();
  const allowedCourses = (coursesRes.results || []).filter(
    (cr) => actor.allowedCourseIds === null || actor.allowedCourseIds.has(cr.id)
  );
  if (allowedCourses.length === 0) return jsonRes(c, { ok: true, courses: [] });

  const chaptersRes = await db
    .prepare("SELECT id, course_id, title, sort_order FROM chapters WHERE status = 'published' ORDER BY sort_order ASC, title ASC")
    .all();
  const fcCountsRes = await db.prepare('SELECT chapter_id, COUNT(*) AS cnt FROM chapter_flashcards GROUP BY chapter_id').all();
  const tqCountsRes = await db
    .prepare("SELECT chapter_id, COUNT(*) AS cnt FROM game_questions WHERE status = 'published' AND (question_type = 'theory' OR difficulty = 'easy') GROUP BY chapter_id")
    .all();
  const vidCountsRes = await db
    .prepare(
      `SELECT l.chapter_id, COUNT(v.id) AS cnt
       FROM videos v
       JOIN topics t ON t.id = v.topic_id AND t.status = 'published'
       JOIN lessons l ON l.id = t.lesson_id AND l.status = 'published'
       WHERE v.status = 'published'
       GROUP BY l.chapter_id`
    )
    .all();

  const resultsMap = new Map();
  if (actor.role === 'student') {
    const prevRes = await db
      .prepare('SELECT chapter_id, score, total, pct, passed, wrong_count, updated_at FROM theory_lab_results WHERE user_id = ?')
      .bind(actor.userId)
      .all();
    for (const r of prevRes.results || []) resultsMap.set(r.chapter_id, r);
  }

  const fcMap = new Map((fcCountsRes.results || []).map((r) => [r.chapter_id, Number(r.cnt || 0)]));
  const tqMap = new Map((tqCountsRes.results || []).map((r) => [r.chapter_id, Number(r.cnt || 0)]));
  const vidMap = new Map((vidCountsRes.results || []).map((r) => [r.chapter_id, Number(r.cnt || 0)]));

  const courses = allowedCourses
    .map((cr) => {
      const chs = (chaptersRes.results || [])
        .filter((ch) => ch.course_id === cr.id)
        .map((ch) => {
          const fcCnt = fcMap.get(ch.id) || 0;
          const tqCnt = tqMap.get(ch.id) || 0;
          const vidCnt = vidMap.get(ch.id) || 0;
          const last = resultsMap.get(ch.id) || null;
          return {
            id: ch.id,
            title: ch.title,
            flashcardCount: fcCnt,
            theoryQCount: tqCnt,
            totalPool: fcCnt + tqCnt,
            videoCount: vidCnt,
            lastResult: last
              ? {
                  score: Number(last.score),
                  total: Number(last.total),
                  pct: Number(last.pct),
                  passed: Boolean(last.passed),
                  wrongCount: Number(last.wrong_count),
                  updatedAt: last.updated_at,
                }
              : null,
          };
        })
        .filter((ch) => ch.totalPool > 0);
      return { id: cr.id, title: cr.title, chapters: chs };
    })
    .filter((cr) => cr.chapters.length > 0);

  return jsonRes(c, { ok: true, courses });
});

app.get('/api/theory-lab/quiz', async (c) => {
  const actor = await getTheoryLabActor(c);
  if (!actor) return jsonRes(c, { ok: false, error: 'Vui lòng đăng nhập.' }, 401);
  const chapterId = String(c.req.query('chapterId') || '').trim();
  const reqCount = Number(c.req.query('count') || 20);
  const targetCount = [20, 25, 30].includes(reqCount) ? reqCount : 20;
  if (!chapterId) return jsonRes(c, { ok: false, error: 'Thiếu mã Chương.' }, 400);

  const db = c.env.DB;
  const ch = await db
    .prepare(
      `SELECT ch.id, ch.title, ch.course_id, cr.title AS course_title
       FROM chapters ch
       JOIN courses cr ON cr.id = ch.course_id
       WHERE ch.id = ? AND ch.status = 'published' AND cr.status = 'published'`
    )
    .bind(chapterId)
    .first();
  if (!ch) return jsonRes(c, { ok: false, error: 'Không tìm thấy Chương.' }, 404);
  if (actor.allowedCourseIds !== null && !actor.allowedCourseIds.has(ch.course_id)) {
    return jsonRes(c, { ok: false, error: 'Em chưa được phân quyền học Chương này.' }, 403);
  }

  const [tqRows, fcRows, unitContext] = await Promise.all([
    db
      .prepare(
        `SELECT id, stem, opt_a, opt_b, opt_c, opt_d, correct_opt, explanation, question_type, difficulty
         FROM game_questions
         WHERE chapter_id = ? AND status = 'published'
         ORDER BY CASE WHEN question_type = 'theory' THEN 0 WHEN difficulty = 'easy' THEN 1 ELSE 2 END ASC, RANDOM()
         LIMIT 45`
      )
      .bind(chapterId)
      .all(),
    db
      .prepare('SELECT id, card_a, card_b FROM chapter_flashcards WHERE chapter_id = ? ORDER BY sort_order ASC')
      .bind(chapterId)
      .all(),
    getChapterDiagnosticUnits(db, chapterId),
  ]);
  const allFcs = fcRows.results || [];

  const candidates = [];
  const usedPrompts = new Set();

  // 1. Prioritize pure theory questions from game_questions
  for (const q of (tqRows.results || []).filter((r) => r.question_type === 'theory')) {
    if (candidates.length >= Math.max(targetCount * 2, 45)) break;
    const key = String(q.stem || '').trim().toLowerCase();
    if (!key || usedPrompts.has(key)) continue;
    usedPrompts.add(key);
    const optMap = { A: q.opt_a, B: q.opt_b, C: q.opt_c, D: q.opt_d };
    const corrKey = String(q.correct_opt || 'A').toUpperCase();
    const expl = q.explanation || `Đáp án đúng là ${optMap[corrKey] || ''}.`;
    const matchedUnit = matchBestUnitForQuestion(`${q.stem} ${optMap[corrKey] || ''} ${expl}`, unitContext);
    candidates.push({
      id: q.id,
      prompt: q.stem,
      options: [
        { key: 'A', text: q.opt_a },
        { key: 'B', text: q.opt_b },
        { key: 'C', text: q.opt_c },
        { key: 'D', text: q.opt_d },
      ],
      correctKey: corrKey,
      explanation: expl,
      cardFront: q.stem,
      cardBack: optMap[corrKey] || '',
      unitId: matchedUnit.unit_id,
      unitTitle: matchedUnit.unit_title,
      _priority: 0,
    });
  }

  // 2. Fill with chapter flashcards (MCQ & True/False)
  const shuffledFcs = [...allFcs].sort(() => Math.random() - 0.5);
  for (const fc of shuffledFcs) {
    if (candidates.length >= Math.max(targetCount * 2, 45)) break;
    const pKey = String(fc.card_a || '').trim().toLowerCase();
    if (!pKey || usedPrompts.has(pKey)) continue;
    usedPrompts.add(pKey);
    const matchedUnit = matchBestUnitForQuestion(`${fc.card_a} ${fc.card_b}`, unitContext);

    if (allFcs.length >= 4) {
      const distractors = allFcs
        .filter((x) => x.id !== fc.id && String(x.card_b).trim() !== String(fc.card_b).trim())
        .sort(() => Math.random() - 0.5)
        .slice(0, 3)
        .map((x) => String(x.card_b));
      if (distractors.length === 3) {
        const pool = [
          { text: String(fc.card_b), ok: true },
          ...distractors.map((d) => ({ text: d, ok: false })),
        ].sort(() => Math.random() - 0.5);
        const letters = ['A', 'B', 'C', 'D'];
        const correctIdx = pool.findIndex((x) => x.ok);
        candidates.push({
          id: `TL_FC_${fc.id}`,
          prompt: `Chọn nội dung lý thuyết / công thức đúng tương ứng với: ${fc.card_a}`,
          options: pool.map((p, i) => ({ key: letters[i], text: p.text })),
          correctKey: letters[correctIdx] || 'A',
          explanation: `${fc.card_a} $\\Longleftrightarrow$ ${fc.card_b}`,
          cardFront: fc.card_a,
          cardBack: fc.card_b,
          unitId: matchedUnit.unit_id,
          unitTitle: matchedUnit.unit_title,
          _priority: 1,
        });
        continue;
      }
    }

    const isTrue = Math.random() >= 0.45 || allFcs.length < 2;
    const wrongCard = allFcs.find((x) => x.id !== fc.id);
    const shownB = isTrue ? fc.card_b : wrongCard ? wrongCard.card_b : fc.card_b;
    candidates.push({
      id: `TL_TF_${fc.id}`,
      prompt: `Phát biểu sau ĐÚNG hay SAI? "${fc.card_a}" tương ứng với "${shownB}"`,
      options: [
        { key: 'A', text: 'ĐÚNG — Chuẩn kiến thức SGK' },
        { key: 'B', text: 'SAI — Ghép sai nội dung' },
      ],
      correctKey: isTrue ? 'A' : 'B',
      explanation: `Lý thuyết đúng: ${fc.card_a} $\\Longleftrightarrow$ ${fc.card_b}`,
      cardFront: fc.card_a,
      cardBack: fc.card_b,
      unitId: matchedUnit.unit_id,
      unitTitle: matchedUnit.unit_title,
      _priority: 1,
    });
  }

  // 3. Top up with easy/concept questions from the same chapter
  for (const q of (tqRows.results || []).filter((r) => r.question_type !== 'theory')) {
    if (candidates.length >= Math.max(targetCount * 2, 45)) break;
    const key = String(q.stem || '').trim().toLowerCase();
    if (!key || usedPrompts.has(key)) continue;
    usedPrompts.add(key);
    const optMap = { A: q.opt_a, B: q.opt_b, C: q.opt_c, D: q.opt_d };
    const corrKey = String(q.correct_opt || 'A').toUpperCase();
    const expl = q.explanation || `Đáp án đúng là ${optMap[corrKey] || ''}.`;
    const matchedUnit = matchBestUnitForQuestion(`${q.stem} ${optMap[corrKey] || ''} ${expl}`, unitContext);
    candidates.push({
      id: q.id,
      prompt: q.stem,
      options: [
        { key: 'A', text: q.opt_a },
        { key: 'B', text: q.opt_b },
        { key: 'C', text: q.opt_c },
        { key: 'D', text: q.opt_d },
      ],
      correctKey: corrKey,
      explanation: expl,
      cardFront: q.stem,
      cardBack: optMap[corrKey] || '',
      unitId: matchedUnit.unit_id,
      unitTitle: matchedUnit.unit_title,
      _priority: 2,
    });
  }

  // Distribute questions evenly across all units in the chapter using round-robin
  const buckets = new Map();
  for (const cItem of candidates) {
    if (!buckets.has(cItem.unitId)) buckets.set(cItem.unitId, []);
    buckets.get(cItem.unitId).push(cItem);
  }
  const bucketQueues = Array.from(buckets.values());
  const questions = [];
  let roundIdx = 0;
  while (questions.length < targetCount) {
    let addedInRound = false;
    for (const qList of bucketQueues) {
      if (questions.length >= targetCount) break;
      if (roundIdx < qList.length) {
        const { _priority, ...cleanQ } = qList[roundIdx];
        questions.push(cleanQ);
        addedInRound = true;
      }
    }
    if (!addedInRound) break;
    roundIdx++;
  }

  return jsonRes(c, {
    ok: true,
    chapter: { id: ch.id, title: ch.title, course_id: ch.course_id, course_title: ch.course_title },
    questions,
  });
});

app.post('/api/theory-lab/submit', async (c) => {
  const actor = await getTheoryLabActor(c);
  if (!actor) return jsonRes(c, { ok: false, error: 'Vui lòng đăng nhập.' }, 401);
  const body = await c.req.json().catch(() => ({}));
  const chapterId = String(body.chapterId || '').trim();
  const answers = Array.isArray(body.answers) ? body.answers.slice(0, 35) : [];
  if (!chapterId || answers.length === 0) {
    return jsonRes(c, { ok: false, error: 'Dữ liệu bài kiểm tra không hợp lệ.' }, 400);
  }

  const db = c.env.DB;
  const unitContext = await getChapterDiagnosticUnits(db, chapterId);
  const unitById = new Map(unitContext.units.map((u) => [u.unit_id, u]));
  const unitStatsMap = new Map();

  let score = 0;
  const wrongItems = [];
  for (const a of answers) {
    const chosen = String(a.chosenKey || '').toUpperCase();
    const correct = String(a.correctKey || '').toUpperCase();
    const isRight = Boolean(chosen && chosen === correct);

    const requestedUnitId = String(a.unitId || '').trim();
    const validUnit = requestedUnitId ? unitById.get(requestedUnitId) : null;
    const resolved = validUnit
      ? { unit_id: validUnit.unit_id, unit_title: validUnit.unit_title }
      : matchBestUnitForQuestion(
          `${a.prompt || ''} ${a.cardFront || ''} ${a.cardBack || ''} ${a.explanation || ''}`,
          unitContext
        );

    if (!unitStatsMap.has(resolved.unit_id)) {
      const unitMeta = unitById.get(resolved.unit_id);
      unitStatsMap.set(resolved.unit_id, {
        unit_id: resolved.unit_id,
        unit_title: resolved.unit_title,
        sort_order: unitMeta ? unitMeta.sort_order : 9999,
        correct: 0,
        total: 0,
        wrong: 0,
        unitVideos: unitMeta ? unitMeta.videos : [],
      });
    }
    const uStat = unitStatsMap.get(resolved.unit_id);
    uStat.total++;

    if (isRight) {
      score++;
      uStat.correct++;
    } else {
      uStat.wrong++;
      wrongItems.push({
        id: String(a.id || ''),
        prompt: String(a.prompt || ''),
        chosenKey: chosen || '—',
        correctKey: correct,
        explanation: String(a.explanation || ''),
        cardFront: String(a.cardFront || a.prompt || ''),
        cardBack: String(a.cardBack || a.explanation || ''),
        unitId: resolved.unit_id,
        unitTitle: resolved.unit_title,
      });
    }
  }
  const total = answers.length;
  const pct = Math.round((score / total) * 100);
  const passed = pct >= 80 ? 1 : 0;

  let prevPct = null;
  let deltaPct = 0;
  let improvementXp = 0;
  let theoryDiamondsEarned = 0;

  if (actor.role === 'student') {
    const prevRow = await db
      .prepare('SELECT pct, diamonds_awarded FROM theory_lab_results WHERE user_id = ? AND chapter_id = ? LIMIT 1')
      .bind(actor.userId, chapterId)
      .first()
      .catch(() => null);
    if (prevRow && prevRow.pct !== undefined && prevRow.pct !== null) {
      prevPct = Number(prevRow.pct);
      deltaPct = pct - prevPct;
      if (deltaPct > 0) {
        improvementXp = 15;
      }
    }
    const alreadyRewarded = Number(prevRow?.diamonds_awarded || 0) > 0;
    if (!alreadyRewarded) {
      theoryDiamondsEarned = 20;
    }

    await db
      .prepare(
        `INSERT INTO theory_lab_results (id, user_id, chapter_id, score, total, pct, passed, wrong_count, diamonds_awarded, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
         ON CONFLICT(user_id, chapter_id) DO UPDATE SET
           score = excluded.score,
           total = excluded.total,
           pct = excluded.pct,
           passed = MAX(theory_lab_results.passed, excluded.passed),
           wrong_count = excluded.wrong_count,
           diamonds_awarded = MAX(theory_lab_results.diamonds_awarded, excluded.diamonds_awarded),
           updated_at = CURRENT_TIMESTAMP`
      )
      .bind(makeId('TLRES'), actor.userId, chapterId, score, total, pct, passed, wrongItems.length, theoryDiamondsEarned > 0 ? 1 : Number(prevRow?.diamonds_awarded || 0))
      .run();

    if (improvementXp > 0 || theoryDiamondsEarned > 0) {
      await db.batch([
        db.prepare('INSERT OR IGNORE INTO game_student_wallet (user_id) VALUES (?)').bind(actor.userId),
        db
          .prepare('UPDATE game_student_wallet SET total_xp = total_xp + ?, diamonds = diamonds + ?, updated_at = CURRENT_TIMESTAMP WHERE user_id = ?')
          .bind(improvementXp, theoryDiamondsEarned, actor.userId),
      ]);
    }

    try {
      const chRow = await db.prepare('SELECT title FROM chapters WHERE id = ? LIMIT 1').bind(chapterId).first();
      await recordStudentActivity(
        db,
        actor.userId,
        'theory_submit',
        chapterId,
        `${chRow?.title || chapterId} (${pct}%)`,
        c.req.header('User-Agent') || ''
      );
    } catch {
      // Non-blocking activity log
    }
  }

  const watchedSet = new Set();
  if (actor.role === 'student') {
    const wRes = await db
      .prepare('SELECT video_id FROM video_progress WHERE user_id = ? AND watched = 1')
      .bind(actor.userId)
      .all();
    for (const w of wRes.results || []) watchedSet.add(w.video_id);
  }

  // Per-lesson/topic mastery breakdown (sorted weakest first)
  const lessonBreakdown = Array.from(unitStatsMap.values())
    .map((u) => {
      const uPct = u.total > 0 ? Math.round((u.correct / u.total) * 100) : 0;
      const status = uPct < 50 ? 'weak' : uPct < 80 ? 'review' : 'mastered';
      return {
        unit_id: u.unit_id,
        unit_title: u.unit_title,
        sort_order: u.sort_order,
        correct: u.correct,
        total: u.total,
        wrong: u.wrong,
        pct: uPct,
        status,
        videos: (u.unitVideos || []).slice(0, 3).map((v) => ({
          video_id: v.video_id,
          video_title: v.video_title,
          lesson_title: v.lesson_title,
          topic_title: v.topic_title,
          watched: watchedSet.has(v.video_id),
        })),
      };
    })
    .sort((a, b) => {
      if (a.pct !== b.pct) return a.pct - b.pct;
      if (a.wrong !== b.wrong) return b.wrong - a.wrong;
      const aGen = a.unit_id === '__general__' ? 1 : 0;
      const bGen = b.unit_id === '__general__' ? 1 : 0;
      if (aGen !== bGen) return aGen - bGen;
      return a.sort_order - b.sort_order;
    });

  const breakdownMap = new Map(lessonBreakdown.map((b) => [b.unit_id, b]));
  const wrongKeywords = new Set();
  for (const wi of wrongItems) {
    for (const kw of extractTheoryKeywords(`${wi.prompt} ${wi.cardFront} ${wi.cardBack}`)) {
      wrongKeywords.add(kw);
    }
  }

  const scoredVideos = (unitContext.videos || []).map((v) => {
    const vUnitId = unitContext.videoToUnitId.get(v.video_id) || v.lesson_id;
    const unitStat = breakdownMap.get(vUnitId) || null;
    const vTokens = new Set(extractTheoryKeywords(`${v.lesson_title} ${v.topic_title} ${v.video_title}`));
    let overlap = 0;
    for (const kw of wrongKeywords) {
      if (vTokens.has(kw)) overlap++;
    }
    const watched = watchedSet.has(v.video_id);
    const unitWrong = unitStat ? unitStat.wrong : 0;
    const unitPct = unitStat ? unitStat.pct : null;
    const rankScore =
      (unitWrong > 0 ? 50 + unitWrong * 100 + (100 - (unitPct ?? 100)) : 0) +
      overlap * 10 +
      (watched ? 0 : 6);
    const reason =
      unitWrong > 0 && unitStat
        ? `Em sai ${unitStat.wrong}/${unitStat.total} câu (đạt ${unitStat.pct}%) ở "${unitStat.unit_title}" — nên xem lại ngay`
        : overlap > 0
          ? 'Khớp trực tiếp kiến thức lý thuyết em vừa làm sai'
          : !watched
            ? 'Video trọng tâm trong chương em chưa xem'
            : 'Video củng cố lý thuyết của chương';
    return {
      video_id: v.video_id,
      video_title: v.video_title,
      lesson_title: v.lesson_title,
      topic_title: v.topic_title,
      unit_title: unitStat?.unit_title || (unitContext.useTopicUnits ? v.topic_title : v.lesson_title),
      lesson_pct: unitPct,
      wrong_in_lesson: unitWrong,
      watched,
      rankScore,
      reason,
    };
  });

  scoredVideos.sort((a, b) => b.rankScore - a.rankScore);
  const recommendedVideos = scoredVideos.slice(0, wrongItems.length > 0 ? 4 : 2);

  return jsonRes(c, {
    ok: true,
    diamondsEarned: theoryDiamondsEarned,
    score,
    total,
    pct,
    prevPct,
    deltaPct,
    improvementXp,
    passed: Boolean(passed),
    lessonBreakdown,
    wrongItems,
    recommendedVideos,
  });
});

// =========================================================================
// PLAN B (v39.0): 10-DAY STUDENT ACCESS LOGS & VIDEO WATCHERS ANALYTICS
// =========================================================================
function parseDeviceLabel(uaRaw) {
  const ua = String(uaRaw || '');
  if (!ua) return 'Không rõ thiết bị';
  const os = /iPhone/i.test(ua)
    ? 'iPhone'
    : /iPad/i.test(ua)
      ? 'iPad'
      : /Android/i.test(ua)
        ? 'Android'
        : /Windows/i.test(ua)
          ? 'Windows'
          : /Mac OS X|Macintosh/i.test(ua)
            ? 'macOS'
            : /Linux/i.test(ua)
              ? 'Linux'
              : 'Thiết bị';
  const browser = /Edg\//i.test(ua)
    ? 'Edge'
    : /Chrome\//i.test(ua) && !/Edg\//i.test(ua)
      ? 'Chrome'
      : /Safari\//i.test(ua) && !/Chrome\//i.test(ua)
        ? 'Safari'
        : /Firefox\//i.test(ua)
          ? 'Firefox'
          : 'Web';
  return `${os} • ${browser}`;
}

async function purgeExpiredAccessLogs(db) {
  try {
    await db
      .prepare("DELETE FROM student_access_logs WHERE created_at < datetime('now', '-10 days')")
      .run();
  } catch {
    // Table may not exist on older test DBs
  }
}

async function recordStudentActivity(db, userId, eventType, targetId, targetTitle, uaRaw) {
  if (!db || !userId) return;
  try {
    const deviceLabel = parseDeviceLabel(uaRaw);
    await db
      .prepare(
        `INSERT INTO student_access_logs (id, user_id, event_type, target_id, target_title, device_label, created_at)
         VALUES (?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)`
      )
      .bind(
        makeId('ALOG'),
        String(userId),
        String(eventType || 'activity').slice(0, 32),
        targetId ? String(targetId).slice(0, 80) : null,
        targetTitle ? String(targetTitle).slice(0, 180) : null,
        deviceLabel
      )
      .run();
    // Opportunistic 10-day cleanup (~1 in 15 writes) to keep D1 lean
    if (Math.random() < 0.07) {
      await purgeExpiredAccessLogs(db);
    }
  } catch {
    // Non-blocking
  }
}

app.get('/api/admin/analytics/video-watchers', async (c) => {
  const admin = await requireAdminSession(c);
  if (admin.errorRes) return admin.errorRes;
  const db = c.env.DB;
  const videoId = String(c.req.query('videoId') || '').trim();
  if (!videoId) return jsonRes(c, { ok: false, error: 'Thiếu mã videoId.' }, 400);

  try {
    const videoInfo = await db
      .prepare(
        `SELECT v.id AS video_id, v.title AS video_title, l.title AS lesson_title, ch.title AS chapter_title,
                cr.id AS course_id, cr.title AS course_title
         FROM videos v
         JOIN topics t ON t.id = v.topic_id
         JOIN lessons l ON l.id = t.lesson_id
         JOIN chapters ch ON ch.id = l.chapter_id
         JOIN courses cr ON cr.id = ch.course_id
         WHERE v.id = ?
         LIMIT 1`
      )
      .bind(videoId)
      .first();

    if (!videoInfo) return jsonRes(c, { ok: false, error: 'Không tìm thấy video.' }, 404);

    let rowsRes;
    try {
      rowsRes = await db
        .prepare(
          `SELECT u.id AS user_id, u.code, u.full_name, u.note, u.last_login_at, u.last_seen_at,
                  COALESCE(vp.watched, 0) AS watched, vp.last_opened_at, vp.updated_at AS progress_updated_at
           FROM enrollments e
           JOIN users u ON u.id = e.user_id
           LEFT JOIN video_progress vp ON vp.user_id = u.id AND vp.video_id = ?
           WHERE e.course_id = ? AND e.status = 'active' AND u.role = 'student' AND u.status <> 'deleted'
           ORDER BY COALESCE(vp.watched, 0) DESC, vp.last_opened_at DESC, u.code ASC`
        )
        .bind(videoId, videoInfo.course_id)
        .all();
    } catch (sqlErr) {
      console.error('[video-watchers] primary query failed, falling back:', sqlErr?.message || sqlErr);
      rowsRes = await db
        .prepare(
          `SELECT u.id AS user_id, u.code, u.full_name, u.note, u.last_login_at, NULL AS last_seen_at,
                  COALESCE(vp.watched, 0) AS watched, vp.last_opened_at, vp.updated_at AS progress_updated_at
           FROM enrollments e
           JOIN users u ON u.id = e.user_id
           LEFT JOIN video_progress vp ON vp.user_id = u.id AND vp.video_id = ?
           WHERE e.course_id = ? AND e.status = 'active' AND u.role = 'student' AND u.status <> 'deleted'
           ORDER BY COALESCE(vp.watched, 0) DESC, vp.last_opened_at DESC, u.code ASC`
        )
        .bind(videoId, videoInfo.course_id)
        .all();
    }

    const watched = [];
    const unwatched = [];
    for (const r of rowsRes.results || []) {
      const item = {
        user_id: r.user_id,
        code: r.code,
        full_name: r.full_name,
        note: r.note || '',
        watched: Number(r.watched) === 1,
        last_opened_at: r.last_opened_at || null,
        progress_updated_at: r.progress_updated_at || null,
        last_login_at: r.last_login_at || null,
        last_seen_at: r.last_seen_at || null,
      };
      if (item.watched || item.last_opened_at) {
        watched.push(item);
      } else {
        unwatched.push(item);
      }
    }

    return jsonRes(c, {
      ok: true,
      video: videoInfo,
      totalEnrolled: watched.length + unwatched.length,
      watched,
      unwatched,
    });
  } catch (err) {
    console.error('[video-watchers] error:', err?.message || err);
    return jsonRes(c, { ok: false, error: 'Không tải được danh sách học sinh xem video.' }, 500);
  }
});

app.get('/api/admin/analytics/login-history', async (c) => {
  const admin = await requireAdminSession(c);
  if (admin.errorRes) return admin.errorRes;
  const db = c.env.DB;

  try {
    let studentsRes;
    try {
      studentsRes = await db
        .prepare(
          `SELECT id, code, full_name, note, status, last_login_at, last_seen_at
           FROM users
           WHERE role = 'student' AND status <> 'deleted'
           ORDER BY code ASC`
        )
        .all();
    } catch (sqlErr) {
      console.error('[login-history] primary students query failed, falling back:', sqlErr?.message || sqlErr);
      studentsRes = await db
        .prepare(
          `SELECT id, code, full_name, note, status, last_login_at, NULL AS last_seen_at
           FROM users
           WHERE role = 'student' AND status <> 'deleted'
           ORDER BY code ASC`
        )
        .all();
    }

    const [enrollRes, coursesRes, logins10dRes, lastDeviceRes] = await Promise.all([
      db
        .prepare(
          `SELECT e.user_id, e.course_id, cr.title AS course_title
           FROM enrollments e
           JOIN courses cr ON cr.id = e.course_id
           WHERE e.status = 'active'
           ORDER BY cr.sort_order ASC, cr.title ASC`
        )
        .all()
        .catch(() => ({ results: [] })),
      db
        .prepare('SELECT id, title FROM courses ORDER BY sort_order ASC, title ASC')
        .all()
        .catch(() => ({ results: [] })),
      db
        .prepare(
          `SELECT user_id, COUNT(*) AS logins_10d
           FROM student_access_logs
           WHERE event_type = 'login' AND created_at >= datetime('now', '-10 days')
           GROUP BY user_id`
        )
        .all()
        .catch(() => ({ results: [] })),
      db
        .prepare(
          `SELECT user_id, device_label
           FROM (
             SELECT user_id, device_label,
                    ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY created_at DESC, id DESC) AS rn
             FROM student_access_logs
             WHERE device_label IS NOT NULL AND device_label <> ''
           )
           WHERE rn = 1`
        )
        .all()
        .catch(() => ({ results: [] })),
    ]);

    const enrollMap = new Map();
    for (const r of enrollRes.results || []) {
      let entry = enrollMap.get(r.user_id);
      if (!entry) {
        entry = { ids: [], titles: [], seen: new Set() };
        enrollMap.set(r.user_id, entry);
      }
      if (r.course_id && !entry.seen.has(r.course_id)) {
        entry.seen.add(r.course_id);
        entry.ids.push(r.course_id);
        entry.titles.push(r.course_title || r.course_id);
      }
    }

    const logins10dMap = new Map();
    for (const r of logins10dRes.results || []) {
      logins10dMap.set(r.user_id, Number(r.logins_10d || 0));
    }

    const deviceMap = new Map();
    for (const r of lastDeviceRes.results || []) {
      if (r.user_id && r.device_label) {
        deviceMap.set(r.user_id, r.device_label);
      }
    }

    let loggedInCount = 0;
    let logins10dTotal = 0;
    const items = (studentsRes.results || []).map((u) => {
      const enrollInfo = enrollMap.get(u.id);
      const lastLoginAt = u.last_login_at || null;
      const lastSeenAt = u.last_seen_at || null;
      const logins10d = Number(logins10dMap.get(u.id) || 0);
      if (lastLoginAt || lastSeenAt) loggedInCount += 1;
      logins10dTotal += logins10d;
      return {
        user_id: u.id,
        code: u.code,
        full_name: u.full_name,
        note: u.note || '',
        status: u.status,
        course_ids: enrollInfo ? enrollInfo.ids : [],
        course_titles: enrollInfo ? enrollInfo.titles : [],
        last_login_at: lastLoginAt,
        last_seen_at: lastSeenAt,
        logins_10d: logins10d,
        last_device: deviceMap.get(u.id) || null,
      };
    });

    items.sort((a, b) => {
      const ta = a.last_login_at || a.last_seen_at || '';
      const tb = b.last_login_at || b.last_seen_at || '';
      if (ta !== tb) return tb.localeCompare(ta);
      return String(a.code || '').localeCompare(String(b.code || ''));
    });

    const courses = (coursesRes.results || []).map((cr) => ({
      id: cr.id,
      title: cr.title,
    }));

    return jsonRes(c, {
      ok: true,
      items,
      courses,
      summary: {
        totalStudents: items.length,
        loggedInCount,
        neverLoggedInCount: items.length - loggedInCount,
        logins10dTotal,
      },
    });
  } catch (err) {
    console.error('[login-history] error:', err?.message || err);
    return jsonRes(c, { ok: false, error: 'Không tải được lịch sử đăng nhập học sinh.' }, 500);
  }
});

app.get('/api/admin/students/:userId/activity', async (c) => {
  const admin = await requireAdminSession(c);
  if (admin.errorRes) return admin.errorRes;
  const db = c.env.DB;
  const userId = String(c.req.param('userId') || '').trim();
  if (!userId) return jsonRes(c, { ok: false, error: 'Thiếu mã học sinh.' }, 400);

  try {
    let student;
    try {
      student = await db
        .prepare(
          `SELECT id, code, full_name, note, status, expires_at, last_login_at, last_seen_at, created_at
           FROM users WHERE id = ? AND role = 'student' LIMIT 1`
        )
        .bind(userId)
        .first();
    } catch (sqlErr) {
      console.error('[student-activity] primary student query failed, falling back:', sqlErr?.message || sqlErr);
      student = await db
        .prepare(
          `SELECT id, code, full_name, note, status, expires_at, last_login_at, NULL AS last_seen_at, created_at
           FROM users WHERE id = ? AND role = 'student' LIMIT 1`
        )
        .bind(userId)
        .first();
    }
    if (!student) return jsonRes(c, { ok: false, error: 'Không tìm thấy tài khoản học sinh.' }, 404);

    const [logsRes, videosRes, theoryRes, walletRow] = await Promise.all([
      db
        .prepare(
          `SELECT id, event_type, target_id, target_title, device_label, created_at
           FROM student_access_logs
           WHERE user_id = ? AND created_at >= datetime('now', '-10 days')
           ORDER BY created_at DESC
           LIMIT 80`
        )
        .bind(userId)
        .all()
        .catch(() => ({ results: [] })),
      db
        .prepare(
          `SELECT vp.video_id, vp.watched, vp.last_opened_at, vp.updated_at,
                  v.title AS video_title, l.title AS lesson_title, cr.title AS course_title
           FROM video_progress vp
           JOIN videos v ON v.id = vp.video_id
           JOIN topics t ON t.id = v.topic_id
           JOIN lessons l ON l.id = t.lesson_id
           JOIN chapters ch ON ch.id = l.chapter_id
           JOIN courses cr ON cr.id = ch.course_id
           WHERE vp.user_id = ?
           ORDER BY COALESCE(vp.last_opened_at, vp.updated_at) DESC
           LIMIT 100`
        )
        .bind(userId)
        .all()
        .catch(() => ({ results: [] })),
      db
        .prepare(
          `SELECT r.chapter_id, r.score, r.total, r.pct, r.passed, r.wrong_count, r.updated_at,
                  ch.title AS chapter_title, cr.title AS course_title
           FROM theory_lab_results r
           JOIN chapters ch ON ch.id = r.chapter_id
           JOIN courses cr ON cr.id = ch.course_id
           WHERE r.user_id = ?
           ORDER BY r.updated_at DESC
           LIMIT 50`
        )
        .bind(userId)
        .all()
        .catch(() => ({ results: [] })),
      db
        .prepare('SELECT total_xp, diamonds, checkin_streak FROM game_student_wallet WHERE user_id = ? LIMIT 1')
        .bind(userId)
        .first()
        .catch(() => null),
    ]);

    return jsonRes(c, {
      ok: true,
      student,
      wallet: {
        totalXp: Number(walletRow?.total_xp || 0),
        diamonds: Number(walletRow?.diamonds || 0),
        checkinStreak: Number(walletRow?.checkin_streak || 0),
      },
      logs: logsRes.results || [],
      videos: (videosRes.results || []).map((v) => ({
        ...v,
        watched: Number(v.watched) === 1,
      })),
      theoryResults: (theoryRes.results || []).map((r) => ({
        ...r,
        passed: Number(r.passed) === 1,
      })),
    });
  } catch (err) {
    console.error('[student-activity] error:', err?.message || err);
    return jsonRes(c, { ok: false, error: 'Không tải được lịch sử truy cập học sinh.' }, 500);
  }
});

// ================= ADMIN DIRECT MESSAGES =================

app.get('/api/admin/dm/threads', async (c) => {
  const db = c.env.DB;
  await purgeExpiredAttachmentsAndDms(db);

  const [studentsRes, enrollRes, dmRes] = await db.batch([
    db.prepare(
      `SELECT id, code, full_name, status
       FROM users
       WHERE role = 'student' AND status <> 'deleted'
       ORDER BY full_name ASC, code ASC`
    ),
    db
      .prepare(
        `SELECT e.user_id, c.id AS course_id, c.title AS course_title
         FROM enrollments e
         JOIN courses c ON c.id = e.course_id
         WHERE e.status = 'active'`
      ),
    db.prepare(
      `SELECT id, student_id, sender_role, message, attachment_ids_json, read_by_admin, created_at
       FROM direct_messages
       WHERE expires_at > datetime('now')
       ORDER BY created_at DESC`
    ),
  ]);

  const gradeByUser = new Map();
  for (const er of enrollRes.results || []) {
    if (gradeByUser.has(er.user_id)) continue;
    const m = `${er.course_title || ''} ${er.course_id || ''}`.match(/\b([6-9])\b|([6-9])/);
    if (m) {
      gradeByUser.set(er.user_id, m[1] || m[2]);
    }
  }

  const dmStatsByStudent = new Map();
  for (const dm of dmRes.results || []) {
    let st = dmStatsByStudent.get(dm.student_id);
    if (!st) {
      const hasAtt = parseAttachmentIdsJson(dm.attachment_ids_json).length > 0;
      st = {
        last_message: dm.message || (hasAtt ? '[Tệp đính kèm]' : ''),
        last_at: dm.created_at,
        unread_count: 0,
      };
      dmStatsByStudent.set(dm.student_id, st);
    }
    if (dm.sender_role === 'student' && Number(dm.read_by_admin) === 0) {
      st.unread_count += 1;
    }
  }

  const threads = (studentsRes.results || []).map((s) => {
    const stat = dmStatsByStudent.get(s.id);
    return {
      id: s.id,
      student_id: s.id,
      code: s.code,
      full_name: s.full_name,
      grade: gradeByUser.get(s.id) || '',
      last_message: stat ? stat.last_message : '',
      last_at: stat ? stat.last_at : null,
      unread_count: stat ? stat.unread_count : 0,
    };
  });

  threads.sort((a, b) => {
    if (b.unread_count !== a.unread_count) return b.unread_count - a.unread_count;
    if (a.last_at && b.last_at && a.last_at !== b.last_at) return b.last_at.localeCompare(a.last_at);
    if (a.last_at && !b.last_at) return -1;
    if (!a.last_at && b.last_at) return 1;
    return String(a.full_name || '').localeCompare(String(b.full_name || ''));
  });

  return jsonRes(c, { ok: true, threads });
});

app.get('/api/admin/dm/messages', async (c) => {
  const db = c.env.DB;
  await purgeExpiredAttachmentsAndDms(db);

  const studentId = String(c.req.query('studentId') || '').trim();
  if (!studentId) {
    return jsonRes(c, { ok: false, error: 'Thiếu studentId.' }, 400);
  }

  const res = await db
    .prepare(
      `SELECT id, student_id, sender_role, sender_id, sender_name, message, attachment_ids_json, read_by_student, read_by_admin, created_at, expires_at
       FROM direct_messages
       WHERE student_id = ? AND expires_at > datetime('now')
       ORDER BY created_at ASC`
    )
    .bind(studentId)
    .all();

  await db
    .prepare(
      `UPDATE direct_messages SET read_by_admin = 1
       WHERE student_id = ? AND sender_role = 'student' AND read_by_admin = 0`
    )
    .bind(studentId)
    .run();

  const rows = res.results || [];
  const allAttIds = rows.flatMap((r) => parseAttachmentIdsJson(r.attachment_ids_json));
  const attMap = await fetchAttachmentMetadataMap(db, allAttIds);

  const messages = rows.map((r) => ({
    id: r.id,
    student_id: r.student_id,
    sender_role: r.sender_role,
    sender_id: r.sender_id,
    sender_name: r.sender_name,
    message: r.message,
    attachments: parseAttachmentIdsJson(r.attachment_ids_json).map((aid) => attMap.get(aid)).filter(Boolean),
    read_by_student: Number(r.read_by_student || 0),
    read_by_admin: 1,
    created_at: r.created_at,
    expires_at: r.expires_at,
  }));

  return jsonRes(c, { ok: true, messages });
});

app.post('/api/admin/dm/send', async (c) => {
  const db = c.env.DB;
  await purgeExpiredAttachmentsAndDms(db);
  const adminSub = c.get('adminSub') || 'admin';

  let body;
  try {
    body = await c.req.json();
  } catch {
    return jsonRes(c, { ok: false, error: 'Dữ liệu JSON không hợp lệ.' }, 400);
  }

  const rawIds = [];
  if (Array.isArray(body.studentIds)) {
    for (const sid of body.studentIds) rawIds.push(sid);
  }
  if (body.studentId) {
    rawIds.push(body.studentId);
  }
  const targetStudentIds = Array.from(new Set(rawIds.map((x) => String(x || '').trim()).filter(Boolean)));
  if (targetStudentIds.length === 0) {
    return jsonRes(c, { ok: false, error: 'Vui lòng chọn ít nhất 1 học sinh để gửi tin nhắn.' }, 400);
  }
  if (targetStudentIds.length > 100) {
    return jsonRes(c, { ok: false, error: 'Chỉ được gửi tối đa 100 học sinh mỗi lần.' }, 400);
  }

  const message = String(body.message || '').trim();
  if (message.length > 2000) {
    return jsonRes(c, { ok: false, error: 'Tin nhắn tối đa 2000 ký tự.' }, 400);
  }

  const attCheck = normalizeAttachmentIdsInput(body.attachmentIds);
  if (!attCheck.ok) return jsonRes(c, { ok: false, error: attCheck.error }, 400);
  const attachmentIds = attCheck.ids;

  if (!message && attachmentIds.length === 0) {
    return jsonRes(c, { ok: false, error: 'Vui lòng nhập nội dung tin nhắn hoặc đính kèm tệp.' }, 400);
  }

  const attachmentIdsJson = JSON.stringify(attachmentIds);
  const nowIso = new Date().toISOString();
  const expiresIso = new Date(Date.now() + 10 * 24 * 3600 * 1000).toISOString();

  const stmts = [];
  const createdMessages = [];
  for (const sid of targetStudentIds) {
    const id = makeId('DM');
    stmts.push(
      db
        .prepare(
          `INSERT INTO direct_messages (id, student_id, sender_role, sender_id, sender_name, message, attachment_ids_json, read_by_student, read_by_admin, expires_at)
           VALUES (?, ?, 'admin', ?, 'Giáo viên', ?, ?, 0, 1, datetime('now', '+10 days'))`
        )
        .bind(id, sid, adminSub, message, attachmentIdsJson)
    );
    createdMessages.push({
      id,
      student_id: sid,
      sender_role: 'admin',
      sender_id: adminSub,
      sender_name: 'Giáo viên',
      message,
      read_by_student: 0,
      read_by_admin: 1,
      created_at: nowIso,
      expires_at: expiresIso,
    });
  }

  await db.batch(stmts);

  const attMap = await fetchAttachmentMetadataMap(db, attachmentIds);
  const attachments = attachmentIds.map((aid) => attMap.get(aid)).filter(Boolean);
  for (const msg of createdMessages) {
    msg.attachments = attachments;
  }

  return jsonRes(c, {
    ok: true,
    sentCount: createdMessages.length,
    messages: createdMessages,
  });
});

app.post('/api/admin/dm/delete', async (c) => {
  const db = c.env.DB;
  let body;
  try {
    body = await c.req.json();
  } catch {
    return jsonRes(c, { ok: false, error: 'Dữ liệu JSON không hợp lệ.' }, 400);
  }
  const messageId = String(body.messageId || '').trim();
  if (!messageId) {
    return jsonRes(c, { ok: false, error: 'Thiếu messageId.' }, 400);
  }
  await db.prepare('DELETE FROM direct_messages WHERE id = ?').bind(messageId).run();
  return jsonRes(c, { ok: true });
});

// ================= GEMINI AI ROTATOR & AZOTA EXAM ROOM (v127.0) =================
function computeExamAvailability(exam) {
  if (!exam || exam.status !== 'published') return 'draft';
  const nowMs = Date.now();
  if (exam.open_at) {
    const openMs = Date.parse(String(exam.open_at));
    if (Number.isFinite(openMs) && nowMs < openMs) return 'upcoming';
  }
  if (exam.close_at) {
    const closeMs = Date.parse(String(exam.close_at));
    if (Number.isFinite(closeMs) && nowMs > closeMs) return 'closed';
  }
  return 'open';
}

function safeParseJsonArray(raw, fallback = []) {
  try {
    const parsed = JSON.parse(String(raw || '[]'));
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function stripQuestionAnswers(questions) {
  return (Array.isArray(questions) ? questions : []).map((q) => ({
    id: String(q.id || ''),
    type: q.type === 'essay' ? 'essay' : 'mcq',
    points: Number(q.points) || 0,
    prompt: String(q.prompt || ''),
    options: Array.isArray(q.options) ? q.options.map((o) => String(o)) : [],
    diagram: q.diagram && typeof q.diagram === 'object' ? q.diagram : null,
  }));
}

app.get('/api/admin/ai/config', async (c) => {
  const db = c.env.DB;
  const activeModel = await getActiveGeminiModel(db);
  const [modelsRow, syncRow, keysRes] = await db.batch([
    db.prepare("SELECT value FROM ai_settings WHERE key = 'available_models_json'"),
    db.prepare("SELECT value FROM ai_settings WHERE key = 'last_models_sync_at'"),
    db.prepare(
      `SELECT id, label, key_mask, enabled, priority, usage_count, error_count, last_status, last_error, last_used_at, created_at
       FROM ai_gemini_keys
       ORDER BY priority DESC, id ASC`
    ),
  ]);
  const availableModels = safeParseJsonArray(modelsRow?.results?.[0]?.value, [
    'gemini-2.5-flash',
    'gemini-2.5-pro',
    'gemini-2.0-flash',
  ]);
  const lastSyncedAt = String(syncRow?.results?.[0]?.value || '');
  return jsonRes(c, {
    ok: true,
    activeModel,
    availableModels,
    lastSyncedAt,
    keys: keysRes?.results || [],
  });
});

app.post('/api/admin/ai/keys', async (c) => {
  const db = c.env.DB;
  let body;
  try {
    body = await c.req.json();
  } catch {
    return jsonRes(c, { ok: false, error: 'Dữ liệu JSON không hợp lệ.' }, 400);
  }
  const rawText = String(body.keysText || body.apiKey || '').trim();
  const label = String(body.label || '').trim().slice(0, 80);
  const priority = Number.isFinite(Number(body.priority)) ? Number(body.priority) : 0;

  const candidates = rawText
    .split(/[\r\n,;]+/)
    .map((s) => s.trim())
    .filter((s) => s.length >= 12);

  if (!candidates.length) {
    return jsonRes(c, { ok: false, error: 'Không tìm thấy API Key hợp lệ.' }, 400);
  }

  let addedCount = 0;
  for (const k of candidates) {
    const mask = maskApiKey(k);
    const res = await db
      .prepare(
        'INSERT OR IGNORE INTO ai_gemini_keys (label, api_key, key_mask, enabled, priority) VALUES (?, ?, ?, 1, ?)'
      )
      .bind(label, k, mask, priority)
      .run();
    if (res?.meta?.changes > 0) addedCount += 1;
  }

  return jsonRes(c, { ok: true, addedCount });
});

app.patch('/api/admin/ai/keys/:id', async (c) => {
  const db = c.env.DB;
  const id = Number(c.req.param('id'));
  if (!Number.isInteger(id) || id <= 0) {
    return jsonRes(c, { ok: false, error: 'ID key không hợp lệ.' }, 400);
  }
  let body;
  try {
    body = await c.req.json();
  } catch {
    return jsonRes(c, { ok: false, error: 'Dữ liệu JSON không hợp lệ.' }, 400);
  }
  const updates = [];
  const binds = [];
  if (typeof body.enabled === 'boolean' || body.enabled === 0 || body.enabled === 1) {
    updates.push('enabled = ?');
    binds.push(body.enabled ? 1 : 0);
  }
  if (body.priority !== undefined && Number.isFinite(Number(body.priority))) {
    updates.push('priority = ?');
    binds.push(Number(body.priority));
  }
  if (typeof body.label === 'string') {
    updates.push('label = ?');
    binds.push(body.label.trim().slice(0, 80));
  }
  if (!updates.length) {
    return jsonRes(c, { ok: false, error: 'Không có trường cần cập nhật.' }, 400);
  }
  binds.push(id);
  await db.prepare(`UPDATE ai_gemini_keys SET ${updates.join(', ')} WHERE id = ?`).bind(...binds).run();
  return jsonRes(c, { ok: true });
});

app.delete('/api/admin/ai/keys/:id', async (c) => {
  const db = c.env.DB;
  const id = Number(c.req.param('id'));
  if (!Number.isInteger(id) || id <= 0) {
    return jsonRes(c, { ok: false, error: 'ID key không hợp lệ.' }, 400);
  }
  await db.prepare('DELETE FROM ai_gemini_keys WHERE id = ?').bind(id).run();
  return jsonRes(c, { ok: true });
});

app.post('/api/admin/ai/models/refresh', async (c) => {
  const result = await refreshGeminiModels(c.env.DB);
  return jsonRes(c, result, result.ok ? 200 : 502);
});

app.post('/api/admin/ai/models/select', async (c) => {
  const db = c.env.DB;
  let body;
  try {
    body = await c.req.json();
  } catch {
    return jsonRes(c, { ok: false, error: 'Dữ liệu JSON không hợp lệ.' }, 400);
  }
  const model = String(body.model || '').trim();
  if (!model || !model.startsWith('gemini-')) {
    return jsonRes(c, { ok: false, error: 'Tên mô hình Gemini không hợp lệ.' }, 400);
  }
  await db
    .prepare(
      "INSERT INTO ai_settings (key, value, updated_at) VALUES ('active_model', ?, datetime('now')) ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = datetime('now')"
    )
    .bind(model)
    .run();
  return jsonRes(c, { ok: true, activeModel: model });
});

app.get('/api/admin/exams', async (c) => {
  const db = c.env.DB;
  const [res, coursesRes] = await Promise.all([
    db
      .prepare(
        `SELECT e.*,
          (SELECT COUNT(*) FROM azota_submissions s WHERE s.exam_id = e.id) AS submission_count
         FROM azota_exams e
         ORDER BY e.updated_at DESC, e.id DESC`
      )
      .all(),
    db
      .prepare(`SELECT id, title, sort_order, status FROM courses ORDER BY sort_order ASC, id ASC`)
      .all()
      .catch(() => ({ results: [] })),
  ]);
  const courses = (coursesRes?.results || []).map((cr) => ({
    id: cr.id,
    title: cr.title,
    sort_order: cr.sort_order,
    status: cr.status,
  }));
  const courseTitleMap = new Map(courses.map((cr) => [cr.id, cr.title]));
  const exams = (res?.results || []).map((e) => {
    const qs = safeParseJsonArray(e.questions_json);
    const mcqCount = qs.filter((q) => q.type === 'mcq').length;
    const essayCount = qs.filter((q) => q.type === 'essay').length;
    const examMode = e.exam_mode || 'teacher_graded';
    const courseId = e.course_id || '';
    return {
      ...e,
      questions: qs,
      availability: computeExamAvailability(e),
      examMode,
      exam_mode: examMode,
      examCategory: e.exam_category || 'general',
      exam_category: e.exam_category || 'general',
      courseId,
      course_id: courseId,
      courseTitle: courseTitleMap.get(courseId) || '',
      durationMinutes: Number(e.duration_minutes) || 45,
      mcqCount,
      mcq_count: mcqCount,
      essayCount,
      essay_count: essayCount,
      totalMcqPoints: Number(e.total_mcq_points) || 0,
      mcq_max_score: Number(e.total_mcq_points) || 0,
      totalEssayPoints: Number(e.total_essay_points) || 0,
      essay_max_score: Number(e.total_essay_points) || 0,
      hasExamFile: Boolean(e.exam_file_data),
      examFileName: e.exam_file_name || '',
      examFileMime: e.exam_file_mime || '',
      hasAnswerFile: Boolean(e.answer_file_data),
      answerFileName: e.answer_file_name || '',
      answerFileMime: e.answer_file_mime || '',
    };
  });
  return jsonRes(c, { ok: true, exams, courses });
});

function validateExamFileData(raw) {
  const s = String(raw || '').trim();
  if (!s) return { ok: true, value: '' };
  if (s.startsWith('https://')) {
    if (s.length > 2048) return { ok: false, error: 'Liên kết tệp quá dài.' };
    return { ok: true, value: s };
  }
  const m = /^data:([a-zA-Z0-9.+/-]+);base64,([A-Za-z0-9+/=]+)$/.exec(s);
  if (!m) {
    return { ok: false, error: 'Định dạng tệp không hợp lệ (chỉ hỗ trợ PDF/Ảnh/Word hoặc link https://).' };
  }
  const approxBytes = Math.floor((m[2].length * 3) / 4);
  if (approxBytes > 2516582) {
    return { ok: false, error: 'Tệp đính kèm không được vượt quá 2,4 MB.' };
  }
  return { ok: true, value: s };
}

function serveExamFileResponse(c, fileData, fileName, fileMime) {
  const raw = String(fileData || '').trim();
  if (!raw) return jsonRes(c, { ok: false, error: 'Chưa có tệp đính kèm.' }, 404);
  if (raw.startsWith('https://')) {
    return c.redirect(raw, 302);
  }
  const m = /^data:([a-zA-Z0-9.+/-]+);base64,([A-Za-z0-9+/=]+)$/.exec(raw);
  if (!m) return jsonRes(c, { ok: false, error: 'Dữ liệu tệp không hợp lệ.' }, 400);
  const binStr = atob(m[2]);
  const bytes = new Uint8Array(binStr.length);
  for (let i = 0; i < binStr.length; i++) bytes[i] = binStr.charCodeAt(i);
  const mime = String(fileMime || m[1] || 'application/octet-stream');
  const safeName = String(fileName || 'tai-lieu').replace(/["\r\n]/g, '_');
  return new Response(bytes, {
    status: 200,
    headers: {
      'Content-Type': mime,
      'Content-Disposition': `inline; filename="${safeName}"`,
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': 'no-store',
    },
  });
}

app.post('/api/admin/exams', async (c) => {
  const db = c.env.DB;
  let body;
  try {
    body = await c.req.json();
  } catch {
    return jsonRes(c, { ok: false, error: 'Dữ liệu JSON không hợp lệ.' }, 400);
  }
  const title = String(body.title || '').trim();
  if (!title) {
    return jsonRes(c, { ok: false, error: 'Vui lòng nhập tiêu đề đề thi.' }, 400);
  }
  const courseId = String(body.courseId || body.course_id || '').trim();
  const grade = String(body.grade || 'Toán 9').trim();
  const subject = String(body.subject || 'Toán THCS').trim();
  const description = String(body.description || '').trim();
  const durationMinutes = Math.max(
    5,
    Math.min(240, Number(body.durationMinutes ?? body.duration_min ?? body.duration_minutes) || 45)
  );
  const openAt = body.openAt || body.open_at ? String(body.openAt || body.open_at).trim() : null;
  const closeAt = body.closeAt || body.close_at ? String(body.closeAt || body.close_at).trim() : null;
  const status = body.status === 'draft' ? 'draft' : 'published';
  const examMode = body.examMode === 'self_practice' ? 'self_practice' : 'teacher_graded';
  const examCategory = ['chapter', 'semester', 'general'].includes(String(body.examCategory || body.exam_category || ''))
    ? String(body.examCategory || body.exam_category)
    : 'general';
  const examFileCheck = validateExamFileData(body.examFileData);
  if (!examFileCheck.ok) return jsonRes(c, { ok: false, error: examFileCheck.error }, 400);
  const answerFileCheck = validateExamFileData(body.answerFileData);
  if (!answerFileCheck.ok) return jsonRes(c, { ok: false, error: answerFileCheck.error }, 400);

  const examFileName = String(body.examFileName || '').trim().slice(0, 180);
  const examFileMime = String(body.examFileMime || '').trim().slice(0, 120);
  const answerFileName = String(body.answerFileName || '').trim().slice(0, 180);
  const answerFileMime = String(body.answerFileMime || '').trim().slice(0, 120);
  const sourceContent = String(body.sourceContent || '');
  const answerKeyText = String(body.answerKeyText || '');
  const questions = Array.isArray(body.questions) ? body.questions : [];
  const rawMcqPts = body.totalMcqPoints ?? body.mcq_max_score;
  const rawEssayPts = body.totalEssayPoints ?? body.essay_max_score;
  const totalMcqPoints = Number(rawMcqPts) >= 0 ? Number(rawMcqPts) : 6.0;
  const totalEssayPoints = Number(rawEssayPts) >= 0 ? Number(rawEssayPts) : 4.0;
  const allowAiGrade = body.allowAiGrade === false || body.allowAiGrade === 0 ? 0 : 1;

  const ins = await db
    .prepare(
      `INSERT INTO azota_exams
        (title, grade, course_id, subject, description, duration_minutes, open_at, close_at, status, exam_mode, exam_category, exam_file_name, exam_file_mime, exam_file_data, answer_file_name, answer_file_mime, answer_file_data, source_content, answer_key_text, questions_json, total_mcq_points, total_essay_points, allow_ai_grade)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .bind(
      title,
      grade,
      courseId,
      subject,
      description,
      durationMinutes,
      openAt,
      closeAt,
      status,
      examMode,
      examCategory,
      examFileName,
      examFileMime,
      examFileCheck.value,
      answerFileName,
      answerFileMime,
      answerFileCheck.value,
      sourceContent,
      answerKeyText,
      JSON.stringify(questions),
      totalMcqPoints,
      totalEssayPoints,
      allowAiGrade
    )
    .run();

  return jsonRes(c, { ok: true, id: ins?.meta?.last_row_id || null });
});

app.patch('/api/admin/exams/:id', async (c) => {
  const db = c.env.DB;
  const id = Number(c.req.param('id'));
  if (!Number.isInteger(id) || id <= 0) {
    return jsonRes(c, { ok: false, error: 'ID đề thi không hợp lệ.' }, 400);
  }
  let body;
  try {
    body = await c.req.json();
  } catch {
    return jsonRes(c, { ok: false, error: 'Dữ liệu JSON không hợp lệ.' }, 400);
  }

  const updates = ["updated_at = datetime('now')"];
  const binds = [];
  const mapStr = [
    ['title', 'title'],
    ['grade', 'grade'],
    ['courseId', 'course_id'],
    ['course_id', 'course_id'],
    ['subject', 'subject'],
    ['description', 'description'],
    ['status', 'status'],
    ['examFileName', 'exam_file_name'],
    ['examFileMime', 'exam_file_mime'],
    ['answerFileName', 'answer_file_name'],
    ['answerFileMime', 'answer_file_mime'],
    ['sourceContent', 'source_content'],
    ['answerKeyText', 'answer_key_text'],
  ];
  for (const [k, col] of mapStr) {
    if (typeof body[k] === 'string') {
      updates.push(`${col} = ?`);
      binds.push(body[k]);
    }
  }
  if (body.examMode === 'self_practice' || body.examMode === 'teacher_graded') {
    updates.push('exam_mode = ?');
    binds.push(body.examMode);
  }
  if (body.examFileData !== undefined) {
    const check = validateExamFileData(body.examFileData);
    if (!check.ok) return jsonRes(c, { ok: false, error: check.error }, 400);
    updates.push('exam_file_data = ?');
    binds.push(check.value);
  }
  if (body.answerFileData !== undefined) {
    const check = validateExamFileData(body.answerFileData);
    if (!check.ok) return jsonRes(c, { ok: false, error: check.error }, 400);
    updates.push('answer_file_data = ?');
    binds.push(check.value);
  }
  if (body.durationMinutes !== undefined) {
    updates.push('duration_minutes = ?');
    binds.push(Math.max(5, Math.min(240, Number(body.durationMinutes) || 45)));
  }
  if (body.openAt !== undefined) {
    updates.push('open_at = ?');
    binds.push(body.openAt ? String(body.openAt).trim() : null);
  }
  if (body.closeAt !== undefined) {
    updates.push('close_at = ?');
    binds.push(body.closeAt ? String(body.closeAt).trim() : null);
  }
  if (Array.isArray(body.questions)) {
    updates.push('questions_json = ?');
    binds.push(JSON.stringify(body.questions));
  }
  if (body.totalMcqPoints !== undefined) {
    updates.push('total_mcq_points = ?');
    binds.push(Number(body.totalMcqPoints) || 0);
  }
  if (body.totalEssayPoints !== undefined) {
    updates.push('total_essay_points = ?');
    binds.push(Number(body.totalEssayPoints) || 0);
  }
  if (body.allowAiGrade !== undefined) {
    updates.push('allow_ai_grade = ?');
    binds.push(body.allowAiGrade ? 1 : 0);
  }

  binds.push(id);
  await db.prepare(`UPDATE azota_exams SET ${updates.join(', ')} WHERE id = ?`).bind(...binds).run();
  return jsonRes(c, { ok: true });
});

app.delete('/api/admin/exams/:id', async (c) => {
  const db = c.env.DB;
  const id = Number(c.req.param('id'));
  if (!Number.isInteger(id) || id <= 0) {
    return jsonRes(c, { ok: false, error: 'ID đề thi không hợp lệ.' }, 400);
  }
  await db.prepare('DELETE FROM azota_exams WHERE id = ?').bind(id).run();
  return jsonRes(c, { ok: true });
});

app.post('/api/admin/exams/parse-ai', async (c) => {
  const db = c.env.DB;
  let body;
  try {
    body = await c.req.json();
  } catch {
    return jsonRes(c, { ok: false, error: 'Dữ liệu JSON không hợp lệ.' }, 400);
  }
  const sourceContent = String(body.sourceContent || '').trim();
  const answerKeyText = String(body.answerKeyText || '').trim();
  if (!sourceContent) {
    return jsonRes(c, { ok: false, error: 'Vui lòng dán nội dung đề thi để AI phân tích.' }, 400);
  }

  const prompt = `Bạn là trợ lý sư phạm Toán THCS. Hãy phân tích đề thi và đáp án sau thành JSON chuẩn.
Yêu cầu:
- Trả về DUY NHẤT JSON object theo cấu trúc:
{
  "questions": [
    {
      "id": "q1",
      "type": "mcq" | "essay",
      "points": number,
      "prompt": "Nội dung câu hỏi dùng LaTeX $...$",
      "options": ["Đáp án A", "Đáp án B", "Đáp án C", "Đáp án D"], // chỉ cần cho mcq
      "correctIndex": 0, // 0..3 cho mcq
      "explanation": "Lời giải ngắn cho mcq",
      "rubric": "Hướng dẫn chấm điểm cho essay"
    }
  ],
  "totalMcqPoints": number,
  "totalEssayPoints": number
}

NỘI DUNG ĐỀ THI:
${sourceContent}

ĐÁP ÁN / HƯỚNG DẪN CHẤM (nếu có):
${answerKeyText || '(Tự suy luận đáp án chính xác theo Toán THCS)'}`;

  const aiRes = await callGeminiWithRotation(db, {
    prompt,
    responseMimeType: 'application/json',
  });
  if (!aiRes.ok) {
    return jsonRes(c, { ok: false, error: aiRes.error }, 502);
  }

  try {
    const cleaned = aiRes.text.replace(/^```json\s*/i, '').replace(/```$/i, '').trim();
    const parsed = JSON.parse(cleaned);
    const questions = Array.isArray(parsed?.questions) ? parsed.questions : [];
    return jsonRes(c, {
      ok: true,
      questions,
      totalMcqPoints: Number(parsed?.totalMcqPoints) || 6.0,
      totalEssayPoints: Number(parsed?.totalEssayPoints) || 4.0,
      model: aiRes.model,
      keyMask: aiRes.keyMask,
    });
  } catch {
    return jsonRes(c, { ok: false, error: 'AI trả về định dạng JSON chưa hợp lệ, vui lòng thử lại.' }, 502);
  }
});

app.get('/api/admin/exams/:id/submissions', async (c) => {
  const db = c.env.DB;
  const examId = Number(c.req.param('id'));
  if (!Number.isInteger(examId) || examId <= 0) {
    return jsonRes(c, { ok: false, error: 'ID đề thi không hợp lệ.' }, 400);
  }
  const res = await db
    .prepare('SELECT * FROM azota_submissions WHERE exam_id = ? ORDER BY submitted_at DESC, id DESC')
    .bind(examId)
    .all();
  const submissions = (res?.results || []).map((s) => ({
    ...s,
    essay_images: safeParseJsonArray(s.essay_images_json),
  }));
  return jsonRes(c, { ok: true, submissions });
});

app.post('/api/admin/submissions/:id/ai-grade', async (c) => {
  const db = c.env.DB;
  const subId = Number(c.req.param('id'));
  if (!Number.isInteger(subId) || subId <= 0) {
    return jsonRes(c, { ok: false, error: 'ID bài nộp không hợp lệ.' }, 400);
  }

  const sub = await db.prepare('SELECT * FROM azota_submissions WHERE id = ?').bind(subId).first();
  if (!sub) return jsonRes(c, { ok: false, error: 'Không tìm thấy bài nộp.' }, 404);
  const exam = await db.prepare('SELECT * FROM azota_exams WHERE id = ?').bind(sub.exam_id).first();
  if (!exam) return jsonRes(c, { ok: false, error: 'Không tìm thấy đề thi.' }, 404);

  const essayImages = safeParseJsonArray(sub.essay_images_json);
  if (!essayImages.length) {
    return jsonRes(c, { ok: false, error: 'Bài nộp này chưa có ảnh bài làm Tự luận.' }, 400);
  }

  const maxEssay = Number(exam.total_essay_points) || 4.0;
  const questions = safeParseJsonArray(exam.questions_json).filter((q) => q.type === 'essay');

  const prompt = `Bạn là giáo viên Toán THCS giàu kinh nghiệm. Hãy đọc ảnh bài làm tự luận của học sinh và chấm điểm công tâm đối chiếu với đề và đáp án mẫu.
Điểm tối đa phần tự luận: ${maxEssay}.
Các câu tự luận:
${JSON.stringify(questions, null, 2)}

Đáp án mẫu / biểu điểm:
${exam.answer_key_text || ''}

Hãy trả về JSON:
{
  "suggestedScore": number (từ 0 đến ${maxEssay}),
  "feedback": "Nhận xét chi tiết từng ý đúng/sai, lỗi trình bày và lời khuyên cho học sinh bằng tiếng Việt"
}`;

  const aiRes = await callGeminiWithRotation(db, {
    prompt,
    imageDataUrls: essayImages,
    responseMimeType: 'application/json',
  });
  if (!aiRes.ok) {
    return jsonRes(c, { ok: false, error: aiRes.error }, 502);
  }

  let suggestedScore = 0;
  let feedback = aiRes.text;
  try {
    const cleaned = aiRes.text.replace(/^```json\s*/i, '').replace(/```$/i, '').trim();
    const parsed = JSON.parse(cleaned);
    suggestedScore = Math.max(0, Math.min(maxEssay, Number(parsed?.suggestedScore) || 0));
    feedback = String(parsed?.feedback || aiRes.text);
  } catch {
    // keep raw feedback text
  }

  await db
    .prepare('UPDATE azota_submissions SET ai_feedback = ? WHERE id = ?')
    .bind(feedback, subId)
    .run();

  return jsonRes(c, {
    ok: true,
    suggestedScore,
    feedback,
    model: aiRes.model,
    keyMask: aiRes.keyMask,
  });
});

app.post('/api/admin/submissions/:id/grade', async (c) => {
  const db = c.env.DB;
  const subId = Number(c.req.param('id'));
  if (!Number.isInteger(subId) || subId <= 0) {
    return jsonRes(c, { ok: false, error: 'ID bài nộp không hợp lệ.' }, 400);
  }
  let body;
  try {
    body = await c.req.json();
  } catch {
    return jsonRes(c, { ok: false, error: 'Dữ liệu JSON không hợp lệ.' }, 400);
  }

  const sub = await db.prepare('SELECT mcq_score FROM azota_submissions WHERE id = ?').bind(subId).first();
  if (!sub) return jsonRes(c, { ok: false, error: 'Không tìm thấy bài nộp.' }, 404);

  const essayScore = Math.max(0, Number(body.essayScore) || 0);
  const teacherFeedback = String(body.teacherFeedback || '').trim();
  const totalScore = Math.round(((Number(sub.mcq_score) || 0) + essayScore) * 100) / 100;
  const adminSub = c.get('adminSub') || 'teacher';

  await db
    .prepare(
      `UPDATE azota_submissions
       SET essay_score = ?, total_score = ?, teacher_feedback = ?, status = 'graded', graded_by = ?, graded_at = datetime('now')
       WHERE id = ?`
    )
    .bind(essayScore, totalScore, teacherFeedback, String(adminSub), subId)
    .run();

  return jsonRes(c, { ok: true, essayScore, totalScore, teacherFeedback });
});

app.post('/api/admin/ai/grade-essay-scan', async (c) => {
  const db = c.env.DB;
  let body;
  try {
    body = await c.req.json();
  } catch {
    return jsonRes(c, { ok: false, error: 'Dữ liệu JSON không hợp lệ.' }, 400);
  }
  const studentImages = Array.isArray(body.studentImages)
    ? body.studentImages.map((x) => String(x || '').trim()).filter((x) => x.startsWith('data:image/')).slice(0, 4)
    : [];
  const answerImages = Array.isArray(body.answerImages)
    ? body.answerImages.map((x) => String(x || '').trim()).filter((x) => x.startsWith('data:image/')).slice(0, 2)
    : [];

  if (!studentImages.length) {
    return jsonRes(c, { ok: false, error: 'Vui lòng tải lên ít nhất 1 ảnh bài làm Tự luận của học sinh.' }, 400);
  }

  const maxScore = Math.max(1, Math.min(100, Number(body.maxScore) || 10));
  const studentName = String(body.studentName || 'Học sinh').trim().slice(0, 80);
  const examTitle = String(body.examTitle || 'Bài tự luận Toán THCS').trim().slice(0, 120);
  const rubricText = String(body.rubricText || '').trim().slice(0, 4000);

  const prompt = `Bạn là giáo viên Toán THCS chuẩn mực sư phạm Việt Nam.
Hãy đọc kỹ ${studentImages.length} ảnh đầu tiên (BÀI LÀM TỰ LUẬN của học sinh "${studentName}" cho "${examTitle}").${answerImages.length ? ` ${answerImages.length} ảnh tiếp theo là ĐÁP ÁN MẪU của giáo viên.` : ''}
${rubricText ? `\nBIỂU ĐIỂM / ĐÁP ÁN MẪU:\n${rubricText}\n` : ''}
Yêu cầu trình bày kết quả chấm bài rõ ràng, súc tích theo 4 mục:
1. **Nhận diện & Tóm tắt bài làm**: Ghi lại các bước chính học sinh đã viết.
2. **Phân tích từng ý đúng & Điểm thành phần (thang ${maxScore} điểm)**: Chỉ rõ ý nào làm đúng, đạt bao nhiêu điểm.
3. **Lỗi sai & Cách sửa chuẩn đi thi**: Chỉ rõ sai ở bước nào (ĐKXĐ, dấu tương đương, biến đổi, đối chiếu...) và viết lại bước sửa đúng.
4. **Đề xuất Tổng điểm (${maxScore} điểm) & Lời nhận xét khích lệ gửi học sinh**.`;

  const aiRes = await callGeminiWithRotation(db, {
    prompt,
    imageDataUrls: [...studentImages, ...answerImages],
  });

  if (!aiRes.ok) {
    return jsonRes(c, { ok: false, error: aiRes.error }, 502);
  }

  return jsonRes(c, {
    ok: true,
    report: aiRes.text,
    modelUsed: aiRes.model,
    keyMask: aiRes.keyMask,
  });
});

// Public / Student Azota Exam Endpoints
app.get('/api/exams', async (c) => {
  const db = c.env.DB;
  const [res, coursesRes] = await Promise.all([
    db
      .prepare(
        `SELECT id, title, grade, course_id, subject, description, duration_minutes, open_at, close_at, status, exam_mode, exam_category, chapter_label, exam_file_name, exam_file_mime, (CASE WHEN length(exam_file_data) > 0 THEN 1 ELSE 0 END) AS has_exam_file, answer_file_name, answer_file_mime, (CASE WHEN length(answer_file_data) > 0 THEN 1 ELSE 0 END) AS has_answer_file, questions_json, total_mcq_points, total_essay_points, created_at
         FROM azota_exams
         WHERE status = 'published'
         ORDER BY id ASC`
      )
      .all(),
    db
      .prepare(
        `SELECT id, title, sort_order FROM courses WHERE status = 'published' ORDER BY sort_order ASC, id ASC`
      )
      .all()
      .catch(() => ({ results: [] })),
  ]);

  const courses = (coursesRes?.results || []).map((cr) => ({
    id: cr.id,
    title: cr.title,
    sort_order: cr.sort_order,
  }));
  const courseTitleMap = new Map(courses.map((cr) => [cr.id, cr.title]));

  const exams = (res?.results || []).map((e) => {
    const qs = safeParseJsonArray(e.questions_json);
    const mcqCount = qs.filter((q) => q.type === 'mcq').length;
    const essayCount = qs.filter((q) => q.type === 'essay').length;
    const examMode = e.exam_mode || 'teacher_graded';
    const examCategory = e.exam_category || 'general';
    const chapterLabel = e.chapter_label || '';
    const courseId = e.course_id || '';
    const dur = Number(e.duration_minutes) || 45;
    const mcqPts = Number(e.total_mcq_points) || 0;
    const essayPts = Number(e.total_essay_points) || 0;
    return {
      id: e.id,
      title: e.title,
      grade: e.grade,
      courseId,
      course_id: courseId,
      courseTitle: courseTitleMap.get(courseId) || '',
      subject: e.subject,
      description: e.description,
      duration_minutes: dur,
      durationMinutes: dur,
      open_at: e.open_at,
      close_at: e.close_at,
      examMode,
      exam_mode: examMode,
      examCategory,
      exam_category: examCategory,
      chapterLabel,
      chapter_label: chapterLabel,
      hasExamFile: Boolean(e.has_exam_file),
      examFileName: e.exam_file_name || '',
      examFileMime: e.exam_file_mime || '',
      hasAnswerFile: Boolean(e.has_answer_file),
      answerFileName: e.answer_file_name || '',
      answerFileMime: e.answer_file_mime || '',
      total_mcq_points: mcqPts,
      totalMcqPoints: mcqPts,
      mcq_max_score: mcqPts,
      total_essay_points: essayPts,
      totalEssayPoints: essayPts,
      essay_max_score: essayPts,
      mcqCount,
      mcq_count: mcqCount,
      essayCount,
      essay_count: essayCount,
      availability: computeExamAvailability(e),
      created_at: e.created_at,
    };
  });

  return jsonRes(c, { ok: true, exams, courses });
});

app.get('/api/exams/:id', async (c) => {
  const db = c.env.DB;
  const id = Number(c.req.param('id'));
  if (!Number.isInteger(id) || id <= 0) {
    return jsonRes(c, { ok: false, error: 'ID đề thi không hợp lệ.' }, 400);
  }
  const exam = await db
    .prepare(
      `SELECT id, title, grade, subject, description, duration_minutes, open_at, close_at, status, exam_mode, exam_category, chapter_label, exam_file_name, exam_file_mime, (CASE WHEN length(exam_file_data) > 0 THEN 1 ELSE 0 END) AS has_exam_file, answer_file_name, answer_file_mime, (CASE WHEN length(answer_file_data) > 0 THEN 1 ELSE 0 END) AS has_answer_file, questions_json, total_mcq_points, total_essay_points
       FROM azota_exams
       WHERE id = ? AND status = 'published'`
    )
    .bind(id)
    .first();

  if (!exam) return jsonRes(c, { ok: false, error: 'Không tìm thấy đề thi.' }, 404);
  const questions = stripQuestionAnswers(safeParseJsonArray(exam.questions_json));
  return jsonRes(c, {
    ok: true,
    exam: {
      id: exam.id,
      title: exam.title,
      grade: exam.grade,
      subject: exam.subject,
      description: exam.description,
      duration_minutes: exam.duration_minutes,
      open_at: exam.open_at,
      close_at: exam.close_at,
      examMode: exam.exam_mode || 'teacher_graded',
      examCategory: exam.exam_category || 'general',
      chapterLabel: exam.chapter_label || '',
      hasExamFile: Boolean(exam.has_exam_file),
      examFileName: exam.exam_file_name || '',
      examFileMime: exam.exam_file_mime || '',
      hasAnswerFile: Boolean(exam.has_answer_file),
      answerFileName: exam.answer_file_name || '',
      answerFileMime: exam.answer_file_mime || '',
      total_mcq_points: exam.total_mcq_points,
      total_essay_points: exam.total_essay_points,
      availability: computeExamAvailability(exam),
      questions,
    },
  });
});

app.get('/api/exams/:id/exam-file', async (c) => {
  const db = c.env.DB;
  const id = Number(c.req.param('id'));
  if (!Number.isInteger(id) || id <= 0) {
    return jsonRes(c, { ok: false, error: 'ID đề thi không hợp lệ.' }, 400);
  }
  const exam = await db
    .prepare('SELECT status, exam_file_data, exam_file_name, exam_file_mime FROM azota_exams WHERE id = ?')
    .bind(id)
    .first();
  if (!exam) return jsonRes(c, { ok: false, error: 'Không tìm thấy đề thi.' }, 404);
  if (exam.status !== 'published') {
    const adm = await requireAdminSession(c);
    if (adm.errorRes) return jsonRes(c, { ok: false, error: 'Đề thi chưa phát hành.' }, 403);
  }
  return serveExamFileResponse(c, exam.exam_file_data, exam.exam_file_name, exam.exam_file_mime);
});

app.get('/api/exams/:id/answer-file', async (c) => {
  const db = c.env.DB;
  const id = Number(c.req.param('id'));
  if (!Number.isInteger(id) || id <= 0) {
    return jsonRes(c, { ok: false, error: 'ID đề thi không hợp lệ.' }, 400);
  }
  const exam = await db
    .prepare('SELECT status, exam_mode, answer_file_data, answer_file_name, answer_file_mime FROM azota_exams WHERE id = ?')
    .bind(id)
    .first();
  if (!exam) return jsonRes(c, { ok: false, error: 'Không tìm thấy đề thi.' }, 404);

  const adm = await requireAdminSession(c);
  if (adm.errorRes) {
    const subIdParam = Number(c.req.query('submissionId'));
    const stuAuth = await requireStudentSession(c);
    const stu = stuAuth?.errorRes ? null : stuAuth?.user || null;

    let sub = null;
    if (Number.isInteger(subIdParam) && subIdParam > 0) {
      sub = await db
        .prepare('SELECT id, status FROM azota_submissions WHERE id = ? AND exam_id = ?')
        .bind(subIdParam, id)
        .first();
    } else if (stu?.id) {
      sub = await db
        .prepare('SELECT id, status FROM azota_submissions WHERE exam_id = ? AND student_id = ? ORDER BY id DESC LIMIT 1')
        .bind(id, stu.id)
        .first();
    }

    const unlocked = Boolean(sub) && (exam.exam_mode === 'self_practice' || sub.status === 'graded');
    if (!unlocked) {
      return jsonRes(c, { ok: false, error: 'Bạn cần nộp bài (hoặc chờ Giáo viên chấm xong) để mở File Đáp Án.' }, 403);
    }
  }

  return serveExamFileResponse(c, exam.answer_file_data, exam.answer_file_name, exam.answer_file_mime);
});

app.post('/api/exams/:id/submit', async (c) => {
  const db = c.env.DB;
  const id = Number(c.req.param('id'));
  if (!Number.isInteger(id) || id <= 0) {
    return jsonRes(c, { ok: false, error: 'ID đề thi không hợp lệ.' }, 400);
  }

  const exam = await db
    .prepare("SELECT * FROM azota_exams WHERE id = ? AND status = 'published'")
    .bind(id)
    .first();
  if (!exam) return jsonRes(c, { ok: false, error: 'Không tìm thấy đề thi.' }, 404);

  const availability = computeExamAvailability(exam);
  if (availability !== 'open') {
    return jsonRes(c, { ok: false, error: 'Đề thi hiện đang đóng hoặc chưa tới giờ mở.' }, 403);
  }

  let body;
  try {
    body = await c.req.json();
  } catch {
    return jsonRes(c, { ok: false, error: 'Dữ liệu JSON không hợp lệ.' }, 400);
  }

  const stuAuth = await requireStudentSession(c);
  const stu = stuAuth?.errorRes ? null : stuAuth?.user || null;

  const studentName = String(stu?.full_name || body.studentName || 'Học sinh').trim().slice(0, 80);
  const studentCode = String(stu?.code || body.studentCode || '').trim().slice(0, 40);
  const rawMcq =
    body.mcqAnswers && typeof body.mcqAnswers === 'object'
      ? body.mcqAnswers
      : body.answers && typeof body.answers === 'object'
        ? body.answers
        : {};
  const mcqAnswers = rawMcq;
  const rawImages = Array.isArray(body.essayImages) ? body.essayImages.slice(0, 4) : [];

  const validImages = [];
  for (const img of rawImages) {
    const s = String(img || '').trim();
    if (!s.startsWith('data:image/')) continue;
    // Max ~650KB per image (~900,000 base64 chars)
    if (s.length > 900000) {
      return jsonRes(c, { ok: false, error: 'Mỗi ảnh bài làm tự luận không được vượt quá 650KB.' }, 400);
    }
    validImages.push(s);
  }

  const questions = safeParseJsonArray(exam.questions_json);
  const graded = gradeMcqAnswers(questions, mcqAnswers);
  const examMode = exam.exam_mode || 'teacher_graded';
  const hasEssay = questions.some((q) => q.type === 'essay') || validImages.length > 0;
  const status = examMode === 'self_practice' ? 'graded' : hasEssay ? 'submitted' : 'graded';
  const expiresAtIso =
    examMode === 'self_practice'
      ? new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString()
      : null;

  let examDiamondsEarned = 0;
  if (stu?.id) {
    const prevReward = await db
      .prepare('SELECT id FROM azota_submissions WHERE exam_id = ? AND student_id = ? AND diamonds_awarded > 0 LIMIT 1')
      .bind(id, stu.id)
      .first()
      .catch(() => null);
    if (!prevReward) {
      examDiamondsEarned = examMode === 'self_practice' ? 40 : 60;
    }
  }

  const ins = await db
    .prepare(
      `INSERT INTO azota_submissions
        (exam_id, student_id, student_name, student_code, status, mcq_answers_json, mcq_score, mcq_correct_count, mcq_total_count, essay_images_json, total_score, expires_at, diamonds_awarded)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .bind(
      id,
      stu?.id || null,
      studentName,
      studentCode,
      status,
      JSON.stringify(mcqAnswers),
      graded.mcqScore,
      graded.mcqCorrectCount,
      graded.mcqTotalCount,
      JSON.stringify(validImages),
      graded.mcqScore,
      expiresAtIso,
      examDiamondsEarned
    )
    .run();

  if (stu?.id && examDiamondsEarned > 0) {
    await db.batch([
      db.prepare('INSERT OR IGNORE INTO game_student_wallet (user_id) VALUES (?)').bind(stu.id),
      db
        .prepare('UPDATE game_student_wallet SET diamonds = diamonds + ?, total_xp = total_xp + 25, updated_at = CURRENT_TIMESTAMP WHERE user_id = ?')
        .bind(examDiamondsEarned, stu.id),
    ]);
  }

  const submissionId = ins?.meta?.last_row_id || null;
  const selfPracticePayload =
    examMode === 'self_practice'
      ? {
          examMode: 'self_practice',
          reviewQuestions: questions.map((q) => ({
            id: String(q.id || ''),
            type: q.type === 'essay' ? 'essay' : 'mcq',
            points: Number(q.points) || 0,
            prompt: String(q.prompt || ''),
            options: Array.isArray(q.options) ? q.options.map((o) => String(o)) : [],
            diagram: q.diagram && typeof q.diagram === 'object' ? q.diagram : null,
            correctIndex: Number(q.correctIndex),
            explanation: String(q.explanation || ''),
            rubric: String(q.rubric || ''),
          })),
          answerKeyText: String(exam.answer_key_text || ''),
          hasAnswerFile: Boolean(exam.answer_file_data),
          answerFileName: String(exam.answer_file_name || ''),
          answerFileMime: String(exam.answer_file_mime || ''),
        }
      : { examMode };

  return jsonRes(c, {
    ok: true,
    submissionId,
    submission: {
      id: String(submissionId || ''),
      exam_id: String(id),
      student_name: studentName,
      status,
      mcq_score: graded.mcqScore,
      mcq_correct_count: graded.mcqCorrectCount,
      mcq_total_count: graded.mcqTotalCount,
      essay_score: null,
      total_score: graded.mcqScore,
      essay_images: validImages,
      expires_at: expiresAtIso,
      diamonds_awarded: examDiamondsEarned,
    },
    diamondsEarned: examDiamondsEarned,
    imageExpiresAt: expiresAtIso,
    mcqScore: graded.mcqScore,
    mcqCorrectCount: graded.mcqCorrectCount,
    mcqTotalCount: graded.mcqTotalCount,
    essayImageCount: validImages.length,
    status,
    ...selfPracticePayload,
  });
});

app.get('/api/exams/:id/my-submission', async (c) => {
  const db = c.env.DB;
  const examId = Number(c.req.param('id'));
  if (!Number.isInteger(examId) || examId <= 0) {
    return jsonRes(c, { ok: false, error: 'ID đề thi không hợp lệ.' }, 400);
  }

  const subIdParam = Number(c.req.query('submissionId'));
  const stuAuth = await requireStudentSession(c);
  const stu = stuAuth?.errorRes ? null : stuAuth?.user || null;

  let row = null;
  if (Number.isInteger(subIdParam) && subIdParam > 0) {
    row = await db
      .prepare('SELECT * FROM azota_submissions WHERE id = ? AND exam_id = ?')
      .bind(subIdParam, examId)
      .first();
  } else if (stu?.id) {
    row = await db
      .prepare('SELECT * FROM azota_submissions WHERE exam_id = ? AND student_id = ? ORDER BY id DESC LIMIT 1')
      .bind(examId, stu.id)
      .first();
  }

  if (!row) {
    return jsonRes(c, { ok: true, submission: null });
  }

  const exam = await db.prepare('SELECT * FROM azota_exams WHERE id = ?').bind(examId).first();
  const examMode = exam?.exam_mode || 'teacher_graded';
  const canShowAnswers = examMode === 'self_practice' || row.status === 'graded';
  const questions = canShowAnswers ? safeParseJsonArray(exam?.questions_json) : [];
  let savedMcqAnswers = {};
  try {
    savedMcqAnswers = JSON.parse(row.mcq_answers_json || '{}');
  } catch {}
  let savedImages = [];
  try {
    savedImages = JSON.parse(row.essay_images_json || '[]');
  } catch {}

  return jsonRes(c, {
    ok: true,
    examMode,
    mcqAnswers: savedMcqAnswers,
    reviewQuestions: canShowAnswers
      ? questions.map((q) => ({
          id: String(q.id || ''),
          type: q.type === 'essay' ? 'essay' : 'mcq',
          points: Number(q.points) || 0,
          prompt: String(q.prompt || ''),
          options: Array.isArray(q.options) ? q.options.map((o) => String(o)) : [],
          diagram: q.diagram && typeof q.diagram === 'object' ? q.diagram : null,
          correctIndex: Number(q.correctIndex),
          explanation: String(q.explanation || ''),
          rubric: String(q.rubric || ''),
        }))
      : [],
    answerKeyText: canShowAnswers ? String(exam?.answer_key_text || '') : '',
    hasAnswerFile: Boolean(exam?.answer_file_data),
    answerFileName: String(exam?.answer_file_name || ''),
    answerFileMime: String(exam?.answer_file_mime || ''),
    submission: {
      id: String(row.id),
      exam_id: String(row.exam_id),
      student_name: row.student_name,
      status: row.status,
      mcq_score: row.mcq_score,
      mcq_correct_count: row.mcq_correct_count,
      mcq_total_count: row.mcq_total_count,
      essay_score: row.essay_score,
      total_score: row.total_score,
      essay_images: Array.isArray(savedImages) ? savedImages : [],
      expires_at: row.expires_at || null,
      diamonds_awarded: Number(row.diamonds_awarded || 0),
      ai_feedback: row.ai_feedback,
      teacher_feedback: row.teacher_feedback,
      submitted_at: row.submitted_at,
      graded_at: row.graded_at,
    },
  });
});

app.all('/api/*', (c) => jsonRes(c, { ok: false, code: 'NOT_FOUND' }, 404));

app.all('*', async (c) => {
  if (!c.env?.ASSETS) return jsonRes(c, { ok: false, code: 'ASSETS_NOT_CONFIGURED' }, 503);
  return c.env.ASSETS.fetch(c.req.raw);
});

export default {
  fetch: app.fetch.bind(app),
  async scheduled(_event, env) {
    if (env?.DB) {
      await purgeExpiredQuestions(env.DB);
      await purgeExpiredForumPosts(env.DB);
      await purgeExpiredAttachmentsAndDms(env.DB);
      await purgeExpiredAccessLogs(env.DB);
      // Auto-purge self-practice essay images older than 10 days
      await env.DB
        .prepare(
          "UPDATE azota_submissions SET essay_images_json = '[]' WHERE expires_at IS NOT NULL AND expires_at <= ? AND essay_images_json != '[]'"
        )
        .bind(new Date().toISOString())
        .run()
        .catch(() => {});
    }
  },
};
