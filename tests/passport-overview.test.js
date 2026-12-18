'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const P = require('../public/passport-overview');
const W = require('../public/workspace-ui');

function deepFreeze(value) {
  if (value && typeof value === 'object' && !Object.isFrozen(value)) {
    Object.values(value).forEach(deepFreeze);
    Object.freeze(value);
  }
  return value;
}

// classify: girilmiş / eksik / 6 ay kuralı
assert.equal(P.classify({}, '2027-03-01').level, 'missing');
assert.equal(P.classify({ passportNo: '  ' }, '2027-03-01').entered, false, 'boşluk numara sayılmaz');
assert.deepEqual(
  [P.classify({ passportNo: 'U1' }, '2027-03-01').level, P.classify({ passportNo: 'U1' }, '2027-03-01').label],
  ['partial', 'Eksik: bitiş tarihi']
);
assert.equal(P.classify({ passportEnd: '2030-01-01' }, '2027-03-01').label, 'Eksik: numara');
assert.equal(P.classify({ passportNo: 'U1', passportEnd: '2027-08-31' }, '2027-03-01').level, 'danger', '6 aydan az');
assert.equal(P.classify({ passportNo: 'U1', passportEnd: '2027-09-01' }, '2027-03-01').level, 'ok', 'tam 6 ay uygun');
assert.equal(P.classify({ passportNo: 'U1', passportEnd: '2027-02-28' }, '2026-08-31').level, 'ok', 'ay sonu taşması');
assert.equal(P.classify({ passportNo: 'U1', passportEnd: '2030-01-01' }, '').level, 'unknown');
assert.equal(P.classify({ passportNo: 'U1', passportEnd: '2030-01-01' }, '').complete, true);

// buildRows + filterRows + summarize: kayıtlara dokunmadan okur
const tour = { id: 't1', title: 'Şevval Umresi', departureDate: '2027-03-01' };
const list = { id: 'l1', tourId: 't1', title: 'Birinci kafile', passengers: [
  { id: 'a', name: 'AYŞE ÖRNEK', tc: '10000000146', passportNo: 'u123', passportStart: '2020-01-01', passportEnd: '2030-01-01' },
  { id: 'b', name: 'BEKİR ÖRNEK', passportNo: 'U999', passportEnd: '2027-05-01' },
  { id: 'c', name: 'CEMİL ÖRNEK' },
  { id: 'd', name: 'ÇAĞLA ÖRNEK', passportEnd: '2031-01-01' }
] };
deepFreeze([tour, list]);
const contexts = list.passengers.map((passenger, passengerIndex) => ({ list, passenger, passengerIndex, tour }));
const rows = P.buildRows(contexts, (l, t) => t.departureDate);
assert.equal(rows[0].passportNo, 'U123', 'pasaport no büyük harf');
assert.deepEqual(P.summarize(rows), { total: 4, entered: 2, missing: 2, problem: 2 });
assert.deepEqual(P.filterRows(rows).map(r => r.name), ['AYŞE ÖRNEK', 'BEKİR ÖRNEK'], 'varsayılan: girilenler');
assert.deepEqual(P.filterRows(rows, { filter: 'missing' }).map(r => r.name), ['CEMİL ÖRNEK', 'ÇAĞLA ÖRNEK']);
assert.deepEqual(P.filterRows(rows, { filter: 'problem' }).map(r => r.name), ['BEKİR ÖRNEK', 'ÇAĞLA ÖRNEK']);
assert.equal(P.filterRows(rows, { filter: 'all' }).length, 4);
assert.deepEqual(P.filterRows(rows, { filter: 'all', query: 'cagla' }).map(r => r.name), ['ÇAĞLA ÖRNEK'], 'Türkçe karakter araması');
assert.deepEqual(P.filterRows(rows, { filter: 'all', query: 'u999' }).map(r => r.name), ['BEKİR ÖRNEK'], 'pasaport no araması');
assert.deepEqual(P.filterRows(rows, { filter: 'all', query: '10000000146' }).map(r => r.name), ['AYŞE ÖRNEK'], 'TC araması');
assert.equal(P.buildRows([{ list: { id: 'x' }, passenger: {}, passengerIndex: 0, tour: null }])[0].tourTitle, 'Tur atanmamış');

// Uygulamaya bağlantı: menü, tur sekmesi, yetki ve önbellek
const read = file => fs.readFileSync(path.join(__dirname, '..', 'public', file), 'utf8');
const admin = read('admin.html'), app = read('app.js'), worker = read('service-worker.js');
assert.match(admin, /data-tab="passports" data-permission="viewPassengers"/);
assert.match(admin, /id="tab-passports"[^>]*>\s*<div class="passport-overview" id="passportOverview">/);
assert.match(admin, /passport-overview\.js\?v=/);
assert.match(app, /passports: 'viewPassengers'/);
assert.match(app, /querySelectorAll\('\[data-tab="passports"\], #tab-passports'\)\.forEach\(element => \{ element\.hidden = true;/, 'site yönetiminde gizli');
assert.match(app, /getContexts: \(\) => state \? workspacePassengerContexts\(\) : \[\]/, 'yalnız aktif firma ve seçili tur');
assert.match(worker, /\/passport-overview\.js\?v=/);
assert.deepEqual(W.parseRoute('#work/tour/t1/passports'), { id: 't1', tab: 'passports' });

console.log('Passport overview: entered/missing/check filters, 6-month rule, Turkish search, read-only rows and menu/route wiring passed.');
