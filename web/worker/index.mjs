import { Hono } from 'hono';
import { PUBLIC_CATALOG_SQL } from './catalog.mjs';

const ADMIN_COOKIE = 'sml_admin_sid';
const SESSION_TTL_SEC = 8 * 3600;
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

function buildCookie(name, value, maxAgeSec, reqUrl) {
  const isHttps = new URL(reqUrl).protocol === 'https:';
  const parts = [
    `${name}=${encodeURIComponent(value)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    `Max-Age=${maxAgeSec}`,
  ];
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

function randomTokenHex(bytes = 32) {
  const buf = new Uint8Array(bytes);
  crypto.getRandomValues(buf);
  return toHex(buf);
}

function makeId(prefix) {
  return `${prefix}_${crypto.randomUUID().replace(/-/g, '').slice(0, 12).toUpperCase()}`;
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
  if (jwksCache.keys.length > 0 && now - jwksCache.fetchedAt < 3600 * 1000) {
    return jwksCache.keys;
  }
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

  const cryptoKey = await crypto.subtle.importKey(
    'jwk',
    jwk,
    { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' },
    false,
    ['verify']
  );

  const signedData = new TextEncoder().encode(`${parts[0]}.${parts[1]}`);
  const validSig = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', cryptoKey, sigBytes, signedData);
  if (!validSig) throw new Error('Chữ ký Google ID token không hợp lệ.');

  const nowSec = Math.floor(Date.now() / 1000);
  if (claims.iss !== 'https://accounts.google.com' && claims.iss !== 'accounts.google.com') {
    throw new Error('Issuer không hợp lệ.');
  }
  if (claims.aud !== expectedClientId) {
    throw new Error('Client ID không khớp.');
  }
  if (!claims.exp || Number(claims.exp) <= nowSec) {
    throw new Error('Phiên đăng nhập Google đã hết hạn.');
  }
  if (claims.email_verified !== true) {
    throw new Error('Email Google chưa được xác minh.');
  }

  const email = String(claims.email || '').toLowerCase().trim();
  const allowEmail = String(expectedOwnerEmail || '').toLowerCase().trim();
  if (!allowEmail || email !== allowEmail) {
    throw new Error('Tài khoản Google này không phải chủ sở hữu hệ thống.');
  }

  const sub = String(claims.sub || '').trim();
  if (!sub) throw new Error('Thiếu định danh Google sub.');

  // Pin owner sub in settings on first verified login
  if (db) {
    const row = await db.prepare('SELECT value FROM settings WHERE key = ?').bind('pinned_owner_sub').first();
    if (row && row.value && row.value !== sub) {
      throw new Error('Định danh Google sub không khớp với chủ sở hữu đã ghim.');
    }
    if (!row) {
      await db
        .prepare('INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)')
        .bind('pinned_owner_sub', sub)
        .run();
    }
  }

  return { email, sub };
}

async function audit(db, actorSub, action, entityId = null) {
  if (!db) return;
  try {
    await db
      .prepare('INSERT INTO audit_events (id, actor_sub, action, entity_id) VALUES (?, ?, ?, ?)')
      .bind(makeId('AUD'), actorSub, action, entityId)
      .run();
  } catch {
    // Ignore non-critical audit errors
  }
}

async function requireAdminSession(c) {
  const env = c.env;
  if (!env?.DB || !env?.GOOGLE_CLIENT_ID || !env?.OWNER_EMAIL) {
    return { errorRes: jsonRes(c, { ok: false, code: 'NOT_CONFIGURED' }, 503) };
  }
  const cookies = parseCookies(c.req.raw);
  const rawToken = cookies[ADMIN_COOKIE];
  if (!rawToken || rawToken.length < 32) {
    return { errorRes: jsonRes(c, { ok: false, code: 'UNAUTHORIZED', error: 'Chưa đăng nhập quản trị.' }, 401) };
  }
  const tokenHash = await sha256Hex(rawToken);
  const nowSec = Math.floor(Date.now() / 1000);
  const session = await env.DB.prepare(
    'SELECT token_hash, google_sub, expires_at, revoked_at FROM admin_sessions WHERE token_hash = ?'
  )
    .bind(tokenHash)
    .first();

  if (!session || session.revoked_at || Number(session.expires_at) <= nowSec) {
    return { errorRes: jsonRes(c, { ok: false, code: 'SESSION_EXPIRED', error: 'Phiên quản trị đã hết hạn.' }, 401) };
  }
  return { sub: session.google_sub, tokenHash };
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
  if (!/^\d{1,7}$/.test(raw) || Number(raw) > 1000000) {
    return jsonRes(c, { ok: false, code: 'INVALID_OFFSET' }, 400);
  }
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
    if (!c.env?.GOOGLE_CLIENT_ID || !c.env?.OWNER_EMAIL) {
      return jsonRes(c, { ok: false, code: 'NOT_CONFIGURED' }, 503);
    }
    if (!checkSameOrigin(c.req.raw)) {
      return jsonRes(c, { ok: false, code: 'CSRF_BLOCKED', error: 'Nguồn yêu cầu không hợp lệ.' }, 403);
    }
  }
  await next();
});

// ================= ADMIN AUTH =================

app.post('/api/admin/login', async (c) => {
  const env = c.env || {};
  if (!env.DB || !env.GOOGLE_CLIENT_ID || !env.OWNER_EMAIL) {
    return jsonRes(c, { ok: false, code: 'NOT_CONFIGURED' }, 503);
  }
  try {
    const body = await c.req.json();
    const { email, sub } = await verifyGoogleIdToken(
      body.idToken,
      env.GOOGLE_CLIENT_ID,
      env.OWNER_EMAIL,
      env.DB
    );
    const rawToken = randomTokenHex(32);
    const tokenHash = await sha256Hex(rawToken);
    const expiresAt = Math.floor(Date.now() / 1000) + SESSION_TTL_SEC;

    // Clean up expired sessions and insert new one
    await env.DB.batch([
      env.DB.prepare('DELETE FROM admin_sessions WHERE expires_at < ?').bind(Math.floor(Date.now() / 1000)),
      env.DB.prepare('INSERT INTO admin_sessions (token_hash, google_sub, expires_at) VALUES (?, ?, ?)').bind(
        tokenHash,
        sub,
        expiresAt
      ),
    ]);
    await audit(env.DB, sub, 'ADMIN_LOGIN', email);

    return jsonRes(
      c,
      { ok: true, email },
      200,
      { 'Set-Cookie': buildCookie(ADMIN_COOKIE, rawToken, SESSION_TTL_SEC, c.req.url) }
    );
  } catch (err) {
    return jsonRes(c, { ok: false, code: 'AUTH_FAILED', error: err.message || 'Xác thực thất bại.' }, 401);
  }
});

app.post('/api/admin/logout', async (c) => {
  const env = c.env || {};
  const cookies = parseCookies(c.req.raw);
  const rawToken = cookies[ADMIN_COOKIE];
  if (rawToken && env.DB) {
    const tokenHash = await sha256Hex(rawToken);
    await env.DB.prepare('UPDATE admin_sessions SET revoked_at = ? WHERE token_hash = ?')
      .bind(Math.floor(Date.now() / 1000), tokenHash)
      .run();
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
  const [courses, chapters, lessons, topics, videos, settings, audits] = await db.batch([
    db.prepare('SELECT * FROM courses ORDER BY sort_order, updated_at'),
    db.prepare('SELECT * FROM chapters ORDER BY sort_order, updated_at'),
    db.prepare('SELECT * FROM lessons ORDER BY sort_order, updated_at'),
    db.prepare('SELECT * FROM topics ORDER BY sort_order, updated_at'),
    db.prepare('SELECT * FROM videos ORDER BY sort_order, updated_at'),
    db.prepare('SELECT key, value FROM settings'),
    db.prepare('SELECT * FROM audit_events ORDER BY created_at DESC LIMIT 25'),
  ]);
  const settingsMap = Object.fromEntries((settings.results || []).map((r) => [r.key, r.value]));
  return jsonRes(c, {
    ok: true,
    ownerEmail: c.env.OWNER_EMAIL,
    settings: settingsMap,
    catalog: {
      courses: courses.results || [],
      chapters: chapters.results || [],
      lessons: lessons.results || [],
      topics: topics.results || [],
      videos: videos.results || [],
    },
    audits: audits.results || [],
  });
});

app.post('/api/admin/settings/root-folder', async (c) => {
  const db = c.env.DB;
  const sub = c.get('adminSub');
  const { driveToken, rootFolderId } = await c.req.json();
  if (!driveToken) return jsonRes(c, { ok: false, error: 'Thiếu quyền truy cập Drive tạm thời.' }, 400);

  let folderId = String(rootFolderId || '').trim();
  if (!folderId) {
    // Search existing app-created SMART_MATH_LEARNING folder or create new private folder
    const q = encodeURIComponent("name='SMART_MATH_LEARNING' and mimeType='application/vnd.google-apps.folder' and trashed=false");
    const listRes = await fetch(`https://www.googleapis.com/drive/v3/files?q=${q}&fields=files(id,name)`, {
      headers: { Authorization: `Bearer ${driveToken}` },
    });
    if (!listRes.ok) return jsonRes(c, { ok: false, error: 'Không đọc được Drive API.' }, 400);
    const listJson = await listRes.json();
    if (listJson.files && listJson.files.length > 0) {
      folderId = listJson.files[0].id;
    } else {
      const createRes = await fetch('https://www.googleapis.com/drive/v3/files?fields=id,name', {
        method: 'POST',
        headers: { Authorization: `Bearer ${driveToken}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: 'SMART_MATH_LEARNING', mimeType: 'application/vnd.google-apps.folder' }),
      });
      if (!createRes.ok) return jsonRes(c, { ok: false, error: 'Không tạo được thư mục gốc Drive.' }, 400);
      const created = await createRes.json();
      folderId = created.id;
    }
  } else {
    // Verify folder exists
    const chk = await fetch(`https://www.googleapis.com/drive/v3/files/${encodeURIComponent(folderId)}?fields=id,name,trashed`, {
      headers: { Authorization: `Bearer ${driveToken}` },
    });
    if (!chk.ok) return jsonRes(c, { ok: false, error: 'Không xác minh được thư mục Drive.' }, 400);
    const info = await chk.json();
    if (info.trashed) return jsonRes(c, { ok: false, error: 'Thư mục Drive đang ở thùng rác.' }, 400);
  }

  await db.prepare('INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)').bind('root_folder_id', folderId).run();
  await audit(db, sub, 'SET_ROOT_FOLDER', folderId);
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
    await db
      .prepare(`UPDATE ${meta.table} SET title = ?, status = ?, sort_order = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?`)
      .bind(title, status, sortOrder, id)
      .run();
    await audit(db, sub, `UPDATE_${level.toUpperCase()}`, id);
    return jsonRes(c, { ok: true, id });
  }

  const newId = makeId(meta.prefix);
  const parentId = meta.parentCol ? String(body.parentId || '').trim() : null;
  if (meta.parentCol && !parentId) return jsonRes(c, { ok: false, error: 'Thiếu ID cấp cha.' }, 400);

  let driveFolderId = body.driveFolderId ? String(body.driveFolderId).trim() : null;
  // Optionally create subfolder in Drive if driveToken is provided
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
        body: JSON.stringify({
          name: `${newId} - ${title}`.slice(0, 120),
          mimeType: 'application/vnd.google-apps.folder',
          parents: [parentFolderId],
        }),
      });
      if (fRes.ok) {
        const fj = await fRes.json();
        driveFolderId = fj.id || null;
      }
    }
  }

  if (meta.parentCol) {
    await db
      .prepare(`INSERT INTO ${meta.table} (id, ${meta.parentCol}, title, sort_order, status, drive_folder_id) VALUES (?, ?, ?, ?, ?, ?)`)
      .bind(newId, parentId, title, sortOrder, status, driveFolderId)
      .run();
  } else {
    await db
      .prepare(`INSERT INTO ${meta.table} (id, title, sort_order, status, drive_folder_id) VALUES (?, ?, ?, ?, ?)`)
      .bind(newId, title, sortOrder, status, driveFolderId)
      .run();
  }

  await audit(db, sub, `CREATE_${level.toUpperCase()}`, newId);
  return jsonRes(c, { ok: true, id: newId, driveFolderId });
});

app.post('/api/admin/node/reorder', async (c) => {
  const db = c.env.DB;
  const sub = c.get('adminSub');
  const { level, orderedIds } = await c.req.json();
  const tables = { course: 'courses', chapter: 'chapters', lesson: 'lessons', topic: 'topics', video: 'videos' };
  const table = tables[level];
  if (!table || !Array.isArray(orderedIds) || orderedIds.length === 0) {
    return jsonRes(c, { ok: false, error: 'Danh sách sắp xếp không hợp lệ.' }, 400);
  }
  const stmts = orderedIds.map((id, idx) =>
    db.prepare(`UPDATE ${table} SET sort_order = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?`).bind(idx + 1, String(id))
  );
  await db.batch(stmts);
  await audit(db, sub, `REORDER_${level.toUpperCase()}`, String(orderedIds.length));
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
    await db.prepare(`DELETE FROM ${table} WHERE id = ?`).bind(String(id)).run();
    await audit(db, sub, `DELETE_${level.toUpperCase()}`, String(id));
    return jsonRes(c, { ok: true });
  }
  await db.prepare(`UPDATE ${table} SET status = 'hidden', updated_at = CURRENT_TIMESTAMP WHERE id = ?`).bind(String(id)).run();
  await audit(db, sub, `HIDE_${level.toUpperCase()}`, String(id));
  return jsonRes(c, { ok: true });
});

app.post('/api/admin/video/finalize', async (c) => {
  const db = c.env.DB;
  const sub = c.get('adminSub');
  const { topicId, driveFileId, title, driveToken, replaceVideoId } = await c.req.json();
  if (!topicId || !driveFileId || !driveToken) {
    return jsonRes(c, { ok: false, error: 'Thiếu topicId, driveFileId hoặc token Drive.' }, 400);
  }

  // Verify real metadata from Google Drive API server-side
  const dRes = await fetch(
    `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(driveFileId)}?fields=id,name,mimeType,parents,trashed`,
    { headers: { Authorization: `Bearer ${driveToken}` } }
  );
  if (!dRes.ok) return jsonRes(c, { ok: false, error: 'Không xác minh được file trên Google Drive.' }, 400);
  const meta = await dRes.json();
  if (meta.trashed) return jsonRes(c, { ok: false, error: 'File đang nằm trong thùng rác Drive.' }, 400);

  const cleanTitle = String(title || meta.name || 'Video').replace(/\.[^.]+$/, '').slice(0, 200);
  if (replaceVideoId) {
    await db
      .prepare("UPDATE videos SET drive_file_id = ?, status = 'draft', share_verified_at = NULL, updated_at = CURRENT_TIMESTAMP WHERE id = ?")
      .bind(meta.id, String(replaceVideoId))
      .run();
    await audit(db, sub, 'REPLACE_VIDEO', String(replaceVideoId));
    return jsonRes(c, { ok: true, id: replaceVideoId });
  }

  const videoId = makeId('VID');
  await db
    .prepare("INSERT INTO videos (id, topic_id, title, drive_file_id, status) VALUES (?, ?, ?, ?, 'draft')")
    .bind(videoId, String(topicId), cleanTitle, meta.id)
    .run();
  await audit(db, sub, 'CREATE_VIDEO', videoId);
  return jsonRes(c, { ok: true, id: videoId });
});

app.post('/api/admin/video/publish', async (c) => {
  const db = c.env.DB;
  const sub = c.get('adminSub');
  const { videoId, status, confirmedShareWarning, driveToken } = await c.req.json();
  if (!videoId || !['draft', 'published', 'hidden'].includes(status)) {
    return jsonRes(c, { ok: false, error: 'Trạng thái video không hợp lệ.' }, 400);
  }

  const vid = await db.prepare('SELECT id, drive_file_id FROM videos WHERE id = ?').bind(String(videoId)).first();
  if (!vid) return jsonRes(c, { ok: false, error: 'Không tìm thấy video.' }, 404);

  if (status === 'published') {
    if (confirmedShareWarning !== true) {
      return jsonRes(c, { ok: false, error: 'Cần xác nhận cảnh báo chia sẻ link Drive trước khi xuất bản.' }, 400);
    }
    if (!driveToken) {
      return jsonRes(c, { ok: false, error: 'Cần quyền Drive tạm thời để bật chia sẻ liên kết cho video này.' }, 400);
    }
    // Grant anyone-with-link reader permission on THIS file only
    const permRes = await fetch(
      `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(vid.drive_file_id)}/permissions`,
      {
        method: 'POST',
        headers: { Authorization: `Bearer ${driveToken}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ role: 'reader', type: 'anyone' }),
      }
    );
    if (!permRes.ok) {
      return jsonRes(c, { ok: false, error: `Drive từ chối chia sẻ liên kết (HTTP ${permRes.status}).` }, 400);
    }
    const nowIso = new Date().toISOString();
    await db
      .prepare("UPDATE videos SET status = 'published', share_verified_at = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?")
      .bind(nowIso, vid.id)
      .run();
    await audit(db, sub, 'PUBLISH_VIDEO', vid.id);
    return jsonRes(c, { ok: true, status: 'published' });
  }

  // Hide or set back to draft (optionally remove 'anyone' permission if driveToken provided)
  if (driveToken) {
    await fetch(
      `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(vid.drive_file_id)}/permissions/anyoneWithLink`,
      { method: 'DELETE', headers: { Authorization: `Bearer ${driveToken}` } }
    ).catch(() => {});
  }
  await db
    .prepare('UPDATE videos SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?')
    .bind(status, vid.id)
    .run();
  await audit(db, sub, `UNPUBLISH_VIDEO_${status.toUpperCase()}`, vid.id);
  return jsonRes(c, { ok: true, status });
});

app.post('/api/admin/video/update', async (c) => {
  const db = c.env.DB;
  const sub = c.get('adminSub');
  const { videoId, title } = await c.req.json();
  if (!videoId || !title) return jsonRes(c, { ok: false, error: 'Thiếu thông tin video.' }, 400);
  await db
    .prepare('UPDATE videos SET title = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?')
    .bind(String(title).trim().slice(0, 200), String(videoId))
    .run();
  await audit(db, sub, 'UPDATE_VIDEO', String(videoId));
  return jsonRes(c, { ok: true });
});

app.get('/api/admin/backup/export', async (c) => {
  const db = c.env.DB;
  const sub = c.get('adminSub');
  const [courses, chapters, lessons, topics, videos, settings] = await db.batch([
    db.prepare('SELECT * FROM courses'),
    db.prepare('SELECT * FROM chapters'),
    db.prepare('SELECT * FROM lessons'),
    db.prepare('SELECT * FROM topics'),
    db.prepare('SELECT * FROM videos'),
    db.prepare("SELECT key, value FROM settings WHERE key <> 'pinned_owner_sub'"),
  ]);
  await audit(db, sub, 'EXPORT_BACKUP', null);
  return jsonRes(c, {
    ok: true,
    exportedAt: new Date().toISOString(),
    data: {
      courses: courses.results || [],
      chapters: chapters.results || [],
      lessons: lessons.results || [],
      topics: topics.results || [],
      videos: videos.results || [],
      settings: settings.results || [],
    },
  });
});

app.post('/api/admin/backup/restore', async (c) => {
  const db = c.env.DB;
  const sub = c.get('adminSub');
  const { data, confirmed } = await c.req.json();
  if (confirmed !== true || !data) {
    return jsonRes(c, { ok: false, error: 'Cần xác nhận và dữ liệu sao lưu hợp lệ.' }, 400);
  }
  const stmts = [
    db.prepare('DELETE FROM videos'),
    db.prepare('DELETE FROM topics'),
    db.prepare('DELETE FROM lessons'),
    db.prepare('DELETE FROM chapters'),
    db.prepare('DELETE FROM courses'),
  ];
  for (const r of data.courses || []) {
    stmts.push(db.prepare('INSERT INTO courses (id, title, sort_order, status, drive_folder_id, updated_at) VALUES (?, ?, ?, ?, ?, ?)').bind(r.id, r.title, r.sort_order ?? 0, r.status, r.drive_folder_id ?? null, r.updated_at || new Date().toISOString()));
  }
  for (const r of data.chapters || []) {
    stmts.push(db.prepare('INSERT INTO chapters (id, course_id, title, sort_order, status, drive_folder_id, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)').bind(r.id, r.course_id, r.title, r.sort_order ?? 0, r.status, r.drive_folder_id ?? null, r.updated_at || new Date().toISOString()));
  }
  for (const r of data.lessons || []) {
    stmts.push(db.prepare('INSERT INTO lessons (id, chapter_id, title, sort_order, status, drive_folder_id, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)').bind(r.id, r.chapter_id, r.title, r.sort_order ?? 0, r.status, r.drive_folder_id ?? null, r.updated_at || new Date().toISOString()));
  }
  for (const r of data.topics || []) {
    stmts.push(db.prepare('INSERT INTO topics (id, lesson_id, title, sort_order, status, drive_folder_id, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)').bind(r.id, r.lesson_id, r.title, r.sort_order ?? 0, r.status, r.drive_folder_id ?? null, r.updated_at || new Date().toISOString()));
  }
  for (const r of data.videos || []) {
    stmts.push(db.prepare('INSERT INTO videos (id, topic_id, title, drive_file_id, resource_key, duration_seconds, sort_order, status, share_verified_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)').bind(r.id, r.topic_id, r.title, r.drive_file_id, r.resource_key ?? null, r.duration_seconds ?? null, r.sort_order ?? 0, r.status, r.share_verified_at ?? null, r.updated_at || new Date().toISOString()));
  }
  await db.batch(stmts);
  await audit(db, sub, 'RESTORE_BACKUP', null);
  return jsonRes(c, { ok: true });
});

app.all('/api/*', (c) => jsonRes(c, { ok: false, code: 'NOT_FOUND' }, 404));

app.all('*', async (c) => {
  if (!c.env?.ASSETS) return jsonRes(c, { ok: false, code: 'ASSETS_NOT_CONFIGURED' }, 503);
  return c.env.ASSETS.fetch(c.req.raw);
});

export default app;
