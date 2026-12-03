import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../worker/index.mjs';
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
