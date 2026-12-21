(function(root){
'use strict';
const P=typeof module!=='undefined'&&module.exports?require('./bus-plan'):root.TurizmBusPlan;
const relationships=['Kendisi','Eşi','Annesi','Babası','Kardeşi','Oğlu','Kızı','Arkadaşı'];
const letters=Array.from({length:26},(_,i)=>String.fromCharCode(65+i));
const group=p=>letters.includes(String(p.roomGroup||'').toUpperCase())?String(p.roomGroup).toUpperCase():'';
function hasPayments(accounting){return Array.isArray(accounting?.payments)&&accounting.payments.length>0;}
function tourCurrency(tour,lists=[]){
 if(['USD','EUR','TRY'].includes(tour?.priceCurrency))return tour.priceCurrency;
 const raw=[...Object.values(tour?.roomPrices||{}),tour?.price||''].join(' ').toUpperCase();
 if(/USD|\$/.test(raw))return 'USD';if(/EUR|€/.test(raw))return 'EUR';if(/TRY|\bTL\b|₺/.test(raw))return 'TRY';
 const old=new Set(lists.filter(l=>l.tourId===tour?.id).flatMap(l=>l.passengers||[]).map(p=>p.accounting?.currency).filter(c=>['USD','EUR','TRY'].includes(c)));
 return old.size===1?[...old][0]:tour?.type==='yurtici'?'TRY':'USD';
}
function priceText(value,currency){
 const raw=String(value||'').trim(),number=raw.replace(/\b(?:USD|EUR|TRY|TL)\b|[$€₺]/gi,'').trim();
 return number&&/^[\d.,\s]+$/.test(number)?number+' '+currency:raw;
}
function relationshipText(p,passengers){
 if(!p.relationship)return '—';if(p.relationship==='Kendisi')return 'Kendisi';
 const target=(passengers||[]).find(x=>x.id===p.relativePassengerId);
 return target?target.name+' · '+p.relationship:p.relationship+' (kişi seçilmedi)';
}
const seating=p=>({busNo:String(p?.busNo||'').trim(),seatNo:String(p?.seatNo||'').trim()});
function validate(passengers){
 for(const p of passengers){
  const who=p.name||'Yolcu';
  if(p.relationship&&!relationships.includes(p.relationship))throw Error(who+': yakınlık seçimini kontrol edin.');
  if(p.relationship&&p.relationship!=='Kendisi'){
   if(!p.relativePassengerId)throw Error(who+': kimin '+p.relationship.toLocaleLowerCase('tr-TR')+' olduğunu seçin.');
   if(p.relativePassengerId===p.id||!passengers.some(x=>x.id===p.relativePassengerId&&String(x.name||'').trim()))throw Error(who+': yakınlık için listedeki başka bir yolcuyu seçin.');
  }
  if(p.roomGroup&&!letters.includes(p.roomGroup))throw Error(who+': oda yakınlığı A–Z arasında olmalı.');
  if(p.guideBusNo&&!/^(?:[1-9]|1\d|20)$/.test(String(p.guideBusNo)))throw Error(who+': hoca için 1–20 arasında bir otobüs seçin.');
  if(String(p.guideName||'').length>80)throw Error(who+': hoca adı en çok 80 karakter olabilir.');
  const s=seating(p);if(!s.busNo&&!s.seatNo)continue;
  if(!/^(?:[1-9]|1\d|20)$/.test(s.busNo)||!/^([1-9]\d{0,2})$/.test(s.seatNo))throw Error(who+': otobüs no (1–20) ve koltuk no (1–999) birlikte girilmeli.');
 }
}
function changedSeats(previous,next){
 const old=new Map((previous?.passengers||[]).map(p=>[p.id,p]));
 return next.passengers.filter(p=>{
  const before=old.get(p.id);const s=seating(p);
  return (before&&(previous.tourId!==next.tourId||JSON.stringify(seating(before))!==JSON.stringify(s)))||(!before&&(s.busNo||s.seatNo));
 });
}
function syncPlans(plans,lists,previous,next){
 validate(next.passengers);
 const changed=changedSeats(previous,next);
 if(changed.some(p=>seating(p).busNo)&&!next.tourId)throw Error('Otobüs ve koltuk kaydı için önce tur seçin.');
 const result=JSON.parse(JSON.stringify(plans||{}));
 for(const tourId of new Set([previous?.tourId,next.tourId].filter(Boolean))){
  if(!result[tourId]&&!changed.some(p=>seating(p).busNo&&tourId===next.tourId))continue;
  let plan=P.reconcile(result[tourId],P.roster(lists,tourId)).plan;
  if(tourId===next.tourId){
   const ids=new Set(changed.map(p=>P.key(next.id,p.id)));
   plan.buses.forEach(b=>Object.entries(b.assignments).forEach(([n,id])=>{if(ids.has(id))delete b.assignments[n];}));
   for(const p of changed){
    const {busNo,seatNo}=seating(p);if(!busNo)continue;
    while(plan.buses.length<Number(busNo)){
     let serial=plan.buses.length+1,id='bus-'+serial;while(plan.buses.some(b=>b.id===id))id='registration-bus-'+(++serial);
     plan.buses.push(P.makeBus(id,'Otobüs '+(plan.buses.length+1)));
    }
    const bus=plan.buses[Number(busNo)-1],n=Array.from({length:bus.capacity},(_,i)=>i+1).find(n=>P.seatLabel(bus,n)===seatNo);
    if(!n)throw Error(p.name+': '+busNo+'. otobüste '+seatNo+' numaralı koltuk yok. Otobüs düzeninden kapasite/numaraları kontrol edin.');
    if(bus.assignments[n])throw Error(busNo+'. otobüs '+seatNo+' numaralı koltuk dolu. '+p.name+' için başka koltuk seçin.');
    bus.assignments[n]=P.key(next.id,p.id);
   }
  }
  result[tourId]=plan;
 }
 return result;
}
function currentSeat(plan,listId,p){
 if(!plan)return seating(p);
 const normalized=P.normalizePlan(plan),placed=P.placements(normalized).get(P.key(listId,p.id));
 if(!placed)return {busNo:'',seatNo:''};
 const index=normalized.buses.findIndex(b=>b.id===placed.busId);
 return {busNo:String(index+1),seatNo:P.seatLabel(normalized.buses[index],placed.seat)};
}
// Seats a registration row may still take: other lists' seats in the saved plan are taken,
// this list's own seats follow the rows currently on the form.
function seatOptions(plan,listId,busNo,formTaken=[]){
 if(!/^(?:[1-9]|1\d|20)$/.test(String(busNo||'').trim()))return [];
 const bus=P.normalizePlan(plan).buses[Number(busNo)-1]||P.makeBus(),own=id=>{try{return JSON.parse(id)[0]===String(listId);}catch(_){return false;}};
 const taken=new Set(formTaken.map(String));
 return Array.from({length:bus.capacity},(_,i)=>i+1).filter(n=>!(bus.assignments[n]&&!own(bus.assignments[n]))&&!taken.has(P.seatLabel(bus,n))).map(n=>({value:P.seatLabel(bus,n),label:P.isStaff(bus,n)?'Görevli yeri':''}));
}
// Mini seating chart for the registration row: same geometry as the bus planner.
function seatMap(plan,listId,busNo,formTaken=[]){
 if(!/^(?:[1-9]|1\d|20)$/.test(String(busNo||'').trim()))return null;
 const bus=P.normalizePlan(plan).buses[Number(busNo)-1]||P.makeBus(),free=new Set(seatOptions(plan,listId,busNo,formTaken).map(o=>o.value)),grid=P.seats(bus);
 const cell=n=>n?{label:P.seatLabel(bus,n),free:free.has(P.seatLabel(bus,n)),staff:P.isStaff(bus,n)}:null;
 return {name:bus.name,leftPerRow:grid.leftPerRow,rightPerRow:grid.rightPerRow,rows:grid.rows.map(r=>({left:r.left.map(cell),right:r.right.map(cell),door:Boolean(r.door),doorSide:r.doorSide})),rear:grid.rear.map(cell)};
}
function guide(plan,p){
 const busNo=String(p?.guideBusNo||p?.busNo||'').trim();if(!busNo)return {busNo:'',name:''};
 return {busNo,name:P.normalizePlan(plan).buses[Number(busNo)-1]?.guide||''};
}
function guideChoices(plan){return P.normalizePlan(plan).buses.map((b,i)=>({name:b.guide||'',busNo:String(i+1)})).filter(g=>g.name);}
function guideBusFor(plan,name){const wanted=P.fold(String(name||'').trim());return wanted?guideChoices(plan).find(g=>P.fold(g.name)===wanted)?.busNo||'':'';}
// A typed guide name wins; otherwise the guide of the passenger's (or chosen) bus is shown.
function guideText(plan,p){return String(p?.guideName||'').trim()||guide(plan,p).name;}
// roomSlot (R1, R2…) pins a passenger to a room chosen on the rooming board; rooms without it
// are still filled in list order inside their A–Z room group, after the pinned rooms.
const roomTypes=['1','2','3','4','5+'];
const roomCapacity=type=>Math.max(1,parseInt(type)||1);
const slot=p=>/^R\d{1,4}$/.test(String(p?.roomSlot||''))?String(p.roomSlot):'';
const roomType=p=>String(p?.roomPeople||p?.room||'').trim();
function rooms(passengers){
 const types=new Map();
 for(const p of passengers||[]){const type=roomType(p)||'secilmedi';if(!types.has(type))types.set(type,[]);types.get(type).push(p);}
 const result=[];let sequence=0,person=0;
 for(const [type,items] of [...types].sort((a,b)=>(parseInt(a[0])||99)-(parseInt(b[0])||99))){
  const capacity=roomCapacity(type),pinned=new Map(),groups=new Map();
  for(const p of items){
   const s=type==='secilmedi'?'':slot(p);
   if(s){if(!pinned.has(s))pinned.set(s,[]);pinned.get(s).push(p);continue;}
   const g=group(p);if(!groups.has(g))groups.set(g,[]);groups.get(g).push(p);
  }
  const chunks=[...pinned].sort((a,b)=>a[0].slice(1)-b[0].slice(1)).map(([s,people])=>[group(people[0]),people,s])
   .concat([...groups].sort((a,b)=>(a[0]||'~').localeCompare(b[0]||'~')).map(([letter,people])=>[letter,people,'']));
  let index=0;
  for(const [letter,people,s] of chunks){
   for(let i=0;i<people.length;i+=capacity){
    const occupants=people.slice(i,i+capacity).map(p=>({...p,sheetNo:++person}));
    result.push({roomSequence:++sequence,roomIndexInType:index++,roomPeople:type,roomGroup:letter,roomSlot:i?'':s,roomingLabel:({'1':'TEKLİ','2':'İKİLİ','3':'ÜÇLÜ','4':'DÖRTLÜ','5+':'5+ KİŞİLİK'})[type]||'BELİRSİZ',mekkeRoomNo:occupants.find(p=>p.mekkeRoomNo||p.roomNo)?.mekkeRoomNo||occupants.find(p=>p.roomNo)?.roomNo||'',medineRoomNo:occupants.find(p=>p.medineRoomNo||p.roomNo)?.medineRoomNo||occupants.find(p=>p.roomNo)?.roomNo||'',occupants});
   }
  }
 }
 return result;
}
// Current rooms as an editable layout: [{type, ids, mekkeRoomNo, medineRoomNo}]; passengers
// without a room type are returned separately.
function roomLayout(passengers){
 const list=rooms(passengers);
 return {
  rooms:list.filter(r=>r.roomPeople!=='secilmedi').map(r=>({type:r.roomPeople,ids:r.occupants.map(p=>p.id),mekkeRoomNo:r.mekkeRoomNo,medineRoomNo:r.medineRoomNo})),
  unassigned:list.filter(r=>r.roomPeople==='secilmedi').flatMap(r=>r.occupants.map(p=>p.id))
 };
}
// Writes a board layout back: every placed passenger gets its room type, a fixed room slot in
// board order and the room's hotel numbers. Passengers without a room take the room type chosen for
// them in `waiting` ({id: type}). List order never changes, so two devices editing rooms do not
// produce competing passenger orders.
function applyRoomLayout(passengers,layout,waiting={}){
 const placed=new Map(),seen=new Set();
 (layout||[]).filter(r=>r.ids?.length).forEach((room,index)=>{
  if(!roomTypes.includes(room.type))throw Error('Oda tipi geçersiz.');
  if(room.ids.length>roomCapacity(room.type))throw Error((index+1)+'. odaya en çok '+roomCapacity(room.type)+' kişi yerleşebilir.');
  room.ids.forEach(id=>{if(seen.has(id))throw Error('Bir yolcu iki odaya yerleştirilemez.');seen.add(id);placed.set(id,{room,index});});
 });
 // Only fields that really change are written, so a merge with another device sees the smallest edit.
 return (passengers||[]).map(p=>{
  const hit=placed.get(p.id);
  if(!hit){
   const type=waiting[p.id];if(type!==undefined&&type!==''&&!roomTypes.includes(type))throw Error('Oda tipi geçersiz.');
   const {roomSlot,...rest}=p;const next=roomSlot===undefined?{...p}:rest;
   if(type&&type!==roomType(p))next.roomPeople=type;
   return next;
  }
  const {room,index}=hit,next={...p,roomPeople:room.type,roomSlot:'R'+(index+1)};
  const mekke=String(room.mekkeRoomNo||'').trim(),medine=String(room.medineRoomNo||'').trim();
  if(mekke!==String(p.mekkeRoomNo||p.roomNo||'')||medine!==String(p.medineRoomNo||p.roomNo||'')){delete next.roomNo;next.mekkeRoomNo=mekke;next.medineRoomNo=medine;}
  return next;
 });
}
// Two passengers trade rooms (and room numbers); nobody else moves.
function swapRooms(passengers,firstId,secondId){
 const layout=roomLayout(passengers).rooms,a=layout.find(r=>r.ids.includes(firstId)),b=layout.find(r=>r.ids.includes(secondId));
 if(!a||!b)throw Error('Oda tipi seçilmemiş yolcu için önce oda tipini seçin.');
 if(a===b){const i=a.ids.indexOf(firstId),j=a.ids.indexOf(secondId);[a.ids[i],a.ids[j]]=[a.ids[j],a.ids[i]];}
 else{a.ids[a.ids.indexOf(firstId)]=secondId;b.ids[b.ids.indexOf(secondId)]=firstId;}
 return applyRoomLayout(passengers,layout);
}
// Uçuş ve vize için gereken bilgiler; telefon, not, oda gibi alanlar eksik sayılmaz.
const importantFields=[['tc','TC No'],['gender','Cinsiyet'],['birthDate','Doğum Tarihi'],['passportNo','Pasaport No'],['passportStart','Pasaport Başlangıç'],['passportEnd','Pasaport Bitiş']];
function missingInfo(p){return importantFields.filter(([key])=>!String(p?.[key]??'').trim()).map(([,label])=>label);}
// complete: hepsi girilmiş, partial: bir kısmı, none: hiçbiri (yalnız adıyla kayıtlı).
function infoStatus(p){const missing=missingInfo(p);return {level:!missing.length?'complete':missing.length===importantFields.length?'none':'partial',missing};}
const api={importantFields,missingInfo,infoStatus,relationships,letters,group,seating,validate,changedSeats,syncPlans,currentSeat,seatOptions,seatMap,guide,guideChoices,guideBusFor,guideText,rooms,roomTypes,roomCapacity,roomLayout,applyRoomLayout,swapRooms,hasPayments,tourCurrency,priceText,relationshipText};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.TurizmPassengerRegistration=api;
})(typeof window==='undefined'?globalThis:window);
