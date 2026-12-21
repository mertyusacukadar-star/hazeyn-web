(function(root){
'use strict';
function isoDate(day,month,year){
  if(!/^\d{1,2}$/.test(String(day))||!/^\d{1,2}$/.test(String(month))||!/^\d{4}$/.test(String(year)))return '';
  const d=Number(day),m=Number(month),y=Number(year),date=new Date(Date.UTC(y,m-1,d));
  return y>=1900&&y<=2200&&date.getUTCFullYear()===y&&date.getUTCMonth()===m-1&&date.getUTCDate()===d?`${y}-${String(m).padStart(2,'0')}-${String(d).padStart(2,'0')}`:'';
}
if(typeof module!=='undefined'&&module.exports){module.exports={isoDate};return;}
const editor=document.getElementById('passengerEditorCard');if(!editor)return;
const mobile=window.matchMedia('(max-width: 760px), (pointer: coarse)');
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function commit(input,value){input.value=value;input.dispatchEvent(new Event('input',{bubbles:true}));input.dispatchEvent(new Event('change',{bubbles:true}));}
function openDialog(title,body,origin){
  const dialog=document.createElement('dialog');dialog.className='passenger-picker';dialog.setAttribute('aria-labelledby','passengerPickerTitle');
  dialog.innerHTML=`<div class="picker-heading"><h2 id="passengerPickerTitle">${esc(title)}</h2><button type="button" data-close aria-label="Kapat">×</button></div>${body}`;
  document.body.append(dialog);
  dialog.querySelector('[data-close]').onclick=()=>dialog.close();
  dialog.addEventListener('close',()=>{dialog.remove();origin.focus({preventScroll:true});},{once:true});
  dialog.showModal();return dialog;
}
function datePicker(input){
  const [year='',month='',day='']=input.value.split('-');
  const title=input.getAttribute('aria-label')||input.closest('label')?.childNodes[0]?.textContent.trim()||'Tarih seçin';
  const months=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
  const dialog=openDialog(title,`<p>Gün, ay ve yılı seçip tarihi uygulayın.</p><form class="date-picker-form"><div class="date-picker-fields"><label>Gün<select name="day" required><option value="">Gün</option>${Array.from({length:31},(_,i)=>`<option value="${i+1}">${i+1}</option>`).join('')}</select></label><label>Ay<select name="month" required><option value="">Ay</option>${months.map((m,i)=>`<option value="${i+1}">${m}</option>`).join('')}</select></label><label>Yıl<input name="year" type="text" inputmode="numeric" pattern="[0-9]{4}" minlength="4" maxlength="4" placeholder="Örn: 1985" required></label></div><p class="picker-error" role="status"></p><div class="picker-actions"><button type="button" data-clear>Tarihi temizle</button><button type="submit" class="picker-primary">Tarihi uygula</button></div><button type="button" data-cancel>Vazgeç</button></form>`,input);
  const form=dialog.querySelector('form');form.elements.day.value=day?String(Number(day)):'';form.elements.month.value=month?String(Number(month)):'';form.elements.year.value=year;
  form.onsubmit=e=>{e.preventDefault();const value=isoDate(form.elements.day.value,form.elements.month.value,form.elements.year.value);if(!value){dialog.querySelector('.picker-error').textContent='Geçerli bir gün, ay ve yıl seçin (1900–2200).';return;}if((input.min&&value<input.min)||(input.max&&value>input.max)){dialog.querySelector('.picker-error').textContent='Bu tarih izin verilen aralığın dışında.';return;}commit(input,value);dialog.close();};
  dialog.querySelector('[data-clear]').onclick=()=>{commit(input,'');dialog.close();};dialog.querySelector('[data-cancel]').onclick=()=>dialog.close();
}
function enhanceDates(){
  editor.querySelectorAll('input[type="date"],input[data-mobile-date]').forEach(input=>{
    if(mobile.matches){input.dataset.mobileDate='true';input.type='text';input.readOnly=true;input.inputMode='none';input.placeholder='Tarih seçin';input.setAttribute('aria-haspopup','dialog');}
    else if(input.dataset.mobileDate){input.type='date';input.readOnly=false;input.removeAttribute('inputmode');input.removeAttribute('aria-haspopup');delete input.dataset.mobileDate;}
  });
}
editor.addEventListener('click',e=>{const input=e.target.closest('input[data-mobile-date]');if(input&&!input.disabled){e.preventDefault();datePicker(input);}});
editor.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('input[data-mobile-date]')){e.preventDefault();datePicker(e.target);}});
const fold=value=>value.toLocaleLowerCase('tr-TR').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i');
for(const id of ['listOriginAirport','listDestinationAirport']){
  const input=document.getElementById(id);if(!input)continue;
  const button=document.createElement('button');button.type='button';button.className='airport-picker-button';button.textContent='Havalimanı seç';button.setAttribute('aria-label',id==='listOriginAirport'?'Kalkış havalimanı seç':'Varış havalimanı seç');button.setAttribute('aria-haspopup','dialog');input.after(button);
  button.onclick=e=>{
    e.preventDefault();
    const dialog=openDialog(button.getAttribute('aria-label'),'<label class="airport-search-label">Kod veya şehir ara<input type="search" placeholder="Örn: SAW, İstanbul, Cidde" autocomplete="off"></label><div class="airport-results" aria-label="Havalimanları"></div>',button);
    const airports=[...document.querySelectorAll('#airportCodes option')].map(o=>({code:o.value,name:o.textContent}));
    const results=dialog.querySelector('.airport-results'),search=dialog.querySelector('input');
    const render=()=>{const q=fold(search.value);results.innerHTML=airports.filter(a=>fold(a.code+' '+a.name).includes(q)).map(a=>`<button type="button" data-airport="${esc(a.code)}"><b>${esc(a.code)}</b><span>${esc(a.name)}</span></button>`).join('')||'<p>Sonuç bulunamadı. Pencereyi kapatıp IATA kodunu elle yazabilirsiniz.</p>';};
    search.oninput=render;results.onclick=e=>{const choice=e.target.closest('[data-airport]');if(choice){commit(input,choice.dataset.airport);dialog.close();}};render();
  };
}
new MutationObserver(enhanceDates).observe(editor,{childList:true,subtree:true});mobile.addEventListener('change',enhanceDates);enhanceDates();
// Nusuk Takip'teki gibi: bilgisi tam / yarım / hiç girilmemiş yolcu sayıları; düğmeye basınca o yolcular süzülür.
// Yalnız ekranda gösterir, kaydedilen bilgiye dokunmaz.
const R=root.TurizmPassengerRegistration,tbody=document.querySelector('#passengerTable tbody');
if(R&&tbody){
  const bar=document.createElement('div');bar.className='info-stats';bar.setAttribute('role','group');bar.setAttribute('aria-label','Yolcu bilgi durumu');bar.hidden=true;
  (editor.querySelector('.table-wrap')||tbody.closest('table')).before(bar);
  let filter='all',queued=false,refilter=false,fromButton=false;
  const val=(tr,s)=>tr.querySelector(s)?.value||'';
  const read=tr=>({name:val(tr,'.p-name').trim(),tc:val(tr,'.p-tc'),gender:val(tr,'.p-gender'),birthDate:val(tr,'.p-birth'),passportNo:val(tr,'.p-passport'),passportStart:val(tr,'.p-pass-start'),passportEnd:val(tr,'.p-pass-end')});
  const fieldInput={tc:'.p-tc',gender:'.p-gender',birthDate:'.p-birth',passportNo:'.p-passport',passportStart:'.p-pass-start',passportEnd:'.p-pass-end'};
  const labelOf=Object.fromEntries(R.importantFields);
  // Rozet: "Bilgileri tam" düz yazı; eksikler tek tek düğme, hangisine basılırsa o alana gidilir.
  function badgeHtml(st,p){
    if(st.level==='complete')return 'Bilgileri tam';
    const keys=R.importantFields.map(([k])=>k).filter(k=>!String(p[k]||'').trim());
    if(st.level==='none')return `<button type="button" data-go-field="${keys[0]}" title="Bilgi girmeye başla">Bilgi girilmemiş</button>`;
    return 'Eksik: '+keys.map(k=>`<button type="button" data-go-field="${k}" title="${labelOf[k]} alanına git">${labelOf[k]}</button>`).join(', ');
  }
  const labels={all:'Toplam yolcu',complete:'Bilgileri tam',partial:'Yarım',none:'Bilgi yok'};
  function draw(){
    queued=false;const counts={complete:0,partial:0,none:0};
    if(!tbody.rows.length)filter='all';
    for(const tr of tbody.rows){
      const p=read(tr),st=R.infoStatus(p),blank=!p.name&&st.level==='none',cell=tr.cells[0];
      let badge=cell?.querySelector('.info-badge');
      tr.dataset.infoStatus=blank?'':st.level;
      if(blank)badge?.remove();
      else{
        counts[st.level]++;
        if(!badge&&cell){badge=document.createElement('span');badge.className='info-badge';cell.append(badge);}
        if(badge){badge.dataset.level=st.level;const html=badgeHtml(st,p);if(badge.dataset.html!==html){badge.dataset.html=html;badge.innerHTML=html;}}
      }
      // Yazarken satır gözden kaybolmasın: süzme yalnız düğmeye basınca ve satır eklenince yenilenir. Boş yeni satır hep görünür.
      if(refilter)tr.classList.toggle('info-filter-hidden',!blank&&filter!=='all'&&st.level!==filter);
    }
    // Sayfalama (Yolcu bul / Önceki-Sonraki) süzülen satırları atlayıp kalanları 1. sayfadan dizer.
    if(refilter)tbody.dispatchEvent(new CustomEvent('passenger-info-filter',{detail:{fromButton}}));
    refilter=fromButton=false;
    const total=counts.complete+counts.partial+counts.none;
    bar.hidden=!total;
    bar.innerHTML=Object.entries(labels).map(([key,label])=>`<button type="button" data-info-filter="${key}" class="info-${key}${filter===key?' active':''}" aria-pressed="${filter===key}"><span>${label}</span><b>${key==='all'?total:counts[key]}</b></button>`).join('')+'<small>TC, cinsiyet, doğum tarihi, pasaport no, pasaport başlangıç ve bitiş tarihine bakılır. Eksik alanın adına basınca o alana gidilir.</small>';
  }
  function schedule(again){refilter=refilter||again;if(!queued){queued=true;requestAnimationFrame(draw);}}
  bar.addEventListener('click',e=>{const b=e.target.closest('[data-info-filter]');if(!b)return;filter=filter===b.dataset.infoFilter?'all':b.dataset.infoFilter;fromButton=true;schedule(true);});
  // Rozetteki eksik alan adına (ör. "Pasaport Bitiş") basınca o satırda tam o alana kaydırıp imleci oraya koyar.
  tbody.addEventListener('click',e=>{
    const go=e.target.closest('.info-badge [data-go-field]');if(!go)return;
    const input=go.closest('tr').querySelector(fieldInput[go.dataset.goField]);if(!input)return;
    input.scrollIntoView({behavior:'smooth',block:'nearest',inline:'center'});input.focus({preventScroll:true});
    input.classList.remove('info-jump');void input.offsetWidth;input.classList.add('info-jump');setTimeout(()=>input.classList.remove('info-jump'),1600);
  });
  tbody.addEventListener('input',()=>schedule(false));tbody.addEventListener('change',()=>schedule(false));
  new MutationObserver(()=>schedule(true)).observe(tbody,{childList:true});
  schedule(true);
}
})(typeof window==='undefined'?globalThis:window);
