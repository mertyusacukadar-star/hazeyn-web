(function (root, factory) {
    'use strict';
    const api = factory();
    if (typeof module === 'object' && module.exports) module.exports = api;
    else root.TurizmPassportOverview = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
    'use strict';

    // Pasaport bilgisi girilmiş / eksik yolcuları tek listede gösterir. Yalnız okur:
    // kayıtlara hiçbir şey yazmaz, düzenleme Yolcu Listesi ekranında yapılır.
    const FILTERS = { entered: 'Girilenler', missing: 'Eksik olanlar', problem: 'Kontrol gereken', all: 'Tümü' };

    const text = value => String(value ?? '').trim();
    function normalize(value) {
        return String(value ?? '').toLocaleLowerCase('tr-TR').replace(/ı/g, 'i')
            .normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' ').trim();
    }
    function localDate(value) {
        const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text(value));
        if (!match) return null;
        const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]), 12);
        return date.getMonth() === Number(match[2]) - 1 ? date : null;
    }
    function addMonths(date, months) {
        const result = new Date(date.getTime());
        const day = result.getDate();
        result.setDate(1);
        result.setMonth(result.getMonth() + months);
        result.setDate(Math.min(day, new Date(result.getFullYear(), result.getMonth() + 1, 0).getDate()));
        return result;
    }

    // entered: pasaport numarası yazılmış. complete: numara ve bitiş tarihi var.
    // validity: uçuş tarihinde 6 ay kuralı (Yolcu Listesi'ndeki kuralla aynı).
    function classify(passenger, flightDate) {
        const p = passenger || {};
        const number = text(p.passportNo);
        const end = localDate(p.passportEnd);
        const flight = localDate(flightDate);
        const entered = Boolean(number);
        const anyField = entered || Boolean(text(p.passportStart) || text(p.passportEnd));
        let validity = 'unknown';
        if (end && flight) validity = end < addMonths(flight, 6) ? 'expiring' : 'ok';
        const missingParts = [!entered && 'numara', !text(p.passportEnd) && 'bitiş tarihi'].filter(Boolean);
        let level, label;
        if (!anyField) { level = 'missing'; label = 'Pasaport bilgisi yok'; }
        else if (missingParts.length) { level = 'partial'; label = `Eksik: ${missingParts.join(', ')}`; }
        else if (validity === 'expiring') { level = 'danger'; label = '6 ay kuralını karşılamıyor'; }
        else if (validity === 'unknown') { level = 'unknown'; label = 'Uçuş tarihi yok'; }
        else { level = 'ok'; label = 'Uygun'; }
        return { entered, complete: entered && Boolean(end), validity, level, label };
    }

    function buildRows(contexts, flightDateFor) {
        return (contexts || []).map(context => {
            const list = context.list || {}, passenger = context.passenger || {}, tour = context.tour || null;
            const flightDate = typeof flightDateFor === 'function' ? flightDateFor(list, tour) : '';
            return {
                key: `${list.id}|${passenger.id || context.passengerIndex}`,
                name: text(passenger.name) || 'İsimsiz yolcu',
                tc: text(passenger.tc),
                passportNo: text(passenger.passportNo).toLocaleUpperCase('tr-TR'),
                passportStart: text(passenger.passportStart),
                passportEnd: text(passenger.passportEnd),
                tourTitle: text(tour?.title) || 'Tur atanmamış',
                listTitle: text(list.title),
                flightDate: text(flightDate),
                status: classify(passenger, flightDate)
            };
        });
    }

    function summarize(rows) {
        const total = rows.length;
        const entered = rows.filter(row => row.status.entered).length;
        return {
            total, entered, missing: total - entered,
            problem: rows.filter(row => isProblem(row)).length
        };
    }
    function isProblem(row) { return ['partial', 'danger'].includes(row.status.level); }

    function filterRows(rows, { filter = 'entered', query = '' } = {}) {
        const words = normalize(query).split(' ').filter(Boolean);
        return rows.filter(row => {
            if (filter === 'entered' && !row.status.entered) return false;
            if (filter === 'missing' && row.status.entered) return false;
            if (filter === 'problem' && !isProblem(row)) return false;
            const haystack = normalize([row.name, row.tc, row.passportNo, row.tourTitle, row.listTitle].join(' '));
            return words.every(word => haystack.includes(word));
        }).sort((a, b) => a.tourTitle.localeCompare(b.tourTitle, 'tr') || a.name.localeCompare(b.name, 'tr'));
    }

    function createPanel(options) {
        const rootNode = options.root;
        let filter = 'entered', query = '';
        const esc = options.escapeHtml;
        const date = value => value ? esc(options.formatDate(value)) : '—';

        function draw() {
            // Arka planda senkronizasyon yeniden çizdiğinde aramaya yazılan yer kaybolmasın.
            const typing = rootNode.querySelector('[data-po-search]');
            const caret = typing && document.activeElement === typing ? typing.selectionStart : null;
            const scoped = Boolean(options.fixedTourId?.());
            const rows = buildRows(options.getContexts(), options.flightDateFor);
            const counts = summarize(rows);
            const visible = filterRows(rows, { filter, query });
            const tourColumn = !scoped;
            const empty = !rows.length ? 'Bu kapsamda kayıtlı yolcu yok.'
                : query ? `“${esc(query)}” için sonuç yok.`
                : ({ entered: 'Henüz pasaport bilgisi girilmiş yolcu yok.', missing: 'Bütün yolcuların pasaport numarası girilmiş.', problem: 'Kontrol gereken pasaport yok.' })[filter] || 'Kayıt yok.';
            rootNode.innerHTML = `
                <div class="po-head admin-card">
                    <div>
                        <span class="section-kicker">PASAPORT TAKİBİ</span>
                        <h2>Pasaport Bilgileri</h2>
                        <p>${scoped ? 'Seçili turdaki' : 'Bütün turlardaki'} yolcuların pasaport bilgisinin girilip girilmediğini görün. Bilgileri Yolcu Listesi ekranından düzenleyebilirsiniz.</p>
                    </div>
                    <label class="po-search"><span>Yolcu ara</span><input type="search" data-po-search placeholder="Ad, TC veya pasaport no" autocomplete="off" value="${esc(query)}"></label>
                </div>
                <div class="po-stats" role="group" aria-label="Pasaport durumu">
                    ${Object.entries(FILTERS).map(([key, label]) => `<button type="button" class="po-stat po-stat-${key}${filter === key ? ' active' : ''}" data-po-filter="${key}" aria-pressed="${filter === key}"><strong>${key === 'all' ? counts.total : counts[key]}</strong><span>${label}</span></button>`).join('')}
                </div>
                <div class="table-wrap po-table-wrap">
                    ${visible.length ? `<table class="passenger-table po-table">
                        <thead><tr><th>#</th><th>Ad Soyad</th>${tourColumn ? '<th>Tur</th>' : ''}<th>Liste</th><th>Pasaport No</th><th>Başlangıç</th><th>Bitiş</th><th>Durum</th></tr></thead>
                        <tbody>${visible.map((row, index) => `<tr class="po-row po-${row.status.level}">
                            <td>${index + 1}</td>
                            <td><b>${esc(row.name)}</b>${row.tc ? `<small>TC ${esc(row.tc)}</small>` : ''}</td>
                            ${tourColumn ? `<td>${esc(row.tourTitle)}${row.flightDate ? `<small>Uçuş ${date(row.flightDate)}</small>` : ''}</td>` : ''}
                            <td>${esc(row.listTitle || '—')}</td>
                            ${row.passportNo ? `<td class="po-number">${esc(row.passportNo)}</td>` : '<td><span class="po-dash">Girilmemiş</span></td>'}
                            <td>${date(row.passportStart)}</td>
                            <td>${date(row.passportEnd)}</td>
                            <td><span class="po-badge po-badge-${row.status.level}">${esc(row.status.label)}</span></td>
                        </tr>`).join('')}</tbody>
                    </table>` : `<div class="empty po-empty">${empty}</div>`}
                </div>
                ${visible.length ? `<p class="po-count">${visible.length} yolcu gösteriliyor · toplam ${counts.total}</p>` : ''}`;
            if (caret !== null) {
                const input = rootNode.querySelector('[data-po-search]');
                input.focus();
                input.setSelectionRange(caret, caret);
            }
        }

        rootNode.addEventListener('click', event => {
            const button = event.target.closest('[data-po-filter]');
            if (!button) return;
            filter = button.dataset.poFilter;
            draw();
        });
        rootNode.addEventListener('input', event => {
            if (!event.target.matches('[data-po-search]')) return;
            query = event.target.value;
            draw();
        });
        return { refresh: draw };
    }

    return { FILTERS, classify, buildRows, summarize, filterRows, createPanel };
});
