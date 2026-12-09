'use strict';
// Kayıt motoru: önce cihaza yazar, arka planda gönderir, başka cihazın değişiklikleriyle çakışmadan birleştirir.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),Sync=require('../public/state-sync');
const source=fs.readFileSync(require.resolve('../public/app.js'),'utf8'),start=source.indexOf('    // Kayıt önce bu cihaza yazılır ve hemen tamamlanmış sayılır'),end=source.indexOf('    async function saveLegacyData(',start),actual=source.slice(start,end);
assert(start>0&&actual.includes('async function syncOnce'));
const base={_meta:{serverRevision:'1',updatedAt:1},settings:{},passengerLists:[{id:'l',passengers:[{id:'p',name:'Test',accounting:{payments:[]}}]}],tourBusPlans:{t:{version:1,buses:[]}}};
function environment({intent=base,baseline=base,remotes=[base],responses=[{ok:true,status:200,revision:'saved'}],historical=null}){
 const posts=[],warnings=[],cache=[],archives=[],retries=[],statuses=[];let reads=0;
 const env={IS_APP_MODE:true,state:structuredClone(intent),serverBase:baseline&&structuredClone(baseline),currentCompanyId:'hazeyn',clone:structuredClone,mergeDefaults:structuredClone,Date,Math,Promise,console,
  window:{TurizmStateSync:Sync,dispatchEvent(){}},Event:class{},authorizedHeaders:h=>h,statePayloadForSave:structuredClone,
  setTimeout:(fn,ms)=>ms===1500?setTimeout(fn,ms):(retries.push(ms),0),clearTimeout:id=>id&&clearTimeout(id),
  fetchSaveBaseline:async()=>historical&&structuredClone(historical),idbSet:async(k,v)=>{if(k.endsWith(':unbased-draft'))archives.push(structuredClone(v));},idbGet:async()=>null,companyCacheKey:()=>env.currentCompanyId,
  fetchRemoteData:async()=>structuredClone(remotes[Math.min(reads++,remotes.length-1)]),cacheDataLocally:async s=>cache.push(structuredClone(s)),
  prunePaymentOutbox:async()=>{},reapplyPaymentOutbox:async()=>false,flushPaymentOutbox:async()=>{},queuePaymentOps:async()=>{},paymentOpsMissingFrom:()=>[],openRecovery(){},setSyncStatus:s=>statuses.push(s),refreshAfterBackgroundSync(){},
  rememberServerBase:async s=>env.serverBase=structuredClone(s),toast:m=>warnings.push(m),
  fetch:async(_,opts)=>{posts.push(JSON.parse(opts.body));const r=responses[Math.min(posts.length-1,responses.length-1)];if(r.hold)await r.hold();if(r.offline)throw Error('Connection lost');return {...r,json:async()=>r};}};
 vm.createContext(env);vm.runInContext(actual+';globalThis.saveData=saveData;globalThis.requestSync=requestSync;',env);
 return {env,posts,warnings,cache,archives,retries,statuses,reads:()=>reads};
}
async function run(options){const e=environment(options);const ok=await e.env.saveData(options.saveOptions||{});return {...e,ok,reads:e.reads(),state:e.env.state,baseline:e.env.serverBase};}
(async()=>{
 const remote=structuredClone(base);remote._meta.serverRevision='2';remote.passengerLists[0].passengers[0].accounting.payments.push({id:'paid',amount:100});
 // Değişiklik yoksa gönderilmez; sunucudaki yeni ödeme ekrana gelir.
 const noOp=await run({remotes:[remote]});assert.equal(noOp.ok,true);assert.equal(noOp.posts.length,0);assert.equal(noOp.state.passengerLists[0].passengers[0].accounting.payments.length,1);assert.equal(noOp.state._meta.pendingSync,undefined);
 // Normal kayıt tek POST, GET yok; onaydan sonra bekleyen işaret kalkar.
 const intent=structuredClone(base);intent.tourBusPlans.t.buses=[{id:'b',name:'Empty bus',assignments:{}}];
 const fast=await run({intent});assert.equal(fast.ok,true);assert.equal(fast.reads,0);assert.equal(fast.posts.length,1);assert.equal(fast.posts[0]._meta.serverRevision,'1');assert.equal(fast.posts[0]._meta.pendingSync,false);assert.equal(fast.posts[0]._meta.pendingSince,undefined);assert.equal(fast.state._meta.pendingSync,false);
 assert.equal(fast.cache[0]._meta.pendingSync,true,'Kayıt sunucudan önce cihaza yazılır');
 const deletion=structuredClone(base);deletion.passengerLists=[];
 const fastDelete=await run({intent:deletion});assert.equal(fastDelete.ok,true);assert.equal(fastDelete.posts.length,1);assert.equal(fastDelete.state.passengerLists.length,0);
 // Başka cihazda yeni ödeme alınmış listeyi bu cihaz silmek isterse liste silinmez; ödeme korunur.
 const staleDelete=await run({intent:deletion,remotes:[remote],responses:[{ok:false,status:409,error:'Conflict'},{ok:true,status:200,revision:'3'}]});
 assert.equal(staleDelete.ok,true);assert.equal(staleDelete.posts.length,2);assert.equal(staleDelete.posts[1].passengerLists[0].passengers[0].accounting.payments[0].id,'paid');assert(staleDelete.warnings.some(w=>w.includes('silinmedi')));
 // Farklı alanlar birleşir.
 const save=await run({intent,remotes:[remote],responses:[{ok:false,status:409,error:'Conflict'},{ok:true,status:200,revision:'3'}]});assert.equal(save.ok,true);assert.equal(save.reads,1);assert.equal(save.posts[1]._meta.serverRevision,'2');assert.equal(save.posts[1].passengerLists[0].passengers[0].accounting.payments.length,1);assert.equal(save.state.tourBusPlans.t.buses.length,1);
 const newer=structuredClone(remote);newer._meta.serverRevision='3';newer.passengerLists[0].passengers.push({id:'p2',name:'New passenger'});
 const raced=await run({intent,remotes:[remote,newer],responses:[{ok:false,status:409},{ok:false,status:409},{ok:true,status:200,revision:'4'}]});assert.equal(raced.ok,true);assert.equal(raced.posts.length,3);assert.equal(raced.posts[2]._meta.serverRevision,'3');assert.equal(raced.state.passengerLists[0].passengers.length,2);assert.equal(raced.state._meta.serverRevision,'4');
 // Aynı turun otobüs planını iki cihaz değiştirdiyse kayıt durmaz: otobüsler ve koltuklar birleşir, kullanıcıya söylenir.
 const competing=structuredClone(remote);competing.tourBusPlans.t.buses=[{id:'other',name:'Other layout',assignments:{}}];
 const conflict=await run({intent,remotes:[competing],responses:[{ok:false,status:409},{ok:true,status:200,revision:'3'}]});
 assert.equal(conflict.ok,true);assert.deepEqual(conflict.posts[1].tourBusPlans.t.buses.map(b=>b.id).sort(),['b','other']);assert.equal(conflict.posts[1].passengerLists[0].passengers[0].accounting.payments.length,1);assert.equal(conflict.warnings.length,0,'Farklı otobüsler sorunsuz birleşir');
 {const bus=(id,a)=>({id,name:id,capacity:49,assignments:a}),plan=b=>({tourBusPlans:{t:{version:1,buses:b}},_meta:{}});
  const m=Sync.merge(plan([bus('b1',{5:'x'})]),plan([bus('b1',{5:'x',6:'y'}),bus('b2',{1:'z'})]),plan([bus('b1',{5:'x',7:'y'}),bus('b3',{2:'w'})]),{resolve:'local'});
  assert.deepEqual(m.state.tourBusPlans.t.buses.map(b=>b.id).sort(),['b1','b2','b3']);assert.deepEqual(m.state.tourBusPlans.t.buses.find(b=>b.id==='b1').assignments,{5:'x',6:'y'},'Bir yolcu tek koltukta kalır; bu cihazın seçtiği koltuk');
  assert.equal(Sync.merge(plan([bus('b1',{})]),plan([bus('b1',{1:'a'})]),plan([bus('b1',{2:'b'})])).ok,false,'Çözümsüz modda eski davranış');}
 {const other=structuredClone(remote);other.passengerLists[0].passengers[0].name='Diğer cihaz';const mine=structuredClone(base);mine.passengerLists[0].passengers[0].name='Bu cihaz';
  const same=await run({intent:mine,remotes:[other],responses:[{ok:false,status:409},{ok:true,status:200,revision:'3'}]});
  assert.equal(same.ok,true);assert.equal(same.posts[1].passengerLists[0].passengers[0].name,'Bu cihaz');assert.equal(same.posts[1].passengerLists[0].passengers[0].accounting.payments.length,1);assert(same.warnings.some(w=>w.includes('son kaydedilen')));}
 // İnternet yok: kayıt cihazda tamamlanır, bekler ve kendiliğinden yeniden denenir.
 const offline=await run({intent,remotes:[null],responses:[{offline:true}]});assert.equal(offline.ok,true);assert.equal(offline.state._meta.pendingSync,true);assert.equal(offline.cache.length,1);assert.equal(offline.retries[0],5000);assert.equal(offline.statuses.at(-1),'waiting');
 // Gönderilemeyen taslak bir sonraki denemede önce sunucuyu okur ve birleştirir.
 {const e=environment({intent,remotes:[remote],responses:[{offline:true},{ok:true,status:200,revision:'3'}]});await e.env.saveData();assert.equal(e.env.state._meta.pendingSync,true);
  assert.equal(e.reads(),0);await e.env.requestSync();assert.equal(e.reads(),1);assert.equal(e.env.state._meta.pendingSync,false);assert.equal(e.posts.at(-1).passengerLists[0].passengers[0].accounting.payments.length,1);assert.equal(e.env.state.tourBusPlans.t.buses[0].id,'b');}
 // Önceki sunucu sürümü yoksa eski taslak sunucuyu ezmez: yedeklenir, güncel kayıt açılır.
 const untracked=await run({intent,baseline:null,remotes:[remote]});assert.equal(untracked.ok,true);assert.equal(untracked.posts.length,0);assert.equal(untracked.archives.length,1);assert.equal(untracked.state.passengerLists[0].passengers[0].accounting.payments.length,1);
 const recovered=await run({intent,baseline:null,remotes:[remote],historical:base});assert.equal(recovered.ok,true);assert.equal(recovered.state.passengerLists[0].passengers[0].accounting.payments.length,1);
 const unbased=structuredClone(intent);unbased._meta={pendingSync:true,updatedAt:999};unbased.tours=[{id:'stale',title:'Old local tour'}];
 const addition=structuredClone(unbased);addition.tours.unshift({id:'new',title:'Confirmed new tour'});
 const current=structuredClone(remote);current.tours=[{id:'server',title:'Current server tour'}];
 const isolated=await run({intent:addition,baseline:null,remotes:[current],saveOptions:{operationBase:unbased}});
 assert.equal(isolated.ok,true);assert.deepEqual(isolated.state.tours.map(t=>t.id).sort(),['new','server']);assert.equal(isolated.state.passengerLists[0].passengers[0].accounting.payments.length,1);assert.equal(isolated.archives.length,1);
 // Aynı alanı iki cihaz değiştirdiyse son kaydeden (bu cihaz) geçerli olur.
 const changedServer=structuredClone(current);changedServer.tours=[{id:'server',title:'Other employee title'}];
 const localBefore=structuredClone(current);delete localBefore._meta.serverRevision;const localEdit=structuredClone(localBefore);localEdit.tours[0].title='Local title';
 const lww=await run({intent:localEdit,baseline:null,remotes:[changedServer],saveOptions:{operationBase:localBefore}});assert.equal(lww.ok,true);assert.equal(lww.posts.at(-1).tours[0].title,'Local title');
 // Gönderim sürerken yapılan yeni değişiklik kaybolmaz; ardından o da gönderilir.
 {let release;const hold=()=>new Promise(r=>release=r);
  const e=environment({intent,responses:[{ok:true,status:200,revision:'2',hold},{ok:true,status:200,revision:'3'}]});
  const saving=e.env.saveData();await new Promise(r=>setImmediate(r));e.env.state.tours=[{id:'during',title:'Added while sending'}];release();await saving;
  await new Promise(r=>setImmediate(r));if(e.posts.length<2)await e.env.requestSync();
  assert.equal(e.posts.length,2);assert.equal(e.posts[1].tours[0].id,'during');assert.equal(e.env.state.tours[0].id,'during');assert.equal(e.env.state._meta.pendingSync,false);assert.equal(e.env.state.tourBusPlans.t.buses[0].id,'b');}
 // Sunucu yetki/doğrulama nedeniyle reddederse sonsuza kadar denenmez: taslak yedeklenir, onaylı kayda dönülür.
 const rejected=await run({intent,responses:[{ok:false,status:403,error:'Bu işlem için yetkiniz yok.'}]});
 assert.equal(rejected.ok,false);assert.equal(rejected.archives.length,1);assert.equal(rejected.state.tourBusPlans.t.buses.length,0);assert(rejected.warnings[0].includes('yetkiniz yok'));assert.equal(rejected.retries.length,0);
 // Sunucu yavaşsa işlem beklemez: kısa süre sonra cihazdaki kayıtla devam eder, gönderim arkada sürer.
 {let release;const hold=()=>new Promise(r=>release=r);const e=environment({intent,responses:[{ok:true,status:200,revision:'2',hold}]});
  const started=Date.now();const ok=await e.env.saveData();assert.equal(ok,true);assert(Date.now()-started<2500);assert.equal(e.env.state._meta.pendingSync,true);release();await e.env.requestSync();assert.equal(e.env.state._meta.pendingSync,false);}
 const acknowledged=structuredClone(intent);acknowledged.passengerLists[0].passengers[0].createdBy={name:'Server actor'};acknowledged._meta={serverRevision:'saved',pendingSync:false};
 const ack=await run({intent,responses:[{ok:true,status:200,revision:'saved',state:acknowledged}]});assert.equal(ack.state.passengerLists[0].passengers[0].createdBy.name,'Server actor');assert.equal(ack.baseline._meta.serverRevision,'saved');
 const reordered=JSON.parse(JSON.stringify(base));reordered.settings={b:2,a:1};const reorderedIntent=structuredClone(reordered);reorderedIntent.settings={a:1,b:2};
 assert.equal((await run({intent:reorderedIntent,baseline:reordered,remotes:[reordered]})).posts.length,0);
 console.log('Save engine: writes to the device first, sends in the background, retries offline, never blocks on conflicts (newer field wins, edited records are never deleted), keeps edits made while sending, backs up rejected drafts and does not wait for a slow server.');
})().catch(e=>{console.error(e);process.exitCode=1;});
