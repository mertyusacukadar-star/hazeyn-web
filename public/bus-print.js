(function(root){
'use strict';
const P=typeof module!=='undefined'&&module.exports?require('./bus-plan'):root.TurizmBusPlan;
const C=typeof module!=='undefined'&&module.exports?require('./bus-companies'):root.TurizmBusCompanies;
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// Her otobüs tek A4 sayfasıdır: yazdırılabilir alan 194 × 281 mm (8 mm kenar boşluğu). Koltuk yüksekliği
// sıra sayısından hesaplanır; yine de taşarsa sayfa yüklenince içerik sayfaya sığacak kadar küçültülür.
const PAGE_W=194,PAGE_H=281;
function buildPrintHtml({model,buses,plan,showRows=true,showLogos=true,showSeatNumbers=false,showCompany=true}){
 const people=new Map(model.people.map(p=>[p.id,p]));
 const logos=showLogos?(model.logos||[]):[];
 // Ortak planda başlık her firmanın adı, şubesi ve tarihiyle çok uzuyordu: çıktıda yalnız tur adı yazar.
 const title=model.printTitle||model.tourTitle||'';
 const pages=buses.map((bus,index)=>{
   // Otobüs numarası planlardaki sırasıdır; tek otobüs yazdırılırken de doğru numara görünür.
   const number=(plan?.buses||[]).findIndex(item=>item.id===bus.id)+1||index+1;
   // "Hakikat Turizm / Konya · Otobüs 1" gibi adlarda numara rozette olduğundan yalnız ek bilgi kalır.
   const extra=String(bus.name||'').replace(/\s*[·\-–]?\s*otob[üu]s\s*\d+\s*$/i,'').replace(/^otob[üu]s\s*\d+\s*[·\-–]?\s*/i,'').trim();
   const layout={...P.seats(bus),rows:P.numberedRows(bus)};
   const rearRows=layout.rear.length?1:0,rowCount=Math.max(1,layout.rows.length+rearRows);
   const header=Math.max(20,(logos.length?24:12)+(showCompany&&model.companyName?4:0))+(bus.companyRule?5:0),gap=1.2;
   const rowH=Math.max(5,Math.min(15,(PAGE_H-header-9-7-6-gap*rowCount)/rowCount));
   const font=Math.min(3.4,rowH*(showSeatNumbers?0.24:0.3));
   // Koltukta yalnız yolcunun adı yazar; boş koltuk boş kutu, boş görevli yeri "Görevli" olarak kalır.
   const seat=n=>{
     if(!n)return '<div></div>';
     const person=people.get(bus.assignments[n]);
     const staff=!person&&P.isStaff(bus,n);
     return `<div class="seat${person?'':staff?' staff':' empty'}">${showSeatNumbers?`<b>${esc(P.seatLabel(bus,n))}</b>`:''}<span>${esc(person?.name||(staff?'Görevli':''))}</span></div>`;
   };
   // Art arda gelen kapı sıraları tek kutu olur: ilk sıra kutuyu tüm sıraların boyunda çizer, diğerleri boş kalır.
   const doorSpan=layout.rows.map((r,i,rows)=>{if(!r.door)return 0;const prev=rows[i-1];if(prev?.door&&prev.doorSide===r.doorSide)return 0;let span=1;while(rows[i+span]?.door&&rows[i+span].doorSide===r.doorSide)span++;return span;});
   const printSide=(r,which,i)=>{
     const count=which==='left'?layout.leftPerRow:layout.rightPerRow;
     const hasRow=showRows&&r[which+'Row'];
     const label=hasRow?'<small class="row-label">'+(which==='left'?'Sol ':'Sağ ')+r[which+'Row']+'. sıra</small>':'';
     const content=r.door&&r.doorSide===which?(doorSpan[i]?`<div class="door" style="height:calc(var(--row-h) * ${doorSpan[i]} + ${(1.2*(doorSpan[i]-1)).toFixed(1)}mm)">ORTA KAPI</div>`:'<div class="door-cont"></div>'):(which==='left'?label:'')+r[which].map(seat).join('')+(which==='right'?label:'');
     return '<div class="side" style="grid-template-columns:'+(hasRow&&which==='left'?'12mm ':'')+'repeat('+count+',minmax(0,1fr))'+(hasRow&&which==='right'?' 12mm':'')+'">'+content+'</div>';
   };
   const sides=bus.companyRule?`<p class="company-sides"><span>${esc(C.names[bus.companyRule.mode==='split'?bus.companyRule.left:bus.companyRule.mode]||'Serbest')} · Sol</span><span>${esc(C.names[bus.companyRule.mode==='split'?C.rightCompany(bus.companyRule):bus.companyRule.mode]||'Serbest')} · Sağ</span></p>`:'';
   const logoHtml=logos.length?`<div class="print-company-logos">${logos.map(logo=>`<img class="${/(?:^|\/)hakikat-logo(?:-white)?\.png(?:[?#]|$)/.test(logo.url)?'hakikat-art':''}" src="${esc(logo.url)}" alt="${esc(logo.name)}">`).join('')}</div>`:'';
   const rear=rearRows?`<div class="rear" style="grid-template-columns:${showRows?'12mm ':''}repeat(${layout.rear.length},minmax(0,1fr))">${showRows?'<small class="row-label">Arka sıra</small>':''}${layout.rear.map(seat).join('')}</div>`:'';
   return `<section class="sheet" style="--row-h:${rowH.toFixed(2)}mm;--name:${font.toFixed(2)}mm"><div class="fit"><header><div class="titles">${logoHtml}${showCompany&&model.companyName?`<small>${esc(model.companyName)}</small>`:''}<h1>${esc(title)}</h1>${extra||bus.guide?`<h2>${[extra,bus.guide?'Hoca: '+bus.guide:''].filter(Boolean).map(esc).join(' · ')}</h2>`:''}</div><div class="bus-no"><span>OTOBÜS</span><b>${number}</b><small>${Object.keys(bus.assignments).length} yolcu · ${bus.capacity} koltuk</small></div></header>${sides}<div class="front"><span class="captain">◉ KAPTAN</span><span>ÖN KAPI</span></div><div class="cabin">${layout.rows.map((r,rowIndex)=>`<div class="row">${['left','right'].map((which,i)=>`${i?'<span class="aisle"></span>':''}${printSide(r,which,rowIndex)}`).join('')}</div>`).join('')}${rear}</div><footer>Otobüs ${number}${extra?' · '+esc(extra):''}</footer></div></section>`;
 });
 return `<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)} — Otobüs planı</title><style>
 *{box-sizing:border-box}body{margin:0;background:#e9eeeb;color:#172d25;font-family:Arial,sans-serif}
 .toolbar{position:sticky;top:0;z-index:2;background:#173f34;color:#fff;padding:14px;display:flex;justify-content:center;align-items:center;gap:15px;flex-wrap:wrap}.toolbar button{padding:12px 22px;background:white;border:0;border-radius:8px;color:#174b36;font-weight:bold;cursor:pointer}.toolbar p{margin:0;font-size:13px}
 .sheet{width:${PAGE_W}mm;height:${PAGE_H}mm;overflow:hidden;margin:calc(20px + 8mm) auto;background:#fff;outline:8mm solid #fff;break-after:page;break-inside:avoid}.sheet:last-child{break-after:auto}.fit{width:${PAGE_W}mm;transform-origin:top center}
 header{display:flex;justify-content:space-between;align-items:center;gap:6mm;border-bottom:1px solid #899e91;padding-bottom:2.5mm;margin-bottom:2.5mm}.titles{min-width:0}header small{font-size:9pt}h1{font-size:14pt;margin:1mm 0;overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2}h2{font-size:10pt;margin:1mm 0 0;font-weight:600;color:#3d5a4d}
 .bus-no{flex-shrink:0;display:grid;justify-items:center;min-width:30mm;padding:1.5mm 4mm;border:2px solid #173f34;border-radius:4mm;background:#eff4f0;text-align:center}.bus-no span{font-size:9pt;font-weight:800;letter-spacing:.12em}.bus-no b{font-size:30pt;line-height:1;color:#173f34}.bus-no small{font-size:7.5pt;white-space:nowrap;color:#4f695b}
 .print-company-logos{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:1mm}.print-company-logos img{width:150px;height:44px;object-fit:contain}.print-company-logos img.hakikat-art{object-fit:cover;object-position:center 48%}
 .company-sides{display:flex;justify-content:space-between;font-size:8pt;margin:0 0 1.5mm}
 .front{display:flex;justify-content:space-between;align-items:center;height:9mm;background:#eff4f0;padding:0 4mm;border:1px solid #899e91;border-radius:9mm 9mm 0 0;font-size:8.5pt}.captain{padding:1mm 4mm;border:1px solid #899e91;border-radius:4mm;background:white}
 .cabin{border-left:1px solid #899e91;border-right:1px solid #899e91;padding:2mm 3mm;background:#fff}
 .row{display:grid;grid-template-columns:minmax(0,1fr) 10mm minmax(0,1fr);grid-template-rows:var(--row-h);gap:1.2mm;margin-bottom:1.2mm;height:var(--row-h)}.side{display:grid;grid-template-rows:var(--row-h);gap:1.2mm;min-width:0;height:var(--row-h)}.side>.door{align-self:start}.aisle{background:#eff4f0}
 .seat{display:flex;flex-direction:column;justify-content:center;align-items:center;gap:.3mm;height:100%;min-width:0;overflow:hidden;border:1px solid #93a99b;border-radius:1.6mm;padding:.5mm .8mm;text-align:center;background:#fafcf9}.seat.empty{background:#fff;border-style:dashed;border-color:#c3d0c7}.seat.staff{background:#f4f1e8;border-color:#c9bd97}.seat.staff span{font-weight:600;color:#7a6a3c}
 .seat b{font-size:calc(var(--name) * .8);line-height:1;color:#4f695b}.seat span{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;font-size:var(--name);font-weight:700;line-height:1.12;overflow-wrap:anywhere}
 .row-label{font-size:7.5pt;font-weight:700;line-height:1.2;color:#244b3b;text-align:center;align-self:center;overflow-wrap:normal}
 .door{grid-column:1/-1;position:relative;z-index:1;height:100%;border:1px dashed #b7a783;border-radius:1.6mm;display:grid;place-items:center;font-size:9pt;font-weight:700;letter-spacing:.08em;background:#fcf9f1}.door-cont{grid-column:1/-1}
 .rear{display:grid;gap:1.2mm;margin-top:1.2mm;height:var(--row-h)}
 footer{text-align:center;font-size:8pt;height:7mm;line-height:7mm;border:1px solid #899e91;border-top:0;border-radius:0 0 6mm 6mm}
 @page{size:A4 portrait;margin:8mm}
 @media print{body{background:#fff}.toolbar{display:none}.sheet{margin:0;outline:none}*{print-color-adjust:exact;-webkit-print-color-adjust:exact}}
 @media screen and (max-width:820px){.toolbar{justify-content:flex-start}}
 </style></head><body><div class="toolbar"><button id="printBusPage" type="button">Yazdır / PDF kaydet</button><p>Her otobüs tek sayfaya sığdırılır. Yazdırma penceresinden yazıcınızı veya PDF olarak kaydetmeyi seçin.</p></div>${pages.join('')}<script>
 // Uzun isim ya da logo yüzünden sayfa taşarsa içerik sayfaya sığacak kadar küçültülür; çıktı hep tek sayfa kalır.
 function fitSheets(){document.querySelectorAll('.sheet').forEach(function(sheet){var fit=sheet.querySelector('.fit');fit.style.transform='';var scale=Math.min(1,sheet.clientHeight/fit.scrollHeight);if(scale<1)fit.style.transform='scale('+scale+')';});}
 window.addEventListener('load',fitSheets);window.addEventListener('beforeprint',fitSheets);fitSheets();
 var printButton=document.getElementById('printBusPage');if(printButton)printButton.onclick=function(){window.print();};
 </script></body></html>`;
}
if(typeof module!=='undefined'&&module.exports)module.exports={buildPrintHtml};
const pref=(key,fallback)=>{try{const v=localStorage.getItem(key);return v===null?fallback:v==='true';}catch(_){return fallback;}};
const savePref=(key,value)=>{try{localStorage.setItem(key,String(value));}catch(_){}};
root.printBusPlans=function(options){
 const origin=document.activeElement,dialog=document.createElement('dialog');dialog.className='bus-print-preview';dialog.setAttribute('aria-label','Otobüs çıktı ön izlemesi');
 dialog.innerHTML='<div class="bus-print-toolbar"><strong>Otobüs çıktı ön izlemesi</strong><label><input type="checkbox" data-logo-print>Logolar</label><label><input type="checkbox" data-company-print>Firma adı</label><label><input type="checkbox" data-row-print>Sıra bilgisi</label><label><input type="checkbox" data-seat-print>Koltuk no</label><button type="button" data-print disabled>Yazdır / PDF kaydet</button><button type="button" data-close>Ön izlemeyi kapat</button></div><iframe title="Otobüs koltuk planı çıktısı"></iframe>';
 document.body.append(dialog);
 const frame=dialog.querySelector('iframe'),button=dialog.querySelector('[data-print]');
 frame.onload=()=>{button.disabled=false;frame.contentDocument.querySelector('.toolbar')?.remove();frame.contentWindow.fitSheets?.();};
 const render=()=>{button.disabled=true;frame.srcdoc=buildPrintHtml(options);};
 const rows=dialog.querySelector('[data-row-print]'),logos=dialog.querySelector('[data-logo-print]'),seats=dialog.querySelector('[data-seat-print]'),company=dialog.querySelector('[data-company-print]');
 options.showLogos=pref('turizmBusPrintLogosV1',true);options.showCompany=pref('turizmBusPrintCompanyV1',true);company.checked=options.showCompany;options.showSeatNumbers=pref('turizmBusPrintSeatNoV1',false);
 rows.checked=options.showRows!==false;logos.checked=options.showLogos;seats.checked=options.showSeatNumbers;
 logos.disabled=!(options.model.logos||[]).length;
 rows.onchange=()=>{options.showRows=rows.checked;options.onShowRows?.(rows.checked);render();};
 logos.onchange=()=>{options.showLogos=logos.checked;savePref('turizmBusPrintLogosV1',logos.checked);render();};
 company.onchange=()=>{options.showCompany=company.checked;savePref('turizmBusPrintCompanyV1',company.checked);render();};
 seats.onchange=()=>{options.showSeatNumbers=seats.checked;savePref('turizmBusPrintSeatNoV1',seats.checked);render();};
 render();
 button.onclick=()=>{frame.contentWindow.fitSheets?.();frame.contentWindow.focus();frame.contentWindow.print();};
 dialog.querySelector('[data-close]').onclick=()=>dialog.close();
 dialog.addEventListener('close',()=>{dialog.remove();origin?.focus({preventScroll:true});},{once:true});
 dialog.showModal();
};
})(typeof window==='undefined'?globalThis:window);
