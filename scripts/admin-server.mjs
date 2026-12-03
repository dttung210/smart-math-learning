import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';

const execFileAsync = promisify(execFile);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const LOCAL_DIR = path.join(ROOT_DIR, '.local');
const BACKUP_DIR = path.join(LOCAL_DIR, 'backups');
const ADMIN_DATA_PATH = path.join(LOCAL_DIR, 'admin-data.json');
const DIST_DIR = path.join(ROOT_DIR, 'web', 'dist');
const PUBLIC_CATALOG_PATH = path.join(ROOT_DIR, 'web', 'public', 'catalog.json');
const DIST_CATALOG_PATH = path.join(DIST_DIR, 'catalog.json');

const HOST = '127.0.0.1';
const PORT = Number(process.env.SML_PORT || 8787);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
};

function ensureDirs() {
  fs.mkdirSync(LOCAL_DIR, { recursive: true });
  fs.mkdirSync(BACKUP_DIR, { recursive: true });
}

function defaultAdminData() {
  return {
    version: '1.0',
    updatedAt: new Date().toISOString(),
    settings: {
      rootFolderId: '',
      googleClientId: '',
      ownerEmail: 'dttung210@gmail.com',
    },
    courses: [],
    chapters: [],
    lessons: [],
    topics: [],
    videos: [],
  };
}

function readAdminData() {
  ensureDirs();
  if (!fs.existsSync(ADMIN_DATA_PATH)) {
    const init = defaultAdminData();
    fs.writeFileSync(ADMIN_DATA_PATH, JSON.stringify(init, null, 2), 'utf8');
    return init;
  }
  return JSON.parse(fs.readFileSync(ADMIN_DATA_PATH, 'utf8'));
}

function buildPublicCatalog(data) {
  const sortFn = (a, b) => (Number(a.sort_order) || 0) - (Number(b.sort_order) || 0);
  const courses = (data.courses || [])
    .filter((c) => c.status === 'published')
    .sort(sortFn)
    .map((c) => ({ id: c.id, title: c.title, sort_order: c.sort_order }));
  const cSet = new Set(courses.map((c) => c.id));

  const chapters = (data.chapters || [])
    .filter((ch) => ch.status === 'published' && cSet.has(ch.course_id))
    .sort(sortFn)
    .map((ch) => ({ id: ch.id, course_id: ch.course_id, title: ch.title, sort_order: ch.sort_order }));
  const chSet = new Set(chapters.map((ch) => ch.id));

  const lessons = (data.lessons || [])
    .filter((l) => l.status === 'published' && chSet.has(l.chapter_id))
    .sort(sortFn)
    .map((l) => ({ id: l.id, chapter_id: l.chapter_id, title: l.title, sort_order: l.sort_order }));
  const lSet = new Set(lessons.map((l) => l.id));

  const topics = (data.topics || [])
    .filter((t) => t.status === 'published' && lSet.has(t.lesson_id))
    .sort(sortFn)
    .map((t) => ({ id: t.id, lesson_id: t.lesson_id, title: t.title, sort_order: t.sort_order }));
  const tSet = new Set(topics.map((t) => t.id));

  const videos = (data.videos || [])
    .filter((v) => v.status === 'published' && tSet.has(v.topic_id))
    .sort(sortFn)
    .map((v) => ({
      id: v.id,
      topic_id: v.topic_id,
      title: v.title,
      drive_file_id: v.drive_file_id,
      sort_order: v.sort_order,
    }));

  return {
    version: '1.0',
    updatedAt: new Date().toISOString(),
    courses,
    chapters,
    lessons,
    topics,
    videos,
  };
}

function writeAdminAndPublicCatalog(data) {
  ensureDirs();
  data.updatedAt = new Date().toISOString();
  fs.writeFileSync(ADMIN_DATA_PATH, JSON.stringify(data, null, 2), 'utf8');

  const pub = buildPublicCatalog(data);
  fs.mkdirSync(path.dirname(PUBLIC_CATALOG_PATH), { recursive: true });
  fs.writeFileSync(PUBLIC_CATALOG_PATH, JSON.stringify(pub, null, 2), 'utf8');
  if (fs.existsSync(DIST_DIR)) {
    fs.writeFileSync(DIST_CATALOG_PATH, JSON.stringify(pub, null, 2), 'utf8');
  }
  return pub;
}

function createBackupFile(data, label = 'auto') {
  ensureDirs();
  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  const safeLabel = String(label || 'auto').replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 30);
  const fileName = `backup_${stamp}_${safeLabel}.json`;
  fs.writeFileSync(path.join(BACKUP_DIR, fileName), JSON.stringify(data, null, 2), 'utf8');
  return fileName;
}

async function readJsonBody(req) {
  const chunks = [];
  let total = 0;
  for await (const ch of req) {
    total += ch.length;
    if (total > 2 * 1024 * 1024) throw new Error('Payload quá lớn.');
    chunks.push(ch);
  }
  const text = Buffer.concat(chunks).toString('utf8');
  return text ? JSON.parse(text) : {};
}

function sendJson(res, data, status = 200) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
  });
  res.end(JSON.stringify(data));
}

async function getGitStatus() {
  try {
    const { stdout: branch } = await execFileAsync('git', ['-C', ROOT_DIR, 'rev-parse', '--abbrev-ref', 'HEAD']);
    const { stdout: remote } = await execFileAsync('git', ['-C', ROOT_DIR, 'remote', 'get-url', 'origin']).catch(() => ({ stdout: '' }));
    const { stdout: status } = await execFileAsync('git', ['-C', ROOT_DIR, 'status', '--short']);
    return {
      ok: true,
      branch: branch.trim(),
      remote: remote.trim(),
      hasRemote: remote.trim().length > 0,
      dirty: status.trim().length > 0,
    };
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

async function syncAndPublishGitHub() {
  const gitInfo = await getGitStatus();
  if (!gitInfo.hasRemote) {
    return {
      ok: false,
      code: 'NO_GITHUB_REMOTE',
      error: 'Chưa kết nối kho GitHub (origin). Hãy hoàn tất bước kết nối GitHub trước khi xuất bản.',
    };
  }

  // Stage only safe project files (never .local, secrets, or videos — enforced by .gitignore too)
  await execFileAsync('git', ['-C', ROOT_DIR, 'add', 'web/public/catalog.json', '.github/workflows/deploy-pages.yml', 'web/']);
  const { stdout: staged } = await execFileAsync('git', ['-C', ROOT_DIR, 'diff', '--cached', '--name-only']);
  if (staged.trim()) {
    // Safety scan: block any secret/local files from being committed
    for (const f of staged.trim().split(/\r?\n/)) {
      if (f.includes('.local/') || f.includes('.env') || f.includes('.secret') || f.includes('admin-data.json')) {
        await execFileAsync('git', ['-C', ROOT_DIR, 'reset', 'HEAD', '--', f]);
        throw new Error(`Phát hiện file nhạy cảm bị chặn: ${f}`);
      }
    }
    const msg = `Cap nhat hoc lieu (${new Date().toISOString().slice(0, 16).replace('T', ' ')})`;
    await execFileAsync('git', ['-C', ROOT_DIR, 'commit', '-m', msg]);
  }
  await execFileAsync('git', ['-C', ROOT_DIR, 'push', 'origin', gitInfo.branch || 'HEAD']);
  return { ok: true, branch: gitInfo.branch, remote: gitInfo.remote };
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://${HOST}:${PORT}`);
  const p = url.pathname;

  // Enforce local origin on mutations
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    const origin = req.headers.origin || '';
    if (origin && origin !== `http://${HOST}:${PORT}` && origin !== `http://localhost:${PORT}`) {
      return sendJson(res, { ok: false, error: 'Origin không hợp lệ.' }, 403);
    }
  }

  try {
    if (p === '/local-api/status' && req.method === 'GET') {
      const data = readAdminData();
      const git = await getGitStatus();
      const backups = fs.readdirSync(BACKUP_DIR).filter((f) => f.endsWith('.json')).sort().reverse();
      return sendJson(res, {
        ok: true,
        isLocalAdmin: true,
        data,
        git,
        backups,
      });
    }

    if (p === '/local-api/save' && req.method === 'POST') {
      const body = await readJsonBody(req);
      if (!body.data || typeof body.data !== 'object') {
        return sendJson(res, { ok: false, error: 'Dữ liệu không hợp lệ.' }, 400);
      }
      const prev = readAdminData();
      createBackupFile(prev, 'pre_save');
      const pub = writeAdminAndPublicCatalog(body.data);
      return sendJson(res, { ok: true, publicCount: pub.videos.length, data: body.data });
    }

    if (p === '/local-api/settings' && req.method === 'POST') {
      const body = await readJsonBody(req);
      const data = readAdminData();
      data.settings = {
        ...data.settings,
        ...(body.googleClientId !== undefined ? { googleClientId: String(body.googleClientId).trim() } : {}),
        ...(body.rootFolderId !== undefined ? { rootFolderId: String(body.rootFolderId).trim() } : {}),
        ...(body.ownerEmail !== undefined ? { ownerEmail: String(body.ownerEmail).trim() } : {}),
      };
      writeAdminAndPublicCatalog(data);
      return sendJson(res, { ok: true, settings: data.settings });
    }

    if (p === '/local-api/backup' && req.method === 'POST') {
      const body = await readJsonBody(req);
      const data = readAdminData();
      const fileName = createBackupFile(data, body.label || 'manual');
      return sendJson(res, { ok: true, fileName });
    }

    if (p === '/local-api/restore' && req.method === 'POST') {
      const body = await readJsonBody(req);
      const fileName = path.basename(String(body.fileName || ''));
      const full = path.join(BACKUP_DIR, fileName);
      if (!fileName || !fs.existsSync(full)) {
        return sendJson(res, { ok: false, error: 'Không tìm thấy file sao lưu.' }, 404);
      }
      const cur = readAdminData();
      createBackupFile(cur, 'pre_restore');
      const restored = JSON.parse(fs.readFileSync(full, 'utf8'));
      writeAdminAndPublicCatalog(restored);
      return sendJson(res, { ok: true, data: restored });
    }

    if (p === '/local-api/publish-github' && req.method === 'POST') {
      const result = await syncAndPublishGitHub();
      return sendJson(res, result, result.ok ? 200 : 400);
    }

    // Serve static files from web/dist
    let relPath = p === '/' || p === '/admin' ? '/index.html' : p;
    let filePath = path.join(DIST_DIR, relPath);
    if (!filePath.startsWith(DIST_DIR) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
      filePath = path.join(DIST_DIR, 'index.html');
    }
    if (!fs.existsSync(filePath)) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('Chưa build web/dist. Hãy chạy npm run build trong web/.');
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
    fs.createReadStream(filePath).pipe(res);
  } catch (err) {
    sendJson(res, { ok: false, error: err.message || 'Lỗi máy chủ cục bộ.' }, 500);
  }
});

server.listen(PORT, HOST, () => {
  console.log(`SMART MATH LEARNING Local Admin Server running at http://${HOST}:${PORT}/admin`);
});
