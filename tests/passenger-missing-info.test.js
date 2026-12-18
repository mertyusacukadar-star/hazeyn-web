'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const R = require('../public/passenger-registration');

const full = { name: 'AYŞE ÖRNEK', tc: '10000000146', gender: 'Kadın', birthDate: '1980-01-01', passportNo: 'U1', passportEnd: '2031-01-01', phone: '', note: '' };
assert.deepEqual(R.missingInfo(full), [], 'telefon ve not eksik sayılmaz');
assert.deepEqual(R.missingInfo({ name: 'BEKİR' }), ['TC No', 'Cinsiyet', 'Doğum Tarihi', 'Pasaport No', 'Pasaport Bitiş']);
assert.deepEqual(R.missingInfo({ ...full, passportNo: '   ', birthDate: '' }), ['Doğum Tarihi', 'Pasaport No'], 'boşluk girilmiş sayılmaz');

const passengers = Object.freeze([full, { name: 'CEMİL ÖRNEK', tc: '1', gender: 'Erkek', birthDate: '1990-01-01' }, { tc: '2' }]);
assert.deepEqual(R.missingInfoList(passengers), [
  { name: 'CEMİL ÖRNEK', missing: ['Pasaport No', 'Pasaport Bitiş'] },
  { name: '3. sıradaki isimsiz yolcu', missing: ['Cinsiyet', 'Doğum Tarihi', 'Pasaport No', 'Pasaport Bitiş'] }
]);
assert.deepEqual(R.missingInfoList([]), []);
assert.equal(Object.keys(full).length, 8, 'yolcu kaydı değişmez');

const app = fs.readFileSync(path.join(__dirname, '../public/app.js'), 'utf8');
assert.match(app, /\$\{missingInfoHtml\(l\)\}/, 'kayıtlı liste kartında gösterilir');
assert.match(app, /yolcunun önemli bilgisi eksik/);
assert.doesNotMatch(app, /passport-overview|TurizmPassportOverview/, 'kaldırılan ayrı pasaport bölümü geri gelmez');

console.log('Passenger missing info: important fields only, named and unnamed passengers, saved list card wiring passed.');
