(function(root){
 'use strict';
 const copy=v=>v===undefined?undefined:JSON.parse(JSON.stringify(v));
 // PostgreSQL JSONB can return object keys in a different order.
 const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
 const equal=(a,b)=>JSON.stringify(canonical(a))===JSON.stringify(canonical(b));
 const object=v=>v&&typeof v==='object'&&!Array.isArray(v);
 const keyed=(a,key)=>Array.isArray(a)&&a.every(v=>object(v)&&typeof key(v)==='string')&&new Set(a.map(key)).size===a.length;
 // options.resolve ('local' | 'remote'): çakışmalar durdurmaz, kurala göre çözülür ve details'e yazılır.
 // Silme ile değişiklik çakışırsa değiştirilen kayıt korunur; aynı alanda resolve tarafı geçerli olur.
 // resolve verilmezse eski davranış: çakışma ok:false ile bildirilir.
 function merge(base,local,remote,options={}){
  const conflicts=[],details=[],resolve=options.resolve;
  const clash=(path,l,r)=>{
   conflicts.push(path.join('.'));
   if(!resolve)return copy(l);
   if(l===undefined||r===undefined){details.push({path:path.join('.'),kept:'existing',dropped:'delete'});return copy(l===undefined?r:l);}
   const keepLocal=resolve!=='remote';details.push({path:path.join('.'),kept:keepLocal?'local':'remote',dropped:copy(keepLocal?r:l)});
   return copy(keepLocal?l:r);
  };
  function visit(b,l,r,path){
   if(equal(l,b))return copy(r);
   if(equal(r,b)||equal(l,r))return copy(l);
   // A seating plan is one unit: two editors must review competing layouts. When conflicts are
   // resolved, plans merge bus by bus and seat by seat instead; a passenger seated twice keeps
   // the seat chosen on this device.
   if(path.length===2&&path[0]==='tourBusPlans'){
    if(!resolve||!object(l)||!object(r))return clash(path,l,r);
    conflicts.push(path.join('.'));
    return seatOnce(visitPlan(b,l,r,path),l,path);
   }
   // İki cihaz aynı yeni kaydı ekledi: boş tabanla alan alan birleştirilir.
   if(resolve&&b===undefined&&object(l)&&object(r))b={};
   if(object(b)&&object(l)&&object(r)){
    return Object.fromEntries([...new Set([...Object.keys(b),...Object.keys(l),...Object.keys(r)])].filter(k=>k!=='_meta').map(k=>[k,visit(b[k],l[k],r[k],[...path,k])]).filter(([,v])=>v!==undefined));
   }
   const key=path.length===1&&path[0]==='deletedTours'?v=>v.tour?.id:v=>v.id;
   if(resolve&&b===undefined&&keyed(l,key)&&keyed(r,key))b=[];
   if(keyed(b,key)&&keyed(l,key)&&keyed(r,key)){
    const bm=new Map(b.map(v=>[key(v),v])),lm=new Map(l.map(v=>[key(v),v])),rm=new Map(r.map(v=>[key(v),v]));
    const common=b.filter(v=>lm.has(key(v))&&rm.has(key(v))).map(key),inCommon=new Set(common);
    const lo=l.map(key).filter(id=>inCommon.has(id)),ro=r.map(key).filter(id=>inCommon.has(id));
    // Passenger order is only a display/rooming order: when both devices reordered one list, the
    // server's order wins instead of blocking every other edit on that device.
    const passengerOrder=path.length===3&&path[0]==='passengerLists'&&path[2]==='passengers';
    const bothMoved=!equal(lo,common)&&!equal(ro,common)&&!equal(lo,ro);
    if(bothMoved&&!passengerOrder){conflicts.push(path.join('.')+'.order');if(resolve)details.push({path:path.join('.')+'.order',kept:resolve});}
    const order=bothMoved&&(passengerOrder||resolve==='remote')?r:!equal(lo,common)?l:r,ids=[...new Set([...order.map(key),...l.map(key),...r.map(key)])];
    return ids.map(id=>visit(bm.get(id),lm.get(id),rm.get(id),[...path,id])).filter(v=>v!==undefined);
   }
   return clash(path,l,r);
  }
  function visitPlan(b,l,r,path){return Object.fromEntries([...new Set([...Object.keys(b||{}),...Object.keys(l),...Object.keys(r)])].map(k=>[k,visit((b||{})[k],l[k],r[k],[...path,k])]).filter(([,v])=>v!==undefined));}
  function seatOnce(plan,l,path){
   const localSeat=new Map();(l.buses||[]).forEach(bus=>Object.entries(bus.assignments||{}).forEach(([seat,id])=>localSeat.set(id,bus.id+':'+seat)));
   const seen=new Set(),all=[];(plan.buses||[]).forEach(bus=>Object.entries(bus.assignments||{}).forEach(([seat,id])=>all.push({bus,seat,id})));
   const keep=new Map();all.forEach(item=>{if(!keep.has(item.id)||localSeat.get(item.id)===item.bus.id+':'+item.seat)keep.set(item.id,item);});
   all.forEach(item=>{if(keep.get(item.id)!==item){delete item.bus.assignments[item.seat];details.push({path:path.join('.')+'.'+item.bus.id+'.'+item.seat,kept:'local',dropped:item.id});}});
   return plan;
  }
  const state=visit(base,local,remote,[]);state._meta=copy(remote._meta||{});
  return {ok:conflicts.length===0,state,conflicts,details};
 }
 const sameData=(a,b)=>equal(Object.fromEntries(Object.entries(a).filter(([k])=>k!=='_meta')),Object.fromEntries(Object.entries(b).filter(([k])=>k!=='_meta')));
 const api={merge,equal,copy,sameData};
 if(typeof module!=='undefined'&&module.exports)module.exports=api;
 root.TurizmStateSync=api;
})(typeof window==='undefined'?globalThis:window);
