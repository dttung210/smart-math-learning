import test from 'node:test';
import assert from 'node:assert/strict';
import worker, { extractAndNormalizeHashtags, computeRankedStagePoints, validateAttachmentInput } from '../worker/index.mjs';
const req=(path,method='GET')=>new Request('https://example.test'+path,{method});
test('health is explicit about unfinished admin',async()=>{
 const r=await worker.fetch(req('/api/health'),{});
 assert.equal(r.status,200); assert.equal((await r.json()).adminReady,false);
});
test('admin and mutation fail closed',async()=>{
 for(const [path,method] of [['/api/admin','GET'],['/api/admin/videos','POST'],['/api/catalog','DELETE']]){
  assert.equal((await worker.fetch(req(path,method),{})).status,503);
 }
});
test('catalog without DB reports unavailable',async()=>{
 assert.equal((await worker.fetch(req('/api/catalog'),{})).status,503);
});
test('catalog pagination binds parameters, filters ancestor statuses in SQL',async()=>{
 const DB={prepare(sql){for(const a of ['c','ch','l','t','v'])assert.ok(sql.includes(`${a}.status='published'`));return {bind(limit,offset){assert.equal(limit,101);assert.equal(offset,10);return {all:async()=>({results:Array.from({length:101},(_,i)=>({video_id:String(i)}))})}}}}};
 const r=await worker.fetch(req('/api/catalog?offset=10'),{DB});const b=await r.json();
 assert.equal(b.items.length,100);assert.equal(b.nextOffset,110);
 assert.equal((await worker.fetch(req('/api/catalog?offset=-1'),{DB})).status,400);
});
test('DB failures do not leak errors',async()=>{
 const r=await worker.fetch(req('/api/catalog'),{DB:{prepare(){throw Error('PRIVATE')}}});
 assert.equal(r.status,503);assert.ok(!(await r.text()).includes('PRIVATE'));
});

function makeCampaignMockDB(questions) {
 const nowFuture = Math.floor(Date.now() / 1000) + 3600;
 return {
  prepare(sql) {
   return {
    bind() {
     return {
      async first() {
       if (sql.includes('FROM sessions')) return { token_hash: 'h', user_id: 'u1', expires_at: nowFuture, revoked_at: null };
       if (sql.includes('FROM users')) return { id: 'u1', code: 'HS01', full_name: 'Test', status: 'active', expires_at: null };
       if (sql.includes('FROM game_campaign_progress')) {
        return { stage1_done: 7, stage2_done: 7, stage3_done: 7, stage4_done: 7, medal_earned: 1, tier_unlocked: 3 };
       }
       return null;
      },
      async all() {
       if (sql.includes('FROM enrollments')) return { results: [{ course_id: 'CRS_KNTT_6', expires_at: null, title: 'Toán 6' }] };
       if (sql.includes('FROM game_questions')) return { results: questions };
       if (sql.includes('FROM chapter_flashcards')) return { results: [] };
       return { results: [] };
      },
     };
    },
   };
  },
 };
}

function makeQuestionBank(easyN, medN, hardN) {
 const opts = ['A', 'B', 'C', 'D'];
 const out = [];
 const push = (diff, n) => {
  for (let i = 1; i <= n; i++) {
   out.push({
    id: `${diff}_${i}`,
    grade: 6,
    chapter_id: 'CH6_1',
    chapter_title: 'Chương I',
    question_type: 'practice',
    difficulty: diff,
    stem: `Stem ${diff} ${i}`,
    opt_a: '1',
    opt_b: '2',
    opt_c: '3',
    opt_d: '4',
    correct_opt: opts[i % 4],
    explanation: 'ok',
    image_url: null,
   });
  }
 };
 push('easy', easyN);
 push('medium', medN);
 push('hard', hardN);
 return out;
}

const studentReq = (path) =>
 new Request('https://example.test' + path, {
  method: 'GET',
  headers: { cookie: 'sml_student_sid=' + 'a'.repeat(40) },
 });

test('campaign stage enforces strict 3-tier difficulty mix', async () => {
 const DB = makeCampaignMockDB(makeQuestionBank(16, 16, 16));

 // Tier 1 Stage 3 (10 items): 80% easy (8) + 20% medium (2)
 const r1 = await worker.fetch(studentReq('/api/game/campaign/stage?chapterId=CH6_1&stageNum=3&tier=1'), { DB });
 assert.equal(r1.status, 200);
 const b1 = await r1.json();
 assert.equal(b1.items.length, 10);
 assert.equal(new Set(b1.items.map((x) => x.id)).size, 10);
 assert.equal(b1.items.filter((x) => x.difficulty === 'easy').length, 8);
 assert.equal(b1.items.filter((x) => x.difficulty === 'medium').length, 2);
 assert.equal(b1.items.filter((x) => x.difficulty === 'hard').length, 0);

 // Tier 2 Stage 4 (12 items): 75% medium (9) + 25% hard (3)
 const r2 = await worker.fetch(studentReq('/api/game/campaign/stage?chapterId=CH6_1&stageNum=4&tier=2'), { DB });
 assert.equal(r2.status, 200);
 const b2 = await r2.json();
 assert.equal(b2.items.length, 12);
 assert.equal(new Set(b2.items.map((x) => x.id)).size, 12);
 assert.equal(b2.items.filter((x) => x.difficulty === 'medium').length, 9);
 assert.equal(b2.items.filter((x) => x.difficulty === 'hard').length, 3);
 assert.equal(b2.items.filter((x) => x.difficulty === 'easy').length, 0);

 // Tier 3 Stage 3 (10 items): 80% hard (8) + 20% medium (2)
 const r3 = await worker.fetch(studentReq('/api/game/campaign/stage?chapterId=CH6_1&stageNum=3&tier=3'), { DB });
 assert.equal(r3.status, 200);
 const b3 = await r3.json();
 assert.equal(b3.items.length, 10);
 assert.equal(new Set(b3.items.map((x) => x.id)).size, 10);
 assert.equal(b3.items.filter((x) => x.difficulty === 'hard').length, 8);
 assert.equal(b3.items.filter((x) => x.difficulty === 'medium').length, 2);
 assert.equal(b3.items.filter((x) => x.difficulty === 'easy').length, 0);
});

test('campaign stage excludeIds prioritizes unseen questions and falls back when exhausted', async () => {
 const bank = makeQuestionBank(16, 16, 16);
 const DB = makeCampaignMockDB(bank);

 // Exclude first 8 easy + first 8 medium; Tier 1 Stage 3 should return ONLY unseen IDs
 const excludeFirstBatch = [
  ...Array.from({ length: 8 }, (_, i) => `easy_${i + 1}`),
  ...Array.from({ length: 8 }, (_, i) => `medium_${i + 1}`),
 ];
 const r1 = await worker.fetch(
  studentReq(`/api/game/campaign/stage?chapterId=CH6_1&stageNum=3&tier=1&excludeIds=${excludeFirstBatch.join(',')}`),
  { DB }
 );
 assert.equal(r1.status, 200);
 const b1 = await r1.json();
 assert.equal(b1.items.length, 10);
 for (const item of b1.items) {
  assert.ok(!excludeFirstBatch.includes(item.id), `Expected unseen question, got ${item.id}`);
 }

 // Exclude ALL questions in the bank -> should still return 10 unique questions (cycle reset)
 const allIds = bank.map((q) => q.id);
 const r2 = await worker.fetch(
  studentReq(`/api/game/campaign/stage?chapterId=CH6_1&stageNum=3&tier=1&excludeIds=${allIds.join(',')}`),
  { DB }
 );
 assert.equal(r2.status, 200);
 const b2 = await r2.json();
 assert.equal(b2.items.length, 10);
 assert.equal(new Set(b2.items.map((x) => x.id)).size, 10);
});

test('campaign stage deduplicates pattern families and real-world contexts within a single stage', async () => {
 const contexts = [
  { fam: 'ctx_cd', stem: 'Một ô tô đi từ A đến B với vận tốc 50 km/h' },
  { fam: 'ctx_bn', stem: 'Hai vòi nước cùng chảy vào một bể nước đầy sau 4 giờ' },
  { fam: 'ctx_mb', stem: 'Cửa hàng giảm giá 20% cho sản phẩm có giá niêm yết 200k' },
  { fam: 'ctx_hthang', stem: 'Cho hình thang cân ABCD có đáy lớn AB' },
  { fam: 'ctx_hthoi', stem: 'Cho hình thoi MNPQ có hai đường chéo vuông góc' },
  { fam: 'ctx_tg', stem: 'Cho tam giác ABC cân tại A' },
  { fam: 'ctx_dt', stem: 'Cho đường tròn (O; R) và tiếp tuyến AB' },
  { fam: 'ctx_bd', stem: 'Dựa vào biểu đồ cột thống kê số học sinh' },
  { fam: 'ctx_xs', stem: 'Gieo một con xúc xắc cân đối, tính xác suất' },
  { fam: 'ctx_pyt', stem: 'Áp dụng định lí Pythagore tính cạnh huyền' },
 ];
 const bank = [];
 const opts = ['A', 'B', 'C', 'D'];
 // 8 easy families (3 sibling variants each: _e01, _02, _e03) + 2 medium families (3 sibling variants each: _m01, _02, _m03)
 contexts.forEach((c, idx) => {
  const diff = idx < 8 ? 'easy' : 'medium';
  const suffixes = diff === 'easy' ? ['_e01', '_02', '_e03'] : ['_m01', '_02', '_m03'];
  suffixes.forEach((suf, j) => {
   bank.push({
    id: `${c.fam}_${j + 1}`,
    grade: 6,
    chapter_id: 'CH6_1',
    chapter_title: 'Chương I',
    question_type: 'practice',
    difficulty: diff,
    pattern_key: `${c.fam}${suf}`,
    stem: `${c.stem} (biến thể ${j + 1})`,
    opt_a: '1',
    opt_b: '2',
    opt_c: '3',
    opt_d: '4',
    correct_opt: opts[(idx + j) % 4],
    explanation: 'ok',
    image_url: null,
   });
  });
 });

 const DB = makeCampaignMockDB(bank);
 const r = await worker.fetch(studentReq('/api/game/campaign/stage?chapterId=CH6_1&stageNum=3&tier=1'), { DB });
 assert.equal(r.status, 200);
 const b = await r.json();
 assert.equal(b.items.length, 10);

 // Every single one of the 10 items must come from a distinct normalized pattern family
 const families = b.items.map((x) => x.pattern_key.replace(/_[emh]?\d+$/, ''));
 assert.equal(new Set(families).size, 10, `Expected 10 distinct pattern families, got: ${families.join(', ')}`);

 // Also test context deduplication when pattern_keys are distinct/null but stems share contexts
 const ctxOnlyBank = [];
 for (let i = 0; i < 8; i++) {
  // 2 questions per context for 8 easy contexts -> stage 1 picks 8 items, should get all 8 distinct contexts
  for (let dup = 0; dup < 2; dup++) {
   ctxOnlyBank.push({
    id: `c_${i}_${dup}`,
    grade: 6,
    chapter_id: 'CH6_1',
    chapter_title: 'Chương I',
    question_type: 'practice',
    difficulty: 'easy',
    pattern_key: null,
    stem: `${contexts[i].stem} #${dup}`,
    opt_a: '1',
    opt_b: '2',
    opt_c: '3',
    opt_d: '4',
    correct_opt: opts[(i + dup) % 4],
    explanation: 'ok',
    image_url: null,
   });
  }
 }
 const DB2 = makeCampaignMockDB(ctxOnlyBank);
 const r2 = await worker.fetch(studentReq('/api/game/campaign/stage?chapterId=CH6_1&stageNum=1&tier=1'), { DB: DB2 });
 assert.equal(r2.status, 200);
 const b2 = await r2.json();
 assert.equal(b2.items.length, 8);
 const ctxBuckets = b2.items.map((x) => x.id.split('_')[1]);
 assert.equal(new Set(ctxBuckets).size, 8, `Expected 8 distinct contexts, got buckets: ${ctxBuckets.join(', ')}`);
});

test('campaign stage excludePatterns prioritizes fresh pattern families across consecutive runs', async () => {
 const bank = [];
 const opts = ['A', 'B', 'C', 'D'];
 // 16 distinct easy pattern families (1 question each) + 4 distinct medium pattern families
 for (let i = 1; i <= 16; i++) {
  bank.push({
   id: `easy_${i}`,
   grade: 6,
   chapter_id: 'CH6_1',
   chapter_title: 'Chương I',
   question_type: 'practice',
   difficulty: 'easy',
   pattern_key: `pat_easy_${i}_e01`,
   stem: `Bài toán dễ số ${i}`,
   opt_a: '1',
   opt_b: '2',
   opt_c: '3',
   opt_d: '4',
   correct_opt: opts[i % 4],
   explanation: 'ok',
   image_url: null,
  });
 }
 for (let i = 1; i <= 4; i++) {
  bank.push({
   id: `med_${i}`,
   grade: 6,
   chapter_id: 'CH6_1',
   chapter_title: 'Chương I',
   question_type: 'practice',
   difficulty: 'medium',
   pattern_key: `pat_med_${i}_m02`,
   stem: `Bài toán vừa số ${i}`,
   opt_a: '1',
   opt_b: '2',
   opt_c: '3',
   opt_d: '4',
   correct_opt: opts[i % 4],
   explanation: 'ok',
   image_url: null,
  });
 }

 const DB = makeCampaignMockDB(bank);
 // Run 1: Tier 1 Stage 3 (8 easy + 2 medium)
 const r1 = await worker.fetch(studentReq('/api/game/campaign/stage?chapterId=CH6_1&stageNum=3&tier=1'), { DB });
 assert.equal(r1.status, 200);
 const b1 = await r1.json();
 assert.equal(b1.items.length, 10);
 const run1Patterns = b1.items.map((x) => x.pattern_key);
 const run1Families = new Set(run1Patterns.map((p) => p.replace(/_[emh]?\d+$/, '')));

 // Run 2: Pass ONLY excludePatterns (no excludeIds) -> must pick all 10 fresh pattern families!
 const r2 = await worker.fetch(
  studentReq(`/api/game/campaign/stage?chapterId=CH6_1&stageNum=3&tier=1&excludePatterns=${encodeURIComponent(run1Patterns.join(','))}`),
  { DB }
 );
 assert.equal(r2.status, 200);
 const b2 = await r2.json();
 assert.equal(b2.items.length, 10);
 for (const item of b2.items) {
  const fam = item.pattern_key.replace(/_[emh]?\d+$/, '');
  assert.ok(!run1Families.has(fam), `Expected fresh pattern family, got repeated family ${fam}`);
 }
});

test('campaign stage preserves image_url and pattern_key on both MCQ and TF items', async () => {
 const bank = makeQuestionBank(10, 4, 2).map((q, idx) => ({
  ...q,
  image_url: idx % 2 === 0 ? `https://cdn.example.test/img/${q.id}.png` : null,
  pattern_key: `g6_c1_pat_${idx + 1}_e01`,
 }));
 const DB = makeCampaignMockDB(bank);
 const byId = new Map(bank.map((q) => [q.id, q]));

 for (const stageNum of [1, 2, 3, 4]) {
  const r = await worker.fetch(studentReq(`/api/game/campaign/stage?chapterId=CH6_1&stageNum=${stageNum}&tier=1`), { DB });
  assert.equal(r.status, 200);
  const b = await r.json();
  assert.ok(b.items.length > 0);
  for (const item of b.items) {
   const src = byId.get(item.id);
   assert.ok(src, `Unknown item id ${item.id}`);
   assert.ok('image_url' in item, `Missing image_url on stage ${stageNum} item ${item.id}`);
   assert.ok('pattern_key' in item, `Missing pattern_key on stage ${stageNum} item ${item.id}`);
   assert.equal(item.image_url, src.image_url || null);
   assert.equal(item.pattern_key, src.pattern_key || null);
  }
 }
});

test('admin analytics endpoints reject unauthenticated requests with 401', async () => {
 const env = { DB: {}, GOOGLE_CLIENT_ID: 'test-client-id', OWNER_EMAIL: 'owner@example.test' };
 const rWatchers = await worker.fetch(req('/api/admin/analytics/video-watchers?videoId=VID_1'), env);
 assert.equal(rWatchers.status, 401);
 const rLoginHistory = await worker.fetch(req('/api/admin/analytics/login-history'), env);
 assert.equal(rLoginHistory.status, 401);
});

test('forum pin endpoint rejects unauthenticated and cross-origin requests with 401/403', async () => {
 const env = { DB: {}, GOOGLE_CLIENT_ID: 'test-client-id', OWNER_EMAIL: 'owner@example.test' };
 const rQuestions = await worker.fetch(req('/api/forum/questions/test/pin', 'POST'), env);
 assert.ok([401, 403].includes(rQuestions.status), `Expected 401/403, got ${rQuestions.status}`);
 const rPosts = await worker.fetch(req('/api/forum/posts/test/pin', 'POST'), env);
 assert.ok([401, 403].includes(rPosts.status), `Expected 401/403, got ${rPosts.status}`);
 const rCsrf = await worker.fetch(
  new Request('https://example.test/api/forum/questions/test/pin', {
   method: 'POST',
   headers: { origin: 'https://evil.example' },
  }),
  env
 );
 assert.equal(rCsrf.status, 403);
});

test('extractAndNormalizeHashtags normalizes, deduplicates, supports Vietnamese, and caps at 8 tags', () => {
 const tags = extractAndNormalizeHashtags(
  ['#Toan9', 'hinh_hoc', 'TOAN9', '  #OnThi10! '],
  'Hỏi bài #meohoc #Toán_9 #hinh_hoc xem https://example.test/x#anchor (#daiso) #t1 #t2 #t3 #t4'
 );
 assert.deepEqual(tags, ['toan9', 'hinh_hoc', 'onthi10', 'meohoc', 'toán_9', 'daiso', 't1', 't2']);
 assert.equal(tags.length, 8);
 assert.deepEqual(extractAndNormalizeHashtags('#toan8, hinhhoc #TOAN8', ''), ['toan8', 'hinhhoc']);
 assert.deepEqual(extractAndNormalizeHashtags(null, ''), []);
});

test('computeRankedStagePoints scales across Tiers 1-3, caps speed & combo bonuses, and returns 0 on zero correct', () => {
 // Zero or negative correctCount always returns 0 regardless of time/combo/tier
 assert.equal(computeRankedStagePoints({ correctCount: 0, totalCount: 10, timeMs: 10000, maxCombo: 10, tier: 3 }), 0);
 assert.equal(computeRankedStagePoints({ correctCount: -2, totalCount: 10, timeMs: 10000, maxCombo: 5, tier: 2 }), 0);

 // Tier 1 (x1.0): 8 correct (base=80), 90000ms (speedBonus=15), combo 3 (comboBonus=12) => 107
 assert.equal(computeRankedStagePoints({ correctCount: 8, totalCount: 10, timeMs: 90000, maxCombo: 3, tier: 1 }), 107);

 // Tier 2 (x1.5): same inputs => round(107 * 1.5) = 161
 assert.equal(computeRankedStagePoints({ correctCount: 8, totalCount: 10, timeMs: 90000, maxCombo: 3, tier: 2 }), 161);

 // Tier 3 (x2.5): same inputs => round(107 * 2.5) = 268
 assert.equal(computeRankedStagePoints({ correctCount: 8, totalCount: 10, timeMs: 90000, maxCombo: 3, tier: 3 }), 268);

 // Speed bonus cap (<= 30) and Combo bonus cap (<= 20):
 // timeMs=0 (or negative) => speedBonus=30; maxCombo=10 => comboBonus=20; 10 correct => base=100; total=150
 assert.equal(computeRankedStagePoints({ correctCount: 10, totalCount: 10, timeMs: 0, maxCombo: 10, tier: 1 }), 150);
 assert.equal(computeRankedStagePoints({ correctCount: 10, totalCount: 10, timeMs: -5000, maxCombo: 99, tier: 1 }), 150);
 // Tier 3 at max speed & combo cap => round(150 * 2.5) = 375
 assert.equal(computeRankedStagePoints({ correctCount: 10, totalCount: 10, timeMs: 0, maxCombo: 10, tier: 3 }), 375);

 // Slow completion (>= 180000ms) gives speedBonus=0
 assert.equal(computeRankedStagePoints({ correctCount: 5, totalCount: 10, timeMs: 180000, maxCombo: 0, tier: 1 }), 50);
 assert.equal(computeRankedStagePoints({ correctCount: 5, totalCount: 10, timeMs: 300000, maxCombo: 0, tier: 2 }), 75);
 assert.equal(computeRankedStagePoints({ correctCount: 5, totalCount: 10, timeMs: 300000, maxCombo: 0, tier: 3 }), 125);
});

test('campaign stage enforces sequential per-tier bitmask unlock for Tier 2 and Tier 3', async () => {
 const nowFuture = Math.floor(Date.now() / 1000) + 3600;
 const bank = makeQuestionBank(16, 16, 16);
 // Tier 1 completed (bit 1 = 1 on all 4 stages), tier_unlocked = 3, but Tier 2 only completed Stage 1 (bit 2 = 2 -> 1|2 = 3)
 const DB = {
  prepare(sql) {
   return {
    bind() {
     return {
      async first() {
       if (sql.includes('FROM sessions')) return { token_hash: 'h', user_id: 'u1', expires_at: nowFuture, revoked_at: null };
       if (sql.includes('FROM users')) return { id: 'u1', code: 'HS01', full_name: 'Test', status: 'active', expires_at: null };
       if (sql.includes('FROM game_campaign_progress')) {
        return { stage1_done: 3, stage2_done: 1, stage3_done: 1, stage4_done: 1, medal_earned: 1, tier_unlocked: 3 };
       }
       return null;
      },
      async all() {
       if (sql.includes('FROM enrollments')) return { results: [{ course_id: 'CRS_KNTT_6', expires_at: null, title: 'Toán 6' }] };
       if (sql.includes('FROM game_questions')) return { results: bank };
       if (sql.includes('FROM chapter_flashcards')) return { results: [] };
       return { results: [] };
      },
     };
    },
   };
  },
 };

 // Tier 2 Stage 2 is allowed because stage1_done has bit 2 set (3 & 2 !== 0)
 const rT2S2 = await worker.fetch(studentReq('/api/game/campaign/stage?chapterId=CH6_1&stageNum=2&tier=2'), { DB });
 assert.equal(rT2S2.status, 200);

 // Tier 2 Stage 3 is locked (403) because stage2_done is 1 (1 & 2 === 0)
 const rT2S3 = await worker.fetch(studentReq('/api/game/campaign/stage?chapterId=CH6_1&stageNum=3&tier=2'), { DB });
 assert.equal(rT2S3.status, 403);

 // Tier 3 Stage 1 is allowed (always unlocked once tier_unlocked >= 3)
 const rT3S1 = await worker.fetch(studentReq('/api/game/campaign/stage?chapterId=CH6_1&stageNum=1&tier=3'), { DB });
 assert.equal(rT3S1.status, 200);

 // Tier 3 Stage 2 is locked (403) because stage1_done is 3 (3 & 4 === 0)
 const rT3S2 = await worker.fetch(studentReq('/api/game/campaign/stage?chapterId=CH6_1&stageNum=2&tier=3'), { DB });
 assert.equal(rT3S2.status, 403);
});

test('attachments upload rejects unauthenticated requests (401) and blocks dangerous extensions (400)', async () => {
 const DB = makeCampaignMockDB([]);

 // Unauthenticated same-origin POST -> 401
 const unauthRes = await worker.fetch(
  new Request('https://example.test/api/attachments/upload', {
   method: 'POST',
   headers: { Origin: 'https://example.test', 'Content-Type': 'application/json' },
   body: JSON.stringify({ scope: 'forum', fileName: 'baitap.pdf', dataBase64: btoa('hello') }),
  }),
  { DB }
 );
 assert.equal(unauthRes.status, 401);

 // Authenticated student uploading .exe or .html -> 400
 for (const badFile of ['payload.exe', 'evil.html', 'xss.svg']) {
  const badRes = await worker.fetch(
   new Request('https://example.test/api/attachments/upload', {
    method: 'POST',
    headers: {
     Origin: 'https://example.test',
     'Content-Type': 'application/json',
     cookie: 'sml_student_sid=' + 'a'.repeat(40),
    },
    body: JSON.stringify({ scope: 'forum', fileName: badFile, dataBase64: btoa('MZ') }),
   }),
   { DB }
  );
  assert.equal(badRes.status, 400, `Expected 400 for ${badFile}`);
 }

 // validateAttachmentInput enforces 1.5MB cap & allows Drive links
 const okDrive = validateAttachmentInput({ fileName: 'de-cuong.pdf', driveUrl: 'https://drive.google.com/file/d/abc/view' });
 assert.equal(okDrive.ok, true);
 const badDrive = validateAttachmentInput({ fileName: 'de-cuong.pdf', driveUrl: 'https://evil.example.com/file.pdf' });
 assert.equal(badDrive.ok, false);
});

test('GET /api/attachments/:id rejects other student accessing dm attachment with 403', async () => {
 const nowFuture = Math.floor(Date.now() / 1000) + 3600;
 const DB = {
  prepare(sql) {
   return {
    bind() {
     return {
      async first() {
       if (sql.includes('FROM sessions')) return { token_hash: 'h', user_id: 'stu_other', expires_at: nowFuture, revoked_at: null };
       if (sql.includes('FROM users')) return { id: 'stu_other', code: 'HS02', full_name: 'Other', status: 'active', expires_at: null };
       if (sql.includes('FROM file_attachments')) {
        return {
         id: 'ATT_DM_1',
         scope: 'dm',
         target_id: null,
         student_id: 'stu_owner',
         owner_role: 'admin',
         owner_id: 'adm_1',
         file_name: 'secret.pdf',
         mime_type: 'application/pdf',
         file_size: 5,
         data_base64: btoa('hello'),
         drive_url: null,
         expires_at: '2099-01-01T00:00:00Z',
        };
       }
       return null;
      },
     };
    },
   };
  },
 };

 const res = await worker.fetch(studentReq('/api/attachments/ATT_DM_1'), { DB });
 assert.equal(res.status, 403);
});

test('admin dm endpoints reject unauthenticated requests with 401', async () => {
 const DB = makeCampaignMockDB([]);
 const env = { DB, GOOGLE_CLIENT_ID: 'gid', OWNER_EMAIL: 'owner@example.com' };

 const r1 = await worker.fetch(req('/api/admin/dm/threads'), env);
 assert.equal(r1.status, 401);

 const r2 = await worker.fetch(req('/api/admin/dm/messages?studentId=u1'), env);
 assert.equal(r2.status, 401);

 const r3 = await worker.fetch(
  new Request('https://example.test/api/admin/dm/send', {
   method: 'POST',
   headers: { Origin: 'https://example.test', 'Content-Type': 'application/json' },
   body: JSON.stringify({ studentId: 'u1', message: 'hi' }),
  }),
  env
 );
 assert.equal(r3.status, 401);

 const r4 = await worker.fetch(
  new Request('https://example.test/api/admin/dm/delete', {
   method: 'POST',
   headers: { Origin: 'https://example.test', 'Content-Type': 'application/json' },
   body: JSON.stringify({ messageId: 'DM_1' }),
  }),
  env
 );
 assert.equal(r4.status, 401);
});

test('POST /api/admin/courses/:id/cover rejects unauthenticated (401), cross-origin (403), and invalid paths (400)', async () => {
 const nowFuture = Math.floor(Date.now() / 1000) + 3600;
 const DB = {
  prepare(sql) {
   return {
    bind() {
     return {
      async first() {
       if (sql.includes('FROM sessions')) return { token_hash: 'h', google_sub: 'adm_1', expires_at: nowFuture, revoked_at: null };
       if (sql.includes('FROM courses')) return { id: 'CRS_KNTT_6' };
       return null;
      },
      async run() {
       return { success: true };
      },
     };
    },
   };
  },
 };
 const env = { DB, GOOGLE_CLIENT_ID: 'gid', OWNER_EMAIL: 'owner@example.com' };

 // Unauthenticated -> 401
 const r401 = await worker.fetch(
  new Request('https://example.test/api/admin/courses/CRS_KNTT_6/cover', {
   method: 'POST',
   headers: { Origin: 'https://example.test', 'Content-Type': 'application/json' },
   body: JSON.stringify({ coverImage: '/images/grade-6-editorial.jpg' }),
  }),
  env
 );
 assert.equal(r401.status, 401);

 // Cross-origin -> 403
 const r403 = await worker.fetch(
  new Request('https://example.test/api/admin/courses/CRS_KNTT_6/cover', {
   method: 'POST',
   headers: {
    Origin: 'https://evil.test',
    'Content-Type': 'application/json',
    cookie: 'sml_admin_sid=' + 'a'.repeat(40),
   },
   body: JSON.stringify({ coverImage: '/images/grade-6-editorial.jpg' }),
  }),
  env
 );
 assert.equal(r403.status, 403);

 // Invalid URL -> 400
 const r400 = await worker.fetch(
  new Request('https://example.test/api/admin/courses/CRS_KNTT_6/cover', {
   method: 'POST',
   headers: {
    Origin: 'https://example.test',
    'Content-Type': 'application/json',
    cookie: 'sml_admin_sid=' + 'a'.repeat(40),
   },
   body: JSON.stringify({ coverImage: 'https://evil.test/x.jpg' }),
  }),
  env
 );
 assert.equal(r400.status, 400);

 // Valid /images/... -> 200
 const r200 = await worker.fetch(
  new Request('https://example.test/api/admin/courses/CRS_KNTT_6/cover', {
   method: 'POST',
   headers: {
    Origin: 'https://example.test',
    'Content-Type': 'application/json',
    cookie: 'sml_admin_sid=' + 'a'.repeat(40),
   },
   body: JSON.stringify({ coverImage: '/images/grade-6-editorial.jpg' }),
  }),
  env
 );
 assert.equal(r200.status, 200);
 const b200 = await r200.json();
 assert.equal(b200.cover_image, '/images/grade-6-editorial.jpg');
});

test('wardrobe endpoints enforce auth (401), 1-time gender lock (403), and admin unlock (401 unauth)', async () => {
 const nowFuture = Math.floor(Date.now() / 1000) + 3600;
 const DB = {
  prepare(sql) {
   return {
    bind() {
     return {
      async first() {
       if (sql.includes('FROM sessions')) return { token_hash: 'h', user_id: 'u1', expires_at: nowFuture, revoked_at: null };
       if (sql.includes('FROM users')) return { id: 'u1', code: 'HS01', full_name: 'Test', status: 'active', expires_at: null };
       if (sql.includes('FROM student_wardrobe')) {
        return {
         student_id: 'u1',
         gender: 'boy',
         gender_locked: 1,
         hat_id: 'hat_none',
         outfit_id: 'outfit_boy_uniform',
         weapon_id: 'weapon_wood_sword',
         aura_id: 'aura_none',
         owned_items_json: '[]',
        };
       }
       return null;
      },
      async run() {
       return { success: true, meta: { changes: 0 } };
      },
     };
    },
   };
  },
 };

 // Unauthenticated GET /api/student/wardrobe -> 401
 const r401 = await worker.fetch(req('/api/student/wardrobe'), { DB });
 assert.equal(r401.status, 401);

 // Locked gender cannot be changed by student -> 403
 const r403 = await worker.fetch(
  new Request('https://example.test/api/student/wardrobe/choose-gender', {
   method: 'POST',
   headers: {
    Origin: 'https://example.test',
    'Content-Type': 'application/json',
    cookie: 'sml_student_sid=' + 'a'.repeat(40),
   },
   body: JSON.stringify({ gender: 'girl' }),
  }),
  { DB }
 );
 assert.equal(r403.status, 403);

 // Admin unlock-gender rejects unauthenticated -> 401
 const rAdm401 = await worker.fetch(
  new Request('https://example.test/api/admin/students/u1/unlock-gender', {
   method: 'POST',
   headers: { Origin: 'https://example.test', 'Content-Type': 'application/json' },
   body: JSON.stringify({}),
  }),
  { DB, GOOGLE_CLIENT_ID: 'gid', OWNER_EMAIL: 'owner@example.com' }
 );
 assert.equal(rAdm401.status, 401);
});
