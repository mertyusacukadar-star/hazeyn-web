'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const R = require('../public/passenger-registration');

const full = Object.freeze({ name: 'AYŞE ÖRNEK', tc: '10000000146', gender: 'Kadın', birthDate: '1980-01-01', passportNo: 'U1', passportStart: '2021-01-01', passportEnd: '2031-01-01', phone: '', note: '' });

// Tam: önemli 6 bilginin hepsi var; telefon, not gibi alanlar sayılmaz.
assert.deepEqual(R.infoStatus(full), { level: 'complete', missing: [] });
// Yarım: bir kısmı girilmiş.
assert.deepEqual(R.infoStatus({ ...full, passportNo: '   ', birthDate: '' }), { level: 'partial', missing: ['Doğum Tarihi', 'Pasaport No'] });
assert.equal(R.infoStatus({ name: 'BEKİR', tc: '1' }).level, 'partial');
// Yok: yalnız adıyla kaydedilmiş.
assert.deepEqual(R.infoStatus({ name: 'CEMİL' }), { level: 'none', missing: ['TC No', 'Cinsiyet', 'Doğum Tarihi', 'Pasaport No', 'Pasaport Başlangıç', 'Pasaport Bitiş'] });
// Pasaport başlangıcı da önemli: yalnız o eksikse yarım sayılır.
assert.deepEqual(R.infoStatus({ ...full, passportStart: '' }), { level: 'partial', missing: ['Pasaport Başlangıç'] });
assert.equal(R.infoStatus({ name: 'CEMİL', phone: '05', note: 'x' }).level, 'none', 'önemsiz alanlar yarım yapmaz');
assert.equal(R.infoStatus(null).level, 'none');

const read = file => fs.readFileSync(path.join(__dirname, '..', 'public', file), 'utf8');
const fields = read('passenger-fields.js'), app = read('app.js'), admin = read('admin.html'), worker = read('service-worker.js');
// Kayıt ekranında (yolcu düzenleyicisi) Nusuk'taki gibi sayılı süzme düğmeleri.
assert.match(fields, /querySelector\('#passengerTable tbody'\)/);
assert.match(fields, /complete:'Bilgileri tam',partial:'Yarım',none:'Bilgi yok'/);
assert.match(fields, /R\.infoStatus\(p\)/);
assert.match(fields, /\.p-passport/);
assert.doesNotMatch(fields, /\.value\s*=(?!=)[^;]*infoStatus/, 'yalnız gösterir, alanlara yazmaz');
// Kaldırılanlar geri gelmez: ayrı pasaport bölümü ve kayıtlı liste kartındaki kutu.
assert.doesNotMatch(app, /missingInfoHtml|missing-info-box|passport-overview|TurizmPassportOverview/);
assert.ok(admin.indexOf('passenger-registration.js?v=') < admin.indexOf('passenger-fields.js?v='), 'durum modülü önce yüklenir');
assert.match(worker, /\/passenger-fields\.js\?v=20261221-field1/);
// Süzme sayfalamayla birlikte çalışır: süzülen yolcular başka sayfada kalmaz, 1. sayfadan dizilir.
const usability = read('workspace-usability.js');
assert.match(fields, /dispatchEvent\(new CustomEvent\('passenger-info-filter'/);
assert.match(usability, /all\.filter\(row=>!row\.classList\.contains\('info-filter-hidden'\)\)/);
assert.match(usability, /addEventListener\('passenger-info-filter',e=>\{if\(e\.detail\?\.fromButton\)page=0;render\(\);\}\)/);
assert.match(worker, /\/passenger-registration\.js\?v=20261221-field1/);
assert.match(worker, /\/workspace-usability\.js\?v=20261218-info2/);
// Rozetteki her eksik alan ayrı düğme: "Pasaport Bitiş"e basınca tam o alana gidilir.
assert.match(fields, /fieldInput=\{tc:'\.p-tc',gender:'\.p-gender',birthDate:'\.p-birth',passportNo:'\.p-passport',passportStart:'\.p-pass-start',passportEnd:'\.p-pass-end'\}/);
assert.match(fields, /data-go-field="\$\{k\}"/);
assert.match(fields, /closest\('\.info-badge \[data-go-field\]'\)/);
assert.match(fields, /querySelector\(fieldInput\[go\.dataset\.goField\]\)/);
assert.match(fields, /scrollIntoView\(\{behavior:'smooth',block:'nearest',inline:'center'\}\);input\.focus\(\{preventScroll:true\}\)/);
assert.match(worker, /\/passenger-fields\.css\?v=20261221-field1/);

console.log('Passenger info status: complete/partial/none, editor filter buttons and removed list-card box passed.');
